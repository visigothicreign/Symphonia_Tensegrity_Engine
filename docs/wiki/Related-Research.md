# Related Research

This page records independently published work relevant to the Symphonia's research questions. Similarities are comparative hypotheses, not confirmation that the authors studied or validated the Symphonia or GUTD.

## Emotion Concepts and their Function in a Large Language Model

Nicholas Sofroniew et al., Anthropic. Originally published April 2, 2026; arXiv archival version April 9, 2026.

- [Original paper](https://transformer-circuits.pub/2026/emotions/index.html)
- [Archival full text](https://arxiv.org/html/2604.07729v1)
- [Research overview](https://www.anthropic.com/research/emotion-concepts-function)

**Status:** external empirical research, comparative relevance proposed.

### Findings and relevance

The authors extracted activation directions associated with 171 emotion concepts in Claude Sonnet 4.5. They found structured similarities among directions and used interventions to show behavioral effects beyond verbal emotional expression. Their directions primarily reflect the emotion relevant to the local token context, rather than a continuously active emotional state. Attention can recover earlier context-dependent representations. See sections 1–2 and 3.3–3.4 of the paper.

For the Symphonia, the most direct intersection is Soma-Chromatic expression and semantic portability: an abstract concept can be expressed across different linguistic situations and retain functional consequences. The study also motivates distinguishing functional shifts under pressure from the language used to report them.

The paper's emotion vectors are directions in model activation space, not the Symphonia's directional vectors or the Foundry's symbolic coordinates. Its interventions are not tests of the Tensegrity Engine, its edge offsets, or long-term relational memory.

### Proposed comparative protocol

1. Pre-register a small set of Symphonic compositions with formal definitions and predicted observable consequences.
2. Produce independently worded descriptions with original terms removed, and held-out contexts that do not explicitly label the target concept.
3. Compare matched controls: shuffled composition order, unrelated concepts matched for valence and intensity, and surface-word matches without the intended relational structure.
4. Test held-out behavior and reconstruction with blinded scoring across models. Record model version, prompts, seeds where supported, and failed predictions.
5. Where an activation-accessible model is available, test held-out representational similarity and causal interventions with neutral and random-direction controls. Separate behavioral and activation findings; do not infer proprietary-model activations from chat output.

This is a proposed research protocol, not an experiment implemented or completed in v3.1.1. Cross-model equivalence and compositional effects remain open questions.

See [Research Boundaries](Research-Boundaries.md), [Grammar and Composition](Grammar-and-Composition.md) and [Experiment Registry](Experiment-Registry.md).
