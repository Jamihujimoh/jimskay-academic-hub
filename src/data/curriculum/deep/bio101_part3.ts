import type { DeepTopicNote } from './mth101_part1';

export const BIO101_DEEP_PART3: Record<string, DeepTopicNote> = {
  'bio101-t17': {
    estimatedMinutes: 50,
    objectives: [
      'Compare Lamarckian vs. Darwinian evolution and summarise five independent lines of evidence for evolution.',
      'Apply the **Hardy–Weinberg equilibrium** equations ($p + q = 1$, $p^2 + 2pq + q^2 = 1$) to calculate allele and carrier frequencies.',
      'Distinguish allopatric vs. sympatric speciation and prezygotic vs. postzygotic isolating barriers.',
    ],
    fullNoteMarkdown: `## 1. Evidence for Evolution & Hardy–Weinberg Principle
Five major pillars: (1) **Fossil record** (transitional forms like *Tiktaalik*, *Archaeopteryx*); (2) **Comparative anatomy** (homologous & vestigial organs); (3) **Comparative embryology**; (4) **Molecular biology** (universal genetic code, cytochrome-$c$ / DNA homology); (5) **Biogeography**.

### Hardy–Weinberg Equilibrium (Null Model — No Evolution!)
$$p + q = 1, \\qquad p^2 + 2pq + q^2 = 1$$
Five strict assumptions: **large population (no genetic drift), random mating, no mutation, no gene flow/migration, no natural selection**.

## 2. Worked Examples

### Worked Example 1 — Hardy–Weinberg Carrier Frequency (Sickle-Cell / Cystic Fibrosis)
**Problem:** In a population in Hardy–Weinberg equilibrium, $1$ in $2500$ newborns exhibits a lethal autosomal recessive trait ($aa$). Compute: (a) recessive allele frequency $q$; (b) dominant allele frequency $p$; (c) frequency and expected count of **healthy carriers ($Aa$)** per $100{,}000$ births.

**Solution:**
- **(a)** Always start from the **recessive homozygote $q^2$**!
  $$q^2 = \\frac{1}{2500} = 0.0004 \\implies q = \\sqrt{0.0004} = \\mathbf{0.020}$$
- **(b)** $p = 1 - q = 1 - 0.020 = \\mathbf{0.980}$.
- **(c)** Heterozygous carrier frequency:
  $$2pq = 2(0.980)(0.020) = \\mathbf{0.0392 = 3.92\\%} \\implies \\mathbf{3920\\text{ carriers per }100{,}000!}$$
  *(Shows why recessive alleles persist invisibly inside carriers even when homozygotes are rare!)*

## 3. Common Mistakes & Exam Traps
1. **Setting $q = 1/2500$ instead of $q^2 = 1/2500$:** Always take the **square root** of the homozygous recessive *phenotype* frequency first!
2. **Saying individuals evolve:** **Populations** evolve (allele frequencies change across generations), NOT individuals!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** In a sample of $200$ beetles, $98$ are $AA$, $84$ are $Aa$, $18$ are $aa$. Find $p$ and $q$.
   - *Solution:* Total alleles $= 400$. $A = 2(98)+84 = 280 \\implies p = \\mathbf{0.70}$; $q = \\mathbf{0.30}$.`,
    keyEquations: [
      { label: 'Hardy–Weinberg Equilibrium', expression: 'p + q = 1, \\quad p^2 + 2pq + q^2 = 1' },
    ],
    examTips: [
      'Always solve for **$q = \\sqrt{\\text{recessive frequency}}$** as Step 1 of every Hardy–Weinberg question.',
    ],
  },

  'bio101-t18': {
    estimatedMinutes: 50,
    objectives: [
      'Analyse trophic energy transfer (Lindeman’s **10% rule**), ecological pyramids (numbers, biomass, energy), and biogeochemical cycles (C, N, P).',
      'Compare population growth models (exponential vs. logistic with carrying capacity $K$).',
      'Classify ecological interactions (mutualism, commensalism, parasitism, competition, predation) and primary vs. secondary succession.',
    ],
    fullNoteMarkdown: `## 1. Energy Flow & Population Growth Models
- **Gross vs. Net Primary Productivity:** $\\text{NPP} = \\text{GPP} - R$ (energy available to herbivores).
- **Lindeman’s 10% Law:** only $\\sim 10\\%$ of energy transfers to the next trophic level ($90\\%$ lost as heat/respiration/waste) — explains why food chains rarely exceed 4–5 links and why **pyramids of energy are ALWAYS upright**!
- **Exponential growth:** $\\dfrac{dN}{dt} = r_{\\max} N$ (J-curve).
- **Logistic growth:** $\\dfrac{dN}{dt} = r_{\\max} N\\left(\\dfrac{K - N}{K}\\right)$ (S-curve; max growth rate occurs at **$N = K/2$**!).

### Nitrogen Cycle Key Bacteria
| Process | Conversion | Bacteria |
| :--- | :--- | :--- |
| **Nitrogen fixation** | $\\ce{N2 -> NH3/NH4^+}$ | *Rhizobium* (legumes), *Azotobacter*, *Nostoc* |
| **Nitrification** | $\\ce{NH4^+ -> NO2^- -> NO3^-}$ | *Nitrosomonas* ($\\to \\ce{NO2^-}$), *Nitrobacter* ($\\to \\ce{NO3^-}$) |
| **Denitrification** | $\\ce{NO3^- -> N2}$ (anaerobic!) | *Pseudomonas* |

## 2. Worked Examples

### Worked Example 1 — Energy Efficiency & Logistic Harvest Quota (MSY)
**Problem:** (a) Phytoplankton fix $50{,}000\\,\\text{kJ m}^{-2}\\text{yr}^{-1}$. Assuming $10\\%$ transfer at each link, how much energy reaches a tertiary consumer (4th trophic level)? (b) A lake fish stock obeys logistic growth with $r_{\\max} = 0.40\\,\\text{yr}^{-1}$ and $K = 10{,}000$ fish. Find the **growth rate** at $N = 2000$ and the **maximum sustainable yield (MSY)** population!

**Solution:**
- **(a)** Producers ($50{,}000$) $\\to$ Primary consumers ($5{,}000$) $\\to$ Secondary ($500$) $\\to$ Tertiary consumer: **$\\mathbf{50\\,\\text{kJ m}^{-2}\\text{yr}^{-1}}$**.
- **(b)** At $N = 2000$:
  $$\\frac{dN}{dt} = (0.40)(2000)\\left(\\frac{10{,}000 - 2000}{10{,}000}\\right) = 800(0.80) = \\mathbf{640\\text{ fish yr}^{-1}}$$
  Maximum sustainable yield occurs at **$N = K/2 = 5{,}000$ fish**:
  $$\\text{MSY} = \\frac{r_{\\max} K}{4} = \\frac{(0.40)(10{,}000)}{4} = \\mathbf{1{,}000\\text{ fish yr}^{-1}}$$

## 3. Common Mistakes & Exam Traps
1. **Claiming energy cycles through ecosystems:** **Nutrients cycle** (closed loop); **energy flows linearly** (one-way, lost as heat)!
2. **Mixing up *Nitrosomonas* and *Nitrobacter*:** *Nitrosomonas* makes nitri**te** ($\\ce{NO2^-}$); *Nitrobacter* makes nitra**te** ($\\ce{NO3^-}$).

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What is **biological magnification**?
   - *Solution:* Non-biodegradable toxins (DDT, Hg) accumulate at exponentially higher concentrations at upper trophic levels.`,
    keyEquations: [
      { label: 'Net Primary Productivity', expression: '\\text{NPP} = \\text{GPP} - R' },
      { label: 'Logistic Growth Model', expression: '\\frac{dN}{dt} = r_{\\max}N\\left(\\frac{K-N}{K}\\right)' },
    ],
    examTips: [
      'Remember **MSY = $r_{\\max}K/4$ at $N = K/2$** — a favourite ecology exam calculation!',
    ],
  },

  'bio101-t19': {
    estimatedMinutes: 45,
    objectives: [
      'Compare asexual reproduction modes (binary fission, budding, fragmentation, spores, vegetative propagation) vs. sexual reproduction.',
      'Explain **alternation of generations** and double fertilisation in angiosperms ($1\\text{ sperm} + \\text{egg} \\to 2n$ zygote; $1\\text{ sperm} + 2\\text{ polar nuclei} \\to 3n$ endosperm).',
      'Compare human gametogenesis (spermatogenesis vs. oogenesis) and hormonal control of the menstrual cycle.',
    ],
    fullNoteMarkdown: `## 1. Asexual vs. Sexual Reproduction & Angiosperm Double Fertilisation
- **Asexual:** 1 parent, mitosis only, rapid, low energy, **clones** (vulnerable to environmental shifts/pathogens).
- **Sexual:** 2 parents, meiosis + fertilisation, slower, high **genetic variation** (favoured in changing environments).
- **Double fertilisation (unique to angiosperms!):**
  - Sperm 1 ($n$) + Egg ($n$) $\\to$ **Zygote ($2n$)** $\\to$ embryo.
  - Sperm 2 ($n$) + 2 Polar nuclei ($n + n$) $\\to$ **Primary Endosperm Nucleus ($3n$)** $\\to$ nutritive tissue!

### Human Menstrual Cycle Hormones
| Phase | Key Hormones | Ovarian / Uterine Event |
| :--- | :--- | :--- |
| **Follicular (Days 1–13)** | FSH $\\uparrow$, rising **Oestrogen** | Follicle matures; endometrium rebuilds |
| **Ovulation (Day 14)** | Sharp **LH surge** | Secondary oocyte released from Graafian follicle |
| **Luteal (Days 15–28)** | High **Progesterone** (corpus luteum) | Thickens/maintains endometrium; drops if no implantation |

## 2. Worked Examples

### Worked Example 1 — Ploidy Tracking in Double Fertilisation
**Problem:** A cultivated plant species has diploid root-tip cells with $2n = 28$ chromosomes. State the exact chromosome number in: (a) pollen tube nucleus; (b) synergid cell; (c) embryo; (d) endosperm; (e) seed coat (testa).

**Solution:**
- **(a) Pollen tube nucleus ($n$):** **$14$**
- **(b) Synergid cell ($n$):** **$14$**
- **(c) Embryo ($2n$):** **$28$**
- **(d) Endosperm ($3n$):** **$42$**
- **(e) Seed coat / testa ($2n$, maternal integument!):** **$28$**

## 3. Common Mistakes & Exam Traps
1. **Calling endosperm $2n$:** Angiosperm endosperm is **triploid ($3n$)**!
2. **Assuming menstruation starts because LH surges:** It starts when **progesterone & oestrogen collapse** following corpus luteum regression.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Contrast number of functional gametes per primary germ cell in spermatogenesis vs. oogenesis.
   - *Solution:* Spermatogenesis produces **$4$ functional sperm**; oogenesis produces **$1$ ovum** (+ polar bodies).`,
    keyEquations: [
      { label: 'Angiosperm Double Fertilisation', expression: 'n + n = 2n\\;(\\text{embryo}), \\quad n + n + n = 3n\\;(\\text{endosperm})' },
    ],
    examTips: [
      'Memorise the **LH surge** as the immediate endocrine trigger for ovulation on Day 14.',
    ],
  },

  'bio101-t20': {
    estimatedMinutes: 40,
    objectives: [
      'Distinguish growth (quantitative cell division/enlargement) from development (differentiation & morphogenesis).',
      'Compare **epigeal** (cotyledons pushed above soil, e.g., bean) vs. **hypogeal** (cotyledons remain below soil, e.g., maize) germination and plant growth hormones (auxins, gibberellins, cytokinins, ABA, ethylene).',
      'Compare complete vs. incomplete metamorphosis in insects.',
    ],
    fullNoteMarkdown: `## 1. Plant Hormones & Growth Curves
| Hormone | Core Physiological Effects | Agricultural / Practical Use |
| :--- | :--- | :--- |
| **Auxin (IAA)** | Cell elongation (phototropism, gravitropism), **apical dominance**, root initiation | Rooting powders, selective herbicides |
| **Gibberellins (GA)** | Stem elongation, breaks seed dormancy, stimulates $\\alpha$-amylase in barley | Seedless grapes, brewing |
| **Cytokinins** | Promotes cell division (with auxin), delays leaf senescence | Tissue culture micropropagation |
| **Abscisic Acid (ABA)** | **Dormancy**, closes stomata under drought stress | Stress-tolerance research |
| **Ethylene (gas)** | **Fruit ripening**, leaf abscission | Commercial banana ripening |

- **Sigmoid Growth Curve:** Lag phase $\\to$ Exponential (log) phase $\\to$ Deceleration $\\to$ Stationary plateau.
- **Insect metamorphosis:** *Incomplete (hemimetabolous)*: Egg $\\to$ Nymph $\\to$ Adult (grasshopper); *Complete (holometabolous)*: Egg $\\to$ Larva $\\to$ **Pupa** $\\to$ Adult (butterfly, housefly).

## 2. Worked Examples

### Worked Example 1 — Auxin Differential Growth in Phototropism
**Problem:** Explain step-by-step why a unilateral blue light beam causes a coleoptile shoot to bend **toward** the light while a root bends **away** from gravity.

**Solution:**
1. Phototropin receptors in the shoot tip sense unilateral blue light.
2. **Auxin (IAA)** migrates laterally toward the **shaded side** of the shoot.
3. Higher auxin concentration stimulates **proton pumps ($\\ce{H^+}$-ATPase)** to acidify cell walls (acid-growth hypothesis), activating expansins so shaded cells elongate **faster** than lit cells → shoot bends **toward light** (positive phototropism).
4. In **roots**, high auxin **inhibits** elongation (different sensitivity threshold!), so the lower side grows slower → root bends **downward** (positive gravitropism).

## 3. Common Mistakes & Exam Traps
1. **Claiming auxin moves to the *lit* side:** Auxin accumulates on the **shaded side**!
2. **Thinking complete metamorphosis lacks a pupa:** Only *incomplete* lacks a pupa!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A farmer removes apical buds from tea bushes. Predict and explain the growth response.
   - *Solution:* Eliminates **apical dominance** (removes auxin source inhibiting lateral buds), stimulating dense **lateral branching**.`,
    keyEquations: [
      { label: 'Relative Growth Rate', expression: '\\text{RGR} = \\frac{\\ln W_2 - \\ln W_1}{t_2 - t_1}' },
    ],
    examTips: [
      'Remember the classic hormone antagonism: **Gibberellin breaks** seed dormancy; **Abscisic Acid enforces** seed dormancy!',
    ],
  },

  'bio101-t21': {
    estimatedMinutes: 45,
    objectives: [
      'Compare major plant divisions (Bryophyta, Pteridophyta, Gymnosperms, Angiosperms) and monocots vs. dicots.',
      'Compare major invertebrate and vertebrate animal phyla across symmetry, coelom, segmentation, and circulatory/respiratory systems.',
    ],
    fullNoteMarkdown: `## 1. Plant Diversity Evolutionary Progression
| Group | Vascular Tissue? | Seeds? | Flowers / Fruit? | Dominant Generation | Example |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Bryophyta** | No | No (spores) | No | **Gametophyte ($n$)** | Mosses, liverworts |
| **Pteridophyta** | Yes | No (spores) | No | Sporophyte ($2n$) | Ferns (*Nephrolepis*) |
| **Gymnosperms** | Yes | **Naked seeds** | No | Sporophyte ($2n$) | Pines, cycads |
| **Angiosperms** | Yes | Enclosed in **fruit** | **Yes** | Sporophyte ($2n$) | Maize, mango, beans |

### Monocots vs. Dicots Quick Diagnostic
| Trait | Monocots (*maize, grasses*) | Dicots (*beans, hibiscus*) |
| :--- | :--- | :--- |
| Cotyledons | $1$ | $2$ |
| Leaf venation | **Parallel** | **Reticulate (net)** |
| Floral parts | Multiples of **$3$** | Multiples of **$4$ or $5$** |
| Stem vascular bundles | **Scattered** | Arranged in a **ring** |
| Root system | Fibrous | Taproot |

## 2. Worked Examples

### Worked Example 1 — Identifying Unknown Plant & Arthropod Specimens
**Problem:** A field biologist collects (a) a woody cone-bearing tree with needle leaves and exposed seeds on cone scales, and (b) a terrestrial invertebrate with $3$ body regions, $1$ pair of antennae, $3$ pairs of legs, and $2$ pairs of wings. Classify both down to Class/Division with diagnostic features.

**Solution:**
- **(a) Division Gymnosperma (Coniferophyta):** vascular xylem/phloem, needle xerophytic leaves, naked seeds (no ovary/fruit).
- **(b) Phylum Arthropoda, Class Insecta:** jointed appendages, chitinous exoskeleton, head–thorax–abdomen tagmata, 3 pairs of thoracic legs (hexapod), tracheal breathing.

## 3. Common Mistakes & Exam Traps
1. **Calling spiders insects:** Arachnids have **$4$ pairs of legs ($8$)**, $2$ body segments (cephalothorax + abdomen), and **NO antennae**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Name three unique defining traits of Phylum Chordata present in embryos of all vertebrates.
   - *Solution:* **Notochord**, **dorsal hollow nerve cord**, **pharyngeal gill slits**, and **post-anal tail**.`,
    keyEquations: [
      { label: 'Shannon Biodiversity Index', expression: "H' = -\\sum p_i\\ln p_i" },
    ],
    examTips: [
      'Always separate **species richness** (count) from **evenness** (relative abundance) when discussing biodiversity!',
    ],
  },

  'bio101-t22': {
    estimatedMinutes: 40,
    objectives: [
      'Distinguish **structural, physiological, and behavioural** adaptations with dry-land, aquatic, and predator–prey examples.',
      'Compare **directional, stabilising, and disruptive** natural selection using real trait-distribution graphs.',
      'Explain **Darwinian fitness** rigorously and evaluate antibiotic resistance as evolution in action.',
    ],
    fullNoteMarkdown: `## 1. Three Modes of Natural Selection
| Mode | Which Phenotypes Favoured? | Effect on Mean & Variance | Classic Example |
| :--- | :--- | :--- | :--- |
| **Directional** | **One extreme** | Mean **shifts**; variance narrows | Peppered moth melanism; **antibiotic resistance** |
| **Stabilising** | **Intermediate** | Mean unchanged; variance **shrinks** | Human birth weight ($\\approx 3.3\\,\\text{kg}$) |
| **Disruptive** | **Both extremes** | Mean splits (**bimodal**); speciation driver! | African seedcracker beak sizes (soft vs. hard seeds) |

## 2. Worked Examples

### Worked Example 1 — Explaining Antibiotic Resistance (NOT Individual Adaptation!)
**Problem:** A patient stops taking amoxicillin halfway through treatment after feeling better; days later, symptoms return with resistant bacteria. Explain via Darwinian natural selection (and contrast with the common Lamarckian misconception).

**Solution:**
1. **Pre-existing variation:** Random DNA mutations/plasmids already produced a tiny subpopulation of partially resistant bacteria *before* treatment began.
2. **Differential survival & reproduction:** Incomplete antibiotic dose kills susceptible bacteria while sparing the resistant mutants (**directional selection**).
3. **Descent with modification:** Resistant survivors divide rapidly in the freed niche, shifting population allele frequency dramatically.
*(**Lamarckian trap:** antibiotics do NOT "teach" or "induce" bacteria to become resistant — they **select** pre-existing mutants!)*

## 3. Common Mistakes & Exam Traps
1. **Writing "animals adapt because they *need* to survive":** Natural selection is blind sorting of **random pre-existing heritable variation** — it has zero foresight or goal!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Name two xerophytic leaf adaptations reducing transpiration in desert plants.
   - *Solution:* Thick waxy cuticle, sunken stomata, leaves reduced to spines, CAM nocturnal opening.`,
    keyEquations: [
      { label: 'Relative Fitness', expression: 'w = \\frac{\\text{Offspring of genotype}}{\\text{Max offspring of best genotype}}' },
    ],
    examTips: [
      'Always use the 4-step Darwinian template: **Variation → Selection Pressure → Differential Survival/Reproduction → Heritable Allele Shift**!',
    ],
  },

  'bio101-t23': {
    estimatedMinutes: 45,
    objectives: [
      'Contrast **negative feedback** (homeostatic stability) vs. **positive feedback** (amplification: childbirth, clotting, action potentials).',
      'Trace **thermoregulation**, **blood glucose regulation** (insulin vs. glucagon), and **nephron osmoregulation** (ADH, aldosterone, loop of Henle).',
    ],
    fullNoteMarkdown: `## 1. Feedback Control Architecture & Major Homeostatic Loops
Every homeostatic loop has 5 components: **Stimulus $\\to$ Receptor (sensor) $\\to$ Control centre (integrator) $\\to$ Effector $\\to$ Response**.

| Variable | Set Point | Receptor / Integrator | Low-Value Response | High-Value Response |
| :--- | :---: | :--- | :--- | :--- |
| **Core Body $T$** | $\\approx 37\\,^\\circ\\text{C}$ | Hypothalamus | Vasoconstriction, shivering, hair erection | Vasodilation, **sweating** (evaporative cooling) |
| **Blood Glucose** | $4 - 6\\,\\text{mM}$ | Pancreatic islets | **Glucagon** ($\\alpha$-cells) $\\to$ glycogenolysis | **Insulin** ($\\beta$-cells) $\\to$ uptake & glycogenesis |
| **Blood Water / Osmolarity** | $\\approx 290\\,\\text{mOsm}$ | Hypothalamus osmoreceptors | Low **ADH** $\\to$ dilute urine | High **ADH** $\\to$ aquaporins in collecting duct $\\to$ concentrated urine |

## 2. Worked Examples

### Worked Example 1 — Nephron Response to Severe Dehydration
**Problem:** A marathon runner loses $2.5\\,\\text{L}$ of sweat without drinking water. Trace the exact hormonal and renal cascade restoring blood osmolarity and pressure.

**Solution:**
1. Blood **osmolarity rises** ($> 295\\,\\text{mOsm}$); blood **volume/pressure drops**.
2. Hypothalamic osmoreceptors fire $\\to$ posterior pituitary secretes **ADH (vasopressin)**.
3. ADH binds V2 receptors on **collecting duct principal cells** $\\to$ inserts **aquaporin-2 channels** into the apical membrane.
4. Water follows the hypertonic medullary osmotic gradient back into blood by osmosis $\\to$ small volume of **dark, concentrated urine**; simultaneously the RAAS cascade releases **aldosterone** to reabsorb $\\ce{Na^+}$ and water!

## 3. Common Mistakes & Exam Traps
1. **Confusing glycogen, glucagon, and glucose:** *Glucose* = sugar monomer; *Glycogen* = liver/muscle storage polymer; *Glucagon* = hormone from $\\alpha$-cells raising blood glucose!
2. **Mixing up Diabetes Mellitus vs. Diabetes Insipidus:** *Mellitus* = insulin deficiency/resistance (glucose in urine); *Insipidus* = **ADH** deficiency (huge dilute urine, NO glucose!).

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Name one normal physiological example of **positive feedback**.
   - *Solution:* **Oxytocin-driven uterine contractions during childbirth** (or blood clotting cascade / neuronal $\\ce{Na^+}$ action potential depolarisation).`,
    keyEquations: [
      { label: 'Blood Glucose Equilibrium', expression: '\\text{Glycogen} \\xrightleftharpoons[\\text{Insulin}]{\\text{Glucagon}} \\text{Glucose}' },
    ],
    examTips: [
      'Always label all 5 parts of a feedback loop (**stimulus, receptor, control centre, effector, response**) on exam essays.',
    ],
  },

  'bio101-t24': {
    estimatedMinutes: 45,
    objectives: [
      'Compare structural and reproductive biology of **bacteria, archaea, fungi, protists, and viruses**.',
      'Explain **Gram staining** (Gram-positive thick peptidoglycan vs. Gram-negative thin peptidoglycan + LPS outer membrane) and bacterial growth curve phases.',
      'Evaluate beneficial roles (biotechnology, gut microbiome, food fermentation, nutrient cycling) vs. pathogenicity and Koch’s Postulates.',
    ],
    fullNoteMarkdown: `## 1. Microbial Diversity & Gram Staining Comparison
| Feature | Gram-Positive (*Staphylococcus*) | Gram-Negative (*E. coli, Salmonella*) |
| :--- | :--- | :--- |
| **Peptidoglycan layer** | **Thick** ($20 - 80\\,\\text{nm}$) | Thin ($2 - 7\\,\\text{nm}$) |
| **Outer LPS membrane** | Absent | **Present** (**endotoxin** — septic shock risk!) |
| **Gram stain colour** | **Purple / Violet** (retains crystal violet) | **Pink / Red** (takes safranin counterstain) |
| **Penicillin sensitivity** | Generally higher | Often lower (outer barrier blocks entry) |

### Bacterial Batch Growth Curve (4 Phases)
1. **Lag:** metabolic adaptation & enzyme synthesis (little division).
2. **Exponential (Log):** rapid binary fission ($N_t = N_0 2^{t/g}$).
3. **Stationary:** nutrient depletion / toxin buildup; birth rate = death rate.
4. **Death (Decline):** cell lysis exceeds division.

## 2. Worked Examples

### Worked Example 1 — Exponential Bacterial Growth & Generation Time
**Problem:** A milk culture starts with $N_0 = 500$ *Lactobacillus* cells and grows to $N_t = 1.60 \\times 10^5$ cells in $5.0\\,\\text{hours}$ during log phase. Calculate (a) the number of generations ($n$) and (b) the **generation (doubling) time ($g$)** in minutes.

**Solution:**
- **(a)** $N_t / N_0 = 160{,}000 / 500 = 320 = 2^n$:
  $$n = \\frac{\\log_{10}(320)}{\\log_{10}(2)} = \\frac{2.5051}{0.3010} = \\mathbf{8.32\\text{ generations}}$$
- **(b)** Generation time ($t = 300\\,\\text{min}$):
  $$g = \\frac{t}{n} = \\frac{300}{8.32} = \\mathbf{36.1\\,\\text{minutes}}$$

### Worked Example 2 — Koch’s Four Postulates & Exceptions
**Problem:** State Koch’s four postulates for proving a microbe causes a specific disease, and cite **two** modern exceptions where strict postulates fail.

**Solution:**
1. Microbe present in all cases of disease, absent from healthy individuals.
2. Isolated and grown in **pure culture** outside host.
3. Inoculation into healthy host reproduces the **same disease**.
4. Re-isolated from experimental host and confirmed identical.
- **Exceptions:** (a) **Asymptomatic carriers** (*Salmonella typhi*, HIV); (b) **Obligate intracellular pathogens / unculturable bacteria** (viruses, *Mycobacterium leprae*, *Treponema pallidum* cannot grow on cell-free agar!).

## 3. Common Mistakes & Exam Traps
1. **Treating viral infections with antibiotics:** Antibiotics target bacterial cell walls (peptidoglycan) or $70\\text{S}$ ribosomes — **completely ineffective against viruses**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A culture starts at $1000$ cells with $g = 20\\,\\text{min}$. How many cells exist after $2\\,\\text{hours}$?
   - *Solution:* $n = 120/20 = 6$ generations $\\implies N = 1000 \\times 2^6 = \\mathbf{64{,}000\\text{ cells}}$.`,
    keyEquations: [
      { label: 'Bacterial Log-Phase Growth', expression: 'N_t = N_0 \\cdot 2^{t/g}, \\quad n = \\frac{\\log_{10}(N_t/N_0)}{0.301}' },
    ],
    examTips: [
      'Remember **Gram-positive = Purple** (thick peptidoglycan) and **Gram-negative = Pink** (outer LPS membrane endotoxin).',
    ],
  },
};
