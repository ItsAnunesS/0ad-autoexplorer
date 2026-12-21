<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/header.svg?v=8c72f80db9fc" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/download.svg?v=3acfafc5efb0" width="180" alt="Download"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-en-GB"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/guide.svg?v=c26497b3e4c9" width="180" alt="Read the guide"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/issues.svg?v=5ba3d7fea0eb" width="180" alt="Report an issue"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-en-GB"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/contribute.svg?v=799608ca9c3f" width="180" alt="Contribute"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-en-GB"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/gb.svg" width="34" height="26" alt="English (United Kingdom)" title="English (United Kingdom)"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="Languages">🌐</a></p>

<!-- presentation:end -->

# Localization

## In the game

Runtime command text uses `translateWithContext("Auto Explorer", "Complete English message")`. The game selects the active locale and supplies the English fallback. Individual, squad, and stop actions are separate complete messages; translated fragments must not be joined to build grammatical sentences.

`mod/l10n/` contains catalogs for all 27 translation locales shipped in the supported 0 A.D. 0.28.0 build. US English is the source. Initial translations need review by fluent speakers. The mod name and metadata remain English because the mod selector displays metadata verbatim. Host updater CLI output also stays English.

After changing source messages:

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

Update every target-language PO file before validation. Checks reject stale templates, missing or obsolete messages, empty translations, duplicate entries, and fuzzy entries. `msgfmt --check` provides an additional gettext syntax check when available. The native GUI probe checks actual dictionary loading and fallback; it does not prove linguistic quality.

## In the Wiki

English pages use unsuffixed names, with `Home` as the entry point. Every other supported locale has a complete set of pages with a locale suffix, for example `Installation-pt-BR` and `Installation-ja`. The Wiki covers US English plus every locale with a PO catalog in `mod/l10n/`, including British English. `docs/wiki-locales.json` records native language names and stable page suffixes. The shared sidebar presents English topics first, followed by language entry points.

Each content page links to its English edition and the topic's language selector on the Languages page. That selector links directly to the same topic in every language. GitHub hosts separate pages; this project supplies explicit navigation instead of automatic locale detection. Wiki translations are maintained as Markdown, independently of the game's PO message text, while the supported locale sets must match.

When adding a mod locale, update the Wiki locale manifest, translate all seven documentation topics, and update page navigation, the language selector, and the sidebar. The Wiki tests compare coverage against the actual mod catalogs, validate destinations and technical examples, and reject missing locale editions. When changing a page, update every existing translation before publishing. Initial automated translations need review by fluent speakers; automated checks verify structure and coverage, not meaning or terminology.

Source and publication instructions: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Recovery, modes, and discoveries

The native options category, exploration status, mode labels, recovery status, and discovery notices use the same contextual catalogs as the exploration command. Preserve named coordinate placeholders exactly when translating notices. Configuration keys, network command identifiers, and simulation status codes stay in English; they are not user-facing labels.
