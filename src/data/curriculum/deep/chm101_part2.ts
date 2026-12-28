import type { DeepTopicNote } from './mth101_part1';

export const CHM101_DEEP_PART2: Record<string, DeepTopicNote> = {
  'chm101-t08': {
    estimatedMinutes: 45,
    objectives: [
      'Compare solids, liquids, and gases microscopically (kinetic energy vs. intermolecular forces) and macroscopically.',
      'Rank intermolecular forces (ion–dipole, hydrogen bonding, dipole–dipole, London dispersion) and predict boiling point and solubility trends.',
      'Interpret single-component phase diagrams ($\\ce{H2O}$ vs. $\\ce{CO2}$), triple points, critical points, and anomalous ice slope.',
      'Classify crystalline solids (ionic, molecular, covalent network, metallic) and solve unit-cell packing/density problems.',
    ],
    fullNoteMarkdown: `## 1. Microscopic Comparison & Intermolecular Forces (IMFs)
The state of a substance at a given $(T, P)$ results from competition between **thermal kinetic energy** (pushing particles apart) and **intermolecular forces** (pulling them together).

| IMF Type | Typical Energy ($\\text{kJ mol}^{-1}$) | Requirement | Classic Example |
| :--- | :---: | :--- | :--- |
| **Ion–Dipole** | $40 - 600$ | Ion + polar molecule | $\\ce{Na^+}$ hydrated by $\\ce{H2O}$ |
| **Hydrogen Bonding** | $10 - 40$ | H covalently bonded to **N, O, or F** + lone pair on N, O, F | $\\ce{H2O, HF, NH3}$, DNA base pairs |
| **Dipole–Dipole** | $5 - 25$ | Polar molecules ($\\mu \\ne 0$) | $\\ce{HCl, CH3COCH3, SO2}$ |
| **London Dispersion (LDF)** | $0.5 - 40$ | Present in **ALL** species (increases with $M$, surface area, polarisability) | $\\ce{I2, C8H18, Ar}$ |

*Key insight:* Hydrogen bonding explains why $\\ce{H2O}$ ($M=18$) boils at $+100\\,^\\circ\\text{C}$ while heavier $\\ce{H2S}$ ($M=34$) boils at $-60\\,^\\circ\\text{C}$! Each $\\ce{H2O}$ molecule forms an average of **up to 4 H-bonds** in hexagonal ice, creating open channels that make ice **less dense** than liquid water ($0.917$ vs. $1.000\\,\\text{g cm}^{-3}$).

## 2. Phase Diagrams & Supercritical Fluids
- **Triple Point:** unique $(T, P)$ where solid, liquid, and gas coexist in dynamic equilibrium ($\\ce{H2O}$: $0.01\\,^\\circ\\text{C}, 0.006\\,\\text{atm}$; $\\ce{CO2}$: $-56.6\\,^\\circ\\text{C}, 5.11\\,\\text{atm}$).
- **Critical Point ($T_c, P_c$):** above $T_c$, a gas **cannot be liquefied by pressure alone**; it forms a **supercritical fluid** with gas-like viscosity and liquid-like dissolving power.
- **Solid–Liquid Line Slope:**
  - *Most substances (e.g., $\\ce{CO2}$):* **positive** slope (solid is denser than liquid; high $P$ favours solid).
  - *Water ($\\ce{H2O}$):* **negative** slope (liquid is denser than ice; raising $P$ melts ice!).

## 3. Types of Crystalline Solids & Cubic Unit Cells
| Solid Type | Lattice Units | Forces | Properties | Examples |
| :--- | :--- | :--- | :--- | :--- |
| **Ionic** | Cations & anions | Electrostatic | High $T_m$, brittle, conducts only when molten/aq | $\\ce{NaCl, MgO}$ |
| **Covalent Network** | Atoms | Covalent bonds | Extremely hard, very high $T_m$, insulator (except graphite) | Diamond, $\\ce{SiO2}$, SiC |
| **Metallic** | Metal cores + $e^-$ sea | Metallic | Malleable, ductile, conducts solid & liquid | $\\ce{Cu, Fe, Al}$ |
| **Molecular** | Neutral molecules | LDF / dipole / H-bond | Low $T_m$, soft, electrical insulator | $\\ce{I2}$, ice, sucrose |

### Cubic Unit Cell Packing Summary
| Lattice | Atoms/Cell ($Z$) | Edge–Radius Relation | Packing Efficiency | Coordination No. |
| :--- | :---: | :---: | :---: | :---: |
| **Simple Cubic (SC)** | $1$ | $a = 2r$ | $52.4\\%$ | $6$ |
| **Body-Centred Cubic (BCC)** | $2$ | $a = \\dfrac{4r}{\\sqrt{3}}$ | $68.0\\%$ | $8$ |
| **Face-Centred Cubic (FCC)** | $4$ | $a = 2\\sqrt{2}\\,r$ | $74.0\\%$ | $12$ |

Unit cell density:
$$\\rho = \\frac{Z \\cdot M}{N_A \\cdot a^3}$$

## 4. Worked Examples

### Worked Example 1 — Crystal Density & Atomic Radius (FCC Copper)
**Problem:** Copper ($M = 63.546\\,\\text{g mol}^{-1}$) crystallises in an FCC lattice with edge length $a = 361.5\\,\\text{pm}$. Calculate (a) the atomic radius of Cu in pm, (b) the theoretical density in $\\text{g cm}^{-3}$, and (c) the percentage empty space in the crystal.

**Solution:**
- **(a)** For FCC, $a = 2\\sqrt{2}\\,r \\implies r = \\dfrac{a}{2\\sqrt{2}} = \\dfrac{361.5}{2.8284} = \\mathbf{127.8\\,\\text{pm}}$.
- **(b)** Convert $a$ to cm: $a = 361.5 \\times 10^{-10}\\,\\text{cm} = 3.615 \\times 10^{-8}\\,\\text{cm}$.
  $$a^3 = (3.615 \\times 10^{-8})^3 = 4.724 \\times 10^{-23}\\,\\text{cm}^3$$
  Since FCC has $Z = 4$:
  $$\\rho = \\frac{4 \\times 63.546}{(6.022 \\times 10^{23})(4.724 \\times 10^{-23})} = \\frac{254.18}{28.448} = \\mathbf{8.935\\,\\text{g cm}^{-3}}$$
  *(Matches measured density of pure Cu, $8.96\\,\\text{g cm}^{-3}$, to within $0.3\\%$!)*
- **(c)** Empty space $= 100\\% - 74.0\\% = \\mathbf{26.0\\%}$.

### Worked Example 2 — Predicting Boiling Point & IMF Ranking
**Problem:** Arrange $\\ce{CH3CH2CH2OH}$ (1-propanol, $M=60$), $\\ce{CH3CH2OCH3}$ (ethyl methyl ether, $M=60$), $\\ce{CH3CH2CH2CH3}$ (butane, $M=58$), and $\\ce{HOCH2CH2OH}$ (ethane-1,2-diol, $M=62$) in order of **increasing boiling point**, identifying all IMFs.

**Solution:**
All four have nearly identical molar mass ($58 - 62\\,\\text{g mol}^{-1}$), so LDFs are comparable; differences come from dipole–dipole and H-bonding:
1. **Butane** ($\\approx 0\\,^\\circ\\text{C}$): non-polar, **LDF only**.
2. **Ethyl methyl ether** ($\\approx 7\\,^\\circ\\text{C}$): polar C–O–C, **LDF + dipole–dipole** (no O–H bond!).
3. **1-Propanol** ($\\approx 97\\,^\\circ\\text{C}$): **LDF + dipole + 1 H-bond donor group**.
4. **Ethane-1,2-diol** ($\\approx 197\\,^\\circ\\text{C}$): **LDF + dipole + 2 H-bond donor groups** (extensive network).

Order: **$\\text{butane} < \\text{ethyl methyl ether} < \\text{1-propanol} < \\text{ethane-1,2-diol}$**.

### Worked Example 3 — Phase Behaviour of $\\ce{CO2}$ at $1\\,\\text{atm}$
**Problem:** Using the triple point of $\\ce{CO2}$ ($-56.6\\,^\\circ\\text{C}, 5.11\\,\\text{atm}$) and critical point ($31.1\\,^\\circ\\text{C}, 73.0\\,\\text{atm}$), explain: (a) why solid $\\ce{CO2}$ ("dry ice") sublimes at $1\\,\\text{atm}$; (b) what minimum pressure allows liquid $\\ce{CO2}$; (c) what happens if gaseous $\\ce{CO2}$ at $40\\,^\\circ\\text{C}$ is compressed to $100\\,\\text{atm}$.

**Solution:**
- **(a)** $1\\,\\text{atm} < 5.11\\,\\text{atm}$ (below the triple-point pressure), so warming at $1\\,\\text{atm}$ crosses directly from the solid region into the gas region — no liquid phase exists at $1\\,\\text{atm}$.
- **(b)** Liquid $\\ce{CO2}$ requires $P > 5.11\\,\\text{atm}$ (and $T$ between $-56.6\\,^\\circ\\text{C}$ and $31.1\\,^\\circ\\text{C}$).
- **(c)** Since $40\\,^\\circ\\text{C} > T_c = 31.1\\,^\\circ\\text{C}$, compressing to $100\\,\\text{atm}$ ($> P_c$) yields a **supercritical fluid** — no meniscus or liquid phase condensation occurs!

## 5. Common Mistakes & Exam Traps
1. **Confusing "H bonded to O" with "molecule contains O":** Dimethyl ether ($\\ce{CH3OCH3}$) has O, but NO O–H bond, so it **cannot** hydrogen-bond with itself!
2. **Unit mismatch in crystal density:** $1\\,\\text{pm} = 10^{-10}\\,\\text{cm}$ (NOT $10^{-12}\\,\\text{cm}$ — that is metres!).
3. **Saying LDF is always weaker than dipole–dipole:** Large non-polar molecules like $\\ce{I2}$ (solid) or $\\ce{C20H42}$ (wax) have far stronger total LDFs than small polar $\\ce{HCl}$ (gas)!

## 6. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Iron (BCC, $M=55.845$) has $a = 286.6\\,\\text{pm}$. Find $\\rho$ and $r$.
   - *Solution:* $Z=2$; $r = \\sqrt{3}\\,a/4 = 124.1\\,\\text{pm}$; $a^3 = 2.354\\times 10^{-23}\\,\\text{cm}^3$; $\\rho = (2\\times 55.845)/(6.022\\times 10^{23}\\times 2.354\\times 10^{-23}) = \\mathbf{7.88\\,\\text{g cm}^{-3}}$.
2. **Exercise 2:** Explain why branching lowers the boiling point of alkane isomers ($n$-pentane $36\\,^\\circ\\text{C}$ vs. neopentane $9.5\\,^\\circ\\text{C}$).
   - *Solution:* Branching makes the molecule more spherical, reducing surface contact area and polarisability, thereby weakening London dispersion forces.`,
    keyEquations: [
      { label: 'Unit Cell Density', expression: '\\rho = \\frac{Z \\cdot M}{N_A \\cdot a^3}' },
      { label: 'BCC Edge–Radius', expression: 'a = \\frac{4r}{\\sqrt{3}}' },
      { label: 'FCC Edge–Radius', expression: 'a = 2\\sqrt{2}\\,r' },
      { label: 'Clausius–Clapeyron', expression: '\\ln\\!\\left(\\frac{P_2}{P_1}\\right) = -\\frac{\\Delta H_{\\text{vap}}}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)' },
    ],
    examTips: [
      'Always convert pm to cm ($\\times 10^{-10}$) when calculating density in $\\text{g cm}^{-3}$.',
      'Hydrogen bonding requires H directly covalently bonded to F, O, or N—merely having F, O, or N in the formula is insufficient for self-H-bonding.',
      'Water’s negative solid–liquid slope on its phase diagram is directly tied to ice floating on liquid water.',
    ],
  },

  'chm101-t09': {
    estimatedMinutes: 60,
    objectives: [
      'Apply Boyle’s, Charles’s, Gay-Lussac’s, Avogadro’s, Combined, and Ideal Gas laws with Kelvin temperature and consistent pressure/volume units.',
      'Solve Dalton’s Law of Partial Pressures problems including gas collection over water.',
      'Apply Graham’s Law of Effusion/Diffusion and Kinetic Molecular Theory ($u_{\\text{rms}}$) calculations.',
      'Correct ideal gas deviations using the van der Waals equation and explain parameters $a$ and $b$ physically.',
    ],
    fullNoteMarkdown: `## 1. Empirical Gas Laws & Ideal Gas Equation
Always use **absolute temperature $T$ in Kelvin** ($T = t(^\\circ\\text{C}) + 273.15$)!
- **Boyle’s Law** ($n, T$ const): $P_1 V_1 = P_2 V_2$
- **Charles’s Law** ($n, P$ const): $\\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2}$
- **Gay-Lussac’s Law** ($n, V$ const): $\\dfrac{P_1}{T_1} = \\dfrac{P_2}{T_2}$
- **Combined Gas Law** ($n$ const): $\\dfrac{P_1 V_1}{T_1} = \\dfrac{P_2 V_2}{T_2}$
- **Ideal Gas Equation:**
$$PV = nRT = \\frac{m}{M}RT \\implies \\rho = \\frac{PM}{RT}, \\quad M = \\frac{\\rho RT}{P}$$
Useful values of $R$: $0.08206\\,\\text{L atm mol}^{-1}\\text{K}^{-1}$ or $8.314\\,\\text{J mol}^{-1}\\text{K}^{-1}$ ($= \\text{kPa L mol}^{-1}\\text{K}^{-1}$).
Pressure conversions: $1\\,\\text{atm} = 760\\,\\text{mmHg (torr)} = 101.325\\,\\text{kPa} = 1.01325\\,\\text{bar}$.

## 2. Dalton’s Law & Graham’s Law
- **Dalton’s Law of Partial Pressures:** $P_{\\text{total}} = \\sum_i P_i$ and $P_i = x_i P_{\\text{total}}$ (where mole fraction $x_i = n_i/n_{\\text{total}}$).
- **Gas collected over water:** $P_{\\text{dry gas}} = P_{\\text{atm}} - P_{\\text{H}_2\\text{O}}(T)$.
- **Kinetic Molecular Theory:** Average translational kinetic energy $\\bar{E}_k = \\dfrac{3}{2}RT$ (depends **only on $T$**!). Root-mean-square speed:
$$u_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}} \\quad (M \\text{ in } \\mathbf{\\text{kg mol}^{-1}}!)$$
- **Graham’s Law of Effusion/Diffusion:**
$$\\frac{r_1}{r_2} = \\frac{t_2}{t_1} = \\sqrt{\\frac{M_2}{M_1}} = \\sqrt{\\frac{\\rho_2}{\\rho_1}}$$

## 3. Real Gases & van der Waals Equation
Real gases deviate from ideality at **high pressure** (molecular volume $b$ non-negligible) and **low temperature** (intermolecular attractions $a$ pull molecules away from container walls, lowering observed pressure).
$$\\left(P + \\frac{an^2}{V^2}\\right)(V - nb) = nRT$$
- Larger **$a$** $\\implies$ stronger intermolecular attractions (e.g., $\\ce{NH3, H2O} \\gg \\ce{He}$).
- Larger **$b$** $\\implies$ larger intrinsic molecular volume (e.g., $\\ce{CCl4} > \\ce{CH4} > \\ce{He}$).

## 4. Worked Examples

### Worked Example 1 — Two-Bulb Gas Mixing & Partial Pressures
**Problem:** A $3.00\\,\\text{L}$ flask holds $\\ce{N2}$ at $2.40\\,\\text{atm}$ and a $2.00\\,\\text{L}$ flask holds $\\ce{O2}$ at $4.50\\,\\text{atm}$ at constant temperature ($25\\,^\\circ\\text{C}$). The stopcock connecting them is opened. Calculate the partial pressure of each gas, the total pressure, and the mole fraction of $\\ce{O2}$.

**Solution:**
Total final volume $V_f = 3.00 + 2.00 = 5.00\\,\\text{L}$. Apply Boyle’s law independently to each gas:
$$P(\\ce{N2}) = \\frac{2.40 \\times 3.00}{5.00} = \\mathbf{1.44\\,\\text{atm}}, \\qquad P(\\ce{O2}) = \\frac{4.50 \\times 2.00}{5.00} = \\mathbf{1.80\\,\\text{atm}}$$
$$P_{\\text{total}} = 1.44 + 1.80 = \\mathbf{3.24\\,\\text{atm}}$$
$$x(\\ce{O2}) = \\frac{P(\\ce{O2})}{P_{\\text{total}}} = \\frac{1.80}{3.24} = \\mathbf{0.556}$$

### Worked Example 2 — Graham’s Law Diffusion Ring Location
**Problem:** Cotton plugs soaked in concentrated $\\ce{NH3}$ ($M=17.03$) and concentrated $\\ce{HCl}$ ($M=36.46$) are inserted simultaneously at opposite ends of a $120.0\\,\\text{cm}$ glass tube. At what distance from the **$\\ce{NH3}$ end** does the white ring of $\\ce{NH4Cl(s)}$ first form?

**Solution:**
Let $x$ be the distance travelled by $\\ce{NH3}$; then $\\ce{HCl}$ travels $(120.0 - x)$ in the same time $t$:
$$\\frac{x}{120.0 - x} = \\frac{r_{\\text{NH}_3}}{r_{\\text{HCl}}} = \\sqrt{\\frac{M_{\\text{HCl}}}{M_{\\text{NH}_3}}} = \\sqrt{\\frac{36.46}{17.03}} = \\sqrt{2.141} = 1.463$$
$$x = 1.463(120.0 - x) = 175.6 - 1.463x \\implies 2.463x = 175.6 \\implies x = \\mathbf{71.3\\,\\text{cm}}$$
*(Closer to the heavier $\\ce{HCl}$ end — $48.7\\,\\text{cm}$ from $\\ce{HCl}$!)*

### Worked Example 3 — Real vs. Ideal Gas Pressure (van der Waals)
**Problem:** Calculate the pressure exerted by $2.00\\,\\text{mol}$ of $\\ce{CO2}$ in a $1.00\\,\\text{L}$ vessel at $300\\,\\text{K}$ using (a) the ideal gas law and (b) the van der Waals equation ($a = 3.592\\,\\text{L}^2\\,\\text{atm mol}^{-2}$, $b = 0.04267\\,\\text{L mol}^{-1}$). Explain the sign of the difference.

**Solution:**
- **(a) Ideal:** $P_{\\text{ideal}} = \\dfrac{nRT}{V} = \\dfrac{(2.00)(0.08206)(300)}{1.00} = \\mathbf{49.24\\,\\text{atm}}$.
- **(b) van der Waals:**
  $$P = \\frac{nRT}{V - nb} - \\frac{an^2}{V^2} = \\frac{49.236}{1.00 - 2(0.04267)} - \\frac{3.592(2.00)^2}{(1.00)^2}$$
  $$P = \\frac{49.236}{0.91466} - 14.368 = 53.830 - 14.368 = \\mathbf{39.46\\,\\text{atm}}$$
**Explanation:** The attractive term ($-14.37\\,\\text{atm}$) strongly outweighs the excluded-volume boost ($+4.59\\,\\text{atm}$), lowering the real pressure nearly **$20\\%$ below ideal**!

## 5. Common Mistakes & Exam Traps
1. **Using $^\\circ\\text{C}$ in gas laws:** $V_2 = V_1(50/25)$ is completely WRONG—always add $273.15$ to convert to Kelvin!
2. **Using $\\text{g mol}^{-1}$ in $u_{\\text{rms}}$:** Always convert molar mass $M$ to **$\\text{kg mol}^{-1}$** (e.g., $\\ce{O2} = 0.0320\\,\\text{kg mol}^{-1}$) when $R = 8.314\\,\\text{J mol}^{-1}\\text{K}^{-1}$.
3. **Forgetting to subtract water vapour pressure:** Wet gas pressure over water includes $P_{\\text{H}_2\\text{O}}(T)$.

## 6. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Compute $u_{\\text{rms}}$ of $\\ce{He}$ ($M = 4.003\\,\\text{g mol}^{-1}$) at $298\\,\\text{K}$.
   - *Solution:* $u_{\\text{rms}} = \\sqrt{3(8.314)(298)/0.004003} = \\sqrt{1.857\\times 10^6} = \\mathbf{1363\\,\\text{m s}^{-1}}$.
2. **Exercise 2:** An unknown gas takes $45.0\\,\\text{s}$ to effuse while $\\ce{N2}$ takes $22.5\\,\\text{s}$ under identical conditions. Find $M_{\\text{unknown}}$.
   - *Solution:* $t_u/t_{\\text{N}_2} = \\sqrt{M_u/28.014} \\implies (2)^2 = M_u/28.014 \\implies M_u = \\mathbf{112.1\\,\\text{g mol}^{-1}}$.`,
    keyEquations: [
      { label: 'Ideal Gas Law', expression: 'PV = nRT, \\quad \\rho = \\frac{PM}{RT}' },
      { label: 'Dalton’s Partial Pressure', expression: 'P_i = x_i P_{\\text{total}}' },
      { label: 'Graham’s Law & RMS Speed', expression: '\\frac{r_1}{r_2} = \\sqrt{\\frac{M_2}{M_1}}, \\quad u_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}' },
      { label: 'van der Waals Equation', expression: '\\left(P + \\frac{an^2}{V^2}\\right)(V - nb) = nRT' },
    ],
    examTips: [
      'Always check the units of $R$ match $P$ and $V$: $0.08206$ with L·atm, $8.314$ with J (or L·kPa).',
      'At the same temperature, ALL ideal gases have the exact same average kinetic energy $\\frac{3}{2}RT$ regardless of molar mass!',
      'In Graham’s law, the heavier gas moves SLOWER ($r \\propto 1/\\sqrt{M}$) and takes LONGER ($t \\propto \\sqrt{M}$).',
    ],
  },

  'chm101-t10': {
    estimatedMinutes: 65,
    objectives: [
      'Express reaction rates in terms of stoichiometric consumption/formation and apply collision theory and Arrhenius activation energy.',
      'Determine reaction orders, rate constants (with units), and rate laws using the method of initial rates.',
      'Use integrated rate laws and half-life equations for zero-, first-, and second-order reactions.',
      'Validate proposed multi-step mechanisms using the rate-determining step (RDS) and pre-equilibrium approximation.',
    ],
    fullNoteMarkdown: `## 1. Reaction Rates & Collision Theory
For $a\\text{A} + b\\text{B} \\to c\\text{C} + d\\text{D}$:
$$\\text{Rate} = -\\frac{1}{a}\\frac{\\Delta[\\text{A}]}{\\Delta t} = -\\frac{1}{b}\\frac{\\Delta[\\text{B}]}{\\Delta t} = +\\frac{1}{c}\\frac{\\Delta[\\text{C}]}{\\Delta t} = +\\frac{1}{d}\\frac{\\Delta[\\text{D}]}{\\Delta t}$$
Factors increasing rate: **concentration/pressure**, **temperature**, **surface area**, **catalyst** (provides an alternative pathway with lower activation energy $E_a$ without altering $\\Delta H$ or $K_{\\text{eq}}$).

## 2. Rate Laws, Integrated Equations & Half-Life Summary
For $\\text{Rate} = k[\\text{A}]^m[\\text{B}]^n$, overall order $= m + n$ (**determined experimentally**, NOT from stoichiometry!).

| Order | Rate Law | Integrated Form | Linear Plot | Half-Life $t_{1/2}$ | Units of $k$ |
| :---: | :--- | :--- | :---: | :---: | :---: |
| **0** | $k$ | $[A]_t = [A]_0 - kt$ | $[A]_t$ vs $t$ (slope $-k$) | $\\dfrac{[A]_0}{2k}$ | $\\text{M s}^{-1}$ |
| **1** | $k[A]$ | $\\ln[A]_t = \\ln[A]_0 - kt$ | $\\ln[A]_t$ vs $t$ (slope $-k$) | $\\dfrac{\\ln 2}{k} = \\dfrac{0.693}{k}$ | $\\text{s}^{-1}$ |
| **2** | $k[A]^2$ | $\\dfrac{1}{[A]_t} = \\dfrac{1}{[A]_0} + kt$ | $1/[A]_t$ vs $t$ (slope $+k$) | $\\dfrac{1}{k[A]_0}$ | $\\text{M}^{-1}\\text{s}^{-1}$ |

### Arrhenius Equation
$$k = A e^{-E_a/RT} \\implies \\ln\\!\\left(\\frac{k_2}{k_1}\\right) = -\\frac{E_a}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right) = \\frac{E_a}{R}\\left(\\frac{T_2 - T_1}{T_1 T_2}\\right)$$

## 3. Worked Examples

### Worked Example 1 — Method of Initial Rates
**Problem:** For $\\ce{2NO(g) + O2(g) -> 2NO2(g)}$, initial rate data at $25\\,^\\circ\\text{C}$ are:
- Run 1: $[\\ce{NO}] = 0.010\\,\\text{M}$, $[\\ce{O2}] = 0.010\\,\\text{M}$, Rate $= 7.0 \\times 10^{-4}\\,\\text{M s}^{-1}$
- Run 2: $[\\ce{NO}] = 0.020\\,\\text{M}$, $[\\ce{O2}] = 0.010\\,\\text{M}$, Rate $= 2.8 \\times 10^{-3}\\,\\text{M s}^{-1}$
- Run 3: $[\\ce{NO}] = 0.010\\,\\text{M}$, $[\\ce{O2}] = 0.030\\,\\text{M}$, Rate $= 2.1 \\times 10^{-3}\\,\\text{M s}^{-1}$
Find the rate law, overall order, rate constant $k$ (with units), and rate when $[\\ce{NO}]=0.030\\,\\text{M}, [\\ce{O2}]=0.020\\,\\text{M}$.

**Solution:**
1. Comparing Runs 2 & 1 ($[\\ce{O2}]$ constant): $\\dfrac{2.8\\times 10^{-3}}{7.0\\times 10^{-4}} = 4 = \\left(\\dfrac{0.020}{0.010}\\right)^m = 2^m \\implies \\mathbf{m = 2}$.
2. Comparing Runs 3 & 1 ($[\\ce{NO}]$ constant): $\\dfrac{2.1\\times 10^{-3}}{7.0\\times 10^{-4}} = 3 = \\left(\\dfrac{0.030}{0.010}\\right)^n = 3^n \\implies \\mathbf{n = 1}$.
3. **Rate law:** $\\mathbf{\\text{Rate} = k[\\ce{NO}]^2[\\ce{O2}]}$ (overall **3rd order**).
4. **Constant $k$** from Run 1:
   $$k = \\frac{7.0 \\times 10^{-4}\\,\\text{M s}^{-1}}{(0.010\\,\\text{M})^2(0.010\\,\\text{M})} = \\mathbf{7.0 \\times 10^2\\,\\text{M}^{-2}\\text{s}^{-1}}$$
5. New rate: $\\text{Rate} = (700)(0.030)^2(0.020) = \\mathbf{1.26 \\times 10^{-2}\\,\\text{M s}^{-1}}$.

### Worked Example 2 — First-Order Kinetics & Activation Energy
**Problem:** Thermal decomposition of $\\ce{N2O5}$ is first order with $k = 3.46 \\times 10^{-5}\\,\\text{s}^{-1}$ at $298\\,\\text{K}$ and $E_a = 103.3\\,\\text{kJ mol}^{-1}$. Calculate (a) $t_{1/2}$ at $298\\,\\text{K}$, (b) the time required for $85\\%$ decomposition, and (c) $k$ at $338\\,\\text{K}$.

**Solution:**
- **(a)** $t_{1/2} = \\dfrac{0.6931}{3.46 \\times 10^{-5}} = \\mathbf{2.00 \\times 10^4\\,\\text{s}}$ ($5.56\\,\\text{hr}$).
- **(b)** $85\\%$ decomposed $\\implies 15\\%$ remaining ($[A]_t/[A]_0 = 0.15$):
  $$t = \\frac{\\ln(1/0.15)}{3.46 \\times 10^{-5}} = \\frac{1.8971}{3.46 \\times 10^{-5}} = \\mathbf{5.48 \\times 10^4\\,\\text{s}}$$
- **(c)** Arrhenius (convert $E_a$ to $\\mathbf{103{,}300\\,\\text{J mol}^{-1}}$!):
  $$\\ln\\!\\left(\\frac{k_2}{3.46\\times 10^{-5}}\\right) = \\frac{103{,}300}{8.314}\\left(\\frac{1}{298} - \\frac{1}{338}\\right) = 12{,}425(3.972\\times 10^{-4}) = 4.935$$
  $$k_2 = 3.46\\times 10^{-5} \\times e^{4.935} = 3.46\\times 10^{-5} \\times 139.0 = \\mathbf{4.81 \\times 10^{-3}\\,\\text{s}^{-1}}$$

### Worked Example 3 — Reaction Mechanism with Fast Pre-Equilibrium
**Problem:** Derive the predicted rate law for:
- Step 1 (fast equilibrium): $\\ce{2NO <=> N2O2}$ ($k_1, k_{-1}$)
- Step 2 (slow, RDS): $\\ce{N2O2 + H2 -> N2O + H2O}$ ($k_2$)
- Step 3 (fast): $\\ce{N2O + H2 -> N2 + H2O}$ ($k_3$)

**Solution:**
1. Overall equation (cancel intermediates $\\ce{N2O2, N2O}$): $\\ce{2NO + 2H2 -> N2 + 2H2O}$.
2. Rate comes from the slow step: $\\text{Rate} = k_2[\\ce{N2O2}][\\ce{H2}]$.
3. Eliminate intermediate $\\ce{N2O2}$ using Step 1 equilibrium ($k_1[\\ce{NO}]^2 = k_{-1}[\\ce{N2O2}]$):
   $$[\\ce{N2O2}] = \\frac{k_1}{k_{-1}}[\\ce{NO}]^2$$
4. Substitute back: **$\\text{Rate} = \\dfrac{k_1 k_2}{k_{-1}}[\\ce{NO}]^2[\\ce{H2}] = k_{\\text{obs}}[\\ce{NO}]^2[\\ce{H2}]$**.

## 4. Common Mistakes & Exam Traps
1. **Reading orders from balanced coefficients:** Valid **only** for *elementary* steps, never for overall equations!
2. **Leaving $E_a$ in $\\text{kJ mol}^{-1}$** while $R = 8.314\\,\\text{J mol}^{-1}\\text{K}^{-1}$ — causes a catastrophic factor-of-1000 error in the exponent!
3. **Leaving intermediates in the final rate law:** Always substitute out intermediates using fast pre-equilibrium or steady-state relations.

## 5. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A second-order reaction has $k = 0.25\\,\\text{M}^{-1}\\text{s}^{-1}$ and $[A]_0 = 0.80\\,\\text{M}$. Find $t_{1/2}$ and $[A]$ at $t = 15\\,\\text{s}$.
   - *Solution:* $t_{1/2} = 1/(0.25 \\times 0.80) = \\mathbf{5.0\\,\\text{s}}$. At $t = 15\\,\\text{s}$: $1/[A] = 1/0.80 + 0.25(15) = 1.25 + 3.75 = 5.00 \\implies [A] = \\mathbf{0.20\\,\\text{M}}$.
2. **Exercise 2:** How much faster does a reaction proceed if a catalyst lowers $E_a$ by $15.0\\,\\text{kJ mol}^{-1}$ at $300\\,\\text{K}$ (same $A$)?
   - *Solution:* $k_{\\text{cat}}/k = e^{+\\Delta E_a/(RT)} = e^{15000/(8.314\\times 300)} = e^{6.014} = \\mathbf{409\\times\\text{ faster}}$.`,
    keyEquations: [
      { label: 'First-Order Integrated & Half-Life', expression: '\\ln\\frac{[A]_t}{[A]_0} = -kt, \\quad t_{1/2} = \\frac{\\ln 2}{k}' },
      { label: 'Second-Order Integrated', expression: '\\frac{1}{[A]_t} - \\frac{1}{[A]_0} = kt, \\quad t_{1/2} = \\frac{1}{k[A]_0}' },
      { label: 'Arrhenius Equation', expression: '\\ln\\frac{k_2}{k_1} = -\\frac{E_a}{R}\\left(\\frac{1}{T_2}-\\frac{1}{T_1}\\right)' },
      { label: 'General Rate Constant Units', expression: '\\text{M}^{1-n}\\,\\text{s}^{-1}' },
    ],
    examTips: [
      'Use the constant-half-life test as an instant diagnostic: constant $t_{1/2}$ = 1st order; doubling $t_{1/2}$ as $[A]$ halves = 2nd order.',
      'Always convert $E_a$ from kJ to J before plugging into Arrhenius with $R = 8.314\\,\\text{J mol}^{-1}\\text{K}^{-1}$.',
      'Remember a catalyst lowers BOTH forward and reverse activation energies equally, so $\\Delta H$ and $K_{\\text{eq}}$ stay unchanged.',
    ],
  },

  'chm101-t11': {
    estimatedMinutes: 65,
    objectives: [
      'Write equilibrium expressions ($K_c, K_p$) excluding pure solids and liquids, and convert via $K_p = K_c(RT)^{\\Delta n_g}$.',
      'Compare reaction quotient $Q$ against $K$ to predict the spontaneous direction of shift.',
      'Solve quantitative ICE-table equilibrium problems (including exact quadratics and the $5\\%$ approximation check).',
      'Apply Le Chatelier’s Principle rigorously to concentration, pressure/volume, inert gas, temperature, and catalyst perturbations.',
    ],
    fullNoteMarkdown: `## 1. Equilibrium Constants ($K_c, K_p$) & Reaction Quotient ($Q$)
For a reversible reaction $a\\text{A}(g) + b\\text{B}(g) \\rightleftharpoons c\\text{C}(g) + d\\text{D}(g)$:
$$K_c = \\frac{[\\text{C}]^c[\\text{D}]^d}{[\\text{A}]^a[\\text{B}]^b}, \\qquad K_p = \\frac{P_C^c P_D^d}{P_A^a P_B^b}, \\qquad K_p = K_c(RT)^{\\Delta n_g}$$
where $\\Delta n_g = (c + d) - (a + b)$ (moles of **gaseous** products minus **gaseous** reactants).
- **Pure solids $(s)$ and pure liquids $(l)$ are omitted** (constant activity $= 1$).
- **Manipulating $K$:** Reverse reaction $\\to 1/K$; multiply equation by $n \\to K^n$; add two equations $\\to K_1 \\cdot K_2$.
- **Direction test:**
  - $Q < K$: shifts **forward** ($\\to$ products).
  - $Q = K$: at dynamic equilibrium.
  - $Q > K$: shifts **reverse** ($\\to$ reactants).

## 2. Le Chatelier’s Principle Summary
| Disturbance | Direction of Shift | Effect on $K$ |
| :--- | :--- | :---: |
| Add reactant / Remove product | Forward ($\\to$) | Unchanged |
| Decrease $V$ (increase total $P$) | Toward **fewer moles of gas** | Unchanged |
| Add **inert gas** at **constant $V$** | **No shift** (partial pressures unchanged!) | Unchanged |
| Increase $T$ (endothermic, $\\Delta H > 0$) | Forward ($\\to$) | **Increases** |
| Increase $T$ (exothermic, $\\Delta H < 0$) | Reverse ($\\leftarrow$) | **Decreases** |
| Add catalyst | **No shift** (faster approach to equilibrium) | Unchanged |

*Remember:* **ONLY temperature** changes the numerical value of $K$!

## 3. Worked Examples

### Worked Example 1 — Converting $K_c$ and $K_p$ & Predicting Shift Direction
**Problem:** For $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$, $K_c = 0.500$ at $400\\,^\\circ\\text{C}$ ($673\\,\\text{K}$). (a) Calculate $K_p$. (b) In a $2.00\\,\\text{L}$ reactor containing $0.60\\,\\text{mol N2}$, $0.80\\,\\text{mol H2}$, and $0.40\\,\\text{mol NH3}$, predict the shift direction.

**Solution:**
- **(a)** $\\Delta n_g = 2 - (1 + 3) = -2$. Use $R = 0.08206\\,\\text{L atm mol}^{-1}\\text{K}^{-1}$:
  $$K_p = K_c(RT)^{-2} = \\frac{0.500}{[(0.08206)(673)]^2} = \\frac{0.500}{(55.23)^2} = \\mathbf{1.64 \\times 10^{-4}}$$
- **(b)** Initial molarities ($\\div 2.00\\,\\text{L}$): $[\\ce{N2}]=0.30, [\\ce{H2}]=0.40, [\\ce{NH3}]=0.20\\,\\text{M}$.
  $$Q_c = \\frac{(0.20)^2}{(0.30)(0.40)^3} = \\frac{0.040}{0.0192} = \\mathbf{2.08}$$
  Since $Q_c = 2.08 > K_c = 0.500$, the reaction shifts **in the reverse direction** (producing more $\\ce{N2}$ and $\\ce{H2}$).

### Worked Example 2 — Exact Quadratic ICE Table Problem
**Problem:** At $1000\\,\\text{K}$, $\\ce{H2(g) + I2(g) <=> 2HI(g)}$ has $K_c = 54.3$. If $[\\ce{H2}]_0 = 0.500\\,\\text{M}$, $[\\ce{I2}]_0 = 0.500\\,\\text{M}$, and $[\\ce{HI}]_0 = 0.200\\,\\text{M}$, find all equilibrium concentrations.

**Solution:**
Check $Q_c = (0.200)^2 / (0.500)^2 = 0.16 < 54.3 \\implies$ shifts **forward** ($-x, -x, +2x$):
- **I:** $[\\ce{H2}]=0.500, [\\ce{I2}]=0.500, [\\ce{HI}]=0.200$
- **C:** $-x, -x, +2x$
- **E:** $0.500-x, 0.500-x, 0.200+2x$
Substitute (notice perfect square on both sides!):
$$\\frac{(0.200 + 2x)^2}{(0.500 - x)^2} = 54.3 \\implies \\frac{0.200 + 2x}{0.500 - x} = \\sqrt{54.3} = 7.369$$
$$0.200 + 2x = 3.684 - 7.369x \\implies 9.369x = 3.484 \\implies x = 0.3719\\,\\text{M}$$
Equilibrium concentrations:
- $[\\ce{H2}] = [\\ce{I2}] = 0.500 - 0.372 = \\mathbf{0.128\\,\\text{M}}$
- $[\\ce{HI}] = 0.200 + 2(0.372) = \\mathbf{0.944\\,\\text{M}}$
Verification: $0.944^2 / 0.128^2 = 54.4 \\approx 54.3$. $\\checkmark$

### Worked Example 3 — van ’t Hoff Equation (Temperature Dependence of $K$)
**Problem:** For the Haber synthesis ($\\Delta H^\\circ = -92.2\\,\\text{kJ mol}^{-1}$), if $K_p = 6.0 \\times 10^5$ at $298\\,\\text{K}$, calculate $K_p$ at $700\\,\\text{K}$.

**Solution:**
$$\\ln\\!\\left(\\frac{K_2}{K_1}\\right) = -\\frac{\\Delta H^\\circ}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right) = -\\frac{-92{,}200}{8.314}\\left(\\frac{1}{700} - \\frac{1}{298}\\right)$$
$$\\ln\\!\\left(\\frac{K_2}{K_1}\\right) = +11{,}090(-1.927\\times 10^{-3}) = -21.37$$
$$K_2 = (6.0\\times 10^5) e^{-21.37} = (6.0\\times 10^5)(5.24\\times 10^{-10}) = \\mathbf{3.1 \\times 10^{-4}}$$
*(Explains why the industrial Haber process must compromise at $\\sim 450\\,^\\circ\\text{C}$ with high pressure ($200\\,\\text{atm}$) and an Fe catalyst!)*

## 4. Common Mistakes & Exam Traps
1. **Including pure solids/liquids in $K$:** In $\\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$, **$K_p = P_{\\text{CO}_2}$** only!
2. **Using $R = 8.314$ in $K_p = K_c(RT)^{\\Delta n_g}$:** Use **$R = 0.08206$** when $P$ is in atm and $c$ is in M ($\\text{mol L}^{-1}$).
3. **Saying an inert gas at constant volume shifts equilibrium:** Adding He at constant $V$ raises total pressure but leaves every partial pressure **identical** — zero shift!

## 5. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Given $K_1 = 4.0$ for $\\ce{A <=> B}$ and $K_2 = 0.25$ for $\\ce{2C <=> B}$, find $K$ for $\\ce{A <=> 2C}$.
   - *Solution:* Reverse eq 2 ($1/0.25 = 4.0$) and add to eq 1: $K = 4.0 \\times 4.0 = \\mathbf{16}$.
2. **Exercise 2:** A $1.00\\,\\text{L}$ flask contains $0.20\\,\\text{mol}\\,\\ce{PCl5}$ ($K_c = 0.042$ for $\\ce{PCl5 <=> PCl3 + Cl2}$). Find equilibrium $[\\ce{Cl2}]$.
   - *Solution:* $x^2/(0.20-x) = 0.042 \\implies x^2 + 0.042x - 0.0084 = 0 \\implies x = \\dfrac{-0.042 + \\sqrt{0.001764 + 0.0336}}{2} = \\mathbf{0.073\\,\\text{M}}$.`,
    keyEquations: [
      { label: 'Kp–Kc Relation', expression: 'K_p = K_c(RT)^{\\Delta n_g}' },
      { label: 'van ’t Hoff Equation', expression: '\\ln\\frac{K_2}{K_1} = -\\frac{\\Delta H^\\circ}{R}\\left(\\frac{1}{T_2}-\\frac{1}{T_1}\\right)' },
      { label: 'Gibbs–Equilibrium Link', expression: '\\Delta G^\\circ = -RT\\ln K' },
    ],
    examTips: [
      'When solving quadratic ICE tables, ALWAYS verify the $5\\%$ approximation rule ($x/[A]_0 < 0.05$); if it fails, solve the full quadratic formula!',
      'Adding a catalyst changes the time to reach equilibrium, NEVER the equilibrium concentrations or $K$.',
      'Sign check: in the Haber process, raising $T$ slashes $K_p$ by ~9 orders of magnitude between $298\\,\\text{K}$ and $700\\,\\text{K}$.',
    ],
  },

  'chm101-t12': {
    estimatedMinutes: 70,
    objectives: [
      'Compare Arrhenius, Brønsted–Lowry (conjugate acid–base pairs), and Lewis definitions of acids and bases.',
      'Calculate pH, pOH, $[\\ce{H3O^+}]$, $[\\ce{OH^-}]$, and $\\%$ ionisation for strong and weak acids/bases including $K_a K_b = K_w$.',
      'Design and calculate buffer pH using the Henderson–Hasselbalch equation and predict salt hydrolysis pH.',
      'Sketch and calculate pH across all four regions of strong–strong and weak–strong acid–base titration curves.',
    ],
    fullNoteMarkdown: `## 1. Acid–Base Theories & Conjugate Pairs
| Theory | Acid Definition | Base Definition | Scope |
| :--- | :--- | :--- | :--- |
| **Arrhenius** | Produces $\\ce{H^+}$ in water | Produces $\\ce{OH^-}$ in water | Aqueous only |
| **Brønsted–Lowry** | Proton ($\\ce{H^+}$) **donor** | Proton ($\\ce{H^+}$) **acceptor** | Aqueous & non-aqueous |
| **Lewis** | Electron-pair **acceptor** | Electron-pair **donor** | Broadest (includes $\\ce{BF3, AlCl3}$, metal ions) |

For any conjugate pair at $25\\,^\\circ\\text{C}$:
$$K_w = [\\ce{H3O^+}][\\ce{OH^-}] = 1.0 \\times 10^{-14}, \\quad \\text{pH} + \\text{pOH} = 14.00, \\quad K_a \\cdot K_b = K_w$$

## 2. Salt Hydrolysis Quick Guide
| Salt Parentage | Example | Aqueous pH ($25\\,^\\circ\\text{C}$) | Cause |
| :--- | :--- | :---: | :--- |
| Strong acid + Strong base | $\\ce{NaCl, KNO3}$ | **Neutral ($=7$)** | Neither ion hydrolyses |
| Strong acid + Weak base | $\\ce{NH4Cl}$ | **Acidic ($<7$)** | Cation donates $\\ce{H^+}$ |
| Weak acid + Strong base | $\\ce{CH3COONa}$ | **Basic ($>7$)** | Anion accepts $\\ce{H^+}$ |
| Weak acid + Weak base | $\\ce{CH3COONH4}$ | Compare $K_a$ vs $K_b$ | $K_a > K_b$ acidic; $K_b > K_a$ basic |

## 3. Buffers & Titration Curves
**Henderson–Hasselbalch Equation** (for a weak acid HA + its conjugate base $\\text{A}^-$):
$$\\text{pH} = \\text{p}K_a + \\log_{10}\\!\\left(\\frac{[\\text{A}^-]}{[\\text{HA}]}\\right)$$
- Optimal buffering range: **$\\text{p}K_a \\pm 1$**; maximum buffer capacity when $[\\text{A}^-] = [\\text{HA}]$ ($\\text{pH} = \\text{p}K_a$).
- **Titration half-equivalence point** (weak acid + strong base): exactly half of HA converted to $\\text{A}^-$, so **$\\text{pH} = \\text{p}K_a$**.
- **Equivalence point:** strong–strong has $\\text{pH} = 7.00$; weak acid + strong base has **$\\text{pH} > 7$** (only $\\text{A}^-$ present!); weak base + strong acid has **$\\text{pH} < 7$**.

## 4. Worked Examples

### Worked Example 1 — Weak Acid pH & Percentage Ionisation (Exact Quadratic Check)
**Problem:** Calculate the pH and percentage ionisation of $0.050\\,\\text{M HF}$ ($K_a = 6.8 \\times 10^{-4}$).

**Solution:**
$$\\ce{HF + H2O <=> H3O^+ + F^-}, \\qquad K_a = \\frac{x^2}{0.050 - x} = 6.8 \\times 10^{-4}$$
First try approximation: $x \\approx \\sqrt{(6.8\\times 10^{-4})(0.050)} = 5.83\\times 10^{-3}\\,\\text{M}$.
Check $5\\%$ rule: $5.83\\times 10^{-3} / 0.050 = \\mathbf{11.7\\% > 5\\%}$! **Approximation FAILS — solve quadratic:**
$$x^2 + (6.8\\times 10^{-4})x - 3.40\\times 10^{-5} = 0$$
$$x = \\frac{-6.8\\times 10^{-4} + \\sqrt{(6.8\\times 10^{-4})^2 + 4(3.40\\times 10^{-5})}}{2} = \\frac{-6.8\\times 10^{-4} + 1.168\\times 10^{-2}}{2} = \\mathbf{5.50 \\times 10^{-3}\\,\\text{M}}$$
$$\\text{pH} = -\\log_{10}(5.50\\times 10^{-3}) = \\mathbf{2.26}, \\qquad \\%\\,\\text{ionisation} = \\frac{5.50\\times 10^{-3}}{0.050} \\times 100\\% = \\mathbf{11.0\\%}$$

### Worked Example 2 — Buffer pH Before & After Strong Acid Addition
**Problem:** A $1.00\\,\\text{L}$ buffer contains $0.200\\,\\text{mol}\\,\\ce{CH3COOH}$ ($K_a = 1.8 \\times 10^{-5}$, $\\text{p}K_a = 4.74$) and $0.300\\,\\text{mol}\\,\\ce{CH3COONa}$. Calculate (a) the initial pH, (b) the pH after adding $0.050\\,\\text{mol HCl}$ (no volume change), and (c) contrast with adding $0.050\\,\\text{mol HCl}$ to pure water.

**Solution:**
- **(a) Initial buffer pH:**
  $$\\text{pH} = 4.74 + \\log\\!\\left(\\frac{0.300}{0.200}\\right) = 4.74 + 0.176 = \\mathbf{4.92}$$
- **(b) After adding $0.050\\,\\text{mol HCl}$:** $\\ce{H^+}$ reacts quantitatively with $\\ce{CH3COO^-}$:
  - New $n(\\ce{CH3COO^-}) = 0.300 - 0.050 = 0.250\\,\\text{mol}$
  - New $n(\\ce{CH3COOH}) = 0.200 + 0.050 = 0.250\\,\\text{mol}$
  $$\\text{pH} = 4.74 + \\log\\!\\left(\\frac{0.250}{0.250}\\right) = \\mathbf{4.74} \\quad (\\Delta\\text{pH} = -0.18!)$$
- **(c) Pure water:** $[\\ce{H^+}] = 0.050\\,\\text{M} \\implies \\text{pH} = \\mathbf{1.30}$ ($\\Delta\\text{pH} = -5.70$!).

### Worked Example 3 — Weak Acid–Strong Base Equivalence-Point pH
**Problem:** $25.00\\,\\text{mL}$ of $0.100\\,\\text{M}\\,\\ce{CH3COOH}$ ($K_a = 1.8 \\times 10^{-5}$) is titrated with $0.100\\,\\text{M NaOH}$. Find the pH at (a) half-equivalence ($12.50\\,\\text{mL}$), and (b) equivalence ($25.00\\,\\text{mL}$).

**Solution:**
- **(a) Half-equivalence:** $\\text{pH} = \\text{p}K_a = -\\log(1.8\\times 10^{-5}) = \\mathbf{4.74}$.
- **(b) Equivalence:** Total volume $= 50.00\\,\\text{mL}$. Only $\\ce{CH3COO^-}$ remains:
  $$[\\ce{CH3COO^-}] = \\frac{0.02500 \\times 0.100}{0.05000} = 0.0500\\,\\text{M}$$
  $$K_b = \\frac{K_w}{K_a} = \\frac{1.0\\times 10^{-14}}{1.8\\times 10^{-5}} = 5.56 \\times 10^{-10}$$
  $$[\\ce{OH^-}] = \\sqrt{K_b \\cdot [\\ce{CH3COO^-}]} = \\sqrt{(5.56\\times 10^{-10})(0.0500)} = 5.27 \\times 10^{-6}\\,\\text{M}$$
  $$\\text{pOH} = 5.28 \\implies \\mathbf{\\text{pH} = 14.00 - 5.28 = 8.72}$$ *(Use phenolphthalein, NOT methyl orange!)*

## 5. Common Mistakes & Exam Traps
1. **Forgetting dilution at the equivalence point:** $[\\text{A}^-] = n / (V_{\\text{acid}} + V_{\\text{base}})$, **NOT** initial acid molarity!
2. **Ultra-dilute strong acid pH:** $1.0 \\times 10^{-8}\\,\\text{M HCl}$ does NOT have $\\text{pH} = 8$! Adding water's autoionisation ($1.0\\times 10^{-7}$) gives $\\mathbf{\\text{pH} \\approx 6.98}$.
3. **Blindly ignoring $x$ in weak acid ICE tables:** Always verify $x/c_0 \\le 5\\%$ (fails here for HF!).

## 6. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Find the pH of $0.20\\,\\text{M}\\,\\ce{NH4Cl}$ ($K_b(\\ce{NH3}) = 1.8 \\times 10^{-5}$).
   - *Solution:* $K_a(\\ce{NH4^+}) = 5.56\\times 10^{-10}$; $[\\ce{H^+}] = \\sqrt{(5.56\\times 10^{-10})(0.20)} = 1.05\\times 10^{-5}\\,\\text{M} \\implies \\mathbf{\\text{pH} = 4.98}$.
2. **Exercise 2:** A $K_a$ indicator changes colour around $\\text{pH} = \\text{p}K_{\\text{In}} \\pm 1$. Choose the best indicator for titrating $\\ce{NH3}$ with $\\ce{HCl}$: methyl red ($\\text{p}K_{\\text{In}}=5.1$) or phenolphthalein ($\\text{p}K_{\\text{In}}=9.3$).
   - *Solution:* Equivalence point is acidic ($\\text{pH} < 7$), so **methyl red**.`,
    keyEquations: [
      { label: 'pH & Conjugate Relation', expression: '\\text{pH} = -\\log[\\ce{H3O^+}], \\quad K_a K_b = K_w = 1.0\\times 10^{-14}' },
      { label: 'Henderson–Hasselbalch', expression: '\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{A}^-]}{[\\text{HA}]}' },
      { label: 'Weak Acid Approximation', expression: '[\\ce{H3O^+}] \\approx \\sqrt{K_a C_0} \\; (\\text{if } x/C_0 < 5\\%)' },
    ],
    examTips: [
      'Always convert the Henderson–Hasselbalch step into a stoichiometry step first when strong acid or base is added to a buffer!',
      'At half-equivalence of any weak acid titration, read $\\text{p}K_a$ directly off the vertical axis as $\\text{pH}$.',
      'Double-check your equivalence point pH makes physical sense: weak acid + strong base must ALWAYS be $> 7$.',
    ],
  },

  'chm101-t13': {
    estimatedMinutes: 55,
    objectives: [
      'Assign oxidation numbers accurately including peroxides, superoxides, hydrides, and coordination compounds.',
      'Identify oxidising agents, reducing agents, and disproportionation reactions.',
      'Balance complex redox equations in both acidic and basic media using the half-reaction (ion-electron) method.',
      'Solve multi-step redox titration problems involving $\\ce{KMnO4}$, $\\ce{K2Cr2O7}$, and iodometry.',
    ],
    fullNoteMarkdown: `## 1. Oxidation Numbers & Definitions
- **Oxidation:** loss of electrons / **increase** in oxidation state (**OIL**). The species oxidised is the **reducing agent**.
- **Reduction:** gain of electrons / **decrease** in oxidation state (**RIG**). The species reduced is the **oxidising agent**.
- **Disproportionation:** a single element in an intermediate oxidation state is simultaneously oxidised and reduced (e.g., $\\ce{2H2O2 -> 2H2O + O2}$, where O goes from $-1$ to $-2$ and $0$).

### Key Oxidation-State Rules (Priority Order)
1. Free elements $= 0$. Monoatomic ions $=$ ion charge.
2. Group 1 $= +1$; Group 2 $= +2$; $\\ce{F} = -1$ **always**.
3. $\\ce{H} = +1$ (except metal hydrides like $\\ce{NaH, CaH2}$ where $\\ce{H} = -1$).
4. $\\ce{O} = -2$ (except peroxides $\\ce{H2O2, Na2O2}$: $-1$; superoxides $\\ce{KO2}$: $-\\tfrac{1}{2}$; $\\ce{OF2}$: $+2$).
5. Sum of oxidation numbers equals overall charge on the neutral molecule or polyatomic ion.

## 2. Half-Reaction Method (Acidic & Basic Media)
1. Split into oxidation and reduction half-reactions.
2. Balance all atoms **except O and H**.
3. Balance **O** by adding $\\ce{H2O}$.
4. Balance **H** by adding $\\ce{H^+}$.
5. Balance **charge** by adding electrons ($e^-$).
6. Multiply half-reactions to equalize $e^-$ transferred and add. Cancel identical species.
7. **For basic medium ONLY:** add equal $\\ce{OH^-}$ to **both sides** to neutralize every $\\ce{H^+}$ into $\\ce{H2O}$, then cancel excess $\\ce{H2O}$!

## 3. Worked Examples

### Worked Example 1 — Balancing in Acidic Medium
**Problem:** Balance $\\ce{Cr2O7^{2-} + Fe^{2+} -> Cr^{3+} + Fe^{3+}}$ in acidic solution.

**Solution:**
- **Reduction:** $\\ce{Cr2O7^{2-} + 14H^+ + 6e^- -> 2Cr^{3+} + 7H2O}$ (Cr goes $+6 \\to +3$, 2 Cr atoms = $6e^-$)
- **Oxidation:** $\\ce{Fe^{2+} -> Fe^{3+} + e^-}$ (multiply by $6$: $\\ce{6Fe^{2+} -> 6Fe^{3+} + 6e^-}$)
- **Sum:**
$$\\mathbf{\\ce{Cr2O7^{2-}(aq) + 6Fe^{2+}(aq) + 14H^+(aq) -> 2Cr^{3+}(aq) + 6Fe^{3+}(aq) + 7H2O(l)}}$$
Check charge: LHS $= -2 + 12 + 14 = +24$; RHS $= +6 + 18 = +24$. $\\checkmark$

### Worked Example 2 — Balancing Disproportionation in Basic Medium
**Problem:** Balance $\\ce{MnO4^{2-} -> MnO4^- + MnO2}$ in basic aqueous solution.

**Solution:**
- **Oxidation** ($+6 \\to +7$): $\\ce{MnO4^{2-} -> MnO4^- + e^-}$ (multiply by $2$)
- **Reduction** ($+6 \\to +4$): $\\ce{MnO4^{2-} + 4H^+ + 2e^- -> MnO2 + 2H2O}$
- **Acidic sum:** $\\ce{3MnO4^{2-} + 4H^+ -> 2MnO4^- + MnO2 + 2H2O}$
- **Convert to base** (add $4\\ce{OH^-}$ to both sides, $4\\ce{H^+} + 4\\ce{OH^-} = 4\\ce{H2O}$, cancel $2\\ce{H2O}$):
$$\\mathbf{\\ce{3MnO4^{2-}(aq) + 2H2O(l) -> 2MnO4^-(aq) + MnO2(s) + 4OH^-(aq)}}$$
Check charge: LHS $= -6$; RHS $= -2 - 4 = -6$. Atoms: Mn $3/3$, O $14/14$, H $4/4$. $\\checkmark$

### Worked Example 3 — Permanganate Redox Titration of Iron Ore
**Problem:** A $1.120\\,\\text{g}$ sample of iron ore is dissolved in acid so all iron becomes $\\ce{Fe^{2+}}$. It requires $28.50\\,\\text{cm}^3$ of $0.0200\\,\\text{M KMnO4}$ to reach the pale pink endpoint. Calculate the mass percentage of iron in the ore ($A_r(\\text{Fe}) = 55.845$).

**Solution:**
Balanced equation (acidic): $\\ce{MnO4^- + 5Fe^{2+} + 8H^+ -> Mn^{2+} + 5Fe^{3+} + 4H2O}$ ($1:5$ ratio!).
1. $n(\\ce{MnO4^-}) = 0.02850 \\times 0.0200 = 5.70 \\times 10^{-4}\\,\\text{mol}$.
2. $n(\\ce{Fe^{2+}}) = 5 \\times 5.70 \\times 10^{-4} = 2.85 \\times 10^{-3}\\,\\text{mol}$.
3. $m(\\text{Fe}) = (2.85 \\times 10^{-3})(55.845) = 0.1592\\,\\text{g}$.
4. Percentage: $\\%\\,\\text{Fe} = \\dfrac{0.1592}{1.120} \\times 100\\% = \\mathbf{14.2\\%}$.

## 4. Common Mistakes & Exam Traps
1. **Calling the element *oxidised* the oxidising agent:** It is the **reducing agent** because it supplies electrons to reduce the other species.
2. **Leaving $\\ce{H^+}$ in a basic-medium answer:** Always finish by neutralising $\\ce{H^+}$ with $\\ce{OH^-}$ and cancelling duplicate $\\ce{H2O}$.
3. **Forgetting the $1:5$ stoichiometry of $\\ce{MnO4^- : Fe^{2+}}$** in acidic medium (in neutral/basic medium $\\ce{MnO4^- -> MnO2}$ uses $3e^-$, not $5e^-$!).

## 5. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Find the oxidation state of S in $\\ce{S4O6^{2-}}$ and Cr in $\\ce{CrO5}$ (contains two peroxo $-\\text{O–O}-$ rings!).
   - *Solution:* In $\\ce{S4O6^{2-}}$: $4x - 12 = -2 \\implies x = \\mathbf{+2.5}$ (average; two terminal S at $+5$, two bridging S at $0$). In $\\ce{CrO5}$: $4$ peroxo O at $-1$ and $1$ oxo O at $-2 \\implies \\mathbf{\\text{Cr} = +6}$ (NOT $+10$!).
2. **Exercise 2:** Balance $\\ce{Cu + HNO3 -> Cu(NO3)2 + NO + H2O}$.
   - *Solution:* $\\ce{3Cu + 8HNO3 -> 3Cu(NO3)2 + 2NO + 4H2O}$.`,
    keyEquations: [
      { label: 'Permanganate (Acidic)', expression: '\\ce{MnO4^- + 8H^+ + 5e^- -> Mn^{2+} + 4H2O}' },
      { label: 'Dichromate (Acidic)', expression: '\\ce{Cr2O7^{2-} + 14H^+ + 6e^- -> 2Cr^{3+} + 7H2O}' },
      { label: 'Thiosulfate (Iodometry)', expression: '\\ce{2S2O3^{2-} + I2 -> S4O6^{2-} + 2I^-}' },
    ],
    examTips: [
      'Always verify total ionic CHARGE on LHS equals total ionic CHARGE on RHS as your final sanity check.',
      'Know the classic peroxide trap: $\\ce{CrO5}$ has chromium in $+6$, never $+10$.',
      'KMnO₄ is self-indicating (purple $\\ce{MnO4^-}$ $\\to$ colourless $\\ce{Mn^{2+}}$).',
    ],
  },

  'chm101-t14': {
    estimatedMinutes: 60,
    objectives: [
      'Distinguish exothermic vs. endothermic processes, state functions vs. path functions, and $\\Delta H$ vs. $\\Delta U$.',
      'Solve constant-pressure (coffee-cup) and constant-volume (bomb) calorimetry problems accurately.',
      'Compute standard reaction enthalpies using Hess’s Law, $\\Delta H_f^\\circ$, and average bond enthalpies.',
      'Apply the relation $\\Delta H = \\Delta U + \\Delta n_g RT$ for gaseous reactions.',
    ],
    fullNoteMarkdown: `## 1. Enthalpy, Internal Energy & Calorimetry
- **First Law:** $\\Delta U = q + w$ (chemical sign convention: heat/work *into* system $> 0$).
- At constant pressure: $q_p = \\Delta H$; at constant volume: $q_v = \\Delta U$.
- **Relation between $\\Delta H$ and $\\Delta U$:**
$$\\Delta H = \\Delta U + \\Delta(PV) = \\Delta U + \\Delta n_g RT$$
- **Calorimetry:** $q_{\\text{solution}} = m\\,c\\,\\Delta T$; $q_{\\text{rxn}} = -(q_{\\text{solution}} + q_{\\text{cal}})$; $\\Delta H = q_{\\text{rxn}} / n_{\\text{limiting}}$.
  *(Remember: exothermic reaction warms the solution, so $\\Delta T > 0$ gives $q_{\\text{rxn}} < 0$!)*

## 2. Three Ways to Calculate $\\Delta H_{\\text{rxn}}^\\circ$
1. **Hess’s Law:** Since enthalpy is a **state function**, sum appropriately reversed/scaled thermochemical steps (reverse $\\implies$ negate $\\Delta H$; multiply by $k \\implies$ multiply $\\Delta H$ by $k$).
2. **Standard Enthalpies of Formation ($\\Delta H_f^\\circ$):** (zero for elements in their standard state, e.g., $\\ce{O2(g), C(graphite), Br2(l)}$)
$$\\Delta H_{\\text{rxn}}^\\circ = \\sum n\\,\\Delta H_f^\\circ(\\text{products}) - \\sum m\\,\\Delta H_f^\\circ(\\text{reactants})$$
3. **Average Bond Enthalpies (gas phase!):** *(Note order is **REVERSED** from $\\Delta H_f^\\circ$!)*
$$\\Delta H_{\\text{rxn}}^\\circ \\approx \\sum D(\\text{bonds broken}) - \\sum D(\\text{bonds formed})$$

## 3. Worked Examples

### Worked Example 1 — Bomb Calorimetry & $\\Delta H$ vs. $\\Delta U$
**Problem:** Complete combustion of $1.500\\,\\text{g}$ of solid benzoic acid ($\\ce{C7H6O2}$, $M = 122.12$) inside a bomb calorimeter ($C_{\\text{cal}} = 8.42\\,\\text{kJ K}^{-1}$) raises the temperature from $24.20\\,^\\circ\\text{C}$ to $28.90\\,^\\circ\\text{C}$. Calculate (a) $\\Delta U_{\\text{comb}}$ and (b) $\\Delta H_{\\text{comb}}^\\circ$ per mole at $298\\,\\text{K}$.

**Solution:**
Balanced equation: $\\ce{C7H6O2(s) + 15/2 O2(g) -> 7CO2(g) + 3H2O(l)}$ ($\\Delta n_g = 7 - 7.5 = -0.5$).
- **(a)** $\\Delta T = 4.70\\,\\text{K}$. $q_v = -C_{\\text{cal}}\\Delta T = -(8.42)(4.70) = -39.574\\,\\text{kJ}$.
  $$n = \\frac{1.500}{122.12} = 0.012283\\,\\text{mol} \\implies \\Delta U_{\\text{comb}} = \\frac{-39.574}{0.012283} = \\mathbf{-3222\\,\\text{kJ mol}^{-1}}$$
- **(b)** Convert $\\Delta U \\to \\Delta H$ (convert $R$ to $\\text{kJ}$: $8.314\\times 10^{-3}$!):
  $$\\Delta H = -3222 + (-0.5)(8.314\\times 10^{-3})(298) = -3222 - 1.24 = \\mathbf{-3223\\,\\text{kJ mol}^{-1}}$$

### Worked Example 2 — Multi-Step Hess’s Law
**Problem:** Calculate $\\Delta H_f^\\circ$ for liquid ethanol: $\\ce{2C(s) + 3H2(g) + 1/2 O2(g) -> C2H5OH(l)}$ given:
- (1) $\\ce{C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)}$, $\\Delta H_1 = -1367\\,\\text{kJ}$
- (2) $\\ce{C(s) + O2(g) -> CO2(g)}$, $\\Delta H_2 = -393.5\\,\\text{kJ}$
- (3) $\\ce{H2(g) + 1/2 O2(g) -> H2O(l)}$, $\\Delta H_3 = -285.8\\,\\text{kJ}$

**Solution:**
- Reverse (1): $+1367\\,\\text{kJ}$
- Multiply (2) by $2$: $2(-393.5) = -787.0\\,\\text{kJ}$
- Multiply (3) by $3$: $3(-285.8) = -857.4\\,\\text{kJ}$
Sum (cancel $2\\ce{CO2}, 3\\ce{H2O}, \\frac{5}{2}\\ce{O2}$ leaving $\\frac{1}{2}\\ce{O2}$ on LHS):
$$\\Delta H_f^\\circ(\\ce{C2H5OH(l)}) = 1367 - 787.0 - 857.4 = \\mathbf{-277.4\\,\\text{kJ mol}^{-1}}$$

### Worked Example 3 — Bond Enthalpy Estimation
**Problem:** Estimate $\\Delta H$ for the hydrogenation of ethene: $\\ce{CH2=CH2(g) + H2(g) -> CH3-CH3(g)}$ using: $\\text{C=C} = 614$, $\\text{C–C} = 347$, $\\text{H–H} = 436$, $\\text{C–H} = 413\\,\\text{kJ mol}^{-1}$.

**Solution:**
- **Broken:** $1(\\text{C=C}) + 4(\\text{C–H}) + 1(\\text{H–H}) = 614 + 4(413) + 436 = 2702\\,\\text{kJ}$
- **Formed:** $1(\\text{C–C}) + 6(\\text{C–H}) = 347 + 6(413) = 2825\\,\\text{kJ}$
*(Shortcut: net change $= 1(\\text{C=C}) + 1(\\text{H–H}) - 1(\\text{C–C}) - 2(\\text{C–H}) = -123\\,\\text{kJ}$.)*
$$\\Delta H = 2702 - 2825 = \\mathbf{-123\\,\\text{kJ mol}^{-1}}$$

## 4. Common Mistakes & Exam Traps
1. **Swapping products/reactants signs:** $\\Delta H_f^\\circ$ is **Products $-$ Reactants**; Bond Enthalpies are **Broken $-$ Formed** (Reactants $-$ Products)!
2. **Unit mismatch in $\\Delta n_g RT$:** Use $R = 8.314\\times 10^{-3}\\,\\text{kJ mol}^{-1}\\text{K}^{-1}$ so $RT$ is in **kJ**, matching $\\Delta U$.
3. **Forgetting the minus sign in calorimetry:** If water temperature *rises*, the reaction *released* heat ($\\Delta H < 0$).

## 5. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Compute $\\Delta H^\\circ$ for $\\ce{Fe2O3(s) + 2Al(s) -> Al2O3(s) + 2Fe(l)}$ (thermite) given $\\Delta H_f^\\circ(\\ce{Fe2O3}) = -824.2$, $\\Delta H_f^\\circ(\\ce{Al2O3}) = -1675.7\\,\\text{kJ mol}^{-1}$.
   - *Solution:* $(-1675.7 + 0) - (-824.2 + 0) = \\mathbf{-851.5\\,\\text{kJ mol}^{-1}}$.
2. **Exercise 2:** Mixing $50\\,\\text{mL}$ of $1.0\\,\\text{M HCl}$ and $50\\,\\text{mL}$ of $1.0\\,\\text{M NaOH}$ raises temperature by $6.7\\,^\\circ\\text{C}$ ($\\rho=1.00, c=4.184$). Find $\\Delta H_{\\text{neut}}$.
   - *Solution:* $q_{\\text{rxn}} = -(100)(4.184)(6.7) = -2803\\,\\text{J}$; $n = 0.050\\,\\text{mol} \\implies \\Delta H = -2.803/0.050 = \\mathbf{-56.1\\,\\text{kJ mol}^{-1}}$.`,
    keyEquations: [
      { label: 'Calorimetry Heat', expression: 'q_{\\text{rxn}} = -(mc\\Delta T + C_{\\text{cal}}\\Delta T)' },
      { label: 'Enthalpy from Formation', expression: '\\Delta H_{\\text{rxn}}^\\circ = \\sum n\\Delta H_f^\\circ(\\text{P}) - \\sum m\\Delta H_f^\\circ(\\text{R})' },
      { label: 'Bond Enthalpy Estimate', expression: '\\Delta H_{\\text{rxn}}^\\circ \\approx \\sum D_{\\text{broken}} - \\sum D_{\\text{formed}}' },
      { label: 'Enthalpy vs Internal Energy', expression: '\\Delta H = \\Delta U + \\Delta n_g RT' },
    ],
    examTips: [
      'Memorise the reversal: Formation = P − R, Bond Enthalpy = R − P (Broken − Formed).',
      'Standard enthalpy of formation $\\Delta H_f^\\circ$ is zero ONLY for elements in their most stable reference state ($\\ce{C(graphite)}$, NOT diamond!).',
      'Use total mass of mixed solutions ($V_1 + V_2$) in coffee-cup neutralisation calorimetry.',
    ],
  },
};
