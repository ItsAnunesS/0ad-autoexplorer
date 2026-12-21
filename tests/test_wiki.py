"""Check documentation language coverage and navigation before Wiki publication."""

import importlib.util
import json
from html.parser import HTMLParser
from pathlib import Path
import re
import unittest
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parents[1]
WIKI = ROOT / "docs/wiki"
BASE_URL = "https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/"
CONTENT_PAGES = {"Home", "Installation", "Usage", "Automatic-Updates",
                 "Troubleshooting", "Development", "Localization"}
LOCALES = json.loads((ROOT / "docs/wiki-locales.json").read_text(encoding="utf-8"))
LOCALE_SUFFIXES = tuple(locale["suffix"] for locale in LOCALES)


def content(path):
    return path.read_text(encoding="utf-8").split("<!-- presentation:end -->\n\n", 1)[1]


class Links(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.targets = []
        self.images = []
        self.feed(text)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "a":
            self.targets.append(attrs["href"])
        elif tag == "img":
            self.images.append(attrs)


class WikiTests(unittest.TestCase):
    def test_every_documentation_topic_has_every_mod_locale_edition(self):
        expected = {page + suffix for page in CONTENT_PAGES for suffix in LOCALE_SUFFIXES}
        actual = {page.stem for page in WIKI.glob("*.md") if not page.stem.startswith("_")}
        self.assertEqual(actual, expected | {"Languages"})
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

    def test_wiki_locales_match_actual_mod_catalogs(self):
        catalog_locales = {path.name.removesuffix(".autoexplorer.po")
                           for path in (ROOT / "mod/l10n").glob("*.autoexplorer.po")}
        self.assertEqual({locale["locale"] for locale in LOCALES}, catalog_locales | {"en_US"})
        self.assertEqual(len({locale["locale"] for locale in LOCALES}), len(LOCALES))
        self.assertEqual(len(set(LOCALE_SUFFIXES)), len(LOCALES))
        self.assertEqual(LOCALES[0]["locale"], "en_US")
        self.assertEqual(LOCALES[0]["suffix"], "")
        for locale in LOCALES[1:]:
            self.assertEqual(locale["suffix"], "-" + locale["locale"].replace("_", "-"))

    def test_topic_language_selector_and_page_navigation_cover_every_locale(self):
        selector = (WIKI / "Languages.md").read_text(encoding="utf-8")
        sidebar = (WIKI / "_Sidebar.md").read_text(encoding="utf-8")
        selector_links = Links(selector)
        for page in CONTENT_PAGES:
            self.assertIn("## " + page + "\n", selector)
            for locale in LOCALES:
                with self.subTest(page=page, locale=locale["locale"]):
                    target = f"{BASE_URL}{page}{locale['suffix']}"
                    self.assertIn(target, selector_links.targets)
                    text = (WIKI / (page + locale["suffix"] + ".md")).read_text(encoding="utf-8")
                    self.assertTrue(text.startswith("<!-- presentation:start -->"))
                    navigation = Links(text.split("<!-- presentation:end -->", 1)[0])
                    self.assertIn(BASE_URL + page, navigation.targets)
                    self.assertIn(f"{BASE_URL}Languages#{page.lower()}", navigation.targets)
                    self.assertIn(locale["name"], [image["alt"] for image in navigation.images])
                    self.assertIn("\n# ", text)
                    self.assertNotRegex(text, r"ZXQAE\d+QXZ", "Translation placeholder leaked")
        for locale in LOCALES:
            self.assertIn(f"{BASE_URL}Home{locale['suffix']}", Links(sidebar).targets)
            self.assertIn(locale["name"], [image["alt"] for image in selector_links.images])
        self.assertTrue(sidebar.startswith("# [Auto Explorer]"))

    def test_translations_preserve_executable_examples_paths_and_link_targets(self):
        patterns = [r"```[^\n]*\n.*?```", r"`[^`\n]+`", r"(?<=\]\()[^\s)]+(?=\))"]
        for page in CONTENT_PAGES:
            source = content(WIKI / (page + ".md"))
            for locale in LOCALES[1:]:
                translated = content(WIKI / (page + locale["suffix"] + ".md"))
                for pattern in patterns:
                    with self.subTest(page=page, locale=locale["locale"], pattern=pattern):
                        expected = re.findall(pattern, source, re.S)
                        actual = re.findall(pattern, translated, re.S)
                        if pattern == patterns[-1]:
                            # Localized cross-references must keep the topic and change only its locale suffix.
                            actual = [re.sub(re.escape(locale["suffix"]) + r"(?=#|$)", "", target)
                                      if target.startswith(BASE_URL) else target for target in actual]
                        self.assertEqual(sorted(actual), sorted(expected))

    def test_translations_preserve_the_heading_structure(self):
        for page in CONTENT_PAGES:
            source = (WIKI / (page + ".md")).read_text(encoding="utf-8")
            levels = re.findall(r"^(#{1,6}) ", source, re.M)
            for locale in LOCALES:
                text = (WIKI / (page + locale["suffix"] + ".md")).read_text(encoding="utf-8")
                with self.subTest(page=page, locale=locale["locale"]):
                    self.assertEqual(re.findall(r"^(#{1,6}) ", text, re.M), levels)

    def test_internal_topic_links_keep_the_readers_locale(self):
        for locale in LOCALES:
            for page in CONTENT_PAGES:
                text = content(WIKI / (page + locale["suffix"] + ".md"))
                for target in re.findall(r'\]\(([^)]+)\)', text):
                    if target.startswith(BASE_URL):
                        slug = urlparse(target).path.removeprefix("/ItsAnunesS/0ad-autoexplorer/wiki/")
                        with self.subTest(page=page, locale=locale["locale"], target=target):
                            self.assertIn(slug, {topic + locale["suffix"] for topic in CONTENT_PAGES})

    def test_usage_guides_quote_the_actual_translated_command_labels(self):
        spec = importlib.util.spec_from_file_location("wiki_translation_catalogs", ROOT / "scripts/translations.py")
        catalogs = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(catalogs)
        for locale in LOCALES[1:]:
            _, messages = catalogs.read_catalog(ROOT / f"mod/l10n/{locale['locale']}.autoexplorer.po")
            text = (WIKI / ("Usage" + locale["suffix"] + ".md")).read_text(encoding="utf-8")
            for label in ("Explore automatically", "Explore automatically as a squad", "Stop automatic exploration", "AUTO"):
                with self.subTest(locale=locale["locale"], label=label):
                    self.assertIn("**" + messages[("Auto Explorer", label)] + "**", text)

    def test_installation_guides_match_the_required_game_version(self):
        metadata = json.loads((ROOT / "mod/mod.json").read_text(encoding="utf-8"))
        game_version = metadata["dependencies"][0].split("=", 1)[1]
        for suffix in LOCALE_SUFFIXES:
            self.assertIn(f"**0 A.D. {game_version}**",
                          (WIKI / f"Installation{suffix}.md").read_text(encoding="utf-8"))


if __name__ == "__main__":
    unittest.main()
