"""Verify localized assets, generated READMEs, and safe GitHub documentation links."""

import hashlib
import importlib.util
import json
from pathlib import Path
import re
import shutil
import tempfile
import unittest
from unittest import mock
from urllib.parse import parse_qs, urlparse
import xml.etree.ElementTree as ET

from test_wiki import Links

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("presentation", ROOT / "scripts/presentation.py")
PRESENTATION = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(PRESENTATION)
SVG = "{http://www.w3.org/2000/svg}"


class PresentationTests(unittest.TestCase):
    def test_every_readme_and_wiki_uses_the_selected_locale_assets(self):
        locales, copy = PRESENTATION.load_sources()
        for locale in locales:
            code = locale["locale"]
            readme = ROOT / ("README.md" if code == "en_US" else f"docs/readme/README{locale['suffix']}.md")
            for path in [readme] + [ROOT / f"docs/wiki/{topic}{locale['suffix']}.md" for topic in PRESENTATION.TOPICS]:
                with self.subTest(path=path):
                    text = path.read_text(encoding="utf-8")
                    images = Links(text).images
                    localized = [image for image in images if "/presentation/" in image["src"]]
                    self.assertTrue(localized)
                    self.assertTrue(all(f"/presentation/{code}/" in image["src"] for image in localized))
                    self.assertTrue(all(image.get("alt") for image in images))
                    self.assertIn(copy[code]["guide"], [image["alt"] for image in localized])
                    self.assertNotIn("\u2014", text)
            links = Links(readme.read_text(encoding="utf-8")).targets
            self.assertTrue({PRESENTATION.readme_url(item) for item in locales} <= set(links))
            self.assertIn(copy[code]["one_result"], readme.read_text(encoding="utf-8"))

    def test_generated_svg_text_matches_localized_copy_without_clipping(self):
        locales, copy = PRESENTATION.load_sources()
        for locale in locales:
            assets = list((ROOT / "docs/assets/presentation" / locale["locale"]).glob("*.svg"))
            self.assertEqual(len(assets), 9)
            for path in assets:
                with self.subTest(path=path):
                    root = ET.parse(path).getroot()
                    self.assertEqual(root.get("{http://www.w3.org/XML/1998/namespace}lang"), locale["locale"].replace("_", "-"))
                    height = int(root.get("height"))
                    for text in root.iter(SVG + "text"):
                        if not text.get("data-copy"):
                            continue
                        expected = copy[locale["locale"]][text.get("data-copy")]
                        self.assertEqual(text.get("aria-label"), expected)
                        self.assertEqual(re.sub(r"\s", "", "".join(text.itertext())), re.sub(r"\s", "", expected))
                        self.assertGreaterEqual(int(text.get("font-size")), 13)
                        baseline = float(text.get("y")) + sum(float(span.get("dy")) for span in text)
                        self.assertLess(baseline + int(text.get("font-size")) / 3, height)

    def test_all_svg_assets_are_self_contained_and_passive(self):
        for path in (ROOT / "docs/assets").rglob("*.svg"):
            with self.subTest(path=path):
                root = ET.parse(path).getroot()
                for element in root.iter():
                    tag = element.tag.rsplit("}", 1)[-1]
                    self.assertNotIn(tag.lower(), {"script", "foreignobject", "image", "iframe", "animate", "set"})
                    for key, value in element.attrib.items():
                        key = key.rsplit("}", 1)[-1].lower()
                        self.assertFalse(key.startswith("on"))
                        if key == "href":
                            self.assertTrue(value.startswith("#"))
                        self.assertNotRegex(value.lower(), r"javascript:|https?://|@import")

    def test_visual_links_and_flag_sources_exist_in_the_repository(self):
        paths = list((ROOT / "docs/wiki").glob("*.md")) + list((ROOT / "docs/readme").glob("*.md")) + [ROOT / "README.md"]
        for path in paths:
            links = Links(path.read_text(encoding="utf-8"))
            for image in links.images:
                if image["src"].startswith(PRESENTATION.RAW):
                    relative = urlparse(image["src"]).path.removeprefix("/ItsAnunesS/0ad-autoexplorer/master/")
                    self.assertTrue((ROOT / relative).is_file(), relative)
            for target in links.targets:
                if target.startswith(PRESENTATION.WIKI):
                    slug = urlparse(target).path.removeprefix("/ItsAnunesS/0ad-autoexplorer/wiki/")
                    self.assertTrue((ROOT / f"docs/wiki/{slug}.md").is_file(), target)
        source = json.loads((ROOT / "docs/assets/flags/SOURCE.json").read_text())
        self.assertEqual(source["version"], "v7.9.0")
        self.assertIn("Panayiotis Lipiridis", (ROOT / "docs/assets/flags/LICENSE").read_text())

    def test_graphic_urls_change_when_the_localized_svg_content_changes(self):
        readme = (ROOT / "README.md").read_text(encoding="utf-8")
        for image in Links(readme).images:
            if "/presentation/" not in image["src"]:
                continue
            url = urlparse(image["src"])
            path = ROOT / url.path.removeprefix("/ItsAnunesS/0ad-autoexplorer/master/")
            self.assertEqual(parse_qs(url.query)["v"], [hashlib.sha256(path.read_bytes()).hexdigest()[:12]])

    def test_stale_output_is_reported_without_mutating_files(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            shutil.copytree(ROOT / "docs", root / "docs")
            (root / "mod").mkdir()
            shutil.copy2(ROOT / "mod/mod.json", root / "mod/mod.json")
            shutil.copy2(ROOT / "README.md", root / "README.md")
            changed = root / "docs/assets/presentation/ja/guide.svg"
            changed.write_text("outdated graphic")
            with mock.patch.object(PRESENTATION, "ROOT", root):
                with self.assertRaisesRegex(ValueError, "Documentation output is stale"):
                    PRESENTATION.build(check=True)
            self.assertEqual(changed.read_text(), "outdated graphic")

    def test_svg_copy_is_escaped_instead_of_becoming_active_markup(self):
        _, copy = PRESENTATION.load_sources()
        messages = {**copy["en_US"], "scout_title": '<script>alert("test")</script>'}
        outputs = dict(PRESENTATION.graphics("en_US", messages, "0.28.0"))
        root = ET.fromstring(outputs["scout.svg"])
        self.assertIsNone(root.find(".//" + SVG + "script"))
        self.assertEqual(root.find(SVG + "title").text, messages["scout_title"])


if __name__ == "__main__":
    unittest.main()
