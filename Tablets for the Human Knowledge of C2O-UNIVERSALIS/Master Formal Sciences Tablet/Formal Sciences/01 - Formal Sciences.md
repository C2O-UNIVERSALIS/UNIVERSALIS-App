# Tablet 01 — Formal Sciences

**Collection** · Tablets for the Human Knowledge of C2O-UNIVERSALIS  
**Public-source review** · 30 November 2026  
**Companion** · [02 - Meta Formal Sciences.md](../Meta%20Formal%20Sciences/02%20-%20Meta%20Formal%20Sciences.md)

Formal sciences study abstract structures and representations through proof, inference, computation and other mathematical methods. This Tablet includes formal work within applied and interdisciplinary fields. Its outline groups disciplines, methods and concepts for navigation, with intentional cross-listing.

## Provenance and review scope

The immediate Formal Sciences reply was available through “Public-Key Cryptography” in section 18. The visible headings and complete topic labels are preserved in order. The researched continuation below is new. Any later headings and the remainder of the original section 18 are unverified because the chat reader truncated the response. The review checks each visible section against relevant classifications, professional scope statements, standards or research. Individual entries receive selected corrections, and the taxonomy is an editorial synthesis.

## 1. Logic and Formal Reasoning

- Classical Logic
  
  - Propositional Logic
  - Predicate Logic
  - First-Order Logic
  - Second-Order Logic
  - Higher-Order Logic
- Mathematical Logic
- Symbolic Logic
- Philosophical Logic
- Formal Logic
- Informal Logic — interdisciplinary
- Modal Logic
- Temporal Logic
- Epistemic Logic
- Deontic Logic
- Dynamic Logic
- Intuitionistic Logic
- Constructive Logic
- Fuzzy Logic
- Many-Valued Logic
- Paraconsistent Logic
- Relevance Logic
- Linear Logic
- Nonmonotonic Logic
- Defeasible Logic
- Description Logic
- Computational Logic
- Algebraic Logic
- Probabilistic Logic
- Inductive Reasoning
- Deductive Reasoning
- Abductive Reasoning
- Analogical Reasoning
- Automated Reasoning
- Argumentation Theory
- Proof Theory
- Model Theory
- Type Theory
- Recursion Theory
- Axiomatic Systems
- Logical Consistency
- Soundness and Completeness
- Decidability and Undecidability
- Logical Paradoxes
- Formal Semantics
- Foundations of Mathematics

### 1.A — Expanded research classification

The following subdivisions extend this division's existing subject list. They identify disciplines, theories, methods and individual research topics; they are not all independent disciplines.

#### Syntax, semantics and inference

- Terms and well-formed formulas
- Free and bound variables
- Variable capture and substitution
- Alpha equivalence
- Signatures and interpretations
- Truth assignments
- Satisfiability
- Semantic entailment
- Syntactic derivability
- Logical equivalence
- Validity and countermodels
- Normal forms
- Prenex normal form
- Skolemization
- Unification

#### Proof calculi

- Natural deduction
- Hilbert-style calculi
- Sequent calculus
- Semantic tableaux
- Resolution calculus
- Cut elimination
- Normalization of deductions
- Proof search
- Proof certificates
- Proof assistants
- Structural proof theory
- Admissible inference rules
- Conservativity
- Craig interpolation
- Deduction theorem

#### Nonclassical logic

- Kripke semantics
- Possible-world semantics
- Neighborhood semantics
- Bisimulation invariance
- Conditional logic
- Counterfactual logic
- Doxastic logic
- Dynamic epistemic logic
- Computational tree logic
- Linear temporal logic
- Propositional dynamic logic
- Separation logic
- Substructural logics
- Many-sorted logic
- Free logic
- Belief revision
- Default logic
- Circumscription
- Answer set semantics

#### Formal reasoning methods

- Syllogistic reasoning
- Equational reasoning
- Term rewriting for deduction
- Constraint entailment
- Satisfiability modulo theories
- Constructive witnesses
- Proof by contradiction
- Proof by induction
- Structural induction
- Fixed-point reasoning
- Nonmonotonic consequence relations
- Argumentation frameworks

**Reference anchors:** [1](https://plato.stanford.edu/entries/logic-nonmonotonic/) · [2](https://plato.stanford.edu/entries/logic-epistemic/) · [3](https://mathscinet.ams.org/msc/msc.html). These sources establish disciplinary scope and selected terminology, not individual verification of every entry.

### 1.B — Using a formal logic

A formal reasoning problem specifies a language, premises, a conclusion and a relation of consequence. The following four families explain how to use the subject inventory in §1.A.

| Family | Question and method | Assumption or limit |
| --- | --- | --- |
| Syntax and semantics | A valuation assigns truth values to propositional letters. Premises entail a conclusion when every valuation satisfying the premises also satisfies the conclusion. Enumerating valuations decides entailment for a finite propositional argument. | First-order quantifiers range over elements of an interpreted domain. Enumerating Boolean assignments to the written atoms alone cannot decide arbitrary first-order validity. [Open Logic Project, *forall x: Calgary*](https://forallx.openlogicproject.org/) |
| Proof calculi | Natural deduction records how a conclusion follows from premises by explicit inference rules. In implication introduction, a derivation of B under a temporary assumption A licenses A → B when that assumption is discharged. | Keep track of which assumptions remain open. A derivation under an undischarged premise establishes a conditional consequence. [*forall x: Calgary*, natural deduction](https://forallx.openlogicproject.org/) |
| Nonclassical logics | An intuitionistic proof of a disjunction must justify its use according to the rules of the calculus. In intuitionistic propositional logic the schema A ∨ ¬A has no general derivation. | A two-world Kripke model illustrates the boundary. At the initial world p is unforced. At an accessible extension p becomes forced. The initial world therefore forces neither p nor ¬p, so it does not force their disjunction. Classical two-valued valuations validate that disjunction in every case. [Intuitionistic logic](https://plato.stanford.edu/entries/logic-intuitionistic/) |
| Formal reasoning methods | A countermodel refutes a proposed entailment. In a defeasible setting one can also specify which conclusions survive the arrival of exceptional information. | Classical consequence is monotonic: adding premises preserves previous consequences because it restricts the class of models. A default such as “birds normally fly” can lose its conclusion about a particular bird when a relevant exception is learned. The default and its exception policy must be specified. [Non-monotonic logic](https://plato.stanford.edu/entries/logic-nonmonotonic/) |

**Worked first-order case.** Suppose every inspected sample passed and some inspected sample was archived. Does some archived sample pass? Write the premises as ∀x(Ix → Px) and ∃x(Ix ∧ Ax). Introduce a fresh witness c for the existential premise within a subproof. From Ic and the universal premise derive Pc. Combine Ac with Pc and infer ∃x(Ax ∧ Px). The conclusion contains no occurrence of c, so the witness assumption can be discharged. If the existential premise is removed, take a one-element domain in which I, A and P are all empty. The universal premise is then true and the conclusion false. This example isolates exactly which premise provides existence. [Quantification and natural deduction](https://forallx.openlogicproject.org/)

**Classification and companion entries.** MSC2020 places mathematical logic and foundations under 03, with general logic in 03B, model theory in 03C, computability in 03D and proof theory in 03F. These are comparison points for the corresponding families above. Many-sorted syntax can also be used with classical semantics. Its position in the nonclassical list does not determine the rules of inference. “Recursion theory” is a traditional name for computability theory. Use §5 for algorithms and computational resources, §17 for representation languages, and [Tablet 02](../Meta%20Formal%20Sciences/02%20-%20Meta%20Formal%20Sciences.md) for proofs about a calculus, including soundness and completeness. Informal and analogical reasoning enter this division where a specified formal account makes the inference assessable. [Mathematics Subject Classification](https://msc2020.org/)

## 2. Mathematics

### 2.1 Fundamental Mathematics

- Numeracy
- Arithmetic
- Number Systems
- Elementary Mathematics
- Elementary Algebra
- Euclidean Geometry
- Coordinate Geometry
- Trigonometry
- Precalculus
- Mathematical Notation
- Mathematical Reasoning
- Mathematical Proofs

### 2.2 Number Theory

- Elementary Number Theory
- Analytic Number Theory
- Algebraic Number Theory
- Computational Number Theory
- Additive Number Theory
- Multiplicative Number Theory
- Probabilistic Number Theory
- Transcendental Number Theory
- Diophantine Equations
- Prime Number Theory
- Modular Arithmetic
- Arithmetic Geometry
- p-Adic Analysis

### 2.3 Algebra

- Abstract Algebra
- Linear Algebra
- Multilinear Algebra
- Universal Algebra
- Boolean Algebra
- Computer Algebra
- Homological Algebra
- Commutative Algebra
- Noncommutative Algebra
- Differential Algebra
- Associative Algebra
- Nonassociative Algebra
- Group Theory
- Ring Theory
- Field Theory
- Galois Theory
- Module Theory
- Representation Theory
- Lie Algebras
- Lattice Theory
- Algebraic Structures

### 2.4 Geometry

- Euclidean Geometry
- Non-Euclidean Geometry
- Analytic Geometry
- Differential Geometry
- Algebraic Geometry
- Projective Geometry
- Affine Geometry
- Riemannian Geometry
- Symplectic Geometry
- Convex Geometry
- Discrete Geometry
- Computational Geometry
- Fractal Geometry
- Incidence Geometry
- Finite Geometry
- Tropical Geometry
- Metric Geometry
- Integral Geometry
- Complex Geometry
- Geometric Measure Theory

### 2.5 Calculus and Mathematical Analysis

- Differential Calculus
- Integral Calculus
- Multivariable Calculus
- Vector Calculus
- Tensor Calculus
- Fractional Calculus
- Stochastic Calculus
- Calculus of Variations
- Real Analysis
- Complex Analysis
- Functional Analysis
- Harmonic Analysis
- Fourier Analysis
- Nonlinear Analysis
- Convex Analysis
- Asymptotic Analysis
- Numerical Analysis
- Measure Theory
- Integration Theory
- Operator Theory
- Spectral Theory
- Approximation Theory
- Potential Theory
- Distribution Theory
- Special Functions
- Sequences and Series
- Integral Transforms

### 2.6 Differential and Integral Equations

- Ordinary Differential Equations
- Partial Differential Equations
- Stochastic Differential Equations
- Delay Differential Equations
- Functional Differential Equations
- Fractional Differential Equations
- Difference Equations
- Integral Equations
- Integro-Differential Equations
- Boundary-Value Problems
- Initial-Value Problems
- Differential-Algebraic Equations

### 2.7 Topology

- General Topology
- Point-Set Topology
- Algebraic Topology
- Differential Topology
- Geometric Topology
- Low-Dimensional Topology
- Computational Topology
- Homotopy Theory
- Homology Theory
- Cohomology Theory
- Knot Theory
- Manifold Theory
- Fiber Bundles
- Topological Data Analysis

### 2.8 Discrete Mathematics

- Combinatorics
- Enumerative Combinatorics
- Algebraic Combinatorics
- Extremal Combinatorics
- Probabilistic Combinatorics
- Graph Theory
- Hypergraph Theory
- Network Mathematics
- Matroid Theory
- Order Theory
- Partition Theory
- Ramsey Theory
- Combinatorial Design
- Finite Structures
- Recurrence Relations
- Discrete Optimization

### 2.9 Mathematical Foundations

- Set Theory
  
  - Axiomatic Set Theory
  - Naive Set Theory
  - Descriptive Set Theory
  - Cardinal Numbers
  - Ordinal Numbers
  - Infinite Sets
- Category Theory
  
  - Higher Category Theory
  - Enriched Category Theory
  - Topos Theory
  - Functors and Natural Transformations
- Constructive Mathematics
- Classical Mathematics
- Reverse Mathematics
- Formalism
- Mathematical Platonism
- Foundations of Arithmetic
- Independence and Incompleteness
- Axiomatic Foundations
- Homotopy Type Theory

### 2.10 Applied Mathematics

- Mathematical Physics
- Mathematical Biology
- Mathematical Chemistry
- Mathematical Economics
- Mathematical Finance
- Mathematical Epidemiology
- Mathematical Sociology
- Mathematical Psychology
- Mathematical Ecology
- Engineering Mathematics
- Industrial Mathematics
- Computational Mathematics
- Mathematical Modeling
- Mathematical Optimization
- Mathematical Cryptography
- Mathematical Neuroscience
- Mathematical Fluid Dynamics
- Inverse Problems
- Perturbation Methods
- Dimensional Analysis
- Scaling Theory

### 2.A — Expanded research classification

The following subdivisions extend this division's existing subject list. They identify disciplines, theories, methods and individual research topics; they are not all independent disciplines.

#### Number theory and arithmetic geometry

- Algebraic integers
- Dedekind domains
- Class field theory
- Local fields
- Valuations
- Quadratic forms
- Modular forms
- Automorphic forms
- Elliptic curves
- Abelian varieties
- Arithmetic of schemes
- Sieve methods
- Analytic L-functions
- Riemann zeta function
- Multiplicative functions
- Diophantine approximation
- Arithmetic dynamics
- Iwasawa theory
- Transcendence theory

#### Algebraic structures and invariants

- Semigroup theory
- Monoid theory
- Finite group theory
- Infinite group theory
- Geometric group theory
- Combinatorial group theory
- Topological groups
- Algebraic groups
- Lie groups
- Hopf algebras
- Jordan algebras
- Clifford algebras
- Nonassociative structures
- Graded algebras
- Filtered algebras
- Tensor products
- Exact sequences
- Derived functors
- Ext and Tor
- Homological dimensions
- Algebraic K-theory
- Differential graded algebras
- Operads
- Monoidal categories

#### Geometry and topology

- Schemes
- Sheaf theory
- Divisors and line bundles
- Intersection theory
- Birational geometry
- Moduli spaces
- Complex manifolds
- Kähler geometry
- Poisson geometry
- Contact geometry
- Finsler geometry
- Geometric flows
- Minimal surfaces
- Convex bodies
- Polytopes
- Distance geometry
- Geometric group actions
- Simplicial complexes
- Cell complexes
- Covering spaces
- Fundamental groups
- Characteristic classes
- Cobordism
- Surgery theory
- Topological invariants
- Persistent homology

#### Analysis and function spaces

- Several complex variables
- Holomorphic functions
- Meromorphic functions
- Riemann surfaces
- Banach spaces
- Hilbert spaces
- Sobolev spaces
- Besov spaces
- Locally convex spaces
- Distributions and generalized functions
- Weak and weak-star topologies
- Banach algebras
- C-star algebras
- Von Neumann algebras
- Fixed-point theorems
- Ergodic analysis
- Interpolation spaces
- Wavelet analysis
- Singular integral operators
- Pseudodifferential operators
- Orthogonal polynomials
- Approximation by splines
- Moment problems
- Integral inequalities

#### Equations and dynamical mathematics

- Elliptic equations
- Parabolic equations
- Hyperbolic equations
- Conservation laws
- Weak solutions
- Viscosity solutions
- Variational formulations
- Existence and uniqueness of solutions
- Regularity theory
- Stability of solutions
- Nonlinear waves
- Solitary waves
- Reaction–diffusion equations
- Hamiltonian dynamical systems
- Bifurcation analysis
- Delay systems
- Difference operators
- Discrete dynamical systems
- Geometric evolution equations

#### Combinatorics and discrete structures

- Generating functions
- Polya enumeration
- Design theory
- Block designs
- Latin squares
- Finite geometries
- Combinatorial species
- Posets and lattices
- Partially ordered sets
- Enumerative graph theory
- Extremal graph theory
- Graph coloring
- Graph minors
- Matching theory
- Matroid optimization
- Spectral graph theory
- Algebraic graph theory
- Combinatorial topology
- Additive combinatorics
- Probabilistic method
- Combinatorics on words

#### Numerical and computational mathematics

- Numerical linear algebra
- Matrix factorizations
- Eigenvalue algorithms
- Krylov subspace methods
- Numerical quadrature
- Finite difference methods
- Finite element methods
- Finite volume methods
- Spectral methods
- Multigrid methods
- Numerical solution of integral equations
- Numerical continuation
- Interval arithmetic
- Validated numerics
- Condition numbers
- Backward error analysis
- Adaptive mesh refinement
- Numerical stability and convergence
- Sparse matrix computations
- Symbolic-numeric computation

#### Foundations and adjacent applied fields

- Axiom of choice
- Cardinal arithmetic
- Ordinal arithmetic
- Constructible sets
- Large cardinal research
- Model-theoretic algebra
- Categorical limits and colimits
- Adjoint functors
- Yoneda lemma
- Mathematical elasticity
- Mathematical acoustics
- Kinetic theory
- Mathematical statistical mechanics
- Mathematical relativity
- Mathematical geophysics
- Mathematical imaging
- Mathematical materials science
- Mathematical theory of transport
- Optimal transport
- Mathematical education research (interdisciplinary)

**Reference anchors:** [1](https://msc2020.org/) · [2](https://mathscinet.ams.org/msc/msc.html) · [3](https://www.siam.org/get-involved/connect-with-a-community/activity-groups/). These sources establish disciplinary scope and selected terminology, not individual verification of every entry.

## 3. Probability Sciences

- Probability Theory
- Classical Probability
- Conditional Probability
- Bayesian Probability
- Axiomatic Probability
- Geometric Probability
- Measure-Theoretic Probability
- Random Variables
- Probability Distributions
- Joint and Conditional Distributions
- Expected Values
- Moments and Variance
- Dependence and Independence
- Stochastic Processes
- Random Walks
- Markov Chains
- Markov Processes
- Martingale Theory
- Brownian Motion
- Point Processes
- Renewal Theory
- Ergodic Theory
- Limit Theorems
- Large Deviations Theory
- Random Matrix Theory
- Random Graph Theory
- Percolation Theory
- Extreme Value Theory
- Applied Probability
- Probabilistic Modeling
- Probabilistic Forecasting
- Risk and Uncertainty Modeling

### 3.A — Expanded research classification

The following subdivisions extend this division's existing subject list. They identify disciplines, theories, methods and individual research topics; they are not all independent disciplines.

#### Foundations and random objects

- Probability spaces
- Sigma algebras
- Probability measures
- Conditional expectation
- Regular conditional distributions
- Characteristic functions
- Moment-generating functions
- Probability generating functions
- Coupling methods
- Exchangeability
- De Finetti representation
- Filtrations
- Stopping times
- Optional stopping
- Measure-valued random variables

#### Processes and stochastic analysis

- Discrete-time stochastic processes
- Continuous-time stochastic processes
- Poisson processes
- Lévy processes
- Gaussian processes
- Branching processes
- Birth–death processes
- Markov renewal processes
- Hidden Markov processes
- Itô integration
- Itô formula
- Stochastic differential inclusions
- Diffusion processes
- Stochastic control processes
- Stochastic partial differential equations
- Rough path theory
- First-passage processes

#### Limits and inequalities

- Almost-sure convergence
- Convergence in probability
- Convergence in distribution
- Mean-square convergence
- Tightness of distributions
- Uniform integrability
- Weak law of large numbers
- Strong law of large numbers
- Central limit theorem
- Functional central limit theorem
- Concentration inequalities
- Chernoff bounds
- Hoeffding inequalities
- Large deviation principles
- Extreme-value distributions

#### Random structures and applications

- Random fields
- Spatial point processes
- Random measures
- Random geometric graphs
- Percolation models
- Random permutations
- Random partitions
- Renewal reward processes
- Queueing processes
- Risk processes
- Reliability probability models
- Stochastic geometry
- Rare-event probability estimation

**Reference anchors:** [1](https://mathscinet.ams.org/msc/msc.html) · [2](https://www.informs.org/Communities/INFORMS-Societies). These sources establish disciplinary scope and selected terminology, not individual verification of every entry.

## 4. Statistical Sciences

- Mathematical Statistics
- Descriptive Statistics
- Inferential Statistics
- Bayesian Statistics
- Frequentist Statistics
- Parametric Statistics
- Nonparametric Statistics
- Semiparametric Statistics
- Robust Statistics
- Computational Statistics
- Multivariate Statistics
- Spatial Statistics
- Geostatistics
- Time-Series Analysis
- Regression Analysis
- Survival Analysis
- Longitudinal Analysis
- Statistical Learning
- Statistical Modeling
- Statistical Inference
- Hypothesis Testing
- Parameter Estimation
- Confidence and Credible Intervals
- Experimental Design
- Sampling Theory
- Survey Methodology
- Statistical Quality Control
- Statistical Process Control
- Causal Inference
- Missing Data Analysis
- Meta-Analysis
- Resampling Methods
- Bootstrap Methods
- High-Dimensional Statistics
- Functional Data Analysis
- Statistical Decision Theory
- Statistical Computing
- Statistical Visualization
- Uncertainty Quantification
- Biostatistics
- Econometrics
- Psychometrics
- Environmetrics
- Actuarial Statistics
- Official Statistics

### 4.A — Expanded research classification

The following subdivisions extend this division's existing subject list. They identify disciplines, theories, methods and individual research topics; they are not all independent disciplines.

#### Estimation and inference

- Likelihood theory
- Maximum likelihood estimation
- Method of moments
- Generalized method of moments
- Sufficiency
- Completeness of statistics
- Fisher information
- Cramér–Rao lower bounds
- Bias–variance decomposition
- Estimating equations
- M-estimation
- U-statistics
- Rank-based inference
- Permutation tests
- Exact inference
- Asymptotic inference
- Simultaneous inference
- Multiple testing
- False discovery rate

#### Statistical models

- Generalized linear models
- Generalized additive models
- Mixed-effects models
- Hierarchical Bayesian models
- Latent variable models
- Finite mixture models
- State-space statistical models
- Gaussian process regression
- Quantile regression
- Nonlinear regression
- Robust regression
- Count data models
- Zero-inflated models
- Panel data models
- Functional regression
- Spatial point-process inference
- Joint longitudinal-survival models
- Competing-risks models

#### Design and identification

- Randomized experimental design
- Factorial designs
- Fractional factorial designs
- Response surface methodology
- Block designs in experiments
- Adaptive designs
- Cluster randomized designs
- Stratified sampling
- Cluster sampling
- Survey weighting
- Finite-population inference
- Sample size and power
- Identifiability
- Potential outcomes framework
- Instrumental variables
- Regression discontinuity
- Difference-in-differences
- Sensitivity to unmeasured confounding

#### Computational and modern statistics

- Markov chain Monte Carlo inference
- Sequential Monte Carlo
- Variational Bayesian inference
- Approximate Bayesian computation
- Expectation–maximization
- Penalized likelihood
- Sparse estimation
- Regularization paths
- Cross-validation
- Predictive calibration
- Conformal prediction
- Statistical model checking
- Topological statistics
- Statistical analysis of shapes
- Reproducible statistical computation
- Privacy-preserving statistical inference

**Reference anchors:** [1](https://mathscinet.ams.org/msc/msc.html) · [2](https://www.amstat.org/your-career/student-paper-competitions) · [3](https://www.siam.org/get-involved/connect-with-a-community/activity-groups/uncertainty-quantification/). These sources establish disciplinary scope and selected terminology, not individual verification of every entry.

## 5. Theoretical Computer Science

- Computation Theory
- Computability Theory
- Computational Complexity Theory
- Algorithm Theory
- Algorithm Design
- Algorithm Analysis
- Automata Theory
- Finite Automata
- Pushdown Automata
- Turing Machines
- Formal Language Theory
- Formal Grammar Theory
- Lambda Calculus
- Process Calculi
- Programming Language Theory
- Denotational Semantics
- Operational Semantics
- Axiomatic Semantics
- Data Structure Theory
- Randomized Algorithms
- Approximation Algorithms
- Parallel Computation Theory
- Distributed Computation Theory
- Concurrent Computation Theory
- Online Algorithms
- Streaming Algorithms
- Computational Learning Theory
- Computational Geometry
- Computational Algebra
- Computational Logic
- Quantum Computation Theory
- Reversible Computation
- Analog Computation Theory
- Unconventional Computation
- Natural Computing
- Formal Methods
- Formal Verification
- Model Checking
- Automated Theorem Proving
- Program Synthesis
- Correctness and Termination
- Computational Limits

### 5.A — Expanded research classification

The following subdivisions extend this division's existing subject list. They identify disciplines, theories, methods and individual research topics; they are not all independent disciplines.

#### Computability and formal languages

- Recursive and recursively enumerable languages
- Decidable languages
- Recognizable languages
- Rice's theorem
- Halting problem
- Mapping reductions
- Turing reductions
- Oracle machines
- Chomsky hierarchy
- Regular expressions
- Regular grammars
- Context-free grammars
- Context-sensitive grammars
- Parsing theory
- Pumping lemmas
- Myhill–Nerode theorem
- Closure properties of languages

#### Algorithms and data structures

- Divide-and-conquer algorithms
- Greedy algorithms
- Backtracking algorithms
- Branch-and-bound algorithms
- Graph traversal algorithms
- Shortest-path algorithms
- Minimum spanning tree algorithms
- Maximum flow algorithms
- String matching algorithms
- Computational number-theoretic algorithms
- Hash tables
- Search trees
- Priority queues
- Disjoint-set data structures
- Succinct data structures
- Persistent data structures
- Amortized analysis

#### Complexity and computational models

- Polynomial-time reductions
- Space-bounded computation
- Randomized complexity classes
- Nondeterministic space complexity
- Counting complexity
- Parameterized algorithms
- Fine-grained complexity
- Circuit lower bounds
- Query complexity
- Property testing
- Communication models
- External-memory algorithms
- Cache-oblivious algorithms
- Work and span analysis
- Distributed consensus theory
- Fault-tolerant computation

#### Semantics and formal correctness

- Small-step operational semantics
- Big-step operational semantics
- Hoare logic
- Weakest preconditions
- Typed lambda calculi
- Polymorphic type systems
- Dependent type systems
- Type soundness
- Progress and preservation
- Abstract interpretation
- Symbolic execution
- Model-checking algorithms
- Temporal specification
- Refinement relations
- Process bisimulation
- Linearizability
- Compositional verification
- Certified compilation

**Reference anchors:** [1](https://cran.r-project.org/web/classifications/ACM-2012.html) · [2](https://mathscinet.ams.org/msc/msc.html). These sources establish disciplinary scope and selected terminology, not individual verification of every entry.

## 6. Information Theory

- Shannon Information Theory
- Algorithmic Information Theory
- Quantum Information Theory
- Network Information Theory
- Statistical Information Theory
- Information Geometry
- Information Measures
- Information Entropy
- Conditional Entropy
- Mutual Information
- Relative Entropy
- Information Divergence
- Information Capacity
- Channel Capacity
- Information Transmission
- Information Compression
- Source Coding
- Channel Coding
- Rate-Distortion Theory
- Information Bottleneck Theory
- Coding Theory
- Error-Detection Codes
- Error-Correction Codes
- Cryptographic Information Theory
- Information-Theoretic Security
- Information Flow
- Information Processing
- Information Complexity
- Information Conservation and Loss in Defined Models
- Detection and Estimation Theory
- Semantic Information Theory
- Information-Theoretic Learning

### 6.A — Expanded research classification

The following subdivisions extend this division's existing subject list. They identify disciplines, theories, methods and individual research topics; they are not all independent disciplines.

#### Measures and inequalities

- Shannon entropy
- Joint entropy
- Cross-entropy
- Conditional mutual information
- Rényi entropy
- Min-entropy
- Kullback–Leibler divergence
- Total variation distance
- Fisher information metric
- Data-processing inequality
- Fano's inequality
- Pinsker's inequality
- Entropy rates
- Typical sequences
- Asymptotic equipartition property

#### Source and channel models

- Prefix codes
- Kraft inequality
- Huffman coding
- Arithmetic coding
- Universal source coding
- Lossless compression
- Lossy compression
- Discrete memoryless channels
- Binary symmetric channels
- Erasure channels
- Gaussian channels
- Channel coding theorem
- Rate regions
- Error exponents
- Finite-blocklength information theory
- Joint source–channel coding

#### Network information and inference

- Multiple-access channels
- Broadcast channels
- Relay channels
- Interference channels
- Network coding
- Distributed source coding
- Slepian–Wolf coding
- Wyner–Ziv coding
- Information-theoretic secrecy
- Wiretap channels
- Secret-key agreement theory
- Directed information
- Causal information measures
- Information-theoretic generalization bounds
- Information-theoretic hypothesis testing

**Reference anchors:** [1](https://www.itsoc.org/publications) · [2](https://mathscinet.ams.org/msc/msc.html). These sources establish disciplinary scope and selected terminology, not individual verification of every entry.

## 7. Systems Theory and Systems Sciences

- General Systems Theory
- Mathematical Systems Theory
- Formal Systems Science
- Systems Thinking
- Systems Analysis
- Systems Modeling
- System Dynamics
- Dynamical Systems Theory
- Linear Systems
- Nonlinear Systems
- Discrete Systems
- Continuous Systems
- Hybrid Systems
- Stochastic Systems
- Deterministic Systems
- Open and Closed System Models
- Adaptive Systems
- Hierarchical Systems
- Nested Systems
- Distributed Systems Models
- Decentralized Systems Models
- Multi-Agent Systems
- Self-Organizing Systems
- Complex Adaptive Systems
- Systems Integration
- Systems Decomposition
- Systems Identification
- Systems Stability
- Systems Resilience
- Systems Reliability
- Systems Emergence
- System-of-Systems Theory
- Feedback Systems
- Networked Systems
- Interdependent Systems
- Viable Systems Theory
- Systems Optimization

### 7.A — Expanded research classification

The following subdivisions extend this division's existing subject list. They identify disciplines, theories, methods and individual research topics; they are not all independent disciplines.

#### Formal system representations

- Input–output systems
- State-transition systems
- State variables
- System boundaries
- System interfaces
- Behavioral system theory
- Transfer functions
- State-space realizations
- Realization theory
- Minimal realizations
- System equivalence
- System composition
- System abstraction
- Discrete-event systems
- Petri net models

#### Dynamics and structure

- Equilibria of dynamical systems
- Invariant sets
- Attractors and repellers
- Phase portraits
- Invariant manifolds
- Limit cycles
- State reachability
- Structural controllability
- Structural identifiability
- Parameter identifiability
- System observability
- Time-varying systems
- Switched systems
- Delay systems theory
- Conservation-based systems

#### Reliability and interconnection

- Series and parallel reliability models
- Fault trees
- Reliability block diagrams
- Markov reliability models
- Redundancy models
- Common-cause failure models
- Availability models
- Maintainability models
- Degradation processes
- Interconnection stability
- Small-gain reasoning
- Passivity-based interconnections
- Compositional contracts
- System boundary sensitivity
- Systemic risk models

**Reference anchors:** [1](https://www.siam.org/get-involved/connect-with-a-community/activity-groups/) · [2](https://www.ieeecss.org/activities/technical-committees). These sources establish disciplinary scope and selected terminology, not individual verification of every entry.

## 8. Cybernetics and Control Theory

- Classical Cybernetics
- First-Order Cybernetics
- Second-Order Cybernetics
- Mathematical Cybernetics
- Computational Cybernetics
- Feedback Theory
- Feedforward Control
- Classical Control Theory
- Modern Control Theory
- Linear Control
- Nonlinear Control
- Adaptive Control
- Robust Control
- Optimal Control
- Stochastic Control
- Predictive Control
- Distributed Control
- Decentralized Control
- Intelligent Control
- Hybrid Control
- Networked Control
- State-Space Modeling
- Observability
- Controllability
- Stability Theory
- Lyapunov Methods
- Estimation and Filtering
- State Estimation
- System Regulation
- Homeostasis Models
- Self-Regulation
- Autonomous Systems Theory

### 8.A — Expanded research classification

The following subdivisions extend this division's existing subject list. They identify disciplines, theories, methods and individual research topics; they are not all independent disciplines.

#### Feedback and stability

- Closed-loop stability
- Open-loop dynamics
- Negative and positive feedback
- Pole placement
- Root locus
- Frequency response
- Bode diagrams
- Nyquist stability criterion
- Gain and phase margins
- Input-to-state stability
- Input-output stability
- LaSalle invariance principle
- Dissipativity theory
- Passivity theory

#### Design and estimation

- Proportional–integral–derivative control
- Linear quadratic regulator
- Linear quadratic Gaussian control
- Kalman filtering
- Extended Kalman filtering
- Unscented filtering
- Particle filtering
- State observers
- Luenberger observers
- H-infinity control
- H-two control
- Sliding mode control
- Backstepping
- Model predictive control
- Output feedback
- Optimal estimation

#### Constrained and distributed systems

- Control barrier functions
- Control Lyapunov functions
- Reachability analysis
- Viability theory
- Robust invariant sets
- Tube-based predictive control
- Event-triggered control
- Sampled-data control
- Network delay compensation
- Consensus control
- Cooperative control
- Distributed estimation
- System identification methods
- Adaptive parameter estimation
- Fault-tolerant control
- Safe control under uncertainty

**Reference anchors:** [1](https://www.ieeecss.org/activities/technical-committees) · [2](https://mathscinet.ams.org/msc/msc.html). These sources establish disciplinary scope and selected terminology, not individual verification of every entry.

## 9. Complexity Sciences

### 9.1 Computational Complexity

- Time Complexity
- Space Complexity
- Complexity Classes
- P and NP
- NP-Completeness
- NP-Hardness
- Parameterized Complexity
- Communication Complexity
- Circuit Complexity
- Descriptive Complexity
- Proof Complexity
- Quantum Complexity
- Computational Tractability

### 9.2 Complex Systems Science

- Complex Systems Theory
- Complex Adaptive Systems
- Chaos Theory
- Bifurcation Theory
- Nonlinear Dynamics
- Emergence
- Self-Organization
- Pattern Formation
- Collective Behavior Models
- Synchronization
- Criticality
- Self-Organized Criticality
- Scaling Laws
- Power Laws
- Network Dynamics
- Agent-Based Modeling
- Cellular Automata
- Evolutionary Dynamics
- Multiscale Systems
- Complexity Measurement
- Algorithmic Complexity
- Evolutionary Complexity
- Computational Irreducibility
- Complexity and Resilience

### 9.A — Expanded research classification

The following subdivisions extend this division's existing subject list. They identify disciplines, theories, methods and individual research topics; they are not all independent disciplines.

#### Complexity of computation

- Deterministic versus nondeterministic complexity
- Logarithmic space complexity
- PSPACE
- EXP complexity class
- BPP complexity class
- Polynomial hierarchy
- Counting class #P
- Approximation hardness
- Randomized reductions
- Proof-size lower bounds
- Circuit depth
- Decision versus search complexity
- Complexity of counting
- Complexity of sampling

#### Nonlinear and collective dynamics

- Lyapunov exponents
- Topological entropy
- Symbolic dynamics
- Strange attractors
- Period-doubling cascades
- Saddle-node bifurcation
- Hopf bifurcation
- Routes to chaos
- Coupled oscillators
- Synchronization transitions
- Reaction–diffusion pattern formation
- Collective motion models
- Mean-field approximations
- Phase-transition models
- Percolation transitions

#### Complexity measures and emergence

- Kolmogorov complexity
- Minimum description length
- Multiscale entropy
- Effective dimension
- Fractal dimension
- Correlation dimension
- Statistical complexity
- Computational mechanics
- Finite-size scaling
- Sensitivity to initial conditions
- Emergent macrovariables
- Coarse-graining
- Model reduction for complex systems
- Resilience indicators in specified models

**Reference anchors:** [1](https://mathscinet.ams.org/msc/msc.html) · [2](https://www.siam.org/get-involved/connect-with-a-community/activity-groups/dynamical-systems/) · [3](https://cran.r-project.org/web/classifications/ACM-2012.html). These sources establish disciplinary scope and selected terminology, not individual verification of every entry.

## 10. Decision Sciences

- Decision Theory
- Normative Decision Theory
- Descriptive Decision Theory
- Prescriptive Decision Theory
- Rational Choice Theory
- Bounded Rationality Models
- Utility Theory
- Expected Utility Theory
- Subjective Expected Utility
- Decision Analysis
- Bayesian Decision Theory
- Sequential Decision Theory
- Statistical Decision Theory
- Multicriteria Decision Analysis
- Multi-Attribute Utility Theory
- Group Decision Theory
- Collective Decision Theory
- Social Choice Theory
- Preference Theory
- Choice Modeling
- Decision Trees
- Decision Networks
- Markov Decision Processes
- Partially Observable Markov Decision Processes
- Decision-Making Under Uncertainty
- Decision-Making Under Risk
- Robust Decision-Making
- Value of Information
- Sensitivity Analysis
- Scenario Analysis
- Decision Optimization
- Decision Support Models

### 10.A — Expanded research classification

The following subdivisions extend this division's existing subject list. They identify disciplines, theories, methods and individual research topics; they are not all independent disciplines.

#### Preferences and uncertain choice

- Preference orders
- Completeness and transitivity of preferences
- Independence axiom
- Von Neumann–Morgenstern utility
- Savage decision theory
- Risk aversion
- Certainty equivalents
- Risk premiums
- Prospect theory models
- Ambiguity aversion
- Maximin criterion
- Minimax regret
- Stochastic dominance
- Expected regret

#### Decision processes

- Influence diagrams
- Bayesian decision rules
- Loss functions
- Bayes risk
- Value of perfect information
- Value of sample information
- Sequential testing
- Bellman equations
- Policy iteration
- Value iteration
- Finite-horizon decisions
- Infinite-horizon decisions
- Discounted returns
- Average-reward models
- Belief-state planning

#### Multiple criteria and collective choice

- Pareto dominance
- Pareto frontiers
- Weighted-sum methods
- Analytic hierarchy process
- Outranking methods
- Multiattribute value models
- Preference elicitation
- Multiobjective decision analysis
- Arrow's impossibility theorem
- Condorcet cycles
- Voting rules
- Judgment aggregation
- Group preference aggregation
- Decision robustness under ambiguity

**Reference anchors:** [1](https://www.informs.org/Communities/INFORMS-Societies) · [2](https://plato.stanford.edu/entries/formal-epistemology/). These sources establish disciplinary scope and selected terminology, not individual verification of every entry.

## 11. Game Theory

- Cooperative Game Theory
- Noncooperative Game Theory
- Classical Game Theory
- Combinatorial Game Theory
- Evolutionary Game Theory
- Behavioral Game Theory
- Bayesian Game Theory
- Algorithmic Game Theory
- Differential Games
- Stochastic Games
- Dynamic Games
- Repeated Games
- Extensive-Form Games
- Strategic-Form Games
- Simultaneous Games
- Sequential Games
- Zero-Sum Games
- Non-Zero-Sum Games
- Multiplayer Games
- Mean-Field Games
- Quantum Game Theory
- Bargaining Theory
- Coalition Theory
- Auction Theory
- Mechanism Design
- Social Choice Models
- Nash Equilibrium
- Correlated Equilibrium
- Evolutionarily Stable Strategies
- Incentive Compatibility
- Strategic Cooperation
- Strategic Competition
- Strategic Conflict Resolution Models

### 11.A — Expanded research classification

The following subdivisions extend this division's existing subject list. They identify disciplines, theories, methods and individual research topics; they are not all independent disciplines.

#### Game representations and solution concepts

- Payoff matrices
- Pure strategies
- Mixed strategies
- Behavioral strategies
- Best responses
- Dominant strategies
- Iterated elimination of dominated strategies
- Rationalizability
- Minimax theorem
- Subgame-perfect equilibrium
- Perfect Bayesian equilibrium
- Sequential equilibrium
- Trembling-hand perfection
- Bayesian Nash equilibrium
- Correlated strategies

#### Cooperation and mechanisms

- Characteristic-function games
- Transferable utility games
- Nontransferable utility games
- Core of a cooperative game
- Shapley value
- Banzhaf power index
- Nucleolus
- Nash bargaining solution
- Matching markets
- Stable matching
- Mechanism revelation principle
- Incentive-compatible mechanisms
- Individual rationality
- Budget balance
- Auction equilibrium models

#### Dynamic and computational games

- Repeated-game folk theorems
- Signaling games
- Screening games
- Stochastic games with states
- Differential game equilibrium
- Evolutionary replicator dynamics
- Population games
- Potential games
- Congestion games
- Price of anarchy
- Price of stability
- Learning in games
- Equilibrium computation
- No-regret dynamics
- Mean-field game equations

**Reference anchors:** [1](https://mathscinet.ams.org/msc/msc.html) · [2](https://www.informs.org/Communities/INFORMS-Societies). These sources establish disciplinary scope and selected terminology, not individual verification of every entry.

## 12. Operations Research and Optimization Sciences

- Operations Research
- Management Science
- Mathematical Programming
- Linear Programming
- Nonlinear Programming
- Integer Programming
- Mixed-Integer Programming
- Dynamic Programming
- Stochastic Programming
- Convex Optimization
- Nonconvex Optimization
- Global Optimization
- Local Optimization
- Robust Optimization
- Multiobjective Optimization
- Combinatorial Optimization
- Constraint Optimization
- Distributed Optimization
- Continuous Optimization
- Discrete Optimization
- Black-Box Optimization
- Bayesian Optimization
- Evolutionary Optimization
- Heuristic Methods
- Metaheuristic Methods
- Gradient-Based Optimization
- Derivative-Free Optimization
- Variational Inequalities
- Network Optimization
- Queueing Theory
- Scheduling Theory
- Inventory Theory
- Resource Allocation Models
- Routing Theory
- Location Theory
- Search Theory
- Optimal Stopping Theory
- Performance Modeling
- Efficiency Modeling
- Resource-Constrained Optimization
- Cost Optimization
- Reliability Optimization
- Decision Optimization
- Simulation Optimization

### 12.A — Expanded research classification

The following subdivisions extend this division's existing subject list. They identify disciplines, theories, methods and individual research topics; they are not all independent disciplines.

#### Optimization foundations

- Feasible regions
- Objective functions
- Constraint qualifications
- Lagrange multipliers
- Karush–Kuhn–Tucker conditions
- Primal and dual problems
- Weak and strong duality
- Complementary slackness
- Convex cones
- Subgradients
- Optimality certificates
- Infeasibility certificates
- Sensitivity of optimal values

#### Mathematical programming algorithms

- Simplex method
- Interior-point methods
- Cutting-plane methods
- Branch-and-cut
- Column generation
- Dantzig–Wolfe decomposition
- Benders decomposition
- Lagrangian relaxation
- Proximal methods
- Coordinate descent
- Trust-region methods
- Sequential quadratic programming
- Semidefinite programming
- Second-order cone programming
- Conic optimization
- Alternating direction method of multipliers

#### Stochastic and robust optimization

- Chance-constrained programming
- Two-stage stochastic programming
- Multistage stochastic programming
- Scenario trees
- Sample average approximation
- Distributionally robust optimization
- Uncertainty sets
- Recourse models
- Risk-averse optimization
- Conditional value at risk optimization
- Online optimization
- Bandit optimization
- Multiobjective evolutionary algorithms
- Surrogate-assisted optimization

#### Operations and service models

- Assignment problems
- Transportation problems
- Minimum-cost flow
- Vehicle routing problems
- Traveling salesperson problem
- Job-shop scheduling
- Flow-shop scheduling
- Project scheduling
- Facility location models
- Inventory replenishment models
- Newsvendor models
- Queueing networks
- Staffing optimization
- Capacity planning
- Revenue management models
- Supply-chain optimization
- Maintenance scheduling
- Simulation-based optimization

**Reference anchors:** [1](https://www.informs.org/Communities/INFORMS-Societies) · [2](https://www.siam.org/get-involved/connect-with-a-community/activity-groups/optimization/). These sources establish disciplinary scope and selected terminology, not individual verification of every entry.

## 13. Network Sciences

- Network Theory
- Mathematical Graph Theory
- Complex Networks
- Random Networks
- Dynamic Networks
- Temporal Networks
- Multilayer Networks
- Multiplex Networks
- Interdependent Networks
- Spatial Networks
- Weighted Networks
- Directed and Undirected Networks
- Small-World Networks
- Scale-Free Network Models
- Network Topology
- Network Connectivity
- Network Centrality
- Community Detection
- Network Clustering
- Network Formation
- Network Evolution
- Network Flows
- Network Diffusion
- Network Synchronization
- Network Contagion Models
- Network Stability
- Network Robustness
- Network Resilience
- Network Reconstruction
- Network Optimization

### 13.A — Expanded research classification

The following subdivisions extend this division's existing subject list. They identify disciplines, theories, methods and individual research topics; they are not all independent disciplines.

#### Graph representation and structure

- Adjacency matrices
- Incidence matrices
- Graph Laplacians
- Degree distributions
- Degree correlations
- Graph density
- Connected components
- Strongly connected components
- Graph distance
- Diameter and eccentricity
- Clustering coefficients
- Assortativity
- Motifs
- Graph automorphisms

#### Network models and algorithms

- Erdős–Rényi graphs
- Configuration model
- Stochastic block models
- Preferential attachment models
- Watts–Strogatz models
- Random geometric network models
- Temporal contact graphs
- Bipartite networks
- Signed networks
- Graph embeddings
- Spectral clustering
- Modularity optimization
- Link prediction
- Graph sampling
- Network inference

#### Dynamics on networks

- Diffusion on graphs
- Random walks on networks
- PageRank-type centrality
- Betweenness centrality
- Eigenvector centrality
- Epidemic processes on graphs
- Cascading failure models
- Threshold adoption models
- Consensus on graphs
- Flow betweenness
- Network controllability
- Robustness to node removal
- Robustness to edge removal
- Network intervention design
- Multilayer coupling

**Reference anchors:** [1](https://www.networksciencebook.com/) · [2](https://mathscinet.ams.org/msc/msc.html). These sources establish disciplinary scope and selected terminology, not individual verification of every entry.

## 14. Modeling and Simulation Sciences

- Mathematical Modeling
- Computational Modeling
- Statistical Modeling
- Conceptual Modeling
- Symbolic Modeling
- Deterministic Modeling
- Stochastic Modeling
- Probabilistic Modeling
- Discrete-Event Simulation
- Continuous Simulation
- Hybrid Simulation
- Monte Carlo Simulation
- Markov Chain Monte Carlo
- Agent-Based Simulation
- System Dynamics Simulation
- Cellular Automata Simulation
- Multiscale Modeling
- Multiphysics Modeling
- Numerical Simulation
- Surrogate Modeling
- Reduced-Order Modeling
- Digital Twin Modeling
- Predictive Modeling
- Scenario Modeling
- Model Calibration
- Model Verification
- Model Validation
- Model Selection
- Model Uncertainty
- Model Interpretability
- Simulation Experiment Design
- Sensitivity Analysis
- Error Analysis
- Uncertainty Propagation

### 14.A — Expanded research classification

The following subdivisions extend this division's existing subject list. They identify disciplines, theories, methods and individual research topics; they are not all independent disciplines.

#### Model formulation

- Model purpose and intended use
- State variables and parameters
- Initial conditions
- Boundary conditions
- Constitutive relations
- Conservation constraints
- Model assumptions
- Dimensional consistency
- Nondimensionalization
- Mechanistic models
- Phenomenological models
- Grey-box models
- Empirical surrogate models
- Model identifiability

#### Simulation algorithms

- Event scheduling
- Discrete-event clock advancement
- Random variate generation
- Random number generators
- Variance reduction
- Importance sampling
- Stratified Monte Carlo
- Quasi-Monte Carlo
- Time-stepping schemes
- Adaptive step-size control
- Co-simulation interfaces
- Parallel discrete-event simulation
- Agent update scheduling
- Numerical integration of trajectories
- Steady-state simulation

#### Verification and validation

- Code verification
- Calculation verification
- Manufactured solutions
- Grid convergence studies
- Time-step convergence studies
- Calibration–validation data separation
- Validation metrics
- Model discrepancy
- Parameter uncertainty
- Structural model uncertainty
- Global sensitivity analysis
- Local sensitivity analysis
- Sobol sensitivity indices
- Experimental design for simulators
- Reproducible simulation configurations
- Independent benchmark comparisons

**Reference anchors:** [1](https://standards.nasa.gov/node/263) · [2](https://www.informs.org/Communities/INFORMS-Societies) · [3](https://www.siam.org/get-involved/connect-with-a-community/activity-groups/). These sources establish disciplinary scope and selected terminology, not individual verification of every entry.

## 15. Formal Foundations of Artificial Intelligence

- Mathematical Foundations of AI
- Symbolic Artificial Intelligence
- Knowledge Representation
- Formal Knowledge Representation
- Logic-Based Intelligence
- Automated Reasoning
- Probabilistic Reasoning
- Bayesian Networks
- Probabilistic Graphical Models
- Constraint Satisfaction
- Constraint Programming
- Search Algorithms
- Heuristic Search
- Automated Planning
- Automated Scheduling
- Computational Learning Theory
- Statistical Learning Theory
- PAC Learning
- Reinforcement Learning Theory
- Deep Learning Theory
- Neural Network Mathematics
- Optimization for Machine Learning
- Information-Theoretic Learning
- Neuro-Symbolic Foundations
- Multi-Agent Learning Theory
- Formal Intelligent Agent Models
- Causal Learning
- Formal Explainability
- Formal AI Verification
- Mathematical AI Robustness
- Formal Models of Generalization
- Theoretical Intelligence Measures

### 15.A — Expanded research classification

The following subdivisions extend this division's existing subject list. They identify disciplines, theories, methods and individual research topics; they are not all independent disciplines.

#### Symbolic inference and planning

- State-space search
- Breadth-first search
- Depth-first search
- A-star search
- Admissible heuristics
- Constraint propagation
- Arc consistency
- SAT-based planning
- Automated planning formalisms
- Planning under uncertainty
- Hierarchical task network planning
- Logic programming
- Answer set programming
- Nonmonotonic knowledge bases
- Probabilistic logic programming

#### Learning theory

- Hypothesis classes
- Empirical risk minimization
- Structural risk minimization
- VC dimension
- Rademacher complexity
- PAC-Bayesian bounds
- Online learning theory
- Statistical consistency of learning algorithms
- Generalization error
- Margin-based classification
- Kernel methods
- Representation learning theory
- Learning with noisy labels
- Distribution shift
- Domain adaptation theory
- Identifiability of latent representations

#### Neural and sequential models

- Perceptron theory
- Universal approximation theorems
- Backpropagation
- Automatic differentiation
- Gradient descent dynamics
- Stochastic gradient methods
- Neural tangent kernel
- Attention mechanisms
- Transformer model mathematics
- Probabilistic generative models
- Variational autoencoders
- Diffusion model mathematics
- Markov reward processes
- Temporal-difference learning
- Policy gradient methods
- Off-policy evaluation
- Exploration–exploitation models

#### Assurance and inference boundaries

- Calibration of probabilistic predictions
- Formal robustness certificates
- Adversarial perturbation bounds
- Neural network verification
- Specification-based monitoring
- Out-of-distribution detection theory
- Uncertainty decomposition
- Interpretability identifiability
- Fairness criteria in mathematical models
- Causal identification in learning
- Multi-agent equilibrium learning
- Counterexample generation
- Benchmark contamination analysis

**Reference anchors:** [1](https://cran.r-project.org/web/classifications/ACM-2012.html) · [2](https://www.itsoc.org/publications) · [3](https://plato.stanford.edu/entries/logic-nonmonotonic/). These sources establish disciplinary scope and selected terminology, not individual verification of every entry.

## 16. Measurement Sciences and Quantification

*Interdisciplinary — focused here on formal and mathematical foundations.*

- Mathematical Measurement Theory
- Representational Measurement Theory
- Measurement Scales
- Units and Dimensions
- Dimensional Analysis
- Quantification Theory
- Measurement Modeling
- Measurement Uncertainty
- Error Propagation
- Error Theory
- Statistical Measurement
- Psychometric Measurement Models
- Index Construction
- Composite Indicators
- Calibration Mathematics
- Mathematical Normalization
- Metric Construction
- Distance Functions
- Similarity Measures
- Performance Measurement Models
- Reliability Measurement
- Validity Assessment
- Quantitative Comparability
- Measurement Consistency

### 16.A — Expanded research classification

The following subdivisions extend this division's existing subject list. They identify disciplines, theories, methods and individual research topics; they are not all independent disciplines.

#### Representations and scales

- Nominal scales
- Ordinal scales
- Interval scales
- Ratio scales
- Admissible scale transformations
- Operational definitions
- Measurands
- Quantity values
- Quantity calculus
- Dimensionless quantities
- Unit conversions in formal models
- Scaling and normalization
- Order-preserving measurement mappings

#### Metrology and uncertainty

- Measurement models
- Input quantities
- Output quantities
- Calibration curves
- Metrological traceability
- Measurement repeatability
- Measurement reproducibility
- Type A uncertainty evaluation
- Type B uncertainty evaluation
- Standard uncertainty
- Combined standard uncertainty
- Expanded uncertainty
- Coverage factors
- Covariance propagation
- Monte Carlo uncertainty propagation
- Measurement bias and corrections

#### Validity and metric design

- Construct validity
- Content validity
- Criterion validity
- Measurement invariance
- Inter-rater reliability
- Test–retest reliability
- Item response theory
- Classical test theory
- Metric axioms
- Pseudometrics
- Ultrametrics
- Norm-induced distances
- Mahalanobis distance
- Index weighting
- Indicator sensitivity
- Uncertainty in composite indicators

**Reference anchors:** [1](https://www.bipm.org/en/committees/jc/jcgm/) · [2](https://www.siam.org/get-involved/connect-with-a-community/activity-groups/uncertainty-quantification/). These sources establish disciplinary scope and selected terminology, not individual verification of every entry.

## 17. Formal Languages and Representation Sciences

- Formal Languages
- Symbolic Representation
- Formal Grammar
- Mathematical Linguistics
- Computational Linguistics Foundations
- Formal Syntax
- Formal Semantics
- Compositional Semantics
- Algebraic Language Theory
- Symbolic Structures
- Abstract Syntax
- Representation Theory
- Formal Ontology
- Description Logics
- Formal Concept Analysis
- Knowledge Representation
- Conceptual Graphs
- Semantic Networks
- Knowledge Graph Foundations
- Classification Mathematics
- Formal Taxonomies
- Mereology
- Mereotopology
- Relational Structures
- Formal Specification Languages

### 17.A — Expanded research classification

The following subdivisions extend this division's existing subject list. They identify disciplines, theories, methods and individual research topics; they are not all independent disciplines.

#### Language and structure

- Alphabet and strings
- Abstract syntax trees
- Concrete syntax
- Grammar derivations
- Parse trees
- Ambiguous grammars
- Attribute grammars
- Tree automata
- Term algebras
- Rewrite systems
- Typed abstract syntax
- Binding and scope
- Compositional interpretation
- Formal translation functions
- Language equivalence

#### Ontology and knowledge models

- Vocabulary signatures
- Classes and individuals
- Relations and properties
- Subsumption
- Concept satisfiability
- Ontology consistency
- Instance checking
- Open-world assumption
- Closed-world reasoning
- Ontology alignment
- Ontology modularization
- Description logic constructors
- OWL direct semantics
- RDF graph semantics
- Knowledge graph entailment
- Semantic interoperability

#### Classification and relational representation

- Concept lattices
- Galois connections in formal concept analysis
- Formal contexts
- Attribute implications
- Equivalence relations
- Partial orders
- Relational algebra
- Relational calculus
- First-order structures
- Database schema constraints
- Functional dependencies
- Normalization theory
- Graph transformation rules
- Mereological part relations
- Topological connectedness in mereotopology
- Representational adequacy

**Reference anchors:** [1](https://www.w3.org/TR/owl2-direct-semantics/) · [2](https://cran.r-project.org/web/classifications/ACM-2012.html) · [3](https://mathscinet.ams.org/msc/msc.html). These sources establish disciplinary scope and selected terminology, not individual verification of every entry.

## 18. Cryptographic and Coding Sciences

- Mathematical Cryptography
- Computational Cryptography
- Information-Theoretic Cryptography
- Symmetric Cryptography Foundations
- Asymmetric Cryptography Foundations
- Public-Key Cryptography

### Independently researched continuation of section 18

- Cryptographic foundations · Security definitions, adversary models, assumptions, reduction-based proofs, information-theoretic secrecy, pseudorandomness and post-quantum foundations.
- Formal primitives and protocols · Hash functions, commitments, signatures, zero-knowledge proofs and secure multiparty computation.
- Coding theory · Linear block and cyclic codes, Reed–Solomon codes, Hamming distance, code bounds, unique and list decoding, convolutional codes, graph-based codes and quantum error correction.
- Cross-references · Source coding and channel coding are separate functions discussed in §6. Cryptography centers on security properties, whereas error-correcting codes address reliable representation under an error model.

[MSC2020, mathematics of computing and information and communication](https://msc2020.org/) · [IEEE Information Theory Society](https://www.itsoc.org/)

### 18.A — Expanded research classification

The following subdivisions extend this division's existing subject list. They identify disciplines, theories, methods and individual research topics; they are not all independent disciplines.

#### Cryptographic definitions and assumptions

- Security parameter
- Adversarial advantage
- Computational indistinguishability
- Statistical indistinguishability
- Perfect secrecy
- Semantic security
- Chosen-plaintext security
- Chosen-ciphertext security
- Existential unforgeability
- One-way functions
- Trapdoor functions
- Pseudorandom generators
- Pseudorandom functions
- Pseudorandom permutations
- Reduction-based security proofs
- Hardness assumptions
- Random oracle model
- Standard model security

#### Primitives and protocols

- Block cipher constructions
- Stream cipher constructions
- Authenticated encryption
- Authenticated encryption with associated data
- Message authentication codes
- Cryptographic hash functions
- Collision resistance
- Preimage resistance
- Second-preimage resistance
- Key derivation functions
- Digital signature schemes
- Public-key encryption schemes
- Key encapsulation mechanisms
- Key agreement protocols
- Commitment schemes
- Zero-knowledge proof systems
- Proofs of knowledge
- Secret sharing schemes
- Oblivious transfer
- Secure multiparty computation
- Homomorphic encryption
- Threshold cryptography

#### Mathematical families and assurance

- Finite-field cryptography
- Elliptic-curve cryptography
- Lattice-based cryptography
- Code-based cryptography
- Hash-based signatures
- Module-lattice assumptions
- Formal protocol analysis
- Symbolic security models
- Computational protocol models
- Cryptographic agility
- Key management models
- Entropy requirements
- Randomness testing limits
- Side-channel threat models
- Implementation versus proof security
- Post-quantum security assumptions

#### Coding and reliable communication

- Hamming weight
- Hamming distance
- Minimum code distance
- Generator matrices
- Parity-check matrices
- Syndrome decoding
- Linear block codes
- Cyclic codes
- BCH codes
- Reed–Solomon codes
- Hamming codes
- Repetition codes
- Convolutional codes
- Turbo codes
- Low-density parity-check codes
- Polar codes
- Fountain codes
- Erasure-correcting codes
- Burst-error codes
- Unique decoding radius
- List decoding
- Singleton bound
- Hamming bound
- Gilbert–Varshamov bound
- Channel capacity and achievable rates
- Quantum error-correction codes

**Reference anchors:** [1](https://csrc.nist.gov/Projects/cryptographic-standards-and-guidelines) · [2](https://www.itsoc.org/publications) · [3](https://www.nist.gov/news-events/news/2024/08/announcing-approval-three-federal-information-processing-standards-fips). These sources establish disciplinary scope and selected terminology, not individual verification of every entry.

## Verification and corrections

| Draft area | Finding and editorial decision |
|---|---|
| §1 Logic | First-order, second-order and higher-order identify different orders of quantification. Their properties depend on the semantics and calculus. “Recursion Theory” is a traditional name for computability theory. Informal logic and analogical reasoning are adjacent areas. [Association for Symbolic Logic](https://aslonline.org/) · [Mathematical logic lecture notes](https://arxiv.org/abs/2310.09921) |
| §2 Mathematics | Numeracy and precalculus are curricular entries. Euclidean geometry appears under both foundational study and geometry. General topology and point-set topology are near-synonyms. Category theory has independent subject matter. Formalism and mathematical Platonism are philosophical positions. Additional mathematics coverage includes several complex variables (32), K-theory (19), analysis on manifolds (58) and numerical analysis (65). [MSC2020](https://msc2020.org/) |
| §§3–4 Probability and statistics | MSC2020 groups probability and stochastic processes under 60, statistics under 62. A confidence interval comes from a procedure with stated repeated-sampling coverage. A Bayesian credible interval is defined through posterior probability given the model, prior and data. Applied statistics spans formal methods and empirical work. [MSC2020](https://msc2020.org/) |
| §§5 and 9 Complexity | §9.1 expands a subfield of computer science. NP-completeness requires membership in NP and NP-hardness under the specified reduction. §9.2 studies complex systems and uses different notions of complexity. [ACM CCS](https://www.acm.org/publications/class-2012) · [Clay Mathematics Institute](https://www.claymath.org/millennium/p-vs-np/) · [Santa Fe Institute](https://www.santafe.edu/what-is-complex-systems-science) |
| §§6 and 18 Information and coding | Channel capacity has a precise model-dependent meaning. Relative entropy is Kullback–Leibler divergence, a particular divergence. “Information Conservation and Loss” refers to results with explicit measures and assumptions, such as a data-processing inequality. [Shannon’s paper, IEEE archive](https://reach.ieee.org/primary-sources/a-mathematical-theory-of-communication/) · [IEEE Information Theory Society](https://www.itsoc.org/) |
| §§7–8 and 13 Systems, control and networks | “Formal Systems Science” here names the mathematical component of a transdisciplinary field. Control theory has its own MSC class (93). Second-order cybernetics includes the role of the observer. Network science connects graph theory, inference and empirical applications. [International Society for the Systems Sciences](https://www.isss.org/home/) · [MSC2020](https://msc2020.org/) · [Barabási, Network Science](https://networksciencebook.com/) |
| §§10–12 Decisions, games and operations research | Normative and descriptive models have different aims. Nash equilibrium is a solution concept. Extensive form and zero-sum describe different attributes of games. Optimization spans mathematics, operations research and computing. “Optimization sciences” is an editorial grouping. [MSC2020, classes 49, 90 and 91](https://msc2020.org/) |
| §§14–15 Simulation and AI | Verification addresses stated requirements or implementation. Validation concerns representation and fitness for an intended use. MCMC is also a computational inference method. AI is included for formal representations, algorithms, learning results and verification. [NASA Standard for Models and Simulations](https://standards.nasa.gov/standard/nasa/nasa-std-7009) · [ACM CCS](https://www.acm.org/publications/class-2012) |
| §16 Measurement | Uncertainty and error are distinct concepts. “Quantification Theory” here refers to assigning numerical representations to attributes. Logical quantification belongs in §1. [JCGM metrology vocabulary and uncertainty guides](https://www.bipm.org/en/committees/jc/jcgm/publications) |
| §17 Languages and representation | “Representation Theory” here denotes formal representation methods. Algebraic representation theory belongs in §2.3. Description logics connect this section to logic and AI. [MSC2020](https://msc2020.org/) · [W3C OWL 2 Direct Semantics](https://www.w3.org/TR/owl2-direct-semantics/) |

The review replaces the original citation tokens with public links. MSC2020 organizes mathematical literature, and domain references establish narrower boundaries. ACM's classification link was inaccessible in this review, so the computing findings also rely on the accessible technical sources cited alongside it. Labels and cross-listings are preserved as navigation where a heading combines concepts at different levels.

## Expanded classification review — 30 November 2026

This expansion uses the current Tablet as its source baseline and fresh public disciplinary references. The previous 744 bullet entries, their ordering, existing explanations and corrections are preserved. The 18 original divisions remain the primary taxonomy; the new subsections add depth without creating parallel principal divisions. Exact case-insensitive duplicate labels were not added. Existing cross-listings are retained, including homonyms where the mathematical meanings differ. Related labels and near-synonyms may still require semantic reconciliation.

### Coverage and verification crosswalk

| Division | Comparison source | Research focus and boundary |
| --- | --- | --- |
| 1 | Stanford Encyclopedia of Philosophy; MSC03 | Separate logical languages, semantic consequence, proof calculi and defeasible reasoning. |
| 2 | MSC2020; SIAM | Broaden mathematics beyond the original overview; distinguish pure mathematics, numerical methods and formal work in applications. MSC is a literature classification, not a claim of complete disciplinary equivalence. |
| 3 | MSC60; INFORMS | Separate probability models, stochastic analysis, limit laws and applications. |
| 4 | MSC62; ASA; SIAM | Distinguish study design, statistical identification, estimation, prediction and computation. |
| 5 | ACM CCS via CRAN; MSC68 | Distinguish computability, complexity, algorithms, formal languages and program correctness. |
| 6 | IEEE Information Theory Society; MSC94 | Separate information measures, source coding, channel coding and inference. |
| 7 | SIAM; IEEE CSS | Distinguish system representations, dynamics, interconnections and reliability. |
| 8 | IEEE CSS; MSC93 | Separate control objectives, stability, estimation and constrained implementation. |
| 9 | MSC37/68; SIAM; ACM CCS via CRAN | Distinguish complexity of computation from complex-systems dynamics and descriptive measures. |
| 10 | INFORMS; formal epistemology | Separate preference axioms, uncertain decisions, sequential optimization and collective choice. |
| 11 | MSC91; INFORMS | Distinguish game representations, equilibrium concepts, cooperative solutions and mechanisms. |
| 12 | INFORMS; SIAM optimization | Separate formulations, algorithms, optimality guarantees, uncertainty and application models. |
| 13 | Network Science; MSC05 | Distinguish graph representations, statistical network models and network dynamics. |
| 14 | NASA-STD-7009 summary; INFORMS; SIAM | Verification checks implementation or numerical correctness; validation addresses suitability for intended use. |
| 15 | ACM CCS via CRAN; IEEE IT; SEP | Separate symbolic reasoning, statistical learning, model mathematics and assurance. |
| 16 | BIPM JCGM; SIAM | Distinguish quantity, measurement model, uncertainty, bias, and validity of interpretation. |
| 17 | W3C OWL direct semantics; MSC; ACM CCS via CRAN | Distinguish syntactic representation, formal semantics, logical inference and data constraints. |
| 18 | NIST CSRC; IEEE IT | Distinguish security definitions and assumptions, primitives and protocols, mathematical families, and error-control codes. Standards scope is not a recommendation to deploy every construction. |

The [MSC2020 overview](https://msc2020.org/) reports 63 two-digit classes and 6,022 five-digit classes. This Tablet deliberately does not reproduce that entire taxonomy. The direct ACM classification page was inaccessible during this expansion; the accessible [CRAN reproduction of ACM 2012 classification codes](https://cran.r-project.org/web/classifications/ACM-2012.html) is the supplementary computing classification reference. The ASA competition page supports selected statistical scope, not exhaustive classification. Formal Sciences is an editorial synthesis and spans mathematical components of interdisciplinary fields.

### Representative worked demonstrations

1. **Logical validity:** In classical propositional logic, the premises P → Q and P entail Q. The assignment P=false, Q=true shows that Q does not entail P. A valid forward inference is not automatically reversible.
2. **Linear algebra:** The matrix with rows (1,2) and (2,4) has determinant zero and rank one. The second row is twice the first; it is not invertible. Rank, dimension and matrix shape are distinct.
3. **Probability:** For independent events with probabilities 1/2 and 1/3, their intersection has probability 1/6. Independence is an assumption, not a consequence of knowing the marginal probabilities.
4. **Statistics:** A sample mean of 10 from 25 independent observations with sample standard deviation 5 has estimated standard error 1. A confidence interval additionally depends on a sampling model and method; standard error is not the population standard deviation.
5. **Computational scaling:** An algorithm using exactly n(n−1)/2 pair comparisons has quadratic growth. At n=100 it makes 4,950 comparisons. Big-O does not directly measure elapsed time.
6. **Information theory:** A fair binary source has entropy 1 bit; a deterministic binary source has entropy 0 bits. Entropy depends on a probability model rather than the number of symbols alone.
7. **Control:** For x(t+1)=a x(t), with constant scalar a and no input, the origin is asymptotically stable when |a|<1. The claim does not generalize to arbitrary nonlinear systems.
8. **Optimization:** Maximize x+y subject to x,y≥0 and x+y≤5. Every feasible point with x+y=5 is optimal, illustrating that an optimum need not be unique.
9. **Coding:** A three-bit repetition code maps 0 to 000 and 1 to 111. The codewords have Hamming distance 3; nearest-codeword decoding corrects one bit error, not arbitrary multi-bit errors. This is error correction, not secrecy.

### Research continuation and evidence boundaries

For each entry, establish its definition, parent classification, prerequisites, representative result or method, hypotheses, counterexamples, research questions and relationships. For empirical applications, separately validate measurement, model assumptions and fitness for intended use. Cross-reference Meta for foundations and validity, Super for integration, Hyper for higher-order structures, Ultra for scale and limits, Quantum for quantum-specific formalisms, Magic for fictional rules and Transformative for formal change.

This is a detailed first-pass expansion, not a claim that every formal discipline is covered or every topic independently verified. Further specialist review should examine omissions, semantic duplicates, definitions and source-level theorem support before treating the classification as complete.
