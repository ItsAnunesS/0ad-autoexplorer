"""Build localized documentation graphics and READMEs using only the standard library."""

import argparse
import html
import hashlib
import json
from pathlib import Path
import re
import unicodedata

ROOT = Path(__file__).resolve().parents[1]
REPO = "https://github.com/ItsAnunesS/0ad-autoexplorer"
WIKI = REPO + "/wiki/"
RAW = "https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/"
START = "<!-- presentation:start -->"
END = "<!-- presentation:end -->"
TOPICS = ("Home", "Installation", "Usage", "Automatic-Updates", "Troubleshooting", "Development", "Localization")
ICONS = {
    "scout": '<circle cx="14" cy="14" r="11"/><path d="m18 9-3 8-7 3 3-8Z"/>',
    "squad": '<path d="M4 23v-8h7v8m6 0v-8h7v8M10 10V3h8v7M4 11h7m6 0h7"/>',
    "control": '<path d="M14 2 3 7v9c0 5 11 10 11 10s11-5 11-10V7Z"/><path d="m8 14 4 4 8-9"/>'
}


def load_sources():
    locales = json.loads((ROOT / "docs/wiki-locales.json").read_text(encoding="utf-8"))
    copy = json.loads((ROOT / "docs/presentation.json").read_text(encoding="utf-8"))
    if set(copy) != {locale["locale"] for locale in locales}:
        raise ValueError("Presentation languages must match the Wiki locale manifest")
    expected = set(copy["en_US"])
    for locale, messages in copy.items():
        if set(messages) != expected or any(not isinstance(value, str) or not value.strip() for value in messages.values()):
            raise ValueError(f"Incomplete presentation copy: {locale}")
    return locales, copy


def body(text):
    """Keep authored content separate from the replaceable visual navigation."""
    if text.startswith(START):
        return text.split(END + "\n\n", 1)[1]
    return text.split("\n\n", 1)[1]


def width(text, size):
    return sum(size * (1 if unicodedata.east_asian_width(char) in {"W", "F"} else 0.58) for char in text)


def wrap(text, size, maximum):
    lines = []
    line = ""
    for word in text.split():
        candidate = line + " " + word if line else word
        if width(candidate, size) <= maximum:
            line = candidate
            continue
        if line:
            lines.append(line)
            line = ""
        for char in word:
            if width(line + char, size) > maximum:
                lines.append(line)
                line = ""
            line += char
    if line:
        lines.append(line)
    return lines


def text_block(key, value, x, y, maximum, size, max_lines=1, color="#f2eee6", weight=400):
    for actual in range(size, 10, -1):
        lines = wrap(value, actual, maximum)
        if len(lines) <= max_lines:
            break
    else:
        raise ValueError(f"Copy does not fit the graphic: {key}: {value}")
    spans = "".join(f'<tspan x="{x}" dy="{0 if i == 0 else actual + 6}">{html.escape(line)} </tspan>' for i, line in enumerate(lines))
    return (f'<text x="{x}" y="{y}" font-size="{actual}" font-weight="{weight}" fill="{color}" '
            f'data-copy="{key}" aria-label="{html.escape(value, quote=True)}" data-max-width="{maximum}">{spans}</text>')


def svg(locale, title, width_value, height, content):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{width_value}" height="{height}" '
            f'viewBox="0 0 {width_value} {height}" role="img" xml:lang="{locale.replace("_", "-")}">'
            f'<title>{html.escape(title)}</title><style>text{{font-family:DejaVu Sans,Noto Sans,sans-serif}}</style>{content}</svg>\n')


def compass(x, y, scale=1):
    return (f'<g transform="translate({x} {y}) scale({scale})" fill="none" stroke="#d7b575">'
            '<circle r="112" opacity=".15"/><circle r="84" opacity=".22"/><circle r="54" opacity=".2"/>'
            '<path d="M0-130V130M-130 0H130M-92-92 92 92M-92 92 92-92" opacity=".12"/>'
            '<path d="M0-94 22-22 94 0 22 22 0 94-22 22-94 0-22-22Z" fill="#d7b575" opacity=".1"/>'
            '<path d="m0-69 14 55 55 14-55 14L0 69-14 14-69 0l55-14Z" opacity=".45"/></g>')


def emblem(x, y, scale=1):
    return (f'<g transform="translate({x} {y}) scale({scale})"><circle r="45" fill="#111f2d" stroke="#af8c53"/>'
            '<path d="m-21 25 4-18 17-17-10 2-4-10 10-10 1-13 12 10 17 6 6 24-10 26Z" fill="#d7b575"/>'
            '<path d="m-9-17 10 5 9-3M-15 28h42" fill="none" stroke="#0d1824" stroke-width="3"/>'
            '<circle cx="8" cy="-20" r="2" fill="#0d1824"/></g>')


def graphics(locale, copy, game_version):
    background = '<rect width="1100" height="300" rx="16" fill="#0d1824"/><path d="M0 2H1100" stroke="#d7b575" stroke-width="4"/>'
    hero = background + compass(947, 157, 1.65) + emblem(78, 142, 1.15)
    hero += text_block("eyebrow", copy["eyebrow"], 158, 66, 720, 15, color="#d7b575", weight=600)
    hero += '<text x="153" y="139" font-size="67" font-weight="700" fill="#f2eee6">Auto <tspan fill="#d7b575">Explorer</tspan></text>'
    hero += text_block("tagline", copy["tagline"], 158, 190, 700, 24, 2, color="#aebdcb")
    hero += f'<text x="158" y="270" font-size="13" fill="#d7b575">0 A.D. {game_version}  /  MIT</text>'
    yield "hero.svg", svg(locale, "Auto Explorer", 1100, 300, hero)
    header = '<rect width="1100" height="148" rx="12" fill="#0d1824"/><path d="M0 2H1100" stroke="#d7b575" stroke-width="4"/>'
    header += compass(995, 75, 1) + emblem(60, 74, .82)
    header += '<text x="120" y="73" font-size="43" font-weight="700" fill="#f2eee6">Auto <tspan fill="#d7b575">Explorer</tspan></text>'
    header += text_block("eyebrow", copy["eyebrow"], 123, 108, 740, 16, color="#aebdcb")
    yield "header.svg", svg(locale, "Auto Explorer", 1100, 148, header)
    for key in ("download", "guide", "issues", "contribute"):
        content = '<path d="M1 1H229V43L219 53H1Z" fill="#152536" stroke="#8e744c"/><path d="m19 21 6 6-6 6" fill="none" stroke="#d7b575" stroke-width="2"/>'
        content += text_block(key, copy[key], 42, 33, 174, 16, weight=600)
        yield key + ".svg", svg(locale, copy[key], 230, 54, content)
    for index, key in enumerate(ICONS, 1):
        content = '<rect x="1" y="1" width="358" height="188" rx="12" fill="#111f2d" stroke="#344554"/>'
        content += '<path d="M24 170H80" stroke="#d7b575" stroke-width="3"/>'
        content += f'<g transform="translate(24 22)" fill="none" stroke="#d7b575" stroke-width="1.5">{ICONS[key]}</g>'
        content += f'<text x="310" y="40" font-size="12" fill="#8195a6">0{index}</text>'
        content += text_block(key + "_title", copy[key + "_title"], 24, 83, 310, 21, 2, weight=600)
        content += text_block(key + "_body", copy[key + "_body"], 24, 128, 310, 16, 2, color="#aebdcb")
        yield key + ".svg", svg(locale, copy[key + "_title"], 360, 190, content)


def flag(locale, target):
    image = RAW + "docs/assets/flags/" + locale["flag"] + ".svg"
    name = html.escape(locale["name"], quote=True)
    return f'<a href="{html.escape(target, quote=True)}"><img src="{image}" width="34" height="26" alt="{name}" title="{name}"></a>'


def readme_url(locale):
    return REPO + "/blob/master/" + ("README.md" if locale["locale"] == "en_US" else "docs/readme/README" + locale["suffix"] + ".md")


def presentation(locale, copy, locales, revisions, topic="Home", readme=False):
    assets = RAW + "docs/assets/presentation/" + locale["locale"] + "/"
    asset_url = lambda name: assets + name + "?v=" + revisions[name]
    suffix = locale["suffix"]
    image = "hero.svg" if topic == "Home" else "header.svg"
    output = START + f'\n<p align="center"><img src="{asset_url(image)}" width="1100" alt="Auto Explorer"></p>\n\n'
    destinations = {"download": REPO + "/releases/latest", "guide": WIKI + "Home" + suffix,
                    "issues": REPO + "/issues/new/choose", "contribute": WIKI + "Development" + suffix}
    output += '<p align="center">\n' + "\n".join(f'<a href="{url}"><img src="{asset_url(key + ".svg")}" width="180" alt="{html.escape(copy[key], quote=True)}"></a>' for key, url in destinations.items()) + "\n</p>\n\n"
    if readme:
        output += f'<details><summary>🌐 {html.escape(copy["languages"])}</summary>\n\n<p align="center">\n'
        output += "\n".join(flag(item, readme_url(item)) for item in locales) + "\n</p>\n\n</details>\n\n"
    else:
        output += '<p align="center">' + flag(locales[0], WIKI + topic)
        if suffix:
            output += " " + flag(locale, WIKI + topic + suffix)
        output += f' <a href="{WIKI}Languages#{topic.lower()}" aria-label="{html.escape(copy["languages"], quote=True)}">🌐</a></p>\n\n'
    if topic == "Home":
        output += '<p align="center">\n' + "\n".join(f'<a href="{WIKI}Usage{suffix}"><img src="{asset_url(key + ".svg")}" width="270" alt="{html.escape(copy[key + "_title"], quote=True)}"></a>' for key in ICONS) + "\n</p>\n\n"
    return output + END + "\n\n"


def home_table(text, copy):
    lines = text.splitlines()
    patterns = (r"- (\[[^\n]+?\]\([^\n)]+\))\s*[:：]\s*(.+)",
                r"\| (\[[^\n]+?\]\([^\n)]+\)) \| (.+) \|")
    for style, pattern in enumerate(patterns):
        rows = [(index, re.fullmatch(pattern, line)) for index, line in enumerate(lines)]
        rows = [(index, match) for index, match in rows if match]
        if rows:
            break
    if len(rows) != 6 or rows[-1][0] - rows[0][0] != 5:
        raise ValueError("Home guide navigation must contain all six adjacent guides")
    table = [f'| {copy["documentation"]} | {copy["purpose"]} |', '| --- | --- |']
    table.extend(f"| {match[1]} | {match[2]} |" for _, match in rows)
    return "\n".join(lines[:rows[0][0] - (2 if style else 0)] + table + lines[rows[-1][0] + 1:]) + "\n"


def paragraphs(text):
    return [part for part in re.split(r"\n\n+", text.strip()) if not part.startswith(("#", ">", "- ", "|", "[", "```"))]


def readme(locale, copy, locales, pages, revisions):
    home = pages["Home"]
    intro = paragraphs(home)[0]
    headings = {topic: re.search(r"^# (.+)$", text, re.M)[1] for topic, text in pages.items()}
    result = presentation(locale, copy, locales, revisions, readme=True) + "# Auto Explorer\n\n" + intro + "\n\n"
    result += f'[![CI]({REPO}/actions/workflows/ci.yml/badge.svg)]({REPO}/actions/workflows/ci.yml) [![MIT](https://img.shields.io/badge/license-MIT-d7b575)]({REPO}/blob/master/LICENSE)\n\n'
    result += "## " + copy["start"] + "\n\n" + "\n".join(re.findall(r"^\d+\. .+$", pages["Installation"], re.M)) + "\n\n"
    result += f'## {copy["behavior"]}\n\n| {copy["selection"]} | {copy["result"]} |\n| --- | --- |\n'
    result += "\n".join(f'| {copy[key + "_selection"]} | {copy[key + "_result"]} |' for key in ("one", "squad", "mixed", "excluded")) + "\n\n"
    sections = re.split(r"^## .+$", home, flags=re.M)
    result += "## " + copy["compatibility"] + "\n\n" + sections[2].strip() + "\n\n"
    result += "## " + copy["documentation"] + "\n\n" + sections[1].strip() + "\n\n"
    result += "## " + headings["Automatic-Updates"] + "\n\n" + paragraphs(pages["Automatic-Updates"])[0] + "\n\n"
    result += paragraphs(pages["Automatic-Updates"])[1] + '\n\n```sh\npython3 autoexplorer-updater.py --install-launcher\n```\n\n'
    result += "## " + headings["Development"] + "\n\n" + paragraphs(pages["Development"])[0] + "\n\n"
    result += '```sh\nnpm ci --ignore-scripts\nnpm run check\nnpm test\nnpm run build\n```\n\n'
    result += f'[{headings["Development"]}]({WIKI}Development{locale["suffix"]}) · [CONTRIBUTING.md]({REPO}/blob/master/CONTRIBUTING.md)\n\n'
    result += "## " + copy["license"] + "\n\n" + copy["attribution"] + "\n\n"
    result += f'[MIT]({REPO}/blob/master/LICENSE) · [0 A.D.](https://play0ad.com/) · [flag-icons]({REPO}/blob/master/docs/assets/flags/LICENSE)\n'
    result += "\n<sub>" + paragraphs(home)[-1] + "</sub>\n"
    return result


def outputs():
    locales, copy = load_sources()
    metadata = json.loads((ROOT / "mod/mod.json").read_text())
    version = metadata["dependencies"][0].split("=", 1)[1]
    for locale in locales:
        code = locale["locale"]
        messages = copy[code]
        assets = dict(graphics(code, messages, version))
        revisions = {name: hashlib.sha256(content.encode("utf-8")).hexdigest()[:12] for name, content in assets.items()}
        for name, content in assets.items():
            yield ROOT / "docs/assets/presentation" / code / name, content
        pages = {}
        for topic in TOPICS:
            path = ROOT / "docs/wiki" / (topic + locale["suffix"] + ".md")
            content = body(path.read_text(encoding="utf-8"))
            if topic == "Home":
                content = home_table(content, messages)
            if topic == "Development":
                section = (f'<!-- documentation-tooling:start -->\n\n## {messages["visuals"]}\n\n'
                           f'{messages["maintenance"]}\n\n'
                           '```sh\nnpm run docs:generate\nnpm run check\n```\n\n'
                           '`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`\n\n'
                           '<!-- documentation-tooling:end -->')
                if "<!-- documentation-tooling:start -->" in content:
                    content = re.sub(r"<!-- documentation-tooling:start -->.*?<!-- documentation-tooling:end -->", lambda match: section, content, flags=re.S)
                else:
                    content = content.rstrip() + "\n\n" + section + "\n"
            pages[topic] = content
            yield path, presentation(locale, messages, locales, revisions, topic) + content
        path = ROOT / ("README.md" if code == "en_US" else "docs/readme/README" + locale["suffix"] + ".md")
        yield path, readme(locale, messages, locales, pages, revisions)
    selector = "# 🌐\n\n"
    for topic in TOPICS:
        selector += "## " + topic + "\n\n<p>\n" + "\n".join(flag(locale, WIKI + topic + locale["suffix"]) for locale in locales) + "\n</p>\n\n"
    yield ROOT / "docs/wiki/Languages.md", selector.rstrip() + "\n"
    sidebar = f'# [Auto Explorer]({WIKI}Home)\n\n<p>\n' + "\n".join(flag(locale, WIKI + "Home" + locale["suffix"]) for locale in locales) + "\n</p>\n"
    yield ROOT / "docs/wiki/_Sidebar.md", sidebar
    yield ROOT / "docs/wiki/_Footer.md", f'[Auto Explorer]({REPO}) · [MIT]({REPO}/blob/master/LICENSE) · [🌐]({WIKI}Languages) · [flag-icons]({REPO}/blob/master/docs/assets/flags/LICENSE)\n'


def build(check=False):
    changed = []
    for path, content in outputs():
        content = content.rstrip() + "\n"
        if path.is_file() and path.read_text(encoding="utf-8") == content:
            continue
        changed.append(path.relative_to(ROOT).as_posix())
        if not check:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(content, encoding="utf-8")
    if check and changed:
        raise ValueError("Documentation output is stale; run npm run docs:generate: " + ", ".join(changed[:5]))
    print(f'Documentation {"verified" if check else "generated"}: {len(changed)} changed files.')


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Reject stale graphics, navigation, and READMEs")
    build(parser.parse_args().check)
