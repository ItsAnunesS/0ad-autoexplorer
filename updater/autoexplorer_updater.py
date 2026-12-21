#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
# Copyright (c) 2026 ItsAnunesS
#
# Permission is hereby granted, free of charge, to any person obtaining a copy
# of this software and associated documentation files (the "Software"), to deal
# in the Software without restriction, including without limitation the rights
# to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
# copies of the Software, and to permit persons to whom the Software is
# furnished to do so, subject to the following conditions:
#
# The above copyright notice and this permission notice shall be included in all
# copies or substantial portions of the Software.
#
# THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
# IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
# FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
# AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
# LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
# OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
# SOFTWARE.
"""Update Auto Explorer before launching the Linux Flatpak edition of 0 A.D."""

import argparse
import fcntl
import hashlib
import io
import json
import os
from pathlib import Path, PurePosixPath
import re
import shutil
import stat
import subprocess
import sys
import tempfile
import urllib.request
import zipfile


APP_ID = "com.play0ad.zeroad"
REPOSITORY = "ItsAnunesS/0ad-autoexplorer"
API_URL = f"https://api.github.com/repos/{REPOSITORY}/releases/latest"
DOWNLOAD_ROOT = f"https://github.com/{REPOSITORY}/releases/download"
MAX_DOWNLOAD = 4 * 1024 * 1024
MAX_EXPANDED = 16 * 1024 * 1024
CORE_FILES = {"mod.json", "LICENSE", "gui/session/zz_local_autoscout.js",
              "simulation/components/zz_local_autoscout.js"}


class UpdateError(ValueError):
    """An update cannot be safely applied; retain the installed mod."""


class HTTPSRedirectHandler(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, request, response, code, message, headers, url):
        if not url.startswith("https://"):
            raise UpdateError("Refusing a non-HTTPS download redirect")
        return super().redirect_request(request, response, code, message, headers, url)


def fetch(url, limit=MAX_DOWNLOAD):
    request = urllib.request.Request(url, headers={"User-Agent": "0ad-autoexplorer-updater",
                                                  "Accept": "application/vnd.github+json"})
    opener = urllib.request.build_opener(HTTPSRedirectHandler())
    with opener.open(request, timeout=5) as response:
        data = response.read(limit + 1)
    if len(data) > limit:
        raise UpdateError("Download exceeds the allowed size")
    return data


def version_tuple(version):
    if not isinstance(version, str) or not re.fullmatch(r"\d+\.\d+\.\d+", version):
        raise UpdateError("Expected a stable semantic version")
    return tuple(map(int, version.split(".")))


def game_is_running():
    result = subprocess.run(["flatpak", "ps", "--columns=application"],
                            capture_output=True, text=True, timeout=5, check=True)
    return APP_ID in result.stdout.splitlines()


def flatpak_location():
    result = subprocess.run(["flatpak", "info", "--show-location", APP_ID],
                            capture_output=True, text=True, timeout=5, check=True)
    return Path(result.stdout.strip())


def installed_game_version():
    location = flatpak_location()
    for folder in ("share/0ad", "share/games/0ad"):
        package = location / "files" / folder / "mods/public/public.zip"
        if package.is_file():
            with zipfile.ZipFile(package) as archive:
                version = json.loads(archive.read("mod.json"))["version"]
            version_tuple(version)
            return version
    raise UpdateError("Cannot determine the installed 0 A.D. version")


def validated_files(content, expected_version, game_version):
    files = {}
    with zipfile.ZipFile(io.BytesIO(content)) as archive:
        entries = archive.infolist()
        if len(entries) > 128 or sum(entry.file_size for entry in entries) > MAX_EXPANDED:
            raise UpdateError("Package exceeds the allowed expanded size")
        for entry in entries:
            name = entry.filename
            path = PurePosixPath(name)
            if (path.is_absolute() or ".." in path.parts or "\\" in name or ":" in name or
                    name != path.as_posix() or name in files or entry.is_dir() or
                    stat.S_ISLNK(entry.external_attr >> 16) or entry.flag_bits & 1):
                raise UpdateError("Package contains an unsafe archive entry")
            if name not in {"mod.json", "LICENSE"} and path.parts[0] not in {"gui", "simulation", "art", "l10n"}:
                raise UpdateError("Package contains a non-runtime file")
            files[name] = archive.read(entry)
    if not CORE_FILES.issubset(files):
        raise UpdateError("Package is missing required mod files")
    metadata = json.loads(files["mod.json"])
    if (not isinstance(metadata, dict) or metadata.get("name") != "local-autoscout" or
            metadata.get("version") != expected_version or
            metadata.get("dependencies") != ["0ad=" + game_version]):
        raise UpdateError("Package identity, version, or game compatibility does not match")
    return files


def replace_mod(target, files, backup_root):
    """Stage on the same filesystem and restore the old directory if activation fails."""
    target = Path(target)
    if target.is_symlink() or (target / ".git").exists():
        raise UpdateError("Refusing to replace a symlink or a development checkout")
    workspace = Path(tempfile.mkdtemp(prefix=".autoexplorer-update-", dir=target.parent))
    staged = workspace / "new"
    old = workspace / "old"
    try:
        for name, content in files.items():
            path = staged / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(content)
        backup_root = Path(backup_root)
        backup_root.mkdir(parents=True, exist_ok=True)
        backup = backup_root / workspace.name.removeprefix(".")
        shutil.copytree(target, backup, symlinks=True)
        os.replace(target, old)
        try:
            os.replace(staged, target)
        except OSError:
            os.replace(old, target)
            raise
    finally:
        # If rollback itself failed, keep the old directory for recovery.
        if target.is_dir():
            shutil.rmtree(workspace)


def update_mod(target, game_version, backup_root, *, download=fetch, running=game_is_running,
               check_only=False):
    target = Path(target)
    if target.is_symlink():
        raise UpdateError("Refusing a symlinked mod directory")
    current = json.loads((target / "mod.json").read_text(encoding="utf-8"))
    if not isinstance(current, dict) or current.get("name") != "local-autoscout":
        raise UpdateError("The installed directory is not Auto Explorer")
    current_version = version_tuple(current.get("version"))
    if not check_only and running():
        return "Update postponed: 0 A.D. is running"
    release = json.loads(download(API_URL))
    if not isinstance(release, dict) or release.get("draft") or release.get("prerelease"):
        raise UpdateError("Expected a published stable release")
    tag = release.get("tag_name", "")
    if not isinstance(tag, str) or not tag.startswith("v"):
        raise UpdateError("Invalid release tag")
    version = tag[1:]
    if version_tuple(version) <= current_version:
        if current.get("dependencies") != ["0ad=" + game_version]:
            raise UpdateError("The installed mod is not compatible with this game version")
        return f"Already up to date ({current['version']})"
    if check_only:
        return f"Update available: {current['version']} -> {version}"
    filename = f"autoexplorer-{version}.pyromod"
    sums = download(f"{DOWNLOAD_ROOT}/{tag}/SHA256SUMS").decode("utf-8")
    checksum = None
    for line in sums.splitlines():
        parts = line.split()
        if len(parts) == 2 and parts[1] == filename and re.fullmatch(r"[0-9a-f]{64}", parts[0]):
            if checksum is not None:
                raise UpdateError("Duplicate package checksum")
            checksum = parts[0]
    if checksum is None:
        raise UpdateError("Release does not contain the expected package checksum")
    content = download(f"{DOWNLOAD_ROOT}/{tag}/{filename}")
    if len(content) > MAX_DOWNLOAD or hashlib.sha256(content).hexdigest() != checksum:
        raise UpdateError("Package checksum verification failed")
    files = validated_files(content, version, game_version)
    if running():
        return "Update postponed: 0 A.D. started during the download"
    replace_mod(target, files, backup_root)
    return f"Updated Auto Explorer to {version}"


def desktop_entry(source, updater):
    """Replace only the main launcher command; keep icons and desktop actions intact."""
    quoted = str(updater).replace("\\", "\\\\").replace('"', '\\"').replace("$", "\\$").replace("`", "\\`")
    quoted = quoted.replace("%", "%%")
    lines = source.splitlines()
    in_main = False
    replaced = False
    for index, line in enumerate(lines):
        if line.startswith("["):
            in_main = line == "[Desktop Entry]"
        elif in_main and line.startswith("Exec="):
            lines[index] = f'Exec=/usr/bin/python3 "{quoted}" --launch -- %F'
            replaced = True
    if not replaced:
        raise UpdateError("Desktop entry has no main Exec command")
    return "\n".join(lines) + "\n"


def install_launcher(home):
    data = home / ".local/share/0ad-autoexplorer"
    data.mkdir(parents=True, exist_ok=True)
    desktop = home / ".local/share/applications" / (APP_ID + ".desktop")
    desktop.parent.mkdir(parents=True, exist_ok=True)
    state = data / "launcher-state.json"
    if desktop.is_symlink() or state.is_symlink() or (data / "updater.py").is_symlink():
        raise UpdateError("Refusing to overwrite a symlinked launcher file")
    if not state.exists():
        original = desktop.read_text() if desktop.exists() else None
        state.write_text(json.dumps({"original_desktop": original}), encoding="utf-8")
    original = json.loads(state.read_text())["original_desktop"]
    if original is None:
        original = (flatpak_location() / "export/share/applications" / desktop.name).read_text()
    installed = data / "updater.py"
    if Path(__file__).resolve() != installed.resolve():
        shutil.copy2(__file__, installed)
    desktop.write_text(desktop_entry(original, installed), encoding="utf-8")
    return "Automatic updates enabled for the 0 A.D. desktop launcher"


def uninstall_launcher(home):
    data = home / ".local/share/0ad-autoexplorer"
    state = data / "launcher-state.json"
    desktop = home / ".local/share/applications" / (APP_ID + ".desktop")
    if desktop.is_symlink() or state.is_symlink():
        raise UpdateError("Refusing to overwrite a symlinked launcher file")
    if not state.exists():
        return "Automatic launcher was not installed"
    original = json.loads(state.read_text())["original_desktop"]
    if original is None:
        desktop.unlink(missing_ok=True)
    else:
        desktop.write_text(original, encoding="utf-8")
    state.unlink()
    return "Original 0 A.D. desktop launcher restored"


def launch_game(files):
    args = ["flatpak", "run", "--file-forwarding", APP_ID]
    if files:
        args += ["@@", *files, "@@"]
    return subprocess.call(args)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    actions = parser.add_mutually_exclusive_group()
    actions.add_argument("--check", action="store_true", help="Check without installing")
    actions.add_argument("--update", action="store_true", help="Update while the game is closed")
    actions.add_argument("--launch", action="store_true", help="Check for updates and start the game")
    actions.add_argument("--install-launcher", action="store_true", help="Enable updates in the desktop launcher")
    actions.add_argument("--uninstall-launcher", action="store_true", help="Restore the original desktop launcher")
    parser.add_argument("files", nargs="*", help="Mod files forwarded to the game")
    args = parser.parse_args(argv)
    home = Path.home()
    try:
        if args.install_launcher:
            print(install_launcher(home))
            return 0
        if args.uninstall_launcher:
            print(uninstall_launcher(home))
            return 0
        data = home / ".local/share/0ad-autoexplorer"
        data.mkdir(parents=True, exist_ok=True)
        with (data / "update.lock").open("a") as lock:
            try:
                fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
            except BlockingIOError as error:
                raise UpdateError("Another update check is already running") from error
            target = home / ".var/app" / APP_ID / "data/0ad/mods/local-autoscout"
            result = update_mod(target, installed_game_version(), data / "backups",
                                check_only=not (args.update or args.launch))
            print(result)
    except (OSError, ValueError, zipfile.BadZipFile, subprocess.SubprocessError) as error:
        print(f"Auto Explorer update skipped: {error}", file=sys.stderr)
        if not args.launch:
            return 1
    return launch_game(args.files) if args.launch else 0


if __name__ == "__main__":
    sys.exit(main())
