import type { Question } from '../../../types/academic';
import {
  buildCourseBank,
  buildNumericOptions,
  fillConceptualTopic,
  fmt,
  makeCourseMcq,
  makeCourseNum,
  pick,
  type ConceptItem,
  type CourseCtx,
  type TFItem,
  type TopicSpec,
} from '../shared';

const TOPICS: TopicSpec[] = [
  { id: 'bio101-t01', title: 'Introduction to Biology' },
  { id: 'bio101-t02', title: 'Characteristics of Living Organisms' },
  { id: 'bio101-t03', title: 'Classification of Living Organisms' },
  { id: 'bio101-t04', title: 'Taxonomy and Binomial Nomenclature' },
  { id: 'bio101-t05', title: 'Cell Theory' },
  { id: 'bio101-t06', title: 'Cell Structure and Organisation' },
  { id: 'bio101-t07', title: 'Prokaryotic and Eukaryotic Cells' },
  { id: 'bio101-t08', title: 'Cell Organelles and Their Functions' },
  { id: 'bio101-t09', title: 'Cell Membrane and Transport Mechanisms' },
  { id: 'bio101-t10', title: 'Biological Molecules' },
  { id: 'bio101-t11', title: 'Enzymes and Their Functions' },
  { id: 'bio101-t12', title: 'Nutrition in Living Organisms' },
  { id: 'bio101-t13', title: 'Photosynthesis' },
  { id: 'bio101-t14', title: 'Cellular Respiration' },
  { id: 'bio101-t15', title: 'Cell Division (Mitosis and Meiosis)' },
  { id: 'bio101-t16', title: 'Genetics and Heredity' },
  { id: 'bio101-t17', title: 'Evolution' },
  { id: 'bio101-t18', title: 'Ecology and Ecosystems' },
  { id: 'bio101-t19', title: 'Reproduction in Living Organisms' },
  { id: 'bio101-t20', title: 'Growth and Development' },
  { id: 'bio101-t21', title: 'Diversity of Life' },
  { id: 'bio101-t22', title: 'Adaptation and Natural Selection' },
  { id: 'bio101-t23', title: 'Homeostasis' },
  { id: 'bio101-t24', title: 'Microorganisms' },
];

const CONCEPTS: Record<number, ConceptItem[]> = {
  0: [
    { subtopic: 'Scientific Method in Biology', difficulty: 'intermediate', stem: 'In a controlled biological trial testing fertilizer effect on maize growth, what defines the **control group**?', answer: 'Identical plants kept under identical light/water/soil conditions receiving zero fertilizer', distractors: ['Plants kept in complete darkness with double fertilizer', 'A completely different plant species', 'Measuring only the tallest single plant'], explanation: 'Controls isolate the independent variable against a valid baseline.' },
    { subtopic: 'Light vs Electron Microscopy', difficulty: 'advanced', stem: 'Why do transmission electron microscopes (TEM) resolve far finer ultrastructure than optical microscopes?', answer: 'High-velocity electrons have orders-of-magnitude shorter de Broglie wavelengths than visible light photons', distractors: ['Glass lenses magnify more than magnetic lenses', 'Electron microscopes operate strictly on live unstained humans', 'Visible light has shorter wavelength than electrons'], explanation: 'Resolution limit scales proportionally with illumination wavelength.' },
  ],
  1: [
    { subtopic: 'Characteristics of Life (MRS GREN)', difficulty: 'intermediate', stem: 'Which property distinguishes **cellular respiration** from mechanical breathing (ventilation)?', answer: 'Cellular respiration is enzyme-catalysed intracellular oxidation of substrates releasing ATP', distractors: ['Respiration only moves air in and out of lungs', 'Breathing generates ATP directly in the trachea', 'Plants never perform cellular respiration'], explanation: 'All living cells respire continuously; ventilation is merely bulk gas exchange.' },
    { subtopic: 'Virus Edge Case', difficulty: 'advanced', stem: 'Why are viruses typically placed **outside** cellular living organisms?', answer: 'They lack independent metabolism, ribosomes, and homeostasis, reproducing solely by hijacking host cells', distractors: ['They contain no nucleic acids whatsoever', 'They cannot evolve or mutate', 'They perform photosynthesis at night'], explanation: 'Viruses straddle the boundary between chemistry and life.' },
  ],
  2: [
    { subtopic: 'Three-Domain System (Woese)', difficulty: 'advanced', stem: 'Which molecular marker prompted Carl Woese to split prokaryotes into **Bacteria** and **Archaea**?', answer: '16S ribosomal RNA (rRNA) sequence divergence plus membrane ether-lipid differences', distractors: ['Leaf vein branching patterns', 'Presence of bony vertebrae', 'Spinal cord myelin thickness'], explanation: 'Archaea share closer transcription/translation machinery with Eukarya than with Bacteria.' },
  ],
  3: [
    { subtopic: 'Binomial Nomenclature Rules', difficulty: 'intermediate', stem: 'Which formatting of the human scientific name strictly obeys ICZN binomial nomenclature?', answer: '*Homo sapiens* (capitalized genus, lowercase specific epithet, italicized or separately underlined)', distractors: ['*homo Sapiens*', 'HOMO SAPIENS', '*Homo* *Sapiens*'], explanation: 'Genus begins uppercase; species epithet begins lowercase; both italicized.' },
    { subtopic: 'Taxonomic Hierarchy', difficulty: 'intermediate', stem: 'Which descending sequence lists taxonomic ranks from **broadest** to **most specific**?', answer: 'Domain → Kingdom → Phylum → Class → Order → Family → Genus → Species', distractors: ['Kingdom → Order → Phylum → Class → Family → Species → Genus', 'Species → Genus → Family → Class → Order → Domain', 'Phylum → Domain → Class → Family → Genus → Species'], explanation: 'Mnemonic: Dear King Philip Came Over For Good Soup.' },
  ],
  4: [
    { subtopic: 'Cell Theory Tenets', difficulty: 'intermediate', stem: 'Rudolf Virchow completed classical cell theory with *Omnis cellula e cellula*, stating that:', answer: 'All new cells arise solely by division of pre-existing cells', distractors: ['Cells spontaneously assemble from sterile broth daily', 'Only animals contain cells', 'Viruses generate eukaryotic nuclei'], explanation: 'Virchow refuted spontaneous generation at the cellular level.' },
  ],
  5: [
    { subtopic: 'Surface-Area-to-Volume Limit', difficulty: 'advanced', stem: 'Why are metabolically active cells almost universally microscopic?', answer: 'As cell radius grows, volume grows as $r^3$ faster than surface area ($r^2$), starving diffusion exchange', distractors: ['DNA refuses to fit inside larger spheres', 'Gravity crushes large membranes flat', 'Osmosis stops above $50\\,\\mu\\text{m}$'], explanation: 'High $SA/V$ ratio enables rapid nutrient uptake and waste clearance.' },
  ],
  6: [
    { subtopic: 'Prokaryotes vs Eukaryotes', difficulty: 'intermediate', stem: 'Which feature is present in **eukaryotes** but **absent** in bacteria?', answer: 'Membrane-bound nucleus, mitochondria, and 80S cytosolic ribosomes', distractors: ['Circular plasmid DNA', '70S cytosolic ribosomes only', 'Peptidoglycan murein cell wall'], explanation: 'Eukaryotic compartmentalization separates transcription from translation.' },
    { subtopic: 'Endosymbiotic Theory', difficulty: 'expert', stem: 'Which evidence **strongly supports** mitochondria and chloroplasts evolving from engulfed prokaryotes?', answer: 'Both have double membranes, circular naked DNA, 70S ribosomes, and replicate via binary fission', distractors: ['Both contain rigid cellulose walls', 'Both synthesize nuclear pores', 'Both lack ATP synthase completely'], explanation: 'Molecular phylogeny links mitochondria to $\\alpha$-proteobacteria and chloroplasts to cyanobacteria.' },
  ],
  7: [
    { subtopic: 'Organelle Functions', difficulty: 'intermediate', stem: 'Which organelle modifies, sorts, glycosylates, and packages secretory proteins into vesicles for exocytosis?', answer: 'Golgi apparatus (dictyosome)', distractors: ['Smooth endoplasmic reticulum only', 'Peroxisome', 'Centrosome'], explanation: 'The Golgi acts as the cell’s post-office for vesicle trafficking.' },
    { subtopic: 'Lysosomes & Autophagy', difficulty: 'advanced', stem: 'Why do lysosomal acid hydrolases NOT digest the surrounding cytosol during normal cell life?', answer: 'They are sequestered behind a protective membrane and require acidic pH (~4.5–5.0) vs neutral cytosol (~7.2)', distractors: ['Cytosol contains pure sulfuric acid', 'Hydrolytic enzymes work only inside nuclei', 'Ribosomes physically block them'], explanation: 'Both compartmentalization and pH gating guard against accidental autolysis.' },
  ],
  8: [
    { subtopic: 'Fluid Mosaic & Membrane Transport', difficulty: 'intermediate', stem: 'Which mechanism moves $\\text{Na}^+$ **out** and $\\text{K}^+$ **in** against steep electrochemical gradients?', answer: 'Primary active transport via the $\\text{Na}^+/\\text{K}^+$-ATPase pump (3 $\\text{Na}^+$ out : 2 $\\text{K}^+$ in per ATP)', distractors: ['Simple diffusion across lipid bilayer', 'Facilitated diffusion down concentration gradient', 'Aquaporin osmosis'], explanation: 'ATP hydrolysis drives conformational cycling against gradients.' },
    { subtopic: 'Osmotic Effects', difficulty: 'advanced', stem: 'An animal red blood cell placed into **hypotonic** distilled water will:', answer: 'Swell and burst (haemolysis) because it lacks a rigid cell wall to generate turgor pressure', distractors: ['Shrink and crenate immediately', 'Remain completely unchanged', 'Undergo plasmolysis'], explanation: 'Plant cells become turgid; wall-less animal cells lyse.' },
  ],
  9: [
    { subtopic: 'Biomolecules', difficulty: 'intermediate', stem: 'Which chemical bond joins adjacent amino acids during ribosomal translation?', answer: 'Peptide (amide) bond formed by condensation dehydration', distractors: ['Glycosidic ester bond', 'Phosphodiester backbone bond', 'Hydrogen bond alone'], explanation: 'Condensation releases one $\\text{H}_2\\text{O}$ per peptide link.' },
    { subtopic: 'Protein Structure Levels', difficulty: 'advanced', stem: 'Haemoglobin’s functional assembly of two $\\alpha$ and two $\\beta$ globin subunits illustrates:', answer: 'Quaternary ($4^\\circ$) protein structure', distractors: ['Primary sequence only', 'Secondary $\\alpha$-helix only', 'Simple monosaccharide polymerization'], explanation: 'Quaternary structure unites multiple distinct polypeptide chains.' },
  ],
  10: [
    { subtopic: 'Enzyme Inhibition Kinetics', difficulty: 'expert', stem: 'How does a **competitive inhibitor** alter Michaelis–Menten parameters $K_m$ and $V_{\\max}$?', answer: 'Increases apparent $K_m$ (lower affinity) while $V_{\\max}$ remains unchanged at high $[S]$', distractors: ['Lowers $V_{\\max}$ while $K_m$ stays constant', 'Doubles $V_{\\max}$ immediately', 'Destroys $K_m$ to zero'], explanation: 'High substrate outcompetes the inhibitor at the active site.' },
    { subtopic: 'Non-Competitive Inhibition', difficulty: 'expert', stem: 'A pure **non-competitive** inhibitor binding an allosteric site causes:', answer: 'Decreased $V_{\\max}$ with unchanged $K_m$', distractors: ['Unchanged $V_{\\max}$ with raised $K_m$', 'Zero change to reaction velocity', 'Permanent covalent increase in enzyme mass'], explanation: 'Adding excess substrate cannot reverse allosteric loss of active catalytic units.' },
  ],
  11: [
    { subtopic: 'Human Digestive Enzymes', difficulty: 'intermediate', stem: 'Where does enzymatic digestion of **proteins** begin, and at what optimal pH?', answer: 'Stomach via pepsin at strongly acidic pH (~1.5–2.0)', distractors: ['Mouth via salivary amylase at pH 7.0', 'Large intestine via lipase at pH 9.5', 'Oesophagus via trypsin at pH 8.0'], explanation: 'HCl activates pepsinogen to pepsin and denatures dietary proteins.' },
  ],
  12: [
    { subtopic: 'Light vs Calvin Reactions', difficulty: 'advanced', stem: 'Which enzyme fixes atmospheric $\\text{CO}_2$ onto RuBP during the **Calvin cycle** in the chloroplast stroma?', answer: 'RuBisCO (ribulose-1,5-bisphosphate carboxylase/oxygenase)', distractors: ['ATP synthase', 'DNA helicase', 'Pyruvate kinase'], explanation: 'RuBisCO is Earth’s most abundant enzyme, initiating carbon fixation.' },
    { subtopic: 'C4 & CAM Adaptations', difficulty: 'expert', stem: 'Why do C4 plants (maize, sugarcane) outperform C3 plants in hot, dry tropical climates?', answer: 'PEP carboxylase concentrates $\\text{CO}_2$ in bundle-sheath cells, suppressing wasteful photorespiration', distractors: ['They eliminate chlorophyll completely', 'They absorb only gamma rays', 'They store glucose solely in xylem vessels'], explanation: 'Spatial separation lowers O₂ competition at RuBisCO active sites.' },
  ],
  13: [
    { subtopic: 'Cellular Respiration Compartments', difficulty: 'intermediate', stem: 'Which aerobic respiration stage generates the **overwhelming majority of ATP** (~26–28 of 30–32 total)?', answer: 'Oxidative phosphorylation (ETC + chemiosmosis) on the inner mitochondrial membrane', distractors: ['Glycolysis in the cytosol', 'Link reaction in the nucleus', 'Lactic acid fermentation'], explanation: 'NADH/FADH₂ power proton pumping driving ATP synthase.' },
    { subtopic: 'Terminal Electron Acceptor', difficulty: 'intermediate', stem: 'What serves as the **final electron acceptor** in the aerobic mitochondrial electron transport chain?', answer: 'Molecular oxygen ($\\text{O}_2$), reducing to $\\text{H}_2\\text{O}$', distractors: ['Carbon dioxide ($\\text{CO}_2$)', 'Glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$)', 'Pyruvate'], explanation: 'Without $\\text{O}_2$, ETC backs up and cells revert to fermentation.' },
  ],
  14: [
    { subtopic: 'Mitosis vs Meiosis', difficulty: 'intermediate', stem: 'Which event occurs exclusively in **Meiosis I** (creating genetic recombination) and never in mitosis?', answer: 'Synapsis and crossing-over between homologous chromosomes at Pachytene (Prophase I)', distractors: ['DNA replication during S-phase', 'Chromatid separation at mitotic anaphase', 'Cytokinesis division'], explanation: 'Independent assortment plus crossing-over drive sexual genetic variation.' },
  ],
  15: [
    { subtopic: 'Mendelian Ratios', difficulty: 'intermediate', stem: 'Crossing two double heterozygotes ($AaBb \\times AaBb$) for independently assorting complete-dominance genes yields what phenotypic ratio?', answer: '$9 : 3 : 3 : 1$', distractors: ['$3 : 1$', '$1 : 2 : 1$', '$1 : 1 : 1 : 1$'], explanation: 'Multiplying two independent $3:1$ ratios yields $(3+1)^2 = 9:3:3:1$.' },
  ],
  16: [
    { subtopic: 'Evolutionary Mechanisms', difficulty: 'advanced', stem: 'Which process produces **random non-adaptive** shifts in allele frequencies most sharply in very small populations?', answer: 'Genetic drift (bottleneck and founder effects)', distractors: ['Directed natural selection', 'Convergent wing aerodynamics', 'Artificial cloning'], explanation: 'Sampling error dominates allele dynamics when effective population size $N_e$ is tiny.' },
  ],
  17: [
    { subtopic: 'Ecological Pyramids', difficulty: 'intermediate', stem: 'Why are terrestrial food chains rarely longer than 4–5 trophic levels?', answer: 'Only ~10% of chemical energy transfers to each successive trophic level; ~90% is lost as metabolic heat', distractors: ['Top predators refuse to reproduce', 'Sunlight disappears above trees', 'Decomposers block primary producers'], explanation: 'Lindeman’s 10% efficiency law starves higher trophic levels exponentially.' },
  ],
  18: [
    { subtopic: 'Double Fertilization in Angiosperms', difficulty: 'expert', stem: 'In flowering plants, **double fertilization** produces both a diploid zygote ($2n$) and a:', answer: 'Triploid primary endosperm nucleus ($3n$) that nourishes the developing embryo', distractors: ['Haploid spore ($n$)', 'Tetraploid pollen wall ($4n$)', 'Diploid fruit epidermis only'], explanation: 'One sperm fuses with the egg ($2n$); the second fuses with two polar nuclei ($3n$).' },
  ],
  19: [
    { subtopic: 'Plant Growth Hormones', difficulty: 'intermediate', stem: 'Which plant hormone mediates **phototropism** and **apical dominance** by stimulating cell elongation on the shaded stem side?', answer: 'Auxin (indole-3-acetic acid, IAA)', distractors: ['Abscisic acid (ABA)', 'Ethylene gas exclusively', 'Insulin'], explanation: 'Lateral redistribution of auxin bends shoots toward directional light.' },
  ],
  20: [
    { subtopic: 'Phylum Arthropoda Success', difficulty: 'intermediate', stem: 'Which triad explains why Arthropods dominate animal biodiversity?', answer: 'Chitinous exoskeleton, jointed appendages, segmented tagmata, and rapid metamorphosis', distractors: ['Endoskeleton of pure calcium carbonate alone', 'Absence of nervous systems', 'Exclusive marine sessile lifestyle'], explanation: 'Adaptable body plans allowed invasion of terrestrial, aquatic, and aerial niches.' },
  ],
  21: [
    { subtopic: 'Modes of Natural Selection', difficulty: 'advanced', stem: 'When intermediate birth weights survive best while extremely light and heavy babies face higher mortality, this exemplifies:', answer: 'Stabilizing selection (reduces variance around mean)', distractors: ['Directional selection', 'Disruptive (diversifying) selection', 'Genetic mutation alone'], explanation: 'Stabilizing selection narrows phenotypic distribution around the optimum.' },
  ],
  22: [
    { subtopic: 'Homeostatic Feedback', difficulty: 'intermediate', stem: 'Regulation of blood glucose by antagonistic **insulin** and **glucagon** demonstrates:', answer: 'Negative feedback maintaining dynamic physiological set-point equilibrium', distractors: ['Positive runaway feedback', 'Irreversible apoptosis', 'Photosynthetic phosphorylation'], explanation: 'Negative feedback counteracts deviations back toward baseline.' },
  ],
  23: [
    { subtopic: 'Gram Staining Basis', difficulty: 'advanced', stem: 'Why do **Gram-positive** bacteria retain crystal violet–iodine stain (purple) after alcohol decolourization?', answer: 'Their thick cross-linked peptidoglycan cell wall traps the dye complex as alcohol dehydrates pores', distractors: ['They possess an outer lipopolysaccharide membrane blocking stain entry', 'They contain chlorophyll pigments', 'They lack cell membranes entirely'], explanation: 'Gram-negative thin peptidoglycan + lipid outer membrane decolourizes to pick up safranin pink.' },
  ],
};

const COMMON_TF: TFItem[] = [
  { subtopic: 'Molecular Genetics', difficulty: 'intermediate', statement: 'According to Chargaff’s rule in double-stranded DNA, the molar percentage of adenine equals thymine ($A=T$).', isTrue: true, explanation: 'Complementary base pairing enforces $A=T$ and $G=C$ in dsDNA.' },
  { subtopic: 'Cell Division', difficulty: 'advanced', statement: 'Mitosis reduces the chromosome number by half from diploid ($2n$) to haploid ($n$).', isTrue: false, explanation: 'Mitosis is equational ($2n\\to 2n$); **meiosis** is reductional ($2n\\to n$).' },
  { subtopic: 'Enzymology', difficulty: 'intermediate', statement: 'Enzymes shift the equilibrium constant $K_{\\text{eq}}$ of a reversible biochemical reaction toward products.', isTrue: false, explanation: 'Catalysts lower activation energy only; they never alter $\\Delta G^\\circ$ or $K_{\\text{eq}}$.' },
  { subtopic: 'Respiration', difficulty: 'intermediate', statement: 'Anaerobic fermentation regenerates $\\text{NAD}^+$ so glycolysis can continue producing 2 net ATP per glucose.', isTrue: true, explanation: 'Without regenerating $\\text{NAD}^+$, glycolysis halts completely.' },
];

function buildNumericForTopic(tIdx: number) {
  return (ctx: CourseCtx, k: number): Question => {
    if (tIdx === 9) { // Chargaff's rule!
      const pctA = 14 + (k % 24);
      const pctG = 50 - pctA;
      return makeCourseNum(ctx, { subtopic: "Chargaff's DNA Base Pairing", difficulty: 'intermediate', stem: `Double-stranded DNA contains **${pctA}% adenine** (Sample #${k + 1}). What percentage of **cytosine (C)** does it contain? (Integer only.)`, correctAnswer: String(pctG), explanation: `Since $A=T=${pctA}\\%$, $G+C = 100 - ${2 * pctA} = ${2 * pctG}\\% \\Rightarrow C = ${pctG}\\%$.` });
    }
    if (tIdx === 13) { // Aerobic ATP yield accounting
      const nGluc = 1 + (k % 18);
      const atpNet = nGluc * 32;
      const { options, correctAnswer } = buildNumericOptions(atpNet, [nGluc * 2, nGluc * 38, nGluc * 16, nGluc * 24], 0, 'ATP', ctx.rng);
      return makeCourseMcq(ctx, { subtopic: 'Aerobic Respiration ATP Budget', difficulty: 'advanced', stem: `Using the modern consensus yield (~32 ATP/glucose), calculate total net ATP harvested from completely oxidizing **${nGluc} mole(s)** of glucose.`, options, correctAnswer, explanation: `$${nGluc} \\times 32 = ${atpNet}\\,\\text{ATP}$ (contrast 2 ATP under fermentation).` });
    }
    if (tIdx === 15) { // Hardy-Weinberg p² + 2pq + q² = 1
      const qPct = 4 + (k % 40);
      const q = Math.sqrt(qPct / 100);
      const p = 1 - q;
      const hetPct = 2 * p * q * 100;
      return makeCourseNum(ctx, { subtopic: 'Hardy–Weinberg Carrier Frequency', difficulty: 'expert', stem: `In an equilibrium population, **${qPct}%** display a recessive homozygous trait ($q^2=${fmt(qPct / 100, 2)}$). Calculate the percentage of **heterozygous carriers ($2pq$)** (1 d.p., number only).`, correctAnswer: fmt(hetPct, 1), explanation: `$q = \\sqrt{${fmt(qPct / 100, 2)}} = ${fmt(q, 3)}$, $p = ${fmt(p, 3)}$, so $2pq = ${fmt(hetPct, 1)}\\%$.`, formula: 'p^2 + 2pq + q^2 = 1' });
    }
    if (tIdx === 17) { // Ecology 10% trophic energy transfer
      const prod = 50000 + (k % 30) * 12000;
      const steps = 2 + (k % 3); // 2=sec, 3=tert, 4=quat
      const avail = prod * Math.pow(0.1, steps);
      return makeCourseNum(ctx, { subtopic: 'Ecological 10% Energy Rule', difficulty: 'intermediate', stem: `Producers capture $${prod.toLocaleString()}\\,\\text{kJ}$. Using Lindeman’s $10\\%$ transfer efficiency, enter energy reaching trophic level **${steps + 1}** in $\\text{kJ}$ (1 d.p., number only).`, correctAnswer: fmt(avail, 1), explanation: `$${prod}\\times(0.1)^{${steps}} = ${fmt(avail, 1)}\\,\\text{kJ}$.` });
    }
    if (tIdx === 0 || tIdx === 5) { // Microscopy magnification M = Image / Actual
      const obj = pick([4, 10, 40, 100], k);
      const oc = pick([10, 15, 20], k);
      const imgMm = 2 + (k % 15) * 1.4;
      const actUm = (imgMm * 1000) / (obj * oc);
      return makeCourseNum(ctx, { subtopic: 'Microscopy Scale Calculation', difficulty: 'advanced', stem: `Under a $${oc}\\times$ eyepiece and $${obj}\\times$ objective ($M=${obj * oc}\\times$), a cell image measures $${fmt(imgMm, 1)}\\,\\text{mm}$. Compute its actual diameter in **micrometres ($\\mu$m)** (2 d.p., number only).`, correctAnswer: fmt(actUm, 2), explanation: `$\\text{Actual} = \\frac{\\text{Image}}{M} = \\frac{${fmt(imgMm * 1000, 0)}\\,\\mu\\text{m}}{${obj * oc}} = ${fmt(actUm, 2)}\\,\\mu\\text{m}$.` });
    }
    // Surface area / volume or water potential Ψ = Ψs + Ψp
    const psiS = -(0.4 + (k % 20) * 0.15);
    const psiP = 0.2 + (Math.floor(k / 3) % 12) * 0.1;
    return makeCourseNum(ctx, { subtopic: 'Cell Water Potential (Ψ = Ψs + Ψp)', difficulty: 'advanced', stem: `A turgid plant cell has solute potential $\\Psi_s = ${fmt(psiS, 2)}\\,\\text{MPa}$ and pressure potential $\\Psi_p = +${fmt(psiP, 2)}\\,\\text{MPa}$ (Trial #${k + 1}). Compute total water potential $\\Psi$ in $\\text{MPa}$ (2 d.p., number only).`, correctAnswer: fmt(psiS + psiP, 2), explanation: `$\\Psi = \\Psi_s + \\Psi_p = ${fmt(psiS, 2)} + ${fmt(psiP, 2)} = ${fmt(psiS + psiP, 2)}\\,\\text{MPa}$.` });
  };
}

function buildTopic(ctx: CourseCtx, target: number, tIdx: number): Question[] {
  return fillConceptualTopic(ctx, target, CONCEPTS[tIdx] || CONCEPTS[0], COMMON_TF, buildNumericForTopic(tIdx));
}

let cached: Question[] | null = null;
export function getBio101QuestionBank(): Question[] {
  if (!cached) cached = buildCourseBank('bio-101', 'bio101', 20260801, TOPICS, buildTopic);
  return cached;
}
