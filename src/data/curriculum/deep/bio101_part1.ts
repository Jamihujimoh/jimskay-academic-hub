import type { DeepTopicNote } from './mth101_part1';

export const BIO101_DEEP_PART1: Record<string, DeepTopicNote> = {
  'bio101-t01': {
    estimatedMinutes: 35,
    objectives: [
      'Define biology, map its major branches, and trace the hierarchical levels of biological organisation from atoms to the biosphere.',
      'Apply the controlled scientific method (independent, dependent, controlled variables, null vs. alternative hypotheses) to biological experiments.',
      'Calculate microscope total magnification and actual specimen size ($\\text{Image} = \\text{Actual} \\times \\text{Magnification}$).',
    ],
    fullNoteMarkdown: `## 1. Scope, Hierarchy & Branches of Biology
**Biology** is the scientific study of life—its molecular mechanisms, cellular structure, metabolism, heredity, diversity, evolution, and ecological interactions. Biological systems exhibit **emergent properties** at each level:
$$\\text{Subatomic} \\to \\text{Atoms} \\to \\text{Biomolecules} \\to \\text{Organelles} \\to \\mathbf{\\text{Cell}} \\to \\text{Tissue} \\to \\text{Organ} \\to \\text{Organ System} \\to \\text{Organism} \\to \\text{Population} \\to \\text{Community} \\to \\text{Ecosystem} \\to \\text{Biosphere}$$

| Branch | Focus Area | Practical Significance |
| :--- | :--- | :--- |
| **Cytology / Cell Biology** | Cell ultrastructure, organelles, transport | Cancer research, stem-cell therapy |
| **Genetics & Molecular Biology** | DNA, RNA, gene expression, inheritance | Crop breeding, genetic diagnostics, CRISPR |
| **Microbiology** | Bacteria, fungi, archaea, viruses, protists | Vaccines, antibiotics, fermentation |
| **Botany & Zoology** | Plants & animals (anatomy, physiology) | Agriculture, forestry, veterinary medicine |
| **Ecology** | Organism–environment interactions, energy flow | Conservation, climate resilience |
| **Biotechnology** | Applied engineering of living systems | Insulin synthesis, biofuels, bioremediation |

## 2. Worked Examples

### Worked Example 1 — Experimental Design & Variables (Seed Germination Study)
**Problem:** A student tests whether salinity affects *Zea mays* (maize) germination by placing $50$ seeds each into $0\\%, 0.5\\%, 1.0\\%, 2.0\\%\\,\\ce{NaCl}$ solutions at $25\\,^\\circ\\text{C}$ under constant light. Identify: (a) independent, dependent, and controlled variables; (b) control group and sample-size rationale; (c) null hypothesis ($H_0$) and alternative hypothesis ($H_1$).

**Solution:**
- **(a)** *Independent variable:* $\\ce{NaCl}$ concentration. *Dependent variable:* germination percentage after $7$ days. *Controlled variables:* temperature ($25\\,^\\circ\\text{C}$), volume of solution, seed variety/age, light exposure, container type.
- **(b)** **Control group:** $0\\%\\,\\ce{NaCl}$ (distilled water baseline). **Sample size ($n=50$ per group):** reduces random genetic variation and sampling error, allowing reliable statistical testing.
- **(c)** $H_0$: *Salinity has no significant effect on maize germination rate.* $H_1$: *Increasing salinity significantly alters (decreases) maize germination rate.*

### Worked Example 2 — Microscopy Magnification & Unit Conversion
**Problem:** A student views a plant cell through a $10\\times$ eyepiece and $40\\times$ objective lens. The drawn image measures $48\\,\\text{mm}$ wide, corresponding to an apparent field width of $12\\,\\text{mm}$ on the scale bar. If total image length of the cell in a micrograph labelled $\\times 800$ is $32\\,\\text{mm}$, find the actual cell length in $\\mu\\text{m}$ and $\\text{nm}$.

**Solution:**
$$\\text{Total visual magnification} = 10 \\times 40 = \\mathbf{400\\times}$$
$$\\text{Actual size} = \\frac{\\text{Image size}}{\\text{Magnification}} = \\frac{32\\,\\text{mm}}{800} = 0.040\\,\\text{mm} = \\mathbf{40\\,\\mu\\text{m}} = \\mathbf{4.0 \\times 10^4\\,\\text{nm}}$$

## 3. Common Mistakes & Exam Traps
1. **Adding eyepiece and objective magnifications ($10 + 40 = 50\\times$):** Always **MULTIPLY** ($10 \\times 40 = 400\\times$)!
2. **Mixing $\\text{mm}, \\mu\\text{m}, \\text{nm}$:** $1\\,\\text{mm} = 10^3\\,\\mu\\text{m} = 10^6\\,\\text{nm}$.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A mitochondrion measures $2.5\\,\\mu\\text{m}$ long and appears $50\\,\\text{mm}$ long in a TEM micrograph. Compute magnification.
   - *Solution:* $M = 50{,}000\\,\\mu\\text{m} / 2.5\\,\\mu\\text{m} = \\mathbf{20{,}000\\times}$.`,
    keyEquations: [
      { label: 'Magnification Triangle', expression: 'M = \\frac{\\text{Image Size}}{\\text{Actual Size}}' },
      { label: 'Compound Microscope', expression: 'M_{\\text{total}} = M_{\\text{eyepiece}} \\times M_{\\text{objective}}' },
    ],
    examTips: [
      'Convert both image size and actual size to the **exact same unit** (usually $\\mu\\text{m}$) before dividing.',
      'Emergent properties explain why a living cell exhibits life functions that none of its individual molecules possess alone.',
    ],
  },

  'bio101-t02': {
    estimatedMinutes: 35,
    objectives: [
      'Explain all eight diagnostic characteristics of living organisms (**MRS GREN + D/C**) with plant, animal, and microbial examples.',
      'Critically evaluate borderline entities (viruses, prions, dormant seeds, fire, crystals) against biological criteria.',
    ],
    fullNoteMarkdown: `## 1. Core Characteristics of Living Organisms
| Characteristic | Biological Definition | Plant Example | Animal Example |
| :--- | :--- | :--- | :--- |
| **Movement** | Change in position or orientation | Phototropism, stomatal opening | Locomotion via muscles |
| **Respiration** | Controlled enzyme-catalysed breakdown of food to release **ATP** | Aerobic respiration in mitochondria | Glycolysis + Krebs + ETC |
| **Sensitivity (Irritability)** | Detecting & responding to internal/external stimuli | Mimosa leaf folding | Withdrawal reflex |
| **Growth & Development** | Permanent increase in dry mass/cell number + differentiation | Meristem division | Embryogenesis |
| **Reproduction** | Producing offspring (sexual or asexual) | Pollination, runners | Gametic fertilisation |
| **Excretion** | Removal of **metabolic waste** (NOT undigested faeces!) | $\\ce{O2}$ (by-product), gums, resins | Urea, $\\ce{CO2}$, water |
| **Nutrition** | Obtaining energy and raw materials | Photoautotrophy (photosynthesis) | Heterotrophy (ingestion) |
| **Homeostasis** | Maintaining constant internal environment | Transpiration cooling | Thermoregulation, osmoregulation |

## 2. Worked Examples

### Worked Example 1 — Diagnostic Case Analysis: Viruses, Fire & Dormant Seeds
**Problem:** Evaluate whether (a) a **virus (HIV/SARS-CoV-2)**, (b) a **candle flame**, and (c) a **dry dormant bean seed** should be classified as living, using at least 4 criteria each.

**Solution:**
- **(a) Virus — Obligate intracellular parasite (borderline/non-cellular):** Possesses genetic material (DNA/RNA), evolves, and replicates *only inside a host cell*. Lacks **cellular structure**, **independent metabolism/respiration**, **growth**, **excretion**, and **homeostasis**. Standard classification: **non-living outside a host; exhibits life-like replication inside**.
- **(b) Fire — Non-living:** Consumes fuel, "grows", moves, and produces waste ($\\text{CO}_2$), yet lacks **cells, DNA/heredity, regulated enzyme-mediated homeostasis, and true reproduction**.
- **(c) Dormant seed — Living (cryptobiotic state):** Possesses intact living cells, DNA, and very slow measurable **aerobic respiration**; upon imbibition of water, warmth, and $\\ce{O2}$, active growth, sensitivity, and nutrition resume immediately.

## 3. Common Mistakes & Exam Traps
1. **Confusing excretion with egestion:** Defaecation (*egestion*) removes undigested food that never entered body cells; *excretion* removes **metabolic wastes** (urea, $\\ce{CO2}$, excess salts).
2. **Equating respiration with breathing:** Breathing (*ventilation*) is physical gas exchange; *respiration* is **cellular ATP synthesis**.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Why is **dry mass** a better measure of true growth than fresh mass in plants?
   - *Solution:* Fresh mass fluctuates drastically with temporary water uptake/loss, whereas dry mass measures actual organic biomass synthesised.`,
    keyEquations: [
      { label: 'Anabolic / Catabolic Balance', expression: '\\text{Net Growth} \\iff \\text{Anabolism} > \\text{Catabolism}' },
    ],
    examTips: [
      'Always define *excretion* explicitly as removal of **metabolic waste products** to distinguish it from egestion.',
      'Contrast *growth* (irreversible increase in dry mass/cell number) with crystal accretion (external layering, non-living).',
    ],
  },

  'bio101-t03': {
    estimatedMinutes: 45,
    objectives: [
      'Compare Linnaeus’s hierarchy, Whittaker’s Five-Kingdom system, and Woese’s Three-Domain system based on 16S rRNA phylogeny.',
      'Construct and interpret dichotomous identification keys accurately.',
    ],
    fullNoteMarkdown: `## 1. Three Domains & Five-Kingdom Comparison
Woese (1990) grouped life by **ribosomal RNA (16S/18S rRNA) sequences** into three domains: **Bacteria**, **Archaea** (extremophiles, ether-linked membrane lipids, no peptidoglycan), and **Eukarya**.

| Kingdom | Domain | Cell Type | Cell Wall | Nutrition | Representative Examples |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Monera** | Bacteria / Archaea | Prokaryotic | Peptidoglycan (Bacteria) | Auto/Hetero | *E. coli*, Cyanobacteria |
| **Protista** | Eukarya | Eukaryotic (mostly unicellular) | Variable / none | Auto/Hetero | *Amoeba, Paramecium, Euglena* |
| **Fungi** | Eukarya | Eukaryotic | **Chitin** | Absorptive heterotroph | *Rhizopus, Saccharomyces*, mushrooms |
| **Plantae** | Eukarya | Eukaryotic multicellular | **Cellulose** | Photoautotroph | Mosses, ferns, conifers, flowering plants |
| **Animalia** | Eukarya | Eukaryotic multicellular | **None** | Ingestive heterotroph | Insects, fish, mammals |

## 2. Worked Examples

### Worked Example 1 — Constructing a Diagnostic Dichotomous Key
**Problem:** Build a concise, unambiguous dichotomous key separating: *Amoeba*, *Escherichia coli*, *Mucor* (bread mould), *Spirogyra*, and *Hibiscus*.

**Solution:**
- **1a.** Prokaryotic cell lacking membrane-bound nucleus → ***Escherichia coli***
- **1b.** Eukaryotic cell with true nucleus → **go to 2**
- **2a.** Unicellular, no cell wall, moves by pseudopodia → ***Amoeba***
- **2b.** Possesses rigid cell wall → **go to 3**
- **3a.** Cell wall of chitin; lacks chlorophyll (heterotrophic) → ***Mucor***
- **3b.** Cell wall of cellulose; contains chlorophyll (autotrophic) → **go to 4**
- **4a.** Filamentous green alga lacking roots, stems, flowers → ***Spirogyra***
- **4b.** Vascular flowering plant with roots, stems, leaves, flowers → ***Hibiscus***

## 3. Common Mistakes & Exam Traps
1. **Putting Fungi in Plantae:** Fungi lack chlorophyll, store **glycogen** (not starch!), and have **chitin** walls — closer evolutionarily to animals than to plants!
2. **Writing non-exclusive key couplets** ("has legs" vs "is green") — every couplet must be **mutually exclusive and observable**.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** List two molecular reasons Archaea differ from Bacteria.
   - *Solution:* Lack peptidoglycan in cell walls; possess branched **ether-linked** membrane lipids (vs. ester-linked in Bacteria/Eukarya) and distinct 16S rRNA sequences.`,
    keyEquations: [
      { label: 'Taxonomic Hierarchy', expression: '\\text{Domain} > \\text{Kingdom} > \\text{Phylum} > \\text{Class} > \\text{Order} > \\text{Family} > \\text{Genus} > \\text{Species}' },
    ],
    examTips: [
      'Memorise the exact cell-wall polymers: **Peptidoglycan** (Bacteria), **Chitin** (Fungi), **Cellulose** (Plants), **None** (Animals).',
    ],
  },

  'bio101-t04': {
    estimatedMinutes: 35,
    objectives: [
      'Apply all ICZN/ICN rules of binomial nomenclature correctly (capitalisation, italics/underlining, authority citation).',
      'Distinguish homology (divergent evolution) from analogy (convergent evolution) and explain cladistics (monophyletic vs. paraphyletic taxa).',
    ],
    fullNoteMarkdown: `## 1. Rules of Binomial Nomenclature (Linnaeus)
1. Every species gets a unique **two-part Latinised name**: *Genus species* (e.g., *Homo sapiens*, *Zea mays*, *Mangifera indica*).
2. **Genus** begins with a **CAPITAL** letter; **specific epithet** is always **lowercase** (even if named after a person or place!).
3. **Printed:** *italicised*. **Handwritten:** underlined **separately** (never one continuous line!).
4. After first mention, the genus may be abbreviated: *E. coli* (*Escherichia coli*).
5. Taxonomic authority follows unitalicised: *Homo sapiens* L. (Linnaeus).

## 2. Worked Examples

### Worked Example 1 — Error Audit of Scientific Names & Phylogenetic Grouping
**Problem:** Correct every formatting error in: (a) \`*homo Sapiens*\`; (b) \`*Mangifera Indica* linn.\`; (c) \`plasmodium Falciparum\`. Then explain why the **pentadactyl limb** (human arm, bat wing, whale flipper) is **homologous**, whereas **bird wing vs. insect wing** is **analogous**.

**Solution:**
- **(a)** *Homo sapiens* (capitalise genus, lowercase species).
- **(b)** *Mangifera indica* L. (lowercase *indica*, capital unitalicised authority).
- **(c)** *Plasmodium falciparum* (capitalise genus, lowercase species, italicise).
- **Homology:** same ancestral bone pattern (**humerus, radius, ulna, carpals, metacarpals, phalanges**) modified for different functions → **divergent evolution**.
- **Analogy:** different embryonic origins and structures (feathers/bones vs. chitinous membrane) performing the same function (flight) → **convergent evolution**.

## 3. Common Mistakes & Exam Traps
1. **Capitalising the species epithet** (*Zea Mays* ❌ → *Zea mays* ✓).
2. **Continuous underlining when handwriting:** underline Genus and species **separately**.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What is the most inclusive level shared by *Panthera leo* (lion) and *Panthera pardus* (leopard) that excludes *Felis catus*?
   - *Solution:* Genus ***Panthera*** (all three share Family Felidae).`,
    keyEquations: [
      { label: 'Valid Binomial Format', expression: '\\textit{Genus}\\;\\textit{species}\\;\\text{Author}' },
    ],
    examTips: [
      'A **valid clade (monophyletic group)** includes a common ancestor AND **all** of its descendants.',
    ],
  },

  'bio101-t05': {
    estimatedMinutes: 35,
    objectives: [
      'Trace the historical formulation of the Cell Theory (Hooke, Leeuwenhoek, Schleiden, Schwann, Virchow).',
      'State the classical and modern tenets of Cell Theory and evaluate classic exceptions (syncytia, coenocytic algae, viruses, mature RBCs).',
    ],
    fullNoteMarkdown: `## 1. Classical & Modern Cell Theory
- **Hooke (1665):** observed empty cork "cells" (plant cell walls).
- **van Leeuwenhoek (1674):** first saw living microorganisms ("animalcules").
- **Schleiden (1838) & Schwann (1839):** all plants and animals consist of cells.
- **Virchow (1855):** *Omnis cellula e cellula* — all cells arise from **pre-existing cells** by division.

**Modern Extensions:** (1) Cells contain hereditary information (**DNA**) passed during division; (2) all cells share basic chemical composition and metabolism; (3) energy flow occurs within cells.

## 2. Worked Examples

### Worked Example 1 — Critical Analysis of Exceptions to Cell Theory
**Problem:** Explain why (a) **striated skeletal muscle fibres**, (b) ***Acetabularia* / *Caulerpa* giant algae**, (c) **aseptate fungal hyphae (*Mucor*)**, and (d) **mature mammalian erythrocytes (RBCs)** challenge the strict textbook definition of a "typical uninucleate cell".

**Solution:**
- **(a) Skeletal muscle:** extremely long (**multinucleated syncytium**) formed by fusion of hundreds of myoblasts.
- **(b) Giant unicellular algae (*Acetabularia*):** single cell up to $5–10\\,\\text{cm}$ tall with differentiated "cap, stalk, rhizoid" — challenges the notion that complex form requires multicellularity.
- **(c) Aseptate hyphae:** continuous cytoplasm containing hundreds of nuclei without cross-walls (**coenocyte**).
- **(d) Mammalian RBCs:** lack nuclei and mitochondria when mature (maximising haemoglobin packing) — cannot divide independently.

## 3. Common Mistakes & Exam Traps
1. **Crediting Robert Hooke with discovering *living* cells:** Hooke saw dead cork cell walls; **van Leeuwenhoek** discovered living cells!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Who added the third classical tenet rejecting spontaneous generation of cells?
   - *Solution:* **Rudolf Virchow (1855)**.`,
    keyEquations: [
      { label: 'Core Surface-Area-to-Volume Ratio (Cube side L)', expression: '\\frac{\\text{SA}}{V} = \\frac{6L^2}{L^3} = \\frac{6}{L}' },
    ],
    examTips: [
      'Cells stay microscopic because as radius doubles, volume grows $8\\times$ while surface area grows only $4\\times$ — limiting diffusion supply!',
    ],
  },

  'bio101-t06': {
    estimatedMinutes: 45,
    objectives: [
      'Calculate surface-area-to-volume (SA:V) ratios across cell geometries and explain cellular compartmentalisation.',
      'Compare plant vs. animal cell organisation, extracellular matrices, junctions (tight, desmosomes, gap, plasmodesmata), and specialised cell adaptations.',
    ],
    fullNoteMarkdown: `## 1. Cell Size Limits, SA:V Ratio & Plant vs. Animal Matrix
- As a spherical cell increases radius $r$, $\\dfrac{\\text{SA}}{V} = \\dfrac{4\\pi r^2}{\\frac{4}{3}\\pi r^3} = \\dfrac{3}{r}$ **falls**, starving interior metabolism of $\\ce{O2}$/nutrients unless cells divide, elongate, or fold membranes (microvilli, cristae).

| Feature | Typical Plant Cell | Typical Animal Cell |
| :--- | :--- | :--- |
| **Cell wall** | Cellulose (rigid, protects against lysis) | Absent (ECM + collagen) |
| **Plastids** | Chloroplasts, chromoplasts, amyloplasts | Absent |
| **Vacuole** | Single large **central vacuole** (turgor) | Small, temporary vacuoles |
| **Centrioles** | Absent in higher plants | Present (centrosome) |
| **Storage carbohydrate** | **Starch** | **Glycogen** |
| **Intercellular channels** | **Plasmodesmata** | **Gap junctions** |

## 2. Worked Examples

### Worked Example 1 — Quantitative SA:V Comparison (Active Metabolic Cell)
**Problem:** Compare the SA:V ratio of (a) one large cube cell ($L = 60\\,\\mu\\text{m}$) versus (b) the exact same total volume subdivided into $216$ smaller cubes ($L = 10\\,\\mu\\text{m}$ each).

**Solution:**
- **(a) Single large cube:** $V = 60^3 = 216{,}000\\,\\mu\\text{m}^3$; $\\text{SA} = 6(60)^2 = 21{,}600\\,\\mu\\text{m}^2$; **$\\text{SA}:V = 0.10\\,\\mu\\text{m}^{-1}$**.
- **(b) $216$ small cubes:** Total $V = 216 \\times 10^3 = 216{,}000\\,\\mu\\text{m}^3$ (identical!). Total $\\text{SA} = 216 \\times 6(10)^2 = 129{,}600\\,\\mu\\text{m}^2$; **$\\text{SA}:V = 0.60\\,\\mu\\text{m}^{-1}$** (**$6\\times$ greater exchange surface**!).

## 3. Common Mistakes & Exam Traps
1. **Saying animal cells do not have vacuoles:** Animal cells DO have small vacuoles (e.g., phagocytic vacuoles, contractile vacuoles in protists); they simply lack a large central permanent sap vacuole.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Name two animal cell adaptations that dramatically expand SA:V for absorption or gas exchange.
   - *Solution:* **Microvilli** (intestinal epithelium) and **biconcave disc shape** (erythrocytes).`,
    keyEquations: [
      { label: 'Spherical SA:V Ratio', expression: '\\frac{\\text{SA}}{V} = \\frac{3}{r}' },
    ],
    examTips: [
      'When asked to explain tissue organisation, link structure → organelle density → physiological function (e.g., palisade mesophyll packed with chloroplasts).',
    ],
  },

  'bio101-t07': {
    estimatedMinutes: 45,
    objectives: [
      'Contrast prokaryotic and eukaryotic cells comprehensively across DNA, ribosomes, organelles, division, and cell walls.',
      'Explain the **Endosymbiotic Theory** (Margulis) and cite at least four independent lines of molecular/structural evidence.',
    ],
    fullNoteMarkdown: `## 1. Prokaryotic vs. Eukaryotic Comparison
| Feature | Prokaryotes (Bacteria, Archaea) | Eukaryotes (Plants, Animals, Fungi, Protists) |
| :--- | :--- | :--- |
| **Typical diameter** | $0.5 - 5\\,\\mu\\text{m}$ | $10 - 100\\,\\mu\\text{m}$ |
| **Nucleus** | **Absent** (nucleoid region, no envelope) | **Present** (double nuclear envelope + pores) |
| **DNA organisation** | Single circular, naked (no histones in Bacteria) + plasmids | Multiple linear chromosomes wound on **histones** |
| **Ribosomes** | **$70\\text{S}$** ($30\\text{S} + 50\\text{S}$) | **$80\\text{S}$** cytosol ($40\\text{S} + 60\\text{S}$); $70\\text{S}$ in mito/chloro! |
| **Membrane organelles** | Absent | ER, Golgi, mitochondria, lysosomes, plastids |
| **Cell division** | **Binary fission** (no spindle) | **Mitosis / Meiosis** (spindle fibres) |
| **Flagella** | Rotating protein hook (**flagellin**) | $9+2$ microtubule axoneme (**tubulin**), ATP-driven |

## 2. Worked Examples

### Worked Example 1 — Evaluating the Endosymbiotic Theory & Antibiotic Selectivity
**Problem:** (a) Present 5 independent lines of evidence proving mitochondria and chloroplasts evolved from engulfed ancestral prokaryotes. (b) Explain why **chloramphenicol / tetracycline** selectively kill bacteria while leaving human cytosolic translation intact — yet can cause mild bone-marrow toxicity at high doses!

**Solution:**
- **(a) Five lines of evidence:**
  1. Both possess **double membranes** (inner = ancestral bacterial plasma membrane; outer = host phagocytic vesicle).
  2. Both contain their own **circular, naked DNA** (no histones), resembling bacterial genomes.
  3. Both contain **$70\\text{S}$ ribosomes** sensitive to bacterial antibiotics.
  4. Both reproduce independently inside the cell by **binary fission**.
  5. Inner membrane cardiolipin lipids and rRNA phylogeny cluster closely with $\\alpha$-proteobacteria (mitochondria) and cyanobacteria (chloroplasts).
- **(b)** Tetracycline targets **$70\\text{S}$ ribosomes**, sparing eukaryotic cytosolic **$80\\text{S}$** ribosomes — however, because **human mitochondria still contain $70\\text{S}$ ribosomes**, prolonged high-dose therapy can mildly suppress mitochondrial protein synthesis in rapidly dividing marrow cells!

## 3. Common Mistakes & Exam Traps
1. **Thinking prokaryotes have NO ribosomes:** Prokaryotes lack *membrane-bound* organelles, NOT ribosomes ($70\\text{S}$)!
2. **Writing $30\\text{S} + 50\\text{S} = 80\\text{S}$:** Svedberg units measure **sedimentation rate**, not mass — they are **non-additive** ($30\\text{S}+50\\text{S} = 70\\text{S}$; $40\\text{S}+60\\text{S} = 80\\text{S}$)!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A cell has $70\\text{S}$ ribosomes, circular DNA, and photosynthetic lamellae without a nucleus. Identify it.
   - *Solution:* **Cyanobacterium** (photosynthetic prokaryote).`,
    keyEquations: [
      { label: 'Ribosome Subunits (Non-Additive S)', expression: '70\\text{S} = 30\\text{S} + 50\\text{S}, \\quad 80\\text{S} = 40\\text{S} + 60\\text{S}' },
    ],
    examTips: [
      'Always mention **double membrane, circular DNA, $70\\text{S}$ ribosomes, and binary fission** for full marks on Endosymbiotic Theory questions.',
    ],
  },

  'bio101-t08': {
    estimatedMinutes: 50,
    objectives: [
      'Relate the exact ultrastructure and biochemical function of every major eukaryotic organelle.',
      'Trace the complete **endomembrane secretory pathway** (signal peptide → RER → vesicle → cis-Golgi → trans-Golgi → exocytosis).',
      'Distinguish microtubules, microfilaments, and intermediate filaments of the cytoskeleton.',
    ],
    fullNoteMarkdown: `## 1. Master Eukaryotic Organelle Matrix
| Organelle | Key Ultrastructure | Core Biochemical Function |
| :--- | :--- | :--- |
| **Nucleus** | Double envelope + nuclear pores, nucleolus | Houses chromatin/DNA; nucleolus assembles rRNA + ribosome subunits |
| **Rough ER (RER)** | Flattened cisternae studded with $80\\text{S}$ ribosomes | Synthesis, folding, N-linked glycosylation of secretory/membrane proteins |
| **Smooth ER (SER)** | Tubular network, no ribosomes | Lipid/steroid synthesis, drug detoxification (cytochrome P450), $\\ce{Ca^{2+}}$ storage |
| **Golgi Apparatus** | Polarised stacked cisternae (*cis* $\\to$ *trans*) | Modifies, glycosylates, sorts, packages proteins into vesicles; forms lysosomes |
| **Lysosomes** | Single membrane, acidic lumen (pH $\\approx 4.5$) | Hydrolytic digestion, autophagy, phagocytosis |
| **Peroxisomes** | Single membrane, oxidative enzymes (**catalase**) | $\\beta$-oxidation of fatty acids; detoxifies $\\ce{H2O2 -> H2O + O2}$ |
| **Mitochondria** | Double membrane, folded **cristae**, matrix ($70\\text{S}$) | Aerobic respiration (Krebs, ETC, oxidative phosphorylation $\\to$ ATP) |
| **Chloroplasts** | Double membrane, **thylakoid grana**, **stroma** | Photosynthesis (light rxns in thylakoids; Calvin cycle in stroma) |

## 2. Worked Examples

### Worked Example 1 — Tracing a Secretory Protein (Insulin / Pancreatic Amylase)
**Problem:** A pulse-chase experiment labels pancreatic acinar cells with $^3\\text{H}$-leucine for $3\\,\\text{min}$, then chases with unlabelled leucine. Predict the exact chronological sequence of compartments where radioactivity peaks, and predict what happens if **brefeldin A** (blocks ER-to-Golgi vesicle budding) or a **lysosomal H⁺-ATPase inhibitor** is added.

**Solution:**
1. **Chronological sequence:**
   - **$0 - 5\\,\\text{min}$:** **RER** (ribosomes translate mRNA into ER lumen).
   - **$10 - 20\\,\\text{min}$:** **COPII transport vesicles $\\to$ *cis*-Golgi $\\to$ medial/trans-Golgi** (glycosylation & disulfide editing).
   - **$30 - 60\\,\\text{min}$:** **Secretory granules (zymogen vesicles)** migrating toward the apical plasma membrane.
   - **$> 60\\,\\text{min}$:** **Extracellular lumen** (exocytosis upon $\\ce{Ca^{2+}}$ signal).
2. **Brefeldin A:** radioactivity accumulates permanently inside the **RER** (secretion halts!).
3. **V-ATPase inhibitor:** lysosomal lumen pH rises toward $7.0$; acid hydrolases lose activity (sparing cytoplasm from self-digestion, yet accumulating undigested autophagic waste!).

## 3. Common Mistakes & Exam Traps
1. **Confusing smooth ER with rough ER:** Steroid-hormone cells (testes, adrenal cortex) are packed with **SER**; protein-secreting cells (pancreas, plasma B-cells) are packed with **RER**!
2. **Mixing up cristae vs. stroma:** Mitochondria have **cristae** (inner folds) & **matrix**; chloroplasts have **grana/thylakoids** & **stroma**.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Which cytoskeletal element forms the mitotic spindle and $9+2$ flagella axoneme?
   - *Solution:* **Microtubules** ($25\\,\\text{nm}$, hollow polymers of $\\alpha/\\beta$-tubulin).`,
    keyEquations: [
      { label: 'Catalase Detoxification', expression: '\\ce{2H2O2 ->[\\text{catalase}] 2H2O + O2}' },
    ],
    examTips: [
      'Always map the **endomembrane pathway** in exact order: Nucleus (mRNA) → RER → Transport vesicle → *cis*-Golgi → *trans*-Golgi → Secretory vesicle → Plasma membrane.',
    ],
  },
};
