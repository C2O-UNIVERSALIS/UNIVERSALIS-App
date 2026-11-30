# Tablet 02 — Meta Formal Sciences

**Collection** · Tablets for the Human Knowledge of C2O-UNIVERSALIS  
**Public-source review** · 30 November 2026  
**Companion** · [01 - Formal Sciences.md](01%20-%20Formal%20Sciences.md)

“Meta Formal Sciences” is the user-defined title for this Tablet. The hierarchy groups established research areas that examine the axioms, methods, organization, expressive power, limitations and justification of formal disciplines. Its arrangement is an editorial synthesis. The title has no universally standardized disciplinary meaning.

## Subject-level and meta-level questions

| Domain | Subject-level question | Meta-level question |
|---|---|---|
| Arithmetic | Does a specified equation have an integer solution? | What axioms suffice to prove a general result about such equations? |
| Logic | Can a conclusion be derived in a chosen calculus? | Is every derivation valid under the specified semantics? |
| Computing | Does this program return a sorted permutation? | What guarantees does the language’s type system provide for all well-typed programs? |
| Modeling | How does a state-machine model behave? | What makes a state-machine model well formed, and which properties survive translation to another language? |
| Inference | What interval does this procedure yield on these data? | Under what assumptions does the procedure attain its nominal coverage? |

Levels depend on the question. A checker can inspect a proof, a verifier can establish a property of that checker, and another study can examine the assumptions of the verifier. Identify the object language or model, the framework used to study it, and the assumptions that cross the boundary.

## 1. Foundations of formal disciplines

### 1.1 Formal languages, structures and theories

- **Syntax** · Signatures, terms, formulas, binding, free variables, substitutions and inductive definitions.
- **Semantics** · Interpretations, assignments, satisfaction, truth in a structure, models of theories and semantic consequence.
- **Deduction** · Judgments, axioms and axiom schemes, primitive and derived rules, admissibility, formal derivations and presentations of a theory.
- **Comparison** · Definitions, translations, interpretations, conservativity and equivalence. Specify what claims a translation preserves and in which direction.

[Mathematical logic lecture notes](https://arxiv.org/abs/2310.09921) · [Software Foundations](https://softwarefoundations.cis.upenn.edu/)

### 1.2 Foundational frameworks

- **Arithmetic and sets** · First- and second-order arithmetic, bounded fragments, ZF/ZFC, choice, the cumulative hierarchy, class theories and alternative set theories.
- **Constructive mathematics and type theory** · Constructive proof, propositions as types, dependent types, identity types, inductive types, universes and extraction of computational content.
- **Categorical foundations** · Categorical semantics, internal languages, toposes and structural accounts of mathematics. Category theory also has substantial subject-level content.
- **Homotopy type theory** · Path interpretation of identity, univalence and higher inductive types. Compare frameworks by proof strength, expressive resources, computational meaning and formalization cost.

[MSC2020](https://msc2020.org/) · [Homotopy Type Theory, collaboration’s book](https://homotopytypetheory.org/book/)

## 2. Metalogic and logical metatheory

### 2.1 Comparing logics

- **Calculi** · Hilbert systems, natural deduction, sequent calculi, tableaux and resolution.
- **Semantic frameworks** · Tarskian models, Kripke frames, algebraic and many-valued semantics, and semantics for substructural logics.
- **Consequence and expressiveness** · Structural rules, compactness, interpolation, definability, fragments, finite-model expressiveness and expressive equivalence. Compare classical, intuitionistic, modal, linear, relevant, paraconsistent and nonmonotonic systems through their stated rules and semantics.

[Mathematical logic lecture notes](https://arxiv.org/abs/2310.09921) · [Reasoning About Knowledge](https://mitpress.mit.edu/9780262562003/reasoning-about-knowledge/) · [OWL 2 Direct Semantics](https://www.w3.org/TR/owl2-direct-semantics/)

### 2.2 Properties of calculi and theories

| Property | Test |
|---|---|
| Soundness | Every derivable conclusion is a semantic consequence under the chosen semantics. |
| Semantic completeness | Every semantic consequence is derivable in the calculus. |
| Syntactic completeness of a theory | For every sentence of its language, the theory proves it or its negation. |
| Consistency | The theory fails to derive a contradiction in its specified calculus. The relationship to satisfiability depends on the calculus and semantics. |
| Decidability | Some algorithm halts with a correct yes or no for every instance of a stated problem, such as theoremhood, validity or satisfiability. |
| Categoricity | All models within the specified class, or of the specified cardinality, are isomorphic. |
| Conservativity | The extension proves no new statements in the old language relative to the original theory. |

Classical first-order logic has a sound and semantically complete calculus. A consistent effectively axiomatized extension of sufficiently strong arithmetic is still syntactically incomplete. With full second-order semantics, the second-order Peano axioms characterize the natural numbers up to isomorphism, while full second-order validity has no sound, complete effective calculus. [Mathematical logic lecture notes](https://arxiv.org/abs/2310.09921) · [Gödel’s 1931 paper](https://doi.org/10.1007/BF01700692)

## 3. Metamathematics

### 3.1 Proof theory and the strength of theories

- **Structure of proofs** · Cut elimination, normalization, subformula properties and transformations between calculi.
- **Strength** · Interpretability, relative consistency, conservation results, ordinal analysis and transfinite induction.
- **Reverse mathematics** · Choose a base theory and ask which principles are equivalent over it to a formalized theorem.
- **Proof mining and complexity** · Extract bounds or algorithms from proofs. Study proof lengths, simulations between proof systems and lower bounds.

### 3.2 Model theory and independence

- **Model theory** · Compactness, Löwenheim–Skolem results, elementary equivalence and embeddings, ultraproducts, types, quantifier elimination, saturation, stability and o-minimality. Finite, continuous and effective model theory modify the setting.
- **Set-theoretic methods** · Constructibility, inner models, forcing, absoluteness, large cardinals and determinacy. Independence claims specify a base theory and the consistency hypotheses. The continuum hypothesis is a central example.
- **Metamathematical method** · When showing a statement is independent, account for both directions. Compare the resources used to construct models with the axioms of the theory being studied.

### 3.3 Self-reference, truth and incompleteness

- **Methods** · Encoding syntax in arithmetic, representability, diagonalization and formalized provability.
- **First incompleteness theorem** · In the Gödel–Rosser form, a consistent, effectively axiomatized theory with enough arithmetic is syntactically incomplete.
- **Second incompleteness theorem** · Under the usual strength and derivability conditions, a consistent theory cannot prove its own standard formalized consistency statement.
- **Truth and reflection** · Distinguish truth in an intended structure, satisfaction, provability and reflection. Tarski-style undefinability limits defining a truth predicate within the same sufficiently expressive language under specified conditions.

[Mathematical logic lecture notes](https://arxiv.org/abs/2310.09921) · [Gödel’s 1931 paper](https://doi.org/10.1007/BF01700692) · [Zach, Hilbert’s Program Then and Now](https://arxiv.org/abs/math/0508572)

## 4. Metacomputation and programming-language metatheory

### 4.1 Computation as an object of study

- **Models of computation** · Turing machines, lambda calculus, recursive functions, universal machines, effective encodings and the Church–Turing thesis. Equivalence between specified models is a theorem. The thesis identifies the informal idea of effective calculation with a formal account.
- **Computability limits** · Halting, decidability, computably enumerable sets, Rice’s theorem, reductions, oracle computation, computability hierarchies and Turing degrees.
- **Complexity** · Time and space resources, completeness, hierarchy theorems and reductions. Record machine model, input encoding and reduction notion. Compare deterministic, randomized, parallel, distributed and quantum models where relevant.

[Turing, On Computable Numbers](https://doi.org/10.1112/plms/s2-42.1.230) · [Feferman, Turing’s Thesis](https://math.stanford.edu/~feferman/papers/turing.pdf) · [Clay Mathematics Institute, P vs NP](https://www.claymath.org/millennium/p-vs-np/)

### 4.2 Language metatheory and formal verification

- **Program semantics** · Operational, denotational and axiomatic approaches, equivalence, bisimulation, compositionality and observational behavior.
- **Type metatheory** · Substitution, progress and preservation for appropriate calculi, normalization, confluence, parametricity, effect systems and decidability of type checking.
- **Verification** · Hoare logic, separation logic, temporal logic, abstract interpretation, model checking, interactive proof, refinement, verified compilation and proof certificates. A semantic-preservation theorem depends on the source and target semantics, the theorem’s hypotheses and the modeled behavior.
- **Metaprogramming** · Macros, hygienic binding, staged computation, reflection, program specialization, elaboration and tactics. A tactic can generate a derivation for a kernel to check. A separate metatheorem can study the kernel’s guarantees.

[Software Foundations](https://softwarefoundations.cis.upenn.edu/) · [Cousot and Cousot, Abstract Interpretation](https://www.di.ens.fr/~cousot/COUSOTpapers/POPL77.shtml) · [Leroy, verified compiler back-end](https://arxiv.org/abs/0902.2137) · [Lean Language Reference](https://lean-lang.org/doc/reference/latest/)

## 5. Metamodeling and formal representation

### 5.1 Modeling languages

- **Metamodels** · Describe the constructs, relationships and constraints allowed in a modeling language. A particular model conforms to the language metamodel. A framework such as MOF can define how metamodels are expressed.
- **Language definition** · Abstract and concrete syntax, well-formedness rules, static and dynamic semantics, interpretation mappings, and invariants.
- **Transformations** · Model-to-model translation, refinement, versioning, migration, interoperability and preservation of specified invariants or behavior. Conformance checks language rules. Validation evaluates the representation for its intended use.
- **Adjacent work** · Formal ontologies, taxonomies, logical frameworks and cross-language semantics. Identify the level at which terms, models or interpretations are compared.

### 5.2 Model comparison and surrogates

- **Model properties** · Calibration, identifiability, sensitivity, fidelity, compositionality, uncertainty, validation and limits of extrapolation.
- **Surrogate modeling** · In simulation, “metamodel” can also mean an approximation to a simulator’s input–output behavior. Its assessment concerns approximation error and applicability. Language metamodeling concerns allowed representations.
- **Example** · A traffic state machine can conform to a metamodel and still capture congestion poorly. A surrogate for its simulation can predict throughput adequately within a tested range even though its mathematical form differs from the state machine.

[OMG Meta Object Facility 2.5.1](https://www.omg.org/spec/MOF/2.5.1) · [W3C OWL 2 Direct Semantics](https://www.w3.org/TR/owl2-direct-semantics/) · [NASA Standard for Models and Simulations](https://standards.nasa.gov/standard/nasa/nasa-std-7009)

## 6. Formal epistemology and foundations of inference

### 6.1 Knowledge and belief

- **Epistemic and doxastic logics** · Possible-world semantics, knowledge and belief modalities, logical omniscience as an idealization, and individual, distributed and common knowledge.
- **Information change** · Dynamic epistemic logic, public announcement, evidence acquisition and belief revision. Compare expansion, contraction and revision under different rationality constraints.
- **Social epistemology** · Testimony, disagreement, aggregation, dependence among agents, and assumptions about communication and trust.

### 6.2 Credence, learning and inference

- **Degrees of belief** · Probabilistic coherence, conditionalization, accuracy, proper scoring rules and imprecise probabilities. Distinguish the constraints a theory proposes from the assumptions used to justify them.
- **Statistics** · Bayesian posteriors, likelihood, frequentist error properties, decision theory, robustness, misspecification and identifiability.
- **Induction and causality** · Learning, convergence and generalization under stated assumptions. Distinguish observational, interventional and counterfactual claims. Ask which quantities are identifiable from the data and assumptions.
- **Boundary** · Estimating a probability is a subject-level task. Arguing that agents should assign coherent probabilities, or proving a guarantee for an estimation procedure, is meta-level inquiry.

[The Open Handbook of Formal Epistemology](https://jonathanweisberg.org/pdf/open-handbook-of-formal-epistemology.pdf) · [Joyce, A Nonpragmatic Vindication of Probabilism](https://www.cambridge.org/core/journals/philosophy-of-science/article/abs/nonpragmatic-vindication-of-probabilism/3603B80FC19CDE485AF622DE16C29D2B) · [Reasoning About Knowledge](https://mitpress.mit.edu/9780262562003/reasoning-about-knowledge/)

## 7. Methods for studying formal systems

### 7.1 Establishing and delimiting results

- **Specify** · Record primitives, assumptions, semantics, proof rules and the kind of conclusion sought.
- **Establish** · Use induction on structure or derivations, recursion, fixed points, invariants, simulation, coinduction and normalization as appropriate.
- **Delimit** · Construct countermodels, derive lower bounds, reduce from hard or undecidable problems, or establish independence. Interpret bounded searches within their tested range.
- **Audit** · Identify axioms, model assumptions, encodings, dependencies and the trusted checking components behind machine-assisted results.

### 7.2 Formalization and reproducibility

- **Proof artifacts** · Keep formal statements, derivations, machine-checkable certificates, library requirements and tool versions.
- **Verification methods** · Distinguish interactive proofs, automated theorem proving, SAT/SMT, model checking, static analysis and numerical verification. Soundness, completeness and termination require separate claims for the specified procedure.
- **Applied claims** · Track where idealizations enter. Reproducible simulation also needs input provenance, versioned models, tolerances and evidence about the context of use.

[Software Foundations](https://softwarefoundations.cis.upenn.edu/) · [Lean Language Reference](https://lean-lang.org/doc/reference/latest/) · [NASA Standard for Models and Simulations](https://standards.nasa.gov/standard/nasa/nasa-std-7009)

## 8. Philosophy and history of formal disciplines

### 8.1 Philosophical questions

- **Ontology** · Platonism, nominalism, fictionalism and structuralism. Ask what mathematical objects are, when a theory commits us to them, and what role structures play.
- **Foundational programs** · Logicism, formalism, intuitionism, constructivism, predicativism and pluralism. A philosophical commitment can involve more than the technical properties of its calculus.
- **Epistemology and practice** · Mathematical knowledge, proof and explanation, rigor, certainty and fallibility, computer-assisted proof and the division of trust among people, proofs and machines.
- **Philosophy of logic, computation and modeling** · Normativity of inference, logical pluralism, effective procedure, abstraction and idealization, and how formal models represent a domain.

### 8.2 Historical inquiry

- **Proof traditions** · Compare changing conventions of demonstration and proof in Greek, Chinese, South Asian and Arabic-language mathematical traditions using texts, editions and contextual scholarship. Research questions include transmission, translation and the status of algorithms and diagrams.
- **Axiomatization and symbolic logic** · Study how non-Euclidean geometry, algebraic logic, formal arithmetic and set-theoretic paradoxes shaped foundational debates.
- **Twentieth-century developments** · Trace Hilbert’s program, Gödel’s incompleteness results, Church’s and Turing’s formal accounts of computation, and the growth of model theory and type theory.
- **Later developments** · Study the emergence of categorical semantics, program verification, machine-checked mathematics and formal models of knowledge. Historical accounts should distinguish original claims from later reformulations.

[Zach, Hilbert’s Program Then and Now](https://arxiv.org/abs/math/0508572) · [Gödel’s 1931 paper](https://doi.org/10.1007/BF01700692) · [Feferman, Turing’s Thesis](https://math.stanford.edu/~feferman/papers/turing.pdf) · [Homotopy Type Theory](https://homotopytypetheory.org/book/)

## Scope decisions and limitations

- The hierarchy covers major areas and representative subtopics. Some areas appear in both Tablets because they can support either object-level or meta-level inquiry.
- The public references include original papers, standards, lecture notes and author-maintained books or documentation. Some legacy publisher links provide bibliographic access with restricted full text.
- Technical statements are summaries. Consult the cited works for definitions, complete hypotheses, variants and proofs. The global history prompts identify avenues for study. The cited historical sources concentrate on selected modern foundational programs.
