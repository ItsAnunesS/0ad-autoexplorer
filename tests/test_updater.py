"""Exercise update boundaries with local release fixtures, without network access."""

import hashlib
import importlib.util
import io
import json
from pathlib import Path
import stat
import tempfile
import unittest
from unittest import mock
import zipfile


ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("autoexplorer_updater", ROOT / "updater/autoexplorer_updater.py")
UPDATER = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(UPDATER)


def archive_bytes(version="1.1.0", game_version="0.28.0", extra=None):
    metadata = {"name": "local-autoscout", "version": version,
                "dependencies": ["0ad=" + game_version]}
    files = {name: b"runtime" for name in UPDATER.CORE_FILES}
    files["mod.json"] = json.dumps(metadata).encode()
    if extra:
        files.update(extra)
    stream = io.BytesIO()
    with zipfile.ZipFile(stream, "w", zipfile.ZIP_DEFLATED) as archive:
        for name, data in files.items():
            archive.writestr(name, data)
    return stream.getvalue()


class UpdaterTests(unittest.TestCase):
    def setUp(self):
        self.temporary = tempfile.TemporaryDirectory()
        self.addCleanup(self.temporary.cleanup)
        self.root = Path(self.temporary.name)
        self.target = self.root / "mods/local-autoscout"
        self.target.mkdir(parents=True)
        self.metadata = {"name": "local-autoscout", "version": "1.0.0",
                         "dependencies": ["0ad=0.28.0"]}
        (self.target / "mod.json").write_text(json.dumps(self.metadata))
        (self.target / "original.txt").write_text("preserve in backup")
        self.content = archive_bytes()
        self.calls = []

    def download(self, url):
        self.calls.append(url)
        if url == UPDATER.API_URL:
            return json.dumps({"tag_name": "v1.1.0", "draft": False, "prerelease": False}).encode()
        if url.endswith("/SHA256SUMS"):
            digest = hashlib.sha256(self.content).hexdigest()
            return f"{digest}  autoexplorer-1.1.0.pyromod\n".encode()
        return self.content

    def update(self, **kwargs):
        return UPDATER.update_mod(self.target, "0.28.0", self.root / "backups",
                                  download=self.download, running=lambda: False, **kwargs)

    def test_valid_update_replaces_mod_and_preserves_backup(self):
        self.assertIn("1.1.0", self.update())
        self.assertEqual(json.loads((self.target / "mod.json").read_text())["version"], "1.1.0")
        backups = list((self.root / "backups").iterdir())
        self.assertEqual(len(backups), 1)
        self.assertEqual((backups[0] / "original.txt").read_text(), "preserve in backup")
        self.assertFalse(any(self.target.parent.glob(".autoexplorer-update-*")))

    def test_native_translation_catalogs_are_installed(self):
        self.content = archive_bytes(extra={"l10n/pt_BR.autoexplorer.po": b"translation catalog"})
        self.update()
        self.assertEqual((self.target / "l10n/pt_BR.autoexplorer.po").read_bytes(), b"translation catalog")

    def test_host_code_directory_is_still_rejected(self):
        self.content = archive_bytes(extra={"updater/execute.py": b"host code"})
        with self.assertRaisesRegex(UPDATER.UpdateError, "non-runtime"):
            self.update()
        self.assertTrue((self.target / "original.txt").exists())

    def test_check_only_does_not_download_or_replace_package(self):
        self.assertIn("Update available", self.update(check_only=True))
        self.assertEqual(self.calls, [UPDATER.API_URL])
        self.assertEqual(json.loads((self.target / "mod.json").read_text()), self.metadata)

    def test_running_game_prevents_network_and_installation(self):
        result = UPDATER.update_mod(self.target, "0.28.0", self.root / "backups",
                                    download=self.download, running=lambda: True)
        self.assertIn("postponed", result)
        self.assertEqual(self.calls, [])

    def test_game_starting_during_download_prevents_replacement(self):
        running = mock.Mock(side_effect=[False, True])
        result = UPDATER.update_mod(self.target, "0.28.0", self.root / "backups",
                                    download=self.download, running=running)
        self.assertIn("postponed", result)
        self.assertTrue((self.target / "original.txt").exists())

    def test_checksum_mismatch_leaves_original_untouched(self):
        def download(url):
            if url.endswith("/SHA256SUMS"):
                return ("0" * 64 + "  autoexplorer-1.1.0.pyromod\n").encode()
            return self.download(url)
        with self.assertRaisesRegex(UPDATER.UpdateError, "checksum"):
            UPDATER.update_mod(self.target, "0.28.0", self.root / "backups",
                               download=download, running=lambda: False)
        self.assertTrue((self.target / "original.txt").exists())

    def test_archive_path_traversal_is_rejected(self):
        self.content = archive_bytes(extra={"../outside": b"unsafe"})
        with self.assertRaisesRegex(UPDATER.UpdateError, "unsafe"):
            self.update()
        self.assertFalse((self.root / "outside").exists())
        self.assertTrue((self.target / "original.txt").exists())

    def test_archive_symlinks_are_rejected(self):
        stream = io.BytesIO(self.content)
        with zipfile.ZipFile(stream, "a") as archive:
            entry = zipfile.ZipInfo("gui/link")
            entry.create_system = 3
            entry.external_attr = (stat.S_IFLNK | 0o777) << 16
            archive.writestr(entry, "../../outside")
        self.content = stream.getvalue()
        with self.assertRaisesRegex(UPDATER.UpdateError, "unsafe"):
            self.update()

    def test_incompatible_game_version_is_rejected(self):
        self.content = archive_bytes(game_version="0.29.0")
        with self.assertRaisesRegex(UPDATER.UpdateError, "compatibility"):
            self.update()
        self.assertTrue((self.target / "original.txt").exists())

    def test_non_runtime_files_are_rejected(self):
        self.content = archive_bytes(extra={"updater.py": b"must not execute"})
        with self.assertRaisesRegex(UPDATER.UpdateError, "non-runtime"):
            self.update()

    def test_downgrades_are_not_applied(self):
        self.metadata["version"] = "2.0.0"
        (self.target / "mod.json").write_text(json.dumps(self.metadata))
        self.assertIn("Already up to date", self.update())
        self.assertEqual(self.calls, [UPDATER.API_URL])

    def test_invalid_metadata_shape_is_rejected(self):
        self.content = archive_bytes(extra={"mod.json": b"[]"})
        with self.assertRaisesRegex(UPDATER.UpdateError, "identity"):
            self.update()
        self.assertTrue((self.target / "original.txt").exists())

    def test_prereleases_are_not_installed(self):
        def download(url):
            return json.dumps({"tag_name": "v1.1.0", "prerelease": True}).encode()
        with self.assertRaisesRegex(UPDATER.UpdateError, "stable"):
            UPDATER.update_mod(self.target, "0.28.0", self.root / "backups",
                               download=download, running=lambda: False)

    def test_failed_activation_restores_original_directory(self):
        original_replace = UPDATER.os.replace

        def replace(source, destination):
            if Path(source).name == "new":
                raise OSError("simulated activation failure")
            return original_replace(source, destination)

        with mock.patch.object(UPDATER.os, "replace", side_effect=replace):
            with self.assertRaisesRegex(OSError, "activation failure"):
                self.update()
        self.assertEqual(json.loads((self.target / "mod.json").read_text()), self.metadata)
        self.assertTrue((self.target / "original.txt").exists())

    def test_launcher_preserves_icon_and_editor_action(self):
        source = "[Desktop Entry]\nExec=flatpak run game %F\nIcon=game\n[Desktop Action Atlas]\nExec=flatpak run game -editor\n"
        result = UPDATER.desktop_entry(source, Path("/home/user/My Games/updater.py"))
        self.assertIn('"/home/user/My Games/updater.py" --launch -- %F', result)
        self.assertIn("Icon=game", result)
        self.assertIn("Exec=flatpak run game -editor", result)

    def test_launcher_installation_is_reversible_and_idempotent(self):
        home = self.root / "home"
        desktop = home / ".local/share/applications/com.play0ad.zeroad.desktop"
        desktop.parent.mkdir(parents=True)
        original = "[Desktop Entry]\nExec=custom-game %F\nIcon=game\n"
        desktop.write_text(original)
        UPDATER.install_launcher(home)
        UPDATER.install_launcher(home)
        self.assertIn("--launch", desktop.read_text())
        UPDATER.uninstall_launcher(home)
        self.assertEqual(desktop.read_text(), original)

    def test_offline_launch_still_starts_the_game(self):
        with mock.patch.object(UPDATER.Path, "home", return_value=self.root), \
                mock.patch.object(UPDATER, "installed_game_version", return_value="0.28.0"), \
                mock.patch.object(UPDATER, "update_mod", side_effect=OSError("offline")), \
                mock.patch.object(UPDATER, "launch_game", return_value=0) as launch:
            self.assertEqual(UPDATER.main(["--launch"]), 0)
            launch.assert_called_once_with([])

    def test_game_arguments_are_forwarded_without_a_shell(self):
        with mock.patch.object(UPDATER.subprocess, "call", return_value=0) as call:
            UPDATER.launch_game(["/home/user/My Mods/example.pyromod"])
            call.assert_called_once_with(["flatpak", "run", "--file-forwarding", UPDATER.APP_ID,
                                          "@@", "/home/user/My Mods/example.pyromod", "@@"])

    def test_redirect_cannot_downgrade_to_http(self):
        handler = UPDATER.HTTPSRedirectHandler()
        with self.assertRaisesRegex(UPDATER.UpdateError, "non-HTTPS"):
            handler.redirect_request(None, None, 302, "Found", {}, "http://example.test/mod")


if __name__ == "__main__":
    unittest.main()
