<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_US/header.svg?v=9939b44dbb05" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_US/download.svg?v=70ed37d3aeda" width="180" alt="Download"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_US/guide.svg?v=8dff9cae3ee0" width="180" alt="Read the guide"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_US/issues.svg?v=7c81a40f1950" width="180" alt="Report an issue"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_US/contribute.svg?v=d0b42464e15c" width="180" alt="Contribute"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="Languages">🌐</a></p>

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
