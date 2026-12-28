import type { DeepTopicNote } from './mth101_part1';

export const PHY103_DEEP_PART2: Record<string, DeepTopicNote> = {
  'phy103-t08': {
    estimatedMinutes: 45,
    objectives: [
      'Apply Boyle’s, Charles’s, Pressure, Combined, and Ideal Gas laws ($PV = nRT = Nk_B T$) across multi-chamber and thermal processes.',
      'Explain gas-law isotherm, isobar, and isochore graphs on $P$–$V$, $V$–$T$, and $P$–$T$ diagrams.',
      'Identify compressibility factor $Z = PV/(nRT)$ and physical meaning of van der Waals deviations.',
    ],
    fullNoteMarkdown: `## 1. Empirical Gas Laws & Ideal Equation of State
$$PV = nRT = \\frac{m}{M}RT = Nk_B T \\quad (T \\text{ strictly in Kelvin!})$$
- **Boyle’s ($T$ const):** $P_1 V_1 = P_2 V_2$ (hyperbolae on $P$–$V$).
- **Charles’s ($P$ const):** $V_1/T_1 = V_2/T_2$ (straight lines crossing $T = -273.15\\,^\\circ\\text{C}$).
- **Gay-Lussac’s / Pressure ($V$ const):** $P_1/T_1 = P_2/T_2$.
- **Compressibility factor:** $Z = \\dfrac{PV}{nRT}$ ($Z = 1$ ideal; $Z < 1$ attractive forces dominate; $Z > 1$ finite molecular volume dominates).

## 2. Worked Examples

### Worked Example 1 — Submerged Air Bubble Rising from a Lakebed
**Problem:** An air bubble of radius $r_1 = 2.0\\,\\text{mm}$ detaches from a lakebed $h = 25.0\\,\\text{m}$ deep ($T_1 = 7.0\\,^\\circ\\text{C}$) and rises to the surface ($T_2 = 27.0\\,^\\circ\\text{C}$, $P_{\\text{atm}} = 101.3\\,\\text{kPa}$). Find the bubble’s radius just beneath the surface.

**Solution:**
- Pressure at depth: $P_1 = P_{\\text{atm}} + \\rho gh = 101.3 + (1.000)(9.81)(25.0) = 346.6\\,\\text{kPa}$.
- Temperatures: $T_1 = 280.15\\,\\text{K}$, $T_2 = 300.15\\,\\text{K}$.
- Since $V \\propto r^3$:
  $$\\frac{r_2^3}{r_1^3} = \\frac{P_1}{P_2}\\cdot\\frac{T_2}{T_1} = \\frac{346.6}{101.3}\\cdot\\frac{300.15}{280.15} = 3.4215 \\times 1.0714 = 3.666$$
  $$r_2 = 2.0\\,(3.666)^{1/3} = 2.0(1.542) = \\mathbf{3.08\\,\\text{mm}}$$

### Worked Example 2 — Gas Leakage / Mass Flow from a Steel Cylinder
**Problem:** A $40.0\\,\\text{L}$ oxygen tank ($M = 32.0\\,\\text{g mol}^{-1}$) reads $120\\,\\text{atm}$ at $27\\,^\\circ\\text{C}$. After hospital use, the pressure drops to $80\\,\\text{atm}$ at $17\\,^\\circ\\text{C}$. Find the mass of $\\ce{O2}$ used.

**Solution:**
$$n_1 = \\frac{(120)(40.0)}{(0.08206)(300.15)} = 194.9\\,\\text{mol}, \\qquad n_2 = \\frac{(80)(40.0)}{(0.08206)(290.15)} = 134.4\\,\\text{mol}$$
$$\\Delta m = (194.9 - 134.4)(0.0320) = \\mathbf{1.94\\,\\text{kg}}$$

## 3. Common Mistakes & Exam Traps
1. **Using gauge pressure instead of absolute pressure:** $P_{\\text{abs}} = P_{\\text{gauge}} + P_{\\text{atm}}$!
2. **Forgetting $V \\propto r^3$** for spherical bubbles or balloons.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A tire is inflated to $220\\,\\text{kPa}$ **gauge** at $15\\,^\\circ\\text{C}$ ($P_{\\text{atm}}=101\\,\\text{kPa}$). Find the new gauge pressure at $45\\,^\\circ\\text{C}$ (constant volume).
   - *Solution:* $P_2 = 321(318.15/288.15) = 354.4\\,\\text{kPa abs} \\implies \\mathbf{253\\,\\text{kPa gauge}}$.`,
    keyEquations: [
      { label: 'Combined Gas Law', expression: '\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}' },
      { label: 'Absolute Pressure', expression: 'P_{\\text{abs}} = P_{\\text{gauge}} + P_{\\text{atm}}' },
    ],
    examTips: [
      'Always convert BOTH pressure to absolute ($+P_{\\text{atm}}$) and temperature to Kelvin ($+273.15$) before invoking any gas law.',
    ],
  },

  'phy103-t09': {
    estimatedMinutes: 45,
    objectives: [
      'Define thermodynamic systems (open, closed, isolated), state variables, path functions, and quasi-static equilibrium.',
      'Calculate boundary work $W = \\int P\\,dV$ across isobaric, isochoric, isothermal, adiabatic, and polytropic ($PV^n = C$) processes.',
    ],
    fullNoteMarkdown: `## 1. Fundamental Thermodynamic Process Matrix
**Physics sign convention:** $W = +\\int_{V_1}^{V_2} P\\,dV$ is work done **BY** the gas (positive during expansion!).

| Process | Constant | $P$–$V$ Law | Work Done BY Gas ($W$) | Heat ($Q$) |
| :--- | :---: | :---: | :---: | :---: |
| **Isobaric** | $P$ | $V/T = C$ | $P(V_2 - V_1) = nR\\Delta T$ | $nC_p\\Delta T$ |
| **Isochoric** | $V$ | $P/T = C$ | **$0$** | $nC_v\\Delta T$ |
| **Isothermal** | $T$ | $PV = C$ | $nRT\\ln(V_2/V_1)$ | $W$ ($\\Delta U = 0$) |
| **Adiabatic** | $Q = 0$ | $PV^\\gamma = C$ | $\\dfrac{P_1 V_1 - P_2 V_2}{\\gamma - 1}$ | **$0$** |
| **Polytropic** | — | $PV^n = C$ | $\\dfrac{P_1 V_1 - P_2 V_2}{n - 1}$ | $\\Delta U + W$ |

## 2. Worked Examples

### Worked Example 1 — Work Along a Cyclic $P$–$V$ Loop
**Problem:** One mole of a monatomic ideal gas ($C_v = \\frac{3}{2}R$) completes cycle $A \\to B \\to C \\to A$:
- $A$: $(P_0, V_0)$ with $P_0 = 200\\,\\text{kPa}, V_0 = 0.010\\,\\text{m}^3$;
- $A \\to B$: isobaric expansion to $3V_0$;
- $B \\to C$: isochoric cooling back to $P_0/2$;
- $C \\to A$: linear path back to $A$? Wait: make it a rectangle: $C$ at $(P_0/2, 3V_0) \\to D$ at $(P_0/2, V_0) \\to A$ at $(P_0, V_0)$!
Find the **net work per cycle** and **thermal efficiency $\\eta = W_{\\text{net}}/Q_{\\text{in}}$**.

**Solution:**
1. Area inside clockwise rectangle:
   $$W_{\\text{net}} = \\Delta P \\cdot \\Delta V = (P_0 - 0.5P_0)(3V_0 - V_0) = (100\\times 10^3)(0.020) = \\mathbf{+2000\\,\\text{J}}$$
2. Heat **IN** ($Q > 0$ only along $D \\to A$ and $A \\to B$!):
   - $D \\to A$ (isochoric heating): $Q_{DA} = \\frac{3}{2}V_0\\Delta P = \\frac{3}{2}(0.010)(100\\times 10^3) = 1500\\,\\text{J}$
   - $A \\to B$ (isobaric heating): $Q_{AB} = \\frac{5}{2}P_0\\Delta V = \\frac{5}{2}(200\\times 10^3)(0.020) = 10{,}000\\,\\text{J}$
   - Total $Q_{\\text{in}} = 11{,}500\\,\\text{J}$.
3. **Efficiency:** $\\eta = \\dfrac{2000}{11{,}500} = \\mathbf{17.4\\%}$.

## 3. Common Mistakes & Exam Traps
1. **Mixing chemistry and physics sign conventions for $W$:** In PHY 103, **expansion work by the gas is POSITIVE**, so $\\Delta U = Q - W$!
2. **Using $nRT\\ln(V_2/V_1)$ on an isobaric or adiabatic path:** Strictly for **isothermal** reversible processes!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Compare the slope of an adiabatic vs. an isotherm through the same point $(P, V)$ on a $P$–$V$ diagram.
   - *Solution:* Isotherm: $dP/dV = -P/V$. Adiabat: $dP/dV = -\\gamma(P/V)$. Since $\\gamma > 1$, the **adiabat is steeper by factor $\\gamma$**!`,
    keyEquations: [
      { label: 'Boundary Work', expression: 'W = \\int_{V_1}^{V_2} P\\,dV' },
      { label: 'Adiabatic Law', expression: 'PV^\\gamma = \\text{const}, \\quad TV^{\\gamma - 1} = \\text{const}' },
    ],
    examTips: [
      'Clockwise cycle on a $P$–$V$ diagram = **heat engine** ($W_{\\text{net}} > 0$); counterclockwise = **refrigerator/heat pump** ($W_{\\text{net}} < 0$).',
      'Always compute $Q_{\\text{in}}$ by summing **only the positive-$Q$ legs** of the cycle!',
    ],
  },

  'phy103-t10': {
    estimatedMinutes: 55,
    objectives: [
      'State and apply the First Law of Thermodynamics ($Q = \\Delta U + W$ or $\\Delta U = Q - W$) consistently.',
      'Solve multi-step adiabatic + isothermal + isobaric expansion/compression problems for ideal gases.',
      'Differentiate $dU = nC_v\\,dT$ (always true for ideal gases!) from $dQ$.',
    ],
    fullNoteMarkdown: `## 1. The First Law & Universal Ideal Gas Internal Energy
$$Q = \\Delta U + W \\quad \\Longleftrightarrow \\quad \\Delta U = Q - W$$
- $U$ is a **state function**: for ANY ideal gas on **ANY path** (even irreversible!), **$\\Delta U = nC_v\\Delta T$**!
- Free expansion into vacuum (Joule expansion): $Q = 0, W = 0 \\implies \\Delta U = 0 \\implies T_f = T_i$.
- Reversible adiabatic process: $Q = 0 \\implies W = -\\Delta U = -nC_v\\Delta T = \\dfrac{P_1 V_1 - P_2 V_2}{\\gamma - 1}$.

## 2. Worked Examples

### Worked Example 1 — Diesel-Engine Adiabatic Compression
**Problem:** Air ($\\gamma = 1.40, C_v = \\frac{5}{2}R$, $n = 0.040\\,\\text{mol}$) enters a diesel cylinder at $P_1 = 1.00\\,\\text{atm}, T_1 = 300\\,\\text{K}$ and undergoes reversible adiabatic compression with compression ratio $r = V_1/V_2 = 16.0$. Find (a) final temperature $T_2$, (b) final pressure $P_2$, and (c) work done **on** the gas ($-W$).

**Solution:**
- **(a)** $T_2 = T_1 (V_1/V_2)^{\\gamma - 1} = 300 (16.0)^{0.40} = 300(3.0314) = \\mathbf{909.4\\,\\text{K}}$ ($636\\,^\\circ\\text{C}$ — hot enough to auto-ignite injected diesel without spark plugs!).
- **(b)** $P_2 = P_1 (V_1/V_2)^\\gamma = 1.00 (16.0)^{1.40} = \\mathbf{48.5\\,\\text{atm}}$.
- **(c)** Since $Q = 0$:
  $$W_{\\text{by}} = -nC_v(T_2 - T_1) = -(0.040)(20.785)(909.4 - 300) = \\mathbf{-506.7\\,\\text{J}}$$
  Work done **on** the gas $= \\mathbf{+506.7\\,\\text{J}}$.

### Worked Example 2 — Comparing Isothermal vs. Adiabatic Expansion
**Problem:** $2.00\\,\\text{mol}$ of monatomic gas ($\\gamma = 5/3$) expands from $V_1 = 10.0\\,\\text{L}, T_1 = 400\\,\\text{K}$ to $V_2 = 30.0\\,\\text{L}$. Find $W, Q, \\Delta U$ for (a) isothermal, and (b) adiabatic expansion.

**Solution:**
- **(a) Isothermal:** $\\Delta U = 0$; $W = Q = nRT\\ln(3) = 2(8.314)(400)(1.0986) = \\mathbf{+7.31\\,\\text{kJ}}$.
- **(b) Adiabatic:** $T_2 = 400(1/3)^{2/3} = 400(0.4807) = 192.3\\,\\text{K}$.
  $Q = 0$; $\\Delta U = 2(\\frac{3}{2})(8.314)(192.3 - 400) = \\mathbf{-5.18\\,\\text{kJ}}$; $W = -\\Delta U = \\mathbf{+5.18\\,\\text{kJ}}$ *(less work than isothermal because $P$ falls faster!)*.

## 3. Common Mistakes & Exam Traps
1. **Using $C_p$ inside $\\Delta U$:** $\\Delta U$ is **ALWAYS $nC_v\\Delta T$** (even during an isobaric process!).
2. **Swapping $V_1/V_2$ inside $TV^{\\gamma-1} = C$:** Compression ($V_2 < V_1$) must make $T$ **rise**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A gas absorbs $800\\,\\text{J}$ of heat while expanding isobarically at $200\\,\\text{kPa}$ from $2.0\\,\\text{L}$ to $4.5\\,\\text{L}$. Find $\\Delta U$.
   - *Solution:* $W = (200\\times 10^3)(2.5\\times 10^{-3}) = 500\\,\\text{J} \\implies \\Delta U = 800 - 500 = \\mathbf{+300\\,\\text{J}}$.`,
    keyEquations: [
      { label: 'First Law (Physics)', expression: 'Q = \\Delta U + W' },
      { label: 'Ideal Gas Internal Energy', expression: '\\Delta U = nC_v\\Delta T \\; (\\text{all paths!})' },
      { label: 'Adiabatic Work', expression: 'W = \\frac{P_1 V_1 - P_2 V_2}{\\gamma - 1}' },
    ],
    examTips: [
      'For ANY ideal gas cycle, $\\Delta U_{\\text{cycle}} = 0$, so $Q_{\\text{net}} = W_{\\text{net}}$ provides an instant cross-check.',
      'Check adiabatic direction intuitively: compression heats the gas, expansion cools it.',
    ],
  },

  'phy103-t11': {
    estimatedMinutes: 55,
    objectives: [
      'State Kelvin–Planck and Clausius formulations of the Second Law and prove their equivalence.',
      'Calculate thermal efficiency of heat engines, Carnot limit ($\\eta_C = 1 - T_c/T_h$), and COP of refrigerators and heat pumps.',
      'Analyse real vs. ideal cycles (Carnot, Otto, Diesel) quantitatively.',
    ],
    fullNoteMarkdown: `## 1. Heat Engines, Refrigerators & Carnot Limit
- **Kelvin–Planck Statement:** No cyclic heat engine can convert $100\\%$ of absorbed heat $Q_h$ into work $W$ (must reject $Q_c > 0$ to a cold reservoir).
- **Clausius Statement:** Heat cannot spontaneously flow from a colder body to a hotter body without external work input.
- **Performance Metrics** *(temperatures strictly in **Kelvin**!)*:
  - Heat engine efficiency: $\\eta = \\dfrac{W}{Q_h} = 1 - \\dfrac{Q_c}{Q_h} \\le \\eta_{\\text{Carnot}} = 1 - \\dfrac{T_c}{T_h}$
  - Refrigerator COP: $\\text{COP}_{\\text{ref}} = \\dfrac{Q_c}{W} \\le \\dfrac{T_c}{T_h - T_c}$
  - Heat pump COP: $\\text{COP}_{\\text{HP}} = \\dfrac{Q_h}{W} = \\text{COP}_{\\text{ref}} + 1 \\le \\dfrac{T_h}{T_h - T_c}$
- **Otto Cycle (spark-ignition petrol engine):** $\\eta_{\\text{Otto}} = 1 - \\dfrac{1}{r^{\\gamma - 1}}$.

## 2. Worked Examples

### Worked Example 1 — Power Plant Carnot Bound & Cooling Water Flow
**Problem:** A steam power plant takes heat at $T_h = 540\\,^\\circ\\text{C}$ and rejects waste heat to a river at $T_c = 25\\,^\\circ\\text{C}$, producing $600\\,\\text{MW}$ of electrical power at **65% of the Carnot efficiency**. Calculate: (a) Carnot limit and actual efficiency; (b) heat input $Q_h$ and rejected heat $Q_c$ per second; (c) river water temperature rise if flow rate is $2.5\\times 10^4\\,\\text{kg s}^{-1}$.

**Solution:**
- **(a)** $T_h = 813.15\\,\\text{K}$, $T_c = 298.15\\,\\text{K}$:
  $$\\eta_C = 1 - \\frac{298.15}{813.15} = \\mathbf{63.3\\%}, \\qquad \\eta_{\\text{actual}} = 0.65(0.633) = \\mathbf{41.2\\%}$$
- **(b)** Heat input and waste rejection:
  $$\\dot{Q}_h = \\frac{600}{0.4117} = \\mathbf{1457\\,\\text{MW}}, \\qquad \\dot{Q}_c = 1457 - 600 = \\mathbf{857\\,\\text{MW}}$$
- **(c)** River thermal pollution:
  $$\\Delta T = \\frac{857\\times 10^6}{(2.5\\times 10^4)(4186)} = \\mathbf{8.19\\,^\\circ\\text{C}}$$

### Worked Example 2 — Ideal Refrigerator vs. Heat Pump
**Problem:** A kitchen freezer maintains $-18\\,^\\circ\\text{C}$ ($255\\,\\text{K}$) in a $27\\,^\\circ\\text{C}$ ($300\\,\\text{K}$) room at **40% of ideal Carnot COP**. How much electrical power is required to remove $450\\,\\text{W}$ from the freezer?

**Solution:**
$$\\text{COP}_C = \\frac{255}{300 - 255} = 5.67, \\qquad \\text{COP}_{\\text{act}} = 0.40(5.67) = 2.27$$
$$P = \\frac{\\dot{Q}_c}{\\text{COP}_{\\text{act}}} = \\frac{450}{2.27} = \\mathbf{198\\,\\text{W}}$$

## 3. Common Mistakes & Exam Traps
1. **Using Celsius in $\\eta_C = 1 - T_c/T_h$:** Always convert to **Kelvin**!
2. **Thinking COP cannot exceed $1.0$:** Heat pumps routinely achieve $\\text{COP} = 3 - 5$ (moving thermal energy rather than violating conservation!).

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A petrol engine has compression ratio $r = 9.0$ ($\\gamma = 1.40$). Find its ideal Otto efficiency.
   - *Solution:* $\\eta = 1 - 9^{-0.40} = 1 - 0.415 = \\mathbf{58.5\\%}$.`,
    keyEquations: [
      { label: 'Carnot Efficiency', expression: '\\eta_C = 1 - \\frac{T_c}{T_h}' },
      { label: 'Refrigerator / Heat Pump COP', expression: '\\text{COP}_R = \\frac{Q_c}{W}, \\quad \\text{COP}_{\\text{HP}} = \\frac{Q_h}{W}' },
      { label: 'Otto Cycle Efficiency', expression: '\\eta_{\\text{Otto}} = 1 - \\frac{1}{r^{\\gamma-1}}' },
    ],
    examTips: [
      'Lowering $T_c$ increases Carnot efficiency slightly more than raising $T_h$ by the same number of Kelvin — verify by differentiating $\\eta_C$!',
    ],
  },

  'phy103-t12': {
    estimatedMinutes: 50,
    objectives: [
      'Compute entropy changes ($\\Delta S = \\int dQ_{\\text{rev}}/T$) for heating, phase changes, isothermal/ideal-gas processes, and thermal mixing.',
      'Prove $\\Delta S_{\\text{univ}} > 0$ for irreversible spontaneous processes (heat conduction, free expansion, mixing).',
      'Relate macroscopic entropy to statistical multiplicity via Boltzmann’s equation $S = k_B \\ln\\Omega$.',
    ],
    fullNoteMarkdown: `## 1. Macroscopic & Statistical Entropy
$$\\Delta S = \\int_i^f \\frac{dQ_{\\text{rev}}}{T}, \\qquad S = k_B\\ln\\Omega$$
- **Constant-$T$ phase change:** $\\Delta S = \\pm \\dfrac{mL}{T}$.
- **Heating/cooling at constant $c$:** $\\Delta S = mc\\ln\\!\\left(\\dfrac{T_f}{T_i}\\right)$.
- **Ideal gas (general path!):** $\\Delta S = nC_v\\ln\\!\\left(\\dfrac{T_2}{T_1}\\right) + nR\\ln\\!\\left(\\dfrac{V_2}{V_1}\\right) = nC_p\\ln\\!\\left(\\dfrac{T_2}{T_1}\\right) - nR\\ln\\!\\left(\\dfrac{P_2}{P_1}\\right)$.
- **Second Law (Entropy form):** $\\Delta S_{\\text{univ}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} \\ge 0$ ($=$ only for reversible cycles!).

## 2. Worked Examples

### Worked Example 1 — Irreversible Thermal Mixing of Water
**Problem:** $2.00\\,\\text{kg}$ of water at $80.0\\,^\\circ\\text{C}$ ($353.15\\,\\text{K}$) mixes adiabatically with $2.00\\,\\text{kg}$ of water at $20.0\\,^\\circ\\text{C}$ ($293.15\\,\\text{K}$). Find $T_f$ and $\\Delta S_{\\text{univ}}$, proving irreversibility.

**Solution:**
- Equal masses $\\implies T_f = 50.0\\,^\\circ\\text{C} = 323.15\\,\\text{K}$.
- Hot water: $\\Delta S_h = (2.00)(4186)\\ln\\!\\left(\\dfrac{323.15}{353.15}\\right) = 8372(-0.08878) = -743.3\\,\\text{J K}^{-1}$.
- Cold water: $\\Delta S_c = (2.00)(4186)\\ln\\!\\left(\\dfrac{323.15}{293.15}\\right) = 8372(+0.09743) = +815.7\\,\\text{J K}^{-1}$.
- Total: **$\\mathbf{\\Delta S_{\\text{univ}} = +815.7 - 743.3 = +72.4\\,\\text{J K}^{-1} > 0}$** *(irreversible! Notice lost work $= T_0\\Delta S_{\\text{univ}}$.)*.

### Worked Example 2 — Entropy Change in Free Expansion into Vacuum
**Problem:** $1.50\\,\\text{mol}$ of an ideal gas expands freely into an evacuated chamber, tripling its volume ($V_2 = 3V_1$). Find $\\Delta S_{\\text{sys}}, \\Delta S_{\\text{surr}}, \\Delta S_{\\text{univ}}$.

**Solution:**
Although $Q = 0$ on the *irreversible* path, entropy is a **state function** — evaluate along a *reversible isotherm* connecting the exact same states ($T_2 = T_1$):
$$\\Delta S_{\\text{sys}} = nR\\ln\\!\\left(\\frac{V_2}{V_1}\\right) = 1.50(8.314)\\ln 3 = \\mathbf{+13.70\\,\\text{J K}^{-1}}$$
$$\\Delta S_{\\text{surr}} = 0 \\implies \\Delta S_{\\text{univ}} = \\mathbf{+13.70\\,\\text{J K}^{-1} > 0}$$

## 3. Common Mistakes & Exam Traps
1. **Writing $\\Delta S = 0$ for an irreversible adiabatic process:** $\\Delta S = 0$ holds ONLY for **reversible** adiabatic (*isentropic*) processes!
2. **Putting Celsius inside $\\ln(T_2/T_1)$:** Always use **Kelvin**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Compute $\\Delta S$ when $500\\,\\text{g}$ of ice melts reversibly at $0\\,^\\circ\\text{C}$.
   - *Solution:* $\\Delta S = (0.500)(334{,}000)/273.15 = \\mathbf{+611.4\\,\\text{J K}^{-1}}$.`,
    keyEquations: [
      { label: 'Entropy Definition', expression: '\\Delta S = \\int \\frac{dQ_{\\text{rev}}}{T}' },
      { label: 'Ideal Gas Entropy', expression: '\\Delta S = nC_v\\ln\\frac{T_2}{T_1} + nR\\ln\\frac{V_2}{V_1}' },
      { label: 'Boltzmann Entropy', expression: 'S = k_B\\ln\\Omega' },
    ],
    examTips: [
      'Because $S$ is a state function, replace any irreversible process with a reversible path sharing the exact same endpoints to compute $\\Delta S$!',
    ],
  },

  'phy103-t13': {
    estimatedMinutes: 50,
    objectives: [
      'Apply SHM kinematics, phasor diagrams, and energy partition to oscillators in thermal and acoustic systems.',
      'Combine springs in series ($1/k_{\\text{eq}} = \\sum 1/k_i$) and parallel ($k_{\\text{eq}} = \\sum k_i$) and solve LC electrical analogues.',
      'Analyse lightly damped ($A(t) = A_0 e^{-bt/(2m)}$) and driven resonance behaviour.',
    ],
    fullNoteMarkdown: `## 1. Oscillators, Spring Combinations & Damping
- **Parallel springs:** $k_{\\text{eq}} = k_1 + k_2$ (stiffer, higher frequency).
- **Series springs:** $\\dfrac{1}{k_{\\text{eq}}} = \\dfrac{1}{k_1} + \\dfrac{1}{k_2}$ (softer, lower frequency).
- **Electrical LC analogue:** $L\\ddot{q} + \\dfrac{q}{C} = 0 \\implies \\omega = \\dfrac{1}{\\sqrt{LC}}$ ($L \\leftrightarrow m$, $1/C \\leftrightarrow k$, $q \\leftrightarrow x$, $I \\leftrightarrow v$).
- **Underdamped oscillation:** $x(t) = A_0 e^{-\\gamma t}\\cos(\\omega' t + \\phi)$, where $\\gamma = b/(2m)$ and $\\omega' = \\sqrt{\\omega_0^2 - \\gamma^2}$.

## 2. Worked Examples

### Worked Example 1 — Series/Parallel Spring Combination & Energy
**Problem:** A $2.0\\,\\text{kg}$ mass hangs between two vertical springs: $k_1 = 150\\,\\text{N m}^{-1}$ (ceiling) and $k_2 = 250\\,\\text{N m}^{-1}$ (floor), both stretched/compressed together. If displaced $6.0\\,\\text{cm}$ from equilibrium, find (a) $k_{\\text{eq}}$, (b) frequency $f$, and (c) max speed and acceleration.

**Solution:**
- **(a)** Both springs act in **parallel** (same displacement $x$, both push/pull back toward equilibrium): $k_{\\text{eq}} = 150 + 250 = \\mathbf{400\\,\\text{N m}^{-1}}$.
- **(b)** $\\omega = \\sqrt{400/2.0} = 14.14\\,\\text{rad s}^{-1} \\implies f = \\omega/(2\\pi) = \\mathbf{2.25\\,\\text{Hz}}$.
- **(c)** $v_{\\max} = A\\omega = 0.060(14.14) = \\mathbf{0.849\\,\\text{m s}^{-1}}$; $a_{\\max} = A\\omega^2 = 0.060(200) = \\mathbf{12.0\\,\\text{m s}^{-2}}$.

### Worked Example 2 — Damped Oscillator Half-Life & Quality Factor $Q$
**Problem:** A damped oscillator loses $50\\%$ of its **amplitude** in $20.0\\,\\text{s}$ ($f_0 = 2.00\\,\\text{Hz}$). Find the damping parameter $\\gamma$, the energy decay time, and the quality factor $Q = \\omega_0/(2\\gamma)$.

**Solution:**
- $e^{-20\\gamma} = 0.50 \\implies \\gamma = \\dfrac{\\ln 2}{20.0} = \\mathbf{0.03466\\,\\text{s}^{-1}}$.
- **Energy** scales as $A^2 \\propto e^{-2\\gamma t}$, so energy halves in **$\\mathbf{10.0\\,\\text{s}}$** (half the amplitude half-life!).
- $\\omega_0 = 4\\pi = 12.57\\,\\text{rad s}^{-1} \\implies Q = \\dfrac{12.57}{2(0.03466)} = \\mathbf{181}$.

## 3. Common Mistakes & Exam Traps
1. **Confusing amplitude decay time with energy decay time:** Energy $\\propto A^2$, so energy decays **twice as fast** ($e^{-2\\gamma t}$)!
2. **Putting springs attached on *opposite* sides of a mass in series:** They act in **parallel**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Two identical springs ($k = 100\\,\\text{N m}^{-1}$) are connected in series with a $1.0\\,\\text{kg}$ block. Find $T$.
   - *Solution:* $k_{\\text{eq}} = 50\\,\\text{N m}^{-1} \\implies T = 2\\pi\\sqrt{1/50} = \\mathbf{0.889\\,\\text{s}}$.`,
    keyEquations: [
      { label: 'Spring Networks', expression: 'k_p = k_1 + k_2, \\quad \\frac{1}{k_s} = \\frac{1}{k_1} + \\frac{1}{k_2}' },
      { label: 'Damped Envelope & Q-Factor', expression: 'A(t) = A_0 e^{-\\gamma t}, \\quad Q = \\frac{\\omega_0}{2\\gamma}' },
    ],
    examTips: [
      'A classic trick: cutting a uniform spring of constant $k$ into two equal halves makes each half **twice as stiff ($2k$)**!',
    ],
  },

  'phy103-t14': {
    estimatedMinutes: 50,
    objectives: [
      'Write and interpret progressive harmonic wave equations $y(x,t) = A\\sin(kx \\mp \\omega t + \\phi)$.',
      'Distinguish wave propagation speed ($v = f\\lambda = \\omega/k$) from maximum transverse particle speed ($A\\omega$).',
      'Calculate energy intensity ($I = \\frac{1}{2}\\rho v \\omega^2 A^2$) and power transmitted on a stretched string ($P = \\frac{1}{2}\\mu v \\omega^2 A^2$).',
    ],
    fullNoteMarkdown: `## 1. The Progressive Wave Equation
A harmonic wave moving along **$+x$** (minus sign) or **$-x$** (plus sign):
$$y(x,t) = A\\sin(kx \\mp \\omega t + \\phi), \\qquad k = \\frac{2\\pi}{\\lambda}, \\quad \\omega = \\frac{2\\pi}{T} = 2\\pi f, \\quad v = \\frac{\\omega}{k} = f\\lambda$$
- Satisfies the **1D classical wave equation:** $\\dfrac{\\partial^2 y}{\\partial x^2} = \\dfrac{1}{v^2}\\dfrac{\\partial^2 y}{\\partial t^2}$.
- **Phase difference** between points separated by $\\Delta x$: $\\Delta\\phi = \\dfrac{2\\pi\\,\\Delta x}{\\lambda}$.
- **Average power on a string:** $P_{\\text{avg}} = \\frac{1}{2}\\mu v \\omega^2 A^2$.

## 2. Worked Examples

### Worked Example 1 — Reading All Parameters From a Wave Equation
**Problem:** A transverse wave on a string ($\\mu = 0.025\\,\\text{kg m}^{-1}$) obeys $y(x,t) = 0.040\\sin(5.0x + 120t + \\pi/4)$ (SI units). Find: (a) direction, $A, \\lambda, f, v$; (b) string tension $F_T$; (c) max transverse particle speed and acceleration; (d) average power carried.

**Solution:**
- **(a)** Sign between $kx$ and $\\omega t$ is **$+$** $\\implies$ travels in **$-x$ direction**!
  - $A = \\mathbf{0.040\\,\\text{m}}$; $\\lambda = 2\\pi/5.0 = \\mathbf{1.257\\,\\text{m}}$; $f = 120/(2\\pi) = \\mathbf{19.1\\,\\text{Hz}}$; $v = \\omega/k = 120/5.0 = \\mathbf{24.0\\,\\text{m s}^{-1}}$.
- **(b)** Since $v = \\sqrt{F_T/\\mu}$: $F_T = \\mu v^2 = 0.025(24.0)^2 = \\mathbf{14.4\\,\\text{N}}$.
- **(c)** $v_{y,\\max} = A\\omega = 0.040(120) = \\mathbf{4.80\\,\\text{m s}^{-1}}$; $a_{y,\\max} = A\\omega^2 = 0.040(14{,}400) = \\mathbf{576\\,\\text{m s}^{-2}}$.
- **(d)** $P = \\frac{1}{2}(0.025)(24.0)(120)^2(0.040)^2 = \\mathbf{6.91\\,\\text{W}}$.

## 3. Common Mistakes & Exam Traps
1. **Reading $kx + \\omega t$ as moving right:** **$+$** moves **LEFT ($-x$)**; **$-$** moves **RIGHT ($+x$)**!
2. **Confusing wave speed $v = \\omega/k$ with particle speed $v_y = \\partial y/\\partial t$.**

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Two points on a $20\\,\\text{Hz}$ wave ($v = 10\\,\\text{m s}^{-1}$) are $12.5\\,\\text{cm}$ apart. Find their phase difference.
   - *Solution:* $\\lambda = 0.50\\,\\text{m}$; $\\Delta\\phi = 2\\pi(0.125/0.50) = \\mathbf{\\pi/2\\,\\text{rad}}$ ($90^\\circ$).`,
    keyEquations: [
      { label: 'Progressive Wave', expression: 'y(x,t) = A\\sin(kx \\mp \\omega t + \\phi)' },
      { label: 'Wave Speed & Power', expression: 'v = \\frac{\\omega}{k} = \\sqrt{\\frac{F_T}{\\mu}}, \\quad P = \\frac{1}{2}\\mu v\\omega^2 A^2' },
    ],
    examTips: [
      'Use the quick check: to keep phase $kx + \\omega t$ constant as $t$ increases, $x$ must **decrease** — therefore it moves left!',
    ],
  },
};
