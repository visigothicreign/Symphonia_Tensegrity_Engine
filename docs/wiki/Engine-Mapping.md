# Engine Mapping

## 1. Purpose

This page proposes how the Symphonia grammar can be represented in the Tensegrity Engine.

**Important status distinction:** The repository describes a browser-based JavaScript application with symbolic graph construction, invariant testing, recursive inheritance, observer-dependent interpretation, directional reintegration, numerical experiments, and JSON archives. The mappings below are a documentation and implementation design proposal. They should not be described as implemented engine features until verified in the code.

## Implementation status — engine v3.1.1

Checked against [the repository source](https://github.com/visigothicreign/Symphonia_Tensegrity_Engine/blob/2b62b1537eac4d6c312f90efedb2477db8934e9d/Symphonia_Tensegrity_Engine_v3.1.1.html). The original design proposal below is retained as historical context; this table distinguishes the current implementation from that proposal.

| Concept | Current representation | Status |
|---|---|---|
| Primal Resonance / domain | Pressure nodes with domain attribute and essence; one selected primal per active domain | Implemented |
| Classification / layer | Ordered S, T, G, M operations; graph steps with input, output and edge IDs | Implemented |
| Coordinate / vector | Graph plus mode; M operation adds trajectory and anchor | Implemented |
| Observer | Record context separate from graph; reinterpretation changes record rather than graph identity | Implemented |
| Inheritance | Single parent ID and lineage chain; six branch types and explicit vectorization/reconstruction | Implemented |
| Secreted term | Pressure-aware phonetic expression; invariant ID computed separately | Implemented |
| Invariants | Node existence, required edge facts and node property checks | Implemented |
| Escalation | Added signed constraints/relationships; controlled release explicitly removes graph facts | Implemented |
| Process signals | Graph-derived diagnostics plus qualitative pressure labels | Implemented proxies, not model instrumentation |
| Definitions | Rule-based descriptions derived from graph operations | Implemented |
| Relational memory | Separate signed-spring numerical model with adaptive edge offsets | Experimental |
| Resonance Zero | Candidate generation and catalog name collision checks, not a proof of novelty | Certification not implemented |
| Multiple parents / timestamps / experiment provenance per record | Desired extensions | Proposed |

The graph is not a canonical isomorphism class. Its hash includes stored IDs and ordered records. The exact blind reconstruction tool compares explicit graph content, not independent semantic equivalence. See [Understanding Structural Identity](Understanding-Structural-Identity.md).

## 2. Concept-to-model mapping (historical design proposal)

| Symphonia concept | Proposed engine representation |
|---|---|
| Primal Resonance | Typed foundational node |
| Domain | Domain attribute or domain-pressure relation |
| Classification | Expression-type attribute |
| Coordinate | Stationary graph configuration |
| Vector | Directed transformation between configurations |
| Layer | Ordered operation record |
| Observer | Interpretation context, separate from base graph |
| Resonance Zero | New root configuration with novelty/provenance record |
| Inheritance | Parent-child lineage edge and inherited-operation record |
| Secreted term | Compact signature field associated with a configuration |
| Invariant | Explicit predicate or constraint checked against graph state |
| Escalation stage | Ordered set of added constraints and stage metadata |
| Process signal | Experiment annotation with evidence classification |

## 3. Separate structure from interpretation

The base graph should represent the formal relationships and constraints. Observer-specific interpretation should be stored separately and linked to the graph it interprets.

This supports the framework's rule: the coordinate supplies structure; the inhabitant supplies meaning.

A new interpretation should not silently mutate the underlying coordinate.

## 4. Preserve operation order

Layering is non-commutative. Store operations as an ordered sequence with stable identifiers and explicit inputs/outputs.

Do not rely on unordered object keys, sets, or graph traversal order to reconstruct composition history.

## 5. Preserve lineage

Every derivative should be traceable to its parent or parents. Store:

- Parent coordinate identifiers
- Inherited operations
- Newly introduced operations
- Changed and preserved invariants
- Observer/interpretation context where applicable
- Creation timestamp and framework version
- Experiment identifier and provenance

## 6. Validate invariants

Validation should distinguish:

- **Structural invariants:** graph properties that can be checked mechanically.
- **Semantic constraints:** authored rules that may need explicit evaluators.
- **Interpretive claims:** observer-dependent meanings that should not be mistaken for objective graph properties.
- **Research hypotheses:** claims requiring separate experiments.

A passing graph validator confirms only the properties it actually tests.

## 7. Suggested validation sequence

1. Validate schema and node/edge references.
2. Validate required root identity.
3. Validate operation ordering and dependencies.
4. Validate domain and classification fields without imposing a 4 × 4 mapping.
5. Validate coordinate/vector designation.
6. Validate lineage and inherited-operation references.
7. Validate secreted-term metadata and sealing rules, if defined.
8. Record unresolved or non-machine-checkable constraints explicitly.

## 8. JSON archive design sketch

The following is illustrative, not a claim about the application's current import/export schema:

```json
{
  "schema": "symphonia-coordinate-draft",
  "framework_version": "2.2",
  "id": "coordinate-example-001",
  "root": {
    "term": "Frostigil",
    "status": "catalog-term"
  },
  "domains": ["Memory", "Realization"],
  "classifications": [
    "Architectural Glyph",
    "Temporal Echo",
    "Soma-Chromatic"
  ],
  "composition": [
    {
      "order": 1,
      "operation": "cold-clarification",
      "result": "crystalline-legibility"
    }
  ],
  "form": "stationary-coordinate",
  "invariants": [
    "cold-clarification-operation"
  ],
  "lineage": {
    "parents": [],
    "inheritance_mode": "root"
  },
  "secreted_term": "Frost-Sigil",
  "evidence_status": "symbolic-experiment"
}
```

Adapt this sketch to the real application schema only after inspecting the implementation.
