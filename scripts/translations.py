"""Extract complete contextual GUI messages and validate native gettext catalogs."""

import argparse
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
# Translation catalogs distributed with the supported 0 A.D. 0.28.0 release.
SUPPORTED_LOCALES = tuple("ca cs de el en_GB es eu fi fr gl hu id it ja ko nl pl pt_BR pt_PT ru sk sv tr uk vi zh zh_TW".split())
CALL = re.compile(r'translateWithContext\(\s*("(?:[^"\\]|\\.)*")\s*,\s*("(?:[^"\\]|\\.)*")\s*\)')


def source_messages():
    messages = set()
    for path in sorted((ROOT / "mod/gui").rglob("*.js")):
        text = path.read_text(encoding="utf-8")
        matches = list(CALL.finditer(text))
        if len(matches) != text.count("translateWithContext("):
            raise ValueError(f"Translation arguments must be complete string literals: {path}")
        messages.update((json.loads(m[1]), json.loads(m[2])) for m in matches)
    if not messages:
        raise ValueError("No translatable GUI messages found")
    return sorted(messages)


def read_catalog(path):
    """Read our singular-only PO format, including standard quoted continuations."""
    entries = []
    current = {}
    field = None
    for number, line in enumerate(path.read_text(encoding="utf-8").splitlines() + [""], 1):
        line = line.strip()
        if not line:
            if current:
                entries.append(current)
                current = {}
            field = None
        elif line.startswith("#"):
            if line.startswith("#, ") and "fuzzy" in line:
                raise ValueError(f"Unreviewed fuzzy entry: {path}:{number}")
        else:
            match = re.fullmatch(r'(msgctxt|msgid|msgstr)\s+(".*")', line)
            if match:
                field = match[1]
                if field in current:
                    raise ValueError(f"Duplicate PO field: {path}:{number}")
                current[field] = json.loads(match[2])
            elif line.startswith('"') and field:
                current[field] += json.loads(line)
            else:
                raise ValueError(f"Unsupported PO syntax: {path}:{number}")
    if not entries or entries[0].get("msgid") != "":
        raise ValueError(f"Missing PO header: {path}")
    header = dict(line.split(": ", 1) for line in entries[0]["msgstr"].splitlines() if ": " in line)
    messages = {}
    for entry in entries[1:]:
        if set(entry) != {"msgctxt", "msgid", "msgstr"}:
            raise ValueError(f"Incomplete contextual PO entry: {path}")
        key = (entry["msgctxt"], entry["msgid"])
        if key in messages:
            raise ValueError(f"Duplicate PO message: {path}: {key}")
        messages[key] = entry["msgstr"]
    return header, messages


def template():
    content = '# Auto Explorer translation template. Distributed under the MIT License.\n'
    content += 'msgid ""\nmsgstr "Content-Type: text/plain; charset=UTF-8\\n"\n'
    for context, message in source_messages():
        if message == "AUTO":
            content += '\n#. Translation: Short label displayed over the exploration command icon.\n'
        else:
            content += '\n'
        content += f'msgctxt {json.dumps(context)}\nmsgid {json.dumps(message)}\nmsgstr ""\n'
    return content


def validate():
    folder = ROOT / "mod/l10n"
    expected = set(source_messages())
    actual = {p.name.removesuffix(".autoexplorer.po") for p in folder.glob("*.po")}
    if actual != set(SUPPORTED_LOCALES):
        raise ValueError(f"Catalog locale mismatch: {actual ^ set(SUPPORTED_LOCALES)}")
    for locale in SUPPORTED_LOCALES:
        header, entries = read_catalog(folder / f"{locale}.autoexplorer.po")
        if header.get("Language") != locale or header.get("Content-Type") != "text/plain; charset=UTF-8":
            raise ValueError(f"Incorrect catalog header: {locale}")
        if set(entries) != expected or any(not value.strip() for value in entries.values()):
            raise ValueError(f"Missing, obsolete, or empty translations: {locale}")
        if any("\n" in value or "[" in value or "]" in value for value in entries.values()):
            raise ValueError(f"Unexpected GUI markup or line break: {locale}")
        for (_, message), translation in entries.items():
            placeholders = lambda text: sorted(re.findall(r"%\([a-zA-Z_]\w*\)s", text))
            if placeholders(message) != placeholders(translation):
                raise ValueError(f"Changed named placeholders: {locale}: {message}")
    if (folder / "autoexplorer.pot").read_text(encoding="utf-8") != template():
        raise ValueError("Translation template is stale; run npm run translations:extract")
    print(f"Validated {len(expected)} messages in {len(SUPPORTED_LOCALES)} native catalogs.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--extract", action="store_true", help="Refresh the gettext template")
    args = parser.parse_args()
    if args.extract:
        (ROOT / "mod/l10n/autoexplorer.pot").write_text(template(), encoding="utf-8")
    else:
        validate()
