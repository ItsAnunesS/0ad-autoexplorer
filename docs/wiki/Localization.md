[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization) | [Português (Brasil)](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-pt-BR)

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

English pages use unsuffixed names, with `Home` as the entry point. Brazilian Portuguese uses `-pt-BR` suffixes, for example `Installation-pt-BR`. Every content page begins with links to both languages. The shared sidebar presents English first.

GitHub Wiki hosts separate pages; this project provides language navigation instead of automatic locale detection. Wiki translations are not loaded from the game's PO catalogs. Currently the Wiki supports English and Brazilian Portuguese, independently of in-game language coverage.

To add a documentation language, translate each English content page, use consistent locale suffixes, update language links and the sidebar, and extend `tests/test_wiki.py` to cover the new locale. Review meaning and terminology with fluent speakers. When changing a page, update every existing translation before publishing.

Source and publication instructions: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).
