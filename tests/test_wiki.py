"""Check documentation language coverage and navigation before Wiki publication."""

import json
from pathlib import Path
import re
import unittest
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parents[1]
WIKI = ROOT / "docs/wiki"
BASE_URL = "https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/"
CONTENT_PAGES = {"Home", "Installation", "Usage", "Automatic-Updates",
                 "Troubleshooting", "Development", "Localization"}
LOCALE_SUFFIXES = ("", "-pt-BR")


class WikiTests(unittest.TestCase):
    def test_every_documentation_topic_has_both_language_editions(self):
        expected = {page + suffix for page in CONTENT_PAGES for suffix in LOCALE_SUFFIXES}
        actual = {page.stem for page in WIKI.glob("*.md") if not page.stem.startswith("_")}
        self.assertEqual(actual, expected)
        self.assertTrue((WIKI / "_Sidebar.md").is_file())
        self.assertTrue((WIKI / "_Footer.md").is_file())

    def test_all_wiki_links_resolve_to_a_versioned_page(self):
        destinations = set()
        for page in WIKI.glob("*.md"):
            text = page.read_text(encoding="utf-8")
            self.assertNotIn("\u2014", text)
            for target in re.findall(r'\]\(([^)]+)\)', text):
                with self.subTest(page=page.name, target=target):
                    parsed = urlparse(target)
                    self.assertEqual(parsed.scheme, "https", "Use absolute URLs for source and live Wiki previews")
                    if target.startswith(BASE_URL):
                        slug = unquote(parsed.path.removeprefix("/ItsAnunesS/0ad-autoexplorer/wiki/"))
                        self.assertTrue((WIKI / (slug + ".md")).is_file(), "Broken Wiki page link")
                        destinations.add(slug)
        self.assertTrue(CONTENT_PAGES <= destinations)

    def test_language_switches_are_reciprocal_and_english_is_first(self):
        for page in CONTENT_PAGES:
            navigation = f"[English]({BASE_URL}{page}) | [Português (Brasil)]({BASE_URL}{page}-pt-BR)"
            for suffix in LOCALE_SUFFIXES:
                with self.subTest(page=page + suffix):
                    text = (WIKI / (page + suffix + ".md")).read_text(encoding="utf-8")
                    self.assertEqual(text.splitlines()[0], navigation)
                    self.assertIn("\n# ", text)
        sidebar = (WIKI / "_Sidebar.md").read_text(encoding="utf-8")
        self.assertLess(sidebar.index("## English"), sidebar.index("## Português (Brasil)"))

    def test_installation_guides_match_the_required_game_version(self):
        metadata = json.loads((ROOT / "mod/mod.json").read_text(encoding="utf-8"))
        game_version = metadata["dependencies"][0].split("=", 1)[1]
        for suffix in LOCALE_SUFFIXES:
            self.assertIn(f"**0 A.D. {game_version}**",
                          (WIKI / f"Installation{suffix}.md").read_text(encoding="utf-8"))


if __name__ == "__main__":
    unittest.main()
