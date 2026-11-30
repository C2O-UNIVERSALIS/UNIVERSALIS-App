# Tablet 06 — Quantum Formal Sciences

**Collection** · Tablets for the Human Knowledge of C2O-UNIVERSALIS  
**Classification status** · Proposed editorial umbrella for established mathematical and computational research on quantum systems  
**Public-source review** · 30 November 2026

## 1. Scientific foundation and scope

Quantum Formal Sciences organizes the mathematical representation of quantum states, measurements, processes, information and computation. Its primary questions concern what the quantum model predicts, permits and requires. A mathematical result is conditional on the specified model. Experimental claims require separate evidence about preparation, measurement and applicability.

The standard working setting below is finite-dimensional. [Formal Sciences](../Formal%20Sciences/01%20-%20Formal%20Sciences.md) contains the underlying linear algebra, probability, information theory and algorithms. [Super Formal Sciences](../Super%20Formal%20Sciences/03%20-%20Super%20Formal%20Sciences.md) covers composition across theories, while Tablet 06 covers composition where the semantics of quantum operations is central. [Watrous, The Theory of Quantum Information](https://johnwatrous.com/wp-content/uploads/TQI.pdf)

## 2. Master subject classification

### 2.1 State spaces and observables

- Complex Hilbert spaces · pure states as rays, density operators as positive semidefinite trace-one operators, mixed-state ensembles, spectral decomposition and observables.
- Measurement · projectors, positive operator-valued measures, Born probabilities and quantum instruments. A POVM gives outcome statistics. An instrument also specifies the conditional output state.
- Composite systems · tensor products, partial trace, purification, separability, entanglement and Schmidt decomposition.
- Extensions · operator algebras, unbounded observables and infinite-dimensional systems. Specify domains and topologies before extending finite-matrix results. [Watrous, chapters 1–2](https://johnwatrous.com/wp-content/uploads/TQI.pdf)

### 2.2 Processes and compositional semantics

- Channels · completely positive trace-preserving maps, Kraus representations, Choi matrices, dilation, discarding and open-system dynamics. Trace-nonincreasing completely positive maps can represent individual outcomes.
- Circuit and process semantics · sequential and parallel composition, controlled operations, intermediate measurement, classical outcome-dependent control and diagrammatic reasoning.
- Quantum logic · propositions represented by closed subspaces in the traditional projection-based approach, lattice operations, compatibility and the failure of distributivity in general.
- Categorical quantum mechanics · symmetric monoidal and dagger structures, diagrammatic identities and models of quantum protocols. A comparison with quantum logic should identify which objects and equations each formalism represents. [Birkhoff and von Neumann, The Logic of Quantum Mechanics](https://sites.unimi.it/carati/didattica/fondamenti/BirkhoffVanNeumann.pdf) · [Abramsky and Coecke, A Categorical Semantics of Quantum Protocols](https://arxiv.org/abs/quant-ph/0402130)

### 2.3 Information, correlations and inference

- Quantum entropy and divergence · von Neumann entropy, relative entropy, data processing and conditional information.
- Channel tasks · state discrimination, trace distance and fidelity, channel distinguishability, source coding and classical or quantum capacity under specified resource assumptions.
- Correlations · separability criteria, entanglement witnesses, Bell scenarios, contextuality and resource conversion. Entanglement and Bell inequality violation are distinct properties.
- Estimation and validation · tomography, finite-sample uncertainty, noise models and identifiability of states or processes under an assumed measurement design. [Watrous, chapters 3–8](https://johnwatrous.com/wp-content/uploads/TQI.pdf)

### 2.4 Computation, complexity and assurance

- Computation models · uniform circuits, measurement-based computation and the resources needed to compare them. Distinguish gate count, depth, qubits and query complexity.
- Algorithms and complexity classes · period finding, phase estimation, search, BQP and QMA. Specify the input representation, error threshold, promise and access model.
- Quantum resource theories · specify free states and operations before defining a resource measure or conversion. In stabilizer quantum computation, nonstabilizer states can supply a resource called *magic*. [Veitch et al., The Resource Theory of Stabilizer Quantum Computation](https://arxiv.org/abs/1307.7171)
- Quantum error correction · codes, syndromes, recovery maps, logical gates and fault-tolerant simulation. Threshold claims depend on a model of errors, operations and architecture.
- Languages and verification · typing of quantum data, circuit equivalence and machine-checkable probability or refinement claims. Track the mathematical and implementation assumptions separately. [Watrous, An Introduction to Quantum Information and Quantum Circuits](https://cs.uwaterloo.ca/~watrous/Papers/IntroductionQuantumCircuits.pdf) · [Shor, Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer](https://arxiv.org/abs/quant-ph/9508027)

## 3. Worked demonstration

Prepare two qubits in |Φ⁺⟩ = (|00⟩ + |11⟩)/√2. Measuring both in the computational basis gives 00 and 11 with probability 1/2 each. The partial trace over either qubit is I/2, so a single-qubit measurement in that basis gives an unbiased bit. The classical mixture of |00⟩ and |11⟩ reproduces those same computational-basis probabilities. It differs under joint measurement in the X basis. The pure state gives equal signs with certainty, while the mixture gives equal signs with probability 1/2. Comparing these two measurement settings shows which observations distinguish the preparations. [Watrous, chapters 2 and 6](https://johnwatrous.com/wp-content/uploads/TQI.pdf)

## 4. Research status and limits

The state and channel formalism, entropy theory and standard circuit model are established. Scalable implementation, sharper resource estimates and realization of verified fault-tolerant circuits are research and engineering questions. A formal algorithmic speed claim needs a resource model and classical baseline. Shor’s result establishes polynomial quantum running time in the specified computational model, while classical hardness remains a separate question. Hardware claims require separate measurement evidence.
