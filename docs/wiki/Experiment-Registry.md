# Experiment Registry

Keep original JSON exports with reproducible parameters and version/source identity. This page distinguishes reported observations from newly replicated tests.

## Prior comparative run — reported in development conversation (v3.0)

Reported settings: drive 1, anchor ratio 1, coupling 1, adaptive rate 0.35, retention 0.9, restore 0.15, 24 steps per increment, kick 0.5, dynamics seed `tensegrity-01`; Octavia coordinate seed `comparison`, Soma → Temporal → Glyph. The report did not supply the full coordinate configuration or original JSON exports. Values below are transcribed as reported, not independently rerun for this Wiki. Treat as preliminary and reproduce with complete configuration before relying on them.

| Network | Nodes / edges | Adaptive path gap | Memoryless path gap | Adaptive hold gap | Control hold gap |
|---|---|---:|---:|---:|---:|
| Bridge | 3 / 2 | 0.00049173 | 0.0000001265 | 0.001356 | 0.00000459 |
| Triangle | 3 / 3 | 0.018013 | 0.040768 | 0.002192 | 0.00000459 |
| Octavia baseline | 14 / 39 | 0.032139 | 0.112863 | 0.020404 | 0.043077 |
| Octavia Xen+ | 19 / 87 | 0.022639 | 0.043543 | 0.011035 | 0.000624 |

Reported interpretation: edge-memory gaps can persist despite nearly equal free-node states in the bridge; adaptation can reduce or increase finite-time residual deviation depending on architecture. Size and density confound cross-network comparisons. These are observations about the model, not evidence for a general physical principle.

## Record template

- Experiment ID / date / author:
- Software release, commit SHA, source file:
- Root, structure ID, seed and complete composition configuration:
- Numerical network, anchors, signed edges:
- Drive, balance, coupling, plasticity, retention, restore, rate, kick, seed, dt:
- Protocol and predeclared hypothesis:
- Intervention and matched controls:
- Metrics / units / sampling and raw JSON location:
- Result, failed expectations, interpretation:
- Limitations and independent reproduction status:

## Next replication priorities

Compare matched size, density and sign distribution; test several seeds and slower drive rates. Register relational memory transplantation and repeated perturbations as proposed experiments until implemented. Do not replace old observations with new results; link replications.

See [Resonant Dynamics Laboratory](Resonant-Dynamics-Laboratory.md).
