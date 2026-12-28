export const BIO101_DERIVATIONS_A: Record<string, string> = {
  'bio101-t01': `
---

## Expanded Conceptual Guide, Experimental Design & Step-by-Step Worked Examples

### 1. Why Biology Uses Controlled Hypotheses & Falsifiability (Deep Conceptual Explanation)
The **scientific method** distinguishes biology from anecdote by testing **falsifiable** hypotheses (a hypothesis must be capable of being disproved by evidence). Every valid experiment isolates **one** independent variable (manipulated by you) while keeping all controlled variables constant, and measures the dependent variable against both:
- **Negative control**: ensures no signal appears when the active treatment is absent (rules out false positives / contamination).
- **Positive control**: ensures the assay works properly when a known active sample is tested (rules out false negatives / dead reagents).

### 2. Step-by-Step Worked Example: Designing & Interpreting a Controlled Assay
**Problem**: A student tests whether a leaf extract inhibits *E. coli* growth on agar plates. They place a paper disc soaked in leaf extract on a bacterial lawn and see a clear zone of diameter $18\\text{ mm}$. They claim: *"The leaf extract kills bacteria."* Evaluate this claim rigorously.

**Step 1 — Identify missing controls**:
- What solvent dissolved the extract (e.g. ethanol or water)? Ethanol itself kills bacteria! So a **negative control** disc (pure solvent only) is mandatory.
- A **positive control** disc (standard antibiotic, e.g. ampicillin) verifies the *E. coli* strain and incubation conditions work.

**Step 2 — Check replication & statistics**:
A single disc ($n = 1$) cannot distinguish real inhibition from pipetting error. At least triplicate independent plates ($n \\ge 3$) with mean $\\pm$ SD and a statistical test ($t$-test / ANOVA) are required.

**Step 3 — Distinguish *bactericidal* vs. *bacteriostatic***:
A clear zone proves growth **inhibition**, not necessarily cell death. Swabbing the clear zone onto fresh antibiotic-free agar checks whether cells regrow (bacteriostatic) or stay dead (bactericidal).

**Common Mistake**: Concluding *"hypothesis proved"* from one observation — science *supports* or *rejects/refutes* hypotheses; it never achieves absolute proof.
`,

  'bio101-t02': `
---

## Expanded Conceptual Guide, Quantitative Scaling & Step-by-Step Worked Examples

### 1. Why No Single Trait Defines Life — The Emergent-Property Rule (Deep Conceptual Explanation)
**MRS NERG / MR NIGER D** (Movement, Respiration, Sensitivity, Nutrition, Excretion, Reproduction, Growth) works as a checklist, yet individual traits appear in non-living things (crystals "grow"; fire "respires/moves"). Life is defined by the **integrated, self-maintaining system** of *all* traits plus **cellular organisation**, **homeostasis**, and **heritable evolution**.
- **Edge case — Viruses**: Possess DNA/RNA and evolve, yet are **acellular**, lack ribosomes/metabolism, and cannot reproduce outside a host cell — placing them on the boundary of life!
- **Excretion vs. Egestion**: Excretion removes *metabolic waste* produced inside cells ($\\text{CO}_2$, urea); egestion removes *undigested food* (faeces) that never entered body cells!

### 2. First-Principles Derivation: Surface-Area-to-Volume Ratio Limit on Cell Size
Model a cell as a cube of side $L$:
$$\\text{SA} = 6L^2, \\qquad V = L^3 \\implies \\frac{\\text{SA}}{V} = \\frac{6L^2}{L^3} = \\frac{6}{L}$$
As $L$ doubles, **volume** (metabolic demand for $\\text{O}_2$/nutrients) grows by $2^3 = 8\\times$, while **surface area** (exchange capacity) grows by only $2^2 = 4\\times$! Thus $\\text{SA}/V$ drops by half — forcing large organisms to be **multicellular** with folded exchange surfaces (villi, alveoli, gills).

### 3. Step-by-Step Worked Example
**Problem**: Compare diffusion efficiency between a bacterium ($L_1 = 2\\,\\mu\\text{m}$) and a hypothetical giant cube cell ($L_2 = 200\\,\\mu\\text{m}$).

**Step 1 — Compute $\\text{SA}/V$ for each**:
- Bacterium: $\\text{SA}/V = \\frac{6}{2} = 3.0\\,\\mu\\text{m}^{-1}$.
- Giant cell: $\\text{SA}/V = \\frac{6}{200} = 0.03\\,\\mu\\text{m}^{-1}$.

**Step 2 — Compare ratio**:
$$\\frac{3.0}{0.03} = 100\\times \\text{ lower exchange surface per unit volume in the giant cell!}$$
Without division into small cells or internal transport, its core would suffocate from $\\text{O}_2$ starvation.

**Common Mistake**: Calling faeces "excretion" in exam MCQs — faeces are **egested**, except bile pigments/small amounts of metabolic waste!
`,

  'bio101-t03': `
---

## Expanded Conceptual Guide, Cladistics & Step-by-Step Worked Examples

### 1. Three-Domain vs. Five-Kingdom Classification (Deep Conceptual Explanation)
Whittaker's **Five Kingdoms** (Monera, Protista, Fungi, Plantae, Animalia) grouped bacteria and archaea together as "Monera". Molecular rRNA sequencing (Carl Woese) revealed that **Archaea** are genetically *closer to Eukarya* than to Bacteria (different cell-wall lipids, histone-like proteins, RNA polymerase), establishing the **Three-Domain system**: **Bacteria**, **Archaea**, and **Eukarya**.

| Kingdom | Cell Type | Cell Wall | Nutrition | Body Organisation |
| :--- | :--- | :--- | :--- | :--- |
| Monera | Prokaryotic | Peptidoglycan (Bacteria) | Auto/Hetero | Unicellular |
| Protista | Eukaryotic | Varied / none | Auto/Hetero | Mostly unicellular |
| Fungi | Eukaryotic | **Chitin** | Absorptive hetero | Mostly multicellular |
| Plantae | Eukaryotic | **Cellulose** | Autotrophic (photo) | Multicellular |
| Animalia | Eukaryotic | **None** | Ingestive hetero | Multicellular |

### 2. Step-by-Step Worked Example: Using a Dichotomous Key & Avoiding Misclassification
**Problem**: A newly discovered organism is multicellular, lacks chloroplasts, has a cell wall made of **chitin**, absorbs dissolved organic nutrients externally, and reproduces by spores. Classify it and explain why it is *not* a plant.

**Step 1 — Check cell type & body plan**: Eukaryotic, multicellular $\\implies$ eliminates Bacteria, Archaea, most Protista.
**Step 2 — Check nutrition**: No chloroplasts, heterotrophic $\\implies$ eliminates **Plantae**.
**Step 3 — Distinguish Fungi vs. Animalia**: Cell wall present (**chitin**, not cellulose!) + **absorptive** nutrition (secretes extracellular enzymes, not ingestion) $\\implies$ strictly **Kingdom Fungi**!

**Common Mistake**: Putting mushrooms/fungi in Plantae (they lack chlorophyll and cellulose!) or grouping bats with birds (analogous wings = convergent evolution, NOT shared recent ancestry!).
`,

  'bio101-t04': `
---

## Expanded Conceptual Guide, Taxonomic Hierarchy & Step-by-Step Worked Examples

### 1. Why Binomial Nomenclature Eliminates Ambiguity (Deep Conceptual Explanation)
Local common names collide across languages and regions (e.g. "cassava" vs. "manioc" vs. "yuca"; "corn" means maize in Nigeria/US but wheat in England). Linnaeus's **binomial system** assigns every species one globally unique two-part Latin name: **Genus + specific epithet**.

**Strict formatting rules** (heavily tested in OAU BIO 101!):
1. **Genus** ALWAYS starts with an **UPPERCASE** letter; **specific epithet** is ALWAYS **lowercase** (e.g. *Homo sapiens*, *Zea mays*, *Plasmodium falciparum*).
2. **Typed**: *italicised*. **Handwritten**: **separately underlined** (*<u>Homo</u> <u>sapiens</u>* — gap between the two underlines!).
3. Hierarchy mnemonic (broad $\\to$ specific): **D**omain **K**ing **P**hilip **C**ame **O**ver **F**or **G**ood **S**oup (Domain → Kingdom → Phylum/Division → Class → Order → Family → Genus → Species).

### 2. Step-by-Step Worked Example: Taxonomic Relatedness Rule
**Problem**: Species A = *Panthera leo*, Species B = *Panthera tigris*, Species C = *Acinonyx jubatus* (same Family Felidae), Species D = *Canis lupus* (Order Carnivora). Which pair is **most closely related**?
- **Step 1 — Compare highest shared lowest-rank taxon**: A and B share the exact same **Genus** (*Panthera*).
- **Step 2**: A and C only share **Family** (Felidae); A and D only share **Order** (Carnivora).
- **Conclusion**: **A and B** share the most recent common ancestor and the highest DNA similarity!

**Common Mistake**: Writing *Homo Sapiens* (capital \`S\`!) or *homo sapiens* (lowercase \`h\`!) or forgetting to break the underline between the two handwritten words.
`,

  'bio101-t05': `
---

## Expanded Conceptual Guide, Microscopy Derivations & Step-by-Step Worked Examples

### 1. Classical vs. Modern Cell Theory & Exceptions (Deep Conceptual Explanation)
Classical tenets (Schleiden, Schwann, Virchow): (1) All living organisms consist of one or more cells; (2) The cell is the basic structural and functional unit of life; (3) *Omnis cellula e cellula* — all cells arise from pre-existing cells.
Modern additions: (4) Energy flow (metabolism) occurs within cells; (5) Cells carry DNA passed during division; (6) All cells share conserved chemical composition.
**Classic exam exceptions**: Viruses (acellular), skeletal muscle fibres (multinucleated syncytium), fungal coenocytic hyphae, and giant *Acetabularia* algae challenge the strict "one cell = one nucleus" picture.

### 2. First-Principles Derivation: Microscopy Magnification Formula
$$\\text{Magnification } (M) = \\frac{\\text{Image size } (I)}{\\text{Actual size } (A)} \\implies A = \\frac{I}{M}$$
**Unit ladder** (every step multiplies/divides by **$1000 = 10^3$**!):
$$1\\text{ m} = 10^3\\text{ mm} = 10^6\\,\\mu\\text{m} = 10^9\\text{ nm}$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A mitochondrion drawn on a micrograph measures $I = 45\\text{ mm}$ in length at total magnification $M = 15{,}000\\times$. Calculate its actual length in **micrometres ($\\mu\\text{m}$)**.

**Step 1 — Convert image size from $\\text{mm}$ to $\\mu\\text{m}$** (before dividing!):
$$I = 45\\text{ mm} \\times 1000\\,\\frac{\\mu\\text{m}}{\\text{mm}} = 45{,}000\\,\\mu\\text{m}$$

**Step 2 — Apply $A = I / M$**:
$$A = \\frac{45{,}000\\,\\mu\\text{m}}{15{,}000} = 3.0\\,\\mu\\text{m}$$

**Sanity check**: Typical mitochondria are $1$–$5\\,\\mu\\text{m}$ long $\\implies 3.0\\,\\mu\\text{m}$ is biologically spot-on! ✓

**Common Mistake**: Forgetting to convert $\\text{mm}$ to $\\mu\\text{m}$ and reporting $0.003\\,\\mu\\text{m}$ (smaller than a single protein molecule!).
`,

  'bio101-t06': `
---

## Expanded Conceptual Guide, Organisation Levels & Step-by-Step Worked Examples

### 1. From Molecules to Biosphere — Emergent Properties (Deep Conceptual Explanation)
Biological organisation forms a nested hierarchy:
$$\\text{Atom} \\to \\text{Molecule} \\to \\text{Organelle} \\to \\text{Cell} \\to \\text{Tissue} \\to \\text{Organ} \\to \\text{Organ System} \\to \\text{Organism} \\to \\text{Population} \\to \\text{Community} \\to \\text{Ecosystem} \\to \\text{Biosphere}$$
At *every* step upward, **emergent properties** appear that none of the individual parts possess alone (e.g., individual heart muscle cells cannot pump blood until organised into chambers, valves, and electrical pacemakers!).

### 2. Plant vs. Animal Structural Comparison (Exam-Ready Table)
| Feature | Typical Plant Cell | Typical Animal Cell |
| :--- | :--- | :--- |
| Cell wall | **Present** (cellulose) | Absent |
| Chloroplasts | Present (photosynthetic tissues) | Absent |
| Central vacuole | Single **large** permanent vacuole | Absent or small temporary vesicles |
| Centrioles | Absent (most flowering plants) | **Present** |
| Carbohydrate store | **Starch** | **Glycogen** |
| Plasmodesmata | Present (cytoplasmic bridges) | Absent (uses gap junctions) |

### 3. Step-by-Step Worked Example: Classifying an Unknown Micrograph
**Problem**: Under an electron microscope, a student sees a cell with a rigid outer wall, a nucleus with nuclear pores, a large fluid-filled central cavity occupying $80\\%$ of the cell, **NO chloroplasts**, and numerous mitochondria. Identify the cell type and tissue location.
- **Step 1**: Nucleus present $\\implies$ **eukaryotic**.
- **Step 2**: Rigid wall + huge central vacuole $\\implies$ **plant cell** (fungi have chitin walls and smaller vacuoles).
- **Step 3**: No chloroplasts despite being a plant cell $\\implies$ **non-photosynthetic plant tissue**, e.g. **root hair cell**, onion epidermal cell, or root cortex cell!

**Common Mistake**: Saying *"no chloroplasts = animal cell"* — plant root cells, onion scale cells, and petals lack chloroplasts!
`,

  'bio101-t07': `
---

## Expanded Conceptual Guide, Structural Contrast & Step-by-Step Worked Examples

### 1. Prokaryotes vs. Eukaryotes — Complete Architecture Check (Deep Conceptual Explanation)
The defining divide is **membrane-bound compartmentalisation**:
- **Prokaryotes** (Bacteria & Archaea): **NO** true nucleus (circular DNA in a **nucleoid** region), **NO** membrane-bound organelles (no mitochondria, ER, Golgi), **70S** ribosomes, smaller ($0.5$–$5\\,\\mu\\text{m}$), binary fission (no mitosis!).
- **Eukaryotes** (Protists, Fungi, Plants, Animals): True double-membrane nucleus with linear chromosomes + **histones**, full endomembrane system + mitochondria/chloroplasts, **80S** cytosolic ribosomes (plus **70S** inside mitochondria & chloroplasts — strong evidence for the **Endosymbiotic Theory**!), larger ($10$–$100\\,\\mu\\text{m}$).

### 2. Why Endosymbiosis Explains Mitochondria & Chloroplasts (4 Independent Proofs)
1. Both have **double membranes** (inner = ancestral bacterium; outer = host engulfment vesicle).
2. Both carry their own **circular naked DNA** (no histones, just like bacteria!).
3. Both contain **70S ribosomes** (sensitive to antibacterial antibiotics like chloramphenicol!).
4. Both replicate independently by **binary fission**, not by the host cell's mitotic spindle!

### 3. Step-by-Step Worked Example
**Problem**: An unknown single-celled organism measures $2\\,\\mu\\text{m}$, divides every $20\\text{ min}$, has circular DNA, **70S ribosomes**, and is killed by penicillin (which blocks **peptidoglycan** synthesis). Classify it completely.
- **Step 1**: $2\\,\\mu\\text{m}$, circular DNA, 70S ribosomes $\\implies$ **prokaryote**.
- **Step 2**: Susceptible to penicillin $\\implies$ has **peptidoglycan** cell wall $\\implies$ strictly **Domain Bacteria** (NOT Archaea, which lack peptidoglycan, and NOT Eukarya!).

**Common Mistake**: Saying prokaryotes "lack DNA" or "lack ribosomes" — they have **both**, just circular/unwrapped DNA and **70S** ribosomes!
`,

  'bio101-t08': `
---

## Expanded Conceptual Guide, Endomembrane Pathway & Step-by-Step Worked Examples

### 1. Tracing the Secretory Pathway (Deep Conceptual Explanation)
Proteins destined for export (e.g. insulin, digestive enzymes) follow one strict assembly line:
$$\\text{mRNA} \\xrightarrow{\\text{Rough ER ribosome}} \\text{Polypeptide in ER lumen (folding/glycosylation)} \\xrightarrow{\\text{COPII vesicle}} \\text{cis-Golgi} \\to \\text{trans-Golgi (sorting/tagging)} \\xrightarrow{\\text{Secretory vesicle}} \\text{Plasma membrane (exocytosis)}$$
Meanwhile, **Smooth ER** makes **lipids/steroids**, detoxifies drugs (abundant in liver hepatocytes!), and stores $\\text{Ca}^{2+}$ (sarcoplasmic reticulum in muscle). **Lysosomes** (animal cells) hold acidic hydrolytic enzymes ($\\text{pH} \\approx 4.5$–$5.0$) for intracellular digestion and autophagy.

### 2. Linking Organelle Abundance to Cell Function
- **Pancreatic acinar / goblet cell**: Packed with **Rough ER + Golgi** (massive protein/mucus secretion).
- **Cardiac muscle / sperm midpiece**: Packed with **mitochondria** (relentless ATP demand).
- **Liver hepatocyte**: Rich in **Smooth ER + peroxisomes** (drug/alcohol detoxification).
- **Macrophage / neutrophil**: Loaded with **lysosomes** (phagocytic breakdown of pathogens).

### 3. Step-by-Step Worked Example: Diagnosing a Genetic Organelle Defect
**Problem**: A patient's cells accumulate undigested lipids and waste inside swollen cytoplasmic vacuoles, while protein synthesis and ATP output are completely normal. Which organelle is defective, and why doesn't the leaked enzyme destroy the cell immediately?
- **Step 1**: Normal ATP rules out **mitochondria**; normal protein synthesis rules out **ribosomes/RER**.
- **Step 2**: Undigested cellular waste accumulating in vacuoles points directly to **lysosomes** (a classic **lysosomal storage disease**, e.g. Tay–Sachs!).
- **Step 3**: Even if one lysosome ruptures, the cytosol is buffered at $\\text{pH} \\approx 7.2$, far above the acid hydrolases' optimum ($\\text{pH} \\approx 5.0$), so the enzymes are mostly **inactivated**!

**Common Mistake**: Confusing **peroxisomes** (break down $\\text{H}_2\\text{O}_2$ via catalase & $\\beta$-oxidation of very-long-chain fatty acids) with **lysosomes** (acidic hydrolytic digestion).
`,

  'bio101-t09': `
---

## Expanded Conceptual Guide, Water Potential Derivation & Step-by-Step Worked Examples

### 1. Fluid Mosaic Model & Transport Classification (Deep Conceptual Explanation)
Phospholipid bilayers are **amphipathic** (hydrophilic phosphate heads face water; hydrophobic fatty-acyl tails hide inward). **Cholesterol** buffers membrane fluidity across temperatures (prevents freezing stiff at low $T$; prevents melting apart at high $T$).
- **Passive** (down gradient, **NO ATP**): Simple diffusion (small non-polar: $\\text{O}_2, \\text{CO}_2$, steroids); Facilitated diffusion (ions/glucose via channel/carrier proteins); Osmosis (water via aquaporins).
- **Active** (against gradient, **requires ATP**): Primary (e.g. $\\text{Na}^+/\\text{K}^+$-ATPase pumps **$3\\text{ Na}^+$ out, $2\\text{ K}^+$ in** per ATP!); Secondary (symport/antiport driven by $\\text{Na}^+$ or $\\text{H}^+$ gradient).

### 2. First-Principles Derivation: Water Potential $\\Psi = \\Psi_s + \\Psi_p$
Water always moves spontaneously from **HIGH (less negative) $\\Psi$ $\\to$ LOW (more negative) $\\Psi$**!
- Pure water at atmospheric pressure: $\\Psi = 0$.
- Adding solute lowers free water molecules, making **solute potential** $\\Psi_s = -iCRT < 0$ (where $i$ = ionisation factor, $C$ = molarity, $R = 0.0831\\text{ L bar mol}^{-1}\\text{ K}^{-1}$, $T$ in Kelvin).
- Rigid plant cell wall pushes back inward, creating **pressure potential** $\\Psi_p > 0$ (turgor pressure!).
- At equilibrium with an external solution: $\\Psi_{\\text{cell}} = \\Psi_{\\text{solution}}$. (At **incipient plasmolysis**, membrane just pulls off the wall $\\implies \\Psi_p = 0$!)

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A plant cell with $\\Psi_s = -0.80\\text{ MPa}$ and $\\Psi_p = +0.50\\text{ MPa}$ is placed in an open beaker of $0.20\\text{ M}$ sucrose ($i = 1$, $\\Psi_p = 0$, $R = 0.00831\\text{ L MPa mol}^{-1}\\text{ K}^{-1}$) at $27^\\circ\\text{C}$ ($300\\text{ K}$). Predict the net direction of water movement and cell fate.

**Step 1 — Compute $\\Psi_{\\text{cell}}$**:
$$\\Psi_{\\text{cell}} = -0.80 + 0.50 = -0.30\\text{ MPa}$$

**Step 2 — Compute $\\Psi_{\\text{solution}}$**:
$$\\Psi_s = -iCRT = -(1)(0.20)(0.00831)(300) = -0.499 \\approx -0.50\\text{ MPa}$$
Open beaker $\\implies \\Psi_p = 0 \\implies \\Psi_{\\text{solution}} = -0.50\\text{ MPa}$.

**Step 3 — Compare $\\Psi_{\\text{cell}}$ vs. $\\Psi_{\\text{solution}}$**:
$$-0.30\\text{ MPa} > -0.50\\text{ MPa} \\implies \\Psi_{\\text{cell}} > \\Psi_{\\text{solution}}$$
Therefore water leaves the cell **by osmosis** (exosmosis)! The cell loses turgor and becomes **flaccid / plasmolysed** (until $\\Psi_{\\text{cell}}$ drops to $-0.50\\text{ MPa}$).

**Common Mistake**: Treating $-0.50$ as "larger" than $-0.30$ — remember negative numbers: **$-0.30 > -0.50$**!
`,

  'bio101-t10': `
---

## Expanded Conceptual Guide, Bond Architecture & Step-by-Step Worked Examples

### 1. The Four Macromolecules — Monomers, Bonds & Diagnostic Tests (Deep Conceptual Explanation)
All biological polymers are built by **condensation (dehydration synthesis)** — removing one $\\text{H}_2\\text{O}$ per bond — and broken down by **hydrolysis** — adding one $\\text{H}_2\\text{O}$ per bond!

| Macromolecule | Monomer | Covalent Linkage | Diagnostic Lab Test (Positive Result) |
| :--- | :--- | :--- | :--- |
| Carbohydrates | Monosaccharides | **Glycosidic** | Reducing sugars: **Benedict's** (brick-red ppt); Starch: **Iodine** (blue-black) |
| Lipids | Glycerol + fatty acids | **Ester** | **Sudan III/IV** (red layer) / Emulsion test (cloudy white) |
| Proteins | Amino acids | **Peptide** | **Biuret** (purple/violet — requires $\\ge 2$ peptide bonds!) |
| Nucleic acids | Nucleotides | **Phosphodiester** | UV absorbance at $260\\text{ nm}$ / Dische diphenylamine (DNA) |

### 2. Why Starch ($\\alpha$-1,4) Differs Completely from Cellulose ($\\beta$-1,4)
Both are pure glucose polymers — yet humans digest starch easily and cannot digest cellulose! In $\\beta$-glucose, the C1 \`-OH\` points *up*, forcing every alternate glucose monomer in cellulose to **flip $180^\\circ$**. This creates straight rigid chains cross-linked by hydrogen bonds into insoluble microfibrils, resisting human $\\alpha$-amylase.

### 3. Step-by-Step Worked Example: Condensation Water Count & Non-Reducing Sugar Test
**Problem**: (a) A polypeptide contains $120$ amino acids. How many peptide bonds and $\\text{H}_2\\text{O}$ molecules are formed?
(b) A clear solution stays **blue** with Benedict's reagent even after boiling. Explain how to test whether it contains **sucrose** (a non-reducing sugar).

#### Part (a)
Joining $n$ monomers linearly creates **$(n - 1)$** covalent linkages and releases **$(n - 1)$** water molecules:
$$120 - 1 = \\textbf{119 peptide bonds and 119 H}_2\\textbf{O molecules}$$

#### Part (b) — Non-reducing sugar protocol
1. Boil a fresh sample with **dilute $\\text{HCl}$** (hydrolyses sucrose's glycosidic bond into glucose + fructose!).
2. **Neutralise** excess acid with $\\text{NaHCO}_3$ (Benedict's requires alkaline conditions!).
3. Add Benedict's reagent and boil again: a **brick-red precipitate** confirms a non-reducing sugar was originally present!

**Common Mistake**: Reporting $120$ peptide bonds for $120$ amino acids, or forgetting to **neutralise** the HCl before re-testing with Benedict's!
`,

  'bio101-t11': `
---

## Expanded Conceptual Guide, Kinetic Derivations & Step-by-Step Worked Examples

### 1. Why Enzymes Speed Reactions Without Shifting Equilibrium (Deep Conceptual Explanation)
Enzymes lower **activation energy ($E_a$)** by stabilising the transition state (via **induced fit**). They **never** change $\\Delta G$, $\\Delta H$, or the equilibrium constant $K_{\\text{eq}}$ — they just let the system reach equilibrium thousands of times faster!

| Inhibitor Type | Where It Binds | Effect on $V_{\\max}$ | Effect on $K_m$ (apparent) | Overcome by High $[S]$? |
| :--- | :--- | :---: | :---: | :---: |
| **Competitive** | Active site | **Unchanged** | **Increases** (lower affinity) | **YES** |
| **Non-competitive** | Allosteric site | **Decreases** | **Unchanged** | **NO** |
| **Uncompetitive** | ES complex only | **Decreases** | **Decreases** | **NO** |

### 2. First-Principles Meaning of $K_m$ in Michaelis–Menten Kinetics
$$v_0 = \\frac{V_{\\max}[S]}{K_m + [S]}$$
Set $v_0 = \\frac{1}{2}V_{\\max}$:
$$\\frac{1}{2} = \\frac{[S]}{K_m + [S]} \\implies K_m + [S] = 2[S] \\implies \\mathbf{K_m = [S]}$$
Thus $K_m$ is the exact substrate concentration giving **half-maximal velocity** — a **low $K_m$** means **high enzyme–substrate affinity**!

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: An enzyme has $V_{\\max} = 100\\,\\mu\\text{mol min}^{-1}$ and $K_m = 2.0\\text{ mM}$.
(a) Calculate initial velocity $v_0$ at $[S] = 6.0\\text{ mM}$.
(b) At $[S] = 6.0\\text{ mM}$, what happens to $v_0$ if you add a **competitive** inhibitor vs. a **non-competitive** inhibitor?

**Step 1 — Substitute into Michaelis–Menten**:
$$v_0 = \\frac{100 \\times 6.0}{2.0 + 6.0} = \\frac{600}{8.0} = 75.0\\,\\mu\\text{mol min}^{-1}$$

**Step 2 — Compare inhibitor effects**:
- **Competitive inhibitor** (say apparent $K_m$ doubles to $4.0\\text{ mM}$, $V_{\\max}$ stays $100$): $v_0 = \\frac{100(6)}{4 + 6} = 60\\,\\mu\\text{mol min}^{-1}$ (can be restored close to $100$ by flooding with huge $[S]$!).
- **Non-competitive inhibitor** (say $V_{\\max}$ drops to $50$, $K_m$ stays $2.0$): $v_0 = \\frac{50(6)}{2 + 6} = 37.5\\,\\mu\\text{mol min}^{-1}$ (no amount of extra $[S]$ can exceed $50$!).

**Common Mistake**: Saying a *high* $K_m$ means high affinity — **inverted!** Low $K_m$ = tight binding (reaches half-$V_{\\max}$ with very little substrate).
`,

  'bio101-t12': `
---

## Expanded Conceptual Guide, Nutritional Classification & Step-by-Step Worked Examples

### 1. Comparing Modes of Nutrition & Energy-Carbon Classification (Deep Conceptual Explanation)
Every organism is classified along two independent axes: **energy source** (\`photo-\` light vs. \`chemo-\` chemicals) and **carbon source** (\`auto-\` $\\text{CO}_2$ vs. \`hetero-\` organic carbon):
- **Photoautotrophs**: plants, algae, cyanobacteria (sunlight + $\\text{CO}_2$).
- **Chemoautotrophs**: nitrifying bacteria (*Nitrosomonas*, *Nitrobacter*) & deep-sea vent sulfur bacteria (oxidise inorganic $\\text{NH}_3, \\text{NO}_2^-, \\text{H}_2\\text{S}$ + $\\text{CO}_2$).
- **Photoheterotrophs**: purple non-sulfur bacteria (light + organic carbon).
- **Chemoheterotrophs**: animals, fungi, most bacteria (organic compounds for both energy & carbon) — split into **holozoic** (ingest), **saprophytic** (external decay), and **parasitic** (harm living host).

### 2. Step-by-Step Worked Example: Liebig's Law & Mineral Deficiency Diagnosis
**Problem**: Maize plants in an experimental plot show severe **yellowing (chlorosis) of older lower leaves** while young upper leaves stay relatively green, plus stunted stems. Identify the deficient element and explain *why* lower leaves yellow first!

**Step 1 — Recall mobile vs. immobile plant nutrients**:
- **Nitrogen (N)** and **Magnesium (Mg)** are **phloem-mobile**: when scarce, the plant rescues N/Mg from older leaves and ships it to growing young tips $\\implies$ **older leaves show chlorosis first!**
- **Iron (Fe)** and **Calcium (Ca)** are **immobile**: deficiency hits **young top leaves/buds first**.

**Step 2 — Distinguish N vs. Mg**:
Mg sits at the exact centre of every **chlorophyll porphyrin ring**, causing *interveinal* chlorosis. **N** is required for chlorophyll *and* amino acids/proteins, causing **uniform yellowing + severe stunting**.
**Conclusion**: Primary deficiency is **Nitrogen (N)** (verify with nitrate fertiliser or leaf-tissue test!).

**Common Mistake**: Naming **iron** when *older lower leaves* yellow first — iron is immobile so its deficiency always hits the **youngest** leaves first!
`,
};
