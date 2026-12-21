"""Test the actual distributable rather than reproducing packaging internals."""

import hashlib
import importlib.util
import json
from pathlib import Path
import tempfile
import unittest
import zipfile


ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("package_builder", ROOT / "scripts/package.py")
BUILDER = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(BUILDER)


class PackageTests(unittest.TestCase):
    def test_archive_has_mod_at_root_and_excludes_development_files(self):
        with tempfile.TemporaryDirectory() as output:
            archive = BUILDER.build_package(output=output)
            with zipfile.ZipFile(archive) as package:
                names = package.namelist()
                self.assertIn("mod.json", names)
                self.assertIn("LICENSE", names)
                self.assertIn("simulation/components/zz_local_autoscout.js", names)
                self.assertFalse(any(name.startswith(("tests/", ".github/", "node_modules/")) for name in names))
                metadata = json.loads(package.read("mod.json"))
                self.assertEqual(metadata["dependencies"], ["0ad=0.28.0"])

    def test_packages_are_reproducible_and_checksum_matches(self):
        with tempfile.TemporaryDirectory() as first, tempfile.TemporaryDirectory() as second:
            a = BUILDER.build_package(output=first)
            b = BUILDER.build_package(output=second)
            self.assertEqual(a.read_bytes(), b.read_bytes())
            digest = hashlib.sha256(a.read_bytes()).hexdigest()
            self.assertEqual((Path(first) / "SHA256SUMS").read_text(), f"{digest}  {a.name}\n")


if __name__ == "__main__":
    unittest.main()
