import type { CourseCurriculum, TopicSlideRef } from './types';

const PHY103_PART1_PDF: TopicSlideRef = {
  filePath: '/uploads/PHY103/PHY103_part 1_new.ppt.pdf',
  label: 'PHY 103 Part 1 Lecture Slides',
  kind: 'pdf',
  sourceFolder: 'PHY103',
  summary: 'Main uploaded PHY 103 lecture slide deck.',
};

const THERMO_CH18_PDF: TopicSlideRef = {
  filePath: '/uploads/PHY101/PHY101_Ch18_Temperature,_Heat_and_the_First_Law_of_Thermodynamics.pdf',
  label: 'Ch 18: Temperature, Heat & First Law of Thermodynamics',
  kind: 'pdf',
  sourceFolder: 'PHY101',
  isCrossFiled: true,
  summary: 'Uploaded in PHY101 folder — covers temperature, expansion, calorimetry, heat transfer & First Law (directly matches PHY 103).',
};

const KINETIC_CH19_PDF: TopicSlideRef = {
  filePath: '/uploads/PHY101/PHY101_Ch 19_The Kinetic Theory of Gases.pdf',
  label: 'Ch 19: The Kinetic Theory of Gases',
  kind: 'pdf',
  sourceFolder: 'PHY101',
  isCrossFiled: true,
  summary: 'Uploaded in PHY101 folder — covers ideal gas law, RMS speed, molar heat capacities & adiabatic processes (PHY 103).',
};

const ENTROPY_PDF: TopicSlideRef = {
  filePath: '/uploads/PHY101/Entropy and the Second Law of Thermodynamics 3.pdf',
  label: 'Entropy and the Second Law of Thermodynamics',
  kind: 'pdf',
  sourceFolder: 'PHY101',
  isCrossFiled: true,
  summary: 'Uploaded in PHY101 folder — covers Second Law, Carnot engines & entropy (PHY 103).',
};

const SHM_PDF: TopicSlideRef = {
  filePath: '/uploads/PHY101/chapter15-oscillations.pdf',
  label: 'Chapter 15: Oscillations (SHM)',
  kind: 'pdf',
  sourceFolder: 'PHY101',
  isCrossFiled: true,
  summary: 'Uploaded in PHY101 folder — full Simple Harmonic Motion lecture deck (also matches PHY 103 Topic 13).',
};

export const PHY103_CURRICULUM: CourseCurriculum = {
  courseId: 'phy-103',
  courseCode: 'PHY 103',
  title: 'General Physics II',
  provisionalNote: 'Provisional OAU 100-level outline (20 topics). Real uploaded PHY 103 PDF plus cross-filed thermodynamics & SHM PDFs from PHY101 mapped topic-by-topic with complete notes.',
  topics: [
    {
      id: 'phy103-t01',
      courseId: 'phy-103',
      courseCode: 'PHY 103',
      orderIndex: 1,
      title: 'Temperature and Heat',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped to Ch 18 PDF + PHY 103 Part 1 slides.',
      estimatedMinutes: 20,
      slideRefs: [THERMO_CH18_PDF, PHY103_PART1_PDF],
      objectives: ['Distinguish temperature, thermal energy, and heat.', 'Convert cleanly between Celsius, Kelvin, and Fahrenheit scales.'],
      fullNoteMarkdown: `## 1. Temperature vs. Heat
- **Temperature:** measure of average translational kinetic energy of particles (dictates direction of heat flow).
- **Heat ($Q$):** energy **in transit** solely because of a temperature difference (measured in Joules, $\\text{J}$).
- **Zeroth Law:** if $A$ is in thermal equilibrium with $C$, and $B$ with $C$, then $A$ and $B$ are in thermal equilibrium with each other.

## 2. Scale Conversions
$$T_K = T_C + 273.15, \\qquad T_F = \\frac{9}{5}T_C + 32, \\qquad \\Delta T_K = \\Delta T_C$$`,
      keyEquations: [{ label: 'Temperature Scales', expression: 'T_K = T_C + 273.15,\\quad T_F = \\frac{9}{5}T_C + 32' }],
      examTips: ['A temperature *change* of $10^\\circ\\text{C}$ equals a change of **$10\\,\\text{K}$** — NEVER add $273.15$ to $\\Delta T$!'],
    },
    {
      id: 'phy103-t02',
      courseId: 'phy-103',
      courseCode: 'PHY 103',
      orderIndex: 2,
      title: 'Thermal Expansion',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped to Ch 18 Thermodynamics PDF + worked example.',
      estimatedMinutes: 20,
      slideRefs: [THERMO_CH18_PDF],
      objectives: ['Apply linear, area, and volume expansion formulas.', 'Explain why $\\beta \\approx 2\\alpha$ and $\\gamma \\approx 3\\alpha$.'],
      fullNoteMarkdown: `## 1. Expansion Formulas
| Type | Formula | Coefficient Relation |
| :--- | :--- | :--- |
| Linear | $\\Delta L = \\alpha L_0 \\Delta T$ | $\\alpha$ ($\\text{K}^{-1}$) |
| Area (Superficial) | $\\Delta A = \\beta A_0 \\Delta T$ | $\\beta \\approx 2\\alpha$ |
| Volume (Cubical) | $\\Delta V = \\gamma V_0 \\Delta T$ | $\\gamma \\approx 3\\alpha$ |

## 2. Anomalous Expansion of Water
Between $0^\\circ\\text{C}$ and $4^\\circ\\text{C}$, water **contracts** on heating and reaches **maximum density at $4^\\circ\\text{C}$**, allowing ice to float and aquatic life to survive underneath.`,
      keyEquations: [{ label: 'Linear & Volume Expansion', expression: '\\Delta L = \\alpha L_0 \\Delta T,\\quad \\Delta V = 3\\alpha V_0 \\Delta T' }],
      examTips: ['A hole cut in a metal sheet **expands** just like the surrounding metal when heated!'],
    },
    {
      id: 'phy103-t03',
      courseId: 'phy-103',
      courseCode: 'PHY 103',
      orderIndex: 3,
      title: 'Heat Capacity and Specific Heat Capacity',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped to Ch 18 PDF + complete reference note.',
      estimatedMinutes: 20,
      slideRefs: [THERMO_CH18_PDF],
      objectives: ['Distinguish heat capacity ($C$) from specific heat capacity ($c$) and molar heat capacity.'],
      fullNoteMarkdown: `## 1. Formulas & Units
$$Q = C\\Delta T = mc\\Delta T = nC_m\\Delta T$$
- Water has an exceptionally high specific heat capacity: $c_{\\text{water}} \\approx 4186\\,\\text{J}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$, moderating coastal climates and acting as an ideal coolant.`,
      keyEquations: [{ label: 'Sensible Heat', expression: 'Q = mc\\Delta T' }],
      examTips: ['Remember $C = mc$ (total body, $\\text{J/K}$) vs $c$ (per kilogram, $\\text{J kg}^{-1}\\text{K}^{-1}$).'],
    },
    {
      id: 'phy103-t04',
      courseId: 'phy-103',
      courseCode: 'PHY 103',
      orderIndex: 4,
      title: 'Calorimetry',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped to Ch 18 PDF + worked method-of-mixtures example.',
      estimatedMinutes: 20,
      slideRefs: [THERMO_CH18_PDF],
      objectives: ['Apply conservation of thermal energy ($Q_{\\text{lost}} + Q_{\\text{gained}} = 0$) to mixtures.'],
      fullNoteMarkdown: `## 1. Principle of Calorimetry (Isolated System)
$$\\sum Q = 0 \\implies \\text{Heat Lost by Hot Bodies} = \\text{Heat Gained by Cold Bodies}$$

## 2. Worked Example
A $0.2\\,\\text{kg}$ copper block ($c = 390\\,\\text{J kg}^{-1}\\text{K}^{-1}$) at $100^\\circ\\text{C}$ is dropped into $0.5\\,\\text{kg}$ water ($c = 4200\\,\\text{J kg}^{-1}\\text{K}^{-1}$) at $20^\\circ\\text{C}$. Find final temperature $T_f$.
$$0.2(390)(100 - T_f) = 0.5(4200)(T_f - 20)$$
$$78(100 - T_f) = 2100(T_f - 20) \\implies 7800 + 42000 = 2178 T_f \\implies T_f \\approx 22.9^\\circ\\text{C}$$`,
      keyEquations: [{ label: 'Calorimetry Balance', expression: '\\sum m_i c_i (T_f - T_i) = 0' }],
      examTips: ['Never forget to include the **calorimeter cup’s own heat capacity** ($m_c c_c \\Delta T$) when specified!'],
    },
    {
      id: 'phy103-t05',
      courseId: 'phy-103',
      courseCode: 'PHY 103',
      orderIndex: 5,
      title: 'Change of State and Latent Heat',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped to Ch 18 PDF + phase-change energy table.',
      estimatedMinutes: 20,
      slideRefs: [THERMO_CH18_PDF],
      objectives: ['Calculate heat absorbed/released during melting and boiling at constant temperature.'],
      fullNoteMarkdown: `## 1. Latent Heat Equation
During a phase change, **temperature remains constant** while energy breaks/forms intermolecular bonds:
$$Q = \\pm mL$$
- Water latent heat of fusion: $L_f \\approx 3.34 \\times 10^5\\,\\text{J/kg}$.
- Water latent heat of vaporization: $L_v \\approx 2.26 \\times 10^6\\,\\text{J/kg}$ (nearly $7\\times$ larger than $L_f$!).`,
      keyEquations: [{ label: 'Latent Heat', expression: 'Q = \\pm mL' }],
      examTips: ['For ice-to-steam problems, split total heat into **5 stages**: warm ice → melt ice → warm water → boil water → superheat steam.'],
    },
    {
      id: 'phy103-t06',
      courseId: 'phy-103',
      courseCode: 'PHY 103',
      orderIndex: 6,
      title: 'Heat Transfer',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped to Ch 18 PDF + Fourier/Stefan–Boltzmann summary.',
      estimatedMinutes: 20,
      slideRefs: [THERMO_CH18_PDF],
      objectives: ['Solve steady-state conduction and blackbody radiation problems.'],
      fullNoteMarkdown: `## 1. Conduction, Convection & Radiation
- **Conduction (Fourier’s Law):** $P_{\\text{cond}} = \\dfrac{kA(T_H - T_C)}{L}$; thermal resistance $R = \\dfrac{L}{kA}$.
- **Convection (Newton’s Cooling):** $P_{\\text{conv}} = hA(T_s - T_\\infty)$.
- **Radiation (Stefan–Boltzmann):** $P_{\\text{rad}} = \\varepsilon \\sigma A (T^4 - T_{\\text{env}}^4)$ where $\\sigma = 5.67 \\times 10^{-8}\\,\\text{W m}^{-2}\\text{K}^{-4}$.`,
      keyEquations: [
        { label: 'Conduction Rate', expression: 'P = \\frac{kA\\Delta T}{L}' },
        { label: 'Stefan–Boltzmann', expression: 'P = \\varepsilon \\sigma A T^4' },
      ],
      examTips: ['In radiation equations, **Celsius is forbidden** — ALWAYS convert $T$ to **Kelvin** before raising to the 4th power!'],
    },
    {
      id: 'phy103-t07',
      courseId: 'phy-103',
      courseCode: 'PHY 103',
      orderIndex: 7,
      title: 'Kinetic Theory of Gases',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to Ch 19 Kinetic Theory of Gases PDF.',
      estimatedMinutes: 25,
      slideRefs: [KINETIC_CH19_PDF],
      objectives: ['State kinetic theory postulates and compute $v_{\\text{rms}}$ and average molecular KE.'],
      fullNoteMarkdown: `## 1. Core Kinetic Theory Results
$$P = \\frac{1}{3}\\rho \\overline{v^2}, \\qquad K_{\\text{avg}} = \\frac{3}{2}k_B T, \\qquad v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}} = \\sqrt{\\frac{3k_B T}{m}}$$
- Equipartition of energy: each quadratic degree of freedom contributes **$\\frac{1}{2}k_B T$** per molecule ($C_V = \\frac{3}{2}R$ monatomic, $\\frac{5}{2}R$ diatomic).`,
      keyEquations: [
        { label: 'RMS Speed', expression: 'v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}' },
        { label: 'Mayer’s Relation', expression: 'C_P - C_V = R' },
      ],
      examTips: ['Use molar mass $M$ in **kg/mol** (e.g., $\\ce{O2} = 0.032\\,\\text{kg/mol}$), NOT g/mol!'],
    },
    {
      id: 'phy103-t08',
      courseId: 'phy-103',
      courseCode: 'PHY 103',
      orderIndex: 8,
      title: 'Gas Laws',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped to Ch 19 PDF + unified gas law table.',
      estimatedMinutes: 20,
      slideRefs: [KINETIC_CH19_PDF],
      objectives: ['Apply Boyle, Charles, Gay-Lussac, Avogadro, and Ideal Gas equations.'],
      fullNoteMarkdown: `## 1. Ideal Gas Equation & Special Cases
$$PV = nRT = Nk_B T$$
- **Boyle ($T$ const):** $P_1 V_1 = P_2 V_2$.
- **Charles ($P$ const):** $V_1/T_1 = V_2/T_2$.
- **Gay-Lussac ($V$ const):** $P_1/T_1 = P_2/T_2$.
- **Combined:** $\\dfrac{P_1 V_1}{T_1} = \\dfrac{P_2 V_2}{T_2}$.`,
      keyEquations: [{ label: 'Ideal Gas Law', expression: 'PV = nRT', note: '$R = 8.314\\,\\text{J mol}^{-1}\\text{K}^{-1}$.' }],
      examTips: ['Use **absolute pressure** and **Kelvin** temperature in every gas law calculation.'],
    },
    {
      id: 'phy103-t09',
      courseId: 'phy-103',
      courseCode: 'PHY 103',
      orderIndex: 9,
      title: 'Thermodynamics',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped to Ch 18 & Ch 19 PDFs + process comparison table.',
      estimatedMinutes: 20,
      slideRefs: [THERMO_CH18_PDF, KINETIC_CH19_PDF],
      objectives: ['Classify open, closed, and isolated systems plus the four key thermodynamic processes.'],
      fullNoteMarkdown: `## 1. Four Standard Processes
| Process | Constant | Work Done $W = \\int P\\,dV$ | First Law Result |
| :--- | :--- | :--- | :--- |
| **Isobaric** | Pressure $P$ | $P(V_f - V_i)$ | $Q = nC_P\\Delta T$ |
| **Isochoric** | Volume $V$ | **$0$** | $Q = \\Delta U = nC_V\\Delta T$ |
| **Isothermal** | Temp. $T$ | $nRT\\ln(V_f/V_i)$ | $Q = W$ ($\\Delta U = 0$) |
| **Adiabatic** | Heat ($Q = 0$) | $-\\Delta U$ | $PV^\\gamma = \\text{const}$ |`,
      keyEquations: [{ label: 'Adiabatic Law', expression: 'PV^\\gamma = \\text{const},\\quad \\gamma = \\frac{C_P}{C_V}' }],
      examTips: ['An adiabatic curve on a $P$–$V$ diagram is **steeper** than an isotherm because $\\gamma > 1$.'],
    },
    {
      id: 'phy103-t10',
      courseId: 'phy-103',
      courseCode: 'PHY 103',
      orderIndex: 10,
      title: 'First Law of Thermodynamics',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to Ch 18 First Law PDF.',
      estimatedMinutes: 20,
      slideRefs: [THERMO_CH18_PDF],
      objectives: ['Apply $\\Delta U = Q - W$ with consistent sign conventions.'],
      fullNoteMarkdown: `## 1. Statement & Sign Convention
$$\\Delta U = Q - W$$
- $Q > 0$: heat added **to** the system.
- $W > 0$: work done **by** the system (expansion: $\\Delta V > 0$).
- Internal energy $U$ is a **state function** ($\\Delta U = 0$ over any complete cycle $\\implies Q_{\\text{net}} = W_{\\text{net}}$).`,
      keyEquations: [{ label: 'First Law', expression: '\\Delta U = Q - W' }],
      examTips: ['Check sign conventions carefully: physics texts write $\\Delta U = Q - W$ ($W$ done *by* gas); some chemistry texts write $\\Delta U = Q + w$ ($w$ done *on* gas).'],
    },
    {
      id: 'phy103-t11',
      courseId: 'phy-103',
      courseCode: 'PHY 103',
      orderIndex: 11,
      title: 'Second Law of Thermodynamics',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to Entropy & Second Law PDF.',
      estimatedMinutes: 25,
      slideRefs: [ENTROPY_PDF],
      objectives: ['State Kelvin–Planck and Clausius formulations and calculate Carnot efficiency & COP.'],
      fullNoteMarkdown: `## 1. Heat Engines & Carnot Limit
$$\\eta = \\frac{W}{Q_H} = 1 - \\frac{Q_C}{Q_H} \\le \\eta_{\\text{Carnot}} = 1 - \\frac{T_C}{T_H}$$
- **Refrigerator COP:** $\\text{COP}_R = \\dfrac{Q_C}{W}$.
- **Heat Pump COP:** $\\text{COP}_{\\text{HP}} = \\dfrac{Q_H}{W}$.
- **No heat engine can achieve $100\\%$ thermal efficiency** (Kelvin–Planck statement).`,
      keyEquations: [{ label: 'Carnot Efficiency', expression: '\\eta_{\\text{Carnot}} = 1 - \\frac{T_C}{T_H}' }],
      examTips: ['Always convert reservoir temperatures to **Kelvin** before computing Carnot efficiency!'],
    },
    {
      id: 'phy103-t12',
      courseId: 'phy-103',
      courseCode: 'PHY 103',
      orderIndex: 12,
      title: 'Entropy',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to Entropy & Second Law PDF.',
      estimatedMinutes: 20,
      slideRefs: [ENTROPY_PDF],
      objectives: ['Compute $\\Delta S$ for reversible isothermal, constant-pressure, and phase-change processes.'],
      fullNoteMarkdown: `## 1. Entropy Formulas
$$\\Delta S = \\int \\frac{dQ_{\\text{rev}}}{T}, \\qquad \\Delta S_{\\text{universe}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} \\ge 0$$
- **Phase change:** $\\Delta S = \\dfrac{\\pm mL}{T}$.
- **Heating/cooling:** $\\Delta S = mc\\ln\\left(\\dfrac{T_f}{T_i}\\right)$.
- **Ideal gas:** $\\Delta S = nC_V\\ln\\left(\\dfrac{T_f}{T_i}\\right) + nR\\ln\\left(\\dfrac{V_f}{V_i}\\right)$.`,
      keyEquations: [{ label: 'Entropy Change', expression: '\\Delta S = \\int \\frac{dQ_{\\text{rev}}}{T}' }],
      examTips: ['A local system’s entropy *can* decrease (e.g., freezing water), as long as the surroundings’ entropy rises by at least as much!'],
    },
    {
      id: 'phy103-t13',
      courseId: 'phy-103',
      courseCode: 'PHY 103',
      orderIndex: 13,
      title: 'Simple Harmonic Motion',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped to cross-filed Chapter 15 Oscillations PDF + PHY 103 Part 1.',
      estimatedMinutes: 25,
      slideRefs: [SHM_PDF, PHY103_PART1_PDF],
      objectives: ['Solve displacement, velocity, acceleration, phase, and period problems in SHM.'],
      fullNoteMarkdown: `## 1. Key SHM Equations
$$x(t) = A\\cos(\\omega t + \\phi), \\quad v(t) = -\\omega A\\sin(\\omega t + \\phi), \\quad a(t) = -\\omega^2 x$$
- Frequency: $f = 1/T = \\omega/(2\\pi)$.
- Mass-spring: $T = 2\\pi\\sqrt{m/k}$; Simple pendulum: $T = 2\\pi\\sqrt{L/g}$.`,
      keyEquations: [{ label: 'SHM Velocity', expression: 'v = \\pm\\omega\\sqrt{A^2 - x^2}' }],
      examTips: ['Velocity leads displacement by $\\pi/2$ ($90^\\circ$); acceleration is $\\pi$ ($180^\\circ$) out of phase with displacement.'],
    },
    {
      id: 'phy103-t14',
      courseId: 'phy-103',
      courseCode: 'PHY 103',
      orderIndex: 14,
      title: 'Wave Motion',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped to PHY 103 Part 1 PDF — expanded with progressive wave equation.',
      estimatedMinutes: 25,
      slideRefs: [PHY103_PART1_PDF],
      objectives: ['Distinguish transverse and longitudinal waves.', 'Extract $A, k, \\omega, \\lambda, f, v$ from $y(x,t) = A\\sin(kx - \\omega t + \\phi)$.'],
      fullNoteMarkdown: `## 1. Progressive Wave Equation
$$y(x,t) = A\\sin(kx \\mp \\omega t + \\phi)$$
- Minus sign ($kx - \\omega t$) → wave travels in **$+x$** direction; plus sign → **$-x$** direction.
- Wave number: $k = \\dfrac{2\\pi}{\\lambda}$; angular frequency: $\\omega = 2\\pi f$; wave speed: $v = f\\lambda = \\dfrac{\\omega}{k}$.

## 2. Speed on a Stretched String
$$v = \\sqrt{\\frac{T}{\\mu}} \\qquad (\\mu = m/L\\text{ linear mass density})$$`,
      keyEquations: [
        { label: 'Wave Speed', expression: 'v = f\\lambda = \\frac{\\omega}{k}' },
        { label: 'String Wave Speed', expression: 'v = \\sqrt{\\frac{T}{\\mu}}' },
      ],
      examTips: ['Waves transport **energy and momentum**, NOT net bulk matter!'],
    },
    {
      id: 'phy103-t15',
      courseId: 'phy-103',
      courseCode: 'PHY 103',
      orderIndex: 15,
      title: 'Properties of Waves',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped to PHY 103 Part 1 PDF — expanded with intensity & phase difference.',
      estimatedMinutes: 20,
      slideRefs: [PHY103_PART1_PDF],
      objectives: ['Compute intensity ($I \\propto A^2$, inverse-square law) and phase difference from path difference.'],
      fullNoteMarkdown: `## 1. Core Wave Properties
- **Reflection, Refraction, Diffraction, Interference, Polarization** (polarization occurs **only** in transverse waves!).
- **Phase vs. Path Difference:** $\\Delta\\phi = \\dfrac{2\\pi}{\\lambda}\\Delta x$.
- **Intensity:** $I = \\dfrac{P}{4\\pi r^2} \\propto \\dfrac{1}{r^2}$ and $I \\propto A^2$.`,
      keyEquations: [{ label: 'Phase–Path Relation', expression: '\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x' }],
      examTips: ['**Sound waves cannot be polarized** because they are longitudinal!'],
    },
    {
      id: 'phy103-t16',
      courseId: 'phy-103',
      courseCode: 'PHY 103',
      orderIndex: 16,
      title: 'Sound Waves',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No dedicated sound PDF — complete deep textbook note with decibel worked example.',
      estimatedMinutes: 25,
      slideRefs: [],
      objectives: ['Calculate speed of sound in gases ($v = \\sqrt{\\gamma RT/M}$) and decibel sound levels.'],
      fullNoteMarkdown: `## 1. Speed & Intensity Level
$$v_{\\text{gas}} = \\sqrt{\\frac{\\gamma RT}{M}}, \\qquad \\beta = 10\\log_{10}\\!\\left(\\frac{I}{I_0}\\right)\\;(\\text{dB}), \\qquad I_0 = 10^{-12}\\,\\text{W/m}^2$$
- Audible range (humans): **$20\\,\\text{Hz}$ – $20\\,\\text{kHz}$** ($<20$ infrasound, $>20\\,\\text{kHz}$ ultrasound).
- Every **$+10\\,\\text{dB}$** multiplies sound intensity $I$ by **$10\\times$**; **$+3\\,\\text{dB}$** roughly doubles $I$.`,
      keyEquations: [{ label: 'Sound Intensity Level', expression: '\\beta = 10\\log_{10}\\left(\\frac{I}{10^{-12}}\\right)' }],
      examTips: ['Speed of sound in an ideal gas depends on **temperature** and molar mass — NOT pressure alone!'],
    },
    {
      id: 'phy103-t17',
      courseId: 'phy-103',
      courseCode: 'PHY 103',
      orderIndex: 17,
      title: 'Reflection and Refraction of Waves',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No dedicated PDF — complete Snell’s law & phase-inversion note.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: ['Apply Snell’s law and explain fixed-end vs free-end reflection phase shifts.'],
      fullNoteMarkdown: `## 1. Reflection & Snell’s Law
- **Law of Reflection:** $\\theta_i = \\theta_r$. Reflection at a **fixed/denser** boundary inverts phase by **$\\pi$ ($180^\\circ$)**; at a free/less-dense boundary, **no inversion**.
- **Snell’s Law (Refraction):**
  $$n_1\\sin\\theta_1 = n_2\\sin\\theta_2 \\iff \\frac{\\sin\\theta_1}{\\sin\\theta_2} = \\frac{v_1}{v_2} = \\frac{\\lambda_1}{\\lambda_2}$$
  **Frequency $f$ remains strictly constant** when a wave crosses into a new medium!`,
      keyEquations: [{ label: 'Snell’s Law', expression: '\\frac{\\sin\\theta_1}{\\sin\\theta_2} = \\frac{v_1}{v_2} = \\frac{\\lambda_1}{\\lambda_2}' }],
      examTips: ['Refraction changes **speed and wavelength**, never **frequency**!'],
    },
    {
      id: 'phy103-t18',
      courseId: 'phy-103',
      courseCode: 'PHY 103',
      orderIndex: 18,
      title: 'Superposition of Waves',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No dedicated PDF — complete interference & beats textbook note.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: ['Distinguish constructive/destructive interference conditions and solve beat-frequency problems.'],
      fullNoteMarkdown: `## 1. Interference Conditions (Coherent Sources)
- **Constructive (in phase):** $\\Delta x = n\\lambda$ ($n = 0, 1, 2, \\dots$) $\\implies A_{\\max} = A_1 + A_2$.
- **Destructive (antiphase):** $\\Delta x = (n + \\frac{1}{2})\\lambda \\implies A_{\\min} = |A_1 - A_2|$.

## 2. Beats
Two waves of slightly different frequencies $f_1, f_2$ produce periodic loudness pulses at **beat frequency**:
$$f_{\\text{beat}} = |f_1 - f_2|$$`,
      keyEquations: [{ label: 'Beat Frequency', expression: 'f_{\\text{beat}} = |f_1 - f_2|' }],
      examTips: ['Coherence requires **constant phase difference** and identical frequency.'],
    },
    {
      id: 'phy103-t19',
      courseId: 'phy-103',
      courseCode: 'PHY 103',
      orderIndex: 19,
      title: 'Stationary Waves',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No dedicated PDF — complete strings & open/closed pipes harmonic table.',
      estimatedMinutes: 25,
      slideRefs: [],
      objectives: ['Calculate harmonic frequencies for stretched strings, open pipes, and closed pipes.'],
      fullNoteMarkdown: `## 1. Standing Wave Harmonics
| System | Fundamental $f_1$ | Allowed Harmonics | Formula |
| :--- | :--- | :--- | :--- |
| **String (fixed both ends)** | $\\frac{v}{2L}$ | **All** ($1, 2, 3, \\dots$) | $f_n = \\frac{nv}{2L}$ |
| **Open Pipe (open both ends)** | $\\frac{v}{2L}$ | **All** ($1, 2, 3, \\dots$) | $f_n = \\frac{nv}{2L}$ |
| **Closed Pipe (one end closed)** | $\\frac{v}{4L}$ | **Odd ONLY** ($1, 3, 5, \\dots$) | $f_n = \\frac{nv}{4L}$ |

- Distance between adjacent **nodes** (or adjacent antinodes) = **$\\lambda/2$**; node to nearest antinode = **$\\lambda/4$**.`,
      keyEquations: [{ label: 'Closed vs Open Pipe', expression: 'f_n^{\\text{open}} = \\frac{nv}{2L},\\quad f_n^{\\text{closed}} = \\frac{nv}{4L}\\;(n\\text{ odd})' }],
      examTips: ['Closed pipes lack **even harmonics** ($2f_1, 4f_1, \\dots$) — classic exam MCQ!'],
    },
    {
      id: 'phy103-t20',
      courseId: 'phy-103',
      courseCode: 'PHY 103',
      orderIndex: 20,
      title: 'Doppler Effect',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No dedicated PDF — complete Doppler formula, sign rule & worked example.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: ['Apply the Doppler frequency shift formula accurately for approaching and receding sources/observers.'],
      fullNoteMarkdown: `## 1. General Doppler Formula (Sound)
$$f' = f \\left(\\frac{v \\pm v_O}{v \\mp v_S}\\right)$$
**Golden Sign Rule:**
- **Numerator ($v_O$):** $+$ if observer moves **toward** source; $-$ if away.
- **Denominator ($v_S$):** $-$ if source moves **toward** observer; $+$ if away.

## 2. Worked Example
A siren emits $f = 600\\,\\text{Hz}$ moving **toward** a stationary listener at $v_S = 30\\,\\text{m/s}$ ($v = 330\\,\\text{m/s}$):
$$f' = 600 \\left(\\frac{330}{330 - 30}\\right) = 600 \\times \\frac{330}{300} = 660\\,\\text{Hz}$$`,
      keyEquations: [{ label: 'Doppler Effect', expression: "f' = f\\left(\\frac{v \\pm v_O}{v \\mp v_S}\\right)" }],
      examTips: ['Always sanity-check your answer: **approaching → higher pitch ($f\' > f$)**; **receding → lower pitch ($f\' < f$)**!'],
    },
  ],
};
