<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/download.svg" width="180" alt="Download"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-en-GB"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/guide.svg" width="180" alt="Read the guide"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/issues.svg" width="180" alt="Report an issue"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-en-GB"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/contribute.svg" width="180" alt="Contribute"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-en-GB"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/gb.svg" width="34" height="26" alt="English (United Kingdom)" title="English (United Kingdom)"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Languages">🌐</a></p>

<!-- presentation:end -->

# Usage

## One scout

Select one owned cavalry unit and click **AUTO**. The tooltip is **Explore automatically**. The unit explores accessible land along the frontier of known terrain and uses a passive stance. Its previous stance is restored when exploration stops.

## A squad

Select several owned cavalry units and click **AUTO** once. The tooltip is **Explore automatically as a squad**. They share destinations and use the game's closed-column formation. Widely separated members gather before continuing, and the squad waits for its members.

Separate activations create separate squads. A mixed selection affects only eligible cavalry. Infantry, civilians, traders, and foreign units are not sent exploring.

## Stop or redirect

Click **AUTO** again when the selected cavalry is already exploring. The tooltip becomes **Stop automatic exploration**. Normal manual orders also cancel automatic exploration for their recipients. Commanding one member does not cancel the rest of the squad.

## Limits

The mod does not reveal unexplored terrain, inspect hidden enemies, or guarantee a scout's survival. It avoids known hostile territory, tries another destination after temporary routing failures, and stops when no suitable exploration target remains. It does not embark units or cross water.

If a scout stops unexpectedly, see [Troubleshooting](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-en-GB).
