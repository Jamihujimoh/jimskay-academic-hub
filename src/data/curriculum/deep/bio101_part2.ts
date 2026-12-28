import type { DeepTopicNote } from './mth101_part1';

export const BIO101_DEEP_PART2: Record<string, DeepTopicNote> = {
  'bio101-t09': {
    estimatedMinutes: 55,
    objectives: [
      'Explain the Singer–Nicolson Fluid Mosaic Model (phospholipid bilayer, cholesterol buffering, integral/peripheral proteins, glycocalyx).',
      'Compare passive transport (simple diffusion, facilitated diffusion, osmosis) vs. active transport (primary ATP pumps, secondary symport/antiport) and bulk transport.',
      'Calculate water potential ($\\Psi = \\Psi_s + \\Psi_p$) and predict plasmolysis, turgidity, crenation, and haemolysis accurately.',
    ],
    fullNoteMarkdown: `## 1. Membrane Architecture & Transport Matrix
Phospholipids are **amphipathic** (hydrophilic phosphate head + hydrophobic fatty-acid tails). **Cholesterol** acts as a **fluidity buffer** (prevents packing freeze at low $T$, restrains excess fluidity at high $T$).

| Mechanism | Energy (ATP)? | Membrane Protein? | Direction vs. Gradient | Examples |
| :--- | :---: | :---: | :--- | :--- |
| **Simple diffusion** | No | No | Down ($H\\to L$) | $\\ce{O2, CO2}$, steroids, ethanol |
| **Facilitated diffusion** | No | Yes (channel/carrier) | Down ($H\\to L$) | Glucose (GLUT), $\\ce{K^+, Cl^-}$, aquaporins |
| **Primary active** | **Yes (ATP)** | Yes (pump) | **Up ($L\\to H$)** | **$\\ce{Na^+/K^+}$-ATPase** ($3\\,\\ce{Na^+}$ out : $2\\,\\ce{K^+}$ in) |
| **Secondary active** | Indirect (ion gradient) | Yes (sym/antiporter) | Coupled | SGLT1 ($\\ce{Na^+}$/glucose gut uptake) |
| **Endo-/Exocytosis** | **Yes (ATP)** | Vesicle fusion | Bulk | Phagocytosis, neurotransmitter release |

### Water Potential Equations
$$\\Psi = \\Psi_s + \\Psi_p, \\qquad \\Psi_s = -iCRT \\quad (\\text{pure water: } \\Psi = 0;\\; \\Psi_s \\le 0\\text{ always!})$$
**Universal rule:** Water ALWAYS moves from **higher (less negative) $\\Psi$ to lower (more negative) $\\Psi$**.

## 2. Worked Examples

### Worked Example 1 — Quantitative Plant Cell Water Potential & Plasmolysis
**Problem:** A flaccid plant cell ($\\Psi_p = 0$) has internal solute potential $\\Psi_s = -0.85\\,\\text{MPa}$. It is submerged in an open beaker containing $0.20\\,\\text{M}$ sucrose ($i = 1$) at $25\\,^\\circ\\text{C}$ ($R = 0.008314\\,\\text{L MPa mol}^{-1}\\text{K}^{-1}$). Calculate: (a) beaker water potential $\\Psi_{\\text{ext}}$; (b) direction of net water flow; (c) cell pressure potential $\\Psi_p$ at equilibrium (assume $\\Psi_s$ stays $-0.85\\,\\text{MPa}$).

**Solution:**
- **(a)** Open beaker has $\\Psi_p = 0$:
  $$\\Psi_s = -iCRT = -(1)(0.20)(0.008314)(298.15) = \\mathbf{-0.496\\,\\text{MPa}}$$
  Hence $\\Psi_{\\text{ext}} = \\mathbf{-0.496\\,\\text{MPa}}$.
- **(b)** Compare: $\\Psi_{\\text{ext}} (-0.496) > \\Psi_{\\text{cell}} (-0.85)$. Water flows **INTO the cell** (cell becomes **turgid**!).
- **(c)** At equilibrium, $\\Psi_{\\text{cell}} = \\Psi_{\\text{ext}}$:
  $$-0.85 + \\Psi_p = -0.496 \\implies \\mathbf{\\Psi_p = +0.354\\,\\text{MPa}}$$ *(positive turgor pressure against the rigid cellulose wall prevents lysis!).*

### Worked Example 2 — Animal RBC vs. Plant Cell Response
**Problem:** Explain the fate of a red blood cell (RBC) vs. an onion epidermal cell placed in (a) distilled water and (b) $5\\%\\,\\ce{NaCl}$.

**Solution:**
- **(a) Hypotonic (distilled water):** RBC swells and **bursts (haemolysis)**; onion cell swells to **turgor** (protected by cellulose wall).
- **(b) Hypertonic ($5\\%\\,\\ce{NaCl}$):** RBC shrinks/wrinkles (**crenation**); onion protoplast pulls away from cell wall (**plasmolysis**).

## 3. Common Mistakes & Exam Traps
1. **Saying water moves from *more negative* to *less negative* $\\Psi$:** Pure water is $0\\,\\text{MPa}$ (highest!). Water moves from **less negative $\\to$ more negative**!
2. **Writing $2\\,\\ce{Na^+}$ out and $3\\,\\ce{K^+}$ in:** The $\\ce{Na^+/K^+}$ pump exports **$3\\,\\ce{Na^+}$** and imports **$2\\,\\ce{K^+}$** per ATP (making the pump **electrogenic**, $-1$ net charge inside!).

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Compute $\\Psi_s$ of $0.15\\,\\text{M NaCl}$ ($i=2$) at $20\\,^\\circ\\text{C}$.
   - *Solution:* $\\Psi_s = -(2)(0.15)(0.008314)(293.15) = \\mathbf{-0.731\\,\\text{MPa}}$.`,
    keyEquations: [
      { label: 'Water Potential', expression: '\\Psi = \\Psi_s + \\Psi_p, \\quad \\Psi_s = -iCRT' },
      { label: 'Sodium–Potassium Pump', expression: '3\\,\\ce{Na^+_{\\text{in}} + 2\\,K^+_{\\text{out}} + ATP -> 3\\,Na^+_{\\text{out}} + 2\\,K^+_{\\text{in}} + ADP + P_i}' },
    ],
    examTips: [
      'Always check the ionic dissociation factor $i$: sucrose/glucose = $1$, $\\ce{NaCl} = 2$, $\\ce{CaCl2} = 3$!',
      'At incipient plasmolysis, the protoplast just touches the wall and $\\Psi_p = 0$.',
    ],
  },

  'bio101-t10': {
    estimatedMinutes: 55,
    objectives: [
      'Classify carbohydrates (mono/di/polysaccharides), lipids (triglycerides, phospholipids, steroids), proteins ($1^\\circ–4^\\circ$ structure), and nucleic acids (DNA vs. RNA).',
      'Identify glycosidic, ester, peptide, and phosphodiester bonds formed by condensation and broken by hydrolysis.',
      'Interpret diagnostic biochemical food tests (Benedict’s, Iodine, Biuret, Sudan III/Emulsion).',
    ],
    fullNoteMarkdown: `## 1. Master Biomolecules Reference Table
| Class | Monomer / Subunits | Bond Type | Key Examples & Biological Roles |
| :--- | :--- | :--- | :--- |
| **Carbohydrates** | Monosaccharides ($\\ce{C_nH_{2n}O_n}$) | **Glycosidic** ($\\alpha$ or $\\beta$) | Glucose (fuel); Starch ($\\alpha$-1,4/1,6 plant store); Glycogen (animal store); Cellulose ($\\beta$-1,4 structural wall!) |
| **Lipids** | Glycerol + 3 Fatty acids (not true polymers!) | **Ester** | Triglycerides (energy dense, $38\\,\\text{kJ g}^{-1}$); Phospholipids (bilayers); Cholesterol (steroids) |
| **Proteins** | Amino acids (20 types, R-group) | **Peptide** ($-\\text{CO–NH}-$) | Enzymes, haemoglobin ($4^\\circ$), collagen, antibodies, actin/myosin |
| **Nucleic Acids** | Nucleotides (pentose + base + $\\ce{PO4^{3-}}$) | **Phosphodiester** | DNA (deoxyribose, A–T, C–G, double helix); RNA (ribose, A–U, C–G) |

### Diagnostic Biochemical Tests
| Nutrient | Reagent / Method | Positive Colour Change | Trap / Exception |
| :--- | :--- | :--- | :--- |
| **Reducing sugar** | Benedict’s + heat | Blue $\\to$ green $\\to$ **brick-red ppt** ($\\ce{Cu2O}$) | **Sucrose is NON-reducing** (must acid-hydrolyse first!) |
| **Starch** | Iodine in KI | Yellow-brown $\\to$ **blue-black** | Amylose helix traps $\\ce{I3^-}$ |
| **Protein** | Biuret ($\\ce{CuSO4 + NaOH}$) | Blue $\\to$ **violet / purple** | Detects $\\ge 2$ peptide bonds |
| **Lipid** | Ethanol emulsion / Sudan III | **Milky white emulsion** / red layer | Insoluble in water |

## 2. Worked Examples

### Worked Example 1 — DNA Base-Composition Calculation (Chargaff’s Rule)
**Problem:** A double-stranded DNA molecule contains $6000$ base pairs and **$22\\%$ Adenine (A)**. Calculate: (a) exact counts of A, T, G, C; (b) total hydrogen bonds holding the two strands together; (c) total number of phosphodiester bonds in the duplex.

**Solution:**
Total nucleotides $= 2 \\times 6000 = \\mathbf{12{,}000}$!
- **(a)** By Chargaff’s rule ($A = T$, $G = C$, $A+T+G+C = 100\\%$):
  - $A = T = 22\\% \\times 12{,}000 = \\mathbf{2640}$ each ($2640$ A–T pairs).
  - $G = C = 28\\% \\times 12{,}000 = \\mathbf{3360}$ each ($3360$ G–C pairs).
- **(b)** Hydrogen bonds (A=T has **2**, G≡C has **3**):
  $$H\\text{-bonds} = 2(2640) + 3(3360) = 5280 + 10{,}080 = \\mathbf{15{,}360}$$
- **(c)** Each linear strand of $6000$ nucleotides has $5999$ phosphodiester bonds $\\implies 2 \\times 5999 = \\mathbf{11{,}998}$ *(for a circular plasmid: $12{,}000$!)*.

### Worked Example 2 — Why Cellulose Is Indigestible While Starch Is Digested
**Problem:** Both starch (amylose) and cellulose are linear polymers of **glucose**. Explain structurally why humans digest starch easily yet cannot digest cellulose.

**Solution:**
Starch contains **$\\alpha$-1,4 glycosidic bonds** linking glucose monomers in the same orientation, producing a **loose helical coil** hydrolysed by human **amylase**. Cellulose contains **$\\beta$-1,4 glycosidic bonds** where every alternate glucose flips $180^\\circ$, forming **straight flat ribbons** cross-linked by dense inter-chain **H-bonds** into crystalline microfibrils. Humans lack the enzyme **cellulase** to cleave $\\beta$-1,4 linkages.

## 3. Common Mistakes & Exam Traps
1. **Saying sucrose gives a positive Benedict’s test:** Sucrose links C-1 of glucose to C-2 of fructose, locking both anomeric carbons — **negative** until boiled with dilute $\\ce{HCl}$ and neutralised!
2. **Confusing protein denaturation with hydrolysis:** Heat/pH breaks $2^\\circ/3^\\circ/4^\\circ$ weak bonds (**denaturation**), leaving primary peptide bonds **intact**.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** How many water molecules are released when $15$ amino acids condense into a single linear polypeptide?
   - *Solution:* $15 - 1 = \\mathbf{14\\,\\ce{H2O}}$ ($14$ peptide bonds formed).`,
    keyEquations: [
      { label: 'Chargaff’s Rule (dsDNA)', expression: 'A = T, \\quad G = C, \\quad A + G = T + C = 50\\%' },
      { label: 'Condensation Water Release', expression: 'n_{\\text{H}_2\\text{O}} = n_{\\text{monomers}} - 1 \\; (\\text{linear})' },
    ],
    examTips: [
      'Recognise the four levels of protein structure: $1^\\circ$ (peptide sequence), $2^\\circ$ ($\\alpha$-helix/$\\beta$-sheet H-bonds), $3^\\circ$ (R-group 3D fold), $4^\\circ$ (multi-subunit assembly like haemoglobin).',
    ],
  },

  'bio101-t11': {
    estimatedMinutes: 55,
    objectives: [
      'Explain enzyme catalysis via lowering activation energy ($E_a$) and compare Lock-and-Key vs. Induced-Fit models.',
      'Analyse effects of temperature, pH, substrate concentration, and enzyme concentration on reaction rate.',
      'Apply the Michaelis–Menten equation ($v = V_{\\max}[S]/(K_m + [S])$) and distinguish **competitive**, **non-competitive**, and **uncompetitive** inhibitors via $K_m$ and $V_{\\max}$.',
    ],
    fullNoteMarkdown: `## 1. Michaelis–Menten Kinetics & Inhibitor Matrix
$$v_0 = \\frac{V_{\\max}[S]}{K_m + [S]}$$
- **$V_{\\max}$:** maximum rate when all active sites are **saturated** ($V_{\\max} = k_{\\text{cat}}[E]_T$).
- **$K_m$:** substrate concentration giving $v_0 = \\frac{1}{2}V_{\\max}$ (inverse indicator of affinity: **low $K_m$ = high affinity**!).

| Inhibitor Type | Binding Site | Effect on $V_{\\max}$ | Effect on $K_m$ | Overcome by High $[S]$? |
| :--- | :--- | :---: | :---: | :---: |
| **Competitive** | Active site (resembles substrate) | **Unchanged** | **Increases** ($\\uparrow$) | **Yes** |
| **Non-competitive** | Allosteric site (binds $E$ & $ES$ equally) | **Decreases** ($\\downarrow$) | **Unchanged** | **No** |
| **Uncompetitive** | $ES$ complex only | **Decreases** ($\\downarrow$) | **Decreases** ($\\downarrow$) | **No** |

## 2. Worked Examples

### Worked Example 1 — Quantitative Michaelis–Menten & Inhibitor Diagnosis
**Problem:** An enzyme has $V_{\\max} = 120\\,\\mu\\text{mol min}^{-1}$ and $K_m = 4.0\\,\\text{mM}$. (a) Find $v_0$ at $[S] = 1.0\\,\\text{mM}$ and $[S] = 36.0\\,\\text{mM}$. (b) A drug **X** shifts measured parameters to $V_{\\max}' = 120\\,\\mu\\text{mol min}^{-1}$ and $K_m' = 12.0\\,\\text{mM}$, while drug **Y** gives $V_{\\max}'' = 60\\,\\mu\\text{mol min}^{-1}$ and $K_m'' = 4.0\\,\\text{mM}$. Classify drugs X and Y and compute $v_0$ at $[S]=4.0\\,\\text{mM}$ for both!

**Solution:**
- **(a)** No inhibitor:
  - At $[S] = 1.0\\,\\text{mM}$: $v_0 = \\dfrac{120(1.0)}{4.0 + 1.0} = \\mathbf{24.0\\,\\mu\\text{mol min}^{-1}}$ ($20\\%\\,V_{\\max}$).
  - At $[S] = 36.0\\,\\text{mM}$: $v_0 = \\dfrac{120(36.0)}{4.0 + 36.0} = \\mathbf{108.0\\,\\mu\\text{mol min}^{-1}}$ ($90\\%\\,V_{\\max}$).
- **(b)**
  - **Drug X:** $V_{\\max}$ unchanged, $K_m$ tripled ($4 \\to 12$) $\\implies$ **COMPETITIVE inhibitor**!
    At $[S]=4.0$: $v_0 = \\dfrac{120(4)}{12+4} = \\mathbf{30.0\\,\\mu\\text{mol min}^{-1}}$ (half of normal $60.0$!).
  - **Drug Y:** $V_{\\max}$ halved ($120 \\to 60$), $K_m$ unchanged $\\implies$ **NON-COMPETITIVE inhibitor**!
    At $[S]=4.0$: $v_0 = \\dfrac{60(4)}{4+4} = \\mathbf{30.0\\,\\mu\\text{mol min}^{-1}}$.
  *(Note: at $[S] = 1000\\,\\text{mM}$, Drug X approaches $120$ while Drug Y remains capped at $60$!)*

## 3. Common Mistakes & Exam Traps
1. **Saying enzymes alter $\\Delta G$ or equilibrium position:** Enzymes lower **$E_a$ ONLY** — they never change $\\Delta G$ or $K_{\\text{eq}}$.
2. **Claiming enzymes "die" at high temperature:** Enzymes are proteins, not organisms — they **denature**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** On a Lineweaver–Burk plot ($1/v$ vs $1/[S]$), what do the $y$-intercept, $x$-intercept, and slope equal?
   - *Solution:* $y$-intercept $= 1/V_{\\max}$; $x$-intercept $= -1/K_m$; slope $= K_m/V_{\\max}$.`,
    keyEquations: [
      { label: 'Michaelis–Menten', expression: 'v_0 = \\frac{V_{\\max}[S]}{K_m + [S]}' },
      { label: 'Lineweaver–Burk', expression: '\\frac{1}{v_0} = \\frac{K_m}{V_{\\max}}\\frac{1}{[S]} + \\frac{1}{V_{\\max}}' },
    ],
    examTips: [
      'Lower $K_m$ = **higher** affinity for substrate (reaches half-max velocity at a lower concentration).',
      'Always distinguish **reversible** inhibition (competitive/non-competitive) from **irreversible** covalent poisoning (e.g., cyanide, nerve agents).',
    ],
  },

  'bio101-t12': {
    estimatedMinutes: 40,
    objectives: [
      'Classify nutritional modes across energy source (photo-/chemo-) and carbon source (auto-/hetero-).',
      'Compare holozoic, saprotrophic, and parasitic heterotrophy plus essential mineral deficiency symptoms in plants ($\\ce{N, P, K, Mg, Fe}$).',
    ],
    fullNoteMarkdown: `## 1. Nutritional Modes Matrix
| Mode | Energy Source | Carbon Source | Representative Organisms |
| :--- | :--- | :--- | :--- |
| **Photoautotroph** | Sunlight | $\\ce{CO2}$ | Plants, algae, cyanobacteria |
| **Chemoautotroph** | Inorganic oxidation ($\\ce{H2S, NH3, Fe^{2+}}$) | $\\ce{CO2}$ | *Nitrosomonas*, vent archaea |
| **Photoheterotroph** | Sunlight | Organic compounds | Purple non-sulfur bacteria |
| **Chemoheterotroph** | Organic molecules | Organic compounds | Animals, fungi, most bacteria |

### Essential Plant Macronutrients & Deficiency Diagnostics
- **Nitrogen ($\\ce{N}$):** amino acids, chlorophyll, DNA → deficiency: **stunted growth + chlorosis of *older* leaves** (mobile nutrient!).
- **Magnesium ($\\ce{Mg^{2+}}$):** central atom of chlorophyll ring → **interveinal chlorosis of *older* leaves**.
- **Phosphorus ($\\ce{P}$):** ATP, phospholipids, DNA → poor root growth, **purplish-red older leaves**.
- **Potassium ($\\ce{K^+}$):** stomatal guard cells, enzyme activation → **scorched/yellow leaf margins**.
- **Iron ($\\ce{Fe}$):** cytochromes, chlorophyll synthesis → **chlorosis of *young* leaves** (immobile nutrient!).

## 2. Worked Examples

### Worked Example 1 — Diagnostic Field Mineral Deficiency & Human Digestion
**Problem:** A maize farmer observes (a) yellowing in **older lower leaves** progressing upward vs. (b) yellowing restricted to **newly emerging upper leaves**. Diagnose the mobile vs. immobile nutrient deficiency and explain the physiological translocation mechanism.

**Solution:**
- **(a) Older leaves yellow first → Nitrogen ($\\ce{N}$) or Magnesium ($\\ce{Mg}$)** (phloem-**mobile** ions! The plant rescues $\\ce{N/Mg}$ from ageing lower leaves and translocates them to growing tips).
- **(b) Young leaves yellow first → Iron ($\\ce{Fe}$) or Calcium ($\\ce{Ca}$)** (phloem-**immobile**! Young leaves cannot withdraw stored Fe from older tissue, showing immediate deficiency).

## 3. Common Mistakes & Exam Traps
1. **Confusing saprotrophs with parasites:** *Saprotrophs* secrete enzymes onto **dead** organic matter (fungi, decomposers); *parasites* feed on **living** hosts causing harm.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** List the five sequential stages of holozoic nutrition.
   - *Solution:* Ingestion → Digestion → Absorption → Assimilation → Egestion.`,
    keyEquations: [
      { label: 'Daily Energy Needs', expression: '\\text{Carbs/Proteins} \\approx 17\\,\\text{kJ g}^{-1}, \\quad \\text{Lipids} \\approx 38\\,\\text{kJ g}^{-1}' },
    ],
    examTips: [
      'Remember **mobile vs. immobile** mineral rule: deficiency shows in **older** leaves = mobile (N, P, K, Mg); **younger** leaves = immobile (Ca, Fe)!',
    ],
  },

  'bio101-t13': {
    estimatedMinutes: 60,
    objectives: [
      'Write balanced photosynthesis equation and distinguish **Light-Dependent** (thylakoid) vs. **Calvin Cycle** (stroma) reactions.',
      'Compare cyclic vs. non-cyclic photophosphorylation and track ATP/NADPH stoichiometry for 1 glucose.',
      'Compare **C3, C4 (Kranz anatomy), and CAM** photosynthetic pathways and analyse limiting factors (Blackman’s Law).',
    ],
    fullNoteMarkdown: `## 1. Two Stages of Photosynthesis
Overall balanced equation:
$$\\ce{6CO2 + 12H2O ->[\\text{light, chlorophyll}] C6H12O6 + 6O2 + 6H2O}$$
*(Note: **$\\ce{O2}$ comes entirely from photolysis of $\\ce{H2O}$**, NOT from $\\ce{CO2}$ — proven by $^{18}\\text{O}$ isotope labelling!)*

| Stage | Location | Inputs | Outputs | Key Enzymes / Complexes |
| :--- | :--- | :--- | :--- | :--- |
| **Light-Dependent (Z-scheme)** | Thylakoid membrane | Light, $\\ce{H2O}$, ADP, $\\ce{NADP^+}$ | $\\ce{O2}$, **ATP**, **NADPH** | PS II ($P_{680}$), Cyt $b_6f$, PS I ($P_{700}$), ATP synthase |
| **Calvin Cycle (Light-Indep.)** | Stroma | $\\ce{CO2}$, **ATP**, **NADPH** | G3P $\\to$ **glucose**, ADP, $\\ce{NADP^+}$ | **RuBisCO** (carbon fixation!) |

### Exact Calvin Cycle Stoichiometry (1 Glucose = 6 $\\ce{CO2}$)
- **Fixation:** $6\\,\\ce{CO2} + 6\\,\\text{RuBP} \\xrightarrow{\\text{RuBisCO}} 12\\,\\text{3-PGA}$
- **Reduction:** consumes **$12\\,\\text{ATP}$ + $12\\,\\text{NADPH}$** $\\to 12\\,\\text{G3P}$ ($2$ exit as glucose; $10$ stay!)
- **Regeneration:** consumes **$6\\,\\text{ATP}$** to regenerate $6\\,\\text{RuBP}$
- **Grand total per glucose:** **$6\\,\\ce{CO2} + 18\\,\\text{ATP} + 12\\,\\text{NADPH} \\to \\ce{C6H12O6}$**.

### C3 vs. C4 vs. CAM Comparison
| Trait | C3 (*rice, wheat*) | C4 (*maize, sugarcane*) | CAM (*pineapple, cacti*) |
| :--- | :--- | :--- | :--- |
| **First stable product** | 3-PGA (3C) | **Oxaloacetate (4C)** | Oxaloacetate / Malate (4C) |
| **CO₂ separation** | None (photorespiration loss!) | **Spatial** (Mesophyll vs. Bundle-sheath Kranz) | **Temporal** (Stomata open at **night**!) |
| **Water-use efficiency** | Low | High | **Highest** (arid deserts) |

## 2. Worked Examples

### Worked Example 1 — Isotope Tracing & Energy Budget of Calvin Cycle
**Problem:** (a) If a plant is supplied with $\\ce{C^{18}O2}$ and normal $\\ce{H2^{16}O}$, which products carry the $^{18}\\text{O}$ label? (b) How many **extra ATP** beyond non-cyclic photophosphorylation must cyclic photophosphorylation supply to synthesise **2 molecules of glucose** (assuming non-cyclic makes 1 ATP : 1 NADPH)?

**Solution:**
- **(a)** Photolysis splits **$\\ce{H2^{16}O}$**, so evolved $\\ce{O2}$ is **100% $^{16}\\text{O}_2$**! All $^{18}\\text{O}$ from $\\ce{CO2}$ appears in **glucose ($\\ce{C6H12^{18}O6}$) and metabolic $\\ce{H2^{18}O}$**.
- **(b)** For $2$ glucose molecules, the Calvin cycle needs $2(18) = \\mathbf{36\\,\\text{ATP}}$ and $2(12) = \\mathbf{24\\,\\text{NADPH}}$. Non-cyclic flow delivering $24\\,\\text{NADPH}$ provides $24\\,\\text{ATP}$, leaving a **deficit of $36 - 24 = \\mathbf{12\\,\\text{ATP}}$** supplied by **cyclic photophosphorylation** (PS I only — produces ATP, no NADPH, no $\\ce{O2}$!).

## 3. Common Mistakes & Exam Traps
1. **Saying $\\ce{O2}$ comes from splitting $\\ce{CO2}$:** It comes strictly from **photolysis of $\\ce{H2O}$** at PS II!
2. **Calling Calvin cycle the "dark reaction" implying it runs at night:** It stops rapidly in the dark because it runs out of **ATP and NADPH**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Name the first enzyme that fixes $\\ce{CO2}$ in C4 mesophyll cells and state its advantage over RuBisCO.
   - *Solution:* **PEP carboxylase** — fixes $\\ce{HCO3^-}$ with **NO affinity for $\\ce{O2}$**, eliminating photorespiration!`,
    keyEquations: [
      { label: 'Net Photosynthesis', expression: '\\ce{6CO2 + 6H2O ->[\\text{light}] C6H12O6 + 6O2}' },
      { label: 'Calvin Cycle Cost (per glucose)', expression: '6\\,\\ce{CO2} + 18\\,\\text{ATP} + 12\\,\\text{NADPH} \\to \\ce{C6H12O6}' },
    ],
    examTips: [
      'Memorise the **$18\\,\\text{ATP} + 12\\,\\text{NADPH}$** ratio — it explains why plants *require* cyclic photophosphorylation around PS I!',
    ],
  },

  'bio101-t14': {
    estimatedMinutes: 60,
    objectives: [
      'Trace all four stages of aerobic respiration (Glycolysis, Link Reaction, Krebs Cycle, Oxidative Phosphorylation) with exact locations and **ATP/NADH/FADH₂ accounting**.',
      'Calculate Respiratory Quotient ($\\text{RQ} = \\ce{CO2}/\\ce{O2}$) to identify respired substrates (carbs, lipids, proteins).',
      'Compare alcoholic vs. lactic acid fermentation and explain substrate-level vs. oxidative phosphorylation.',
    ],
    fullNoteMarkdown: `## 1. Complete Aerobic Respiration ATP Accounting (per 1 Glucose)
Modern textbook yield (using $2.5\\,\\text{ATP/NADH}$, $1.5\\,\\text{ATP/FADH}_2$; older texts use $3/2 \\to 36–38\\,\\text{ATP}$):

| Stage | Location | Direct ATP | NADH | FADH₂ | $\\ce{CO2}$ | Total ATP (Modern) |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Glycolysis** | Cytosol | $2$ (net) | $2$ | $0$ | $0$ | $2 + 2(2.5) = 7$ *(or $5$ via G3P shuttle)* |
| **Link Reaction** ($\\times 2$) | Mito. matrix | $0$ | $2$ | $0$ | $2$ | $2(2.5) = 5$ |
| **Krebs Cycle** ($\\times 2$) | Mito. matrix | $2$ (GTP) | $6$ | $2$ | $4$ | $2 + 15 + 3 = 20$ |
| **TOTAL** | — | **$4$** | **$10$** | **$2$** | **$6$** | **$\\mathbf{30 - 32\\,\\text{ATP}}$** *(classic: $36-38$)* |

### Anaerobic Fermentation (Cytosol, 2 ATP net!)
- **Alcoholic (yeast, plants):** $\\ce{C6H12O6 -> 2C2H5OH + 2CO2 + 2ATP}$
- **Lactic acid (mammalian muscle):** $\\ce{C6H12O6 -> 2CH3CH(OH)COOH + 2ATP}$
*(Sole purpose of converting pyruvate $\\to$ ethanol/lactate is to **regenerate $\\ce{NAD^+}$** so glycolysis can keep running!)*

## 2. Worked Examples

### Worked Example 1 — Respiratory Quotient (RQ) Substrate Identification
**Problem:** Calculate $\\text{RQ} = \\dfrac{\\text{moles }\\ce{CO2}\\text{ produced}}{\\text{moles }\\ce{O2}\\text{ consumed}}$ for: (a) glucose ($\\ce{C6H12O6}$); (b) tristearin fat ($\\ce{C57H110O6}$); (c) a germinating seed respiring aerobically AND anaerobically with measured $12\\,\\text{mL CO2}$ and $8\\,\\text{mL O2}$.

**Solution:**
- **(a) Glucose:** $\\ce{C6H12O6 + 6O2 -> 6CO2 + 6H2O} \\implies \\text{RQ} = 6/6 = \\mathbf{1.00}$.
- **(b) Fat (tristearin):** Balance $\\ce{2C57H110O6 + 163O2 -> 114CO2 + 110H2O}$:
  $$\\text{RQ} = \\frac{114}{163} = \\mathbf{0.70} \\quad (\\text{lipids need much more }\\ce{O2}\\text{ because they are highly reduced!})$$
- **(c) Germinating seed:** $\\text{RQ} = 12/8 = \\mathbf{1.50 > 1.0}$ $\\implies$ indicates **mixed aerobic + anaerobic (alcoholic) respiration** producing extra $\\ce{CO2}$ without consuming $\\ce{O2}$!

## 3. Common Mistakes & Exam Traps
1. **Thinking fermentation directly makes ATP:** Fermentation only regenerates **$\\ce{NAD^+}$**; the $2\\,\\text{ATP}$ come from **glycolysis**!
2. **Forgetting to double Link + Krebs per glucose:** One glucose yields **two** pyruvate molecules, so Link and Krebs spin **twice**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What is the **final electron acceptor** of the mitochondrial ETC, and what happens when cyanide blocks Complex IV?
   - *Solution:* **Molecular oxygen ($\\ce{O2}$)** forms $\\ce{H2O}$. Cyanide halts ETC flow, collapsing the proton gradient and arresting oxidative phosphorylation (fatal ATP depletion).`,
    keyEquations: [
      { label: 'Aerobic Respiration', expression: '\\ce{C6H12O6 + 6O2 -> 6CO2 + 6H2O + 30\\text{–}32\\,ATP}' },
      { label: 'Respiratory Quotient', expression: '\\text{RQ} = \\frac{\\text{Vol }\\ce{CO2}\\text{ evolved}}{\\text{Vol }\\ce{O2}\\text{ absorbed}}' },
    ],
    examTips: [
      'Memorise RQ benchmarks: **Carbohydrate = 1.0**, **Protein ≈ 0.8–0.9**, **Lipid ≈ 0.7**, **Anaerobic alcoholic = ∞**!',
    ],
  },

  'bio101-t15': {
    estimatedMinutes: 55,
    objectives: [
      'Track chromosome number ($n/2n$) and DNA content ($C/2C/4C$) across G1, S, G2, M-phase, and cytokinesis checkpoints.',
      'Compare **Mitosis** and **Meiosis I & II** side by side (synapsis, crossing over, independent assortment, daughter cell ploidy).',
      'Calculate gametic genetic combinations ($2^n$) and explain nondisjunction disorders (Down syndrome, Turner, Klinefelter).',
    ],
    fullNoteMarkdown: `## 1. Mitosis vs. Meiosis Master Table
| Feature | Mitosis | Meiosis |
| :--- | :--- | :--- |
| **Purpose** | Growth, repair, asexual reproduction | Gamete formation, **genetic variation** |
| **Divisions** | 1 | **2** (Meiosis I reductional; II equational) |
| **Daughter cells** | $2$ diploid ($2n$), **identical** | $4$ haploid ($n$), **genetically unique** |
| **Synapsis & Crossing Over** | Absent | **Prophase I** (chiasmata exchange!) |
| **Separation in Anaphase** | Sister chromatids split | Anaphase I: **homologues**; Anaphase II: **sister chromatids** |

### DNA Content ($C$) & Ploidy ($n$) Tracker (Human $2n = 46$)
- **G1:** $46$ chromosomes ($2n$), $2C$ DNA (unreplicated).
- **After S-phase / G2 / Metaphase of Mitosis:** $46$ chromosomes ($2n$), **$4C$ DNA** (each has 2 sister chromatids!).
- **End of Meiosis I:** $23$ chromosomes ($n$), **$2C$ DNA** (still replicated chromatids!).
- **End of Meiosis II:** $23$ chromosomes ($n$), **$1C$ DNA** (mature gametes!).

## 2. Worked Examples

### Worked Example 1 — Genetic Variation & Nondisjunction Calculation
**Problem:** (a) A flowering plant has diploid number $2n = 16$. Ignoring crossing over, compute: (i) chromatids at G2, (ii) chromosomes & chromatids at Metaphase II, (iii) possible unique gametes from independent assortment, and (iv) unique zygote genotypes from selfing. (b) Explain the chromosome count of gametes if **nondisjunction** occurs in **Meiosis I** vs. **Meiosis II** for humans ($2n=46$).

**Solution:**
- **(a)** Haploid $n = 8$:
  - (i) At G2: $16$ chromosomes, **$32$ chromatids**.
  - (ii) At Metaphase II: **$8$ chromosomes**, **$16$ chromatids**.
  - (iii) Independent assortment: $2^n = 2^8 = \\mathbf{256}$ unique gametes.
  - (iv) Random fertilisation: $256 \\times 256 = \\mathbf{65{,}536}$ combinations!
- **(b) Nondisjunction:**
  - **Meiosis I failure:** **ALL 4 gametes abnormal** — two with **$n+1 = 24$** and two with **$n-1 = 22$**.
  - **Meiosis II failure:** **2 normal** ($23$), **1 with $24$**, **1 with $22$**.

## 3. Common Mistakes & Exam Traps
1. **Saying chromosome number doubles in S-phase:** S-phase doubles **DNA / chromatids** ($2C \\to 4C$), NOT chromosome count (counted by **centromeres**, still $46$!).
2. **Mixing up Anaphase I and Anaphase II:** Anaphase I separates **homologous pairs**; Anaphase II separates **sister chromatids**.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Name the cell-cycle checkpoints and the key tumour suppressor mutated in $>50\\%$ of cancers.
   - *Solution:* G1/S, G2/M, and Spindle Assembly (M) checkpoints; **p53** ("guardian of the genome").`,
    keyEquations: [
      { label: 'Independent Assortment', expression: 'N_{\\text{gametes}} = 2^n \\quad (n = \\text{haploid number})' },
      { label: 'Random Fertilisation', expression: 'N_{\\text{zygotes}} = 2^n \\times 2^n = 4^n' },
    ],
    examTips: [
      'Always count **chromosomes by centromeres** and **chromatids by strands** to avoid S-phase/Meiosis I traps.',
    ],
  },

  'bio101-t16': {
    estimatedMinutes: 65,
    objectives: [
      'Solve monohybrid, dihybrid, test-cross, incomplete dominance, codominance (ABO blood group), and sex-linked (haemophilia, colour blindness) genetic crosses.',
      'Perform a **Chi-square ($\\chi^2$) goodness-of-fit test** to evaluate Mendelian ratios statistically.',
      'Apply the Central Dogma (DNA replication, transcription, translation) to convert DNA template strands into mRNA and polypeptides.',
    ],
    fullNoteMarkdown: `## 1. Mendelian Ratios & Central Dogma
- **Monohybrid $F_2$ ($Aa \\times Aa$):** $3:1$ phenotypic ($1:2:1$ genotypic).
- **Dihybrid $F_2$ ($AaBb \\times AaBb$, unlinked):** **$9:3:3:1$** phenotypic!
- **Test cross** ($AaBb \\times aabb$): **$1:1:1:1$** phenotypic (proves independent assortment).
- **Chi-square statistic:** $\\chi^2 = \\sum \\dfrac{(O - E)^2}{E}$ with degrees of freedom $df = k - 1$ (reject $H_0$ if $\\chi^2 > \\chi^2_{\\text{crit}}$ at $p = 0.05$).
- **Non-Mendelian:** *Incomplete dominance* (snapdragon $1:2:1$ red:pink:white); *Codominance* (ABO $I^A I^B$ = AB); *X-linked recessive* (males need 1 allele; carrier mothers pass to $50\\%$ of sons!).

## 2. Worked Examples

### Worked Example 1 — Dihybrid Cross + Chi-Square Goodness-of-Fit Test
**Problem:** Two doubly heterozygous pea plants ($RrYy \\times RrYy$, Round/wrinkled, Yellow/green) produce $320$ offspring: **190 Round-Yellow, 52 Round-green, 60 wrinkled-Yellow, 18 wrinkled-green**. Perform a $\\chi^2$ test against the expected $9:3:3:1$ Mendelian ratio ($df = 3$, critical $\\chi^2_{0.05} = 7.815$).

**Solution:**
Expected counts ($N = 320$, $1/16 = 20$):
| Phenotype | Observed ($O$) | Expected ($E$) | $(O-E)^2/E$ |
| :--- | :---: | :---: | :---: |
| Round–Yellow ($9/16$) | $190$ | $180$ | $(10)^2/180 = 0.556$ |
| Round–green ($3/16$) | $52$ | $60$ | $(-8)^2/60 = 1.067$ |
| wrinkled–Yellow ($3/16$) | $60$ | $60$ | $0$ |
| wrinkled–green ($1/16$) | $18$ | $20$ | $(-2)^2/20 = 0.200$ |
| **Total** | **$320$** | **$320$** | **$\\chi^2 = \\mathbf{1.823}$** |

**Decision:** Since $\\chi^2 = 1.823 < 7.815$ ($p > 0.05$), **fail to reject $H_0$**. Observed deviations are purely due to random chance — the genes assort **independently**!

### Worked Example 2 — X-Linked Haemophilia + ABO Blood Group Cross
**Problem:** A **blood-group A carrier mother** ($I^A i\\,X^H X^h$) marries a **blood-group B normal father** ($I^B i\\,X^H Y$). Calculate the probability their child is: (a) a **haemophiliac boy**; (b) **blood group O**; (c) a **blood-group O haemophiliac boy**.

**Solution:**
Since ABO (Chr 9) and haemophilia (X Chr) are unlinked, multiply probabilities!
- **(a)** $P(X^h Y) = \\frac{1}{4}$ (**$25\\%$** of all children; $50\\%$ of sons!).
- **(b)** $I^A i \\times I^B i \\to \\frac{1}{4} I^A I^B, \\frac{1}{4} I^A i, \\frac{1}{4} I^B i, \\mathbf{\\frac{1}{4} ii}$ (**$25\\%$**).
- **(c)** $P(\\text{O AND haem. boy}) = \\frac{1}{4} \\times \\frac{1}{4} = \\mathbf{\\frac{1}{16} = 6.25\\%}$.

### Worked Example 3 — Central Dogma Strand Conversion
**Problem:** Given the **DNA template strand** $3'-\\text{TAC GGA CCT ATT}-5'$, write (a) the coding strand, (b) the mRNA transcript, and (c) the anticodons & stop-signal note.

**Solution:**
- **(a) Coding strand:** $5'-\\text{ATG CCT GGA TAA}-3'$
- **(b) mRNA transcript:** $5'-\\text{AUG CCU GGA UAA}-3'$ *(Start Met–Pro–Gly–**STOP**!)*
- **(c) tRNA anticodons:** $3'-\\text{UAC}-5',\\; 3'-\\text{GGA}-5',\\; 3'-\\text{CCU}-5'$ (no tRNA binds release-factor stop codon UAA!).

## 3. Common Mistakes & Exam Traps
1. **Confusing "template" and "coding" DNA strands:** mRNA is complementary to the **template ($3'\\to 5'$)** strand and identical (except $\\text{T}\\to\\text{U}$) to the **coding ($5'\\to 3'$)** strand!
2. **Using percentages instead of raw *counts* in $\\chi^2$:** Chi-square MUST be calculated using **actual integer counts**, never percentages!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** In a test cross, $RrYy \\times rryy$ yields $42$ RY, $40$ ry, $8$ Ry, $10$ rY. Calculate the **recombination frequency / map distance (cM)**.
   - *Solution:* $\\text{RF} = (8+10)/100 \\times 100\\% = \\mathbf{18\\% = 18\\,\\text{cM}}$ (linked genes!).`,
    keyEquations: [
      { label: 'Chi-Square Test', expression: '\\chi^2 = \\sum \\frac{(O - E)^2}{E}, \\quad df = k - 1' },
      { label: 'Map Distance (Linkage)', expression: '\\text{RF} = \\frac{\\text{Recombinants}}{\\text{Total}} \\times 100\\,\\% \\; (\\text{cM})' },
    ],
    examTips: [
      'Multiply independent cross probabilities instead of drawing giant 64-box Punnett squares!',
      'Always state polarity ($5\'$ and $3\'$) on every DNA/RNA strand.',
    ],
  },
};
