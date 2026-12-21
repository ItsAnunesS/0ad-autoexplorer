#!/usr/bin/env python3
"""Build a reproducible 0 A.D. mod archive without third-party dependencies."""

import hashlib
import json
from pathlib import Path
import re
import zipfile


ROOT = Path(__file__).resolve().parents[1]


def build_package(root=ROOT, output=None):
    root = Path(root)
    metadata = json.loads((root / "mod/mod.json").read_text(encoding="utf-8"))
    version = metadata["version"]
    if not re.fullmatch(r"\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?", version):
        raise ValueError("mod.json must contain a valid release version")
    output = Path(output) if output else root / "dist"
    output.mkdir(parents=True, exist_ok=True)
    archive = output / f"autoexplorer-{version}.pyromod"
    entries = [(p.relative_to(root / "mod").as_posix(), p)
               for p in (root / "mod").rglob("*") if p.is_file()]
    entries.append(("LICENSE", root / "LICENSE"))
    with zipfile.ZipFile(archive, "w", zipfile.ZIP_DEFLATED) as package:
        for name, path in sorted(entries):
            if path.is_symlink():
                raise ValueError(f"Symbolic links are not allowed in the package: {name}")
            info = zipfile.ZipInfo(name, date_time=(1980, 1, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            package.writestr(info, path.read_bytes())
    checksum = hashlib.sha256(archive.read_bytes()).hexdigest()
    updater = output / "autoexplorer-updater.py"
    updater.write_bytes((root / "updater/autoexplorer_updater.py").read_bytes())
    updater_checksum = hashlib.sha256(updater.read_bytes()).hexdigest()
    (output / "SHA256SUMS").write_text(
        f"{checksum}  {archive.name}\n{updater_checksum}  {updater.name}\n", encoding="utf-8")
    return archive


if __name__ == "__main__":
    print(build_package())
