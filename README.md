# Auto Explorer for 0 A.D.

[![CI](https://github.com/ItsAnunesS/0ad-autoexplorer/actions/workflows/ci.yml/badge.svg)](https://github.com/ItsAnunesS/0ad-autoexplorer/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Automatic exploration for owned cavalry in **0 A.D. 0.28.0**. Send one horse to scout, or select several cavalry units to explore together as a squad.

## Wiki

The [GitHub Wiki](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki) provides installation, usage, updater, troubleshooting, development, and translation guides. English is the default. The [language selector](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages) provides every topic in US English and all 27 translation locales available in the mod, including British English. The [versioned Wiki sources](docs/wiki/Home.md) are reviewed alongside code; see [CONTRIBUTING.md](CONTRIBUTING.md#wiki-sources-and-publication) for publication and translation maintenance. GitHub hosts the language editions as separate pages. New automated translations need review by fluent speakers; tests verify locale coverage, navigation, and unchanged technical examples.

## Features

- Cavalry-only activation, enforced in both the interface and simulation.
- Mixed selections send only cavalry. Infantry, civilians, and traders keep their orders.
- Squad members share destinations and use the game's native closed-column formation.
- Widely separated cavalry regroup before exploring, and squads wait for their members.
- Manual orders cancel exploration only for the commanded units. The rest of the squad continues.
- Scouts use a passive stance while exploring. Their previous stance is restored when scouting stops.
- Destinations follow the frontier of already explored terrain. The mod does not reveal the map or inspect hidden terrain and enemy ownership.
- Temporary failures cause the squad to try a different destination.
- Waypoint handoff accounts for cavalry speed and simulation timing to reduce stop-start movement.

## Install

1. Download the `.pyromod` asset from the [latest release](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest).
2. Open it with 0 A.D. The game installs the package and opens the mod manager.
3. Enable **0 A.D. Empires Ascendant** and **Auto Explorer**, in that order, then save and restart.

For a manual installation, extract the package contents into a folder named `local-autoscout` under your user mods directory:

| Platform | Typical directory |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpak | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| Windows | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

Custom XDG paths and portable installations may use different directories. The extracted folder must contain `mod.json` directly. No changes to the game's installed files are required.

## Use

1. Start a match and select cavalry, optionally alongside other owned units.
2. Click the **AUTO** command, whose tooltip is **Explore automatically** or **Explore automatically as a squad**.
3. The selected cavalry explores together. Other selected units stay on their existing tasks.
4. Click **AUTO** again to stop, or issue a normal order to take control of individual squad members.

One cavalry unit works independently. Separate activations create separate squads. Traders are excluded even when mounted.

## Languages

The exploration button and its help follow the game's selected language through the [native 0 A.D. localization API](https://docs.wildfiregames.com/pyrogenesis/classL10n.html). No separate mod language setting is needed. Complete contextual messages cover individual exploration, squad exploration, stopping, help, and the short command badge. Unavailable translations fall back to the original English through the engine.

Catalogs cover all 27 translation locales distributed with the supported 0 A.D. 0.28.0 build: Catalan, Czech, German, Greek, British English, Spanish, Basque, Finnish, French, Galician, Hungarian, Indonesian, Italian, Japanese, Korean, Dutch, Polish, Brazilian Portuguese, European Portuguese, Russian, Slovak, Swedish, Turkish, Ukrainian, Vietnamese, Simplified Chinese, and Traditional Chinese. US English is the source language. This coverage refers to the supported release, not every partial translation available upstream.

Initial translations need review by fluent speakers; automated checks verify coverage and integration, not linguistic quality. To contribute, edit `mod/l10n/<locale>.autoexplorer.po` and run the checks described in [CONTRIBUTING.md](CONTRIBUTING.md). Source message changes also require `npm run translations:extract` and updates to every catalog. The proper name Auto Explorer and the mod-selector metadata remain in English; 0 A.D. displays mod metadata verbatim. External updater commands and canonical project documentation are also English; translated Wiki pages are available separately.

## Compatibility and limitations

- Targets exactly **0 A.D. 0.28.0**. Other versions require compatibility testing.
- Integration testing covers single-player matches. Multiplayer requires every participant to load the same simulation mod and is not yet validated.
- The algorithm explores accessible land. It does not embark units, cross water, or guarantee that every pocket of terrain can be reached.
- Hostile territory is avoided when it is already known, but scouting is not a guarantee of survival.
- Incompatible mods that replace the same command or component APIs may require adaptation.
- Game saves and replays using this mod should be opened with a compatible mod version enabled.

## Automatic updates on Linux Flatpak

An optional external updater checks this repository's stable GitHub Releases **before the game starts**. It supports the Linux Flatpak installation `com.play0ad.zeroad` and requires Python 3, with no additional Python packages.

1. Install Auto Explorer normally first.
2. Download `autoexplorer-updater.py` from the latest GitHub Release.
3. Enable the launcher integration:

```sh
python3 autoexplorer-updater.py --install-launcher
```

The regular **0 A.D.** desktop entry then checks for updates before opening the game. It preserves the icon and editor action, uses a reversible per-user launcher override, and leaves the Flatpak package and graphics settings untouched. Direct `flatpak run` commands bypass the updater.

The updater verifies the release checksum, validates archive paths and mod metadata, and checks compatibility with the actual installed game version. It keeps a backup before replacing the mod and restores the old directory if activation fails. Updates are postponed while any 0 A.D. instance is running, including if the game starts during a download. Network failures keep the existing version and still launch the game. It does not downgrade versions, install prereleases, change a development checkout, or update itself automatically.

**Upgrading the v0.2.0 updater:** download the current `autoexplorer-updater.py` and run `--install-launcher` again. The older updater rejects packages containing the newly supported `l10n/` directory and keeps the existing mod intact. Updater code is intentionally never replaced automatically.

Manual checks and updates:

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

Backups are stored in `~/.local/share/0ad-autoexplorer/backups/`. No account, token, background service, or scheduled task is required. Each launch contacts the public GitHub API when an update can be checked. Checksums detect damaged downloads; release authenticity relies on HTTPS and control of the GitHub repository.

To restore the previous desktop launcher:

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

This optional updater is separate from the game's built-in mod.io downloader. Windows, macOS, and non-Flatpak users can continue installing `.pyromod` releases manually.

## Development

Requires Node.js 24 and Python 3. No third-party Python packages are needed. Release tooling is a development dependency; the installed mod has no npm runtime dependencies.

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Build output is written to `dist/`, including a reproducible `.pyromod` archive, the optional updater, and `SHA256SUMS` covering both assets.

Unit tests can also run without npm dependencies:

```sh
node --test tests/*.test.cjs
python3 -m unittest discover -s tests -p 'test_*.py'
```

Use the installed game's APIs for integration checks. `tests/engine-probe.js` is a test-only script that creates extra cavalry and checks actual movement, formation cohesion, mixed-selection filtering, and partial manual cancellation. Never ship this script in the mod package.

`tests/continuity-probe.js` measures a single scout for five simulated minutes, including stationary time, idle samples, and explored area. Load each probe separately in a disposable test mod after the runtime component. The `-autostart-nonvisual` option can accelerate controlled simulation tests without affecting the graphical settings. Stop the test process after its result is logged. Test probes are excluded from release archives.

`tests/i18n-probe.js` verifies all catalog entries through the actual GUI localization API, including English fallback. Load it in a disposable GUI page whose `init` function runs the probe, after `gui/common/l10n.js`, with `gui/i18n-expected.json` mapping each locale to its source/translation pairs. Include `en_US` with source strings as expected values. The probe changes only process-local locale configuration, never saves it, and exits with an `AUTOEXPLORER_I18N_OK` log marker. Keep it out of production mods. Automated catalog validation cannot replace review by fluent speakers.

## Branches and automatic releases

- `master`: stable code and the only release branch.
- `dev`: integration branch for normal development.
- `feat/*`, `fix/*`, and `docs/*`: short-lived branches normally merged into `dev`.

Pull requests into `master` and `dev` run validation, unit tests, and package checks. On pushes to `master`, a successful verification job runs release-it. Conventional Commits determine the next version:

| Commit | Release |
| --- | --- |
| `fix: keep a scout with its squad` | Patch |
| `feat: add squad exploration` | Minor |
| `feat!: change saved-state format` or a `BREAKING CHANGE:` footer | Major |
| `docs:`, `test:`, `chore:` without a release-worthy change | No release |

The initial feature release starts at `0.1.0`. The workflow updates `mod.json`, package metadata, and the changelog; creates a `vX.Y.Z` tag; and publishes a GitHub Release with the mod, optional updater, and checksums. **Do not create release tags or edit release versions manually.** No npm publication or personal access token is required. After a release, merge `master` back into `dev` to keep generated metadata synchronized.

## Contributing and support

Every code change must add meaningful tests and update affected existing documentation plus the relevant Wiki pages and their translations. See [CONTRIBUTING.md](CONTRIBUTING.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md), and [SECURITY.md](SECURITY.md). Use the repository issue templates for bugs and feature requests.

## License and attribution

Original Auto Explorer code is licensed under the [MIT License](LICENSE). 0 A.D., its engine, and its assets remain the work of [Wildfire Games](https://play0ad.com/) and their contributors under their respective licenses. This package does not redistribute the game's code or artwork; its command icons are supplied by the installed game. Auto Explorer is an independent community mod, not an official Wildfire Games product.
