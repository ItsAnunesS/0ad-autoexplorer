# Repository instructions

## Scope and language

These instructions apply only to this repository. Target-language gettext catalogs, translated READMEs, and translated Wiki pages are the exceptions to the English language rule. Use English for all code, comments, commands, source UI messages, documentation, commits, issues, and pull requests.

## Architecture

- `mod/mod.json`: game metadata; dependency is pinned to `0ad=0.28.0`.
- `mod/simulation/components/zz_local_autoscout.js`: deterministic simulation logic, command filtering, squad state, routing, and the trusted GUI query.
- `mod/gui/session/zz_local_autoscout.js`: command button and selection filtering.
- `tests/`: Node unit tests, archive tests, and a real-engine probe that must never ship.
- `scripts/`: validation, reproducible packaging, and release metadata preparation.
- `updater/`: optional Linux Flatpak launcher integration; never include host updater code in the game mod archive.
- `docs/wiki/`: canonical Wiki sources; English is the default, with locale-suffixed translations for every mod locale.
- `docs/wiki-locales.json`: native language names, representative flag assets, and stable suffixes, checked against actual mod catalogs.
- `docs/presentation.json`: localized documentation UI copy for every supported locale.
- `scripts/presentation.py`: deterministic SVG, navigation, and README generator.
- `docs/assets/presentation/` and `docs/readme/`: generated localized visual assets and READMEs.

The `zz_` prefix is intentional: extensions load after the game components and session commands they extend. Reuse the game's native movement and formation APIs. Do not copy or replace large upstream components.

## Invariants

Only owned cavalry and Scout Ships (both Ship and ScoutShip classes, with ship or ship-small movement) can activate exploration. Exclude traders, fishing boats, other warships, and foreign units. Partition mixed selections into independent land and naval squads and leave ineligible units unchanged. Cavalry retains native closed-column formations; ships use native distributed group movement with the null formation. Naval destination samples must be explored and at least one meter deep, with the movement class clearance from the shoreline. Never sample hidden shoreline terrain. Native pathfinding validates actual routes and obstructions. Squads use common destinations and regroup before continuing. Manual orders always take precedence for the commanded units. Never inspect hidden terrain or reveal the map. Use simulation time, deterministic iteration, serializable state, and shared player timers per responsibility. Recovery must preserve and resume native order queues after healing, yield to manual orders, and never control foreign healers or units. Discovery checks actual visibility before metadata, remains bounded, and must not inspect fogged entities. Treasure detours use native collection and rewards, validate current visibility before metadata, reserve targets per squad, and yield to manual orders, recovery, and native evasion. Do not collect decorations or ordinary resource deposits, or bypass native movement reachability. Danger memory records only owned active explorers' observed damage locations. Visible risk scans must check visibility before metadata, respect native attack compatibility and footprints, and never follow hidden enemies. Keep risk state bounded and serializable, allow outward escape, retain blocked squads for retry, and apply route checks to exploration, regrouping, and treasure detours. Manual orders and healer recovery retain priority. Complementary routing must use only owned squads' current plans and sampled positions, isolate land and water domains, release paused or invalid live claims, and keep coverage bounded and serializable. Preferences must never override safety filters or make the only safe frontier unavailable. Escape routes bypass coordination.

Keep older saved scouting state readable when practical. Unit ownership changes, death, garrisoning, blocked paths, and partial squad cancellation must not permit control of invalid or foreign entities.

Updater changes must preserve the installed mod on any failure, reject unsafe archives and incompatible releases, avoid updates while the game runs, and keep offline game launch working. Keep launcher overrides reversible. Do not execute downloaded host code or introduce background services.

## Branches and commits

- `master` is the stable release branch.
- `dev` is the integration branch.
- Feature/fix/docs branches normally target `dev`; promote releases from `dev` to `master`.
- Stay on the current branch unless the user authorizes switching or creating a branch.
- Use Conventional Commits. Never add co-author attribution unless requested.

## Verification

Prefer Docker when available. Run all of:

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Simulation changes also require a real 0 A.D. 0.28.0 integration test when the game is available. Naval changes require the disposable `tests/naval-probe.js` scenario probe, including multiple ships, mixed-domain filtering, and manual cancellation. Use an isolated profile for engine probes. Report unavailable checks honestly. Preserve unrelated user changes and do not modify graphical or desktop settings as part of mod development.

## Release workflow

`.github/workflows/ci.yml` verifies changes on pushes and pull requests. Only a successful push to `master` runs release-it. Conventional Commits automatically determine the version, tag, changelog, and GitHub Release. Do not manually create tags, bump versions, or publish releases to bypass CI.

`.release-it.json` defines the release steps. Generated version updates must keep `mod/mod.json`, `package.json`, and `package-lock.json` synchronized. The package contains only runtime mod files and the MIT License. Keep test probes out of installed production mods and release assets. Use least-privilege workflow permissions and pin external Actions to full commit SHAs.

After CI creates a release commit, fetch it and synchronize `dev` with `master` without rewriting history. Do not weaken tests or introduce credentials to force publication.

## Localization

Use native contextual translation for every runtime UI message. Keep source messages in English and translations in target-language PO catalogs. Do not concatenate grammatical fragments or add localization to deterministic simulation code. Follow the localization workflow and release-specific locale baseline documented in [CONTRIBUTING.md](CONTRIBUTING.md). New or changed messages must update the template and all catalogs, and pass the coverage checks. Never ship localization test probes.

## Required tests and documentation for every code change

Every code change must include new meaningful automated tests for the changed behavior or contract. Bug fixes must add regression coverage. Extend existing suites when appropriate; do not add tests that merely repeat implementation details, weaken assertions, or mark required tests as skipped to pass CI.

Every code change must also update the affected existing documentation and the relevant Wiki pages in `docs/wiki/` in the same change. For internal changes, document relevant contracts, constraints, or verification procedures. Update all translated counterparts alongside the canonical English pages. Every Wiki topic must exist in US English and every locale available in the mod, including British English. Keep `docs/wiki-locales.json`, the topic language selector, and the sidebar synchronized with the actual PO catalogs. Preserve executable examples, technical paths, and external link targets verbatim. Initial automated translations must be clearly identified and must not be presented as reviewed by fluent speakers. Keep the README, contribution guidelines, Wiki, and actual behavior consistent. Include notable changes in the changelog through the established automatic release workflow.

After stable changes reach `master`, publish the reviewed Wiki sources to the separate GitHub Wiki repository and verify the live pages using the procedure in CONTRIBUTING.md. Do not report the Wiki as updated when only its source files were changed. If authentication or Wiki initialization blocks publication, complete and commit the reviewable sources, then report the precise blocker. Documentation-only changes do not need artificial runtime tests; run the Wiki checks and required repository verification.

## Documentation presentation

Run `npm run docs:generate` after changing presentation copy, the locale manifest, or authored Wiki content. `npm run check` rejects stale generated SVGs, navigation, and READMEs. Keep `README.md` as the English default and generate the same README sections in every mod locale. Edit Wiki content after the `presentation:end` marker; generated visual blocks and READMEs must not be edited directly. Preserve the generated documentation-tooling section in Development pages.

Every card, button, banner caption, and image alternative must use the selected locale. Missing translations must fail validation rather than silently fall back to English. Brand names and technical identifiers remain unchanged. Preserve equivalent topics and executable examples across translations. Use tables for decisions and compact guide navigation, without duplicating long guide text in READMEs.

Use passive, self-contained SVGs, accessible alternative text, and absolute asset URLs that render in both README previews and the GitHub Wiki. Images must wrap at small viewport widths. Preserve the vendored flag-icons MIT License and pinned source metadata. Flags are representative navigation shortcuts; keep native locale names in alternatives and titles so language identity does not depend on recognizing a flag.
