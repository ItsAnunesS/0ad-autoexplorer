<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_US/header.svg?v=9939b44dbb05" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_US/download.svg?v=70ed37d3aeda" width="180" alt="Download"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_US/guide.svg?v=8dff9cae3ee0" width="180" alt="Read the guide"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_US/issues.svg?v=7c81a40f1950" width="180" alt="Report an issue"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_US/contribute.svg?v=d0b42464e15c" width="180" alt="Contribute"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation" aria-label="Languages">🌐</a></p>

<!-- presentation:end -->

# Installation

Use **0 A.D. 0.28.0**. Releases pin this exact game dependency; do not edit the dependency to bypass compatibility checks.

1. Download the `.pyromod` package from the [latest release](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest).
2. Open it with 0 A.D. to install the package.
3. In the mod manager, enable **0 A.D. Empires Ascendant** and then **Auto Explorer**.
4. Save the configuration and restart the game.
5. Start a single-player match, select owned cavalry or a Scout Ship, and look for the **AUTO** command. The label and tooltip follow the game language.

Scout Ships are available from the dock in the Village phase; their specific names depend on the civilization. Other ship classes do not receive automatic exploration.

## Manual installation

Extract the package into `local-autoscout` under your user mods directory. That folder must contain `mod.json` directly, without another nested folder.

| Platform | Typical directory |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpak | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| Windows | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

Custom XDG paths and portable installations can differ. Do not copy files into the game's system installation. Save your match and close the game before replacing an installed mod.

To disable the mod, deselect Auto Explorer in the mod manager and save and restart. Saves and replays created with the mod should be opened with a compatible version enabled.

Next: [Usage](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage) or [Automatic updates](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates).
