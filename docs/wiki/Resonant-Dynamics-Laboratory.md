# Resonant Dynamics Laboratory

**Status:** implemented experimental model, engine v3.1.1. It operates on a numerical copy; it does not modify the archived symbolic graph. This is an abstract signed-spring model, not a physical tensegrity solver.

## Choose a network

- **Opposing-pressure bridge:** two supporting relationships and one free node; a symmetry control.
- **Frustrated signed triangle:** signed loop with two clamped anchors and one free node. Its anchor-to-anchor closure cannot propagate through anchor motion.
- **Current coordinate graph:** intact generated graph with 3–160 nodes and at most 800 links; first and last nodes are clamped. Directed symbolic relations are mapped to reciprocal signed springs.

## Controls

| Control | Effect | Default |
|---|---|---|
| Drive amplitude | Magnitude of imposed drive | 1 |
| Opposing anchor ratio | Right anchor drive relative to left, with opposite sign | 1 |
| Coupling strength | Spring force scale | 1 |
| Adaptive edge rate | Rate at which edge offsets adapt to mismatch | 0.35 |
| Memory retention | Reduces decay of adaptive offsets as it approaches 1 | 0.9 |
| Local restoring force | Local restoring potential coefficient | 0.15 |
| Steps per drive increment | Numerical dwell; fast 8, moderate 24, slow 80 | 24 |
| Perturbation amplitude | Size of kick in recovery experiment | 0.5 |
| Experiment seed | Reproducible initial conditions | tensegrity-01 |

For an edge between nodes a and b, signed mismatch is q = x_b − sign × x_a − m. The adaptive offset evolves as dm/dt = plasticity × q − (1 − retention) × m. Nodes relax under signed forces and a local restoring potential. Euler step dt = 0.035. The memoryless comparison holds m at zero. These are model assumptions, not equations derived from the Symphonia.

## Three experiments

**Run paired hysteresis experiment:** both conditions receive the same drive sweep: 24 ascending steps, 24 returning steps and 24 zero-drive hold steps after equilibration. Compare the full free-node RMS path gap, mean-response loop area, final zero-drive trace, edge-memory RMS and speed. A loop can arise even in the control from finite relaxation. Repeat at 8, 24 and 80 steps; symmetry can hide a vector gap in a mean-response plot.

**Run paired ablation & recovery:** choose an edge. Four conditions (adaptive/control × intact/ablated) compare kicked paths with matching no-kick paths. The integrated response proxy is mean squared RMS deviation, not a direct energy measurement. The ratio of ablated to intact adaptive response describes this intervention. Original degree normalization remains fixed, and only the first free node is kicked. Removing support is not proof of constitutive tension.

**Compare reversed histories:** compare +drive → −drive → 0 with −drive → +drive → 0 under equal dwell. Terminal node and edge-offset gaps quantify finite-time path dependence; they are not evidence of distinct asymptotic attractors.

## Suggested first session

Run bridge at defaults; export experiment JSON. Repeat with triangle and then a seeded current coordinate. Record configuration, source graph and export for each. Vary only one setting at a time. Compare adaptive and control trajectories, then inspect the zero-drive hold. Use playback and the frame slider to explore sampled dynamics.

Low-residual non-required edges are screening candidates only. Multiple free-node frustration, selectable anchors, matched network controls and longer convergence studies are planned, not part of this release.

See [Experiment Registry](Experiment-Registry.md) and [Research Boundaries](Research-Boundaries.md).
