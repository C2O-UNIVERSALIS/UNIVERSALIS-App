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

## 3. Worked demonstrations

**Infinitary compactness failure.** Use a language with a constant c and unary predicates P₀, P₁, … . Take the sentence ⋁ₙ Pₙ(c) together with ¬Pₙ(c) for every natural number n. A finite subset is satisfiable because some Pₖ(c) is still available. The entire set is unsatisfiable. Restricted compactness theorems require their own hypotheses.

**Transfer with changing structure size.** Let Mₙ be a pure equality structure with n elements for n ≥ 1. In ordinary set theory with choice, choose a nonprincipal ultrafilter U on the positive integers. For every fixed k the sentence “there are at least k elements” holds in all Mₙ with n ≥ k, a cofinite set in U. By Łoś’s theorem, each such sentence holds in the ultraproduct, which therefore has infinitely many elements. Finiteness across the factors gives way to infinitely many first-order lower bounds in the product. [Keisler, The Ultraproduct Construction](https://ms.mcmaster.ca/~hanj18/jessewebpage_files/keisler-ultraproducts.pdf)

## 4. Research status and limits

Infinitary logic, large-cardinal theory and ultraproduct methods are established areas. The grouping and primary-entry decisions are project conventions. Research directions include comparing saturation across model classes, studying compactness at different cardinal bounds and identifying what observations survive a particular limit. For each result, record the language, background axioms, index and size bounds, and the exact preservation or reflection claim. A result for one fragment or kind of limit needs a separate argument before it can be used with another.
