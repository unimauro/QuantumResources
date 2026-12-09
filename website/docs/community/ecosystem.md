---
title: Companies & Ecosystem
sidebar_position: 2
description: A map of the quantum computing ecosystem — hardware makers by qubit technology, software and cloud platforms, national labs, and the news outlets that track it all.
---

# The Quantum Ecosystem

A map of who's building what. Companies are grouped by their primary role; many
do more than one thing. Links go to official sites. This is a living map, not an
endorsement or a complete directory.

## Hardware makers — by qubit technology

Different physical approaches to building qubits, each with trade-offs in speed,
connectivity, error rates and scalability (see the [Glossary](../reference/glossary.md#hardware--noise)).

| Technology | Players | Notes |
| --- | --- | --- |
| **Superconducting** | [IBM](https://www.ibm.com/quantum), [Google Quantum AI](https://quantumai.google/), [Rigetti](https://www.rigetti.com/), [IQM](https://www.meetiqm.com/) | Fast gates; needs dilution refrigerators |
| **Trapped ions** | [Quantinuum](https://www.quantinuum.com/), [IonQ](https://www.ionq.com/) | High fidelity, all-to-all connectivity |
| **Neutral atoms** | [QuEra](https://www.quera.com/), [Pasqal](https://www.pasqal.com/), [Atom Computing](https://atom-computing.com/) | Scales to many atoms; strong QEC results |
| **Photonic** | [Xanadu](https://xanadu.ai/), [PsiQuantum](https://www.psiquantum.com/) | Room-temperature optics; networking-friendly |
| **Annealing** | [D-Wave](https://www.dwavequantum.com/) | Optimization-focused, not gate-model |
| **Topological** | [Microsoft](https://quantum.microsoft.com/) | Early-stage; aims for intrinsically robust qubits |

## Software, SDKs & cloud platforms

Where you actually write and run code — see [Practice → Cloud Platforms](../practice/platforms.md)
for how to get started and [Frameworks](../frameworks/overview.md) for the SDKs.

| Category | Players |
| --- | --- |
| **Full-stack SDKs** | Qiskit (IBM), Cirq (Google), PennyLane (Xanadu), Q# (Microsoft), Amazon Braket SDK |
| **Cloud access** | [IBM Quantum](https://quantum.cloud.ibm.com/), [Amazon Braket](https://aws.amazon.com/braket/), [Azure Quantum](https://quantum.microsoft.com/), [qBraid](https://qbraid.com/) |
| **Circuit synthesis / middleware** | [Classiq](https://www.classiq.io/), [Quantinuum Nexus](https://www.quantinuum.com/) |
| **Error correction / control** | [Q-CTRL](https://q-ctrl.com/), [Riverlane](https://www.riverlane.com/) |

## National labs & institutes

Public research driving the field forward:

- **USA** — national labs (Fermilab, Oak Ridge, Sandia, Argonne), [NIST](https://www.nist.gov/), university centers (MIT, Harvard, Caltech, Berkeley, Chicago).
- **Europe** — [QuTech](https://qutech.nl/) (Delft), the EU Quantum Flagship, national programs in Germany, France, the Netherlands and the UK.
- **Asia-Pacific** — leading groups in China (USTC), Japan ([RIKEN](https://www.riken.jp/en/)), Australia, Singapore and India's National Quantum Mission.

## Non-profits & open source

- [**Unitary Foundation**](https://unitary.foundation/) — funds and supports open-source quantum software.
- [**QOSF**](https://qosf.org/) — Quantum Open Source Foundation; mentorship and curated software.
- [**awesome-quantum-software**](https://github.com/qosf/awesome-quantum-software) — the community's master list of open tools.

## News & analysis

Keep up with the field (and sanity-check hype — see our
[Milestones](../news/milestones-2025-2026.md) page on reading claims critically):

- [The Quantum Insider](https://thequantuminsider.com/) — news and analysis.
- [Quantum Computing Report](https://quantumcomputingreport.com/) — industry tracking and event calendars.
- [Quantum Zeitgeist](https://quantumzeitgeist.com/) — news and tutorials.

:::note This map changes constantly
Companies pivot, merge and emerge; funding and claims shift. Treat this as a
starting map, verify current status from primary sources, and
[suggest updates](https://github.com/unimauro/QuantumResources/issues).
:::
