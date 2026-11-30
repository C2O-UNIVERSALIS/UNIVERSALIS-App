# Tablet 07 — Magic Formal Sciences

**Collection** · Tablets for the Human Knowledge of C2O-UNIVERSALIS  
**Classification status** · Proposed editorial umbrella for the mathematical design and analysis of rule-governed fictional magic  
**Public-source review** · 30 November 2026

## 1. Scientific foundation and scope

Magic Formal Sciences treats a fictional magic system as an invented domain with an explicit vocabulary, rules and observable consequences. A formal model can establish which states are reachable, what a rule consumes and whether a stated constraint follows. Its conclusions concern the specified game, story or simulation. This interpretation of the Tablet title is an editorial choice. Game-design research supplies a way to distinguish rules, their behavior in play and the resulting experience. Logic and programming-languages research supplies mathematical tools for specifying those rules. [Hunicke, LeBlanc and Zubek, MDA](https://www.ixperium.nl/wp-content/uploads/2023/02/MDA_A_Formal_Approach_to_Game_Design_and_Game_Rese.pdf) · [Smith and Mateas, Answer Set Programming for Procedural Content Generation](https://course.khoury.northeastern.edu/cs5150f13/readings/smith_asp4pcg.pdf)

## 2. Master subject classification

### 2.1 Vocabulary, syntax and meaning

- Domain modeling · actors, abilities, artifacts, locations, resources, capabilities and conditions. Use types and explicit units to make illegal combinations detectable.
- Rule languages · grammars, abstract syntax, binding, scope, parameterization, rule schemas and well-formedness.
- Operational semantics · initial states, enabled actions, transitions, failure conditions, choices and observations. Denotational accounts can be used where suitable mathematical meanings and composition laws are available.
- Logical encoding · predicates, derivation rules, constraints, defaults and explicit exceptions. Give a policy for contradictory or competing rules and identify the chosen semantics for defaults. [Meseguer, Conditional Rewriting Logic as a Unified Model of Concurrency](https://experts.illinois.edu/en/publications/conditional-rewriting-logic-as-a-unified-model-of-concurrency/) · [Smith and Mateas](https://course.khoury.northeastern.edu/cs5150f13/readings/smith_asp4pcg.pdf)

### 2.2 Resources, composition and time

- Resource bookkeeping · costs, capacities, replenishment, transfers and invariants. Separate quantities that are consumed from permissions that persist.
- Composition · sequencing, independent actions, interference, precedence and conflicting effects. Specify simultaneous actions or use a declared scheduling convention.
- Temporal and stochastic effects · duration, cooldown, expiry, conditional probability, random outcomes and hidden information. State which events advance the clock and which observations are available to each participant.
- Reversibility and cancellation · inverse transitions where defined, irreversible effects, compensation rules and recoverability after failure. [Meseguer, Conditional Rewriting Logic as a Unified Model of Concurrency](https://experts.illinois.edu/en/publications/conditional-rewriting-logic-as-a-unified-model-of-concurrency/)

### 2.3 Design spaces and generated worlds

- Declarative content generation · define valid abilities, objects or encounters through constraints, then enumerate or sample satisfying configurations. A solver’s first answer or enumeration order gives no guarantee of uniform sampling.
- Search and planning · reachable states, required actions, progression constraints and alternative paths. Specify the initial state, resource budget, objective and permitted decisions.
- Balance analysis · dominance between options, resource loops, strategy accessibility and sensitivity to parameter changes. A mathematical balance criterion may be complemented by playtesting with a stated audience.
- Narrative consistency · canon, temporal order, knowledge available to characters, exception handling and causal continuity. Record alternative rule versions when the narrative intentionally changes its governing assumptions. [Smith and Mateas](https://course.khoury.northeastern.edu/cs5150f13/readings/smith_asp4pcg.pdf) · [Hunicke, LeBlanc and Zubek](https://www.ixperium.nl/wp-content/uploads/2023/02/MDA_A_Formal_Approach_to_Game_Design_and_Game_Rese.pdf)

### 2.4 Verification and cross-disciplinary boundaries

- Assurance · well-formedness checks, invariant proofs, bounded reachability, dead-end detection and replayable traces. A bounded search establishes its claim only within the chosen bound unless a completeness argument is supplied.
- Related entries · [Formal Sciences](../Formal%20Sciences/01%20-%20Formal%20Sciences.md) for logic, algorithms and games, [Hyper Formal Sciences](../Hyper%20Formal%20Sciences/04%20-%20Hyper%20Formal%20Sciences.md) for rules that rewrite rule families, and [Transformative Formal Sciences](../Transformative%20Formal%20Sciences/08%20-%20Transformative%20Formal%20Sciences.md) for verified changes to a ruleset or its implementation.
- Terminology · quantum resource theory also uses *magic* in a technical sense associated with departures from stabilizer methods. That subject belongs in [Quantum Formal Sciences](../Quantum%20Formal%20Sciences/06%20-%20Quantum%20Formal%20Sciences.md). Cultural traditions and beliefs belong to their relevant humanities and social-science entries, where evidence and community context govern how they are described. [Veitch et al., The Resource Theory of Stabilizer Quantum Computation](https://arxiv.org/abs/1307.7171) · [Ultra Social Sciences](../../Ultra%20Social%20Sciences.md)

## 3. Worked demonstration

Consider a fictional system whose state is three nonnegative integers (r, a, b), where r records reserve tokens and a and b are charge at two sites. A transfer moves one unit from a to b and requires a ≥ 1. A recharge moves one unit from r to a and requires r ≥ 1. Every allowed step preserves r + a + b and nonnegativity. Starting from (2, 1, 0), transfer, recharge, transfer reaches (1, 0, 2). A goal of b = 4 is unreachable because the total budget is 3. Adding a new rule that increments b without consuming resources invalidates the preservation proof. The old guarantee depended on **every** transition in the declared ruleset.

## 4. Research status and limits

Transition systems, rewriting, constraint solving and procedural content generation supply established methods. The fictional domain and its combination of methods are proposed. Open design questions include how much detail a player-facing rule language should expose, how to detect unintended interactions under partial information and how to connect solver-generated possibilities with observed play. Report the exact ruleset, search bounds and interpretation alongside every result.
