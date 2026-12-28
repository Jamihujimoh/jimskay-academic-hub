import type { TopicMasterySupplement } from './types';

export const BIO101_MASTERY_A: Record<string, TopicMasterySupplement> = {
  'bio101-t01': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Introduction to Biology (Scientific Method & Branches)

### Exam Recognition Clues: Scientific Method & Experimental Design
- **Variables Trap (Classic MCQ!):**
  - **Independent variable:** what the experimenter **changes** deliberately (plotted on the **$x$-axis**!).
  - **Dependent variable:** what is **measured** as a result (plotted on the **$y$-axis**!).
  - **Controlled variables:** held strictly constant across ALL groups so results are valid!
  - **Control group:** baseline lacking the treatment (proves the effect came from the independent variable!).
- **Theory vs Hypothesis vs Law:** A **hypothesis** is a testable tentative prediction; a **scientific theory** (Cell Theory, Evolution) is a *vastly supported explanatory framework* — **NOT** a "mere guess"!`,
  },

  'bio101-t02': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Characteristics of Living Organisms (**MR NIGER D**)

### Complete Exam Distinction Clues
- **Respiration vs Breathing:** Breathing (ventilation) is *mechanical gas exchange* at lungs; **Cellular Respiration** is the *biochemical release of ATP from glucose* inside cells (ALL living cells respire — plants too, 24/7!).
- **Excretion vs Egestion:** **Excretion** removes *metabolic waste* produced inside cells ($\\ce{CO2}$, urea, excess salts via kidneys/lungs/skin); **Egestion** removes *undigested food* (faeces) that never entered body cells!
- **Why Viruses Sit on the Borderline:** Acellular, no independent metabolism/ATP synthesis, cannot reproduce without a **living host cell**, yet possess DNA/RNA and evolve by mutation!`,
  },

  'bio101-t03': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Classification of Living Organisms (Domains & 5 Kingdoms)

### Complete 5-Kingdom Comparison Matrix (Whittaker)
| Kingdom | Cell Type | Cell Wall | Nutrition | Key Examples |
| :--- | :---: | :--- | :--- | :--- |
| **Monera** | Prokaryotic | Peptidoglycan | Auto / Hetero | Bacteria, Cyanobacteria |
| **Protista** | Eukaryotic (mostly uni) | Cellulose / None | Auto / Hetero | *Amoeba, Paramecium, Euglena, Plasmodium* |
| **Fungi** | Eukaryotic | **Chitin** | Saprotrophic / Parasitic | Yeast, *Mucor*, mushrooms, *Penicillium* |
| **Plantae** | Eukaryotic (multi) | **Cellulose** | Autotrophic (photosyn.) | Mosses, ferns, conifers, flowering plants |
| **Animalia** | Eukaryotic (multi) | **NONE** | Holozoic (hetero.) | Sponges $\\to$ insects $\\to$ mammals |

- **Taxonomic Hierarchy Mnemonic:** **D**ear **K**ing **P**hilip **C**ame **O**ver **F**or **G**ood **S**oup (**D**omain, **K**ingdom, **P**hylum/Division, **C**lass, **O**rder, **F**amily, **G**enus, **S**pecies).
- **3-Domain System (Carl Woese — based on 16S rRNA!):** **Bacteria, Archaea** (extremophiles, NO peptidoglycan!), **Eukarya**.`,
  },

  'bio101-t04': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Taxonomy & Binomial Nomenclature (Formatting & Species Concept)

### 5 Strict Binomial Rules Examiners Test (e.g. *Homo sapiens*, *Zea mays*)
1. Two words: **Genus** (first) + **specific epithet** (second).
2. **Genus ALWAYS Capitalized**; specific epithet **ALWAYS lowercase**!
3. **Italicized** in print (*Homo sapiens*), or **underlined separately** when handwritten ($\\underline{\\text{Homo}}$ $\\underline{\\text{sapiens}}$ — never one continuous line!).
4. Written in **Latin** (unchanging universal dead language!).
5. **Biological Species Concept (Mayr):** Organisms belong to the same species if they can **interbreed naturally to produce FERTILE offspring**! (Horse + donkey $\\to$ sterile mule $\\implies$ *different* species!)`,
  },

  'bio101-t05': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Cell Theory (History, Tenets & Exceptions!)

### Classic Contributors & 3+3 Tenets
- **Robert Hooke (1665):** Coined *"cell"* (saw dead cork walls).
- **Antonie van Leeuwenhoek (1674):** First saw **living** single cells ("animalcules": bacteria, protozoa, sperm).
- **Schleiden (1838, plants) + Schwann (1839, animals):** All living things are composed of cells.
- **Rudolf Virchow (1855):** *Omnis cellula e cellula* — **all cells arise from pre-existing cells**!
- **Famous Exceptions to Classical Cell Theory (Exam Favorite!):**
  1. **Striated skeletal muscle fibres** (multinucleate syncytium, very long!).
  2. **Aseptate fungal hyphae** (*Mucor* — continuous cytoplasm with many nuclei!).
  3. **Giant algae** (*Acetabularia* — huge single cell up to $10\\,\\text{cm}$!).
  4. **Viruses** (non-cellular obligate parasites).
  5. **Mature mammalian RBCs** (enucleate!).`,
  },

  'bio101-t06': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Cell Structure & Organisation (Levels & Plant vs Animal)

### Microscopy Formula & Magnification Traps!
$$\\text{Magnification} = \\frac{\\text{Image Size}}{\\text{Actual Size}} \\quad (\\mathbf{I = A \\times M})$$
- **Unit Conversion Chain:** $1\\,\\text{mm} = 1000\\,\\mu\\text{m} = 10^6\\,\\text{nm}$. **Always convert both to the SAME unit before dividing!**
- **Total Light Microscope Magnification:** $\\text{Eyepiece} \\times \\text{Objective}$ (e.g. $10\\times \\times 40\\times = 400\\times$).
- **Resolution vs Magnification:** **Resolution** is the minimum distance to distinguish two adjacent points — **TEM** (~$0.2\\,\\text{nm}$) resolves $1000\\times$ sharper than a light microscope (~$200\\,\\text{nm}$) because electrons have far shorter wavelengths!
- **Organisation Levels:** Organelle $\\to$ **Cell** $\\to$ **Tissue** (e.g. xylem, muscle) $\\to$ **Organ** (leaf, heart) $\\to$ **Organ System** (digestive) $\\to$ **Organism**.`,
  },

  'bio101-t07': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Prokaryotic vs Eukaryotic Cells (High-Yield Comparison)

### Complete 10-Point Exam Table
| Feature | Prokaryotic (Bacteria) | Eukaryotic (Animals, Plants, Fungi, Protists) |
| :--- | :--- | :--- |
| Nucleus | **NO** nuclear membrane (**nucleoid** region!) | **True nucleus** with double envelope + pores |
| DNA shape | Single **circular** chromosome (naked, no histones) + **plasmids** | Multiple **linear** chromosomes bound to **histone** proteins |
| Ribosomes | **$70\\text{S}$** (smaller) | **$80\\text{S}$** cytosolic ($70\\text{S}$ inside mitochondria/chloroplasts!) |
| Membrane-bound organelles | **NONE** (no ER, Golgi, mito, chloroplast, lysosome) | Present (ER, Golgi, mito, lysosomes, etc.) |
| Cell wall | **Peptidoglycan** (murein) | Cellulose (plants), Chitin (fungi), None (animals) |
| Cell division | **Binary fission** (no spindle!) | **Mitosis / Meiosis** |
| Flagella | Thin, **rotating** protein **flagellin** | Thick, **$9+2$ microtubule** whipping motion |

- **Endosymbiotic Theory Proof (Exam Gold!):** Mitochondria & chloroplasts have **(1) double membranes**, **(2) circular DNA**, **(3) $70\\text{S}$ ribosomes**, and **(4) divide independently by binary fission** — strong evidence they evolved from engulfed ancient prokaryotes!`,
  },

  'bio101-t08': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Cell Organelles & Their Functions (Endomembrane Pathway!)

### The Secretory Protein Assembly Line (Sequence Frequently Tested!)
**DNA (Nucleus) $\\to$ mRNA $\\to$ Ribosome on Rough ER $\\to$ Folding/Glycosylation in rER $\\to$ Transport Vesicle $\\to$ Golgi Apparatus (*cis* $\\to$ *trans* modification, sorting & packaging) $\\to$ Secretory Vesicle $\\to$ Exocytosis at Plasma Membrane!**
- **Rough ER vs Smooth ER:** **rER** has ribosomes $\\implies$ synthesizes **proteins for secretion/membranes**. **sER** lacks ribosomes $\\implies$ synthesizes **lipids, phospholipids & steroids**, detoxifies drugs (liver!), and stores $\\ce{Ca^{2+}}$ (muscle!).
- **Lysosomes (Animal cells):** Contain acidic **hydrolytic enzymes** ($\\text{pH}\\approx 5$) for **autophagy** (recycling worn organelles) and **autolysis** ("suicide bags" during programmed cell death!).
- **Peroxisomes:** Break down toxic $\\ce{H2O2}$ using **catalase** ($2\\ce{H2O2} \\to 2\\ce{H2O} + \\ce{O2}$).
- **Centrioles:** Present in animal cells (form mitotic spindle poles); **absent** in most higher plant cells!`,
  },

  'bio101-t09': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Cell Membrane & Transport Mechanisms (Tonicity & Water Potential)

### Complete Transport Comparison Table
| Mechanism | Needs ATP? | Needs Membrane Protein? | Direction vs Gradient | Example |
| :--- | :---: | :---: | :--- | :--- |
| **Simple diffusion** | NO | NO | Down (High $\\to$ Low) | $\\ce{O2, CO2}$, steroids |
| **Osmosis** | NO | Aquaporins (optional) | High $\\Psi_w \\to$ Low $\\Psi_w$ | Water entering root hair |
| **Facilitated diffusion** | NO | **YES** (channel/carrier) | Down | Glucose (GLUT), $\\ce{Na^+/K^+}$ channels |
| **Primary active transport** | **YES (ATP)** | **YES** (pump) | **UP** (Low $\\to$ High) | **$3\\ce{Na^+}$ out / $2\\ce{K^+}$ in** pump! |
| **Endo-/Exocytosis** | **YES (ATP)** | Vesicles | Bulk transport | Phagocytosis, neurotransmitter release |

### Tonicity Outcome Matrix (Guarantee 2–3 MCQ Marks!)
| Solution vs Cell | Animal Cell (RBC) | Plant Cell (has rigid wall!) |
| :--- | :--- | :--- |
| **Hypotonic** (dilute outside, higher $\\Psi_w$) | Swells & **bursts (haemolysis/lysis)** | Swells, becomes **TURGID** (wall stops bursting!) |
| **Isotonic** (equal $\\Psi_w$) | Normal shape (no net movement) | **Flaccid** (incipient) |
| **Hypertonic** (salty/concentrated outside) | Shrinks & spikes (**crenation**) | Plasma membrane pulls off wall (**PLASMOLYSIS**) |`,
  },

  'bio101-t10': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Biological Molecules (Food Tests, Bonds & Protein Structure)

### Complete Biochemical Food Test Table (Practical & CBT Staple!)
| Biomolecule | Reagent / Test | Negative Colour | **Positive Colour / Result** |
| :--- | :--- | :--- | :--- |
| **Starch** | Iodine solution ($\\ce{I2/KI}$) | Yellow-brown | **Blue-black** |
| **Reducing sugar** (glucose, maltose, lactose) | **Benedict's** + **HEAT** ($80^\\circ\\text{C}$) | Blue | **Green $\\to$ Yellow $\\to$ Brick-red ppt** |
| **Non-reducing sugar** (sucrose) | Boil with **dil. HCl**, neutralize with **$\\ce{NaHCO3}$**, then Benedict's + heat! | Blue | **Brick-red ppt** |
| **Protein** | **Biuret** ($\\ce{NaOH + CuSO4}$) | Pale blue | **Violet / Purple** |
| **Lipids** | **Ethanol emulsion** test (+ water) | Clear | **Cloudy white milky emulsion** |

- **Key Covalent Bonds to Match Correctly:** Carbohydrates = **Glycosidic bond**; Proteins = **Peptide bond**; Lipids = **Ester bond**; Nucleic acids = **Phosphodiester bond**!
- **4 Levels of Protein Structure:** Primary (amino acid sequence, *peptide bonds*) $\\to$ Secondary ($\\alpha$-helix / $\\beta$-sheet, *H-bonds between backbone*) $\\to$ Tertiary (3D fold, *R-group interactions: disulfide bridges, ionic, H-bond, hydrophobic*) $\\to$ Quaternary (**2+ polypeptide chains**, e.g. haemoglobin $\\alpha_2\\beta_2$!).`,
  },

  'bio101-t11': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Enzymes & Kinetics (Competitive vs Non-Competitive Inhibition)

### Inhibition Comparison Table (Classic Exam Graph Question!)
| Feature | **Competitive Inhibitor** | **Non-Competitive Inhibitor** |
| :--- | :--- | :--- |
| Binding site | **Active site** (mimics substrate!) | **Allosteric site** (away from active site!) |
| Effect on $V_{\\max}$ | **Unchanged** (high $[S]$ outcompetes it!) | **DECREASES** (fewer functional enzymes!) |
| Effect on $K_m$ (apparent) | **INCREASES** (lower apparent affinity) | **Unchanged** |
| Overcome by adding more $[S]$? | **YES** | **NO** |

- **Lock-and-Key vs Induced Fit:** Modern biology favours **Induced Fit** (Koshland) — active site is *flexible* and moulds tightly around the substrate, straining bonds to **lower activation energy ($E_a$)**!
- **Temperature vs pH Trap:** High temperature **permanently denatures** enzymes (breaks H-bonds/ionic bonds, altering active site). Low temperature ($0^\\circ\\text{C}$) merely **inactivates** enzymes (low KE, *reversible* when warmed!).`,
  },

  'bio101-t12': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Nutrition in Living Organisms (Autotrophic, Heterotrophic & Digestion)

### Complete Mode-of-Nutrition Classification
- **Photoautotrophs:** Light + $\\ce{CO2}$ (plants, algae, cyanobacteria).
- **Chemoautotrophs:** Inorganic chemical oxidation + $\\ce{CO2}$ (nitrifying bacteria *Nitrosomonas*, *Nitrobacter*, sulfur bacteria!).
- **Holozoic:** Ingest, digest, absorb, assimilate, egest (humans, *Amoeba*).
- **Saprotrophic:** Secrete enzymes **extracellularly** onto dead matter & absorb (fungi, decomposers).
- **Parasitic:** Feed on a **living host** causing harm (*Plasmodium*, tapeworm, *Cuscuta*/dodder!).
- **Essential Vitamins/Deficiencies Quick Hits:** Vit A (night blindness), Vit B1 (beriberi), Vit C (**scurvy**), Vit D (**rickets/osteomalacia**), Iron (anaemia), Iodine (**goitre**)!`,
  },
};
