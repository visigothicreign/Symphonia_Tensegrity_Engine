# Understanding Structural Identity

**Source:** engine v3.1.1. The five representations serve different purposes.

| Field | Meaning |
|---|---|
| name | Poetic, Compressed or Alien nomenclature; collisions remain possible. |
| secret | Pressure-aware residue from structure ID, escalation, register and root base; null on release. |
| invariantId | 64-bit hash of the required graph projection (nodes, edges, constraints). |
| structureId | 64-bit hash of the explicit graph: nodes, edges, constraints, ordered steps, frontier and release flag. |
| id | Record identifier derived from structure ID, observer, register, parent and seed. |

A hash is a compact identifier, not a mathematical proof of uniqueness. Node/edge IDs and ordering are included; isomorphic relabelings are not automatically equivalent. Observer and register are outside the graph hash. Reinterpretation can change the record ID without changing the structure ID.

## Why names are not identities

The v3.1 patch widened Poetic and Compressed hash-derived endings from three to five hexadecimal positions and Alien from five to six. This reduced collisions, but did not eliminate them. v3.1.1 displays full structure and record IDs when archive names repeat; legacy records can lack a graph and structure ID. Existing stored names and secrets are preserved on import. New pressure-aware secrets can collide more frequently (Xen+ has at most 64 ordered syllable pairs by design). Never use a secret as a unique archive key.

## Inspect the structure

The symbolic laboratory can compare six layer permutations, delete nodes/edges, replace node values or invert edge signs, export the invariant projection and produce blind packets. Exact reconstruction checks the explicit representation, not independent semantic equivalence. A narrative challenge is an experimental protocol, not an automated semantic test.

See [Engine Mapping](Engine-Mapping.md) and [Research Boundaries](Research-Boundaries.md).
