[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development) | [English (United Kingdom)](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-en-GB) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development)

# Development

Use Node.js 24 and Python 3. Prefer Docker for reproducible local checks. The mod has no npm runtime dependencies; release tools are pinned development dependencies.

## Architecture

| Path | Responsibility |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Command visibility, cavalry selection, and native localized tooltips |
| `mod/simulation/components/zz_local_autoscout.js` | Deterministic routing, squads, cancellation, and trusted GUI state queries |
| `mod/l10n/` | Native gettext catalogs and template |
| `updater/` | Optional external Flatpak launcher updater |
| `tests/` | Unit, packaging, updater, localization, and Wiki checks; disposable engine probes |
| `docs/wiki/` | Reviewed Wiki page sources, including all supported locale editions |

Reuse native movement and formation APIs. Keep routing deterministic, state serializable, and processing bounded. Do not inspect hidden terrain, issue commands to foreign units, or introduce downloaded host code execution.

## Required checks

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Simulation changes also need a real 0 A.D. 0.28.0 test when available. Disposable probes must not ship. Run localization probes when changing the native localization integration. Record what passed and what could not run.

## Every code change

Add meaningful automated tests for the changed behavior or contract, including regression coverage for fixes. Update the affected existing documentation and the relevant English Wiki pages in the same change. Update their translated counterparts in every supported locale too. This requirement also applies to internal changes: document relevant contracts, constraints, or verification procedures. Code review must include tests, existing documentation, and Wiki updates. The Wiki locale manifest must match the game catalogs; tests also check technical examples and language navigation.

The main repository stores Wiki sources for review. After stable changes reach `master`, a maintainer publishes those pages to the Wiki's separate Git repository and verifies the live pages. Do not treat source-only edits as a completed Wiki publication. The publication procedure is in [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Releases

`master` is stable and `dev` is integration. Stay on your current branch unless branch changes are authorized. Use Conventional Commits. Successful CI on `master` uses release-it to determine the version, update metadata and changelog, create a tag, and publish assets. Do not manually bump release versions or tags. Documentation-only commits do not require a game release.

See [repository instructions](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) and [contribution guidelines](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).
