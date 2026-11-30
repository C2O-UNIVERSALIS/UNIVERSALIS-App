# Tablet 08 — Transformative Formal Sciences

**Collection** · Tablets for the Human Knowledge of C2O-UNIVERSALIS  
**Classification status** · Proposed editorial umbrella for research on changing formal artifacts and verifying the result  
**Public-source review** · 30 November 2026

## 1. Scientific foundation and scope

Transformative Formal Sciences studies specified mappings between formal artifacts and the evidence that the resulting artifact satisfies a contract. Artifacts include terms, programs, graphs, models, proofs and schemas. Contracts may require preservation of meaning, refinement of allowed behaviors, faithful change propagation or an explicit change to a named property. A transformation record should state the source and target types, preconditions, mapping, observation relation, expected guarantees and evidence.

[Super Formal Sciences](../Super%20Formal%20Sciences/03%20-%20Super%20Formal%20Sciences.md) covers relationships and integration across systems. [Hyper Formal Sciences](../Hyper%20Formal%20Sciences/04%20-%20Hyper%20Formal%20Sciences.md) covers transformations as part of higher-order, recursive or evolving structures. Tablet 08 is the primary entry when the deliverable is a concrete change and a contract for its effects. [Leroy, Formal Verification of a Realistic Compiler](https://xavierleroy.org/publi/compcert-CACM.pdf)

## 2. Master subject classification

### 2.1 Rewriting and symbolic transformation

- Term rewriting · signatures, variables, substitution, matching, rewrite rules, strategies, equational rewriting and reduction.
- Rewriting properties · termination, confluence, local confluence, critical overlaps, normal forms and equivalence of representations. Termination and confluence answer different questions and require their own arguments.
- Graph rewriting · graph matches, interfaces, preservation and deletion of structure, application conditions, double-pushout constructions and independent transformations.
- Concurrency · rewriting logic, transition semantics, competing rules and the effect of ordering or interleaving. [Ehrig et al., Fundamentals of Algebraic Graph Transformation](https://link.springer.com/book/10.1007/3-540-31188-2) · [Meseguer, Conditional Rewriting Logic as a Unified Model of Concurrency](https://experts.illinois.edu/en/publications/conditional-rewriting-logic-as-a-unified-model-of-concurrency/)

### 2.2 Programs, proofs and models

- Program translation · compilation, program normalization, refactoring and optimization. Formalize preserved observations and conditions such as defined source behavior.
- Refinement · simulation relations, representation invariants and behavioral inclusion. Make the direction of simulation and refinement explicit, especially for nondeterministic systems.
- Proof and specification translation · proof transport, proof-producing transformations, auditable proof certificates and translation of constraints. Identify the source and target logics and which judgments are preserved.
- Model transformation · mapping between metamodels, trace relations, validation of target constraints and transformation composition. Model checking can find violations in the explored model, while a general proof needs an argument for the full class of admissible inputs. [Leroy, Formal Verification of a Realistic Compiler](https://xavierleroy.org/publi/compcert-CACM.pdf) · [Ehrig et al.](https://link.springer.com/book/10.1007/978-3-540-31188-2)

### 2.3 Data migration and bidirectional change

- Schema and instance mapping · preserve identities or provide a correspondence table, specify defaults and conversions, and account for rejected records and collisions.
- Bidirectional transformations · view extraction, update propagation, round-trip laws and handling information visible only in the source.
- Incremental and repeated change · deltas, version compatibility, provenance and idempotence where a migration may be retried. Give the conditions for composing multiple transformations.
- Loss and reversibility · distinguish inverse operations from reconstruction using stored context or backups. State where omitted information goes and how conflicts are resolved. [Foster et al., Combinators for Bi-Directional Tree Transformations](https://www.cis.upenn.edu/~bcpierce/papers/lenses-toplas-final.pdf)

### 2.4 Assurance and evidence

- Specify the relation between inputs and outputs before choosing an implementation. Typical relations include observational equivalence, refinement, schema conformance and preservation of a named invariant.
- Record evidence at the appropriate level. Examples, property tests and counterexamples give evidence about the tested cases. Proofs and verified translation are conditional on their formal hypotheses and trusted components. Translation validation checks a particular result against its corresponding input.
- Use replayable artifacts for review · exact rule or tool version, model and preconditions, test vectors or proof, and an account of intentional semantic changes. If the transformation is partial, include representative failure cases. [Leroy, Formal Verification of a Realistic Compiler](https://xavierleroy.org/publi/compcert-CACM.pdf) · [Foster et al.](https://www.cis.upenn.edu/~bcpierce/papers/lenses-toplas-final.pdf)

## 3. Worked demonstrations

**Semantics-preserving rewrite.** In a pure expression language with natural numbers and total addition, rewrite `e + 0` to `e`. For any environment mapping variables to natural numbers, evaluation gives ⟦e⟧ + 0 = ⟦e⟧. Each application removes an addition node, so the rewrite terminates on finite expression trees when used alone. Adding other rules changes the termination problem. Changing the numeric semantics or the observations requires a new preservation argument.

**Bidirectional update.** Let a source record be (name, note), and let the view expose only the name. Define get(name, note) = name and put((name, note), newName) = (newName, note). Then get(put(s, v)) = v and put(s, get(s)) = s. The note survives because put receives the previous source. The name alone cannot recover it. [Foster et al.](https://www.cis.upenn.edu/~bcpierce/papers/lenses-toplas-final.pdf)

## 4. Research status and limits

Rewriting theory, verified compilation, graph transformation and bidirectional programming are established research. The umbrella and contract template are editorial. Open problems depend on the domain and include scaling proofs across evolving languages, checking complex transformations incrementally, and exposing missing assumptions when individually validated steps are composed. Each claim should name the transformation version, source domain and preserved observations.
