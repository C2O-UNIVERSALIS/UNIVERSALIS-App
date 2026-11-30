# Tablet 05 — Ultra Formal Sciences

**Collection** · Tablets for the Human Knowledge of C2O-UNIVERSALIS  
**Classification status** · Proposed editorial umbrella for established research in mathematical logic, set theory and asymptotic mathematics  
**Public-source review** · 30 November 2026

## 1. Scientific foundation and scope

Ultra Formal Sciences studies what happens to formal structures and guarantees when the scale of a construction changes. Its organizing questions concern infinite languages, transfinite axiom strength, large families of models and limits along filters. Here, “scale” has several precise meanings. It can be the cardinal bound on a formula, the ordinal indexing a recursion, the size of a model, or the index set and filter used to compare structures. These parameters measure different things.

[Meta Formal Sciences](../Meta%20Formal%20Sciences/02%20-%20Meta%20Formal%20Sciences.md) retains general questions about the foundations and validity of theories. [Hyper Formal Sciences](../Hyper%20Formal%20Sciences/04%20-%20Hyper%20Formal%20Sciences.md) retains higher-order, recursive and reflexive structure. Tablet 05 is the primary entry when an infinitary construction, comparison of axiom strengths or change of scale drives the question.

## 2. Master subject classification

### 2.1 Infinitary logic and admissibility

- Infinitary syntax and semantics · fragments of L(κ, λ), bounds on conjunctions, disjunctions and quantifier blocks, free-variable conventions and satisfaction.
- Infinitary model theory · elementary equivalence in a fragment, back-and-forth systems, Scott sentences for countable structures and the classification of isomorphism.
- Admissible sets · admissible fragments, definability, effective infinitary descriptions and versions of Barwise compactness with stated admissibility hypotheses.
- Expressiveness and compactness · compare first-order compactness with failure of unrestricted compactness for L(ω₁, ω). Generalized quantifiers belong here when their effect on expressiveness across model sizes is central. [Barwise, Admissible Sets and Structures](https://assets.cambridge.org/97811071/68336/frontmatter/9781107168336_frontmatter.pdf)

### 2.2 Transfinite set theory and consistency strength

- Ordinals and cardinals · cofinality, regularity, singularity, transfinite recursion and cumulative hierarchies.
- Large cardinals · inaccessible, measurable, strongly compact and supercompact cardinals. Compare definitions by closure, ultrafilters, compactness or elementary embeddings as appropriate.
- Models and independence · forcing, inner models, reflection, combinatorial principles and relative consistency. Record the base theory, additional hypotheses and direction of the implication.
- Proof-theoretic strength · ordinal analysis and comparison of fragments. A proof-theoretic ordinal is assigned under a specified analysis and serves a different purpose from a large-cardinal hypothesis. [Kanamori, The Higher Infinite](https://link.springer.com/book/10.1007/978-3-540-88867-3) · [Kanamori, Large Cardinals with Forcing](https://math.bu.edu/people/aki/21.pdf)

### 2.3 Filters, ultraproducts and saturation

- Filters and ideals · principal and nonprincipal filters, ultrafilters, completeness, and the choice principles used for existence in the ambient theory.
- Model construction · reduced products, ultraproducts, ultrapowers, diagonal embeddings and Łoś’s theorem for first-order formulas.
- Model comparison · saturation, elementary embeddings, elementary equivalence and Keisler’s order. State the size and regularity assumptions for saturation claims.
- Transfer methods · nonstandard extensions and applications of transfer. In a metric setting, specify how points at zero limit distance are identified and which logic controls transfer. [Keisler, The Ultraproduct Construction](https://ms.mcmaster.ca/~hanj18/jessewebpage_files/keisler-ultraproducts.pdf) · [Sági, Ultraproducts and Related Constructions](https://www.mdpi.com/2227-7390/11/1/70)

### 2.4 Asymptotic, metric and categorical constructions

- Limits of growing structures · ultralimits, metric ultraproducts, and convergence of selected statistics of finite structures. Specify the equivalence relation, topology or notion of convergence.
- Compositional limits · filtered colimits and accessibility. Check whether the chosen functor preserves the relevant colimits before carrying a guarantee to the limiting object.
- Asymptotic probability and algorithms · threshold behavior, limiting distributions and resource growth. Give the sequence or ensemble, normalization and mode of convergence, and state whether the claim is uniform in parameters.
- These methods connect to [Formal Sciences](../Formal%20Sciences/01%20-%20Formal%20Sciences.md) for ordinary probability and complexity and to [Super Formal Sciences](../Super%20Formal%20Sciences/03%20-%20Super%20Formal%20Sciences.md) for categorical composition. [Keisler, The Ultraproduct Construction](https://ms.mcmaster.ca/~hanj18/jessewebpage_files/keisler-ultraproducts.pdf) · [Lurie, Higher Topos Theory](https://www.math.ias.edu/~lurie/papers/HTT.pdf)

### 2.5 Expanded master research classification

The four scope summaries above are retained as the conceptual overview. The following divisions organize individual research subjects by their principal infinitary, size-dependent or asymptotic question. Entries include established disciplines, methods, theorems, model-specific notions and research programmes; they are not all independent disciplines. Some intentional overlaps facilitate cross-reference.

#### Division 1 — Infinitary Syntax, Semantics and Expressiveness

##### Languages and formation rules

- Finitary first-order languages as comparison baselines
- Infinitary propositional logic
- Infinitary predicate logic
- Languages L(κ,λ)
- Countable conjunctions and disjunctions
- Uncountable conjunctions and disjunctions
- Infinitary quantifier blocks
- Free-variable bounds
- Well-founded formula trees
- Formula ranks and syntactic complexity
- Infinitary substitutions

##### Semantics and expressive strength

- Satisfaction for infinitary formulas
- Infinitary elementary equivalence
- Fragments and sublanguages
- Generalized quantifiers
- Cardinality quantifiers
- Expressibility of countability in suitable signatures
- Expressibility of finiteness by countable disjunction
- Definability of well-foundedness with appropriate quantification
- Hanf numbers
- Löwenheim–Skolem bounds
- Failure of ordinary compactness
- κ-compactness and weak κ-compactness

##### Structural classification

- Back-and-forth equivalence
- Partial isomorphisms
- Transfinite back-and-forth relations
- Scott sentences for countable structures
- Scott rank
- Scott analysis of countable models
- Isomorphism versus elementary equivalence
- Infinitary characterization of models

**Research question:** Which properties become definable when conjunction length or quantifier length increases, and what compactness or downward size bounds are lost?

**Source anchors:** [Reference 1](https://plato.stanford.edu/entries/logic-infinitary/)

#### Division 2 — Admissibility, Effective Infinitary Logic and Generalized Computability

##### Admissible structures

- Kripke–Platek set theory
- Transitive admissible sets
- Admissible ordinals
- The constructible level Lα
- Σ1-definability
- Σ1-collection
- Δ0-separation
- Admissible recursion
- Admissible fragments of infinitary logic
- Barwise compactness
- Barwise completeness for appropriate fragments

##### Computable infinitary mathematics

- Computable infinitary formulas
- Effective syntax trees
- Computable ordinal notations
- Church–Kleene ordinal
- Hyperarithmetical sets
- Hyperarithmetical hierarchy
- Effective transfinite recursion
- Effective Scott analysis
- Computable structure theory
- Admissible computability
- α-recursion theory

##### Comparative computation

- Oracle computability across transfinite hierarchies
- Infinite-time Turing machine research
- Ordinal Turing machine research
- Infinite-time register machine research
- Clockable and writable ordinals in specified machine models
- Ordinal-indexed halting problems
- Model-specific reducibilities
- Simulation bounds between computation models

**Research question:** What operations remain effectively representable when the syntax or computation has transfinite stages, and which claims depend on admissibility or a particular machine model?

**Source anchors:** [Reference 1](https://plato.stanford.edu/entries/logic-infinitary/) · [Reference 2](https://mathscinet.ams.org/mathscinet/msc/msc2020.html?t=03-XX)

#### Division 3 — Ordinal Arithmetic and Transfinite Constructions

##### Ordinal foundations

- Well-orders
- Order types
- Successor ordinals
- Limit ordinals
- Ordinal comparison
- Ordinal addition
- Ordinal multiplication
- Ordinal exponentiation
- Cantor normal form
- Epsilon numbers
- Normal ordinal functions
- Fixed points of normal functions
- Veblen hierarchies

##### Recursion, induction and rank

- Transfinite induction
- Transfinite recursion
- Successor and limit stages
- Ranks of well-founded relations
- Foundation and well-founded recursion
- Rank functions on trees
- Well-founded trees
- Ordinal-indexed chains
- Closure ordinals of monotone operators
- Least fixed points under transfinite iteration
- Hartogs numbers

##### Set-theoretic hierarchies

- Cumulative hierarchy Vα
- Constructible hierarchy Lα
- Transitive closure
- Rank-initial segments
- Reflection to initial segments
- Ordinal-definable sets
- Hereditarily ordinal-definable sets

**Research question:** Which induction principle, ordinal index and limit-stage rule are required for a construction to exist and stabilize?

**Source anchors:** [Reference 1](https://plato.stanford.edu/entries/set-theory/) · [Reference 2](https://plato.stanford.edu/entries/proof-theory/index.html)

#### Division 4 — Cardinal Arithmetic, Cofinality and Size

##### Cardinal foundations

- Finite versus infinite cardinality
- Countable sets
- Uncountable sets
- Initial ordinals
- Aleph hierarchy
- Successor cardinals
- Limit cardinals
- Cardinal addition
- Cardinal multiplication
- Cardinal exponentiation
- Power sets and Cantor's theorem
- Beth hierarchy
- Continuum cardinality

##### Cofinality and arithmetic

- Cofinality of ordinals
- Cofinality of cardinals
- Regular cardinals
- Singular cardinals
- Strong limit cardinals
- König's theorem
- Continuum hypothesis
- Generalized continuum hypothesis
- Easton's theorem under its hypotheses
- Singular cardinal hypothesis
- Possible cofinalities (PCF theory)
- Scales in products of regular cardinals
- Covering numbers

##### Comparisons and choice

- Cantor–Schröder–Bernstein theorem
- Well-ordering principle
- Cardinal comparability with choice
- Cardinal arithmetic without full choice
- Dependent choice
- Countable choice
- Ultrafilter lemma
- Choice-sensitive existence of bases and products

**Research question:** Which size comparisons are provable in the chosen axiomatic background, and which depend on choice or independent arithmetic principles?

**Source anchors:** [Reference 1](https://plato.stanford.edu/entries/set-theory/) · [Reference 2](https://mathscinet.ams.org/mathscinet/msc/msc2020.html?t=03E02)

#### Division 5 — Large Cardinals and Relative Consistency

##### Closure and combinatorial properties

- Weakly inaccessible cardinals
- Strongly inaccessible cardinals
- Mahlo cardinals
- Weakly compact cardinals
- Indescribability properties
- Ineffable cardinals
- Ramsey cardinals
- Partition properties
- Tree property at uncountable cardinals

##### Ultrafilters and embeddings

- Measurable cardinals
- κ-complete nonprincipal ultrafilters
- Normal measures
- Ultrapower embeddings of the universe
- Critical points of elementary embeddings
- Strong cardinals
- Woodin cardinals
- Strongly compact cardinals
- Supercompact cardinals
- Extendible cardinals
- Huge cardinals
- Rank-into-rank hypotheses

##### Strength comparisons

- Relative consistency implications
- Equiconsistency
- Inner-model lower bounds
- Forcing upper bounds
- Reflection principles
- Compactness characterizations
- Closure characterizations
- Embedding characterizations
- Limits of large cardinals
- Consistency strength of combinatorial principles
- Dependence on ambient choice assumptions

**Research question:** For a named large-cardinal property, which definition and implication are established in the specified base theory? The list is not a single linear strength ordering.

**Source anchors:** [Reference 1](https://plato.stanford.edu/entries/independence-large-cardinals/)

#### Division 6 — Forcing, Inner Models and Independence

##### Forcing methods

- Partially ordered forcing notions
- Generic filters
- Dense subsets
- Forcing names
- Forcing relation
- Truth lemma
- Boolean-valued models
- Complete Boolean algebras
- Cohen forcing
- Random forcing
- Sacks forcing
- Prikry forcing
- Product forcing
- Iterated forcing
- Finite-support iterations
- Countable-support iterations
- Proper forcing

##### Preservation and changes

- Chain conditions
- Closure conditions
- Distributivity
- Preservation of cardinals
- Preservation of cofinalities
- Preservation of stationary sets
- Collapsing cardinals
- Adding reals
- Forcing axioms
- Martin's axiom
- Proper forcing axiom
- Martin's maximum
- Absoluteness and generic absoluteness

##### Inner models and comparison

- Constructible universe L
- Condensation
- Fine structure
- Core model research
- Extender models
- Mice and iterability
- Comparison of inner models
- Covering lemmas
- Relative consistency of CH and its negation
- Independence of Suslin's hypothesis
- Independence of selected combinatorial principles

**Research question:** Which properties persist from a ground model to an extension, and which statements can differ between models of the same base theory?

**Source anchors:** [Reference 1](https://plato.stanford.edu/entries/set-theory/) · [Reference 2](https://plato.stanford.edu/entries/independence-large-cardinals/)

#### Division 7 — Proof-Theoretic Strength and Ordinal Analysis

##### Proof systems at infinite scale

- Infinitary sequent calculi
- Omega rule
- Well-founded proof trees
- Ordinal height of derivations
- Cut elimination
- Ordinal bounds for cut elimination
- Embedding finitary proofs into infinitary systems
- Collapsing functions
- Ordinal notation systems
- Predicative analysis

##### Arithmetic and set theories

- Primitive recursive arithmetic
- Peano arithmetic
- Fragments IΣn
- Subsystems of second-order arithmetic
- RCA0
- WKL0
- ACA0
- ATR0
- Π11-CA0
- Kripke–Platek set theory
- Admissible proof theory
- Reflection over formal theories

##### Strength and conservation

- Proof-theoretic ordinals
- Gentzen-style consistency proofs
- Transfinite induction schemas
- Conservation theorems
- Interpretability
- Provably total functions
- Fast-growing hierarchies
- Slow-growing hierarchies
- Reverse-mathematical equivalences
- Combinatorial independence results
- Proof-length bounds
- Proof complexity versus ordinal strength

**Research question:** Which well-ordering or induction principle suffices for a reduction, and what does the resulting ordinal measure rather than merely name?

**Source anchors:** [Reference 1](https://plato.stanford.edu/entries/proof-theory/index.html)

#### Division 8 — Descriptive Set Theory and Infinite Games

##### Definable sets

- Polish spaces
- Baire space
- Cantor space
- Borel sets
- Borel hierarchy
- Borel ranks
- Analytic sets
- Coanalytic sets
- Projective hierarchy
- Effective descriptive hierarchies
- Borel codes
- Trees on finite sequences
- Projections of trees

##### Regularity and determinacy

- Baire property
- Lebesgue measurability of definable sets
- Perfect set property
- Uniformization
- Borel determinacy
- Gale–Stewart games
- Open and closed games
- Projective determinacy
- Axiom of determinacy
- Large-cardinal connections to determinacy

##### Classification and reducibility

- Borel reducibility
- Smooth equivalence relations
- Countable Borel equivalence relations
- Orbit equivalence relations
- Turbulence
- Isomorphism of countable structures
- Descriptive complexity of model classes
- Boundedness theorems
- Wadge reducibility
- Wadge hierarchy

**Research question:** At which definability level is a set, game or equivalence relation classified, and which regularity or determinacy theorem follows under the stated axioms?

**Source anchors:** [Reference 1](https://plato.stanford.edu/entries/set-theory/) · [Reference 2](https://plato.stanford.edu/entries/large-cardinals-determinacy/)

#### Division 9 — Infinite Combinatorics, Trees and Partition Relations

##### Combinatorial principles

- Infinite Ramsey theorem
- Partition calculus
- Erdős–Rado theorem
- Infinite pigeonhole principle
- Partition relations on ordinals
- Partition relations on cardinals
- Delta-system lemma
- Almost disjoint families
- Maximal almost disjoint families
- Cardinal characteristics of the continuum

##### Trees and stationary sets

- Trees of uncountable height
- Branches
- Aronszajn trees
- Suslin trees
- Kurepa trees
- Tree property
- Closed unbounded sets
- Stationary sets
- Pressing-down lemma
- Stationary reflection
- Nonstationary ideal
- Square principles
- Diamond principles

##### Infinite graphs and order

- Locally finite graphs
- Infinite graph connectivity
- Rays and ends
- Infinite paths
- Infinite matching theory
- Infinite Menger-type theorems
- Infinite graph coloring
- Compactness for graph coloring
- Countable homogeneous graphs
- Infinite partial orders
- Well-quasi-orders
- Infinite antichains

**Research question:** Can a finite combinatorial result extend to infinite families under compactness, or is an extra set-theoretic principle needed?

**Source anchors:** [Reference 1](https://pimr.pitt.edu/pimr/article/view/55) · [Reference 2](https://plato.stanford.edu/entries/set-theory/)

#### Division 10 — Filters, Ideals and Ultrafilter Constructions

##### Filter and ideal foundations

- Filters on sets
- Proper filters
- Principal filters
- Free filters
- Cofinite filter
- Ultrafilters
- Principal ultrafilters
- Nonprincipal ultrafilters
- Filter bases
- Filter generation
- Filter extension
- Dual ideals
- σ-ideals
- κ-complete ideals
- Filter convergence

##### Ultrafilter properties

- Countably complete ultrafilters
- κ-complete ultrafilters
- Regular ultrafilters
- Good ultrafilters
- Selective ultrafilters
- P-points
- Q-points
- Normal ultrafilters
- Rudin–Keisler order
- Rudin–Frolík order
- Ultrafilter products
- Independent families of functions

##### Topological and algebraic connections

- Boolean prime ideal theorem
- Stone duality
- Stone spaces of Boolean algebras
- Stone–Čech compactification of discrete spaces
- Limits along ultrafilters
- Idempotent ultrafilters in semigroups
- Choice and ultrafilter existence
- Combinatorial applications of ultrafilter methods

**Research question:** How do completeness, regularity and choice hypotheses constrain the existence and behavior of a particular filter?

**Source anchors:** [Reference 1](https://www.mdpi.com/2227-7390/11/1/70) · [Reference 2](https://www.cambridge.org/core/journals/journal-of-symbolic-logic/article/abs/modeltheoretic-properties-of-ultrafilters-built-by-independent-families-of-functions/91DBBDB12A07EEF828A61AFCF7F3D9A4)

#### Division 11 — Ultraproducts, Saturation and Model Comparison

##### Product constructions

- Direct products of structures
- Reduced products
- Ultraproducts
- Ultrapowers
- Coordinatewise interpretations
- Equality modulo an ultrafilter
- Diagonal embeddings
- Łoś's theorem
- Elementary embeddings into ultrapowers
- Elementary equivalence via ultrapowers
- Keisler–Shelah isomorphism theorem
- Pseudofinite structures
- Ultraproducts of finite fields

##### Model-theoretic scale

- Types over parameter sets
- Realization and omission of types
- κ-saturation
- κ-homogeneity
- Saturated models
- Monster model conventions
- Elementary chains
- Tarski–Vaught criterion
- Downward Löwenheim–Skolem theorem
- Upward Löwenheim–Skolem theorem
- Categoricity in cardinalities
- Spectra of models
- Stability spectra

##### Classification via ultrapowers

- Regular ultrapowers
- Good ultrafilters and saturation
- Keisler's order
- Stable theories
- Simple theories
- Order property
- Independence property
- Tree properties
- SOP2 and maximality results
- Comparison of saturation thresholds
- Continuous-logic analogues of Keisler's order
- Abstract elementary classes
- Galois types
- Tameness in abstract elementary classes

**Research question:** Which first-order properties transfer, and how do cardinality, theory and ultrafilter conditions jointly determine saturation?

**Source anchors:** [Reference 1](https://www.mdpi.com/2227-7390/11/1/70) · [Reference 2](https://math.uchicago.edu/~mem/papers.html) · [Reference 3](https://arxiv.org/abs/2206.06969)

#### Division 12 — Nonstandard Analysis and Hyperfinite Methods

##### Nonstandard structures

- Hyperreal fields
- Hypernatural numbers
- Infinitesimal elements
- Limited hyperreals
- Unlimited hyperreals
- Non-Archimedean ordered fields
- Standard-part map
- Infinitely close relation
- Monads and galaxies
- Internal sets
- External sets
- Internal functions
- Superstructure extensions

##### Principles and analysis

- Transfer principle
- Internal definition principle
- Overflow and underflow principles
- Saturation assumptions
- Hyperfinite sets
- Hyperfinite sums
- Nonstandard characterization of limits
- Nonstandard continuity
- Nonstandard uniform continuity
- Nonstandard derivatives
- Nonstandard integration
- Hyperfinite partitions

##### Measure and applications

- Internal finitely additive measures
- Loeb measure construction
- Hyperfinite probability spaces
- Standard-part pushforward measures
- Nonstandard stochastic-process models
- Hyperfinite approximations to Brownian motion
- Nonstandard proofs in combinatorial number theory
- Comparison with classical epsilon–delta formulations

**Research question:** When is transfer applicable to an internal statement, and when is a separate standard-part or measure construction required?

**Source anchors:** [Reference 1](https://plato.stanford.edu/entries/continuity/) · [Reference 2](https://www.mdpi.com/2227-7390/11/1/70)

#### Division 13 — Metric Ultraproducts, Infinite-Dimensional Analysis and Geometric Limits

##### Metric structures and logic

- Metric signatures
- Uniform continuity moduli
- Continuous first-order logic
- Bounded metric structures
- Unbounded metric structures
- Metric ultraproducts
- Metric ultrapowers
- Limit pseudometrics
- Quotients by zero distance
- Completeness of metric limits under suitable hypotheses
- Continuous Łoś theorem
- Metric saturation
- Metric Scott analysis

##### Functional and geometric structures

- Infinite-dimensional normed spaces
- Banach-space ultrapowers
- Hilbert-space ultrapowers
- Local finite representability
- Asymptotic geometric analysis
- Concentration on high-dimensional spheres
- Dvoretzky-type theorems
- Weak convergence in Banach spaces
- Weak-star convergence
- Compactness in dual spaces
- Operator-algebra ultraproducts
- Tracial ultraproducts

##### Geometric convergence

- Pointed metric spaces
- Ultralimits of metric spaces
- Pointed ultralimits
- Asymptotic cones
- Gromov–Hausdorff convergence
- Pointed Gromov–Hausdorff convergence
- Measured geometric convergence
- Quasi-isometry invariants
- Limit groups
- Scaling of metric spaces
- Geometric group theory at large scale

**Research question:** Which metric, basepoint, rescaling and equivalence relation determine the limit, and what structure survives?

**Source anchors:** [Reference 1](https://arxiv.org/abs/0903.4957) · [Reference 2](https://arxiv.org/abs/1407.7102) · [Reference 3](https://arxiv.org/abs/2206.06969) · [Reference 4](https://www.math.uci.edu/~rvershyn/papers/HDP-book/HDP-book.html)

#### Division 14 — Categorical Size, Accessibility and Large Diagrams

##### Size and universes

- Small categories
- Locally small categories
- Large categories
- Grothendieck universes
- Universe-relative constructions
- Size restrictions on functor categories
- Smallness conditions on hom-sets
- Regular cardinal bounds
- Essential smallness
- Large diagram indexing

##### Directed constructions

- Directed posets
- Filtered categories
- κ-filtered categories
- Directed unions
- Filtered colimits
- κ-filtered colimits
- Inverse limits
- Pro-objects
- Ind-objects
- Representable functors
- Presentable objects
- κ-presentable objects
- Finitely presentable objects

##### Accessible and presentable structures

- Accessible categories
- κ-accessible categories
- Locally presentable categories
- Locally finitely presentable categories
- Accessible functors
- Preservation of filtered colimits
- Accessible monads
- Sketches and models
- Reflective localizations
- Generators and small generating subcategories
- Presentable infinity-categories
- Compact objects in infinity-categories
- Large-cardinal principles in categorical accessibility

**Research question:** At which regular cardinal does a generating family suffice, and does the comparison functor preserve the colimit needed for the inference?

**Source anchors:** [Reference 1](https://www.cambridge.org/core/books/locally-presentable-and-accessible-categories/94CB48295B6AF097FC232313A57BDE17) · [Reference 2](https://www.sciencedirect.com/science/article/pii/S0022404902001263)

#### Division 15 — Asymptotic Analysis, Singular Limits and Uniform Estimates

##### Scales and expansions

- Asymptotic equivalence
- Big-O notation
- Little-o notation
- Asymptotic scales
- Poincaré asymptotic series
- Remainder bounds
- Uniform asymptotic expansions
- Nonuniform convergence
- Multi-parameter limits
- Iterated limits
- Noncommuting limits
- Regular variation
- Slowly varying functions
- Tauberian theorems

##### Approximation techniques

- Laplace method
- Watson's lemma
- Stationary phase
- Steepest descent
- Saddle-point methods
- Matched asymptotic expansions
- Boundary layers
- Singular perturbation theory
- Multiple-scale analysis
- WKB asymptotics
- Exponentially small terms
- Optimal truncation
- Stokes phenomena

##### Quantitative assurance

- Error bounds uniform in parameters
- Asymptotic expansions of special functions
- Large-order expansions
- Large-parameter expansions
- Scaling regimes
- Dominant balance
- Exchange of limits and integrals
- Exchange of limits and derivatives
- Dominated convergence as a sufficient condition
- Counterexamples to unjustified limit exchange

**Research question:** Is a claimed approximation pointwise or uniform over its stated parameter domain, and what finite-size error does it actually certify?

**Source anchors:** [Reference 1](https://dlmf.nist.gov/2.1) · [Reference 2](https://dlmf.nist.gov/8.12) · [Reference 3](https://dlmf.nist.gov/10.20)

#### Division 16 — Asymptotic Probability, High-Dimensional Statistics and Rare Events

##### Modes of convergence

- Almost-sure convergence
- Convergence in probability
- Convergence in distribution
- Lp convergence
- Tightness of probability measures
- Weak convergence of measures
- Uniform integrability
- Law of large numbers
- Central limit theorem
- Functional central limit theorems
- Invariance principles

##### Rare events and extremes

- Large deviation principles
- Rate functions
- Exponential tightness
- Cramér-type large deviations
- Sanov-type large deviations
- Moderate deviations
- Extreme value theory
- Maximum domains of attraction
- Tail dependence
- Heavy-tailed asymptotics
- Rare-event simulation

##### High-dimensional limits

- Concentration of measure
- Hoeffding inequalities
- Chernoff bounds
- Sub-Gaussian variables
- Sub-exponential variables
- Matrix concentration
- Random matrix spectral distributions
- Spectral norm concentration
- Dimension-dependent error bounds
- High-dimensional covariance estimation
- Sparse recovery thresholds
- High-dimensional consistency
- Asymptotic normality under growing dimension
- Uniform laws of large numbers

**Research question:** What ensemble, tail assumptions, scaling of dimension and sample size, and mode of convergence are required?

**Source anchors:** [Reference 1](https://www.cambridge.org/core/books/highdimensional-probability/748AE7D1E34D1EB98E4D96E1659330FA)

#### Division 17 — Large Finite Structures, Graph Limits and Thresholds

##### Graph limit regimes

- Dense graph sequences
- Homomorphism densities
- Graphons
- Cut norm
- Cut distance
- Graphon equivalence
- Graph sampling
- Sparse graph limit research
- Local weak convergence
- Benjamini–Schramm convergence
- Rooted graph distributions
- Graphings
- Graphex models
- Limit objects for hypergraphs

##### Random and extremal structures

- Erdős–Rényi random graphs
- Threshold functions
- Sharp thresholds
- Coarse thresholds
- Connectivity thresholds
- Giant component transition
- Random geometric graphs
- Random regular graphs
- Percolation thresholds
- Random constraint satisfaction
- Random k-SAT thresholds
- First and second moment methods
- Probabilistic method
- Regularity lemmas
- Removal lemmas

##### Finite-to-limit inference

- Convergence of substructure frequencies
- Convergence of local neighborhoods
- Empirical spectral measures
- Limits of network observables
- Finite-size corrections
- Scaling windows
- Critical exponents under defined models
- Sampling bias across graph densities
- Counterexamples to incompatible convergence modes

**Research question:** Which observable converges, which graph density regime applies, and what information about finite structures is lost in the limit?

**Source anchors:** [Reference 1](https://www.sciencedirect.com/science/article/pii/S0095895606000517) · [Reference 2](https://doi.org/10.1090/S0894-0347-99-00305-7)

#### Division 18 — Asymptotic Computation, Optimization and Scaling Guarantees

##### Computational scaling

- Asymptotic time complexity
- Asymptotic space complexity
- Worst-case versus average-case growth
- Amortized asymptotic bounds
- Output-sensitive complexity
- Communication lower bounds
- Streaming space bounds
- Parameterized complexity
- Fixed-parameter tractability
- Kernelization bounds
- Fine-grained complexity
- Conditional lower bounds under ETH
- Conditional lower bounds under SETH

##### Approximation and optimization at scale

- Approximation ratios
- Polynomial-time approximation schemes
- Fully polynomial-time approximation schemes
- Asymptotic approximation ratios
- Integrality gaps
- Dimension-dependent optimization bounds
- Convergence rates of iterative algorithms
- Oracle complexity
- Sample complexity
- Regret bounds
- Mean-field limits of optimization systems
- Infinite-dimensional optimization
- Discretization convergence

##### Limit of guarantees

- Uniform versus instance-specific bounds
- Finite-size crossovers
- Constants hidden by asymptotic notation
- Lower-bound computation models
- Bit complexity versus real-arithmetic models
- Numerical precision growth
- Memory and communication trade-offs
- Scalability with multiple resource dimensions
- Benchmarking against exact finite solutions
- Distinguishing complexity from observed runtime

**Research question:** What input parameter grows, what computation model and assumptions hold, and does the bound predict relevant finite workloads?

**Source anchors:** [Reference 1](https://mathscinet.ams.org/mathscinet/msc/msc2020.html?t=03-XX) · [Reference 2](https://www.sciencedirect.com/science/article/pii/S1574013726000286)

## 3. Worked demonstrations

**Infinitary compactness failure.** Use a language with a constant c and unary predicates P₀, P₁, … . Take the sentence ⋁ₙ Pₙ(c) together with ¬Pₙ(c) for every natural number n. A finite subset is satisfiable because some Pₖ(c) is still available. The entire set is unsatisfiable. Restricted compactness theorems require their own hypotheses.

**Transfer with changing structure size.** Let Mₙ be a pure equality structure with n elements for n ≥ 1. In ordinary set theory with choice, choose a nonprincipal ultrafilter U on the positive integers. For every fixed k the sentence “there are at least k elements” holds in all Mₙ with n ≥ k, a cofinite set in U. By Łoś’s theorem, each such sentence holds in the ultraproduct, which therefore has infinitely many elements. Finiteness across the factors gives way to infinitely many first-order lower bounds in the product. [Keisler, The Ultraproduct Construction](https://ms.mcmaster.ca/~hanj18/jessewebpage_files/keisler-ultraproducts.pdf)

## 4. Research status and limits

Infinitary logic, large-cardinal theory and ultraproduct methods are established areas. The grouping and primary-entry decisions are project conventions. Research directions include comparing saturation across model classes, studying compactness at different cardinal bounds and identifying what observations survive a particular limit. For each result, record the language, background axioms, index and size bounds, and the exact preservation or reflection claim. A result for one fragment or kind of limit needs a separate argument before it can be used with another.

## 5. Research methods and representative results

| Research method | Applicable question | Required record |
| --- | --- | --- |
| Structural induction | Formula formation and satisfaction | Grammar, ordinal or tree rank, base and inductive steps |
| Transfinite recursion | Construction indexed by a well-order | Index, successor rule, limit rule, existence and uniqueness hypotheses |
| Model construction | Consistency and expressiveness | Signature, theory, construction, satisfaction relation |
| Forcing and inner-model comparison | Independence and consistency | Ground theory, forcing or inner model, genericity, preservation, direction of implication |
| Ordinal analysis | Strength of proof systems | Formal calculus, notation system, reduction and conservation statement |
| Descriptive reduction | Complexity of classification | Domain, equivalence relation, measurability and reduction |
| Ultraproduct proof | Transfer across structures | Index set, factors, ultrafilter, signature, first-order formula |
| Limit analysis | Large-scale structural behavior | Topology or metric, normalization, convergence mode, limiting object |
| Asymptotic proof | Scaling or approximation | Regime, constants, uniformity, remainder and exceptions |
| Finite computational experiment | Illustrate a finite approximation | Exact code, parameters, finite domain, baseline; never a proof of an infinite claim |

### Representative research and theorem studies

1. **Scott analysis.** The infinitary-logic reference explains how an appropriate countable structure in a countable signature can be characterized up to isomorphism among countable models by an L(ω₁,ω) sentence. Research the role of countability and the distinction between a Scott sentence and categorical characterization at arbitrary cardinalities. [Reference](https://plato.stanford.edu/entries/logic-infinitary/).
2. **Independence of CH.** Gödel's constructible-universe method and Cohen's forcing method give relative consistency results in opposite directions. Do not claim an unconditional proof of consistency of ZFC or a determination of CH. [Reference](https://plato.stanford.edu/entries/set-theory/).
3. **Ordinal analysis.** Gentzen's consistency analysis of arithmetic uses transfinite induction in a specified metatheory. Study the ordinal ε₀, notation system and relative nature of the proof. [Reference](https://plato.stanford.edu/entries/proof-theory/index.html).
4. **Ultrapower comparison.** Malliaris and Shelah use regular ultrafilters and saturation to investigate classification of first-order theories. Keisler's subsequent continuous-model-theoretic work defines an analogous comparison for metric structures. These orders are defined through model-theoretic conditions, not empirical rankings. [Research](https://math.uchicago.edu/~mem/papers.html) · [Keisler](https://arxiv.org/abs/2206.06969).
5. **Metric Scott analysis.** Ben Yaacov, Doucha, Nies and Tsankov extend aspects of Scott analysis to metric structures. Compare signature, continuity and distance conditions with ordinary infinitary logic. [Research](https://arxiv.org/abs/1407.7102).
6. **Accessible categories.** Adámek and Rosický study categories generated by sets of suitably presentable objects under directed colimits. Verify the regular-cardinal bound and the relevant preservation hypotheses instead of assuming every large category is accessible. [Reference](https://www.cambridge.org/core/books/locally-presentable-and-accessible-categories/94CB48295B6AF097FC232313A57BDE17).
7. **Dense graph limits.** Lovász and Szegedy construct measurable limit objects for dense graph sequences whose fixed finite subgraph densities converge in the stated sense. Sparse graphs require different limiting questions. [Research](https://www.sciencedirect.com/science/article/pii/S0095895606000517).
8. **Thresholds.** Friedgut's study of sharp thresholds for graph properties and satisfiability connects a narrow transition window to structural properties of the random model. It does not establish a universal threshold for arbitrary ensembles. [Research](https://doi.org/10.1090/S0894-0347-99-00305-7).
9. **Uniform asymptotics.** NIST DLMF provides large-parameter and large-order expansions with explicit domains. Examine where the approximation remains uniform and where a different approximation is necessary. [Reference](https://dlmf.nist.gov/8.12) · [Reference](https://dlmf.nist.gov/10.20).
10. **High-dimensional probability.** Vershynin develops concentration tools and applications to random vectors, matrices and statistical problems. Select hypotheses such as independence or tail bounds explicitly; increasing dimension does not automatically produce concentration. [Reference](https://www.math.uci.edu/~rvershyn/papers/HDP-book/HDP-book.html).

## 6. Additional worked demonstrations

**Ordinal versus cardinal arithmetic.** The ordinal 1 + ω equals ω, whereas ω + 1 is strictly greater than ω. Both resulting ordinals have countable cardinality. A change of order type need not change cardinality.

**Nonuniform convergence.** Let fₙ(x) = xⁿ for x in [0,1]. For every x < 1 the limit is 0, and at x = 1 the limit is 1. The convergence is not uniform: for every n, the supremum of the error over x < 1 is 1. For any fixed a < 1, the error on [0,a] is at most aⁿ, so convergence there is uniform.

**Cardinality-sensitive transfer.** In an ultrapower of the natural numbers by a nonprincipal ultrafilter on the positive integers, the class of the sequence n ↦ n exceeds every standard natural number k because the indices with n > k form a cofinite set. This does not show that an infinite element belongs to the standard natural numbers.

**Dense graph limit.** For complete graphs Kₙ, the normalized homomorphism density of a single edge is n(n−1)/n² = 1−1/n. For a fixed finite simple graph F, a uniformly random map into Kₙ is a homomorphism unless some adjacent vertices collide; the failure probability is at most |E(F)|/n. Hence t(F,Kₙ) tends to 1, consistent with the constant-one graphon. No statement about sparse scaling follows.

**Asymptotic versus finite crossover.** Compare exact operation counts A(n)=100n and B(n)=n². A has lower asymptotic growth, but B uses fewer operations for 1≤n<100. They tie at n=100. Constants, input range and cost model matter for performance predictions.

## 7. Verification and corrections

| Classification area | Boundary and review finding |
| --- | --- |
| Infinitary logic | L(κ,λ) bounds conjunction/disjunction length and quantifier blocks under the stated convention. Enlarging a language may change compactness and definability; no general transfer of first-order metatheorems is assumed. |
| Admissibility and computation | Admissible fragments, hyperarithmetical methods and ordinal machine models are distinct. A transfinite machine model does not provide an implementable physical infinite-time computer. |
| Ordinals and cardinals | Ordinals encode well-order types; cardinals encode size. Cofinality, formula rank, proof height and runtime are different measures. |
| Large cardinals and independence | Definitions and relative strengths depend on the axiomatic background. No unconditional consistency of stronger theories is claimed; the listed properties are not arranged as a single strict linear hierarchy. |
| Forcing | Generic extensions and inner models serve different purposes. Preserve the exact direction of relative-consistency and absoluteness claims. |
| Proof theory | Proof-theoretic ordinals are attached to specified reductions and theories; they are not interchangeable with cardinal magnitudes. |
| Descriptive set theory | Definability, Borel reducibility and determinacy require explicit domains and hypotheses; results for Borel sets need not extend to projective sets in ZFC. |
| Filters and ultraproducts | A filter need not be an ultrafilter. Existence and completeness can require choice or stronger hypotheses. Classical Łoś transfer concerns first-order formulas. |
| Nonstandard analysis | Hyperfinite sets may be internally finite without being externally finite. Standard-part maps have a restricted domain; transfer does not apply indiscriminately to external predicates. |
| Metric structures | Identify the quotient by zero limiting distance, boundedness or permitted unbounded formalism, and continuity moduli. Logical transfer is not physical approximation. |
| Category theory | Size is relative to a chosen foundational convention. A functor preserves particular limits or colimits only under appropriate hypotheses. |
| Asymptotic analysis and probability | A limit is not a uniform finite-size bound. Distinguish convergence mode, normalization, parameter range and distribution assumptions. |
| Graphs and algorithms | Dense graph limits, sparse local convergence and computational complexity analyze different quantities. Conditional hardness is not an unconditional lower bound. |

The classification is an editorial synthesis, informed by [MSC2020 mathematical logic and foundations](https://mathscinet.ams.org/mathscinet/msc/msc2020.html?t=03-XX), the specialist references above, and the existing current Tablet. MSC codes describe research literature and do not formally recognize “Ultra Formal Sciences” as a standalone discipline. Division-level source checks and selected theorem checks do not constitute an independent proof or citation audit of every enumerated topic.

## 8. Cross-Tablet boundaries and research continuation

| Companion | Primary entry condition |
| --- | --- |
| [Formal Sciences](../Formal%20Sciences/01%20-%20Formal%20Sciences.md) | Ordinary disciplinary foundations, finitary structures and baseline methods |
| [Meta Formal Sciences](../Meta%20Formal%20Sciences/02%20-%20Meta%20Formal%20Sciences.md) | General foundations, metatheory, validity and epistemic conditions |
| [Super Formal Sciences](../Super%20Formal%20Sciences/03%20-%20Super%20Formal%20Sciences.md) | Integration, composition and relationships between formal frameworks |
| [Hyper Formal Sciences](../Hyper%20Formal%20Sciences/04%20-%20Hyper%20Formal%20Sciences.md) | Higher-order structure, recursion, self-reference and multidimensional relationships |
| [Quantum Formal Sciences](../Quantum%20Formal%20Sciences/06%20-%20Quantum%20Formal%20Sciences.md) | Quantum-specific mathematical structures and computational models |
| [Magic Formal Sciences](../Magic%20Formal%20Sciences/07%20-%20Magic%20Formal%20Sciences.md) | Explicit fictional rule systems |
| [Transformative Formal Sciences](../Transformative%20Formal%20Sciences/08%20-%20Transformative%20Formal%20Sciences.md) | Transformations, rewriting and preservation during formal change |

Research each entry against appropriate specialist literature, recording definitions, precise hypotheses, known theorems, counterexamples, open questions and relationships. Cross-list where the organizing question changes, not merely because a subject has a similar name. Do not infer completeness from the number of entries. No speculative mathematical premise is established as true merely by appearing here.
