---
title: Playgrounds & Simulators
sidebar_position: 3
description: In-browser quantum circuit simulators and drag-and-drop playgrounds — no account, no install, just build a circuit and watch the state evolve.
---

# Playgrounds & Simulators

The quickest way to build intuition: open a tab, drop some gates, and watch the
amplitudes and Bloch spheres update in real time. Nothing to install.

## Drag-and-drop circuit builders

| Tool | Why it's great | Link |
| --- | --- | --- |
| **Quirk** | The classic. Instant, visual, shows amplitudes & Bloch spheres live. Best first stop. | [algassert.com/quirk](https://algassert.com/quirk) |
| **IBM Quantum Composer** | Visual builder that exports to Qiskit; runs on IBM backends | [quantum.cloud.ibm.com/composer](https://quantum.cloud.ibm.com/composer) |
| **Quirk-E** | Community-extended Quirk with extra features | [quirk-e.dev](https://quirk-e.dev/) |
| **Quantum Playground** | Simulator with a scripting language and 3D visualization | [quantumplayground.net](https://www.quantumplayground.net/) |

:::tip Try this in Quirk right now
Open [Quirk](https://algassert.com/quirk), drag an **H** gate onto the first
wire, then a **•** (control) and **X** to make a CNOT. You just built a Bell
state — watch the two qubits become entangled. This is Lab 02 before you write a
single line of code.
:::

## Our built-in interactive tools

QuantumResources ships its own in-browser visualizers — no account needed:

- [**Bloch Sphere**](../interactive/bloch-sphere.mdx) — rotate a single qubit and see the state.
- [**Gate Visualizer**](../interactive/gate-visualizer.mdx) — see what each gate does to the state vector.
- [**Circuit Builder**](../interactive/circuit-builder.mdx) — assemble a small 2-qubit circuit and read out the result.

## Code-first simulators

When you're ready to leave the GUI, these run locally or in a notebook:

- **Qiskit Aer** — fast simulators (statevector, density matrix, stabilizer) for Qiskit. See [Frameworks → Qiskit](../frameworks/qiskit.md).
- **Cirq + qsim** — Google's simulator, strong for large circuits. [quantumai.google/qsim](https://quantumai.google/qsim)
- **PennyLane `default.qubit` / `lightning`** — differentiable simulators for QML. See [Frameworks → PennyLane](../frameworks/pennylane.md).

## ZX-calculus & circuit optimization

For a different way to *see* and simplify circuits:

- **PyZX** — reason about and optimize circuits with the ZX-calculus. [github.com/zxcalc/pyzx](https://github.com/zxcalc/pyzx)
- **ZX-calculus hub** — diagrams, papers and tools. [zxcalculus.com](https://zxcalculus.com/)
