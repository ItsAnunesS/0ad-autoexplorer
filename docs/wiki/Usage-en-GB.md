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

## Automatic recovery

Open the native game options and select the AutoExplorer category. Recovery is enabled by default for owned healable troops and villagers, including units that are not exploring. At or below 30% health, a unit runs toward the nearest compatible own healer and waits within healing range. The healer keeps its normal behavior; the mod never steals an allied healer or replaces a healer's manual orders.

At 85% health, the unit resumes its saved order queue, such as gathering, building, movement, or combat. An explorer rejoins its original squad instead. Change both percentages or disable recovery in the options. The resume limit must exceed the retreat limit; invalid combinations use 30% and 85%.

Without a healer when damage occurs, the unit keeps its current orders. If its healer disappears after retreat begins, it seeks another; if none remains, it waits until one becomes available or you give a manual order. A manual command cancels recovery and takes priority for ten seconds. Recovery reacts to damage events and enabling the feature; it does not continually scan idle armies. Native pathfinding still determines whether a healer is reachable. Recovery cannot guarantee survival.

## Exploration modes and status

The mode button cycles the entire selected active squad through these modes. Selecting one squad member changes that squad; separate land and naval squads remain separate. The options category sets the default for new squads.

| Mode | Routing preference |
| --- | --- |
| Balanced | nearby frontiers weighted by surrounding unexplored space. |
| Nearby | closest known frontier to cover the surrounding area first. |
| Long distance | farther known frontiers to expand scouting sooner. |

Modes change destination preference, not movement speed, visibility, or terrain eligibility. Cavalry still stays on land and Scout Ships on water. The AUTO tooltip reports exploring, regrouping, evading danger, waiting for another route, or no reachable frontier. A healing icon reports retreating, recovering health, or waiting for a healer for selected recovering units.

## Discovery notices

Active explorers can report food, fish, wood, stone, metal, and visible enemy civic centers in local chat, with map coordinates. Disable these notices in AutoExplorer options. Only entities currently visible within an explorer's vision qualify; fogged and hidden entities are not inspected. Notices are local to the player, not messages sent to opponents.

The first scan establishes a baseline. Subsequent scans run every two simulation seconds, merge resources of the same kind within 128-meter grid cells, prioritize enemy centers, and emit at most one notice every fifteen seconds. Discoveries during the cooldown are merged without a delayed flood. The record is capped at 1,024 areas per player. Notices mean first observation by active explorers, not necessarily a resource the player has never seen before.

## Treasure collection

Active explorers automatically collect nearby visible treasures, including resource chests, floating cargo, and collectible shipwrecks. This is enabled by default and can be disabled in AutoExplorer options. Objects must have the native treasure component; decorative wrecks, mines, forests, and ordinary gatherable resources do not qualify.

One eligible member collects while the rest of the squad waits. The closest reachable treasure and collector are selected together, with deterministic entity-ID ties. Cavalry and naval squads keep separate targets and reserve treasures to avoid sending multiple own squads to the same reward. Collection uses the game's native ability, time, and reward. No resources are created directly by the mod.

Only neutral or own treasures currently visible within an explorer's vision, at most 64 meters away, qualify. Enemy territory is excluded. Native movement reachability keeps cavalry on land and ships on navigable water, including collecting from the edge of a large wreck when reachable. Visibility is checked before target metadata. The AUTO tooltip shows collection status.

After collection, a taken or vanished target, or cancellation, the squad resumes scouting and regroups if needed. Manual commands, healer recovery, and native evasion take priority. Disabling collection ends active detours. Searches run once per simulation second per active squad using the existing exploration timer. A stalled detour is abandoned after ten seconds without progress, or thirty seconds overall; failed targets wait sixty seconds before retry, with at most 128 retry entries per squad.

## Danger memory and visible threats

Open AutoExplorer options to configure the two independent safeguards. Both are enabled by default. Damage memory records where an active explorer was injured, even if the attacker was hidden; it never locates that attacker. Land and water memories are separate. New damage refreshes the area. Disabling memory clears its records.

| Setting | Default | Allowed values |
| --- | --- | --- |
| Damage memory duration | 120 seconds | 15 to 600 seconds |
| Damage area radius | 48 meters | 16 to 128 meters |
| Extra enemy attack range margin | 24 meters | 8 to 64 meters |

Visible risk assessment considers enemy units and armed structures that can damage that explorer, including individual soldiers, groups, towers, and fortresses. Capture-only and slaughter-only abilities do not count. The avoidance radius includes weapon range, unit and structure sizes, and the configured margin. Moving or newly hidden threats are reassessed every simulation second; hidden enemy positions are never followed.

Explorers reject destinations and straight waypoint segments that cross danger circles. If already exposed, the squad first looks for an outward route to explored terrain. If no safe known route is available, the AUTO tooltip reports that it is waiting for a safer route. Exploration stays enabled and retries once per second as threats move or memories expire. Treasure detours and regrouping use the same risk checks.

Manual commands and healer recovery retain priority and their native movement behavior. The safeguards apply to exploration, not to orders you give manually or to the healer retreat route. Change the thresholds or disable either safeguard if a narrow passage remains blocked. Changing the memory duration affects new damage records; the radius applies to existing records too.

Risk checks use currently visible enemies within 192 meters of active explorers, up to 64 threat areas per movement domain, and at most 64 remembered damage areas per player. Damage locations are merged in 32-meter cells. The checks are conservative heuristics for waypoint selection. Native pathfinding still handles terrain and obstacles and may bend a route; these checks do not guarantee survival or predict unseen reinforcements.

## Complementary squad routes

Start exploration separately for each squad you want to coordinate. Units activated together remain one squad per movement domain. Different land squads prefer different areas; naval squads coordinate with other naval squads independently. The feature is enabled by default in AutoExplorer options.

| Setting | Default | Allowed values |
| --- | --- | --- |
| Desired exploration separation | 96 meters | 48 to 240 meters |
| Recent coverage memory | 90 seconds | 15 to 300 seconds |

New destinations prefer areas away from other squads' goals and straight route corridors. Recent positions visited by other squads receive a smaller avoidance preference. A squad does not penalize its own trail. The first 32 meters of each planned corridor are excluded from corridor comparison, allowing groups to leave the same base. Goals still influence area selection there.

These are preferences rather than exclusive territories. If only one safe frontier or narrow passage is available, squads may share it instead of stopping. Existing routing modes still apply. Coordination does not split a squad, merge squads, reveal hidden terrain, or guarantee zero overlap. Native pathfinding can curve around obstacles and use shared passages.

Danger checks, native evasion, healer recovery, and manual commands retain priority. Exposed squads ignore coordination while escaping. Squads that pause for healing, regrouping, danger, or treasure collection release their live frontier claims; recently observed coverage remains until expiry. Treasure ownership and collection reservations keep their existing behavior.

Disable complementary routes to remove area and corridor preferences and clear coverage memory. The older exact-destination avoidance remains. Changes apply when the next destination is planned, without constantly interrupting moving squads. Coverage duration changes affect new or refreshed samples. Separation changes affect the next destination choice.

Coverage samples actual owned explorer positions once per simulation second in 48-meter cells, with at most 256 records per player and a separate group identity in each record. Expired records disappear automatically. Coverage memory records observed positions, not unvisited destinations. Coordination never reads enemy metadata or hidden terrain.
