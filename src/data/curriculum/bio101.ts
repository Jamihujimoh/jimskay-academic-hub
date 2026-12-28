import type { CourseCurriculum, TopicSlideRef } from './types';

const BIO_COMPLETE_PDF: TopicSlideRef = {
  filePath: '/uploads/BIO101/BIO 101 COMPLETE.pdf',
  label: 'BIO 101 Complete Lecture Compendium',
  kind: 'pdf',
  sourceFolder: 'BIO101',
  summary: 'Uploaded comprehensive BIO 101 textbook/lecture PDF covering foundational biology chapters.',
};

const BIO_ECOLOGY_PDF: TopicSlideRef = {
  filePath: '/uploads/BIO101/BIO 101 Introduction to Concepts of Ecology.pdf',
  label: 'BIO 101 Introduction to Concepts of Ecology',
  kind: 'pdf',
  sourceFolder: 'BIO101',
  summary: 'Dedicated lecture PDF covering ecology, ecosystems, trophic levels, and interactions.',
};

const BIO_GENERAL_PDF: TopicSlideRef = {
  filePath: '/uploads/BIO101/BIO.pdf',
  label: 'BIO 101 Supplementary Lecture Notes',
  kind: 'pdf',
  sourceFolder: 'BIO101',
  summary: 'Uploaded general BIO 101 PDF notes.',
};

export const BIO101_CURRICULUM: CourseCurriculum = {
  courseId: 'bio-101',
  courseCode: 'BIO 101',
  title: 'General Biology',
  provisionalNote: 'Provisional OAU 100-level outline (24 topics). 3 uploaded BIO 101 PDFs mapped to matching topics, expanded deeply with complete structured notes for every topic.',
  topics: [
    {
      id: 'bio101-t01',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 1,
      title: 'Introduction to Biology',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped from bundled BIO 101 PDF — expanded into a full standalone topic note.',
      estimatedMinutes: 20,
      slideRefs: [BIO_COMPLETE_PDF, BIO_GENERAL_PDF],
      objectives: ['Define biology and name its core branches.', 'Describe the scientific method in biological investigations.'],
      fullNoteMarkdown: `## 1. Scope & Branches of Biology
**Biology** (Greek *bios* = life, *logos* = study) is the scientific study of living organisms, their structure, function, origin, evolution, interactions, and distribution.

| Major Branch | Focus | Key Subfields |
| :--- | :--- | :--- |
| **Botany** | Plants | Taxonomy, plant physiology, agronomy |
| **Zoology** | Animals | Entomology, ornithology, mammalogy |
| **Microbiology** | Microscopic life | Bacteriology, virology, mycology |
| **Genetics & Molecular Bio** | Genes, DNA, RNA, heredity | Genomics, biotechnology |
| **Ecology** | Organisms & environment | Conservation, biogeochemistry |

## 2. Scientific Method in Biology
**Observation → Question → Hypothesis (testable) → Controlled Experiment (independent, dependent, controlled variables) → Data Analysis → Conclusion / Peer Review.**`,
      keyEquations: [],
      examTips: ['Always include **control group** and **replication** when explaining biological experiments.'],
    },
    {
      id: 'bio101-t02',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 2,
      title: 'Characteristics of Living Organisms',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped from bundled BIO 101 PDF — expanded into a full standalone topic note.',
      estimatedMinutes: 20,
      slideRefs: [BIO_COMPLETE_PDF],
      objectives: ['Explain all eight classic characteristics of life (MRS GREN + Adaptation/Organization).', 'Distinguish living organisms from non-living matter and viruses.'],
      fullNoteMarkdown: `## 1. Core Characteristics of Life (MR NIGER D)
1. **Movement:** active change in position or orientation (animals move whole bodies; plants show tropisms).
2. **Respiration:** enzymatic breakdown of nutrients to release usable **ATP** energy.
3. **Nutrition:** obtaining materials for energy, growth, and repair (autotrophic or heterotrophic).
4. **Irritability (Sensitivity):** detecting and responding to internal/external stimuli.
5. **Growth:** permanent increase in dry mass and cell number/size.
6. **Excretion:** removing toxic metabolic wastes (e.g., $\\ce{CO2}$, urea) — *not* egestion!
7. **Reproduction:** producing offspring (sexual or asexual) to perpetuate the species.
8. **Death & Definite Lifespan** (plus **Homeostasis**, **Cellular Organization**, and **Adaptation/Evolution**).

> **Exam Note on Viruses:** Viruses sit on the border between living and non-living — they possess nucleic acid (DNA or RNA) and evolve, but **cannot reproduce, respire, or metabolize independently** outside a host cell.`,
      keyEquations: [],
      examTips: ['Never confuse **excretion** (metabolic waste like urea/$\\ce{CO2}$) with **egestion** (undigested feces).'],
    },
    {
      id: 'bio101-t03',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 3,
      title: 'Classification of Living Organisms',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped from bundled BIO 101 PDF — expanded deeply with Domains & 5 Kingdoms table.',
      estimatedMinutes: 25,
      slideRefs: [BIO_COMPLETE_PDF],
      objectives: ['Compare Whittaker’s Five-Kingdom and Woese’s Three-Domain systems.', 'Contrast key features of Monera, Protista, Fungi, Plantae, and Animalia.'],
      fullNoteMarkdown: `## 1. Three Domains (Carl Woese) & Five Kingdoms (R.H. Whittaker)
The Three Domains are **Bacteria**, **Archaea**, and **Eukarya**. The Five-Kingdom comparison table:

| Kingdom | Cell Type | Cell Wall | Nutrition | Examples |
| :--- | :--- | :--- | :--- | :--- |
| **Monera** | Prokaryotic | Peptidoglycan (bacteria) | Auto/heterotrophic | *E. coli*, cyanobacteria |
| **Protista** | Eukaryotic (mostly unicellular) | Varied / absent | Auto/heterotrophic | *Amoeba*, *Paramecium*, *Euglena* |
| **Fungi** | Eukaryotic | **Chitin** | Heterotrophic (saprophytic/parasitic) | Mushrooms, yeast, *Rhizopus* |
| **Plantae** | Eukaryotic (multicellular) | **Cellulose** | Autotrophic (photosynthetic) | Mosses, ferns, flowering plants |
| **Animalia** | Eukaryotic (multicellular) | **None** | Heterotrophic (holozoic) | Insects, fish, mammals |`,
      keyEquations: [],
      examTips: ['Remember cell wall materials: **Bacteria = peptidoglycan**, **Fungi = chitin**, **Plants = cellulose**, **Animals = none**.'],
    },
    {
      id: 'bio101-t04',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 4,
      title: 'Taxonomy and Binomial Nomenclature',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped from bundled BIO 101 PDF — expanded with rules & taxonomic hierarchy.',
      estimatedMinutes: 20,
      slideRefs: [BIO_COMPLETE_PDF],
      objectives: ['List the taxonomic hierarchy from Domain to Species.', 'Apply Linnaeus’s binomial nomenclature rules correctly.'],
      fullNoteMarkdown: `## 1. Taxonomic Hierarchy
**Domain → Kingdom → Phylum (Division in plants) → Class → Order → Family → Genus → Species**
*(Mnemonic: **D**ear **K**ing **P**hilip **C**ame **O**ver **F**or **G**ood **S**oup.)*

## 2. Rules of Binomial Nomenclature (Carl Linnaeus)
1. Every species has a unique two-part Latinized name: **Genus + specific epithet**.
2. **Genus** starts with a **Capital letter**; **species** epithet starts with a **lowercase letter**.
3. **Italicize** when typed (*Homo sapiens*, *Zea mays*, *Plasmodium falciparum*); **underline each word separately** when handwritten.
4. A **species** consists of organisms capable of interbreeding naturally to produce **fertile offspring**.`,
      keyEquations: [],
      examTips: ['Handwritten binomial names must be **underlined separately** — not one continuous line!'],
    },
    {
      id: 'bio101-t05',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 5,
      title: 'Cell Theory',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped from bundled BIO 101 PDF — expanded with historical milestones & modern tenets.',
      estimatedMinutes: 15,
      slideRefs: [BIO_COMPLETE_PDF],
      objectives: ['State the three classical and modern tenets of Cell Theory.', 'Credit Hooke, Leeuwenhoek, Schleiden, Schwann, and Virchow accurately.'],
      fullNoteMarkdown: `## 1. Historical Contributors
- **Robert Hooke (1665):** observed cork chambers and coined the term *"cell"*.
- **Antonie van Leeuwenhoek (1670s):** first to observe living single-celled organisms (*animalcules*).
- **Matthias Schleiden (1838):** all plants are composed of cells.
- **Theodor Schwann (1839):** all animals are composed of cells.
- **Rudolf Virchow (1855):** *omnis cellula e cellula* — all cells arise from pre-existing cells.

## 2. Tenets of Modern Cell Theory
1. All living organisms consist of one or more cells.
2. The cell is the basic structural and functional unit of life.
3. All cells arise from pre-existing cells via division.
4. Cells contain hereditary information (**DNA**) passed during division.
5. All energy flow (metabolism/biochemistry) occurs within cells.`,
      keyEquations: [],
      examTips: ['Be ready to explain exceptions/borderline cases such as viruses and multinucleated muscle/hyphal cells.'],
    },
    {
      id: 'bio101-t06',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 6,
      title: 'Cell Structure and Organisation',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped from bundled BIO 101 PDF — expanded with hierarchy of biological organization.',
      estimatedMinutes: 20,
      slideRefs: [BIO_COMPLETE_PDF],
      objectives: ['Distinguish levels of organization from organelle to biosphere.', 'Compare plant and animal cell architecture.'],
      fullNoteMarkdown: `## 1. Levels of Cellular Organization
**Atoms → Biomolecules → Organelles → Cells → Tissues → Organs → Organ Systems → Organism → Population → Community → Ecosystem → Biosphere.**

## 2. Plant vs. Animal Cell Comparison
| Feature | Typical Plant Cell | Typical Animal Cell |
| :--- | :--- | :--- |
| **Cell Wall** | Present (cellulose) | Absent |
| **Shape** | Fixed, rectangular/polygonal | Irregular / flexible |
| **Chloroplasts** | Present (photosynthetic cells) | Absent |
| **Vacuole** | One large central vacuole (tonoplast) | Small, temporary vacuoles |
| **Centrioles** | Absent in higher plants | Present (microtubule organizing) |
| **Storage Carbohydrate** | **Starch** | **Glycogen** |`,
      keyEquations: [],
      examTips: ['Remember storage carbs: **Plants = starch**, **Animals & Fungi = glycogen**.'],
    },
    {
      id: 'bio101-t07',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 7,
      title: 'Prokaryotic and Eukaryotic Cells',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped from bundled BIO 101 PDF — expanded comparison table.',
      estimatedMinutes: 20,
      slideRefs: [BIO_COMPLETE_PDF],
      objectives: ['Compare prokaryotes and eukaryotes across DNA, organelles, ribosomes, size, and division.'],
      fullNoteMarkdown: `## 1. Prokaryote vs. Eukaryote Comparison
| Feature | Prokaryotes (Bacteria, Archaea) | Eukaryotes (Protists, Fungi, Plants, Animals) |
| :--- | :--- | :--- |
| **Typical Size** | $0.5$–$5\\,\\mu\\text{m}$ (smaller) | $10$–$100\\,\\mu\\text{m}$ (larger) |
| **Nucleus** | **No** membrane-bound nucleus (nucleoid region) | **True** double-membrane nucleus |
| **DNA Structure** | Circular, naked (no histones in bacteria) | Linear chromosomes wrapped in **histones** |
| **Membrane Organelles** | Absent | Present (mitochondria, ER, Golgi, etc.) |
| **Ribosomes** | **70S** (smaller) | **80S** (cytoplasm); 70S in mitochondria/chloroplasts |
| **Cell Division** | Binary fission | Mitosis and meiosis |`,
      keyEquations: [],
      examTips: ['Ribosome size **70S vs 80S** is one of the most frequent MCQ questions!'],
    },
    {
      id: 'bio101-t08',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 8,
      title: 'Cell Organelles and Their Functions',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped from bundled BIO 101 PDF — complete structure-function organelle table.',
      estimatedMinutes: 25,
      slideRefs: [BIO_COMPLETE_PDF],
      objectives: ['Match every major organelle to its membrane structure and biochemical role.', 'State evidence supporting the endosymbiotic theory.'],
      fullNoteMarkdown: `## 1. Major Organelles Reference Table
| Organelle | Structure | Primary Function |
| :--- | :--- | :--- |
| **Nucleus** | Double membrane with nuclear pores; nucleolus | Stores DNA; transcription & ribosome assembly |
| **Mitochondrion** | Double membrane; folded inner **cristae** | Aerobic respiration & ATP synthesis |
| **Chloroplast** | Double membrane; grana (thylakoids) & stroma | Photosynthesis |
| **Rough ER** | Flattened membranes with ribosomes | Secretory & membrane protein synthesis |
| **Smooth ER** | Tubular membranes without ribosomes | Lipid synthesis, detoxification, $\\ce{Ca^{2+}}$ storage |
| **Golgi Apparatus** | Stacked cisternae | Post-translational modification, sorting & secretion |
| **Lysosome** | Single membrane with acid hydrolases | Intracellular digestion & autophagy |
| **Peroxisome** | Single membrane with catalase | Breaks down $\\ce{H2O2 -> H2O + O2}$ & fatty acids |
| **Cytoskeleton** | Microtubules, microfilaments, intermediate filaments | Shape, intracellular transport, motility |

## 2. Endosymbiotic Theory
Mitochondria and chloroplasts both possess **double membranes, circular DNA, 70S ribosomes, and replicate by binary fission** — strong evidence they originated as engulfed prokaryotes.`,
      keyEquations: [],
      examTips: ['Trace the secretory pathway: **Nucleus (mRNA) → Rough ER → Vesicle → Golgi → Plasma membrane (exocytosis)**.'],
    },
    {
      id: 'bio101-t09',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 9,
      title: 'Cell Membrane and Transport Mechanisms',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped from bundled BIO 101 PDF — expanded with Fluid Mosaic Model & tonicity.',
      estimatedMinutes: 25,
      slideRefs: [BIO_COMPLETE_PDF],
      objectives: ['Describe the Singer–Nicolson Fluid Mosaic Model.', 'Contrast passive transport (diffusion, osmosis, facilitated) with active & bulk transport.'],
      fullNoteMarkdown: `## 1. Fluid Mosaic Model (Singer & Nicolson, 1972)
The plasma membrane consists of a **phospholipid bilayer** (hydrophilic phosphate heads outward, hydrophobic fatty acid tails inward) embedded with integral/peripheral **proteins**, **cholesterol** (fluidity buffer), and **glycoproteins/glycolipids** (cell recognition).

## 2. Transport Mechanisms Matrix
| Mechanism | Energy (ATP)? | Gradient Direction | Examples |
| :--- | :--- | :--- | :--- |
| **Simple Diffusion** | No | High → Low | $\\ce{O2}$, $\\ce{CO2}$ across bilayer |
| **Osmosis** | No | High $\\Psi_w$ → Low $\\Psi_w$ | Water via aquaporins |
| **Facilitated Diffusion** | No | High → Low | Glucose (carrier), $\\ce{Na+/K+}$ channels |
| **Primary Active Transport** | **Yes (ATP)** | Low → High | $\\ce{Na+/K+}$ pump ($3\\,\\ce{Na+}$ out, $2\\,\\ce{K+}$ in) |
| **Endocytosis / Exocytosis** | **Yes (ATP)** | Bulk vesicles | Phagocytosis, neurotransmitter release |

## 3. Osmotic Effects (Tonicity)
- **Hypotonic:** water enters cell → animal cell *lyses*; plant cell becomes **turgid** (ideal!).
- **Isotonic:** no net water movement → equilibrium.
- **Hypertonic:** water leaves cell → animal cell *crenates*; plant cell undergoes **plasmolysis**.`,
      keyEquations: [
        { label: 'Water Potential', expression: '\\Psi_w = \\Psi_s + \\Psi_p', note: 'Pure water at STP has $\\Psi_w = 0$; solutes make $\\Psi_s < 0$.' },
      ],
      examTips: ['Plant cells do NOT burst in hypotonic water because their rigid **cellulose cell wall** exerts turgor pressure ($\\Psi_p$).'],
    },
    {
      id: 'bio101-t10',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 10,
      title: 'Biological Molecules',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped from bundled BIO 101 PDF — expanded with biochemical food tests.',
      estimatedMinutes: 25,
      slideRefs: [BIO_COMPLETE_PDF],
      objectives: ['Compare the monomers, bonds, and roles of carbohydrates, lipids, proteins, and nucleic acids.', 'Recall standard laboratory food tests.'],
      fullNoteMarkdown: `## 1. Four Major Macromolecules
| Class | Monomer / Subunit | Linkage Bond | Primary Functions |
| :--- | :--- | :--- | :--- |
| **Carbohydrates** | Monosaccharides (glucose) | **Glycosidic** | Quick energy, storage (starch/glycogen), structure (cellulose) |
| **Lipids** | Glycerol + fatty acids | **Ester** | Long-term energy, membranes (phospholipids), insulation |
| **Proteins** | Amino acids (20 types) | **Peptide** | Enzymes, hormones, antibodies, muscle, transport |
| **Nucleic Acids** | Nucleotides (base + sugar + $\\ce{PO4}$) | **Phosphodiester** | Genetic storage (DNA) & expression (RNA) |

## 2. Diagnostic Biochemical Tests
- **Starch:** Iodine solution → blue-black.
- **Reducing Sugar (glucose, maltose):** Benedict’s reagent + heat → green/yellow/brick-red precipitate.
- **Protein:** Biuret reagent → violet / purple.
- **Lipid:** Ethanol emulsion test → cloudy white emulsion (or Sudan III → red layer).`,
      keyEquations: [],
      examTips: ['Condensation (dehydration synthesis) **removes** $\\ce{H2O}$ to build polymers; hydrolysis **adds** $\\ce{H2O}$ to break them.'],
    },
    {
      id: 'bio101-t11',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 11,
      title: 'Enzymes and Their Functions',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped from bundled BIO 101 PDF — expanded with inhibition models.',
      estimatedMinutes: 25,
      slideRefs: [BIO_COMPLETE_PDF],
      objectives: ['Explain how enzymes lower activation energy.', 'Compare Lock-and-Key vs Induced-Fit models and competitive vs non-competitive inhibition.'],
      fullNoteMarkdown: `## 1. Nature & Mechanism
**Enzymes** are biological catalysts (mostly globular proteins) that accelerate reactions by **lowering activation energy ($E_a$)** without being consumed or altering reaction equilibrium ($\\Delta G$).
- **Lock-and-Key Model (Fischer):** rigid active site exactly matches substrate.
- **Induced-Fit Model (Koshland):** active site subtly molds around substrate upon binding.

## 2. Factors Affecting Enzyme Activity
- **Temperature:** rate rises until **optimum** ($\\approx 37^\\circ\\text{C}$ in humans), then drops sharply as heat **denatures** the tertiary structure.
- **pH:** each enzyme has an optimum (e.g., pepsin $\\approx 2$, salivary amylase $\\approx 7$, trypsin $\\approx 8$).
- **Substrate Concentration:** rate rises hyperbolically to plateau **$V_{\\max}$** when all active sites are saturated.

## 3. Competitive vs. Non-Competitive Inhibition
| Feature | Competitive Inhibitor | Non-Competitive Inhibitor |
| :--- | :--- | :--- |
| **Binding Site** | Active site (mimics substrate) | Allosteric site (away from active site) |
| **Effect on $V_{\\max}$** | Unchanged (overcome by excess $[S]$) | **Decreased** |
| **Effect on $K_m$** | Increased (lower apparent affinity) | Unchanged |`,
      keyEquations: [
        { label: 'Michaelis–Menten', expression: 'v = \\frac{V_{\\max}[S]}{K_m + [S]}', note: 'At $[S] = K_m$, reaction velocity equals $\\frac{1}{2}V_{\\max}$.' },
      ],
      examTips: ['Always say enzymes are **denatured** (not "killed"!) by excessive heat or extreme pH.'],
    },
    {
      id: 'bio101-t12',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 12,
      title: 'Nutrition in Living Organisms',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped from bundled BIO 101 PDF — expanded nutrition classification.',
      estimatedMinutes: 20,
      slideRefs: [BIO_COMPLETE_PDF],
      objectives: ['Differentiate autotrophic and heterotrophic modes of nutrition with clear examples.'],
      fullNoteMarkdown: `## 1. Modes of Nutrition
| Mode | Carbon / Energy Strategy | Examples |
| :--- | :--- | :--- |
| **Photoautotrophic** | Light energy + $\\ce{CO2}$ → organic food | Green plants, algae, cyanobacteria |
| **Chemoautotrophic** | Inorganic chemical oxidation + $\\ce{CO2}$ | Nitrifying bacteria (*Nitrosomonas*, *Nitrobacter*) |
| **Holozoic** | Ingestion → digestion → absorption → assimilation → egestion | Humans, lions, *Amoeba* |
| **Saprophytic (Saprotrophic)** | Secretes enzymes externally on dead organic matter | Fungi (mushrooms, yeast), decay bacteria |
| **Parasitic** | Derives nutrients from a living host (harms host) | Tapeworm, *Plasmodium*, mistletoe |
| **Symbiotic / Mutualistic** | Two species live closely for mutual nutritional benefit | *Rhizobium* in legume root nodules; lichens |`,
      keyEquations: [],
      examTips: ['Know the 5 stages of holozoic nutrition in order: **Ingestion → Digestion → Absorption → Assimilation → Egestion**.'],
    },
    {
      id: 'bio101-t13',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 13,
      title: 'Photosynthesis',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped from bundled BIO 101 PDF — expanded with Light & Calvin cycles.',
      estimatedMinutes: 25,
      slideRefs: [BIO_COMPLETE_PDF],
      objectives: ['Write the balanced overall photosynthesis equation.', 'Compare Light-Dependent reactions and the Calvin Cycle.'],
      fullNoteMarkdown: `## 1. Overall Equation
$$\\ce{6CO2 + 6H2O ->[\\text{Light, Chlorophyll}] C6H12O6 + 6O2}$$

## 2. Two Stages Compared
| Stage | Location | Inputs | Outputs |
| :--- | :--- | :--- | :--- |
| **Light-Dependent Reactions** | Thylakoid membranes (**grana**) | Light, $\\ce{H2O}$, ADP, $\\ce{NADP+}$ | **ATP, NADPH, $\\ce{O2}$** (from photolysis of water) |
| **Light-Independent (Calvin Cycle)** | **Stroma** of chloroplast | $\\ce{CO2}$, ATP, NADPH | **G3P / Glucose**, ADP, $\\ce{NADP+}$ |

## 3. Limiting Factors (Blackman’s Law)
Rate is governed by whichever factor is in shortest supply: **light intensity**, **$\\ce{CO2}$ concentration**, **temperature**, or **water/chlorophyll**.`,
      keyEquations: [
        { label: 'Photosynthesis', expression: '\\ce{6CO2 + 6H2O -> C6H12O6 + 6O2}', note: 'Oxygen gas originates from **water** ($\\ce{H2O}$), NOT $\\ce{CO2}$!' },
      ],
      examTips: ['State clearly that $\\ce{O2}$ comes from **photolysis of water**, proven by $^{18}\\text{O}$ isotope tracing.'],
    },
    {
      id: 'bio101-t14',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 14,
      title: 'Cellular Respiration',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped from bundled BIO 101 PDF — expanded with ATP yields & fermentation.',
      estimatedMinutes: 25,
      slideRefs: [BIO_COMPLETE_PDF],
      objectives: ['Compare aerobic respiration, anaerobic lactic-acid fermentation, and alcoholic fermentation.', 'Trace Glycolysis, Link Reaction, Krebs Cycle, and Electron Transport Chain.'],
      fullNoteMarkdown: `## 1. Aerobic Respiration Stages
$$\\ce{C6H12O6 + 6O2 -> 6CO2 + 6H2O + \\text{ATP}}$$

| Stage | Location | Key Outputs (per glucose) |
| :--- | :--- | :--- |
| **Glycolysis** | Cytosol (no $\\ce{O2}$ needed) | 2 Pyruvate, **2 net ATP**, 2 NADH |
| **Link Reaction** | Mitochondrial matrix | 2 Acetyl-CoA, $2\\,\\ce{CO2}$, 2 NADH |
| **Krebs (Citric Acid) Cycle** | Mitochondrial matrix | $4\\,\\ce{CO2}$, **2 ATP**, 6 NADH, 2 $\\ce{FADH2}$ |
| **Oxidative Phosphorylation (ETC)** | Inner mitochondrial membrane | **~26–28 ATP**, $\\ce{H2O}$ ($\\ce{O2}$ final electron acceptor) |

*Total aerobic yield: **~30–32 ATP** per glucose molecule.*

## 2. Anaerobic Pathways (Fermentation)
- **Animals / Muscle:** Glucose → **Lactic acid** + 2 ATP (causes muscle fatigue).
- **Yeast / Plants:** Glucose → **Ethanol + $\\ce{CO2}$** + 2 ATP (brewing & baking).`,
      keyEquations: [
        { label: 'Aerobic Respiration', expression: '\\ce{C6H12O6 + 6O2 -> 6CO2 + 6H2O + 30\\text{--}32\\,ATP}', note: 'Oxygen acts as the final electron acceptor at the ETC.' },
      ],
      examTips: ['Glycolysis happens in the **cytosol** and requires **NO oxygen** — it is shared by both aerobic and anaerobic pathways.'],
    },
    {
      id: 'bio101-t15',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 15,
      title: 'Cell Division (Mitosis and Meiosis)',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped from bundled BIO 101 PDF — expanded with full comparison matrix.',
      estimatedMinutes: 25,
      slideRefs: [BIO_COMPLETE_PDF],
      objectives: ['Sequence PMAT phases cleanly.', 'Contrast mitosis and meiosis across daughter cells, ploidy, crossing over, and purpose.'],
      fullNoteMarkdown: `## 1. Cell Cycle & PMAT Phases
Interphase (**G1 → S (DNA replication) → G2**) → M-phase (**Prophase → Metaphase → Anaphase → Telophase**) → Cytokinesis.

## 2. Mitosis vs. Meiosis Comparison
| Feature | Mitosis | Meiosis |
| :--- | :--- | :--- |
| **Where It Occurs** | Somatic (body) cells | Germ cells (testes, ovaries, anthers, ovules) |
| **Divisions** | 1 | 2 (Meiosis I & Meiosis II) |
| **Daughter Cells** | **2 identical** diploid ($2n$) cells | **4 genetically unique** haploid ($n$) gametes |
| **Crossing Over (Chiasmata)** | No | **Yes** (Prophase I) — creates genetic variation |
| **Homologous Pairing** | No | **Yes** (synapsis in Prophase I) |
| **Biological Role** | Growth, tissue repair, asexual reproduction | Gamete formation & halving chromosome number |`,
      keyEquations: [],
      examTips: ['Genetic variation in meiosis comes from **crossing over (Prophase I)**, **independent assortment (Metaphase I)**, and **random fertilization**.'],
    },
    {
      id: 'bio101-t16',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 16,
      title: 'Genetics and Heredity',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped from bundled BIO 101 PDF — expanded with Mendelian laws & worked cross.',
      estimatedMinutes: 30,
      slideRefs: [BIO_COMPLETE_PDF],
      objectives: ['Define key genetics vocabulary (gene, allele, locus, genotype, phenotype, homozygous, heterozygous).', 'Solve monohybrid and dihybrid crosses accurately.'],
      fullNoteMarkdown: `## 1. Mendel’s Laws & Key Cross Ratios
- **First Law (Segregation):** allele pairs separate cleanly during gamete formation.
- **Second Law (Independent Assortment):** alleles of different unlinked genes assort independently.

| Cross | Parents | Phenotypic Ratio | Genotypic Ratio |
| :--- | :--- | :--- | :--- |
| Monohybrid | $Aa \\times Aa$ | **$3 : 1$** | $1\\,AA : 2\\,Aa : 1\\,aa$ |
| Test Cross | $Aa \\times aa$ | **$1 : 1$** | $1\\,Aa : 1\\,aa$ |
| Incomplete Dominance | $RR \\times WW \\to F_2$ | **$1 : 2 : 1$** | $1 : 2 : 1$ |
| Dihybrid | $AaBb \\times AaBb$ | **$9 : 3 : 3 : 1$** | 9 genotypes |

## 2. Worked Example: ABO Blood Group & Test Cross
Parents with genotypes $I^A i$ (Group A) and $I^B i$ (Group B) produce gametes $(I^A, i) \\times (I^B, i)$:
- Offspring: **$I^A I^B$ (AB, 25%)**, **$I^A i$ (A, 25%)**, **$I^B i$ (B, 25%)**, **$ii$ (O, 25%)**.`,
      keyEquations: [],
      examTips: ['ABO blood groups illustrate both **multiple alleles** ($I^A, I^B, i$) and **codominance** ($I^A I^B$).'],
    },
    {
      id: 'bio101-t17',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 17,
      title: 'Evolution',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped from bundled BIO 101 PDF — expanded with lines of evidence.',
      estimatedMinutes: 20,
      slideRefs: [BIO_COMPLETE_PDF],
      objectives: ['Summarize key evidence for biological evolution and compare Lamarck vs Darwin.'],
      fullNoteMarkdown: `## 1. Evidence for Evolution
1. **Fossil Record (Palaeontology):** transitional sequences (e.g., *Archaeopteryx*).
2. **Comparative Anatomy:** **homologous** structures (same origin, e.g., vertebrate pentadactyl limb) vs **analogous** structures (convergent function, e.g., bird vs insect wing).
3. **Comparative Embryology:** similar early gill slits/tails in vertebrate embryos.
4. **Molecular Biology (DNA/Proteins):** universal genetic code & cytochrome-c sequence similarity.
5. **Direct Observation:** antibiotic resistance in bacteria.

## 2. Lamarck vs. Darwin
- **Lamarck (disproved):** inheritance of acquired characteristics (e.g., giraffe stretching neck).
- **Darwin:** natural selection acting on **heritable pre-existing variation**.`,
      keyEquations: [],
      examTips: ['Clearly distinguish **homologous** (divergent evolution) from **analogous** (convergent evolution).'],
    },
    {
      id: 'bio101-t18',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 18,
      title: 'Ecology and Ecosystems',
      coverageStatus: 'slides_complete',
      coverageNote: 'Dedicated ecology PDF uploaded — paired with concise deep study summary.',
      estimatedMinutes: 25,
      slideRefs: [BIO_ECOLOGY_PDF, BIO_COMPLETE_PDF],
      objectives: ['Define abiotic/biotic components, trophic levels, energy pyramids, and ecological interactions.'],
      fullNoteMarkdown: `## 1. Ecosystem Components
- **Abiotic (non-living):** light, temperature, water, soil pH, wind, mineral salts.
- **Biotic (living):** **Producers** (autotrophs), **Consumers** (primary, secondary, tertiary), **Decomposers** (fungi & bacteria recycling nutrients).

## 2. Energy Flow (10% Rule)
Energy flows **unidirectionally** (Sun → Producers → Consumers → lost as heat), whereas matter (**C, N, P, $\\ce{H2O}$**) **cycles continuously**. Only **~10%** of energy passes to the next trophic level.

## 3. Symbiotic & Ecological Interactions
| Interaction | Species A | Species B | Example |
| :--- | :--- | :--- | :--- |
| **Mutualism** | $+$ | $+$ | *Rhizobium* & legumes |
| **Commensalism** | $+$ | $0$ | Epiphyte orchid on tree |
| **Parasitism** | $+$ | $-$ | *Plasmodium* & human |
| **Predation / Herbivory** | $+$ | $-$ | Lion & antelope |
| **Competition** | $-$ | $-$ | Two grasses competing for light |`,
      keyEquations: [],
      examTips: ['Energy **flows one way**; nutrients **recycle**. Refer to the attached Ecology PDF for full diagrams.'],
    },
    {
      id: 'bio101-t19',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 19,
      title: 'Reproduction in Living Organisms',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped from bundled BIO 101 PDF — expanded sexual vs asexual comparison.',
      estimatedMinutes: 20,
      slideRefs: [BIO_COMPLETE_PDF],
      objectives: ['Compare asexual and sexual reproduction across genetic diversity, speed, and examples.'],
      fullNoteMarkdown: `## 1. Asexual vs. Sexual Reproduction
| Feature | Asexual Reproduction | Sexual Reproduction |
| :--- | :--- | :--- |
| **Parents Needed** | 1 | Usually 2 (or hermaphrodite) |
| **Gametes / Fertilization** | None | Yes ($n + n \\to 2n$ zygote) |
| **Cell Division** | Mitosis | Meiosis + Mitosis |
| **Offspring** | Genetically identical clones | Genetically diverse |
| **Types / Examples** | Binary fission (*Amoeba*), budding (yeast), fragmentation, vegetative propagation | External (frogs, fish), internal (mammals), double fertilization (flowering plants) |`,
      keyEquations: [],
      examTips: ['Asexual reproduction wins in **stable environments** (fast); sexual reproduction wins in **changing environments** (variation).'],
    },
    {
      id: 'bio101-t20',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 20,
      title: 'Growth and Development',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped from bundled BIO 101 PDF — expanded growth curves & germination.',
      estimatedMinutes: 20,
      slideRefs: [BIO_COMPLETE_PDF],
      objectives: ['Distinguish growth (quantitative) from development (qualitative) and interpret sigmoid growth curves.'],
      fullNoteMarkdown: `## 1. Growth vs. Development
- **Growth:** irreversible **quantitative** increase in dry mass, size, or cell number.
- **Development:** progressive **qualitative** change including cell differentiation, morphogenesis, and maturation.

## 2. Sigmoid (S-Shaped) Growth Curve
1. **Lag Phase:** slow initial growth (cell adaptation/division).
2. **Exponential (Log) Phase:** rapid maximum rate with abundant resources.
3. **Decelerating Phase:** slowing as resources tighten / wastes accumulate.
4. **Stationary (Plateau) Phase:** growth rate balances death rate (carrying capacity).

## 3. Seed Germination Types
- **Epigeal:** cotyledons pushed **above** soil (e.g., bean/cowpea).
- **Hypogeal:** cotyledons stay **below** soil (e.g., maize).`,
      keyEquations: [],
      examTips: ['Measure true growth by **dry mass** rather than fresh mass (water content fluctuates).'],
    },
    {
      id: 'bio101-t21',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 21,
      title: 'Diversity of Life',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped from bundled BIO 101 PDF — expanded plant & animal phyla overview.',
      estimatedMinutes: 20,
      slideRefs: [BIO_COMPLETE_PDF],
      objectives: ['Summarize major plant divisions and animal phyla by diagnostic traits.'],
      fullNoteMarkdown: `## 1. Plant Diversity Progression
**Bryophytes** (mosses — non-vascular, spores) → **Pteridophytes** (ferns — vascular, spores) → **Gymnosperms** (conifers — naked seeds) → **Angiosperms** (flowering plants — enclosed seeds; **Monocots** vs **Dicots**).

## 2. Key Animal Phyla
| Phylum | Defining Trait | Examples |
| :--- | :--- | :--- |
| **Porifera** | Asymmetrical, pores, no true tissues | Sponges |
| **Cnidaria** | Radial symmetry, stinging cnidocytes | Jellyfish, *Hydra* |
| **Annelida** | Segmented coelomates | Earthworm, leech |
| **Arthropoda** | Exoskeleton (chitin), jointed legs | Insects, spiders, crabs |
| **Mollusca** | Soft body, muscular foot, mantle/shell | Snail, squid |
| **Chordata** | Notochord, dorsal nerve cord, gill slits | Fish, amphibians, reptiles, birds, mammals |`,
      keyEquations: [],
      examTips: ['**Arthropoda** is the largest animal phylum on Earth (dominated by insects).'],
    },
    {
      id: 'bio101-t22',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 22,
      title: 'Adaptation and Natural Selection',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped from bundled BIO 101 PDF — expanded types of adaptation & selection.',
      estimatedMinutes: 20,
      slideRefs: [BIO_COMPLETE_PDF],
      objectives: ['Classify structural, physiological, and behavioral adaptations.', 'State the four pillars of Darwinian natural selection.'],
      fullNoteMarkdown: `## 1. Four Postulates of Natural Selection
1. **Variation:** individuals in a population differ in heritable traits.
2. **Overproduction:** more offspring are born than resources can support.
3. **Differential Survival & Reproduction:** better-adapted individuals leave more offspring (*fitness*).
4. **Descent with Modification:** advantageous alleles increase across generations.

## 2. Types of Adaptation
- **Structural (Morphological):** thick waxy cuticle in xerophytes, webbed feet in ducks, camouflage.
- **Physiological:** antifreeze proteins in Arctic fish, concentrated urine in desert camels.
- **Behavioral:** migration, nocturnal hunting, aestivation/hibernation.`,
      keyEquations: [],
      examTips: ['Selection acts on **individuals** (phenotype), while **populations** evolve (allele frequencies over time).'],
    },
    {
      id: 'bio101-t23',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 23,
      title: 'Homeostasis',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped from bundled BIO 101 PDF — expanded feedback loops & organ roles.',
      estimatedMinutes: 20,
      slideRefs: [BIO_COMPLETE_PDF],
      objectives: ['Trace a negative feedback loop (receptor → control center → effector).', 'Explain thermoregulation, blood glucose, and osmoregulation.'],
      fullNoteMarkdown: `## 1. Negative vs. Positive Feedback
**Homeostasis** is maintaining a relatively constant internal environment despite external fluctuations.
- **Negative Feedback (stabilizing):** reverses the deviation back to set point — e.g., body temperature ($37^\\circ\\text{C}$), blood glucose (**insulin** lowers, **glucagon** raises), blood pH ($7.35$–$7.45$).
- **Positive Feedback (amplifying):** pushes a process to completion — e.g., oxytocin during childbirth, blood clotting cascade.

## 2. Key Homeostatic Organs
- **Hypothalamus:** thermostat & osmoreceptor control center.
- **Skin:** sweating, vasodilation (cooling); shivering, vasoconstriction (warming).
- **Pancreas & Liver:** insulin/glucagon glycemic balance.
- **Kidneys:** ADH-regulated water & electrolyte balance (osmoregulation).`,
      keyEquations: [],
      examTips: ['Always label **Receptor → Control Center → Effector → Response** on homeostatic diagrams.'],
    },
    {
      id: 'bio101-t24',
      courseId: 'bio-101',
      courseCode: 'BIO 101',
      orderIndex: 24,
      title: 'Microorganisms',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped from bundled BIO 101 PDF — expanded beneficial & pathogenic roles.',
      estimatedMinutes: 20,
      slideRefs: [BIO_COMPLETE_PDF],
      objectives: ['Classify bacteria, fungi, protozoa, algae, and viruses.', 'Highlight both beneficial industrial roles and major pathogens.'],
      fullNoteMarkdown: `## 1. Major Microbial Groups
| Group | Type | Key Examples & Economic/Medical Impact |
| :--- | :--- | :--- |
| **Bacteria** | Prokaryotic | *Lactobacillus* (yogurt), *Rhizobium* (N-fixation); *Mycobacterium tuberculosis* (TB) |
| **Fungi** | Eukaryotic | *Saccharomyces* (bread/beer), *Penicillium* (antibiotic); ringworm |
| **Protozoa** | Eukaryotic (unicellular) | *Plasmodium* (malaria via female *Anopheles*), *Entamoeba* |
| **Algae** | Eukaryotic (photosynthetic) | *Spirogyra*, *Chlorella* (primary aquatic producers) |
| **Viruses** | Acellular obligate parasites | HIV, Influenza, Poliovirus, bacteriophages |

## 2. Beneficial Roles in Society
Decomposition & nutrient recycling, food fermentation, **antibiotic & insulin production**, sewage bioremediation, and nitrogen fixation.`,
      keyEquations: [],
      examTips: ['Antibiotics kill **bacteria** — they do NOT cure **viral** diseases like flu or COVID-19.'],
    },
  ],
};
