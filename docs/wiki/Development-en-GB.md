<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/header.svg?v=8c72f80db9fc" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/download.svg?v=3acfafc5efb0" width="180" alt="Download"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-en-GB"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/guide.svg?v=c26497b3e4c9" width="180" alt="Read the guide"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/issues.svg?v=5ba3d7fea0eb" width="180" alt="Report an issue"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-en-GB"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_GB/contribute.svg?v=799608ca9c3f" width="180" alt="Contribute"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-en-GB"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/gb.svg" width="34" height="26" alt="English (United Kingdom)" title="English (United Kingdom)"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Languages">🌐</a></p>

<!-- presentation:end -->

# Development

Use Node.js 24 and Python 3. Prefer Docker for reproducible local checks. The mod has no npm runtime dependencies; release tools are pinned development dependencies.

## Architecture

| Path | Responsibility |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Command visibility, eligible cavalry and Scout Ship selection, and native localized tooltips |
| `mod/simulation/components/zz_local_autoscout.js` | Deterministic routing, squads, cancellation, and trusted GUI state queries |
| `mod/l10n/` | Native gettext catalogs and template |
| `updater/` | Optional external Flatpak launcher updater |
| `tests/` | Unit, packaging, updater, localization, and Wiki checks; disposable engine probes |
| `docs/wiki/` | Reviewed Wiki page sources, including all supported locale editions |

Reuse native movement APIs. Cavalry uses native formations; ships use the null formation and native distributed group movement. Partition mixed selections into independent land and naval groups. Use each ship movement class clearance and at least one meter of water at known destination samples; never inspect hidden shoreline samples. Native pathfinding validates actual routes. Keep one shared player timer and preserve saved cavalry state.

 Keep routing deterministic, state serializable, and processing bounded. Do not inspect hidden terrain, issue commands to foreign units, or introduce downloaded host code execution.

## Required checks

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Simulation changes also need a real 0 A.D. 0.28.0 test when available. `tests/naval-probe.js` runs three actual Scout Ships on `scenarios/treasure_islands`, checks water targets, cohesion, exploration progress, separation from cavalry, unchanged fishing orders, and partial manual cancellation. Load it after the runtime component in a disposable test mod and use an isolated XDG profile; never install probes into the production mod. Disposable probes must not ship. Run localization probes when changing the native localization integration. Record what passed and what could not run.

## Every code change

Add meaningful automated tests for the changed behavior or contract, including regression coverage for fixes. Update the affected existing documentation and the relevant English Wiki pages in the same change. Update their translated counterparts in every supported locale too. This requirement also applies to internal changes: document relevant contracts, constraints, or verification procedures. Code review must include tests, existing documentation, and Wiki updates. The Wiki locale manifest must match the game catalogs; tests also check technical examples and language navigation.

The main repository stores Wiki sources for review. After stable changes reach `master`, a maintainer publishes those pages to the Wiki's separate Git repository and verifies the live pages. Do not treat source-only edits as a completed Wiki publication. The publication procedure is in [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Releases

`master` is stable and `dev` is integration. Stay on your current branch unless branch changes are authorized. Use Conventional Commits. Successful CI on `master` uses release-it to determine the version, update metadata and changelog, create a tag, and publish assets. Do not manually bump release versions or tags. Documentation-only commits do not require a game release.

See [repository instructions](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) and [contribution guidelines](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Recovery and discovery contracts

`mod/simulation/components/zz_local_recovery.js` wraps native health notifications and validates synchronized settings commands. AI players are unaffected until their own settings command enables recovery. Recovery uses a separate shared 500-millisecond player timer while pending or recovering units exist, with at most 32 new candidates per turn. Compatible own healers are sorted by entity ID for deterministic distance ties. Saved native order queues are deep copies; ownership, death, garrisoning, manual cancellation, and formation departure must preserve control boundaries. Fully healed units remain eligible to finish recovery even though native health reports them as unhealable.

`mod/gui/options/zz_local_autoexplorer_options.js` appends one category before native options are frozen. `mod/gui/session/zz_local_recovery.js` synchronizes preferences through network commands, adds mode and recovery status UI, and translates complete messages. Simulation code must never read local preferences directly. Replay playback does not post preference commands.

`mod/simulation/components/zz_local_scout_notifications.js` queries nearby identities but checks actual visibility before inspecting entity metadata. Resource cells and notification limits are serializable player state. Discovery is informational and cannot drive hidden-state routing. `tests/recovery.test.cjs` covers recovery, resumption, manual priority, validation, serialization, modes, and discovery privacy. `tests/recovery-probe.js` checks real healer retreat, native healing, and automatic order resumption on `random/mainland` in an isolated profile. Keep probes out of release archives.

## Treasure detours

`mod/simulation/components/zz_local_treasures.js` reuses the shared scouting timer and native treasure collection. Spatial queries return nearby treasure IDs; current visibility must precede all target component reads. Native collector compatibility, movement reachability, neutral or own ownership, and known territory constrain candidates. Entity IDs break distance ties deterministically. Per-group reservations prevent duplicate own assignments without merging land and water squads.

Treasure state and bounded retry deadlines are plain serializable group fields. Queue a native stop after collection to prevent the game's default nearby-treasure chaining from bypassing validated selection. Cancellation must never stop a manually controlled, foreign, healing, or fleeing collector. Matching GUI settings are synchronized commands and old settings without a treasure flag keep collection enabled.

`tests/treasures.test.cjs` covers selection, privacy, reachability, squad coordination, reservations, interruption, retries, and saved state. `tests/treasure-probe.js` runs on `scenarios/treasure_islands` in an isolated profile, checks two cavalry and two Scout Ships, collects metal, floating cargo, and a wreck, verifies native rewards, and confirms resumed exploration. Never ship probes.

## Observed danger and route assessment

`mod/simulation/components/zz_local_scout_risk.js` wraps native health changes without reading attacker entities. Only active owned explorers record their own damage position. Plain player records use domain-specific 32-meter cells, simulation expiry times, a 64-record limit, and deterministic eviction. Settings are validated synchronized commands; old settings without risk fields receive the documented defaults.

The shared exploration timer refreshes visible threat snapshots once per second. Native spatial queries cover 192 meters around active explorers; actual visibility must precede all enemy component reads. Enemy ownership, health, supported damaging attacks, native attack compatibility, range, and footprints define at most 64 circles per domain. Do not query hidden attacker positions or follow fogged enemies. Risk snapshots and memory must survive serialization.

Pure circle and segment tests validate every squad member's proposed straight corridor. Outward escape is allowed when already inside a circle; unsafe destinations remain excluded. An exposed squad may choose an explored intermediate escape point without requiring a frontier. Blocked squads retain automation and retry once per second. Treasure selection, active collection, and regrouping must use the same route checks while preserving manual, healing, and native evasion priority. Native pathfinding may curve around obstacles; this is waypoint filtering rather than a replacement pathfinder.

`tests/risk.test.cjs` covers visibility boundaries, ownership, attack compatibility, footprints, route crossings, escape, waiting, expiry, state limits, serialization, and treasure interruption. `tests/risk-probe.js` runs on `random/mainland` in an isolated 0 A.D. 0.28.0 profile. It uses two cavalry and an actual enemy defense tower, checks native detection, safe squad destinations or waiting, damage memory, expiry, and partial manual cancellation. Never ship probes.

## Complementary route contracts

`mod/simulation/components/zz_local_scout_coordination.js` builds transient per-domain route preferences from other owned squads' active frontier destinations and current positions. Healing, evading, regrouping, treasure, blocked, invalid, and foreign members must not hold live frontier claims. Exact-destination reservations are counted independently for land and water. Duplicate reservations must not be lost when one squad replans.

The shared exploration timer samples actual scouting positions once per second into group-specific 48-meter cells. Player state contains at most 256 plain coverage records, deterministic expiry and eviction, and the next sample time. Preserve saved state; old settings without coordination fields use the documented defaults. Disabling coordination clears coverage and its sample deadline.

The frontier planner applies coordination only after visibility, terrain, ownership, blocked-path, and risk checks. Live goal and route pressure is stronger than recent coverage pressure. Straight corridors are compared after trimming their first 32 meters. Preferences never make the only safe candidate ineligible. Escape routes bypass coordination. Recompute preferences only for new destinations, without introducing extra timers or overriding active movement.

`tests/coordination.test.cjs` covers separation, crossing corridors, ownership, domain isolation, observed coverage, expiry, serialization, bounded state, paused claims, manual cancellation, limited alternatives, and disabled settings. `tests/coordination-probe.js` runs on `scenarios/treasure_islands` in an isolated 0 A.D. 0.28.0 profile. It starts two land and two naval squads, checks distinct group state, separated destination areas, exploration progress, coverage, and manual claim release. Never ship probes.

<!-- documentation-tooling:start -->

## Documentation design

Documentation visuals and translated READMEs are generated from the locale manifest, localized copy, and Wiki content. Run the documentation generator after editing these sources; validation rejects stale output. Review every language when changing card text or navigation.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
