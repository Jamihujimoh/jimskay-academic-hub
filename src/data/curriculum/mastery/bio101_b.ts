import type { TopicMasterySupplement } from './types';

export const BIO101_MASTERY_B: Record<string, TopicMasterySupplement> = {
  'bio101-t13': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Photosynthesis (Light vs Calvin Cycle & C3/C4/CAM)

### Complete Stage Comparison Table (Thylakoid vs Stroma!)
| Stage | Location | Inputs | Outputs | Key Enzyme / Complex |
| :--- | :--- | :--- | :--- | :--- |
| **Light-Dependent** | **Thylakoid membrane** (grana) | Light, $\\ce{H2O}$, ADP, $\\ce{NADP^+}$ | **$\\ce{O2}$**, **ATP**, **NADPH** | PS II (P680), PS I (P700), ATP synthase |
| **Calvin Cycle (Light-Indep.)** | **Stroma** | $\\ce{CO2}$, **ATP**, **NADPH** | **G3P $\\to$ Glucose**, ADP, $\\ce{NADP^+}$ | **RuBisCO** (most abundant protein on Earth!) |

- **Critical Oxygen Origin Trap:** The **$\\ce{O2}$ released** in photosynthesis comes from **PHOTOLYSIS OF $\\ce{H2O}$**, **NOT** from $\\ce{CO2}$! (Proven with $^{18}\\ce{O}$ isotope!)
- **Cyclic vs Non-Cyclic Photophosphorylation:** **Non-cyclic** uses PS II + PS I $\\to$ makes ATP + NADPH + $\\ce{O2}$. **Cyclic** uses **PS I ONLY** $\\to$ makes **ATP ONLY** (no NADPH, no $\\ce{O2}$)!
- **C3 vs C4 vs CAM:** **C4** (maize, sugarcane — tropical!) fixes $\\ce{CO2}$ first in mesophyll (PEP carboxylase $\\to$ oxaloacetate, 4C) and runs Calvin in bundle-sheath cells to prevent **photorespiration**! **CAM** (cactus, pineapple) opens stomata **AT NIGHT**!`,
  },

  'bio101-t14': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Cellular Respiration (Exact Sites, ATP Yield & Fermentation)

### Master 4-Stage Aerobic Respiration Table (Per 1 Glucose!)
| Stage | Exact Location | Main Inputs | Main Outputs | ATP (net) |
| :--- | :--- | :--- | :--- | :---: |
| **Glycolysis** | **Cytosol** (NO $\\ce{O2}$ needed!) | Glucose, 2 ATP, 2 $\\ce{NAD^+}$ | 2 Pyruvate, 2 NADH | **$2$** |
| **Link Reaction** | **Mitochondrial matrix** | 2 Pyruvate, 2 CoA | 2 Acetyl-CoA, 2 $\\ce{CO2}$, 2 NADH | $0$ |
| **Krebs (Citric Acid) Cycle** | **Mitochondrial matrix** | 2 Acetyl-CoA | 4 $\\ce{CO2}$, 6 NADH, 2 $\\ce{FADH2}$ | **$2$** |
| **ETC & Oxidative Phosphorylation** | **Inner mito. membrane (cristae)** | 10 NADH, 2 $\\ce{FADH2}$, **$\\ce{O2}$** | $\\ce{H2O}$ + **proton gradient** | **~$26–28$** (Total **~$30–32$**; older books state **36–38**!) |

- **Final Electron Acceptor Trap:** **$\\ce{O2}$** is the **final electron acceptor** in the ETC (forming $\\ce{H2O}$)! Without $\\ce{O2}$, the ETC halts $\\implies$ NADH piles up $\\implies$ Link & Krebs halt $\\implies$ cell switches to **fermentation** to regenerate **$\\ce{NAD^+}$**!
- **Two Fermentation Pathways:** **Animals/muscles:** Pyruvate $\\to$ **Lactic acid** (NO $\\ce{CO2}$!). **Yeast/plants:** Pyruvate $\\to$ **Ethanol + $\\ce{CO2}$**!`,
  },

  'bio101-t15': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Cell Division (Mitosis vs Meiosis Master Comparison)

### Complete 10-Point Comparison Table (Guaranteed Exam Question!)
| Feature | **Mitosis** | **Meiosis** |
| :--- | :--- | :--- |
| Where it occurs | Somatic (body) cells | Germ cells (testes, ovaries, anthers, ovules) |
| Divisions | **1** | **2** (Meiosis I = reduction; Meiosis II = equational!) |
| Daughter cells | **2** diploid ($2n$), **genetically identical** | **4** haploid ($n$), **genetically unique** |
| Synapsis & **Crossing Over** | **NO** | **YES — in Prophase I (chiasmata!)** |
| Independent Assortment | NO | **YES — in Metaphase I** |
| Sister chromatids separate | Anaphase | **Anaphase II** (homologs separate in **Anaphase I**!) |

- **Cell Cycle Order:** **G1** (growth) $\\to$ **S** (**DNA replication** — chromatids double!) $\\to$ **G2** (prep) $\\to$ **M** (Mitosis: **PMAT**) $\\to$ **Cytokinesis**!
- **Plant vs Animal Cytokinesis:** Animals pinch a **cleavage furrow** (actin–myosin ring); plants build a **cell plate** from Golgi vesicles!`,
  },

  'bio101-t16': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Genetics & Heredity (Exact Ratios, Epistasis & Pedigree Clues)

### Essential Mendelian & Non-Mendelian Ratios Table
| Cross Type | Phenotypic Ratio | Quick Exam Clue |
| :--- | :---: | :--- |
| Monohybrid ($Aa \\times Aa$) | **$3 : 1$** (genotypic $1:2:1$) | Complete dominance |
| Monohybrid test cross ($Aa \\times aa$) | **$1 : 1$** | Determines unknown dominant genotype! |
| **Incomplete dominance** ($R^1R^2 \\times R^1R^2$) | **$1 : 2 : 1$** (red:pink:white!) | Intermediate blend |
| **Dihybrid** ($AaBb \\times AaBb$, unlinked!) | **$9 : 3 : 3 : 1$** | Independent assortment |
| Dihybrid test cross ($AaBb \\times aabb$) | **$1 : 1 : 1 : 1$** | Deviation = **linked genes!** |
| **Recombination Frequency** | $\\frac{\\text{recombinants}}{\\text{total}} \\times 100\\%$ | $1\\% = 1\\,\\text{centiMorgan (map unit)}$! |

### Pedigree & Sex-Linked Disease Instant Clues
- **Autosomal Recessive** (sickle cell, cystic fibrosis, albinism): **skips generations**; *two unaffected parents CAN have an affected child*!
- **X-linked Recessive** (haemophilia, red-green colour blindness): **much more common in males**; affected father **NEVER** passes it to his sons (sons get Y!) — passes to **100% of his daughters** (carriers)!
- **Sickle Cell Anaemia Molecular Clue:** Single point mutation in $\\beta$-globin gene (**GAG $\\to$ GTG** $\\implies$ **Glutamic acid $\\to$ Valine** at position 6!); heterozygotes ($Hb^A Hb^S$) show **heterozygote advantage** (resistance to severe malaria!).`,
  },

  'bio101-t17': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Evolution (Hardy–Weinberg, Evidence & Speciation)

### 5 Pillars of Evidence for Evolution
1. **Fossil record** (transitional forms like *Archaeopteryx*, *Tiktaalik*).
2. **Comparative anatomy:** **Homologous** structures (*same ancestry, different function* — human arm, bat wing, whale flipper = divergent evolution!) vs **Analogous** structures (*different ancestry, same function* — bird wing, insect wing = convergent evolution!).
3. **Vestigial organs** (human appendix, whale pelvic bone).
4. **Molecular biology** (DNA/amino acid sequence similarity — cytochrome $c$!).
5. **Comparative embryology** & **Biogeography** (Darwin's finches).
- **Hardy–Weinberg Equilibrium:** $p + q = 1$ and **$p^2 + 2pq + q^2 = 1$**! *(Clue: ALWAYS find **$q = \\sqrt{q^2}$** from the **recessive phenotype** FIRST — never guess $p$ directly!)*`,
  },

  'bio101-t18': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Ecology & Ecosystems (Energy Pyramids, Cycles & Succession)

### High-Yield Ecology Clues
- **10% Energy Rule:** Only ~**$10\\%$** of energy transfers from one trophic level to the next (90% lost as heat, movement, waste!). That is why food chains rarely exceed **4–5 trophic levels** and **pyramids of energy are ALWAYS upright** (never inverted!).
- **Nitrogen Cycle Bacteria (Exam Favorite!):**
  - **Nitrogen fixation:** $\\ce{N2} \\to \\ce{NH3/NH4^+}$ (*Rhizobium* in legume root nodules, *Azotobacter*, lightning).
  - **Nitrification:** $\\ce{NH4^+} \\xrightarrow{\\text{Nitrosomonas}} \\ce{NO2^-} \\xrightarrow{\\text{Nitrobacter}} \\ce{NO3^-}$ (plants absorb $\\ce{NO3^-}$!).
  - **Denitrification:** $\\ce{NO3^-} \\to \\ce{N2}$ (*Pseudomonas* — anaerobic waterlogged soil!).
- **Primary vs Secondary Succession:** **Primary** starts on **bare rock/no soil** (lichens = pioneer species!). **Secondary** starts where **soil already exists** (after fire/farming — much faster!).`,
  },

  'bio101-t19': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Reproduction in Living Organisms (Asexual, Sexual & Double Fertilization)

### Flowering Plant Double Fertilization Clue (Unique to Angiosperms!)
A pollen grain delivers **2 sperm nuclei** via the pollen tube:
1. Sperm #1 ($n$) + **Egg cell** ($n$) $\\to$ **Zygote ($2n$)** $\\to$ **Embryo**!
2. Sperm #2 ($n$) + **2 Polar nuclei** ($n + n$) $\\to$ **Primary Endosperm Nucleus ($3n$, triploid!)** $\\to$ **Endosperm** (food reserve!).
- **Pollination vs Fertilization:** Pollination = transfer of pollen (anther $\\to$ stigma); Fertilization = **fusion of haploid gametes**!
- **Asexual Methods:** Binary fission (*Amoeba*), budding (yeast, *Hydra*), fragmentation (*Spirogyra*), spore formation (fungi/ferns), vegetative propagation (tubers, rhizomes, runners, bulbs — clones!).`,
  },

  'bio101-t20': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Growth & Development (Growth Curves, Germination & Hormones)

### Sigmoid Growth Curve & Plant Hormones Table
- **4 Phases of Sigmoid (S-shaped) Growth:** **Lag** (slow prep) $\\to$ **Log / Exponential** (rapid division, no limits) $\\to$ **Decelerating** (resources shrink) $\\to$ **Stationary / Plateau** (growth $=$ death).
- **Epigeal vs Hypogeal Germination:** **Epigeal** (*cowpea/bean*): **hypocotyl** elongates, pulls **cotyledons ABOVE soil**! **Hypogeal** (*maize/pea*): **epicotyl** elongates, **cotyledons stay BELOW soil**!
- **Key Plant Hormones:** **Auxin** (phototropism, apical dominance, root formation), **Gibberellin** (stem elongation, breaks seed dormancy!), **Cytokinin** (cell division, delays leaf ageing), **Abscisic Acid (ABA)** (closes stomata under drought, maintains dormancy!), **Ethylene** (**fruit ripening** — only gaseous hormone!).`,
  },

  'bio101-t21': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Diversity of Life (Plant & Animal Phyla Quick Matrix)

### High-Yield Plant Division Clues
| Group | Vascular Tissue? | Seeds? | Flowers/Fruits? | Example |
| :--- | :---: | :---: | :---: | :--- |
| **Bryophyta** | NO | NO (spores) | NO | Mosses, liverworts |
| **Pteridophyta** | YES | NO (spores) | NO | Ferns |
| **Gymnosperms** | YES | **YES (naked!)** | NO (cones) | Pines, cycads |
| **Angiosperms** | YES | **YES (enclosed)** | **YES** | Maize (monocot), beans (dicot) |

- **Monocot vs Dicot Trap:** **Monocot** = 1 cotyledon, **parallel** venation, fibrous roots, **scattered** vascular bundles, flower parts in **3s**. **Dicot** = 2 cotyledons, **net/reticulate** venation, taproot, vascular bundles in a **ring**, flower parts in **4s or 5s**!`,
  },

  'bio101-t22': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Adaptation & Natural Selection (Types of Selection & Mimicry)

### Three Modes of Natural Selection (Graph Shape Exam Clue!)
- **Stabilizing selection:** Favours the **average/intermediate** phenotype, narrows curve (e.g. human birth weight!).
- **Directional selection:** Shifts the curve **one way** toward one extreme (e.g. antibiotic resistance in bacteria, peppered moth *Biston betularia* during industrialization!).
- **Disruptive selection:** Favours **BOTH extremes**, splits curve into two peaks (leads to speciation!).
- **Key Distinction:** **Natural selection** acts on **existing random heritable variation** — individuals do **NOT** evolve intentionally to "adapt because they need to" (that is Lamarck's rejected theory of inheritance of acquired traits!).`,
  },

  'bio101-t23': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Homeostasis (Negative vs Positive Feedback, Nephron & Thermoregulation)

### Negative vs Positive Feedback Comparison
- **Negative Feedback (stabilizes — opposes the change!):** Blood glucose (**Insulin** lowers high glucose $\\to$ glycogen; **Glucagon** raises low glucose $\\to$ glucose!), body temperature ($37^\\circ\\text{C}$), blood pH ($7.35–7.45$), osmoregulation (**ADH** increases water reabsorption in collecting duct when dehydrated!).
- **Positive Feedback (amplifies the change to completion!):** **Oxytocin** during childbirth contractions, blood clotting cascade, action potential $\\ce{Na^+}$ influx!
- **Nephron Pathway:** **Ultrafiltration** (Bowman's capsule / glomerulus) $\\to$ **Selective reabsorption** (PCT — 100% glucose & amino acids!) $\\to$ **Water/salt balance** (Loop of Henle = countercurrent multiplier!) $\\to$ **ADH-regulated collecting duct**!`,
  },

  'bio101-t24': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Microorganisms (Gram Staining, Growth Curve & Disease Control)

### Gram-Positive vs Gram-Negative Cell Walls
| Feature | **Gram-Positive (+)** | **Gram-Negative (−)** |
| :--- | :--- | :--- |
| Peptidoglycan layer | **Thick** (20–80 nm) | **Thin** (2–7 nm) |
| Outer LPS membrane | **NO** | **YES** (endotoxins — harder to treat with antibiotics!) |
| Final stain colour | **Purple / Violet** (retains crystal violet!) | **Pink / Red** (takes safranin counterstain!) |

- **Viral Replication:** **Lytic cycle** (rapid takeover $\\to$ bursts host cell) vs **Lysogenic cycle** (integrates viral DNA as *prophage* into host chromosome, dormant!).
- **Sterilization vs Disinfection vs Antisepsis:** **Sterilization** destroys **ALL** microbes including endospores (autoclave: $121^\\circ\\text{C}$, $15\\,\\text{psi}$, $15\\,\\text{min}$!). **Disinfection** kills pathogens on *inanimate surfaces*. **Antisepsis** kills/inhibits pathogens on *living skin/tissue*.`,
  },
};
