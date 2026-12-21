"""Verify native catalog coverage and reject incomplete localization changes."""

import importlib.util
from pathlib import Path
import tempfile
import unittest
from unittest import mock

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("translations", ROOT / "scripts/translations.py")
TRANSLATIONS = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(TRANSLATIONS)


class TranslationTests(unittest.TestCase):
    def test_all_shipped_game_locales_have_every_runtime_message(self):
        TRANSLATIONS.validate()
        self.assertEqual(len(TRANSLATIONS.SUPPORTED_LOCALES), 27)
        self.assertEqual(len(TRANSLATIONS.source_messages()), 37)

    def test_catalogs_keep_individual_squad_and_stop_actions_separate(self):
        for locale in TRANSLATIONS.SUPPORTED_LOCALES:
            with self.subTest(locale=locale):
                _, messages = TRANSLATIONS.read_catalog(ROOT / f"mod/l10n/{locale}.autoexplorer.po")
                actions = [messages[("Auto Explorer", message)] for message in (
                    "Explore automatically", "Explore automatically as a squad", "Stop automatic exploration")]
                self.assertEqual(len(set(actions)), 3)
                self.assertLessEqual(len(messages[("Auto Explorer", "AUTO")]), 4)

    def test_validator_rejects_missing_empty_and_obsolete_messages(self):
        original = TRANSLATIONS.read_catalog
        for mutation in ("missing", "empty", "obsolete"):
            def altered(path):
                header, messages = original(path)
                if mutation == "missing":
                    messages.pop(next(iter(messages)))
                elif mutation == "empty":
                    messages[next(iter(messages))] = " "
                else:
                    messages[("Auto Explorer", "Obsolete message")] = "Old translation"
                return header, messages
            with self.subTest(mutation=mutation), mock.patch.object(TRANSLATIONS, "read_catalog", altered):
                with self.assertRaisesRegex(ValueError, "Missing, obsolete, or empty"):
                    TRANSLATIONS.validate()

    def test_validator_rejects_missing_coordinate_placeholders(self):
        original = TRANSLATIONS.read_catalog
        def altered(path):
            header, messages = original(path)
            key = ("Auto Explorer", "Explorers found fish near (%(x)s, %(z)s).")
            messages[key] = messages[key].replace("%(x)s", "0")
            return header, messages
        with mock.patch.object(TRANSLATIONS, "read_catalog", altered):
            with self.assertRaisesRegex(ValueError, "Changed named placeholders"):
                TRANSLATIONS.validate()

    def test_parser_rejects_fuzzy_and_duplicate_entries(self):
        source = (ROOT / 'mod/l10n/pt_BR.autoexplorer.po').read_text(encoding='utf-8')
        for content in (source + '\n#, fuzzy\n', source + source[source.index('\nmsgctxt'):]):
            with tempfile.TemporaryDirectory() as directory:
                path = Path(directory) / 'invalid.po'
                path.write_text(content, encoding='utf-8')
                with self.assertRaises(ValueError):
                    TRANSLATIONS.read_catalog(path)


if __name__ == "__main__":
    unittest.main()
