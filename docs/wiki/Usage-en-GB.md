<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/header.svg?v=8c72f80db9fc" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/download.svg?v=3acfafc5efb0" width="180" alt="Download"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-en-GB"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/guide.svg?v=c26497b3e4c9" width="180" alt="Read the guide"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/issues.svg?v=5ba3d7fea0eb" width="180" alt="Report an issue"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-en-GB"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/contribute.svg?v=799608ca9c3f" width="180" alt="Contribute"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-en-GB"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/gb.svg" width="34" height="26" alt="English (United Kingdom)" title="English (United Kingdom)"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Languages">🌐</a></p>

<!-- presentation:end -->

# Usage

## One scout

Select one owned cavalry unit or Scout Ship and click **AUTO**. The tooltip is **Explore automatically**. Cavalry explores land; Scout Ships explore water. Other ship classes are excluded. Scouts use a passive stance and their previous stance is restored when exploration stops.

## A squad

Select several eligible units and click **AUTO** once. The tooltip is **Explore automatically as a squad**. One activation creates a cavalry squad and a separate naval squad when both types are selected. Each squad shares its own destinations, regroups when widely separated, and waits for its members.

Cavalry uses the game's closed-column formation. Ships cannot use land formations, so naval squads use native ship group movement toward common destinations. Separate activations create independent squads. Infantry, civilians, mounted traders, fishing boats, trading ships, other warships, and foreign units keep their existing tasks.

## Stop or redirect

Click **AUTO** again when the selected eligible units are already exploring. The tooltip becomes **Stop automatic exploration**. Normal manual commands also cancel exploration for their recipients. Commanding one member leaves the rest of that squad and other squads active.

## Limits

The mod never reveals hidden terrain or reads hidden water depths or enemy ownership. Naval destinations need at least one meter of water and an already explored margin matching the ships' movement clearance. Seas, accessible rivers, and lakes qualify; this is a water filter, not a saltwater detector. Ships never explore land and cavalry never explores water.

Native pathfinding handles coastlines, obstacles, and connected routes. Unreachable destinations are temporarily blocked and another target is tried. The mod does not embark, unload, fish, or trade automatically, guarantee complete coverage, or guarantee a scout's survival. A Scout Ship may already carry passengers; exploration does not change them.

If a scout stops unexpectedly, see [Troubleshooting](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-en-GB).
