<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/header.svg?v=8c72f80db9fc" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/download.svg?v=3acfafc5efb0" width="180" alt="Download"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-en-GB"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/guide.svg?v=c26497b3e4c9" width="180" alt="Read the guide"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/issues.svg?v=5ba3d7fea0eb" width="180" alt="Report an issue"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-en-GB"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/contribute.svg?v=799608ca9c3f" width="180" alt="Contribute"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-en-GB"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/gb.svg" width="34" height="26" alt="English (United Kingdom)" title="English (United Kingdom)"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Languages">🌐</a></p>

<!-- presentation:end -->

# Troubleshooting

## Missing AUTO button

Check that Auto Explorer is enabled after the base game, restart, and select owned cavalry or a Scout Ship. Other ships, mounted traders, and non-cavalry land units are excluded. Mixed selections display the command when eligible scouts are present. The badge may be translated in your game language.

## Incompatible or missing mod

Use 0 A.D. 0.28.0. Enable the base game and Auto Explorer together. For manual installs, confirm `local-autoscout/mod.json` exists directly under your user mods directory. Download the matching release instead of changing its dependency metadata.

## Scout pauses or stops

A squad can wait for regrouping, a blocked member, or a route. A manual order cancels exploration for its recipients. Full exploration or a lack of accessible destinations can stop it. Cavalry cannot cross water. Scout Ships require sufficiently deep water with an explored margin near their targets, and cannot cross land between disconnected seas or lakes. A naval squad may also wait for a slower member. See [Usage](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-en-GB) for expected behavior.

If exploration repeatedly stops despite accessible unexplored land and no manual commands, report the map, game and mod versions, selected units, reproduction steps, and relevant logs. Do not assume every stop has the same cause.

## Updater skips a release

Close the game after saving, then run `--check` or `--update`. Check connectivity and game compatibility. A v0.2.0 host updater needs manual reinstallation before it can accept translation catalogs. Failed updates preserve the installed mod. See [Automatic updates](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-en-GB).

## Mouse position or graphics problems

This mod does not configure display scaling, window mode, drivers, or GPU selection. These issues require separate game and desktop diagnosis. Report your platform, game version, display mode, resolution, scaling, and whether the issue also occurs with Auto Explorer disabled. Do not replace graphics settings as a mod troubleshooting shortcut.

## Logs and support

On the standard Linux Flatpak profile, logs are usually under `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Custom paths can differ. Review logs before sharing them and remove personal data. Use the [issue templates](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) for reproducible reports.

## A wounded unit does not retreat or resume

Check AutoExplorer options, the health thresholds, and whether an own healer can heal that unit. Manual commands suppress retreat for ten seconds. Recovery does not begin without a compatible healer. It uses native running and pathfinding, so an unreachable or busy healer can delay healing. If all healers disappear during recovery, the unit waits; issue an order to take control immediately. Saved work resumes only after the configured recovery threshold. Disabling recovery resumes saved tasks.

## Too many notices or unexpected exploration routes

Disable discovery notices or choose a different default mode in AutoExplorer options. The mode command changes an active squad together; its tooltip shows current preferences. Long-distance routing favors farther known frontiers and cannot cross forbidden terrain or reveal hidden information.

## A chest or wreck is not collected

Enable automatic treasure collection in AutoExplorer options and activate exploration. Only actual native treasures qualify; a decorative shipwreck or ordinary resource deposit cannot be collected this way. The target must be currently visible, neutral or owned, within the search radius, outside enemy territory, and reachable by that explorer's native movement class. A chest across water needs a reachable naval collector; cavalry cannot cross the sea.

A unit recovering health or evading danger does not collect. Another own squad may already reserve the target. Stalled paths time out and wait sixty seconds before retry. A competing player may collect the same treasure first; native reward handling prevents duplicate rewards.

## Explorers are waiting for a safer route

Check for nearby visible armed enemies or recent explorer damage. The squad stays enabled while waiting and retries after a threat moves, becomes hidden, or a remembered area expires. A chest can be reachable but rejected because its route crosses danger. Native manual commands always take control immediately.

AutoExplorer options independently disable damage memory and visible enemy avoidance. Memory defaults to 120 seconds and 48 meters; visible enemies get a 24-meter margin beyond weapon range plus footprint clearance. Lower these values for narrow passages if desired. Disabling memory clears its records. Recovery to a healer keeps priority and is not rerouted by these exploration safeguards.

## Squads still share a route or area

Create separate exploration activations; units activated together belong to the same squad per movement domain. Land and water squads coordinate separately. Increase the desired separation or coverage memory in AutoExplorer options if you want stronger area separation.

The feature prefers complementary destinations and corridors without reserving exclusive territory. Narrow passages, limited safe frontiers, native pathfinding, and safety escapes can still overlap. A moving squad adopts updated preferences at its next destination choice. Paused squads release live claims, while positions already observed remain in coverage memory until expiry. Disabling complementary routes clears that memory and restores the previous routing preferences.
