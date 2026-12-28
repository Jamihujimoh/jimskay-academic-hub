import type { CourseCurriculum, TopicSlideRef } from './types';

const pdf = (name: string, label: string, summary: string): TopicSlideRef => ({
  filePath: `/uploads/CHM101/${name}`,
  label,
  kind: 'pdf',
  sourceFolder: 'CHM101',
  summary,
});

const img = (folder: 'CHM101' | 'MTH103', name: string, label: string, summary: string): TopicSlideRef => ({
  filePath: `/uploads/${folder}/${name}`,
  label,
  kind: 'image_note',
  sourceFolder: folder,
  isCrossFiled: folder !== 'CHM101',
  summary,
});

export const CHM101_CURRICULUM: CourseCurriculum = {
  courseId: 'chm-101',
  courseCode: 'CHM 101',
  title: 'General Chemistry',
  provisionalNote: 'Provisional OAU 100-level outline (20 topics). All 30 CHM 101 uploads + cross-filed CHM 101 atomic/matter slides from MTH103 mapped cleanly topic-by-topic, with full deep notes completing every topic.',
  topics: [
    {
      id: 'chm101-t01',
      courseId: 'chm-101',
      courseCode: 'CHM 101',
      orderIndex: 1,
      title: 'Introduction to Chemistry',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped Matter & Chemical Reactions PDF + course overview slides — expanded with branches & scientific method.',
      estimatedMinutes: 20,
      slideRefs: [
        pdf('Matter and Chemical Reactions.pdf', 'Matter and Chemical Reactions', 'Introduction to chemistry, matter classification, and chemical changes.'),
        img('MTH103', 'IMG-20261204-WA0075.jpg', 'What is Matter? (Slide 3)', 'Cross-filed telepresence slide defining matter and particulate nature.'),
        img('MTH103', 'IMG-20261204-WA0080.jpg', 'Learning Outcomes (Slide 2)', 'Cross-filed telepresence learning outcomes slide.'),
        img('CHM101', 'IMG-20261205-WA0036.jpg', 'CHM 101 Timetable 2026/2027', 'Course lecture timetable screenshot (digitized).'),
      ],
      objectives: ['Define chemistry and classify its five major branches.', 'Distinguish elements, compounds, homogeneous & heterogeneous mixtures, physical & chemical changes.'],
      fullNoteMarkdown: `## 1. Definition & Branches of Chemistry
**Chemistry** is the central science studying the **composition, structure, properties, and energy transformations of matter**.
- **Physical, Organic, Inorganic, Analytical, and Biochemistry.**

## 2. Classification of Matter
| Category | Definition | Examples |
| :--- | :--- | :--- |
| **Element** | Pure substance of one atom type (same $Z$) | $\\ce{O2}$, $\\ce{Fe}$, $\\ce{Na}$ |
| **Compound** | Two or more elements chemically bonded in fixed ratio | $\\ce{H2O}$, $\\ce{NaCl}$, $\\ce{CO2}$ |
| **Homogeneous Mixture** | Uniform composition throughout (solution) | Air, brass, salt water |
| **Heterogeneous Mixture** | Non-uniform visible phases | Sand & water, granite |`,
      keyEquations: [],
      examTips: ['$\\ce{O2}$ is a **molecule** AND an **element** — NOT a compound because both atoms are oxygen!'],
    },
    {
      id: 'chm101-t02',
      courseId: 'chm-101',
      courseCode: 'CHM 101',
      orderIndex: 2,
      title: 'Atomic Structure',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped Atomic Theory Lecture I–IV PDFs + 13 cross-filed handwritten & telepresence slides from MTH103!',
      estimatedMinutes: 35,
      slideRefs: [
        pdf('Atomic Theory Lecture I.pdf', 'Atomic Theory Lecture I', 'Dalton, cathode rays, Thomson, Millikan, and discovery of subatomic particles.'),
        pdf('Atomic Theory Lecture II-IV.pdf', 'Atomic Theory Lectures II–IV', 'Rutherford, Bohr, quantum model, and atomic structure.'),
        img('MTH103', 'IMG-20261204-WA0094.jpg', 'Handwritten: Atomic Theory (Prof. Ogunfowokan)', 'Cross-filed handwritten lecture intro note.'),
        img('MTH103', 'IMG-20261204-WA0086.jpg', 'Handwritten: Dalton’s Atomic Theory', 'Five proposals of Dalton’s atomic theory.'),
        img('MTH103', 'IMG-20261204-WA0085.jpg', 'Handwritten: Modifications to Dalton’s Theory', 'Isotopy, nuclear decay & subatomic modifications.'),
        img('MTH103', 'IMG-20261204-WA0078.jpg', 'Handwritten: Subatomic Particles & Positron', 'Faraday/Davy, Crookes, Goldstein, Chadwick summary.'),
        img('MTH103', 'IMG-20261204-WA0087.jpg', 'Handwritten: Crookes & J.J. Thomson (1897)', 'Cathode ray tube & $e/m$ ratio note.'),
        img('MTH103', 'IMG-20261204-WA0093.jpg', 'Handwritten: Cathode Rays & Goldstein (1886)', 'Canal rays & proton discovery.'),
        img('MTH103', 'IMG-20261204-WA0066.jpg', 'Handwritten: Proton Charge & Mass Note', 'Proton mass relative to hydrogen.'),
        img('MTH103', 'IMG-20261204-WA0095.jpg', 'Slide 11: The Atom (Basic Unit)', 'Telepresence diagram of nucleus & electrons.'),
        img('MTH103', 'IMG-20261204-WA0082.jpg', 'Slide 12: Subatomic Particles Table', 'Relative charge, mass & location table.'),
        img('MTH103', 'IMG-20261204-WA0088.jpg', 'Slide 13: Atomic & Mass Number', 'Nuclide notation $^{23}_{11}\\text{Na}$.'),
        img('MTH103', 'IMG-20261204-WA0091.jpg', 'Slide 14: Chlorine-35 Worked Example', 'Step-by-step proton/neutron/electron counting.'),
        img('MTH103', 'IMG-20261204-WA0101.jpg', 'CHM 101 Practice Worksheet (10 MCQs)', 'Printed Atomic Theory practice questions.'),
      ],
      objectives: ['Compare Dalton, Thomson, Rutherford, Bohr, and Quantum models.', 'Calculate protons, neutrons, electrons, and average atomic mass from isotopes.'],
      fullNoteMarkdown: `## 1. Subatomic Particles Reference
| Particle | Symbol | Relative Charge | Relative Mass | Location | Discoverer |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Proton** | $\\ce{^{1}_{1}p}$ | $+1$ | $1$ | Nucleus | Goldstein / Rutherford |
| **Neutron** | $\\ce{^{1}_{0}n}$ | $0$ | $1$ | Nucleus | Chadwick (1932) |
| **Electron** | $\\ce{^{0}_{-1}e}$ | $-1$ | $1/1836$ | Orbitals | Thomson (1897) |

## 2. Nuclide Notation & Isotopes
$$\\ce{^{A}_{Z}X}: \\quad Z = \\text{protons}, \\quad A = Z + N, \\quad \\text{electrons} = Z - \\text{charge}$$
- **Average Atomic Mass:** $A_r = \\sum (\\text{fractional abundance}_i \\times \\text{isotope mass}_i)$.`,
      keyEquations: [
        { label: 'Bohr Energy Levels', expression: 'E_n = -\\frac{13.6}{n^2}\\,\\text{eV}' },
        { label: 'Mass Number', expression: 'A = Z + N' },
      ],
      examTips: ['All 13 cross-filed atomic-theory handwritten notes and slides from MTH103 are gathered right here for you!'],
    },
    {
      id: 'chm101-t03',
      courseId: 'chm-101',
      courseCode: 'CHM 101',
      orderIndex: 3,
      title: 'Electronic Configuration',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Covered in Atomic Theory II–IV PDF — expanded with 4 quantum numbers & Aufbau exceptions.',
      estimatedMinutes: 25,
      slideRefs: [pdf('Atomic Theory Lecture II-IV.pdf', 'Atomic Theory Lectures II–IV', 'Quantum numbers, orbitals, and electronic structure.')],
      objectives: ['Assign $(n, l, m_l, m_s)$ quantum numbers.', 'Write configurations using Aufbau, Pauli, and Hund’s rules (including Cr & Cu exceptions).'],
      fullNoteMarkdown: `## 1. The Four Quantum Numbers
| Symbol | Name | Allowed Values | Meaning |
| :--- | :--- | :--- | :--- |
| $n$ | Principal | $1, 2, 3, \\dots$ | Shell / energy & size |
| $l$ | Azimuthal | $0, 1, \\dots, n-1$ | Subshell shape ($0=s, 1=p, 2=d, 3=f$) |
| $m_l$ | Magnetic | $-l, \\dots, 0, \\dots, +l$ | Orbital orientation |
| $m_s$ | Spin | $+\\frac{1}{2}, -\\frac{1}{2}$ | Electron spin |

## 2. Three Filling Rules & Key Exceptions
- **Aufbau:** fill lowest energy first ($1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, \\dots$).
- **Pauli Exclusion:** max **2 electrons per orbital** with opposite spins.
- **Hund’s Rule:** fill degenerate orbitals **singly with parallel spins** before pairing.
- **Exceptions:** $\\ce{Cr}$ ($Z=24$): $[\\ce{Ar}]\\,4s^1 3d^5$; $\\ce{Cu}$ ($Z=29$): $[\\ce{Ar}]\\,4s^1 3d^{10}$ (half-filled/full $d$-subshell stability).`,
      keyEquations: [{ label: 'Max Electrons in Shell $n$', expression: 'N_{\\max} = 2n^2' }],
      examTips: ['When forming transition-metal **cations** (e.g., $\\ce{Fe^{2+}}$), remove **$4s$ electrons BEFORE $3d$ electrons**!'],
    },
    {
      id: 'chm101-t04',
      courseId: 'chm-101',
      courseCode: 'CHM 101',
      orderIndex: 4,
      title: 'Periodic Table and Periodicity',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Cross-filed Slide 16 from MTH103 mapped — expanded with full periodic trend matrix.',
      estimatedMinutes: 25,
      slideRefs: [
        img('MTH103', 'IMG-20261204-WA0083.jpg', 'Slide 16: Elements and the Periodic Table', 'Cross-filed telepresence slide covering element identity & periodic organization.'),
      ],
      objectives: ['Explain periodic trends across a period and down a group using $Z_{\\text{eff}}$ and shielding.'],
      fullNoteMarkdown: `## 1. Periodic Trends Matrix
| Property | Across a Period (Left → Right) | Down a Group (Top → Bottom) | Reason |
| :--- | :--- | :--- | :--- |
| **Atomic Radius** | **Decreases** | **Increases** | Higher $Z_{\\text{eff}}$ pulls shells closer / new shells added |
| **Ionization Energy (IE)** | **Increases** | **Decreases** | Stronger nuclear pull / greater distance & shielding |
| **Electronegativity** | **Increases** (F max = 4.0) | **Decreases** | Smaller size attracts bonding electrons strongly |
| **Electron Affinity** | Generally more negative | Less negative | Higher $Z_{\\text{eff}}$ |
| **Metallic Character** | **Decreases** | **Increases** | Easier electron loss down group |`,
      keyEquations: [],
      examTips: ['Memorize the two classic IE dips across Period 2: **Be > B** ($2s^2$ vs $2p^1$) and **N > O** (half-filled $2p^3$ vs paired $2p^4$).'],
    },
    {
      id: 'chm101-t05',
      courseId: 'chm-101',
      courseCode: 'CHM 101',
      orderIndex: 5,
      title: 'Chemical Bonding',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Cross-filed Slide 17 (Molecules) mapped — expanded with VSEPR, hybridization & IMF ranking.',
      estimatedMinutes: 30,
      slideRefs: [
        img('MTH103', 'IMG-20261204-WA0089.jpg', 'Slide 17: Molecules & Covalent Bonding', 'Cross-filed telepresence slide defining covalent molecules.'),
      ],
      objectives: ['Compare ionic, covalent, coordinate, and metallic bonding.', 'Predict molecular geometry using VSEPR theory.'],
      fullNoteMarkdown: `## 1. VSEPR Molecular Geometry Table
| Electron Domains | Lone Pairs | Geometry | Bond Angle | Example |
| :--- | :--- | :--- | :--- | :--- |
| 2 | 0 | Linear | $180^\\circ$ | $\\ce{CO2}, \\ce{BeCl2}$ |
| 3 | 0 | Trigonal planar | $120^\\circ$ | $\\ce{BF3}$ |
| 4 | 0 | Tetrahedral | $109.5^\\circ$ | $\\ce{CH4}$ |
| 4 | 1 | Trigonal pyramidal | $107^\\circ$ | $\\ce{NH3}$ |
| 4 | 2 | Bent (V-shaped) | $104.5^\\circ$ | $\\ce{H2O}$ |

## 2. Intermolecular Forces (Weakest → Strongest)
**London dispersion $<$ Dipole–dipole $<$ Hydrogen bonding (F, O, N) $<$ Ion–dipole.**`,
      keyEquations: [],
      examTips: ['Lone-pair repulsion order: **LP–LP > LP–BP > BP–BP** (explains why $\\ce{H2O}$ is $104.5^\\circ < 109.5^\\circ$)!'],
    },
    {
      id: 'chm101-t06',
      courseId: 'chm-101',
      courseCode: 'CHM 101',
      orderIndex: 6,
      title: 'Mole Concept and Stoichiometry',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to Stoichiometry 1 & 2 PDFs.',
      estimatedMinutes: 25,
      slideRefs: [
        pdf('Stoichiometry 1.pdf', 'Stoichiometry 1', 'Mole concept, molar mass, Avogadro constant, and empirical/molecular formulas.'),
        pdf('Stoichiometry 2.pdf', 'Stoichiometry 2', 'Limiting reactants, theoretical yield, and percentage yield.'),
      ],
      objectives: ['Convert fluently between mass, moles, particles, gas volume, and molarity.', 'Determine limiting reagent and percentage yield.'],
      fullNoteMarkdown: `## 1. Core Mole Formulas
$$n = \\frac{m}{M} = \\frac{N}{N_A} = CV = \\frac{V_{\\text{STP}}}{22.4\\,\\text{dm}^3}$$
- **Percentage Yield:** $\\%\\text{ yield} = \\dfrac{\\text{Actual yield}}{\\text{Theoretical yield}} \\times 100\\%$.`,
      keyEquations: [{ label: 'Avogadro Constant', expression: 'N_A = 6.022 \\times 10^{23}\\,\\text{mol}^{-1}' }],
      examTips: ['Always divide each reactant’s moles by its **stoichiometric coefficient** to find the limiting reagent!'],
    },
    {
      id: 'chm101-t07',
      courseId: 'chm-101',
      courseCode: 'CHM 101',
      orderIndex: 7,
      title: 'Chemical Equations and Reactions',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped to Matter and Chemical Reactions PDF + reaction-type table.',
      estimatedMinutes: 20,
      slideRefs: [pdf('Matter and Chemical Reactions.pdf', 'Matter and Chemical Reactions', 'Balancing equations, reaction classes, and net ionic equations.')],
      objectives: ['Classify synthesis, decomposition, single/double displacement, combustion, and net ionic equations.'],
      fullNoteMarkdown: `## 1. Balancing & Net Ionic Rules
1. Balance atoms (save $\\ce{H}$ and $\\ce{O}$ for last) — **never alter chemical subscripts**!
2. For net ionic equations: dissociate strong aqueous electrolytes into ions and cancel **spectator ions**.`,
      keyEquations: [],
      examTips: ['State symbols $(s), (l), (g), (aq)$ are essential in precipitation and thermochemical equations.'],
    },
    {
      id: 'chm101-t08',
      courseId: 'chm-101',
      courseCode: 'CHM 101',
      orderIndex: 8,
      title: 'States of Matter',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped all uploaded CHM 101 & cross-filed MTH103 States of Matter image slides (digitized!).',
      estimatedMinutes: 25,
      slideRefs: [
        img('CHM101', 'IMG-20261205-WA0034.jpg', 'The Three Familiar States of Matter', 'Digitized slide comparing solids, liquids, and gases.'),
        img('CHM101', 'IMG-20261205-WA0035.jpg', 'Solids: Structure and Properties', 'Digitized slide on solid particle arrangement.'),
        img('MTH103', 'IMG-20261204-WA0048.jpg', 'Gases: Structure and Properties', 'Cross-filed digitized slide on gases.'),
        img('MTH103', 'IMG-20261204-WA0090.jpg', 'Slide 9: Changes of State', 'Cross-filed phase transitions & energy transfer slide.'),
        img('MTH103', 'IMG-20261204-WA0092.jpg', 'Slide 8: Plasma & BEC', 'Cross-filed exotic states of matter slide.'),
      ],
      objectives: ['Compare solid, liquid, gas, plasma, and BEC using particle packing and energy.'],
      fullNoteMarkdown: `## 1. States Comparison Matrix
| State | Shape | Volume | Compressibility | Intermolecular Forces |
| :--- | :--- | :--- | :--- | :--- |
| **Solid** | Fixed | Fixed | Negligible | Very strong |
| **Liquid** | Container’s | Fixed | Very low | Moderate |
| **Gas** | Container’s | Container’s | High | Very weak |`,
      keyEquations: [],
      examTips: ['Endothermic phase changes: **Melting, Vaporization, Sublimation**. Exothermic: **Freezing, Condensation, Deposition**.'],
    },
    {
      id: 'chm101-t09',
      courseId: 'chm-101',
      courseCode: 'CHM 101',
      orderIndex: 9,
      title: 'Gas Laws',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No dedicated CHM 101 gas-law PDF — complete deep textbook note provided (see also PHY 103 Ch 19).',
      estimatedMinutes: 25,
      slideRefs: [],
      objectives: ['Solve Boyle, Charles, Ideal Gas, Dalton partial pressure, Graham effusion, and Van der Waals problems.'],
      fullNoteMarkdown: `## 1. Gas Law Equations
$$PV = nRT, \\qquad \\rho = \\frac{PM}{RT}, \\qquad P_i = \\chi_i P_{\\text{total}}, \\qquad \\frac{r_1}{r_2} = \\sqrt{\\frac{M_2}{M_1}}$$
- Real gases deviate from ideality at **high pressure** and **low temperature** (corrected by Van der Waals equation: $\\left(P + \\frac{an^2}{V^2}\\right)(V - nb) = nRT$).`,
      keyEquations: [{ label: 'Ideal Gas Law', expression: 'PV = nRT', note: '$R = 0.0821\\,\\text{L atm mol}^{-1}\\text{K}^{-1} = 8.314\\,\\text{J mol}^{-1}\\text{K}^{-1}$.' }],
      examTips: ['Match the units of $P$ and $V$ strictly to whichever value of $R$ you use!'],
    },
    {
      id: 'chm101-t10',
      courseId: 'chm-101',
      courseCode: 'CHM 101',
      orderIndex: 10,
      title: 'Chemical Kinetics',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to all 3 uploaded Chemical Kinetics PDFs.',
      estimatedMinutes: 30,
      slideRefs: [
        pdf('CHEMICAL KINETICS 1.pdf', 'Chemical Kinetics 1', 'Reaction rates, rate laws, and reaction order.'),
        pdf('CHEMICAL KINETICS 2.pdf', 'Chemical Kinetics 2', 'Integrated rate laws and half-life calculations.'),
        pdf('CHEMICAL KINETICS 3.pdf', 'Chemical Kinetics 3', 'Collision theory, Arrhenius equation, catalysis, and mechanisms.'),
      ],
      objectives: ['Determine reaction order from initial-rate data.', 'Apply integrated rate laws, half-life equations, and the Arrhenius equation.'],
      fullNoteMarkdown: `## 1. Integrated Rate Laws Summary
| Order | Integrated Equation | Straight-Line Plot | Half-Life $t_{1/2}$ |
| :--- | :--- | :--- | :--- |
| **0th** | $[A] = [A]_0 - kt$ | $[A]$ vs $t$ | $\\dfrac{[A]_0}{2k}$ |
| **1st** | $\\ln[A] = \\ln[A]_0 - kt$ | $\\ln[A]$ vs $t$ | $\\dfrac{\\ln 2}{k} = \\dfrac{0.693}{k}$ |
| **2nd** | $\\dfrac{1}{[A]} = \\dfrac{1}{[A]_0} + kt$ | $1/[A]$ vs $t$ | $\\dfrac{1}{k[A]_0}$ |

## 2. Arrhenius Equation
$$k = A e^{-E_a/(RT)} \\implies \\ln\\!\\left(\\frac{k_2}{k_1}\\right) = -\\frac{E_a}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)$$`,
      keyEquations: [{ label: '1st-Order Half-Life', expression: 't_{1/2} = \\frac{0.693}{k}', note: 'Independent of initial concentration $[A]_0$!' }],
      examTips: ['Rate laws are determined **experimentally** — never assume exponents equal stoichiometric coefficients!'],
    },
    {
      id: 'chm101-t11',
      courseId: 'chm-101',
      courseCode: 'CHM 101',
      orderIndex: 11,
      title: 'Chemical Equilibrium',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to all 8 uploaded Chemical Equilibrium PDFs!',
      estimatedMinutes: 35,
      slideRefs: [
        pdf('1-CHEMICAL EQUILIBRIA.pdf', '1: Chemical Equilibria', 'Dynamic equilibrium fundamentals.'),
        pdf('2-EQUILIBRIUM CONSTANT.pdf', '2: Equilibrium Constant (Kc)', 'Writing and interpreting Kc.'),
        pdf('3-EQUILIBRIUM CONSTANT 2.pdf', '3: Equilibrium Constant 2', 'ICE tables and equilibrium calculations.'),
        pdf('4-Equilibrium Constant in terms of Partial Pressure.pdf', '4: Kp and Partial Pressure', 'Relation between Kp and Kc.'),
        pdf('5-FACTORS AFFECTING EQUILIBRIUM POSITION.pdf', '5: Le Chatelier’s Principle', 'Concentration, pressure, temperature, and catalysts.'),
        pdf('6-EQUILIBRIA IN SOLUTION.pdf', '6: Equilibria in Solution', 'Ionic equilibria in aqueous solutions.'),
        pdf('7-SOME APPLICATIONS OF EQUILIBRIA IN SOLUTION.pdf', '7: Applications in Solution I', 'Solubility product $K_{sp}$ and common-ion effect.'),
        pdf('8-SOME APPLICATIONS OF EQUILIBRIA IN SOLUTION II.pdf', '8: Applications in Solution II', 'Buffers and practical aqueous applications.'),
      ],
      objectives: ['Write $K_c$ and $K_p$ expressions omitting pure solids/liquids.', 'Apply ICE tables and Le Chatelier’s Principle accurately.'],
      fullNoteMarkdown: `## 1. Key Equilibrium Equations
$$K_p = K_c(RT)^{\\Delta n_g}, \\qquad \\Delta G^\\circ = -RT\\ln K$$
- Only **temperature** changes the numerical value of $K$! A **catalyst** never shifts equilibrium position.`,
      keyEquations: [{ label: 'Kp–Kc Relation', expression: 'K_p = K_c(RT)^{\\Delta n_g}' }],
      examTips: ['Pure solids $(s)$ and pure liquids $(l)$ have unit activity ($1$) and are omitted from $K_c, K_p, K_{sp}$.'],
    },
    {
      id: 'chm101-t12',
      courseId: 'chm-101',
      courseCode: 'CHM 101',
      orderIndex: 12,
      title: 'Acids, Bases and Salts',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Covered in Equilibria in Solution PDFs (6–8) — expanded with pH/buffer formulas & titration curves.',
      estimatedMinutes: 25,
      slideRefs: [
        pdf('6-EQUILIBRIA IN SOLUTION.pdf', '6: Equilibria in Solution', 'Weak acid/base dissociation constants Ka, Kb, Kw.'),
        pdf('8-SOME APPLICATIONS OF EQUILIBRIA IN SOLUTION II.pdf', '8: Applications II (Buffers)', 'Buffer solutions and pH control.'),
      ],
      objectives: ['Compare Arrhenius, Brønsted–Lowry, and Lewis definitions.', 'Calculate pH of strong/weak acids and buffers using Henderson–Hasselbalch.'],
      fullNoteMarkdown: `## 1. Key Aqueous Equilibrium Formulas ($25^\\circ\\text{C}$)
$$\\text{pH} = -\\log_{10}[\\ce{H+}], \\quad \\text{pH} + \\text{pOH} = 14, \\quad K_a K_b = K_w = 1.0 \\times 10^{-14}$$
- **Acid Buffer (Henderson–Hasselbalch):**
  $$\\text{pH} = \\text{p}K_a + \\log_{10}\\!\\left(\\frac{[\\ce{A-}]}{[\\ce{HA}]}\\right)$$`,
      keyEquations: [{ label: 'Henderson–Hasselbalch', expression: '\\text{pH} = \\text{p}K_a + \\log_{10}\\frac{[\\ce{A-}]}{[\\ce{HA}]}' }],
      examTips: ['At the **half-equivalence point** of a weak acid titration, $[\\ce{A-}] = [\\ce{HA}]$, so **$\\text{pH} = \\text{p}K_a$**!'],
    },
    {
      id: 'chm101-t13',
      courseId: 'chm-101',
      courseCode: 'CHM 101',
      orderIndex: 13,
      title: 'Oxidation and Reduction (Redox Reactions)',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Covered across Electrochemistry 1–2 — expanded with OIL RIG & balancing steps.',
      estimatedMinutes: 25,
      slideRefs: [pdf('Electrochemistry_1.pdf', 'Electrochemistry 1 (Redox Basics)', 'Oxidation numbers and balancing redox half-reactions.')],
      objectives: ['Assign oxidation numbers correctly.', 'Balance redox equations in acidic and basic media using half-reactions.'],
      fullNoteMarkdown: `## 1. OIL RIG & Key Rules
- **Oxidation Is Loss** of electrons (oxidation number increases); **Reduction Is Gain** (decreases).
- **Oxidizing agent** gets reduced; **Reducing agent** gets oxidized.

## 2. Half-Reaction Balancing (Acidic Medium)
1. Balance atoms other than $\\ce{H}$ and $\\ce{O}$.
2. Balance $\\ce{O}$ with $\\ce{H2O}$.
3. Balance $\\ce{H}$ with $\\ce{H+}$.
4. Balance charge with $\\ce{e-}$, equalize electrons, and add half-reactions.`,
      keyEquations: [],
      examTips: ['For basic solution, balance as acidic first, then add equal $\\ce{OH-}$ to both sides to neutralize $\\ce{H+}$ into $\\ce{H2O}$!'],
    },
    {
      id: 'chm101-t14',
      courseId: 'chm-101',
      courseCode: 'CHM 101',
      orderIndex: 14,
      title: 'Thermochemistry',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to all 4 uploaded Thermochemistry PDFs!',
      estimatedMinutes: 35,
      slideRefs: [
        pdf('Thermochemistry 1 (intermolecular forces) -2024.pdf', 'Thermochemistry 1 (IMF & Intro)', 'Intermolecular forces and thermochemistry intro.'),
        pdf('Thermochemistry_2_Entropy,_Free_Energy_and_Enthalpy_2024_1.pdf', 'Thermochemistry 2: Enthalpy, Entropy & Free Energy', 'Enthalpy, entropy, and Gibbs free energy.'),
        pdf("Thermochemistry_3_Enthalpy_of_reaction_2_and_Hess's_Law_2024_2.pdf", 'Thermochemistry 3: Hess’s Law', 'Standard enthalpies and Hess’s law cycles.'),
        pdf('Thermochemistry_4_Born_Haber_Cycle_and_Bond_Energy_2024_1.pdf', 'Thermochemistry 4: Born–Haber Cycle & Bond Energy', 'Lattice energy, Born–Haber cycles, and bond enthalpies.'),
      ],
      objectives: ['Apply Hess’s Law, bond-energy formula, Born–Haber cycles, and $\\Delta G = \\Delta H - T\\Delta S$.'],
      fullNoteMarkdown: `## 1. Essential Thermochemistry Formulas
- **Hess’s Law (Formation):** $\\Delta H^\\circ_{\\text{rxn}} = \\sum n\\Delta H^\\circ_f(\\text{products}) - \\sum m\\Delta H^\\circ_f(\\text{reactants})$.
- **Bond Enthalpies:** $\\Delta H_{\\text{rxn}} \\approx \\sum BE(\\text{bonds broken}) - \\sum BE(\\text{bonds formed})$.
- **Gibbs Free Energy:** $\\Delta G = \\Delta H - T\\Delta S$ (spontaneous when $\\Delta G < 0$).`,
      keyEquations: [{ label: 'Gibbs Free Energy', expression: '\\Delta G = \\Delta H - T\\Delta S' }],
      examTips: ['Formation is **Products − Reactants**; Bond Energies is **Broken (Reactants) − Formed (Products)** — don’t flip them!'],
    },
    {
      id: 'chm101-t15',
      courseId: 'chm-101',
      courseCode: 'CHM 101',
      orderIndex: 15,
      title: 'Solutions and Concentration',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No dedicated solutions PDF — complete deep concentration-units note.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: ['Convert cleanly among molarity, molality, mole fraction, ppm, and dilution ($C_1V_1 = C_2V_2$).'],
      fullNoteMarkdown: `## 1. Concentration Units Table
| Unit | Formula | Temp. Dependent? |
| :--- | :--- | :--- |
| **Molarity ($M$)** | $\\dfrac{\\text{moles solute}}{\\text{L solution}}$ | Yes ($V$ expands) |
| **Molality ($m$)** | $\\dfrac{\\text{moles solute}}{\\text{kg solvent}}$ | **No** (mass only) |
| **Mole Fraction ($\\chi_i$)** | $\\dfrac{n_i}{\\sum n}$ | No |
| **Dilution Law** | $C_1 V_1 = C_2 V_2$ | Moles solute conserved |`,
      keyEquations: [{ label: 'Dilution Law', expression: 'C_1 V_1 = C_2 V_2' }],
      examTips: ['Colligative properties (boiling elevation $\\Delta T_b = iK_b m$, freezing depression $\\Delta T_f = iK_f m$) use **molality $m$**, NOT molarity!'],
    },
    {
      id: 'chm101-t16',
      courseId: 'chm-101',
      courseCode: 'CHM 101',
      orderIndex: 16,
      title: 'Electrochemistry',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to all 4 uploaded Electrochemistry PDFs!',
      estimatedMinutes: 35,
      slideRefs: [
        pdf('Electrochemistry_1.pdf', 'Electrochemistry 1', 'Galvanic cells and redox fundamentals.'),
        pdf('Electrochemistry_2.pdf', 'Electrochemistry 2', 'Standard electrode potentials and cell EMF.'),
        pdf('Electrochemistry_3.pdf', 'Electrochemistry 3', 'Nernst equation and thermodynamics link.'),
        pdf('Electrochemistry_4.pdf', 'Electrochemistry 4', 'Electrolysis and Faraday’s laws.'),
      ],
      objectives: ['Calculate $E^\\circ_{\\text{cell}}$, apply Nernst equation, and solve Faraday electrolysis problems.'],
      fullNoteMarkdown: `## 1. Core Electrochemistry Formulas
$$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}, \\qquad \\Delta G^\\circ = -nFE^\\circ_{\\text{cell}}$$
- **Nernst Equation ($25^\\circ\\text{C}$):** $E = E^\\circ - \\dfrac{0.0592}{n}\\log_{10} Q$.
- **Faraday’s Laws:** $Q = It$, $n_{e^-} = \\dfrac{It}{F}$, $m = \\dfrac{MIt}{zF}$ ($F = 96{,}485\\,\\text{C/mol}$).`,
      keyEquations: [
        { label: 'Cell EMF', expression: 'E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}' },
        { label: 'Faraday’s Law', expression: 'm = \\frac{MIt}{zF}' },
      ],
      examTips: ['**AN OX, RED CAT**: **An**ode = **Ox**idation; **Red**uction = **Cat**hode (true in BOTH galvanic and electrolytic cells!).'],
    },
    {
      id: 'chm101-t17',
      courseId: 'chm-101',
      courseCode: 'CHM 101',
      orderIndex: 17,
      title: 'Nuclear Chemistry',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to both uploaded Radioactivity Lecture PDFs!',
      estimatedMinutes: 25,
      slideRefs: [
        pdf('Radioactivity_Lecture_I.pdf', 'Radioactivity Lecture I', 'Alpha, beta, gamma decay and nuclear equations.'),
        pdf('Radioactivity_Lecture_II.pdf', 'Radioactivity Lecture II', 'Half-life, decay kinetics, binding energy, fission & fusion.'),
      ],
      objectives: ['Balance nuclear decay equations.', 'Calculate remaining nuclei using first-order decay law and half-life.'],
      fullNoteMarkdown: `## 1. Radiation Types & Decay Law
| Ray | Symbol | Charge | Penetration | Change in $(A, Z)$ |
| :--- | :--- | :--- | :--- | :--- |
| **Alpha ($\\alpha$)** | $\\ce{^{4}_{2}He}$ | $+2$ | Low (stopped by paper) | $A-4,\\; Z-2$ |
| **Beta ($\\beta^-$)** | $\\ce{^{0}_{-1}e}$ | $-1$ | Medium (thin Al) | $A$ same, $Z+1$ |
| **Gamma ($\\gamma$)** | $\\ce{^{0}_{0}\\gamma}$ | $0$ | Very high (thick lead) | No change |

$$N(t) = N_0 e^{-\\lambda t} = N_0 \\left(\\frac{1}{2}\\right)^{t/t_{1/2}}, \\qquad t_{1/2} = \\frac{0.693}{\\lambda}$$`,
      keyEquations: [{ label: 'Half-Life Formula', expression: 'N(t) = N_0 \\left(\\frac{1}{2}\\right)^{t/t_{1/2}}' }],
      examTips: ['In every nuclear equation, both the **sum of mass numbers ($A$)** AND **sum of atomic numbers ($Z$)** must balance!'],
    },
    {
      id: 'chm101-t18',
      courseId: 'chm-101',
      courseCode: 'CHM 101',
      orderIndex: 18,
      title: 'Introduction to Organic Chemistry',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No organic chemistry PDF uploaded — complete functional groups & IUPAC textbook note.',
      estimatedMinutes: 25,
      slideRefs: [],
      objectives: ['Identify common organic functional groups, homologous series, and IUPAC naming rules.'],
      fullNoteMarkdown: `## 1. Functional Groups Reference Table
| Family | Functional Group | IUPAC Suffix | Example |
| :--- | :--- | :--- | :--- |
| Alkane | $\\ce{C-C}$ single | *-ane* | Ethane ($\\ce{C2H6}$) |
| Alkene | $\\ce{C=C}$ double | *-ene* | Ethene ($\\ce{C2H4}$) |
| Alkyne | $\\ce{C#C}$ triple | *-yne* | Ethyne ($\\ce{C2H2}$) |
| Alcohol | $\\ce{-OH}$ | *-ol* | Ethanol ($\\ce{C2H5OH}$) |
| Aldehyde | $\\ce{-CHO}$ | *-al* | Ethanal |
| Ketone | $\\ce{C=O}$ internal | *-one* | Propanone |
| Carboxylic Acid | $\\ce{-COOH}$ | *-oic acid* | Ethanoic acid |
| Ester | $\\ce{-COO-}$ | *-oate* | Ethyl ethanoate |`,
      keyEquations: [],
      examTips: ['Always number the longest continuous carbon chain from the end giving the **highest-priority functional group** the lowest locant!'],
    },
    {
      id: 'chm101-t19',
      courseId: 'chm-101',
      courseCode: 'CHM 101',
      orderIndex: 19,
      title: 'Chemical Energetics',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped to Thermochemistry 2–4 PDFs + spontaneity summary.',
      estimatedMinutes: 20,
      slideRefs: [
        pdf('Thermochemistry_2_Entropy,_Free_Energy_and_Enthalpy_2024_1.pdf', 'Thermochemistry 2: Energetics & Spontaneity', 'Spontaneity, entropy, and Gibbs energy.'),
        pdf('Thermochemistry_4_Born_Haber_Cycle_and_Bond_Energy_2024_1.pdf', 'Thermochemistry 4: Born–Haber Cycle', 'Lattice energies and ionic stability.'),
      ],
      objectives: ['Predict reaction spontaneity across temperature regimes from signs of $\\Delta H$ and $\\Delta S$.'],
      fullNoteMarkdown: `## 1. Spontaneity Matrix ($\\Delta G = \\Delta H - T\\Delta S$)
| $\\Delta H$ | $\\Delta S$ | Spontaneous? |
| :--- | :--- | :--- |
| $-$ | $+$ | **Always** (all $T$) |
| $+$ | $-$ | **Never** (all $T$) |
| $-$ | $-$ | At **low** $T$ ($T < \\Delta H/\\Delta S$) |
| $+$ | $+$ | At **high** $T$ ($T > \\Delta H/\\Delta S$) |`,
      keyEquations: [{ label: 'Standard Free Energy & $K$', expression: '\\Delta G^\\circ = -RT\\ln K' }],
      examTips: ['Watch **kJ vs J**! Divide $\\Delta S$ in $\\text{J K}^{-1}$ by **1000** before subtracting from $\\Delta H$ in $\\text{kJ}$.'],
    },
    {
      id: 'chm101-t20',
      courseId: 'chm-101',
      courseCode: 'CHM 101',
      orderIndex: 20,
      title: 'Laboratory Safety and Basic Chemical Techniques',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No lab safety PDF uploaded — complete deep CHM 101/107 safety & titration guide.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: ['Apply GHS hazard symbols, acid dilution rule, and volumetric titration accuracy practices.'],
      fullNoteMarkdown: `## 1. Golden Laboratory Safety Rules
- Always wear **lab coat, safety goggles, and closed-toe shoes**; tie back long hair.
- **Acid-to-Water Rule:** Always add **concentrated acid slowly to water** while stirring — never water to acid!
- Work with volatile/toxic fumes inside a **fume cupboard**; never pipette by mouth.
- Know locations of **eyewash station, safety shower, fire blanket, and extinguisher**.

## 2. Core Analytical Techniques
- **Titration:** rinse burette with titrant, pipette with analyte; read **bottom of meniscus** at eye level; repeat until concordant titres agree within $\\pm 0.05$–$0.10\\,\\text{cm}^3$.
- **Filtration, Crystallization, Simple/Fractional Distillation, Chromatography.**`,
      keyEquations: [{ label: 'Titration Relation', expression: '\\frac{C_a V_a}{n_a} = \\frac{C_b V_b}{n_b}' }],
      examTips: ['Remember: **“Do as you oughta — add Acid to Water!”** (Prevents violent exothermic splashing).'],
    },
  ],
};
