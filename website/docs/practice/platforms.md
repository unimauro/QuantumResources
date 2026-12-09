---
title: Cloud Platforms (Real QPUs)
sidebar_position: 2
description: Cloud platforms where you can run quantum circuits on real quantum processors and managed simulators — most with a generous free tier.
---

# Cloud Platforms — Run on Real Quantum Hardware

These platforms let you submit circuits to **real quantum processors** and
high-performance simulators from your browser or a notebook. All entries below
have a free tier or free trial credits at the time of writing.

## Full platforms with free hardware access

| Platform | What you get | Hardware | Link |
| --- | --- | --- | --- |
| **IBM Quantum** | Browser IDE, notebooks, Qiskit, free **Open plan** on real QPUs | Superconducting | [quantum.cloud.ibm.com](https://quantum.cloud.ibm.com/) |
| **Amazon Braket** | One SDK across many vendors, managed simulators, free-tier credits | IonQ, IQM, Rigetti, QuEra | [aws.amazon.com/braket](https://aws.amazon.com/braket/) |
| **Microsoft Azure Quantum** | Q# + Python, hosted notebooks, free credits | IonQ, Quantinuum, Rigetti | [quantum.microsoft.com](https://quantum.microsoft.com/) |
| **qBraid** | Zero-setup cloud lab (Qiskit, Cirq, PennyLane, Braket), GPU sims | Access to multiple vendors | [qbraid.com](https://qbraid.com/) |
| **D-Wave Leap** | Cloud access to quantum **annealers** + hybrid solvers, free minutes | Annealing | [cloud.dwavesys.com/leap](https://cloud.dwavesys.com/leap/) |

:::note How to choose
Start with **IBM Quantum** if you're learning gate-model quantum computing with
Qiskit — it's the most beginner-friendly and the free hardware is genuinely
usable. Use **Braket** or **Azure** when you want to compare several vendors
through a single API. **D-Wave Leap** is a different model (annealing) aimed at
optimization problems.
:::

## Vendor clouds & SDKs

| Platform | Notes | Link |
| --- | --- | --- |
| **IonQ Quantum Cloud** | Trapped-ion QPUs, accessible via Braket / Azure | [ionq.com/quantum-cloud](https://www.ionq.com/quantum-cloud) |
| **Quantinuum Nexus** | Developer platform for Quantinuum's trapped-ion systems | [quantinuum.com](https://www.quantinuum.com/products-solutions/nexus-developer-platform) |
| **IQM Resonance** | Cloud access to IQM superconducting QPUs | [resonance.iqm.tech](https://resonance.iqm.tech/) |
| **Google Quantum AI (Cirq + qsim)** | Cirq framework and the qsim high-performance simulator | [quantumai.google/cirq](https://quantumai.google/cirq) |
| **Classiq** | High-level circuit **synthesis** platform, free account | [platform.classiq.io](https://platform.classiq.io/) |
| **Quantum Inspire** | European quantum platform (QuTech) with simulators and hardware backends | [quantum-inspire.com](https://www.quantum-inspire.com/) |

## Run it anywhere: hosted notebooks

You don't strictly need a dedicated quantum cloud — any Python notebook can run
the major frameworks, then connect to a provider for hardware:

- **Google Colab** — [colab.research.google.com](https://colab.research.google.com/) ·
  `pip install qiskit` / `cirq` / `pennylane` and you're coding in seconds (free GPU/TPU too).
- **Kaggle Notebooks** — [kaggle.com](https://www.kaggle.com/) · free hosted notebooks with persistent datasets.

See the [Frameworks](../frameworks/overview.md) section for how to install and
use Qiskit, Cirq, PennyLane, Q#, Braket and TensorFlow Quantum.

:::caution Links & free tiers change
Quantum providers rename products and adjust free tiers often. If a link or a
plan has moved, please [open an issue or PR](https://github.com/unimauro/QuantumResources/issues)
so we can keep this page accurate.
:::
