# Tablet 02 — Meta Life Sciences

**Collection** · Tablets for the Human Knowledge of C2O-UNIVERSALIS  
**Classification status** · Project classification for biological methodology and inference  
**Public-source review** · 30 November 2026  
**Companions** · [Master Life Sciences Tablet](../README.md) · [Life Sciences](../Life%20Sciences/01%20-%20Life%20Sciences.md) · [Super Life Sciences](../Super%20Life%20Sciences/03%20-%20Super%20Life%20Sciences.md) · [Hyper Life Sciences](../Hyper%20Life%20Sciences/04%20-%20Hyper%20Life%20Sciences.md) · [Formal Sciences index](../../Master%20Formal%20Sciences%20Tablet/README.md)

## 1. Scientific foundation and scope

Meta Life Sciences studies how observations become biological claims. It asks what was measured, which comparisons identify an effect and how evidence travels across specimens, cohorts and species.

## 2. Master subject classification

### 2.1 Measurement and biological information
Genomics records sequences and variants, transcriptomics estimates RNA abundance, and proteomics and metabolomics sample different layers of activity. A read count depends on sampling, detection and processing. Shannon information quantifies uncertainty about an outcome given a probability model. Biological function requires evidence about consequences in context.

### 2.2 Design and inference
Define the biological replicate and distinguish it from repeated measurements on the same specimen. Randomization and masking can reduce allocation and measurement bias. For observational studies, state how sampling, ancestry, environment and other confounders enter the analysis. Report effect sizes and plausible uncertainty, document exclusions and keep discovery and validation samples distinct.

### 2.3 Classification and evidence integration
A cell label can reflect lineage, current state or assay vocabulary. Tabula Sapiens profiled nearly half a million cells across 24 tissues and organs, allowing comparison of shared cell types across tissues. Donor representation and dissociation affect the resulting map. Trapnell and colleagues inferred a trajectory from single-cell expression during myoblast differentiation. Pseudotime orders cells by a model of state progression. Observed clock time and lineage tracing answer distinct questions. [Tabula Sapiens](https://pubmed.ncbi.nlm.nih.gov/35549404/) · [Trapnell et al.](https://www.nature.com/articles/nbt.2859)

## 3. Worked demonstration

A toy atlas contains three donors per group with 1,000 cells per donor. The inferential unit for a population-level treatment comparison is the donor, giving six independent donors under the stated design. If the treatment group has donor-level means of 7, 8 and 9 and the comparison group has 5, 6 and 7, the difference in group means is 2 units. Additional cells can improve each donor mean. Uncertainty about generalizing across donors still depends on donor replication and design.

## 4. Research status and limits

Preprocessing, label choices, batch structure and missing cell types can change results. Reanalyze with alternative assumptions and seek an independent assay or sample. Use Super for integration that explains system behavior and Formal Sciences for the underlying mathematics.
