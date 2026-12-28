import type { DeepTopicNote } from './mth101_part1';

export const CHM101_DEEP_PART1: Record<string, DeepTopicNote> = {
  'chm101-t01': {
    estimatedMinutes: 40,
    objectives: [
      'Define chemistry and classify its five core branches alongside major scientific disciplines.',
      'Apply the scientific method to distinguish hypotheses, laws, and theories with real chemical examples.',
      'Classify matter by physical state and chemical composition (elements, compounds, homogeneous and heterogeneous mixtures) and select appropriate separation techniques.',
      'Perform dimensional analysis (unit conversions) and apply significant figure propagation rules rigorously in quantitative chemical calculations.',
    ],
    fullNoteMarkdown: `## 1. Nature, Scope & Branches of Chemistry
**Chemistry** is the central experimental science concerned with the **composition, structure, properties, and transformations of matter**, together with the energy changes accompanying those transformations. It bridges physics (atomic/quantum structure and thermodynamics) with biology, materials science, geology, and engineering.

| Branch | Core Domain | Typical University & Industrial Applications |
| :--- | :--- | :--- |
| **Inorganic Chemistry** | Elements other than C–H frameworks: metals, salts, minerals, coordination complexes | Catalysts, Portland cement, semiconductors, battery cathodes ($\\ce{LiFePO4}$) |
| **Organic Chemistry** | Carbon-based compounds (hydrocarbons, functional groups, polymers) | Pharmaceuticals, petrochemicals, plastics, dyes, agrochemicals |
| **Physical Chemistry** | Quantitative physics applied to chemical systems (thermodynamics, kinetics, quantum mechanics) | Reaction rate optimization, electrochemistry, spectroscopy |
| **Analytical Chemistry** | Qualitative ("what?") and quantitative ("how much?") identification | Forensic analysis, water-quality testing, HPLC, titration, AAS |
| **Biochemistry** | Chemical processes inside living organisms | Enzymes, DNA replication, metabolic pathways, clinical diagnostics |

### The Scientific Method in Chemistry
1. **Observation** (qualitative or quantitative measurement of a phenomenon).
2. **Hypothesis** (testable, tentative explanation).
3. **Controlled Experiment** (independent, dependent, and controlled variables; reproducible trials).
4. **Scientific Law** (concise verbal or mathematical summary of consistent observations, e.g., *Law of Conservation of Mass*, *Boyle's Law* — describes *what* happens).
5. **Scientific Theory** (comprehensive, evidence-backed conceptual model explaining *why* laws hold, e.g., *Dalton's Atomic Theory*, *Kinetic Molecular Theory*).

## 2. Classification of Matter & Properties
Matter (anything with mass and occupying space) divides into **pure substances** (fixed composition, sharp melting/boiling points) and **mixtures** (variable composition, separable by physical means):
- **Element:** Cannot be broken down chemically into simpler substances (e.g., $\\ce{O2}$, $\\ce{Cu}$, $\\ce{S8}$).
- **Compound:** Two or more elements chemically bonded in a fixed mass ratio (Law of Definite Proportions, e.g., $\\ce{H2O}$ is always $11.19\\%\\,\\ce{H}$ and $88.81\\%\\,\\ce{O}$).
- **Homogeneous Mixture (Solution):** Uniform composition throughout at the molecular scale (e.g., air, brass, aqueous $\\ce{NaCl}$).
- **Heterogeneous Mixture:** Visually or microscopically distinct phases (e.g., oil + water, granite, suspension of $\\ce{CaCO3}$).

| Property Type | Definition | Examples |
| :--- | :--- | :--- |
| **Physical** | Measured without altering chemical identity | Density, colour, melting/boiling point, refractive index |
| **Chemical** | Observed only when composition changes | Flammability, rusting ($\\ce{Fe -> Fe2O3}$), acidity, reactivity with $\\ce{H2O}$ |
| **Intensive** | Independent of sample size | Temperature, density ($\\rho$), boiling point, molar mass |
| **Extensive** | Directly proportional to sample amount | Mass ($m$), volume ($V$), enthalpy ($H$), heat capacity ($C$) |

### Common Separation Techniques
- **Filtration:** insoluble solid from liquid.
- **Simple / Fractional Distillation:** liquids separated by boiling-point difference (fractional uses a fractionating column when $\\Delta T_b < 25\\,^\\circ\\text{C}$, e.g., crude oil refining).
- **Crystallisation:** dissolved solid recovered from saturated solution upon cooling.
- **Sublimation:** solids that pass directly to vapour (e.g., $\\ce{I2}$, $\\ce{NH4Cl}$, camphor, dry ice).
- **Solvent Extraction & Separating Funnel:** immiscible liquids or solutes with different partition coefficients.
- **Chromatography (TLC, Paper, GC, HPLC):** separation by differential affinity between stationary and mobile phases; retention factor $R_f = \\dfrac{d_{\\text{solute}}}{d_{\\text{solvent front}}}$.

## 3. SI Units, Uncertainty & Significant Figures
| Base Quantity | SI Unit | Symbol |
| :--- | :--- | :---: |
| Length | metre | $\\text{m}$ |
| Mass | kilogram | $\\text{kg}$ |
| Time | second | $\\text{s}$ |
| Temperature | kelvin | $\\text{K}$ ($T(\\text{K}) = t(^\\circ\\text{C}) + 273.15$) |
| Amount of substance | mole | $\\text{mol}$ |
| Electric current | ampere | $\\text{A}$ |

- **Accuracy** vs. **Precision:** *Accuracy* measures closeness to the true value (systematic error lowers accuracy); *precision* measures reproducibility among repeated measurements (random error lowers precision).
- **Significant Figure Rules:**
  - *Multiplication / Division:* result carries the **fewest significant figures** among the operands.
  - *Addition / Subtraction:* result carries the **fewest decimal places** among the operands.
  - *Exact numbers* (counted items, defined conversions like $1\\,\\text{in} = 2.54\\,\\text{cm}$ or $1\\,\\text{L} = 1000\\,\\text{mL}$) have **infinite** significant figures.

## 4. Worked Examples

### Worked Example 1 — Significant Figures & Multi-Step Dimensional Analysis
**Problem:** A cylindrical brass sample has measured diameter $d = 2.45\\,\\text{cm}$, height $h = 8.120\\,\\text{cm}$, and mass $m = 325.6\\,\\text{g}$. Calculate its density in (a) $\\text{g cm}^{-3}$ and (b) $\\text{kg m}^{-3}$, reporting proper significant figures. A literature value for this brass alloy is $8.50\\,\\text{g cm}^{-3}$; find the percentage error.

**Solution:**
1. Radius $r = d/2 = 2.45/2 = 1.225\\,\\text{cm}$ (keep guard digit; $d$ has **3 s.f.**).
2. Volume:
$$V = \\pi r^2 h = \\pi (1.225\\,\\text{cm})^2 (8.120\\,\\text{cm}) = \\pi (1.500625)(8.120) = 38.2804\\,\\text{cm}^3$$
3. Density in $\\text{g cm}^{-3}$:
$$\\rho = \\frac{m}{V} = \\frac{325.6\\,\\text{g}}{38.2804\\,\\text{cm}^3} = 8.50566\\,\\text{g cm}^{-3}$$
   Since $d$ had only **3 s.f.** (lowest among $3$ s.f., $4$ s.f., $4$ s.f.), round to **3 s.f.**: **$\\rho = 8.51\\,\\text{g cm}^{-3}$**.
4. Convert to $\\text{kg m}^{-3}$ using exact conversion factors:
$$\\rho = 8.50566\\,\\frac{\\text{g}}{\\text{cm}^3} \\times \\frac{1\\,\\text{kg}}{10^3\\,\\text{g}} \\times \\left(\\frac{10^2\\,\\text{cm}}{1\\,\\text{m}}\\right)^3 = 8.50566 \\times 10^3 = \\mathbf{8.51 \\times 10^3\\,\\text{kg m}^{-3}}$$
5. Percentage error:
$$\\%\\,\\text{Error} = \\frac{|8.5057 - 8.50|}{8.50} \\times 100\\% = \\mathbf{0.07\\%} \\text{ (or } 0.1\\% \\text{ using rounded } 8.51\\text{)}.$$

### Worked Example 2 — Combined Addition/Subtraction and Division Rules
**Problem:** A student weighs an empty crucible ($24.1852\\,\\text{g}$), adds hydrated salt (total $26.41\\,\\text{g}$), and finds the volume of the dissolved salt solution is $25.0\\,\\text{mL}$. Compute the concentration in $\\text{g L}^{-1}$ to the correct number of significant figures.

**Solution:**
1. Subtraction (decimal places rule): $m_{\\text{salt}} = 26.41 - 24.1852 = 2.2248\\,\\text{g}$. Limiting precision is $2$ decimal places ($26.41$), so the rounded mass is $2.22\\,\\text{g}$ (**3 s.f.**).
2. Convert volume: $V = 25.0\\,\\text{mL} = 0.0250\\,\\text{L}$ (**3 s.f.**).
3. Division (significant figures rule): using the unrounded intermediate to prevent rounding drift:
$$c = \\frac{2.2248\\,\\text{g}}{0.0250\\,\\text{L}} = 88.992\\,\\text{g L}^{-1} \\longrightarrow \\mathbf{89.0\\,\\text{g L}^{-1}} \\text{ (3 s.f.)}.$$

### Worked Example 3 — Law of Multiple Proportions
**Problem:** Nitrogen forms two oxides. Oxide A contains $30.43\\%$ N by mass; Oxide B contains $46.67\\%$ N by mass. Show quantitatively that these data obey the Law of Multiple Proportions.

**Solution:**
Take a fixed mass of oxygen ($1.000\\,\\text{g}$ O) in each oxide:
- Oxide A: $m_{\\text{O}} = 69.57\\,\\text{g}$, $m_{\\text{N}} = 30.43\\,\\text{g} \\implies \\dfrac{m_{\\text{N}}}{m_{\\text{O}}} = \\dfrac{30.43}{69.57} = 0.4374\\,\\text{g N per g O}$.
- Oxide B: $m_{\\text{O}} = 53.33\\,\\text{g}$, $m_{\\text{N}} = 46.67\\,\\text{g} \\implies \\dfrac{m_{\\text{N}}}{m_{\\text{O}}} = \\dfrac{46.67}{53.33} = 0.8751\\,\\text{g N per g O}$.
- Ratio: $\\dfrac{0.8751}{0.4374} = 2.001 \\approx \\mathbf{2 : 1}$ (a small whole-number ratio, corresponding to $\\ce{NO2}$ and $\\ce{NO}$). $\\checkmark$

## 5. Common Mistakes & Exam Traps
1. **Confusing intensive and extensive properties:** Mass and volume are extensive, yet their ratio (density $= m/V$) is **intensive**.
2. **Premature rounding:** Rounding intermediate steps too early introduces cumulative rounding error; carry at least 1–2 extra guard digits and round only at the final answer.
3. **Forgetting to cube conversion factors:** $1\\,\\text{m}^3 = 10^6\\,\\text{cm}^3$, NOT $10^2\\,\\text{cm}^3$.
4. **Calling a theory a "guess":** A scientific *theory* is the highest-tier explanatory model; laws do not "graduate" into theories—they perform distinct roles.

## 6. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A paper chromatography run gives a solvent front distance of $8.40\\,\\text{cm}$, dye X spot at $2.94\\,\\text{cm}$, and dye Y spot at $6.72\\,\\text{cm}$. Find $R_f$ for both dyes and identify which has greater affinity for the mobile phase.
   - *Solution:* $R_f(X) = 2.94/8.40 = 0.350$; $R_f(Y) = 6.72/8.40 = 0.800$. Dye Y travels farther and therefore has greater affinity for the mobile phase (less adsorption to stationary phase).
2. **Exercise 2:** Express $1.25\\,\\text{ng mm}^{-3}$ in $\\text{kg m}^{-3}$.
   - *Solution:* $1.25 \\times (10^{-9}\\,\\text{g}/10^3\\,\\text{g/kg}) / (10^{-3}\\,\\text{m})^3 = 1.25 \\times 10^{-12} / 10^{-9} = 1.25 \\times 10^{-3}\\,\\text{kg m}^{-3}$.`,
    keyEquations: [
      { label: 'Density', expression: '\\rho = \\frac{m}{V}' },
      { label: 'Celsius–Kelvin Conversion', expression: 'T(\\text{K}) = t(^\\circ\\text{C}) + 273.15' },
      { label: 'Percentage Error', expression: '\\%\\,\\text{Error} = \\frac{|\\text{Measured} - \\text{True}|}{\\text{True}} \\times 100\\%' },
      { label: 'Retention Factor', expression: 'R_f = \\frac{d_{\\text{solute}}}{d_{\\text{solvent front}}}' },
    ],
    examTips: [
      'When converting area or volume units, enclose the linear conversion factor in parentheses and raise the entire fraction to the power 2 or 3.',
      'In addition/subtraction followed by division, determine the significant figures produced by the subtraction step FIRST before completing the division.',
      'Know the clear distinction between intensive properties (density, boiling point) and extensive properties (mass, volume, heat capacity).',
    ],
  },

  'chm101-t02': {
    estimatedMinutes: 60,
    objectives: [
      'Trace the experimental evolution of atomic models from Dalton through Thomson, Rutherford, Bohr, and the Schrödinger quantum mechanical model.',
      'Calculate numbers of protons, neutrons, electrons, and isotopic abundances from mass spectrometry data.',
      'Apply Bohr energy-level and Rydberg equations to compute hydrogen emission/absorption wavelengths, frequencies, and photon energies.',
      'Use de Broglie wavelength and the Heisenberg uncertainty principle to explain the transition from classical orbits to quantum orbitals.',
    ],
    fullNoteMarkdown: `## 1. Historical Models of the Atom
| Model / Experiment | Key Discovery | Core Limitation |
| :--- | :--- | :--- |
| **Dalton (1808)** | Matter composed of indivisible atoms; explained laws of conservation & definite/multiple proportions | Could not explain electricity, isotopes, or subatomic particles |
| **Thomson (1897)** — Cathode ray tube | Discovered the electron; measured $e/m_e = 1.759 \\times 10^{11}\\,\\text{C kg}^{-1}$ | "Plum pudding" sphere failed to predict large-angle $\\alpha$-scattering |
| **Millikan (1909)** — Oil drop | Measured elementary charge $e = 1.602 \\times 10^{-19}\\,\\text{C}$, yielding $m_e = 9.109 \\times 10^{-31}\\,\\text{kg}$ | Charge/mass only; no nuclear geometry |
| **Rutherford (1911)** — Gold foil | Tiny, dense, positively charged nucleus containing almost all atomic mass | Classical electrodynamics predicted accelerating electrons would spiral into the nucleus |
| **Chadwick (1932)** — Be + $\\alpha$ | Discovered the uncharged neutron ($m_n \\approx m_p$) | Explains nuclear mass & isotopes |
| **Bohr (1913)** | Quantised angular momentum $L = n\\hbar$; explained hydrogen line spectra | Fails quantitatively for multi-electron atoms and Zeeman fine structure |
| **Schrödinger (1926)** | Wave-mechanical orbitals ($|\\psi|^2$ probability density); 4 quantum numbers | Exact analytic solution only for hydrogen-like one-electron species |

## 2. Subatomic Particles, Isotopes & Mass Spectrometry
For a nuclide $^{A}_{Z}\\text{X}^{q}$:
- Atomic number $Z = $ protons ($p^+$).
- Mass number $A = Z + N$, so neutrons $N = A - Z$.
- Electrons $= Z - q$ (for an ion of charge $q$).
- **Isotopes:** same $Z$, different $A$ (identical chemical behaviour, slightly different physical properties/masses).
- **Isobars:** same $A$, different $Z$. **Isotones:** same $N$, different $Z$. **Isoelectronic:** same electron count (e.g., $\\ce{O^{2-}}, \\ce{F^-}, \\ce{Ne}, \\ce{Na^+}, \\ce{Mg^{2+}}$ all have $10\\,e^-$).

Relative atomic mass ($A_r$) from isotopic abundances $f_i$ (as decimals or percentages):
$$A_r = \\sum_i f_i m_i = \\frac{\\sum_i (\\%_i)\\,m_i}{100}$$

## 3. Bohr Model & Hydrogen Line Spectra
Bohr quantised electron orbits in hydrogen-like species (atomic number $Z$, principal quantum number $n = 1, 2, 3, \\dots$):
$$r_n = \\frac{n^2}{Z}\\,a_0 \\quad (a_0 = 5.292 \\times 10^{-11}\\,\\text{m})$$
$$E_n = -\\frac{2.178 \\times 10^{-18}\\,\\text{J} \\cdot Z^2}{n^2} = -\\frac{13.6\\,\\text{eV} \\cdot Z^2}{n^2}$$
When an electron transitions between $n_i$ and $n_f$, a photon of energy $|\\Delta E| = h\\nu = \\dfrac{hc}{\\lambda}$ is absorbed ($n_f > n_i$) or emitted ($n_f < n_i$):
$$\\frac{1}{\\lambda} = R_H Z^2 \\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right), \\quad n_2 > n_1, \\quad R_H = 1.097 \\times 10^7\\,\\text{m}^{-1}$$

| Series | Lower Level ($n_1$) | Spectral Region |
| :--- | :---: | :--- |
| **Lyman** | $1$ | Ultraviolet (UV) |
| **Balmer** | $2$ | Visible ($n_2 = 3..6$) / Near-UV |
| **Paschen** | $3$ | Near-Infrared (IR) |
| **Brackett / Pfund** | $4 / 5$ | Infrared (IR) |

## 4. Wave–Particle Duality & Heisenberg Uncertainty
- **de Broglie relation:** $\\lambda = \\dfrac{h}{p} = \\dfrac{h}{mv}$ ($h = 6.626 \\times 10^{-34}\\,\\text{J s}$).
- **Heisenberg Uncertainty Principle:** $\\Delta x \\cdot \\Delta p_x \\ge \\dfrac{h}{4\\pi}$, i.e., $\\Delta x \\cdot m\\,\\Delta v_x \\ge \\dfrac{\\hbar}{2}$. Exact simultaneous knowledge of electron position and momentum is fundamentally impossible, replacing sharp Bohr orbits with **atomic orbitals** (regions of high electron probability density $|\\psi|^2$).

## 5. Worked Examples

### Worked Example 1 — Isotopic Abundance Reconstruction
**Problem:** Naturally occurring copper has $A_r = 63.546$ and consists of two isotopes: $^{63}\\text{Cu}$ (exact mass $62.9296\\,\\text{u}$) and $^{65}\\text{Cu}$ ($64.9278\\,\\text{u}$). Determine the percentage natural abundance of each isotope.

**Solution:**
Let $x$ be the fractional abundance of $^{63}\\text{Cu}$, so $(1 - x)$ is that of $^{65}\\text{Cu}$:
$$62.9296x + 64.9278(1 - x) = 63.546$$
$$64.9278 - 1.9982x = 63.546$$
$$1.9982x = 1.3818 \\implies x = 0.69152$$
Thus **$^{63}\\text{Cu} = 69.15\\%$** and **$^{65}\\text{Cu} = 30.85\\%$**.
*(Note: mass spectrum peak heights appear in a ratio of roughly $69.15 : 30.85 \\approx 2.24 : 1$.)*

### Worked Example 2 — Hydrogen Transition, Series & Photon Energy
**Problem:** Calculate (a) the wavelength (in nm), (b) frequency (in Hz), and (c) energy in $\\text{kJ mol}^{-1}$ of the photon emitted when an electron in $\\ce{He^+}$ ($Z = 2$) falls from $n = 4$ to $n = 2$. What is the corresponding transition energy in hydrogen ($Z = 1$)?

**Solution:**
- **(a)** Using Rydberg for $\\ce{He^+}$ ($Z = 2$):
$$\\frac{1}{\\lambda} = (1.097 \\times 10^7)(2)^2\\left(\\frac{1}{2^2} - \\frac{1}{4^2}\\right) = 4.388 \\times 10^7\\left(\\frac{1}{4} - \\frac{1}{16}\\right)$$
$$\\frac{1}{\\lambda} = 4.388 \\times 10^7 \\times \\frac{3}{16} = 8.2275 \\times 10^6\\,\\text{m}^{-1}$$
$$\\lambda = 1.2154 \\times 10^{-7}\\,\\text{m} = \\mathbf{121.5\\,\\text{nm}} \\text{ (Ultraviolet — same wavelength as H Lyman-}\\alpha\\text{!)}$$
- **(b)** Frequency:
$$\\nu = \\frac{c}{\\lambda} = \\frac{2.998 \\times 10^8\\,\\text{m s}^{-1}}{1.2154 \\times 10^{-7}\\,\\text{m}} = \\mathbf{2.467 \\times 10^{15}\\,\\text{Hz}}$$
- **(c)** Energy per photon and per mole:
$$E_{\\text{photon}} = h\\nu = (6.626 \\times 10^{-34})(2.467 \\times 10^{15}) = 1.635 \\times 10^{-18}\\,\\text{J}$$
$$E_{\\text{molar}} = E_{\\text{photon}} \\cdot N_A = (1.635 \\times 10^{-18})(6.022 \\times 10^{23}) = 9.844 \\times 10^5\\,\\text{J mol}^{-1} = \\mathbf{984.4\\,\\text{kJ mol}^{-1}}$$
In hydrogen ($Z = 1$), $\\Delta E$ scales as $Z^2$, so it is $1/4$ as large: $\\mathbf{246.1\\,\\text{kJ mol}^{-1}}$ ($\\lambda = 486.1\\,\\text{nm}$, blue-green Balmer-$\\beta$).

### Worked Example 3 — de Broglie Wavelength vs. Heisenberg Uncertainty
**Problem:** An electron ($m_e = 9.109 \\times 10^{-31}\\,\\text{kg}$) moves at $v = 5.0 \\times 10^6\\,\\text{m s}^{-1}$ with an uncertainty in speed of $\\pm 0.5\\%$. Compute (a) its de Broglie wavelength and (b) the minimum uncertainty in its position. Compare $\\Delta x$ to a typical atomic diameter ($\\sim 10^{-10}\\,\\text{m}$).

**Solution:**
- **(a)** $\\lambda = \\dfrac{h}{m_e v} = \\dfrac{6.626 \\times 10^{-34}}{(9.109 \\times 10^{-31})(5.0 \\times 10^6)} = \\mathbf{1.45 \\times 10^{-10}\\,\\text{m}} = 145\\,\\text{pm}$.
- **(b)** $\\Delta v = 0.005 \\times 5.0 \\times 10^6 = 2.5 \\times 10^4\\,\\text{m s}^{-1}$.
$$\\Delta x_{\\min} = \\frac{h}{4\\pi m_e \\Delta v} = \\frac{6.626 \\times 10^{-34}}{4\\pi (9.109 \\times 10^{-31})(2.5 \\times 10^4)} = \\mathbf{2.32 \\times 10^{-9}\\,\\text{m}} = 2.3\\,\\text{nm}$$
Since $\\Delta x$ is over **20 times larger** than the diameter of an atom, the electron cannot be assigned a sharp classical trajectory inside the atom!

## 6. Common Mistakes & Exam Traps
1. **Negative sign in Bohr energy:** $E_n$ is *negative* relative to the ionised atom ($E_\\infty = 0$). Raising $n$ makes $E_n$ less negative (higher energy), so absorption gives $\\Delta E > 0$ and emission gives $\\Delta E < 0$.
2. **Applying Bohr formula to multi-electron atoms:** $E_n = -13.6\\,Z^2/n^2$ works strictly for **one-electron** species ($\\ce{H, He^+, Li^{2+}, Be^{3+}}$).
3. **Mixing $\\text{nm}$ and $\\text{m}$:** Always convert $\\lambda$ to **metres** before substituting into $c = \\nu\\lambda$ or $R_H = 1.097 \\times 10^7\\,\\text{m}^{-1}$.
4. **Rutherford model vs. neutrons:** Alpha-scattering established the positive nucleus; neutrons were not discovered until Chadwick (1932).

## 7. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Compute the ionisation energy of $\\ce{Li^{2+}}$ from its ground state ($n=1$) in both $\\text{eV}$ and $\\text{kJ mol}^{-1}$.
   - *Solution:* $Z = 3$, $\\Delta E = 13.6 \\times 3^2 = 122.4\\,\\text{eV}$. In $\\text{kJ mol}^{-1}$: $122.4 \\times 96.485 = 1.18 \\times 10^4\\,\\text{kJ mol}^{-1}$ ($\\approx 11{,}810\\,\\text{kJ mol}^{-1}$).
2. **Exercise 2:** A neutral element has mass number $81$ and $46$ neutrons. Write the full nuclide symbol for its $-1$ anion and state its subatomic counts.
   - *Solution:* $Z = 81 - 46 = 35$ (Bromine, $\\ce{Br}$). Symbol: $^{81}_{35}\\text{Br}^{-}$. Counts: $35\\,p^+$, $46\\,n^0$, $36\\,e^-$.`,
    keyEquations: [
      { label: 'Relative Atomic Mass', expression: 'A_r = \\sum_i f_i m_i' },
      { label: 'Bohr Energy Levels', expression: 'E_n = -\\frac{2.178\\times 10^{-18}\\,Z^2}{n^2}\\,\\text{J}' },
      { label: 'Rydberg Equation', expression: '\\frac{1}{\\lambda} = R_H Z^2 \\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)' },
      { label: 'de Broglie & Heisenberg', expression: '\\lambda = \\frac{h}{mv}, \\quad \\Delta x \\cdot \\Delta p_x \\ge \\frac{h}{4\\pi}' },
    ],
    examTips: [
      'Remember that $\\text{He}^+$ ($Z=2$) and $\\text{Li}^{2+}$ ($Z=3$) are hydrogen-like: never forget to square $Z$ in both the energy and Rydberg formulas.',
      'Series limit (minimum wavelength, maximum energy) occurs when $n_2 \\to \\infty$, so $1/n_2^2 = 0$.',
      'Always convert photon energy per atom (J) to molar energy ($\\text{kJ mol}^{-1}$) by multiplying by $N_A/1000$.',
    ],
  },

  'chm101-t03': {
    estimatedMinutes: 55,
    objectives: [
      'State the allowed values and physical meaning of all four quantum numbers ($n, l, m_l, m_s$).',
      'Sketch and describe the radial nodes, angular nodes, and shapes of $s, p$, and $d$ orbitals.',
      'Write ground-state full and noble-gas electron configurations for neutral atoms and ions, including transition-metal exceptions ($\\ce{Cr, Cu, Mo, Ag}$).',
      'Apply Aufbau, Pauli exclusion, and Hund’s rule to determine unpaired electrons, paramagnetism, and diamagnetism.',
    ],
    fullNoteMarkdown: `## 1. The Four Quantum Numbers
Solving Schrödinger's wave equation yields three spatial quantum numbers ($n, l, m_l$) defining an **atomic orbital**, plus a fourth spin quantum number ($m_s$) defining an individual electron state.

| Symbol | Name | Allowed Values | Physical Meaning |
| :---: | :--- | :--- | :--- |
| $n$ | **Principal** | $1, 2, 3, \\dots$ | Shell (energy level & orbital size); max $e^-$ per shell $= 2n^2$ |
| $l$ | **Azimuthal (Angular)** | $0, 1, 2, \\dots, n-1$ | Subshell shape: $0=s, 1=p, 2=d, 3=f, 4=g$ |
| $m_l$ | **Magnetic** | $-l, \\dots, 0, \\dots, +l$ | Orbital orientation in space; $(2l+1)$ orbitals per subshell |
| $m_s$ | **Spin** | $+\\tfrac{1}{2}$ or $-\\tfrac{1}{2}$ | Intrinsic electron spin direction |

### Orbital Shapes & Node Counting
- Total nodes $= n - 1$
- **Angular nodes** (planar or conical nodal surfaces) $= l$
- **Radial nodes** (spherical shells where $\\psi = 0$) $= n - l - 1$
- $s$ orbitals ($l=0$): spherical, $1$ orbital, max $2\\,e^-$.
- $p$ orbitals ($l=1$): dumbbell-shaped ($p_x, p_y, p_z$), $3$ degenerate orbitals, max $6\\,e^-$.
- $d$ orbitals ($l=2$): cloverleaf ($d_{xy}, d_{xz}, d_{yz}, d_{x^2-y^2}$) plus torus-dumbbell ($d_{z^2}$), $5$ orbitals, max $10\\,e^-$.
- $f$ orbitals ($l=3$): complex multi-lobed, $7$ orbitals, max $14\\,e^-$.

## 2. Electron-Filling Principles
1. **Aufbau Principle & Madelung $(n + l)$ Rule:** Electrons occupy the lowest-energy available subshell first. Lower $(n + l)$ fills first; for a tie, lower $n$ fills first:
   $$1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p < 5s < 4d < 5p < 6s < 4f < 5d < 6p < 7s < 5f < 6d < 7p$$
2. **Pauli Exclusion Principle:** No two electrons in the same atom can have an identical set of all four quantum numbers $(n, l, m_l, m_s)$. Therefore each orbital holds at most **2 electrons with opposite spins**.
3. **Hund’s Rule of Maximum Multiplicity:** Within degenerate orbitals (same $n$ and $l$), electrons occupy separate orbitals singly with **parallel spins** before pairing occurs, minimizing inter-electronic repulsion and maximizing exchange energy.

## 3. Notable Exceptions & Transition-Metal Cations
Extra stability of **half-filled** ($d^5$) and **fully filled** ($d^{10}$) subshells (symmetric charge distribution + maximum exchange energy) gives:
- $\\ce{Cr}$ ($Z=24$): $[\\text{Ar}]\\,4s^1\\,3d^5$ *(NOT $4s^2\\,3d^4$)*
- $\\ce{Cu}$ ($Z=29$): $[\\text{Ar}]\\,4s^1\\,3d^{10}$ *(NOT $4s^2\\,3d^9$)*
- $\\ce{Mo}$ ($Z=42$): $[\\text{Kr}]\\,5s^1\\,4d^5$; $\\ce{Ag}$ ($Z=47$): $[\\text{Kr}]\\,5s^1\\,4d^{10}$.

**Golden Rule for Transition-Metal Cations:** When ionising a $d$-block atom, electrons are **always removed from the highest-$n$ ($ns$) orbital FIRST**, before $(n-1)d$:
- $\\ce{Fe}$: $[\\text{Ar}]\\,4s^2\\,3d^6 \\implies \\ce{Fe^{2+}}$: $[\\text{Ar}]\\,3d^6$ *(4 unpaired $e^-$)* $\\implies \\ce{Fe^{3+}}$: $[\\text{Ar}]\\,3d^5$ *(5 unpaired $e^-$)*.

### Magnetism
- **Paramagnetic:** $\\ge 1$ unpaired electron (weakly attracted into a magnetic field). Spin-only magnetic moment: $\\mu_{\\text{so}} = \\sqrt{n(n+2)}\\,\\text{BM}$, where $n$ is the number of unpaired electrons.
- **Diamagnetic:** all electrons paired (weakly repelled by a magnetic field).

## 4. Worked Examples

### Worked Example 1 — Validating Quantum Number Sets & Node Analysis
**Problem:** Determine which of the following quantum number sets $(n, l, m_l, m_s)$ are **allowed** or **forbidden**, stating the exact rule violated for each forbidden set. Then find the total, radial, and angular nodes of a $4d$ orbital.
- **(i)** $(3, 3, -1, +\\tfrac{1}{2})$ &emsp; **(ii)** $(4, 2, -2, -\\tfrac{1}{2})$ &emsp; **(iii)** $(2, 0, +1, +\\tfrac{1}{2})$ &emsp; **(iv)** $(3, 1, 0, 0)$

**Solution:**
- **(i) Forbidden:** $l$ must satisfy $0 \\le l \\le n - 1$; here $l = 3 = n$.
- **(ii) Allowed:** represents an electron in a $4d$ orbital.
- **(iii) Forbidden:** $m_l$ must satisfy $-l \\le m_l \\le +l$; when $l = 0$, only $m_l = 0$ is valid.
- **(iv) Forbidden:** $m_s$ can only be $+\\tfrac{1}{2}$ or $-\\tfrac{1}{2}$, never $0$.
- **Nodes in $4d$** ($n = 4, l = 2$): total nodes $= n - 1 = \\mathbf{3}$; angular nodes $= l = \\mathbf{2}$; radial nodes $= n - l - 1 = 4 - 2 - 1 = \\mathbf{1}$.

### Worked Example 2 — Transition-Metal Ion Magnetism
**Problem:** Write ground-state configurations for $\\ce{Cr^{3+}}$, $\\ce{Cu^+}$, and $\\ce{Mn^{2+}}$. Classify each as paramagnetic or diamagnetic and calculate its spin-only magnetic moment in Bohr magnetons (BM).

**Solution:**
- **$\\ce{Cr}$** ($Z=24$): $[\\text{Ar}]\\,4s^1\\,3d^5$. Remove $4s^1$ and two $3d$ electrons $\\to$ **$\\ce{Cr^{3+}}$: $[\\text{Ar}]\\,3d^3$**. Three unpaired electrons $\\implies$ **paramagnetic**, $\\mu_{\\text{so}} = \\sqrt{3(5)} = \\sqrt{15} = \\mathbf{3.87\\,\\text{BM}}$.
- **$\\ce{Cu}$** ($Z=29$): $[\\text{Ar}]\\,4s^1\\,3d^{10}$. Remove $4s^1$ $\\to$ **$\\ce{Cu^+}$: $[\\text{Ar}]\\,3d^{10}$**. Zero unpaired electrons $\\implies$ **diamagnetic**, $\\mu_{\\text{so}} = \\mathbf{0\\,\\text{BM}}$.
- **$\\ce{Mn}$** ($Z=25$): $[\\text{Ar}]\\,4s^2\\,3d^5$. Remove $4s^2$ $\\to$ **$\\ce{Mn^{2+}}$: $[\\text{Ar}]\\,3d^5$**. Five unpaired electrons $\\implies$ **paramagnetic**, $\\mu_{\\text{so}} = \\sqrt{5(7)} = \\sqrt{35} = \\mathbf{5.92\\,\\text{BM}}$.

### Worked Example 3 — Ground State vs. Excited State vs. Impossible State
**Problem:** Classify each configuration for a neutral 6-electron carbon atom ($Z=6$):
(a) $1s^2\\,2s^2\\,2p_x^2$ &emsp; (b) $1s^2\\,2s^3\\,2p^1$ &emsp; (c) $1s^2\\,2s^1\\,2p^3$ &emsp; (d) $1s^2\\,2s^2\\,2p_x^1\\,2p_y^1$

**Solution:**
- **(a) Excited state** (violates Hund's rule — pairing before filling degenerate $2p_y$).
- **(b) Impossible** (violates Pauli exclusion principle — $2s$ holds max $2\\,e^-$).
- **(c) Excited state** (promotes one $2s$ electron into $2p$ — note this is the classic $sp^3$-valence promotion picture).
- **(d) Ground state** (satisfies Aufbau, Pauli, and Hund's rule).

## 5. Common Mistakes & Exam Traps
1. **Removing $3d$ before $4s$ for cations:** $\\ce{Fe^{2+}}$ is $[\\text{Ar}]\\,3d^6$, **never** $[\\text{Ar}]\\,4s^2\\,3d^4$.
2. **Writing $3d^4$ for Cr or $3d^9$ for Cu:** Always promote one $4s$ electron to gain the $d^5$ / $d^{10}$ stability.
3. **Confusing orbitals with electrons:** A $d$-subshell has $5$ *orbitals* and holds $10$ *electrons*.
4. **Assuming "even number of electrons = diamagnetic":** $\\ce{C}$ ($6\\,e^-$) and $\\ce{O2}$ ($16\\,e^-$) are both **paramagnetic** because of unpaired electrons in degenerate orbitals.

## 6. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** How many electrons in a neutral iron atom ($Z=26$) have (a) $l = 1$, (b) $m_l = 0$, and (c) $n = 3$?
   - *Solution:* $\\ce{Fe}: 1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6\\,4s^2\\,3d^6$. (a) $l=1$ ($p$-electrons): $2p^6 + 3p^6 = 12$. (b) $m_l=0$ orbitals are $1s^2, 2s^2, 2p_z^2, 3s^2, 3p_z^2, 4s^2$, plus $3d_{z^2}$ (1 or 2 depending on pairing) $= 13$ or $14$. (c) $n=3$: $3s^2 + 3p^6 + 3d^6 = 14$.
2. **Exercise 2:** Give the full configuration and orbital box diagram count of unpaired electrons for $\\ce{Gd}$ ($Z=64$, half-filled $4f$ exception).
   - *Solution:* $[\\text{Xe}]\\,6s^2\\,4f^7\\,5d^1$; **8 unpaired electrons** ($7$ in $4f$ + $1$ in $5d$).`,
    keyEquations: [
      { label: 'Madelung Ordering Rule', expression: '\\text{Fill by ascending } (n+l),\\text{ ties by lower } n' },
      { label: 'Node Counting', expression: '\\text{Radial} = n-l-1,\\quad \\text{Angular} = l,\\quad \\text{Total} = n-1' },
      { label: 'Max Electrons per Shell', expression: 'N_{\\max}(n) = 2n^2,\\quad \\text{Subshell} = 2(2l+1)' },
      { label: 'Spin-Only Magnetic Moment', expression: '\\mu_{\\text{so}} = \\sqrt{n(n+2)}\\,\\text{BM}' },
    ],
    examTips: [
      'When asked for the configuration of a transition-metal ion, ALWAYS write the neutral atom first, then strip the highest-$n$ ($ns$) electrons before touching $(n-1)d$.',
      'Check total electron count matches $Z - q$ after writing every ion configuration.',
      'An "odd" number of electrons guarantees paramagnetism, but an "even" number does NOT guarantee diamagnetism—check Hund’s rule!',
    ],
  },

  'chm101-t04': {
    estimatedMinutes: 50,
    objectives: [
      'Relate periodic groups, periods, and $s/p/d/f$ blocks directly to valence electron configurations.',
      'Explain periodic trends using effective nuclear charge ($Z_{\\text{eff}} = Z - S$) and shielding across periods and down groups.',
      'Account for classic anomalies in first ionisation energy (Be→B, N→O) and electron affinity (F vs. Cl, N vs. C).',
      'Predict diagonal relationships, oxide acid–base character, and relative sizes of isoelectronic ion series.',
    ],
    fullNoteMarkdown: `## 1. Structure of the Modern Periodic Table & $Z_{\\text{eff}}$
The modern periodic law states that **physical and chemical properties of the elements are periodic functions of their atomic numbers ($Z$)**.
- **Periods (1–7):** correspond to the highest occupied principal quantum number $n$.
- **Blocks ($s, p, d, f$):** named after the subshell receiving the differentiating (last) electron.
- **Effective Nuclear Charge ($Z_{\\text{eff}}$):** the net positive pull experienced by a valence electron after accounting for screening/shielding ($S$) by inner electrons:
$$Z_{\\text{eff}} = Z - S$$
  - *Across a period (left $\\to$ right):* $Z$ increases by $+1$ per element, while added electrons enter the **same shell** (poor mutual shielding, $S$ increases slowly by $\\sim 0.35$ per Slater's rule). Thus **$Z_{\\text{eff}}$ rises strongly**.
  - *Down a group (top $\\to$ bottom):* new core shells are added, increasing both orbital radius ($n^2$ factor) and inner shielding strongly.

## 2. Master Periodic Trends Table
| Property | Across a Period (L $\\to$ R) | Down a Group (T $\\to$ B) | Dominant Cause |
| :--- | :---: | :---: | :--- |
| **Atomic Radius** | **Decreases** | **Increases** | Rising $Z_{\\text{eff}}$ pulls shell inward / new $n$ shell |
| **First Ionisation Energy ($IE_1$)** | **Increases** (with dips) | **Decreases** | Smaller $r$, larger $Z_{\\text{eff}}$ / shielding & distance |
| **Electron Affinity (magnitude)** | **More exothermic** (with dips) | **Less exothermic** (Cl > F!) | Higher $Z_{\\text{eff}}$ / compact $2p$ repulsion in F |
| **Electronegativity ($\\chi$, Pauling)** | **Increases** (max F = 3.98) | **Decreases** | Strong nuclear pull on bonding pair |
| **Metallic Character** | **Decreases** | **Increases** | Ease of losing valence electrons |
| **Oxide Character** | Basic $\\to$ Amphoteric $\\to$ Acidic | More Basic | Ionic $\\to$ Covalent M–O bond |

### Period 3 Oxide Progression
$$\\underbrace{\\ce{Na2O, MgO}}_{\\text{Strongly / weakly basic}} \\;\\longrightarrow\\; \\underbrace{\\ce{Al2O3}}_{\\text{Amphoteric}} \\;\\longrightarrow\\; \\underbrace{\\ce{SiO2, P4O10, SO3, Cl2O7}}_{\\text{Increasingly acidic}}$$

## 3. Crucial Anomalies & Explanations (Exam Favourites)
1. **$IE_1(\\text{Be}) > IE_1(\\text{B})$ and $IE_1(\\text{Mg}) > IE_1(\\text{Al})$:** Boron removes a $2p$ electron which is higher in energy and better shielded by the filled $2s^2$ core than beryllium's $2s$ electron.
2. **$IE_1(\\text{N}) > IE_1(\\text{O})$ and $IE_1(\\text{P}) > IE_1(\\text{S})$:** Nitrogen ($2p^3$) has a stable **half-filled** subshell with one electron per orbital. Oxygen ($2p^4$) forces a fourth electron into an already occupied $2p$ orbital, creating **spin-pairing repulsion** that lowers $IE_1$.
3. **Electron Affinity: $\\text{Cl}$ ($-349\\,\\text{kJ mol}^{-1}$) is MORE exothermic than $\\text{F}$ ($-328\\,\\text{kJ mol}^{-1}$):** Fluorine's compact $2p$ subshell causes intense electron–electron repulsion when an extra electron enters; chlorine's larger $3p$ subshell accommodates the added electron more easily.
4. **Successive Ionisation Energies:** A massive jump between $IE_k$ and $IE_{k+1}$ indicates removal of the $(k+1)$-th electron from a **stable inner noble-gas core**, revealing the element has **$k$ valence electrons** (Group $k$ / main group).
5. **Diagonal Relationship:** Li–Mg, Be–Al, and B–Si share similar **charge-to-radius ratio (polarising power)** because moving right decreases radius and increases charge while moving down increases radius, roughly cancelling out.

## 4. Worked Examples

### Worked Example 1 — Slater's Rules Calculation of $Z_{\\text{eff}}$
**Problem:** Using Slater's rules, calculate $Z_{\\text{eff}}$ for a valence $2p$ electron in **oxygen ($Z=8$)** and **fluorine ($Z=9$)**, and explain how the result accounts for the trend in atomic radius and electronegativity.
*(Slater rules for $ns, np$ electrons: same group $n = 0.35$ each; $(n-1)$ shell $= 0.85$ each; $(n-2)$ or deeper $= 1.00$ each.)*

**Solution:**
- **Oxygen ($1s^2\\;2s^2\\,2p^4$):** target one valence $2p$ electron. There are $5$ other electrons in the $n=2$ group and $2$ electrons in $n=1$:
$$S(\\text{O}) = 5(0.35) + 2(0.85) = 1.75 + 1.70 = 3.45$$
$$Z_{\\text{eff}}(\\text{O}) = 8 - 3.45 = \\mathbf{4.55}$$
- **Fluorine ($1s^2\\;2s^2\\,2p^5$):** $6$ other electrons in $n=2$, $2$ in $n=1$:
$$S(\\text{F}) = 6(0.35) + 2(0.85) = 2.10 + 1.70 = 3.80$$
$$Z_{\\text{eff}}(\\text{F}) = 9 - 3.80 = \\mathbf{5.20}$$
**Conclusion:** $Z_{\\text{eff}}$ jumps by $+0.65$ per step across Period 2! Fluorine therefore holds its valence shell much tighter ($r_{\\text{F}} < r_{\\text{O}}$) and attracts shared electrons more strongly ($\\chi_{\\text{F}} = 3.98 > \\chi_{\\text{O}} = 3.44$).

### Worked Example 2 — Successive Ionisation Energies & Element Identification
**Problem:** A Period 3 element **X** has successive ionisation energies (in $\\text{kJ mol}^{-1}$):
$$IE_1 = 578, \\quad IE_2 = 1817, \\quad IE_3 = 2745, \\quad IE_4 = 11577, \\quad IE_5 = 14842$$
(a) Identify the group and identity of **X**. (b) Write the formula of its chloride and oxide. (c) Show equations proving its oxide is amphoteric.

**Solution:**
- **(a)** Compute jumps: $IE_2/IE_1 = 3.1$, $IE_3/IE_2 = 1.5$, **$IE_4/IE_3 = 4.2$ (massive jump of $+8832\\,\\text{kJ mol}^{-1}$!)**. The 4th electron comes from the noble-gas $2p^6$ core. Therefore **X** has **3 valence electrons** $\\implies$ Group 13, Period 3: **Aluminium ($\\ce{Al}$)**.
- **(b)** Chloride: $\\ce{AlCl3}$. Oxide: $\\ce{Al2O3}$.
- **(c)** Amphoteric equations:
  - As a base (with acid): $\\ce{Al2O3(s) + 6HCl(aq) -> 2AlCl3(aq) + 3H2O(l)}$
  - As an acid (with base): $\\ce{Al2O3(s) + 2NaOH(aq) + 3H2O(l) -> 2Na[Al(OH)4](aq)}$

### Worked Example 3 — Isoelectronic Series Ordering
**Problem:** Arrange $\\ce{S^{2-}, Cl^-, Ar, K^+, Ca^{2+}}$ in order of **increasing ionic/atomic radius** and justify physically.

**Solution:**
Every species has exactly **$18$ electrons** ($[\\text{Ar}]$ configuration), so electron shielding $S$ is nearly identical. However, nuclear charge $Z$ decreases from $\\ce{Ca^{2+}}$ ($Z=20$) to $\\ce{S^{2-}}$ ($Z=16$). Greater $Z$ pulls the 18 electrons closer to the nucleus.
Therefore, **increasing radius**:
$$\\mathbf{\\ce{Ca^{2+} < K^+ < Ar < Cl^- < S^{2-}}}$$

## 5. Common Mistakes & Exam Traps
1. **Stating "atoms get smaller because they have more electrons":** Across a period, size shrinks because of higher **$Z_{\\text{eff}}$**, NOT electron count.
2. **Writing $\\text{F}$ has a larger (more negative) electron affinity than $\\text{Cl}$:** $\\ce{F}$ has the highest *electronegativity*, whereas **$\\ce{Cl}$ has the most exothermic first electron affinity**.
3. **Forgetting cation < parent < anion size order:** Removing electrons reduces repulsion and can strip a shell ($r_{\\text{Na}^+} \\ll r_{\\text{Na}}$); adding electrons increases repulsion ($r_{\\text{Cl}^-} \\gg r_{\\text{Cl}}$).

## 6. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Predict the larger ion in each pair: (a) $\\ce{Fe^{2+}}$ vs. $\\ce{Fe^{3+}}$; (b) $\\ce{O^{2-}}$ vs. $\\ce{F^-}$.
   - *Solution:* (a) $\\ce{Fe^{2+}}$ (less positive charge, more $e^-$–$e^-$ repulsion); (b) $\\ce{O^{2-}}$ (isoelectronic 10 $e^-$, smaller $Z = 8 < 9$).
2. **Exercise 2:** Explain why $IE_1(\\text{P}) > IE_1(\\text{S})$ while $IE_2(\\text{S}) > IE_2(\\text{P})$.
   - *Solution:* Neutral $\\ce{P}$ is $3p^3$ (half-filled stable) while $\\ce{S}$ is $3p^4$ (pairing repulsion), so $IE_1(\\text{P}) > IE_1(\\text{S})$. After removing one electron, $\\ce{S^+}$ is now **$3p^3$ (half-filled!)** while $\\ce{P^+}$ is $3p^2$, reversing the inequality so $IE_2(\\text{S}) > IE_2(\\text{P})$.`,
    keyEquations: [
      { label: 'Effective Nuclear Charge', expression: 'Z_{\\text{eff}} = Z - S' },
      { label: 'First Ionisation Energy', expression: '\\ce{X(g) -> X^+(g) + e^-} \\quad (\\Delta H = IE_1 > 0)' },
      { label: 'First Electron Affinity', expression: '\\ce{X(g) + e^- -> X^-(g)} \\quad (\\Delta H = EA_1)' },
      { label: 'Pauling Electronegativity Diff', expression: '|\\chi_A - \\chi_B| = 0.102\\sqrt{\\Delta E_{\\text{bond}}}' },
    ],
    examTips: [
      'Always explain periodic trends using $Z_{\\text{eff}}$, shielding, and principal quantum number $n$—never say "because it is further right on the table".',
      'Watch for second ionisation energy reversals: removing 1 electron turns $\\text{S}$ into half-filled $3p^3$, so $IE_2(\\text{S}) > IE_2(\\text{P})$ and $IE_2(\\text{O}) > IE_2(\\text{N})$.',
      'Amphoteric Period 3 oxide is $\\ce{Al2O3}$; memorise both its $\\ce{HCl}$ and $\\ce{NaOH}$ equations.',
    ],
  },

  'chm101-t05': {
    estimatedMinutes: 65,
    objectives: [
      'Distinguish ionic, covalent (polar & non-polar), coordinate (dative), metallic, and intermolecular bonding.',
      'Construct valid Lewis structures, compute formal charges, identify resonance hybrids, and handle octet exceptions.',
      'Predict 3D molecular geometry, bond angles, polarity, and central-atom hybridisation ($sp, sp^2, sp^3, sp^3d, sp^3d^2$) using VSEPR theory.',
      'Apply Fajan’s rules and Molecular Orbital (MO) theory to calculate bond orders, stability, and magnetism of diatomic species.',
    ],
    fullNoteMarkdown: `## 1. Primary Chemical Bonds & Fajan’s Rules
- **Ionic Bond:** electrostatic attraction between cations and anions formed by electron transfer (typically $\\Delta\\chi > 1.7$). Strength scales with **lattice energy** $U \\propto \\dfrac{|q_+ q_-|}{r_+ + r_-}$.
- **Covalent Bond:** sharing of electron pair(s) between nuclei. Polar covalent when $0.4 < \\Delta\\chi < 1.7$.
- **Coordinate (Dative) Bond:** both shared electrons originate from one atom (donor with lone pair $\\to$ acceptor with empty orbital), e.g., $\\ce{H3N -> BF3}$, $\\ce{NH4^+}$, $\\ce{H3O^+}$.
- **Metallic Bond:** delocalised "sea" of valence electrons binding a lattice of positive metal cores (explains conductivity, malleability, lustre).
- **Fajan’s Rules (Covalent Character in Ionic Compounds):** Covalent character increases when the **cation** is *small & highly charged* (high polarising power), the **anion** is *large & highly charged* (high polarisability), and the cation has a pseudo-noble gas core ($d^{10}$ like $\\ce{Ag^+, Cu^+}$).

## 2. Lewis Structures, Formal Charge & Resonance
**Formal Charge (FC)** assesses the best Lewis structure among isomers/resonance forms:
$$\\text{FC} = V - L - \\frac{B}{2}$$
where $V = $ valence $e^-$ of free atom, $L = $ lone-pair (non-bonding) $e^-$, $B = $ bonding $e^-$.
*Preferred structure:* minimal $|\\text{FC}|$, negative FC placed on the **most electronegative** atom, sum of FCs equals overall species charge.

**Octet Exceptions:** (1) *Incomplete octet*: $\\ce{BF3, BeCl2, AlCl3}$; (2) *Odd-electron radicals*: $\\ce{NO, NO2}$; (3) *Expanded octet* (Period $\\ge 3$ with accessible $d$-orbitals): $\\ce{PCl5, SF6, XeF4, SO4^{2-}}$.

## 3. VSEPR Theory & Hybridisation Table
Order of repulsion: **$\\text{LP–LP} > \\text{LP–BP} > \\text{BP–BP}$** (multiple bonds act as slightly stronger single electron domains).

| Steric No. ($\\text{BP}+\\text{LP}$) | Hybridisation | Electron-Pair Geometry | Molecular Shapes (BP, LP) & Ideal Angles | Examples |
| :---: | :---: | :--- | :--- | :--- |
| **2** | $sp$ | Linear ($180^\\circ$) | Linear (2,0) | $\\ce{BeCl2, CO2, HCN}$ |
| **3** | $sp^2$ | Trigonal planar ($120^\\circ$) | Trigonal planar (3,0); Bent (2,1; $<120^\\circ$) | $\\ce{BF3}$; $\\ce{SO2, O3}$ |
| **4** | $sp^3$ | Tetrahedral ($109.5^\\circ$) | Tetrahedral (4,0); Trig. pyramidal (3,1; $107^\\circ$); Bent (2,2; $104.5^\\circ$) | $\\ce{CH4}$; $\\ce{NH3}$; $\\ce{H2O}$ |
| **5** | $sp^3d$ | Trigonal bipyramidal ($90^\\circ, 120^\\circ$) | TBP (5,0); Seesaw (4,1); T-shaped (3,2); Linear (2,3) | $\\ce{PCl5}$; $\\ce{SF4}$; $\\ce{ClF3}$; $\\ce{XeF2}$ |
| **6** | $sp^3d^2$ | Octahedral ($90^\\circ$) | Octahedral (6,0); Sq. pyramidal (5,1); Sq. planar (4,2) | $\\ce{SF6}$; $\\ce{BrF5}$; $\\ce{XeF4}$ |

*Key rule for Steric Number 5:* lone pairs ALWAYS occupy **equatorial** positions to minimize $90^\\circ$ repulsions!

## 4. Molecular Orbital (MO) Theory (Period 2 Diatomics)
Bond Order:
$$\\text{BO} = \\frac{N_b - N_a}{2}$$
- For **$\\ce{B2, C2, N2}$** ($s$–$p$ mixing): $\\sigma_{2s} < \\sigma^*_{2s} < \\pi_{2p_x}=\\pi_{2p_y} < \\sigma_{2p_z} < \\pi^*_{2p_x}=\\pi^*_{2p_y} < \\sigma^*_{2p_z}$.
- For **$\\ce{O2, F2, Ne2}$** (no mixing): $\\sigma_{2s} < \\sigma^*_{2s} < \\sigma_{2p_z} < \\pi_{2p_x}=\\pi_{2p_y} < \\pi^*_{2p_x}=\\pi^*_{2p_y} < \\sigma^*_{2p_z}$.
- Higher BO $\\implies$ stronger, shorter bond. $\\text{BO} \\le 0 \\implies$ molecule does not exist.

## 5. Worked Examples

### Worked Example 1 — Formal Charge & Best Structure for $\\ce{SCN^-}$
**Problem:** Draw three resonance structures for the thiocyanate ion $\\ce{SCN^-}$ (skeleton S–C–N, $16$ valence $e^-$). Compute the formal charge on every atom and identify the major contributor.

**Solution:**
- **Structure A:** $[\\ddot{\\text{S}}=\\text{C}=\\ddot{\\text{N}}]^-$ (4 LP $e^-$ on S, 0 on C, 4 on N):
  - $\\text{FC}(\\text{S}) = 6 - 4 - 2 = 0$; $\\text{FC}(\\text{C}) = 4 - 0 - 4 = 0$; $\\text{FC}(\\text{N}) = 5 - 4 - 2 = -1$.
- **Structure B:** $[:\\ddot{\\text{S}}-\\text{C}\\equiv\\text{N}:]^-$ (6 LP $e^-$ on S, 0 on C, 2 on N):
  - $\\text{FC}(\\text{S}) = 6 - 6 - 1 = -1$; $\\text{FC}(\\text{C}) = 4 - 0 - 4 = 0$; $\\text{FC}(\\text{N}) = 5 - 2 - 3 = 0$.
- **Structure C:** $[:\\text{S}\\equiv\\text{C}-\\ddot{\\text{N}}:]^-$ (2 LP $e^-$ on S, 0 on C, 6 on N):
  - $\\text{FC}(\\text{S}) = 6 - 2 - 3 = +1$; $\\text{FC}(\\text{C}) = 4 - 0 - 4 = 0$; $\\text{FC}(\\text{N}) = 5 - 6 - 1 = -2$.
**Verdict:** Structure C is negligible (high charges, $+1$ on S and $-2$ on N). Between A and B, **Structure A is the major contributor** because the negative formal charge ($-1$) sits on **nitrogen** ($\\chi = 3.04$), which is more electronegative than sulfur ($\\chi = 2.58$).

### Worked Example 2 — VSEPR Shape, Polarity & $\\sigma/\\pi$ Count
**Problem:** Determine the Lewis structure, steric number, hybridisation, electron geometry, molecular shape, dipole polarity, and bond angle of (a) $\\ce{XeF4}$ and (b) $\\ce{ClF3}$.

**Solution:**
- **(a) $\\ce{XeF4}$:** Valence $e^- = 8 + 4(7) = 36$. Four Xe–F single bonds ($8\\,e^-$) + $24$ lone-pair $e^-$ on F atoms leaves $4\\,e^-$ ($2$ lone pairs) on Xe.
  - Steric no. $= 4 + 2 = 6 \\implies sp^3d^2$, **octahedral** electron geometry. Placing the 2 LPs *trans* ($180^\\circ$) minimizes LP–LP repulsion $\\implies$ **square planar**, bond angle **exactly $90^\\circ$**. All four symmetric dipoles cancel $\\implies$ **non-polar**.
- **(b) $\\ce{ClF3}$:** Valence $e^- = 7 + 3(7) = 28$. Three Cl–F bonds + $18$ LP $e^-$ on F leaves $4\\,e^-$ ($2$ LPs) on Cl.
  - Steric no. $= 3 + 2 = 5 \\implies sp^3d$, **trigonal bipyramidal** electron geometry. Both LPs go **equatorial** $\\implies$ **T-shaped**, F–Cl–F angle slightly $< 90^\\circ$ ($\\approx 87.5^\\circ$). Dipoles do not cancel $\\implies$ **polar**.

### Worked Example 3 — MO Theory Prediction of Oxygen Series
**Problem:** Using MO theory, compare the bond order, relative bond length, and magnetic behaviour of $\\ce{O2^+, O2, O2^-, O2^{2-}}$.

**Solution:**
Core $(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\sigma_{2p_z})^2(\\pi_{2p})^4$ has $8$ bonding and $2$ antibonding valence $e^-$:
| Species | Valence $e^-$ | $\\pi^*_{2p}$ Occupancy | Bond Order | Unpaired $e^-$ | Magnetism |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **$\\ce{O2^+}$** | $11$ | $1$ | $(8-3)/2 = \\mathbf{2.5}$ | $1$ | Paramagnetic |
| **$\\ce{O2}$** | $12$ | $2$ (singly) | $(8-4)/2 = \\mathbf{2.0}$ | $2$ | Paramagnetic |
| **$\\ce{O2^-}$** | $13$ | $3$ | $(8-5)/2 = \\mathbf{1.5}$ | $1$ | Paramagnetic |
| **$\\ce{O2^{2-}}$** | $14$ | $4$ (paired) | $(8-6)/2 = \\mathbf{1.0}$ | $0$ | Diamagnetic |

**Bond strength order:** $\\ce{O2^+ > O2 > O2^- > O2^{2-}}$; **bond length order** (opposite): $\\ce{O2^+ < O2 < O2^- < O2^{2-}}$. (Note how simple Lewis theory failed to predict $\\ce{O2}$'s paramagnetism!)

## 6. Common Mistakes & Exam Traps
1. **Confusing electron-pair geometry with molecular shape:** $\\ce{NH3}$ has *tetrahedral* electron geometry but **trigonal pyramidal** molecular shape.
2. **Putting lone pairs axially in $\\text{Steric No.} = 5$:** Lone pairs in TBP structures *always* go in **equatorial** sites (only two $90^\\circ$ neighbours instead of three).
3. **Forgetting intermolecular vs. intramolecular forces:** Melting ice breaks **hydrogen bonds**, NOT covalent O–H bonds.
4. **Assuming polar bonds = polar molecule:** $\\ce{CCl4, CO2, BF3, XeF4, SF6}$ all have polar bonds yet are **non-polar** by vector cancellation.

## 7. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Order $\\ce{LiCl, NaCl, KCl}$ and $\\ce{BeCl2, MgCl2, CaCl2}$ by increasing ionic character using Fajan’s rules.
   - *Solution:* Larger cation = lower polarising power = more ionic. So $\\ce{LiCl < NaCl < KCl}$ and $\\ce{BeCl2 < MgCl2 < CaCl2}$.
2. **Exercise 2:** How many $\\sigma$ and $\\pi$ bonds are in $\\ce{CH2=CH-C#N}$ (acrylonitrile)?
   - *Solution:* Single bonds = $6\\,\\sigma$; double bond = $1\\,\\sigma + 1\\,\\pi$; triple bond = $1\\,\\sigma + 2\\,\\pi$? Count carefully: C–H (3) + C–C (1) + C=C (1) + C–C (1) + C≡N (1) = **$6\\,\\sigma$ bonds** total; $\\pi$ bonds = $1 + 2 = \\mathbf{3\\,\\pi}$ bonds.`,
    keyEquations: [
      { label: 'Formal Charge', expression: '\\text{FC} = V - L - \\frac{B}{2}' },
      { label: 'MO Bond Order', expression: '\\text{BO} = \\frac{N_b - N_a}{2}' },
      { label: 'Dipole Moment', expression: '\\mu = q \\cdot d \\quad (1\\,\\text{D} = 3.336\\times 10^{-30}\\,\\text{C m})' },
      { label: 'Lattice Energy Scaling', expression: 'U \\propto \\frac{|q_+ q_-|}{r_+ + r_-}' },
    ],
    examTips: [
      'When drawing VSEPR structures, count only valence electrons, assign all outer octets first, then drop leftover electrons on the central atom as lone pairs.',
      'For Period 2 MO diagrams, remember the switch: $\\pi_{2p} < \\sigma_{2p}$ up through $\\ce{N2}$, and $\\sigma_{2p} < \\pi_{2p}$ from $\\ce{O2}$ onward.',
      'A classic exam question asks why $\\ce{O2}$ is paramagnetic: answer with the two singly occupied degenerate $\\pi^*_{2p}$ antibonding orbitals.',
    ],
  },

  'chm101-t06': {
    estimatedMinutes: 65,
    objectives: [
      'Interconvert mass, moles, number of particles, molarity, and gas volume at STP/RTP accurately.',
      'Determine empirical and molecular formulas from combustion analysis and elemental percentages.',
      'Identify the limiting reagent, compute theoretical yield, excess remaining, and percentage yield in multi-step reactions.',
      'Solve back-titration and impure-sample gravimetric/volumetric stoichiometry problems cleanly.',
    ],
    fullNoteMarkdown: `## 1. The Mole Concept & Avogadro’s Constant
One **mole** ($1\\,\\text{mol}$) contains exactly $N_A = 6.022 \\times 10^{23}$ elementary entities (atoms, molecules, ions, electrons).
$$n = \\frac{m}{M} = \\frac{N}{N_A} = c\\,V = \\frac{V_{\\text{gas}}}{V_m}$$
- Molar volume at **STP** ($0\\,^\\circ\\text{C}, 1\\,\\text{atm}$): $V_m = 22.414\\,\\text{L mol}^{-1}$ (IUPAC $1\\,\\text{bar}$: $22.71\\,\\text{L mol}^{-1}$).
- Molar volume at **RTP** ($25\\,^\\circ\\text{C}, 1\\,\\text{atm}$): $V_m = 24.47\\,\\text{L mol}^{-1}$ (often rounded to $24.0\\,\\text{dm}^3\\,\\text{mol}^{-1}$).

## 2. Empirical, Molecular Formula & Combustion Analysis
- **Empirical formula:** simplest whole-number ratio of atoms in a compound.
- **Molecular formula:** $(\\text{Empirical formula})_k$, where $k = \\dfrac{M_{\\text{molecular}}}{M_{\\text{empirical}}}$.
- **Combustion of $\\ce{C_xH_yO_z}$ in excess $\\ce{O2}$:**
  - All $\\ce{C} \\to \\ce{CO2}$: $n(\\text{C}) = n(\\ce{CO2})$
  - All $\\ce{H} \\to \\ce{H2O}$: $n(\\text{H}) = 2\\,n(\\ce{H2O})$ *(do NOT forget the factor of 2!)*
  - Oxygen by difference: $m(\\text{O}) = m_{\\text{sample}} - m(\\text{C}) - m(\\text{H})$.

## 3. Limiting Reagent, Yield & Atom Economy
For a balanced equation $a\\,\\text{A} + b\\,\\text{B} \\to c\\,\\text{C}$:
- Compare $\\dfrac{n_A}{a}$ vs. $\\dfrac{n_B}{b}$ — the **smaller ratio** identifies the **limiting reagent** (determines maximum product).
- **Percentage Yield:** $\\%\\,\\text{Yield} = \\dfrac{\\text{Actual yield}}{\\text{Theoretical yield}} \\times 100\\%$
- **Percentage Purity:** $\\%\\,\\text{Purity} = \\dfrac{m_{\\text{pure}}}{m_{\\text{impure sample}}} \\times 100\\%$
- **Atom Economy:** $\\%\\,\\text{AE} = \\dfrac{\\sum M_{\\text{desired product}}}{\\sum M_{\\text{all reactants}}} \\times 100\\%$

## 4. Worked Examples

### Worked Example 1 — Combustion Analysis of a C–H–O–N Compound (Alanine)
**Problem:** Complete combustion of $0.4455\\,\\text{g}$ of an amino acid containing only C, H, N, and O produces $0.660\\,\\text{g}$ $\\ce{CO2}$ and $0.315\\,\\text{g}$ $\\ce{H2O}$. In a separate Dumas run, $0.2970\\,\\text{g}$ of the compound yields $37.3\\,\\text{mL}$ of $\\ce{N2}$ gas measured at STP ($V_m = 22.414\\,\\text{L mol}^{-1}$). If the molar mass is $89.1\\,\\text{g mol}^{-1}$, find the empirical and molecular formulas.

**Solution:**
1. **Carbon** (in $0.4455\\,\\text{g}$ sample):
   $$m(\\text{C}) = 0.660 \\times \\frac{12.011}{44.01} = 0.1801\\,\\text{g} \\implies \\%\\,\\text{C} = \\frac{0.1801}{0.4455} \\times 100 = 40.43\\%$$
2. **Hydrogen** (remember $2$ H per $\\ce{H2O}$!):
   $$m(\\text{H}) = 0.315 \\times \\frac{2.016}{18.015} = 0.03525\\,\\text{g} \\implies \\%\\,\\text{H} = \\frac{0.03525}{0.4455} \\times 100 = 7.91\\%$$
3. **Nitrogen** (from the separate $0.2970\\,\\text{g}$ sample!):
   $$n(\\ce{N2}) = \\frac{0.0373\\,\\text{L}}{22.414\\,\\text{L mol}^{-1}} = 1.664 \\times 10^{-3}\\,\\text{mol}$$
   $$m(\\text{N}) = 2 \\times (1.664 \\times 10^{-3}) \\times 14.007 = 0.04662\\,\\text{g} \\implies \\%\\,\\text{N} = \\frac{0.04662}{0.2970} \\times 100 = 15.70\\%$$
4. **Oxygen** (by difference from $100\\%$):
   $$\\%\\,\\text{O} = 100 - (40.43 + 7.91 + 15.70) = 35.96\\%$$
5. **Mole ratio** (assume $100\\,\\text{g}$ sample; divide by smallest mole count $1.121$):
   - C: $40.43 / 12.011 = 3.366 \\div 1.121 = \\mathbf{3.00}$
   - H: $7.91 / 1.008 = 7.847 \\div 1.121 = \\mathbf{7.00}$
   - N: $15.70 / 14.007 = 1.121 \\div 1.121 = \\mathbf{1.00}$
   - O: $35.96 / 16.00 = 2.248 \\div 1.121 = \\mathbf{2.00}$
6. **Empirical formula:** **$\\ce{C3H7NO2}$** ($M_{\\text{emp}} = 3(12.011) + 7(1.008) + 14.007 + 2(16.00) = 89.09\\,\\text{g mol}^{-1}$).
7. **Molecular formula:** $k = 89.1 / 89.09 = 1 \\implies$ **$\\mathbf{\\ce{C3H7NO2}}$** (alanine!).

### Worked Example 2 — Limiting Reagent, Excess Leftover & Percentage Yield
**Problem:** Ammonia is prepared by the Haber process: $\\ce{N2(g) + 3H2(g) -> 2NH3(g)}$. If $140.0\\,\\text{g}$ of $\\ce{N2}$ reacts with $36.0\\,\\text{g}$ of $\\ce{H2}$ and yields $136.0\\,\\text{g}$ of $\\ce{NH3}$, calculate: (a) limiting reagent, (b) theoretical yield, (c) mass of excess reagent remaining, and (d) percentage yield.

**Solution:**
- Moles: $n(\\ce{N2}) = 140.0/28.014 = 4.9975\\,\\text{mol}$; $n(\\ce{H2}) = 36.0/2.016 = 17.857\\,\\text{mol}$.
- **(a) Stoichiometric ratios:**
  - $\\ce{N2}$: $4.9975 / 1 = \\mathbf{4.9975}$ *(smaller!)*
  - $\\ce{H2}$: $17.857 / 3 = 5.952$
  Therefore **$\\ce{N2}$ is the limiting reagent**.
- **(b) Theoretical yield:**
  $$n(\\ce{NH3}) = 2 \\times 4.9975 = 9.995\\,\\text{mol} \\implies m_{\\text{theo}} = 9.995 \\times 17.031 = \\mathbf{170.2\\,\\text{g}}$$
- **(c) Excess $\\ce{H2}$ remaining:**
  $$n(\\ce{H2})_{\\text{used}} = 3 \\times 4.9975 = 14.993\\,\\text{mol}$$
  $$m(\\ce{H2})_{\\text{left}} = (17.857 - 14.993) \\times 2.016 = 2.864 \\times 2.016 = \\mathbf{5.77\\,\\text{g}}$$
- **(d) Percentage yield:**
  $$\\%\\,\\text{Yield} = \\frac{136.0}{170.2} \\times 100\\% = \\mathbf{79.9\\%}$$

### Worked Example 3 — Back-Titration for Percentage Purity of Limestone
**Problem:** A $1.250\\,\\text{g}$ sample of impure limestone ($\\ce{CaCO3}$ + inert grit) is dissolved in $50.00\\,\\text{cm}^3$ of $0.500\\,\\text{M HCl}$ (excess). After boiling off $\\ce{CO2}$, the remaining acid requires $22.40\\,\\text{cm}^3$ of $0.250\\,\\text{M NaOH}$ for complete neutralisation. Calculate the $\\%$ purity of $\\ce{CaCO3}$ ($M = 100.09\\,\\text{g mol}^{-1}$).

**Solution:**
1. Total $\\ce{HCl}$ added: $n_{\\text{tot}} = 0.05000 \\times 0.500 = 0.02500\\,\\text{mol}$.
2. Excess $\\ce{HCl}$ titrated by $\\ce{NaOH}$ ($1:1$): $n_{\\text{excess}} = 0.02240 \\times 0.250 = 0.00560\\,\\text{mol}$.
3. $\\ce{HCl}$ consumed by $\\ce{CaCO3}$: $n_{\\text{reacted}} = 0.02500 - 0.00560 = 0.01940\\,\\text{mol}$.
4. Reaction: $\\ce{CaCO3 + 2HCl -> CaCl2 + H2O + CO2}$ ($1:2$ ratio):
   $$n(\\ce{CaCO3}) = \\frac{0.01940}{2} = 0.00970\\,\\text{mol}$$
5. Mass and purity:
   $$m(\\ce{CaCO3}) = 0.00970 \\times 100.09 = 0.9709\\,\\text{g} \\implies \\%\\,\\text{Purity} = \\frac{0.9709}{1.250} \\times 100\\% = \\mathbf{77.7\\%}$$

## 5. Common Mistakes & Exam Traps
1. **Picking the smaller *mass* as the limiting reagent:** Always compare **$n / \\text{coefficient}$**, never raw grams or raw moles!
2. **Forgetting the $2:1$ factor in $\\ce{H2O}$ or $\\ce{N2}$:** $1\\,\\text{mol}\\,\\ce{H2O}$ holds **$2\\,\\text{mol}$** of H atoms.
3. **Different sample masses in combustion vs. Dumas:** Always convert each element to **percentage mass** before combining analyses performed on different sample weights!
4. **Assuming actual yield = theoretical yield:** Theoretical yield is calculated purely from stoichiometry; actual yield is always given experimentally (and $\\le$ theoretical yield).

## 6. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Calculate the formula of a hydrate $\\ce{CuSO4\\cdot xH2O}$ if heating $5.00\\,\\text{g}$ leaves $3.20\\,\\text{g}$ anhydrous $\\ce{CuSO4}$ ($M=159.6$).
   - *Solution:* $m(\\ce{H2O}) = 1.80\\,\\text{g} \\implies n(\\ce{H2O}) = 1.80/18.015 = 0.0999\\,\\text{mol}$. $n(\\ce{CuSO4}) = 3.20/159.6 = 0.02005\\,\\text{mol}$. Ratio $x = 0.0999/0.02005 = 4.98 \\approx \\mathbf{5}$ ($\\ce{CuSO4\\cdot 5H2O}$).
2. **Exercise 2:** How many grams of $\\ce{Al2O3}$ form from $10.8\\,\\text{g Al}$ and $12.8\\,\\text{g O2}$? ($4\\ce{Al + 3O2 -> 2Al2O3}$.)
   - *Solution:* $n(\\ce{Al}) = 0.400\\,\\text{mol}$ (ratio $0.100$); $n(\\ce{O2}) = 0.400\\,\\text{mol}$ (ratio $0.133$). $\\ce{Al}$ is limiting. $n(\\ce{Al2O3}) = 0.200\\,\\text{mol} \\implies 0.200 \\times 101.96 = \\mathbf{20.4\\,\\text{g}}$.`,
    keyEquations: [
      { label: 'Core Mole Relations', expression: 'n = \\frac{m}{M} = \\frac{N}{N_A} = c\\,V = \\frac{V_{\\text{gas}}}{V_m}' },
      { label: 'Percentage Yield', expression: '\\%\\,\\text{Yield} = \\frac{\\text{Actual}}{\\text{Theoretical}} \\times 100\\%' },
      { label: 'Percentage Purity', expression: '\\%\\,\\text{Purity} = \\frac{m_{\\text{pure}}}{m_{\\text{sample}}} \\times 100\\%' },
      { label: 'Atom Economy', expression: '\\%\\,\\text{AE} = \\frac{\\sum M_{\\text{desired}}}{\\sum M_{\\text{reactants}}} \\times 100\\%' },
    ],
    examTips: [
      'Always convert grams → moles → divide by stoichiometric coefficient before naming the limiting reagent.',
      'In back-titration problems, draw a quick flow diagram: Total Reagent Added = Consumed by Sample + Leftover Titrated.',
      'Check hydrated salt formulas by rounding $x$ to the nearest whole number (typically 1, 2, 4, 5, 6, 7, or 10).',
    ],
  },

  'chm101-t07': {
    estimatedMinutes: 50,
    objectives: [
      'Balance complex chemical equations systematically (including algebraic methods) and verify both atom and charge conservation.',
      'Classify reactions into synthesis, decomposition, single/double displacement, combustion, acid–base, precipitation, and redox.',
      'Apply solubility rules to write molecular, complete ionic, and net ionic equations accurately.',
      'Predict whether a double-displacement reaction occurs by checking for precipitate, gas, or weak-electrolyte formation.',
    ],
    fullNoteMarkdown: `## 1. Fundamental Reaction Classes
| Reaction Type | General Pattern | Classic Example |
| :--- | :--- | :--- |
| **Synthesis (Combination)** | $A + B \\to AB$ | $\\ce{2Mg(s) + O2(g) -> 2MgO(s)}$ |
| **Decomposition** | $AB \\to A + B$ | $\\ce{CaCO3(s) ->[\\Delta] CaO(s) + CO2(g)}$ |
| **Single Displacement** | $A + BC \\to AC + B$ | $\\ce{Zn(s) + CuSO4(aq) -> ZnSO4(aq) + Cu(s)}$ |
| **Double Displacement (Metathesis)** | $AB + CD \\to AD + CB$ | $\\ce{AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)}$ |
| **Combustion** | $\\text{Fuel} + \\ce{O2 -> CO2 + H2O}$ | $\\ce{C3H8(g) + 5O2(g) -> 3CO2(g) + 4H2O(l)}$ |
| **Neutralisation (Acid–Base)** | $\\text{Acid} + \\text{Base} \\to \\text{Salt} + \\ce{H2O}$ | $\\ce{HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)}$ |
| **Disproportionation (Redox)** | Same element oxidised & reduced | $\\ce{Cl2 + 2OH^- -> Cl^- + OCl^- + H2O}$ |

## 2. Solubility Rules in Aqueous Solution ($25\\,^\\circ\\text{C}$)
| Usually **Soluble** | Key **Exceptions** (Insoluble / Sparingly Soluble) |
| :--- | :--- |
| Group 1 ($\\ce{Li^+, Na^+, K^+}$) & $\\ce{NH4^+}$ | None |
| Nitrates ($\\ce{NO3^-}$), Acetates ($\\ce{CH3COO^-}$), Perchlorates ($\\ce{ClO4^-}$) | None |
| Chlorides ($\\ce{Cl^-}$), Bromides ($\\ce{Br^-}$), Iodides ($\\ce{I^-}$) | $\\ce{Ag^+, Pb^{2+}, Hg2^{2+}}$ (e.g., $\\ce{AgCl, PbI2}$) |
| Sulfates ($\\ce{SO4^{2-}}$) | $\\ce{Ba^{2+}, Sr^{2+}, Pb^{2+}}$ (and sparingly $\\ce{Ca^{2+}, Ag^+}$) |
| **Usually Insoluble:** $\\ce{CO3^{2-}, PO4^{3-}, S^{2-}, OH^-}$ | Group 1 & $\\ce{NH4^+}$; also $\\ce{Ba(OH)2, Sr(OH)2, Ca(OH)2}$ (slightly) for $\\ce{OH^-}$ |

## 3. Molecular, Complete Ionic & Net Ionic Equations
1. Write the **balanced molecular equation** with physical state symbols $(s), (l), (g), (aq)$.
2. Dissociate **only strong electrolytes** (soluble ionic salts, strong acids: $\\ce{HCl, HBr, HI, HNO3, H2SO4}$ [1st proton], $\\ce{HClO4}$, and strong bases: Group 1 hydroxides & $\\ce{Ba(OH)2}$). Keep **solids, liquids, gases, and weak electrolytes** (e.g., $\\ce{CH3COOH, NH3, H2O}$) intact!
3. Cancel identical **spectator ions** on both sides to yield the **net ionic equation**.

## 4. Worked Examples

### Worked Example 1 — Algebraic Balancing of a Complex Equation
**Problem:** Balance $\\ce{FeS2 + O2 -> Fe2O3 + SO2}$ using the algebraic coefficient method.

**Solution:**
Assign variables: $a\\,\\ce{FeS2} + b\\,\\ce{O2} \\to c\\,\\ce{Fe2O3} + d\\,\\ce{SO2}$.
- Fe: $a = 2c$
- S: $2a = d$
- O: $2b = 3c + 2d$
Set $c = 2$ (chosen to clear fractions):
- $a = 2(2) = 4$
- $d = 2(4) = 8$
- $2b = 3(2) + 2(8) = 6 + 16 = 22 \\implies b = 11$.
Balanced equation:
$$\\mathbf{\\ce{4FeS2(s) + 11O2(g) -> 2Fe2O3(s) + 8SO2(g)}}$$
Atom check: Fe $=4/4$, S $=8/8$, O $=22/22$. $\\checkmark$

### Worked Example 2 — Complete & Net Ionic Equations (Weak Acid & Gas Evolution)
**Problem:** Write balanced molecular, complete ionic, and net ionic equations for:
(a) aqueous lead(II) nitrate + aqueous potassium iodide;
(b) solid calcium carbonate + aqueous acetic acid ($\\ce{CH3COOH}$).

**Solution:**
- **(a) Molecular:** $\\ce{Pb(NO3)2(aq) + 2KI(aq) -> PbI2(s) + 2KNO3(aq)}$ (bright yellow precipitate).
  - **Complete ionic:** $\\ce{Pb^{2+}(aq) + 2NO3^-(aq) + 2K^+(aq) + 2I^-(aq) -> PbI2(s) + 2K^+(aq) + 2NO3^-(aq)}$
  - **Net ionic:** $\\mathbf{\\ce{Pb^{2+}(aq) + 2I^-(aq) -> PbI2(s)}}$ (spectators: $\\ce{K^+, NO3^-}$).
- **(b) Molecular:** $\\ce{CaCO3(s) + 2CH3COOH(aq) -> Ca(CH3COO)2(aq) + H2O(l) + CO2(g)}$
  - **Complete & Net ionic** (both $\\ce{CaCO3}$ solid and weak acid $\\ce{CH3COOH}$ remain undissociated; zero spectators!):
  $$\\mathbf{\\ce{CaCO3(s) + 2CH3COOH(aq) -> Ca^{2+}(aq) + 2CH3COO^-(aq) + H2O(l) + CO2(g)}}$$

### Worked Example 3 — Activity Series & Predicting Single Displacement
**Problem:** Predict whether each reaction proceeds spontaneously as written (reactivity order: $\\text{Mg} > \\text{Zn} > \\text{Fe} > \\text{Pb} > \\text{H} > \\text{Cu} > \\text{Ag}$):
(a) $\\ce{Zn(s) + AgNO3(aq)}$ &emsp; (b) $\\ce{Cu(s) + HCl(aq)}$ &emsp; (c) $\\ce{Fe(s) + Pb(NO3)2(aq)}$

**Solution:**
- **(a) YES** (Zn > Ag): $\\ce{Zn(s) + 2Ag^+(aq) -> Zn^{2+}(aq) + 2Ag(s)}$.
- **(b) NO** (Cu lies below H in the activity series — cannot displace $\\ce{H2}$ from non-oxidising $\\ce{HCl}$).
- **(c) YES** (Fe > Pb): $\\ce{Fe(s) + Pb^{2+}(aq) -> Fe^{2+}(aq) + Pb(s)}$.

## 5. Common Mistakes & Exam Traps
1. **Changing subscripts to balance:** $\\ce{H2O -> H2O2}$ turns water into hydrogen peroxide! Change **coefficients only**.
2. **Dissociating weak acids or insoluble solids:** Never write $\\ce{CH3COOH}$ as $\\ce{H^+ + CH3COO^-}$ or $\\ce{AgCl(s)}$ as $\\ce{Ag^+ + Cl^-}$ in net ionic equations.
3. **Forgetting net charge balance:** A net ionic equation must balance both atoms **and** total ionic charge on each side.

## 6. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Balance $\\ce{KMnO4 + HCl -> KCl + MnCl2 + H2O + Cl2}$.
   - *Solution:* $\\ce{2KMnO4 + 16HCl -> 2KCl + 2MnCl2 + 8H2O + 5Cl2}$.
2. **Exercise 2:** Write the net ionic equation for mixing $\\ce{NaOH(aq)}$ and $\\ce{CH3COOH(aq)}$.
   - *Solution:* $\\ce{CH3COOH(aq) + OH^-(aq) -> CH3COO^-(aq) + H2O(l)}$ (not just $\\ce{H^+ + OH^-}$ because acetic acid is weak!).`,
    keyEquations: [
      { label: 'Conservation Laws', expression: '\\sum \\text{atoms}_L = \\sum \\text{atoms}_R, \\quad \\sum q_L = \\sum q_R' },
      { label: 'Strong Acid Neutralisation', expression: '\\ce{H^+(aq) + OH^-(aq) -> H2O(l)}' },
      { label: 'Weak Acid Neutralisation', expression: '\\ce{HA(aq) + OH^-(aq) -> A^-(aq) + H2O(l)}' },
      { label: 'Carbonate + Acid', expression: '\\ce{CO3^{2-}(aq) + 2H^+(aq) -> H2O(l) + CO2(g)}' },
    ],
    examTips: [
      'Use the algebraic method whenever balancing by inspection takes longer than 30 seconds.',
      'Check if a strong acid is paired with a weak base or vice versa before writing $\\ce{H^+ + OH^- -> H2O}$.',
      'Always include state symbols $(s), (l), (g), (aq)$—missing them routinely costs 1 mark per equation.',
    ],
  },
};
