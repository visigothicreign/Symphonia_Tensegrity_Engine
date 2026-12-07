# Symphonia · Resonance Foundry / The Tensegrity Engine

## Cumulative development changelog

**Current release:** v3.1.1 — Expressive Fidelity & Accessibility  
**Format:** reverse chronological, append-only release history; new releases go at the top.  
**Reconstructed:** 2026-11-25 (local project date). Exact release timestamps are not established from the files.  
**Evidence:** comparison of four preserved HTML source snapshots. The original prototype was introduced as v0.1 in conversation; the intervening user revision is unversioned in its source and is recorded separately rather than assigned an official version number. The discussed v2.1 reliability pass was incorporated into v3.0; no separate v2.1 snapshot is available.

All releases are standalone browser-based HTML/JavaScript applications, requiring no API keys or network services.

---

## [Unreleased]

No changes implemented beyond v3.1.1 in the available sources. The following are research/development directions, not shipped features:

- Adaptive topology: permit controlled restructuring of nodes and relationships; distinguish preservation, adaptation, transformation and collapse.
- Resonant attractors: investigate convergence, recovery basins and long-term stability rather than relying only on finite-time behavior.
- Strengthening through perturbation: measure whether earlier disturbances improve subsequent recovery, against matched controls.
- Emergent invariant discovery: test recurring regularities across seeds, histories and network families, then validate on held-out cases.
- Dynamic inheritance: inherit organizing rules and relational memory, not just a symbolic graph snapshot.
- Constitutive tension: compare ablations of opposing, reinforcing and incidental couplings; establish whether the opposition itself is necessary.
- Optional semantic/LLM synthesis, graph-isomorphism-based equivalence and stronger semantic portability evaluation.

## [3.1.1] — Expressive Fidelity & Accessibility

**Compared with:** v3.1  
**Source:** `Symphonia_Tensegrity_Engine_v3.1.1.html`  
**Date:** 2026-11-26 (project local date)  
**Contributors:** user proposal; assistant implementation and verification

### Added

- Pressure-aware secreted terms: soft, strained and extreme syllable families; register-sensitive baseline/Xen forms; two-syllable Xen+ residue; null at Xen++. Uses the structure fingerprint as proposed by the user, while the separate invariant-projection signature retains the original six-digit phonetic encoding. New records mark `secretStyle: pressure-v1`.
- Deterministic proposed definitions derived from the formal operation, current domain pressures, recorded composition sequence (including inherited operations), expression type and release/branch status. New records include a `definition` field; older records are described on demand without rewriting them. Definitions appear in the candidate readout, archive definition column, search and Markdown report. Legacy descriptions explicitly identify the absence of a graph.
- Beginner guide, visible field explanations with accessible descriptions, and contextual tooltips for composition, numerical experiments, archive controls and generated-result actions.
- Prominent formal-invariant panel immediately below the candidate header; released records retain their historical operation with an explicit unenforced status.

### Changed / Fixed

- Coherence-pressure proxy combines qualitative wording with existing opposing-pair and inconsistent-frame counts. Observed invariant drift and tested structural survival remain actual graph diagnostics; escalation is identified separately as nominal pressure, not measured instability. No escalation-only claims of severe drift or critical stability were introduced.
- Duplicate archive names display full structure and record IDs (record ID only for legacy records), avoiding the shared-prefix problem and missing-structure-ID exception noted in v3.1. Archive layout includes definition and secretion columns, with a stacked mobile layout.
- HTML title/header identify v3.1.1; `RELEASE` is separate from archive schema `VERSION = 3`.
- Order comparison continues to compare invariant signatures, rather than substituting pressure-sensitive secreted terms.
- Added four regression assertions: deterministic secretion behavior, full 6×3×4 order/register/observer coverage for identity and invariant-signature preservation, order/release-sensitive definitions, and preservation of legacy name/secret fields. Existing 2,000-build name collision assertion retained.

### Compatibility

- Schema, storage key, graph construction, names, full structure/invariant fingerprints, record ID algorithms and numerical dynamics are unchanged. New generation deliberately changes `secret` from invariant-projection encoding to pressure-aware structure-derived residue; invariant signature remains separately derivable. Existing records retain original names and secrets on import/load. Reinterpretation or explicit generation can produce new secretion; the archive deduplicates by the existing record ID, so it does not overwrite previously saved records automatically.
- The larger v3.2 experimental-controls roadmap is deferred, not implemented in this focused release.

### Verification

- Both embedded JavaScript scripts passed Node syntax checking. Chromium `set_content` testing: 20/20 regression assertions passed, including all previous 16. No page JavaScript errors in tested generation, archive display and triangle dynamics run.
- Cross-version checks: 120/120 configurations matched v3.1 exactly for names, record IDs, structure IDs, invariant IDs and graph contents; 120/120 old records migrated unchanged into v3.1.1; 120/120 new records accepted unchanged by v3.1's migration function.
- UI checks: baseline Octavia definition, Xen+ archive save, Xen++ null secret and released invariant, duplicate legacy names without structure IDs, duplicate modern names sharing a hash prefix, definition search, and paired triangle dynamics (73 samples per arm). Numerical source before the regression function is byte-identical to v3.1.

### Known limitations

- Secretion is a deliberately lossy expressive encoding, not a unique identifier or evidence of physical pressure. Modulo selection of the syllable arrays is nonuniform; Xen+ has at most 64 ordered syllable pairs, with collisions expected. Register can change the emitted term without changing structure. Full hashes are still identity references.
- Proposed definitions are rule-derived explanatory candidates, not validated canonical or independently discovered meanings; current domain pressure summary is not a complete history of inherited pressures. The legacy exact-record blind comparison remains unchanged.
- Native button tooltips depend on browser hover behavior; key static field guidance is also visible. Browser local-storage persistence across file origins, touch/mobile layouts and exhaustive accessibility were not independently verified. Browser tests used in-memory HTML rather than file navigation.

## [3.1] — Generated-name uniqueness patch

**Compared with:** v3.0  
**Source:** `Symphonia_Tensegrity_Engine_v3.1.html`  
**Date:** 2026-11-26  
**Contributor:** user revision

### Fixed / Changed

- Poetic and Compressed endings expand from three to five hexadecimal digits (256× the previous suffix space); Alien expands from five to six (16×).
- Archive rows with case-insensitive duplicate names display the first six characters of the structure fingerprint. Stored names and exports remain unchanged.
- Added a 2,000-build name-to-structure uniqueness regression assertion.

### Verification

- Direct source comparison confirms exactly three modified lines/functions: `nomenclature`, `showArchive`, and `regression`. Dynamics and identity computation are unchanged. JavaScript syntax check passed.
- Contributor-reported results (not independently rerun): 16/16 tests passed; v3.0 with the new assertion fails that assertion (15/16). At 2,000 / 5,000 builds, v3.0 Poetic shared names: 18 / 87; Compressed: 54 / 248. Patched Poetic: zero through 10,000; Compressed: one at 10,000; Alien: two at 10,000. The 3,000-build audit changed from 1,978 unique names and 12 shared names to 1,990 unique names and zero shared names. Extended checks: six distinct orders at each tested escalation (30/30 each), deterministic rebuild 200/200, root-role protection across five roots.

### Compatibility / Known limitations

- Schema and record/structure identity algorithms unchanged; newly generated names differ. Existing names are preserved on import. Historical catalog check is unchanged.
- Collision probability is reduced, not eliminated. A six-character display prefix may itself collide, especially when the generated name already encodes that prefix (Alien). Duplicate legacy records without `structureId` can throw in `showArchive`; use a guarded ID fallback and a distinguishing suffix in a future patch.
- HTML title/header still identifies v3/v3.0. Regression sampling cycles register and order together rather than testing their full Cartesian product.

## [3.0] — The Tensegrity Engine

**Compared with:** v2.0  
**Source:** `Symphonia_Tensegrity_Engine_v3.html`

### Added — Resonant Dynamics Laboratory

- Three experimental network sources: opposing-pressure bridge, frustrated signed triangle, and a numerical copy of the current coordinate graph.
- Separate node states and edge-local memory offsets; reciprocal signed spring dynamics, nonlinear local restoring force, adaptive edge relaxation and memory decay.
- Adjustable drive amplitude, opposing anchor ratio, coupling strength, adaptive edge rate, retention, restoring force, drive rate, perturbation amplitude and experiment seed.
- Matched adaptive and memoryless simulations under identical drive schedules; memoryless control holds relational offsets at zero.
- Outward/return drive sweeps, zero-drive hold and hysteresis-style plots. Metrics distinguish response path gap, mean-response loop area, residual node deviation, edge memory and final motion.
- Paired ablation and recovery experiments: intact versus removed relationship, adaptive versus memoryless, with a matched undisturbed trajectory for each condition.
- Reversed-history comparison: positive → negative → zero versus negative → positive → zero, with equal dwell times and common final drive.
- Network visualization, trajectory frame slider, playback/reset, response plots, memory plots and recovery plots.
- Exploratory screening of low-residual non-required relationships as candidate regularities; no claim of autonomous invariant discovery.
- JSON export of numerical experiment settings, network and recorded trajectories.

### Added — Engine integrity

- Built-in, locally executable regression suite with 15 assertions covering order permutations, register/observer independence, vectorization lineage, root-role substitutions, escalation downgrade, conflict versus validity, released graphs, import migration, malformed history, six inheritance branches, zero-plasticity control equivalence, deterministic edge memory, matched ablation, reversed histories and finite numerical states without symbolic-source modification.

### Changed

- Renamed the application to **The Tensegrity Engine**, retaining the Resonance Foundry and Structural Laboratory.
- New generated records use schema 3 and `v3-` record IDs; the symbolic structural fingerprint remains separately computed.
- Every root node's semantic `kind` and `value` are protected with explicit constraints, not only its existence.
- Node/edge ID allocation uses the maximum existing numeric ID rather than collection length, reducing collision risk after removals.
- `vectorizeRecord(a, meta)` separates vectorization from DOM input. The UI wrapper safely retrieves the optional selector value and handles errors.
- Branching requires an intact, valid graph; attempting to lower inherited escalation requires explicit baseline reconstruction. Reconstruction is accessible on escalated candidates as well as released candidates.
- Domain/primal alignment now verifies both array lengths and membership in the selected domain.
- Blind-packet instructions explicitly request the frontier field used in comparison.

### Fixed

- Root semantic substitutions that could previously pass invariant validation because only node existence was required.
- Potential silent relabeling of inherited Xen/Xen+ tension as baseline.
- Archive undo now merges removed records back without discarding newly saved records; it no longer simply replaces the archive snapshot.
- Imported graph validation now checks step inputs/outputs and edge references, constraint references and expected edge fields, release status, and active invariant validity, in addition to fingerprint and basic schema checks. Released graphs may reference removed edge IDs under the explicit release rule.
- Local-storage startup reports rejected records and storage failures rather than silently treating every failure as an empty archive.

### Compatibility and migration

- Storage key changes from `symphonia-foundry-v2` to `symphonia-foundry-v3`. On startup, v3 attempts v3 storage first, then v2, then the original storage key if available.
- Import accepts schema 2 and 3 graph records that pass validation; older descriptive records remain legacy records rather than receiving fabricated historical graphs.
- Old v2 graphs retain their original constraint sets upon import; newly generated v3 root graphs receive the strengthened semantic constraints. Reconstruction can create a new graph but is not an exact restoration of a legacy graph.
- Always export the previous archive before switching. Browser `file:` storage behavior and stricter validation can affect automatic migration. Experiment exports are distinct from the coordinate archive.

### Research boundaries

- The numerical graph is a separate computational interpretation of the symbolic graph; directed symbolic links become reciprocal signed couplings, node states are scalar and edge memory uses adaptive offsets.
- An apparent hysteresis loop may result from finite relaxation without edge memory. Compare the control and drive rate; finite-time retention is not evidence of permanent memory or distinct asymptotic attractors.
- Relationship ablation can demonstrate a contribution to recovery in a chosen model, not universal proof of tensegrity or of the necessity of memory.
- Topology is fixed during a numerical run apart from the chosen ablation. Autonomous reorganization and dynamic inheritance are not yet implemented.
- Dynamics limits in source: 3–160 nodes and up to 800 edges for a current-coordinate experiment.

## [2.0] — Relational Architecture Engine

**Compared with:** unversioned user revision  
**Source:** `Symphonia_Resonance_Foundry_v2.html`

### Added

- Explicit graph model containing nodes, signed directed edges, constraints, transformation steps, frontier and released status.
- Root graphs for Frostigil, Octavia, Fulminus Gamma, triadic vacancy (◇◇◇) and new root operations.
- Classification operations consume the preceding frontier and produce new relational dependencies, replacing description-only layer chaining.
- All six S/T/G permutations, rather than three cyclic orders.
- Structural fingerprints derived from serialized graph contents; separate record IDs include interpretation/register/lineage information.
- Graph-derived nomenclature and invariant-projection-derived phonetic secreted signatures.
- Graph-based SVG rendering of nodes and directed edges instead of root-specific decorative topology alone.
- Computed graph diagnostics: constraint failures, signed conflicts, inconsistent orientation cycles, perturbation survival, inheritance fidelity and invariant-projection compression loss.
- Structural Laboratory: single deletions, node replacements and edge inversions, six-order comparison, invariant projection export and export of tested outcomes.
- Vocabulary-neutral JSON packet and narrative challenge for independent reconstruction; exact-record comparison of reconstructed JSON.
- Explicit baseline reconstruction for released/legacy records; ordinary branching of released graphs blocked.

### Changed

- Inheritance now clones the parent graph and adds branch-specific events and relationships for Standard, Open, Depth, Hollow, Recurs and Veil. Inherited graph records are explicitly compared rather than only preserving the root operation or selected layer descriptions.
- Xen/Xen+ introduce graph-level signed conflicts; Xen++ explicitly releases the graph, changes operation values, removes selected edges, clears the frontier and unseals the signature.
- Coordinate vectorization appends a Meta-Color transformation while retaining the parent graph and recording immediate parent lineage.
- Observer interpretation and surface register no longer determine structural fingerprints.
- Archive loading restores composition settings; search includes name, root, parent, secret and structure ID; confirmation and undo added for archive removal/clear.
- Returning from Xen restores previous baseline domain selection; graph, diagnostic and archive outputs are expanded.

### Compatibility

- Introduces graph schema 2, `v2-` record IDs and `symphonia-foundry-v2` storage key, with legacy import and storage fallback.
- Descriptive records can be displayed and exported with migrated layer codes, but need explicit reconstruction to become active graph candidates.
- Graph import checks basic schema, limits and structural fingerprint; deeper history/reference validation is added in v3.

### Known limitations at this milestone

- Fingerprints are serialization-based, not canonical graph-isomorphism identifiers. Exact blind-record matching does not establish conceptual equivalence.
- Secreted signatures are compact phonetic hashes, not reversible or lossless semantic compression.
- Conflicts and orientation diagnostics are symbolic graph properties, not direct physical or AI process measurements.
- Root roles are not uniformly protected against value substitutions; lowering inherited escalation through branching and snapshot-based archive undo remain issues addressed in v3.
- Vectorization still directly accesses a DOM selector. The preserved v2 source does contain the `metaChoice` selector; its absence was not verified as a bug in this snapshot.

## [User revision — unversioned] — Expanded Foundry

**Compared with:** v0.1  
**Source:** `symphonia_resonance_foundry(1).html`

### Added

- Six named inheritance branches: Standard (derivation), Open (nonexclusive transmission), Depth (layer accumulation), Hollow (vacancy), Recurs (recursive stacking) and Veil (partial/permeable boundary).
- Depth and Recurs copy the parent's inherited and current layers with origin annotations; lineage chains and branch-specific notes are recorded.
- In-place coordinate vectorization (`vectorizeCurrent`) adds a Harmonic Meta-Color layer to a previously generated stationary coordinate.
- Four decompression analogues, including Amberfall and Iron-Glass.
- Procedural SVG root visualizations: eight-chamber Octavia, faceted Frostigil, dual-channel Fulminus Gamma, triadic vacancy, default layer graphs and vector trajectories.
- Qualitative process-signal panel: coherence pressure, drift risk and stability margin, based on escalation/depth presets.
- Explicit release-state descriptions for Xen++, removal of the signature and disabling of direct vectorization.
- Markdown export, archive filtering, individual deletion and clear controls, toast notifications and clipboard fallback.
- Smart controls: hide irrelevant classification fields and automatically select/lock all four domains under escalation.

### Changed

- Expanded responsive UI, typography, focus/disabled states and visual hierarchy; code organized into named sections and functions with explanatory comments.
- More detailed generation templates and root-specific branching descriptions; stored records include layer codes, inheritance stack, branch type, lineage and Meta-Color fields.
- Maintains the historical vocabulary for name-collision checking and the original local-storage key.

### Known limitations at this milestone

- Layer order changes the declared input chain but does not transform the preceding layer's actual output. Different orders can share an ID and name.
- Telemetry is preset, not measured; SVGs illustrate root motifs rather than an explicit relational graph.
- Signatures are based on fixed root/branch fragments; archive-dependent collision suffixes affect repeat naming.
- Only three S/T/G orders are available. Branching can bypass a released state; vectorization does not set immediate parent metadata. No archive-clear confirmation/undo. These motivate subsequent versions.

## [0.1] — Original Resonance Foundry

**Initial release**  
**Source:** `Symphonia_Resonance_Foundry.html`

### Added

- Offline, single-file HTML/JavaScript prototype of Symphonia composition.
- Twelve Primal Resonances across Becoming, Connection, Memory and Realization; independent domain pressure and classification controls.
- Six generic operations (clarify, retain, couple, release, invert, differentiate) and four established root seeds: Frostigil, Octavia, Fulminus Gamma and ◇◇◇.
- Stationary coordinate, directional vector and single-classification modes; three selectable S/T/G layering orders.
- Four inhabitant interpretations (Preservation, Release, Discovery, Connection); poetic, compressed and alien surface registers.
- Seeded random generation; historical-catalog and archive name-collision checking.
- Baseline, Xen, Xen+, controlled Xen++ failure; simple compressed signatures and root-operation inheritance through generic branching.
- Local archive, candidate JSON copy, archive JSON import/export and revisit controls.

### Initial scope

- Rule/template-driven symbolic generator, with descriptive layer chains and finite vocabulary. No explicit computational graph, measured dynamics, structural perturbation engine or LLM.
- Terms are candidates, not certified Resonance Zero discoveries.

---

## Source manifest and verification

The original four snapshots were reopened and compared during reconstruction; v3.1 was subsequently compared directly against v3.0; v3.1.1 was compared directly against v3.1 with the new verification documented above. JavaScript syntax was checked with `node --check` for every embedded script; all five scripts passed. This reconstruction did not rerun interactive browser tests or the v3 regression suite. Previous development reports recorded 15/15 v3 regression tests passing, but that is historical test reporting, not a newly measured result. SHA-256 values below identify the precise preserved inputs; size and digest will change if the HTML is edited or line endings change.

| Release | File | Bytes | SHA-256 |
| --- | --- | ---: | --- |
| v0.1 | `Symphonia_Resonance_Foundry.html` | 18,398 | `4f2ccf970fe2fdbd3c58ed47760c1856540ff1440cc511bcd12e57fb52bb67ba` |
| User revision | `symphonia_resonance_foundry(1).html` | 59,063 | `bc1e67e8e0bb3e6a586e92167fb659357b91ed325441bb2702893c1044614ff3` |
| v2.0 | `Symphonia_Resonance_Foundry_v2.html` | 61,632 | `ec34ec446801828933e50b763a3d9e6864df526f2fce9e99fa8381f4845b6518` |
| v3.0 | `Symphonia_Tensegrity_Engine_v3.html` | 87,965 | `4df01989d3af99601c17dc6eda841f4a6317bb82f46a44ab284eb86d9fbeeb42` |
| v3.1 | `Symphonia_Tensegrity_Engine_v3.1.html` | 88,627 | `eef99f45c0dbb4a204825e6180f589f688b43c3731a80db82e3501155dbdc553` |
| v3.1.1 | `Symphonia_Tensegrity_Engine_v3.1.1.html` | 100,721 | `fc04a6721922358c3da37f0c0237f9333ccb70e3106ff27eaf6aee27e48ef2ed` |

## Maintenance convention

For each subsequent release, retain the previous source and this changelog. Compare the actual old and new files, add a new dated section at the top, list Added / Changed / Fixed / Removed / Compatibility / Verification / Known limitations as applicable, and update the current-release label and source manifest. Record conceptual changes separately from implementation behavior and experiment observations. Proposed changes stay under Unreleased until implemented. Do not invent missing intermediate releases or overwrite earlier history. Suggested versioning: patch for fixes, minor for backward-compatible features, major for architectural or compatibility changes (subject to the project's chosen numbering).
