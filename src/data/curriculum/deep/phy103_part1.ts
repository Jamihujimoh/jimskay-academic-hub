import type { DeepTopicNote } from './mth101_part1';

export const PHY103_DEEP_PART1: Record<string, DeepTopicNote> = {
  'phy103-t01': {
    estimatedMinutes: 40,
    objectives: [
      'Distinguish temperature, thermal energy (internal energy), and heat using the Zeroth Law of Thermodynamics.',
      'Convert fluently between Celsius, Kelvin, Fahrenheit, and arbitrary uncalibrated thermometer scales via linear interpolation.',
      'Compare mercury-in-glass, resistance (Pt), thermocouple, and constant-volume gas thermometers.',
    ],
    fullNoteMarkdown: `## 1. Zeroth Law, Heat & Temperature Scales
- **Zeroth Law:** If body A is in thermal equilibrium with C, and B is in thermal equilibrium with C, then A and B are in thermal equilibrium with each other (defines **temperature** rigorously).
- **Heat ($Q$):** energy **in transit** solely because of a temperature difference (objects *do not* "contain heat" — they contain **internal energy $U$**).
- **Temperature Conversions:**
  $$T(\\text{K}) = t_C + 273.15, \\qquad t_F = \\frac{9}{5}t_C + 32, \\qquad \\Delta T(\\text{K}) = \\Delta t(^\\circ\\text{C}) = \\frac{5}{9}\\Delta t(^\\circ\\text{F})$$
- **Empirical Linear Thermometer Interpolation** (for any thermometric property $X$: length $L$, resistance $R$, pressure $P$):
  $$t(^\\circ\\text{C}) = \\frac{X_t - X_0}{X_{100} - X_0} \\times 100$$

| Thermometer Type | Thermometric Property | Typical Range | Key Advantage |
| :--- | :--- | :---: | :--- |
| **Liquid-in-glass (Hg / alcohol)** | Thermal expansion of column | $-39$ to $357\\,^\\circ\\text{C}$ (Hg) | Direct reading, portable |
| **Platinum Resistance (RTD)** | Electrical resistance $R(T)$ | $-200$ to $850\\,^\\circ\\text{C}$ | Very accurate, linear, industrial standard |
| **Thermocouple (Seebeck)** | Thermal EMF between junctions | $-250$ to $1700\\,^\\circ\\text{C}$ | Fast response, tiny thermal mass |
| **Constant-Volume Gas** | Gas pressure $P$ at constant $V$ | $-270$ to $1500\\,^\\circ\\text{C}$ | Nearly independent of gas identity (defines ideal scale) |

## 2. Worked Examples

### Worked Example 1 — Faulty / Uncalibrated Thermometer & Resistance Thermometer
**Problem:** A faulty Celsius thermometer reads $-1.5\\,^\\circ\\text{C}$ in pure melting ice and $102.5\\,^\\circ\\text{C}$ in steam at $1\\,\\text{atm}$. (a) Find the true temperature when it reads $39.5\\,^\\circ\\text{C}$. (b) At what reading does the faulty thermometer agree with the true temperature?

**Solution:**
- **(a)** True temperature via linear scaling:
  $$t_{\\text{true}} = \\frac{39.5 - (-1.5)}{102.5 - (-1.5)} \\times 100 = \\frac{41.0}{104.0} \\times 100 = \\mathbf{39.42\\,^\\circ\\text{C}}$$
- **(b)** Set $t_{\\text{true}} = x$ when reading is $x$:
  $$x = \\frac{x + 1.5}{104.0} \\times 100 \\implies 1.04x = x + 1.5 \\implies 0.04x = 1.5 \\implies \\mathbf{x = 37.5\\,^\\circ\\text{C}}$$

### Worked Example 2 — Fahrenheit / Celsius Crossover & Interval Conversion
**Problem:** Find (a) the temperature where Celsius and Fahrenheit read the exact same number, and (b) express a temperature **rise** of $36\\,^\\circ\\text{F}$ in $^\\circ\\text{C}$ and $\\text{K}$.

**Solution:**
- **(a)** $x = \\frac{9}{5}x + 32 \\implies -\\frac{4}{5}x = 32 \\implies \\mathbf{x = -40^\\circ}$ ($-40\\,^\\circ\\text{C} = -40\\,^\\circ\\text{F}$).
- **(b)** Temperature **intervals** omit the $+32$ offset: $\\Delta t_C = \\frac{5}{9}(36) = \\mathbf{20\\,^\\circ\\text{C} = 20\\,\\text{K}}$.

## 3. Common Mistakes & Exam Traps
1. **Adding $273.15$ to a temperature *difference* $\\Delta T$:** $\\Delta T$ in K is **identical** to $\\Delta t$ in $^\\circ\\text{C}$!
2. **Using $+32$ when converting $\\Delta t_F$ to $\\Delta t_C$:** Only scale by $5/9$ for intervals.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A platinum RTD has $R_0 = 100.0\\,\\Omega$ and $R_{100} = 138.5\\,\\Omega$. What temperature corresponds to $R = 119.25\\,\\Omega$?
   - *Solution:* $t = \\dfrac{19.25}{38.5} \\times 100 = \\mathbf{50.0\\,^\\circ\\text{C}}$.`,
    keyEquations: [
      { label: 'Scale Conversions', expression: 'T(\\text{K}) = t_C + 273.15, \\quad t_F = \\frac{9}{5}t_C + 32' },
      { label: 'Empirical Linear Scale', expression: 't = \\frac{X_t - X_0}{X_{100} - X_0} \\times 100' },
    ],
    examTips: [
      'Always distinguish absolute temperature ($T$) from temperature change ($\\Delta T$) before applying conversion offsets.',
      'The Kelvin scale uses the triple point of water ($273.16\\,\\text{K}$) historically and absolute zero ($0\\,\\text{K}$).',
    ],
  },

  'phy103-t02': {
    estimatedMinutes: 50,
    objectives: [
      'Apply linear ($\\alpha$), area ($\\beta = 2\\alpha$), and volumetric ($\\gamma = 3\\alpha$) thermal expansion equations.',
      'Calculate apparent vs. real expansion of liquids in containers and thermal stress ($\\sigma = E\\alpha\\Delta T$) in constrained rods.',
      'Solve bimetallic strip, expansion-gap, and pendulum clock thermal-drift problems.',
    ],
    fullNoteMarkdown: `## 1. Thermal Expansion Relations
$$\\Delta L = \\alpha L_0\\Delta T, \\qquad \\Delta A = 2\\alpha A_0\\Delta T, \\qquad \\Delta V = \\gamma V_0\\Delta T \\quad (\\gamma = 3\\alpha \\text{ isotropic solids})$$
- **Liquid in a solid container:** $\\gamma_{\\text{apparent}} = \\gamma_{\\text{real}} - \\gamma_{\\text{container}} = \\gamma_{\\text{real}} - 3\\alpha_{\\text{solid}}$.
- **Density variation:** $\\rho(T) \\approx \\dfrac{\\rho_0}{1 + \\gamma\\Delta T}$.
- **Thermal stress** (rigidly clamped bar prevented from expanding):
  $$\\sigma_{\\text{th}} = E\\alpha\\Delta T, \\qquad F_{\\text{th}} = EA\\alpha\\Delta T$$
- **Anomalous expansion of water ($0$–$4\\,^\\circ\\text{C}$):** water **contracts** when heated from $0\\,^\\circ\\text{C}$ to $4\\,^\\circ\\text{C}$ (maximum density at $4\\,^\\circ\\text{C}$), allowing aquatic life to survive winter beneath surface ice!

## 2. Worked Examples

### Worked Example 1 — Overflow of Liquid from a Heated Glass Flask
**Problem:** A Pyrex flask ($\\alpha = 3.2\\times 10^{-6}\\,\\text{K}^{-1}$) holds exactly $500.0\\,\\text{cm}^3$ of mercury ($\\gamma_{\\text{Hg}} = 1.82\\times 10^{-4}\\,\\text{K}^{-1}$) at $20.0\\,^\\circ\\text{C}$. If heated to $100.0\\,^\\circ\\text{C}$, how much mercury overflows?

**Solution:**
$\\Delta T = 80.0\\,\\text{K}$. Glass volume expansivity: $\\gamma_g = 3\\alpha = 9.6\\times 10^{-6}\\,\\text{K}^{-1}$.
$$\\gamma_{\\text{app}} = \\gamma_{\\text{Hg}} - \\gamma_g = 1.82\\times 10^{-4} - 0.096\\times 10^{-4} = 1.724\\times 10^{-4}\\,\\text{K}^{-1}$$
$$V_{\\text{overflow}} = V_0\\,\\gamma_{\\text{app}}\\,\\Delta T = 500.0(1.724\\times 10^{-4})(80.0) = \\mathbf{6.90\\,\\text{cm}^3}$$

### Worked Example 2 — Thermal Stress & Railway Buckling + Clock Drift
**Problem:** (a) A steel rail ($E = 200\\,\\text{GPa}$, $\\alpha = 1.2\\times 10^{-5}\\,\\text{K}^{-1}$, $A = 6.0\\times 10^{-3}\\,\\text{m}^2$) is welded with zero gap at $15\\,^\\circ\\text{C}$ and warms to $45\\,^\\circ\\text{C}$. Compute the compressive stress and force. (b) A brass pendulum clock ($\\alpha = 1.9\\times 10^{-5}\\,\\text{K}^{-1}$) keeps correct time at $20\\,^\\circ\\text{C}$. How many seconds per **day** does it lose at $35\\,^\\circ\\text{C}$?

**Solution:**
- **(a)** $\\Delta T = 30\\,\\text{K}$:
  $$\\sigma = E\\alpha\\Delta T = (200\\times 10^9)(1.2\\times 10^{-5})(30) = \\mathbf{72.0\\,\\text{MPa}}$$
  $$F = \\sigma A = (72.0\\times 10^6)(6.0\\times 10^{-3}) = \\mathbf{432\\,\\text{kN}}$$
- **(b)** Since $T \\propto L^{1/2}$, fractional period change is $\\dfrac{\\Delta T_{\\text{period}}}{T} = \\frac{1}{2}\\alpha\\Delta t$:
  $$\\text{Loss/day} = \\frac{1}{2}(1.9\\times 10^{-5})(15)(86{,}400\\,\\text{s}) = \\mathbf{12.3\\,\\text{s/day slow}}$$

## 3. Common Mistakes & Exam Traps
1. **Thinking a circular hole in a heated metal plate *shrinks*:** A hole expands **identically** to the missing solid plug of the same metal ($\\Delta A_{\\text{hole}} = 2\\alpha A_{\\text{hole}}\\Delta T$)!
2. **Forgetting the container expands too** when calculating spilled liquid volume.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Two steel rails each $20.0\\,\\text{m}$ long touch at $50\\,^\\circ\\text{C}$. What expansion gap is needed at $10\\,^\\circ\\text{C}$? ($\\alpha = 1.2\\times 10^{-5}\\,\\text{K}^{-1}$.)
   - *Solution:* Each rail expands by $\\Delta L = (1.2\\times 10^{-5})(20.0)(40) = 9.6\\,\\text{mm}$ ($\\frac{1}{2}$ from each side = **$\\mathbf{9.6\\,\\text{mm}}$** per joint!).`,
    keyEquations: [
      { label: 'Linear / Area / Volume Expansion', expression: '\\Delta L = \\alpha L_0\\Delta T, \\; \\beta = 2\\alpha, \\; \\gamma = 3\\alpha' },
      { label: 'Thermal Stress', expression: '\\sigma = E\\alpha\\Delta T' },
      { label: 'Pendulum Thermal Drift', expression: '\\frac{\\Delta T_p}{T_p} = \\frac{1}{2}\\alpha\\Delta t' },
    ],
    examTips: [
      'Use $\\gamma_{\\text{app}} = \\gamma_{\\text{liquid}} - 3\\alpha_{\\text{vessel}}$ whenever a heated liquid overflows a flask.',
      'Thermal stress $\\sigma = E\\alpha\\Delta T$ is completely **independent of bar length $L$**!',
    ],
  },

  'phy103-t03': {
    estimatedMinutes: 45,
    objectives: [
      'Distinguish heat capacity ($C = Q/\\Delta T$), specific heat capacity ($c = Q/(m\\Delta T)$), and molar heat capacity ($C_m = Q/(n\\Delta T)$).',
      'Relate $C_p$ and $C_v$ for ideal gases via Mayer’s relation ($C_p - C_v = R$) and apply Dulong–Petit law ($C_m \\approx 3R$) for solids.',
    ],
    fullNoteMarkdown: `## 1. Heat Capacity Definitions & Ideal Gas Values
$$Q = C\\,\\Delta T = m\\,c\\,\\Delta T = n\\,C_m\\,\\Delta T$$
| Substance / Gas Type | $c$ or $C_v$ | $C_p = C_v + R$ | Adiabatic Index $\\gamma = C_p/C_v$ |
| :--- | :---: | :---: | :---: |
| Water (liquid) | $4186\\,\\text{J kg}^{-1}\\text{K}^{-1}$ | — | — |
| Aluminium / Copper / Iron | $900 / 385 / 450\\,\\text{J kg}^{-1}\\text{K}^{-1}$ | — | — |
| **Monatomic gas** (He, Ar) | $\\frac{3}{2}R$ | $\\frac{5}{2}R$ | $5/3 = \\mathbf{1.67}$ |
| **Diatomic gas** ($\\ce{N2, O2, H2}$) | $\\frac{5}{2}R$ | $\\frac{7}{2}R$ | $7/5 = \\mathbf{1.40}$ |
| **Polyatomic (non-linear)** | $3R$ | $4R$ | $4/3 = \\mathbf{1.33}$ |

## 2. Worked Examples

### Worked Example 1 — Continuous-Flow Electrical Heating & Temperature-Dependent $c(T)$
**Problem:** (a) Water flows through a $2.40\\,\\text{kW}$ electric tankless heater at $0.020\\,\\text{kg s}^{-1}$ ($c = 4186\\,\\text{J kg}^{-1}\\text{K}^{-1}$). If $10\\%$ of power is lost to surroundings and inlet $T = 22.0\\,^\\circ\\text{C}$, find the outlet temperature. (b) A solid has $c(T) = 200 + 0.40T\\,\\text{J kg}^{-1}\\text{K}^{-1}$. Find heat needed to warm $1.50\\,\\text{kg}$ from $300\\,\\text{K}$ to $500\\,\\text{K}$.

**Solution:**
- **(a)** Useful power: $P = 0.90(2400) = 2160\\,\\text{W} = \\dot{m}c\\Delta T$:
  $$\\Delta T = \\frac{2160}{(0.020)(4186)} = 25.8\\,^\\circ\\text{C} \\implies T_{\\text{out}} = 22.0 + 25.8 = \\mathbf{47.8\\,^\\circ\\text{C}}$$
- **(b)** Integrate $Q = m\\int_{300}^{500} (200 + 0.40T)\\,dT$:
  $$Q = 1.50\\left[200T + 0.20T^2\\right]_{300}^{500} = 1.50\\,[40{,}000 + 0.20(160{,}000)] = 1.50(72{,}000) = \\mathbf{108\\,\\text{kJ}}$$

## 3. Common Mistakes & Exam Traps
1. **Confusing heat capacity $C$ ($\\text{J K}^{-1}$) with specific heat $c$ ($\\text{J kg}^{-1}\\text{K}^{-1}$).**
2. **Forgetting to include heater efficiency or ambient heat loss** in continuous-flow calculations.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Show why $C_p > C_v$ for a gas.
   - *Solution:* At constant pressure, part of the supplied heat does expansion work $W = P\\Delta V = nR\\Delta T$ in addition to raising internal energy $\\Delta U = nC_v\\Delta T$, giving $C_p = C_v + R$.`,
    keyEquations: [
      { label: 'Sensible Heat', expression: 'Q = mc\\Delta T = C\\Delta T' },
      { label: 'Mayer’s Relation', expression: 'C_p - C_v = R, \\quad \\gamma = \\frac{C_p}{C_v}' },
      { label: 'Continuous-Flow Heater', expression: 'P_{\\text{useful}} = \\dot{m}c\\Delta T' },
    ],
    examTips: [
      'Water’s unusually large specific heat ($4186\\,\\text{J kg}^{-1}\\text{K}^{-1}$) makes it ideal for car radiators, thermal storage, and moderating coastal climates.',
      'In Callendar–Barnes continuous-flow calorimetry, repeating at two flow rates cancels heat loss $h$ automatically!',
    ],
  },

  'phy103-t04': {
    estimatedMinutes: 50,
    objectives: [
      'Apply the Method of Mixtures ($\\sum Q_{\\text{lost}} = \\sum Q_{\\text{gained}}$) including calorimeter water equivalent.',
      'Perform Newton’s Law of Cooling correction for heat lost to surroundings during calorimetry.',
      'Solve multi-substance equilibrium temperature problems cleanly.',
    ],
    fullNoteMarkdown: `## 1. Principle of Calorimetry & Newton’s Cooling Law
In an insulated system:
$$\\sum Q_{\\text{lost}} = \\sum Q_{\\text{gained}} \\quad \\Longleftrightarrow \\quad \\sum_i m_i c_i (T_f - T_i) = 0$$
- **Water equivalent ($W_e$):** mass of water with the same heat capacity as the calorimeter vessel ($W_e = C_{\\text{cal}}/c_w$).
- **Newton’s Law of Cooling** (for small $\\Delta T$ in forced convection):
  $$\\frac{dT}{dt} = -k(T - T_{\\text{env}}) \\implies T(t) = T_{\\text{env}} + (T_0 - T_{\\text{env}})e^{-kt}$$

## 2. Worked Examples

### Worked Example 1 — Multi-Body Method of Mixtures
**Problem:** A $200\\,\\text{g}$ copper calorimeter ($c_{\\text{Cu}} = 385$) holds $350\\,\\text{g}$ of water ($c_w = 4186$) at $18.0\\,^\\circ\\text{C}$. A $400\\,\\text{g}$ iron block ($c_{\\text{Fe}} = 450$) heated to $220\\,^\\circ\\text{C}$ and a $150\\,\\text{g}$ aluminium block ($c_{\\text{Al}} = 900$) at $150\\,^\\circ\\text{C}$ are dropped in simultaneously. Find the final equilibrium temperature $T_f$.

**Solution:**
Heat capacities $C_i = m_i c_i$ ($\\text{J K}^{-1}$):
- Calorimeter + water: $C_1 = 0.200(385) + 0.350(4186) = 77.0 + 1465.1 = 1542.1\\,\\text{J K}^{-1}$ at $18.0\\,^\\circ\\text{C}$
- Iron: $C_2 = 0.400(450) = 180.0\\,\\text{J K}^{-1}$ at $220\\,^\\circ\\text{C}$
- Aluminium: $C_3 = 0.150(900) = 135.0\\,\\text{J K}^{-1}$ at $150\\,^\\circ\\text{C}$
Direct weighted-mean equilibrium temperature:
$$T_f = \\frac{\\sum C_i T_i}{\\sum C_i} = \\frac{1542.1(18.0) + 180.0(220) + 135.0(150)}{1542.1 + 180.0 + 135.0} = \\frac{27{,}758 + 39{,}600 + 20{,}250}{1857.1} = \\frac{87{,}608}{1857.1} = \\mathbf{47.2\\,^\\circ\\text{C}}$$

### Worked Example 2 — Newton’s Law of Cooling
**Problem:** A mug of tea cools from $80\\,^\\circ\\text{C}$ to $60\\,^\\circ\\text{C}$ in $5.0\\,\\text{min}$ in a $20\\,^\\circ\\text{C}$ room. How much longer until it cools from $60\\,^\\circ\\text{C}$ to $40\\,^\\circ\\text{C}$?

**Solution:**
Using exact exponential form:
- $\\ln\\!\\left(\\dfrac{60 - 20}{80 - 20}\\right) = -k(5.0) \\implies k = \\dfrac{\\ln(1.5)}{5.0} = 0.08109\\,\\text{min}^{-1}$.
- Time from $60\\,^\\circ\\text{C}$ to $40\\,^\\circ\\text{C}$:
  $$t = \\frac{\\ln[(60-20)/(40-20)]}{0.08109} = \\frac{\\ln 2}{0.08109} = \\mathbf{8.55\\,\\text{min}}$$
*(Notice it takes much longer because the temperature excess $(T - T_{\\text{env}})$ is smaller!)*

## 3. Common Mistakes & Exam Traps
1. **Ignoring the calorimeter vessel’s own heat capacity.**
2. **Using the average-temperature linear cooling shortcut** when $(T_1 - T_2)$ is large — use the exact exponential $\\ln$ formula!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Using $\\sum C_i T_i / \\sum C_i$, find $T_f$ when $100\\,\\text{g}$ of water at $90\\,^\\circ\\text{C}$ mixes with $300\\,\\text{g}$ of water at $10\\,^\\circ\\text{C}$.
   - *Solution:* $(100\\times 90 + 300\\times 10)/400 = \\mathbf{30.0\\,^\\circ\\text{C}}$.`,
    keyEquations: [
      { label: 'Equilibrium (No Phase Change)', expression: 'T_f = \\frac{\\sum m_i c_i T_i}{\\sum m_i c_i}' },
      { label: 'Newton’s Law of Cooling', expression: 'T(t) = T_{\\text{env}} + (T_0 - T_{\\text{env}})e^{-kt}' },
    ],
    examTips: [
      'When NO phase change occurs, $T_f = \\sum C_i T_i / \\sum C_i$ solves any multi-body mixture in one clean line!',
      'In Newton’s Law of Cooling, ratios of equal fractional drops take equal times.',
    ],
  },

  'phy103-t05': {
    estimatedMinutes: 55,
    objectives: [
      'Calculate latent heat of fusion ($L_f$) and vaporisation ($L_v$) during isothermal phase changes.',
      'Solve ice–water–steam mixture problems by **checking energy budgets before assuming final phase**!',
      'Explain pressure effects on melting/boiling points and regelation.',
    ],
    fullNoteMarkdown: `## 1. Phase Changes & Heating Curve
During a phase change at constant pressure, added heat breaks **intermolecular bonds** (increasing potential energy), while **temperature remains constant** ($Q = mL$).
- Water benchmarks: $L_f = 3.34 \\times 10^5\\,\\text{J kg}^{-1}$ ($334\\,\\text{kJ kg}^{-1}$), $L_v = 2.26 \\times 10^6\\,\\text{J kg}^{-1}$ ($2260\\,\\text{kJ kg}^{-1}$).
- Specific heats: $c_{\\text{ice}} = 2100$, $c_{\\text{water}} = 4186$, $c_{\\text{steam}} = 2010\\,\\text{J kg}^{-1}\\text{K}^{-1}$.
- *Notice:* Condensing $1\\,\\text{kg}$ of steam at $100\\,^\\circ\\text{C}$ releases **nearly $6.8\\times$ more heat** than freezing $1\\,\\text{kg}$ of water — explaining why steam burns are far worse than boiling-water burns!

## 2. Worked Examples

### Worked Example 1 — Classic Phase-Budget Trap (Ice + Water Mixture)
**Problem:** $150\\,\\text{g}$ of ice at $-20.0\\,^\\circ\\text{C}$ is dropped into $200\\,\\text{g}$ of liquid water at $30.0\\,^\\circ\\text{C}$ in an insulated cup. Find the **exact final temperature and composition** (mass of ice and water).

**Solution:**
**ALWAYS test the $0\\,^\\circ\\text{C}$ energy budget first!**
1. Heat **available** from cooling water from $30\\,^\\circ\\text{C} \\to 0\\,^\\circ\\text{C}$:
   $$Q_{\\text{avail}} = 0.200(4186)(30.0) = \\mathbf{25{,}116\\,\\text{J}}$$
2. Heat **needed** to warm ice from $-20\\,^\\circ\\text{C} \\to 0\\,^\\circ\\text{C}$:
   $$Q_{\\text{warm}} = 0.150(2100)(20.0) = \\mathbf{6{,}300\\,\\text{J}}$$
3. Heat **needed** to melt **ALL** $150\\,\\text{g}$ of ice at $0\\,^\\circ\\text{C}$:
   $$Q_{\\text{melt}} = 0.150(334{,}000) = \\mathbf{50{,}100\\,\\text{J}}$$
4. **Compare!** $Q_{\\text{warm}} (6{,}300) < Q_{\\text{avail}} (25{,}116) < Q_{\\text{warm}} + Q_{\\text{melt}} (56{,}400)$!
   So the system **locks at $T_f = \\mathbf{0.0\\,^\\circ\\text{C}}$** with partial melting!
5. Leftover heat for melting: $Q_{\\text{rem}} = 25{,}116 - 6{,}300 = 18{,}816\\,\\text{J}$.
   $$m_{\\text{melted}} = \\frac{18{,}816}{334{,}000} = 0.0563\\,\\text{kg} = \\mathbf{56.3\\,\\text{g}}$$
6. **Final state:** **$\\mathbf{0.0\\,^\\circ\\text{C}}$**, containing **$\\mathbf{93.7\\,\\text{g}}$ ice** and **$\\mathbf{256.3\\,\\text{g}}$ liquid water**!

### Worked Example 2 — Total Energy from $-25\\,^\\circ\\text{C}$ Ice to $130\\,^\\circ\\text{C}$ Steam
**Problem:** Find the total heat required to convert $0.500\\,\\text{kg}$ of ice at $-25.0\\,^\\circ\\text{C}$ to steam at $130.0\\,^\\circ\\text{C}$.

**Solution:**
1. Ice $-25 \\to 0$: $0.500(2100)(25) = 26.25\\,\\text{kJ}$
2. Melt at $0$: $0.500(334) = 167.0\\,\\text{kJ}$
3. Water $0 \\to 100$: $0.500(4186)(100) = 209.3\\,\\text{kJ}$
4. Boil at $100$: $0.500(2260) = 1130.0\\,\\text{kJ}$ *(72% of total!)*
5. Steam $100 \\to 130$: $0.500(2010)(30) = 30.15\\,\\text{kJ}$
**Total:** $Q = \\mathbf{1562.7\\,\\text{kJ} = 1.56\\,\\text{MJ}}$.

## 3. Common Mistakes & Exam Traps
1. **Blindly assuming all ice melts and getting a negative $T_f$:** Always check the $0\\,^\\circ\\text{C}$ (and $100\\,^\\circ\\text{C}$) energy budget FIRST!
2. **Using $c_{\\text{water}}$ to warm ice or steam:** Ice uses $2100$, water uses $4186$, steam uses $2010\\,\\text{J kg}^{-1}\\text{K}^{-1}$.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What minimum mass of steam at $100\\,^\\circ\\text{C}$ is needed to warm $1.0\\,\\text{kg}$ of water from $20\\,^\\circ\\text{C}$ to $80\\,^\\circ\\text{C}$?
   - *Solution:* $m_s[2260 + 4.186(20)] = 1.0(4.186)(60) \\implies 2343.7m_s = 251.2 \\implies m_s = \\mathbf{107\\,\\text{g}}$.`,
    keyEquations: [
      { label: 'Latent Heat', expression: 'Q = mL_f \\quad \\text{or} \\quad Q = mL_v' },
      { label: 'Total Phase Heating', expression: 'Q = \\sum m c_i \\Delta T_i + \\sum m L_j' },
    ],
    examTips: [
      'Always test whether $Q_{\\text{avail}}$ is enough to melt all the ice or condense all the steam BEFORE writing a single equation for $T_f$.',
      'Watch out for units: mix $\\text{kJ}$ with $\\text{kJ kg}^{-1}$ or $\\text{J}$ with $\\text{J kg}^{-1}$, never both at once.',
    ],
  },

  'phy103-t06': {
    estimatedMinutes: 55,
    objectives: [
      'Apply Fourier’s law of conduction to single slabs, series composite walls, parallel walls, and cylindrical pipes.',
      'Explain natural and forced convection using Newton’s cooling relation $H = hA\\Delta T$.',
      'Apply Stefan–Boltzmann radiation law ($P = e\\sigma A(T^4 - T_0^4)$) and Wien’s displacement law ($\\lambda_{\\max} T = b$).',
    ],
    fullNoteMarkdown: `## 1. Three Mechanisms of Heat Transfer
| Mode | Medium Needed? | Governing Law | Key Parameters |
| :--- | :---: | :--- | :--- |
| **Conduction** | Yes (solids best) | $H = \\dfrac{dQ}{dt} = kA\\dfrac{T_h - T_c}{L} = \\dfrac{\\Delta T}{R_{\\text{th}}}$ | Thermal resistance $R_{\\text{th}} = \\dfrac{L}{kA}$ |
| **Convection** | Yes (fluids) | $H = hA(T_s - T_\\infty)$ | Convection coeff. $h$ (natural vs. forced) |
| **Radiation** | **No (vacuum OK)** | $P_{\\text{net}} = e\\sigma A(T^4 - T_0^4)$ | $\\sigma = 5.67\\times 10^{-8}\\,\\text{W m}^{-2}\\text{K}^{-4}$, emissivity $e \\in [0,1]$ |

- **Composite Walls:**
  - *Series:* $R_{\\text{tot}} = R_1 + R_2 + \\dots$, same steady-state heat flux $H$ through every layer!
  - *Parallel:* $H_{\\text{tot}} = H_1 + H_2$, same $\\Delta T$ across every branch.
- **Wien’s Displacement Law:** $\\lambda_{\\max} T = 2.898 \\times 10^{-3}\\,\\text{m K}$.

## 2. Worked Examples

### Worked Example 1 — Series Composite Insulated Wall & Interface Temperature
**Problem:** A furnace wall ($A = 12.0\\,\\text{m}^2$) consists of $0.20\\,\\text{m}$ firebrick ($k_1 = 1.20\\,\\text{W m}^{-1}\\text{K}^{-1}$) bonded to $0.10\\,\\text{m}$ mineral wool insulation ($k_2 = 0.040\\,\\text{W m}^{-1}\\text{K}^{-1}$). Inner face is $850\\,^\\circ\\text{C}$, outer face is $50\\,^\\circ\\text{C}$. Find (a) steady-state heat loss $H$, and (b) brick–insulation interface temperature $T_i$.

**Solution:**
- **(a)** Thermal resistances:
  - $R_1 = \\dfrac{0.20}{1.20(12.0)} = 0.01389\\,\\text{K W}^{-1}$
  - $R_2 = \\dfrac{0.10}{0.040(12.0)} = 0.20833\\,\\text{K W}^{-1}$ *(94% of total resistance!)*
  - $R_{\\text{tot}} = 0.22222\\,\\text{K W}^{-1}$
  $$H = \\frac{850 - 50}{0.22222} = \\mathbf{3600\\,\\text{W}} = 3.60\\,\\text{kW}$$
- **(b)** Interface temperature using brick layer:
  $$T_i = 850 - H R_1 = 850 - (3600)(0.01389) = 850 - 50.0 = \\mathbf{800\\,^\\circ\\text{C}}$$

### Worked Example 2 — Stefan–Boltzmann Net Radiation & Wien Peak
**Problem:** A spherical tungsten filament ($r = 0.050\\,\\text{mm}, L = 0.40\\,\\text{m}$, $e = 0.35$) operates at $T = 2800\\,\\text{K}$ in a $300\\,\\text{K}$ bulb. Find (a) net radiated power and (b) peak emission wavelength $\\lambda_{\\max}$.

**Solution:**
- Surface area: $A = 2\\pi r L = 2\\pi(5.0\\times 10^{-5})(0.40) = 1.257\\times 10^{-4}\\,\\text{m}^2$.
- **(a)** $T^4 - T_0^4 = (2800)^4 - (300)^4 = 6.147\\times 10^{13} - 8.1\\times 10^9 \\approx 6.146\\times 10^{13}\\,\\text{K}^4$.
  $$P_{\\text{net}} = (0.35)(5.67\\times 10^{-8})(1.257\\times 10^{-4})(6.146\\times 10^{13}) = \\mathbf{153\\,\\text{W}}$$
- **(b)** Wien peak: $\\lambda_{\\max} = \\dfrac{2.898\\times 10^{-3}}{2800} = \\mathbf{1.035\\,\\mu\\text{m}}$ (near-IR — explains why incandescent bulbs waste $\\sim 90\\%$ of electricity as heat!).

## 3. Common Mistakes & Exam Traps
1. **Putting Celsius in $T^4 - T_0^4$:** Stefan–Boltzmann and Wien’s law **REQUIRE Kelvin**!
2. **Thinking $(T - T_0)^4 = T^4 - T_0^4$:** Completely FALSE mathematically — raise each $T$ to the 4th power separately!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A blackbody emits peak radiation at $500\\,\\text{nm}$ (green). Estimate its surface temperature.
   - *Solution:* $T = 2.898\\times 10^{-3} / (5.00\\times 10^{-7}) = \\mathbf{5800\\,\\text{K}}$ (approximate temperature of the Sun!).`,
    keyEquations: [
      { label: 'Fourier’s Law', expression: 'H = \\frac{kA\\Delta T}{L} = \\frac{\\Delta T}{R_{\\text{th}}}' },
      { label: 'Stefan–Boltzmann Law', expression: 'P_{\\text{net}} = e\\sigma A(T^4 - T_0^4)' },
      { label: 'Wien’s Displacement Law', expression: '\\lambda_{\\max} T = 2.898\\times 10^{-3}\\,\\text{m K}' },
    ],
    examTips: [
      'Thermal resistance circuits behave identically to electrical resistors: series adds $R$, parallel adds $1/R$!',
      'Always convert $T$ to Kelvin BEFORE raising to the 4th power in radiation problems.',
    ],
  },

  'phy103-t07': {
    estimatedMinutes: 55,
    objectives: [
      'Derive ideal gas pressure $P = \\frac{1}{3}\\rho\\overline{c^2}$ from molecular wall collisions.',
      'Calculate and distinguish most probable ($v_p$), average ($\\bar{v}$), and rms ($v_{\\text{rms}}$) speeds from Maxwell–Boltzmann theory.',
      'Apply equipartition of energy ($\\frac{1}{2}k_B T$ per quadratic degree of freedom) and mean free path ($\\lambda$).',
    ],
    fullNoteMarkdown: `## 1. Microscopic Pressure, Speeds & Equipartition
From elastic wall collisions in a cubic box of side $L$:
$$P = \\frac{1}{3}\\frac{Nm}{V}\\overline{v^2} = \\frac{1}{3}\\rho\\,v_{\\text{rms}}^2 \\implies \\bar{E}_{\\text{trans}} = \\frac{3}{2}k_B T$$
where Boltzmann’s constant $k_B = R/N_A = 1.381 \\times 10^{-23}\\,\\text{J K}^{-1}$.

### Three Characteristic Speeds ($M$ in **$\\text{kg mol}^{-1}$**)
| Speed | Formula | Ratio |
| :--- | :---: | :---: |
| **Most probable ($v_p$)** | $\\sqrt{\\dfrac{2RT}{M}}$ | $1.000$ |
| **Mean / Average ($\\bar{v}$)** | $\\sqrt{\\dfrac{8RT}{\\pi M}}$ | $1.128$ |
| **Root-mean-square ($v_{\\text{rms}}$)** | $\\sqrt{\\dfrac{3RT}{M}}$ | $1.225$ |

**Equipartition Theorem:** each active quadratic degree of freedom ($f$) contributes $\\frac{1}{2}RT$ to $C_v$, so **$C_v = \\frac{f}{2}R$**, **$C_p = \\frac{f+2}{2}R$**, **$\\gamma = 1 + \\frac{2}{f}$**. (Monatomic: $f=3$; diatomic room-$T$: $f=5$; non-linear polyatomic: $f=6$.)

**Mean Free Path:** $\\lambda = \\dfrac{1}{\\sqrt{2}\\,\\pi d^2 n_v} = \\dfrac{k_B T}{\\sqrt{2}\\,\\pi d^2 P}$ ($n_v = N/V$).

## 2. Worked Examples

### Worked Example 1 — Speed Hierarchy & Escape Condition for Planetary Atmospheres
**Problem:** At $300\\,\\text{K}$, compute $v_p, \\bar{v}, v_{\\text{rms}}$ for $\\ce{H2}$ ($M = 2.016\\times 10^{-3}\\,\\text{kg mol}^{-1}$) and $\\ce{N2}$ ($28.01\\times 10^{-3}$). Explain why Earth holds $\\ce{N2}$ easily yet loses $\\ce{H2}$ to space ($v_{\\text{esc}} = 11.2\\,\\text{km s}^{-1}$).

**Solution:**
- **$\\ce{H2}$:**
  - $v_p = \\sqrt{\\dfrac{2(8.314)(300)}{0.002016}} = \\mathbf{1573\\,\\text{m s}^{-1}}$
  - $\\bar{v} = 1.128(1573) = \\mathbf{1775\\,\\text{m s}^{-1}}$
  - $v_{\\text{rms}} = 1.225(1573) = \\mathbf{1927\\,\\text{m s}^{-1}}$ *(about $1/6$ of $v_{\\text{esc}}$!)*
- **$\\ce{N2}$** (factor $\\sqrt{2.016/28.01} = 0.268$ smaller):
  - $v_{\\text{rms}} = 0.268(1927) = \\mathbf{517\\,\\text{m s}^{-1}}$ *(less than $1/21$ of $v_{\\text{esc}}$!)*
Over geological time, the high-velocity Maxwell–Boltzmann tail of $\\ce{H2}$ regularly exceeds $11.2\\,\\text{km s}^{-1}$ and escapes to space, whereas the fraction of $\\ce{N2}$ above $v_{\\text{esc}}$ is essentially zero!

### Worked Example 2 — Mean Free Path of Nitrogen at STP
**Problem:** Estimate the mean free path $\\lambda$ and collision frequency $Z = \\bar{v}/\\lambda$ of $\\ce{N2}$ molecules (collision diameter $d = 3.7\\times 10^{-10}\\,\\text{m}$) at $300\\,\\text{K}$ and $1.013\\times 10^5\\,\\text{Pa}$.

**Solution:**
$$\\lambda = \\frac{(1.381\\times 10^{-23})(300)}{\\sqrt{2}\\,\\pi (3.7\\times 10^{-10})^2 (1.013\\times 10^5)} = \\frac{4.143\\times 10^{-21}}{6.16\\times 10^{-14}} = \\mathbf{6.7 \\times 10^{-8}\\,\\text{m}} = 67\\,\\text{nm}$$
With $\\bar{v} = 0.921(517) = 476\\,\\text{m s}^{-1}$: $Z = 476 / (6.7\\times 10^{-8}) = \\mathbf{7.1 \\times 10^9\\,\\text{collisions s}^{-1}}$!

## 3. Common Mistakes & Exam Traps
1. **Confusing $v_{\\text{rms}}$ with $\\bar{v}$:** $v_{\\text{rms}} > \\bar{v} > v_p$ **always** ($\\sqrt{3} : \\sqrt{8/\\pi} : \\sqrt{2}$).
2. **Using molar mass in $\\text{g mol}^{-1}$** instead of $\\text{kg mol}^{-1}$ inside $\\sqrt{3RT/M}$.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A rigid container holds $2.0\\,\\text{mol}$ of $\\ce{He}$ ($f=3$) and $1.0\\,\\text{mol}$ of $\\ce{N2}$ ($f=5$). Find mixture $C_v$ and $\\gamma$.
   - *Solution:* $C_v = \\dfrac{2(\\frac{3}{2}R) + 1(\\frac{5}{2}R)}{3} = \\frac{11}{6}R$; $C_p = C_v + R = \\frac{17}{6}R$; $\\gamma = \\mathbf{17/11 = 1.545}$.`,
    keyEquations: [
      { label: 'Kinetic Pressure', expression: 'P = \\frac{1}{3}\\rho v_{\\text{rms}}^2' },
      { label: 'Speed Hierarchy', expression: 'v_p = \\sqrt{\\frac{2RT}{M}}, \\; \\bar{v} = \\sqrt{\\frac{8RT}{\\pi M}}, \\; v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}' },
      { label: 'Mean Free Path', expression: '\\lambda = \\frac{k_B T}{\\sqrt{2}\\,\\pi d^2 P}' },
    ],
    examTips: [
      'Memorise the exact speed ordering $v_p < \\bar{v} < v_{\\text{rms}}$ ("2, 2.55, 3" under the square root!).',
      'At room temperature, diatomic gases have $f=5$ (3 translational + 2 rotational); vibrational modes freeze out until high $T$.',
    ],
  },
};
