<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_US/hero.svg?v=9392798e1500" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_US/download.svg?v=70ed37d3aeda" width="180" alt="Download"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_US/guide.svg?v=8dff9cae3ee0" width="180" alt="Read the guide"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_US/issues.svg?v=7c81a40f1950" width="180" alt="Report an issue"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_US/contribute.svg?v=d0b42464e15c" width="180" alt="Contribute"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Languages">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_US/scout.svg?v=129c7d25c182" width="270" alt="One scout"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_US/squad.svg?v=19e2ff485e03" width="270" alt="Move together"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_US/control.svg?v=2fc40bd3cc7c" width="270" alt="You stay in control"></a>
</p>

<!-- presentation:end -->

# Auto Explorer Wiki

Auto Explorer adds automatic exploration for owned cavalry and Scout Ships in **0 A.D. 0.28.0**. Send one scout or select several to explore together. This independent community mod is licensed under MIT.

## Start here

| Documentation | Purpose |
| --- | --- |
| [Installation](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation) | install the mod and enable its dependencies. |
| [Usage](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage) | explore alone, use squads, and resume manual control. |
| [Automatic updates](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates) | optional Linux Flatpak launcher integration. |
| [Troubleshooting](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting) | missing commands, incompatible mods, and interrupted exploration. |
| [Localization](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization) | game translations and translated Wiki pages. |
| [Development](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development) | architecture, testing, contributions, and releases. |

## Supported behavior

Only owned cavalry and ships with both `Ship` and `ScoutShip` classes can explore. Mounted traders, fishing boats, trading ships, other warships, and foreign units are excluded. Mixed selections create separate land and naval squads and leave ineligible units on their existing tasks. Manual commands cancel exploration only for their recipients.

Land squads use the game's closed-column formation. Naval squads share destinations through native ship movement and wait or regroup to stay together. Scouts follow already explored terrain boundaries without revealing hidden information. Ships target water at least one meter deep with an explored shoreline margin, including accessible seas, rivers, and lakes. Native pathfinding handles routes and obstructions; blocked destinations are retried. Owned healable troops and villagers can automatically retreat to the nearest compatible own healer at 30% health and resume their previous tasks at 85%. Both limits and the feature are configurable. Explorers pause exploration during recovery, then rejoin their squad. Three routing modes, selection status, and visible discovery notices help manage scouting. Multiplayer remains unvalidated and requires matching mods.

Automatic treasure collection is enabled for active explorers. A squad member collects nearby visible chests, cargo, and shipwreck treasures that native movement can reach, then rejoins exploration. Disable collection in AutoExplorer options. Decorative wrecks and ordinary resource deposits are not treasures.

Damage memory and visible enemy risk assessment help explorers avoid dangerous areas and treasure detours. Both are configurable in AutoExplorer options. If no safe known destination exists, the squad waits and retries instead of ending exploration.

Complementary routes help separate squads cover different areas. Land and water squads coordinate independently using their current destinations, route corridors, and recent observed movement. Coordination is enabled by default, with configurable separation and coverage memory; narrow passages and limited safe frontiers can still be shared.

## Documentation languages

English is the default and canonical documentation. The language selector provides the same seven documentation topics in US English and all 27 translation locales supported by the mod, including British English. Wiki editions use the locale list in `docs/wiki-locales.json`, checked against the actual mod catalogs. Pages do not automatically switch based on your GitHub or game language.

New translated editions were produced with automated translation and need review by fluent speakers. Coverage and navigation checks do not prove linguistic accuracy.

[Releases](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Source code](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Report an issue](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
