---
title: Glossary
sidebar_position: 1
description: A searchable glossary of core quantum computing terms — qubit, superposition, entanglement, decoherence, VQE, QEC and more — in plain language.
---

# Glossary of Quantum Computing Terms

Plain-language definitions of the terms you'll meet across this hub. Use the
search bar (top right) to jump to a term. Links point to deeper material where
we have it.

## Foundations

**Qubit** — The basic unit of quantum information. Unlike a classical bit (0 or
1), a qubit can be in a **superposition** of both until measured. Explore one on
the [Bloch Sphere](../interactive/bloch-sphere.mdx).

**Superposition** — A qubit's ability to be in a combination of |0⟩ and |1⟩ at
once, described by complex amplitudes. Measurement collapses it to a definite
outcome with a probability set by those amplitudes.

**Entanglement** — A correlation between qubits with no classical analogue:
measuring one instantly constrains the others, even when separated. The resource
behind teleportation and many quantum algorithms. See [Lab 02 — Teleportation](../labs/02-teleportation.md).

**Measurement** — Reading a qubit, which collapses its superposition to a
classical 0 or 1. Results are probabilistic, so circuits are usually run many
times ("shots").

**Amplitude** — A complex number attached to each basis state; its squared
magnitude gives the measurement probability (the Born rule).

**Interference** — Amplitudes adding or cancelling. Quantum algorithms are
engineered so that wrong answers interfere destructively and right answers
constructively.

## Gates & circuits

**Quantum gate** — A reversible operation on qubits, represented by a unitary
matrix. Examples: **X** (bit flip), **H** (Hadamard, creates superposition),
**CNOT** (entangling two qubits). Try them in the [Gate Visualizer](../interactive/gate-visualizer.mdx).

**Hadamard (H)** — Puts a |0⟩ into an equal superposition of |0⟩ and |1⟩. The
workhorse for creating superposition.

**CNOT / controlled gate** — A two-qubit gate that flips a target qubit
conditioned on a control qubit; the standard way to create entanglement.

**Quantum circuit** — A sequence of gates applied to qubits, ending in
measurement. Build one in the [Circuit Builder](../interactive/circuit-builder.mdx).

**Unitary** — A matrix U with U†U = I. All (non-measurement) quantum evolution is
unitary, which is why gates are reversible.

**Ansatz** — A parameterized circuit template whose parameters are tuned (often
by a classical optimizer) in variational algorithms.

## Hardware & noise

**Decoherence** — The loss of a qubit's quantum state through interaction with
its environment. The main enemy of quantum computers; limits how long and how
deep a circuit can run.

**T1 / T2** — Characteristic times for energy relaxation (T1) and dephasing (T2).
Longer is better.

**Fidelity** — How close an operation is to ideal (e.g. "99.9% two-qubit gate
fidelity"). Error rate ≈ 1 − fidelity.

**NISQ** — "Noisy Intermediate-Scale Quantum." Today's era: tens-to-hundreds of
qubits, no full error correction. Coined by John Preskill.

**Qubit modalities** — Physical ways to build qubits: **superconducting**
(IBM, Google), **trapped ions** (Quantinuum, IonQ), **neutral atoms** (QuEra,
Pasqal), **photonic** (Xanadu, PsiQuantum), **spin/semiconductor**, and
**topological** (Microsoft's approach).

**Quantum annealing** — A different computing model (D-Wave) that finds
low-energy states of a problem, aimed at optimization — not universal
gate-model computing.

## Error correction & fault tolerance

**Quantum error correction (QEC)** — Encoding one **logical qubit** across many
**physical qubits** so errors can be detected and corrected without measuring
the data directly. See [Frameworks and the QEC track](../roadmaps/advanced.md).

**Logical qubit** — An error-protected qubit built from many physical qubits.
The number of *good logical qubits* matters far more than raw physical count.

**Surface code** — A leading QEC scheme using a 2D grid of qubits; tolerant to
realistic error rates. "Below threshold" means errors shrink as the code grows.

**Threshold** — The physical error rate below which adding more qubits *reduces*
the logical error rate. Crossing it (Google Willow, 2024) is a landmark — see
[Milestones](../news/milestones-2025-2026.md).

**Fault tolerance** — The regime where arbitrarily long computations run
reliably on error-corrected hardware. The field's long-term goal.

## Algorithms

**Shor's algorithm** — Factors large integers exponentially faster than known
classical methods; the reason quantum computing threatens today's public-key
cryptography.

**Grover's algorithm** — Searches an unstructured database with a quadratic
speedup. See [Lab 03 — Grover](../labs/03-grover.md).

**Deutsch–Jozsa** — An early algorithm showing a clear quantum/classical
separation on a toy problem. See [Lab 04](../labs/04-deutsch-jozsa.md).

**VQE (Variational Quantum Eigensolver)** — A hybrid quantum-classical algorithm
for estimating ground-state energies (chemistry, materials).

**QAOA** — Quantum Approximate Optimization Algorithm; a variational approach to
combinatorial optimization.

**Quantum advantage / supremacy** — A task a quantum computer does that is
infeasible for any classical computer. "Verifiable" advantage means the result
can be independently checked.

## Quantum machine learning

**QML** — Quantum Machine Learning: using quantum circuits as (or within)
machine-learning models. Start at the [Quantum AI roadmap](../roadmaps/quantum-ai.md).

**PQC / parameterized quantum circuit** — A circuit with trainable parameters,
the quantum analogue of a neural-network layer.

**Quantum kernel** — Using a quantum circuit to compute similarity between data
points for use in classical kernel methods (e.g. SVMs).

**Barren plateau** — A training pathology where gradients vanish exponentially
with system size, making variational models hard to optimize.

## Cryptography

**Post-quantum cryptography (PQC)** — *Classical* algorithms believed secure
against quantum attacks (e.g. lattice-based schemes standardized by NIST).

**QKD (Quantum Key Distribution)** — Using quantum physics (not math) to share
encryption keys with security guaranteed by measurement disturbance.

---

:::tip Missing a term?
This glossary grows with the hub. Suggest additions via
[GitHub](https://github.com/unimauro/QuantumResources/issues).
:::
