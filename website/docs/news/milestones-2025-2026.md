---
title: Milestones 2025–2026
sidebar_position: 1
description: A carefully sourced timeline of major quantum computing milestones in 2024–2026 — what actually happened, what it means, and an honest note on which claims are independently verified vs. vendor-reported.
---

# Quantum Milestones 2024–2026

The field moves fast and the headlines move faster. This page is a **curated,
sourced timeline** of the milestones that matter. For each entry we link the
primary source and flag whether a result is peer-reviewed, a preprint, or a
vendor announcement — because telling those apart is exactly what a serious
learner needs to do.

:::caution How to read claims in quantum computing
Many "breakthrough" numbers (qubit counts, fidelities, speedups) are
**self-reported by the company** and not yet independently reproduced. We label
each item. Treat peer-reviewed *Nature*/*Science* papers as the strongest
evidence, arXiv preprints as promising-but-unreviewed, and press releases as
claims to verify. When in doubt, read the primary source.
:::

## 2024

### Google Willow — below-threshold error correction (Dec 2024)
Google announced **Willow**, a 105-qubit superconducting chip, on **9 December
2024**. The accompanying *Nature* paper demonstrated **quantum error correction
below the surface-code threshold**: as the code distance grew (distance-3 →
5 → 7), the logical error rate *dropped* by a factor of Λ ≈ 2.14 per step. This
is the long-sought sign that adding more physical qubits can make a logical
qubit *more* reliable, not less. Google also reported a random-circuit-sampling
benchmark it says a classical supercomputer would take ~10²⁵ years to match.

- **Evidence:** peer-reviewed (*Nature*) for the error-correction result; the RCS runtime comparison is a benchmark claim.
- Source: [Google — Meet Willow](https://blog.google/technology/research/google-willow-quantum-chip/)

## 2025

### Google Quantum Echoes — a *verifiable* quantum advantage (Oct 2025)
On **22 October 2025**, Google Quantum AI published a *Nature* paper (*"Observation
of constructive interference at the edge of quantum ergodicity"*) presenting
**Quantum Echoes**, an algorithm measuring an out-of-time-order correlator (OTOC)
on the 105-qubit Willow chip. Google reports it ran **~13,000× faster** than the
best classical algorithm on a leading supercomputer, and — crucially — calls it
*verifiable*: another quantum computer of similar quality can cross-check the
result. A proof-of-principle with UC Berkeley applied it to two molecules
(15 and 28 atoms), with results matching NMR.

- **Evidence:** peer-reviewed (*Nature*); the 13,000× speedup and verifiability framing are Google's and worth checking against the paper and independent commentary.
- Source: [Google Research — A verifiable quantum advantage](https://research.google/blog/a-verifiable-quantum-advantage/)

### Quantinuum Helios — a record-accuracy 98-qubit trapped-ion system (Nov 2025)
Quantinuum unveiled **Helios**, a **98-qubit trapped-ion** computer on the QCCD
("quantum charge-coupled device") architecture with **all-to-all connectivity**.
The technical paper (arXiv, 7 Nov 2025) reports very low error rates — average
infidelities around **2.5×10⁻⁵** (single-qubit) and **7.9×10⁻⁴** (two-qubit) —
among the best reported for any platform. Trade press also reports dozens of
error-corrected logical qubits on the system (verify against the paper).

- **Evidence:** arXiv preprint + a *Nature* paper; fidelity figures are vendor-measured.
- Sources: [arXiv:2511.05465](https://arxiv.org/abs/2511.05465) · [Scientific American](https://www.scientificamerican.com/article/why-this-98-qubit-quantum-computer-is-a-big-deal/)

### Neutral atoms scale up — QuEra / Harvard / MIT
Neutral-atom teams reported a string of logical-qubit results through 2025,
including a demonstration of **magic-state distillation performed entirely on
logical qubits** and systems operating with thousands of atoms for extended
periods. Neutral atoms emerged as a leading contender for scaling error-corrected
qubits.

- **Evidence:** multiple *Nature* papers; some headline numbers are from simulations or follow-up preprints — read each source.
- Source: [Harvard Gazette — A potential quantum leap](https://content.news.harvard.edu/gazette/story/2025/11/a-potential-quantum-leap/)

## 2026 and the road ahead

The frontier is shifting from "how many qubits?" to **"how many good *logical*
qubits, and can we run useful circuits on them?"** Watch for:

- **Fault-tolerant roadmaps** — IBM's **Starling** targets a fault-tolerant
  machine by ~2029; vendors are racing on logical-qubit counts and real-time
  decoding.
- **Error-correction demonstrations** on neutral atoms, trapped ions and
  superconducting qubits, with growing code distances.
- **Early utility** — chemistry, materials and optimization problems where noisy
  or lightly-error-corrected machines might add value before full fault tolerance.

:::tip Keep this page honest
Spotted an outdated entry, a missing milestone, or a claim that deserves a
stronger source? [Open an issue or PR](https://github.com/unimauro/QuantumResources/issues)
— accuracy is the whole point of this page.
:::

*Last reviewed: December 2026.*
