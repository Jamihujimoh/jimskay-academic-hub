export const PHY103_DERIVATIONS_A: Record<string, string> = {
  'phy103-t01': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Temperature vs. Heat vs. Internal Energy (Deep Conceptual Explanation)
Students often confuse these three distinct concepts:
- **Temperature ($T$)**: A measure of the *average* random translational kinetic energy per molecule — it decides the **direction** of spontaneous heat flow (high $T \\to$ low $T$), **NOT** how much thermal energy an object contains.
- **Internal energy ($U$)**: The *total* microscopic kinetic + potential energy of all particles (extensive: a bathtub at $30^\\circ\\text{C}$ has vastly more $U$ than a glowing spark at $1000^\\circ\\text{C}$).
- **Heat ($Q$)**: Energy **in transit** solely because of a temperature difference $\\Delta T$.

### 2. First-Principles Derivation: Universal Linear Temperature Conversion
For any linear thermometric property $X$ (mercury length, resistance, gas pressure) calibrated between ice point ($X_0$ at $0^\\circ\\text{C}$) and steam point ($X_{100}$ at $100^\\circ\\text{C}$), temperature is proportional to $(X - X_0)$:
$$\\frac{\\theta - 0}{100 - 0} = \\frac{X_\\theta - X_0}{X_{100} - X_0} \\implies \\theta = 100\\left(\\frac{X_\\theta - X_0}{X_{100} - X_0}\\right)^\\circ\\text{C}$$
The same two-point linear scaling links Celsius ($C$), Fahrenheit ($F$), and Kelvin ($K$):
$$\\frac{C - 0}{100} = \\frac{F - 32}{180} = \\frac{K - 273.15}{100} \\implies F = \\frac{9}{5}C + 32, \\qquad K = C + 273.15$$
**Notice**: For a **temperature difference** $\\Delta T$: $\\Delta K = \\Delta C$ (exact!), and $\\Delta F = \\frac{9}{5}\\Delta C$ (do **NOT** add $32$ to a difference!).

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: (a) At what temperature do the Celsius and Fahrenheit scales read the exact same number?
(b) An uncalibrated platinum resistance thermometer reads $R_0 = 20.0\\,\\Omega$ at $0^\\circ\\text{C}$, $R_{100} = 28.0\\,\\Omega$ at $100^\\circ\\text{C}$, and $R_\\theta = 25.2\\,\\Omega$ in a warm bath. Find $\\theta$ in $^\\circ\\text{C}$ and in $\\text{K}$.

#### Part (a)
Set $C = F = x$ in $F = \\frac{9}{5}C + 32$:
$$x = \\frac{9}{5}x + 32 \\implies x - \\frac{9}{5}x = 32 \\implies -\\frac{4}{5}x = 32$$
Multiply by $-\\frac{5}{4}$:
$$x = 32 \\times \\left(-\\frac{5}{4}\\right) = -40$$
So **$-40^\\circ\\text{C} = -40^\\circ\\text{F}$**! Check: $\\frac{9}{5}(-40) + 32 = -72 + 32 = -40$ ✓

#### Part (b)
$$\\theta = 100\\left(\\frac{25.2 - 20.0}{28.0 - 20.0}\\right) = 100\\left(\\frac{5.2}{8.0}\\right) = 100(0.65) = 65.0^\\circ\\text{C}$$
In Kelvin: $T = 65.0 + 273.15 = 338.15\\text{ K}$.

**Common Mistake**: Writing $\\Delta T = 20^\\circ\\text{C} = 293\\text{ K}$ when computing $Q = mc\\Delta T$! A *change* of $20^\\circ\\text{C}$ is a *change* of $20\\text{ K}$!
`,

  'phy103-t02': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Solids Expand When Heated (Deep Conceptual Explanation)
The interatomic potential energy well is **asymmetric** (steeper at short distances, shallower at long distances). Raising temperature increases vibrational amplitude, shifting the *average* atomic separation outward — producing macroscopic expansion.
Crucial insight: When a metal plate with a **hole** is heated, the hole **EXPANDS** exactly like solid metal of the same shape! (Every distance between two atoms scales up by $(1 + \\alpha\\Delta T)$.)

### 2. First-Principles Derivation: $\\beta = 2\\alpha$ and $\\gamma = 3\\alpha$
Consider an isotropic cube of initial side $L_0$ heated by $\\Delta T$. Each side becomes $L = L_0(1 + \\alpha\\Delta T)$.
1. **Area expansion** ($A_0 = L_0^2$):
   $$A = L^2 = L_0^2(1 + \\alpha\\Delta T)^2 = A_0\\big(1 + 2\\alpha\\Delta T + \\underbrace{\\alpha^2(\\Delta T)^2}_{\\text{tiny, }\\approx\\,0}\\big) \\approx A_0(1 + 2\\alpha\\Delta T)$$
   Comparing with $A = A_0(1 + \\beta\\Delta T)$ gives **$\\beta = 2\\alpha$**.
2. **Volume expansion** ($V_0 = L_0^3$):
   $$V = L^3 = L_0^3(1 + \\alpha\\Delta T)^3 = V_0\\big(1 + 3\\alpha\\Delta T + 3\\alpha^2(\\Delta T)^2 + \\alpha^3(\\Delta T)^3\\big) \\approx V_0(1 + 3\\alpha\\Delta T)$$
   Since $\\alpha \\sim 10^{-5}\\text{ K}^{-1}$, the squared and cubed terms are $10^{-10}$ and negligible. Comparing with $V = V_0(1 + \\gamma\\Delta T)$ gives **$\\gamma = 3\\alpha$**.
3. **Apparent expansion of a liquid in a container**: $\\gamma_{\\text{real}} = \\gamma_{\\text{apparent}} + \\gamma_{\\text{container}}$.

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A glass flask ($\\alpha_{\\text{glass}} = 9.0 \\times 10^{-6}\\text{ K}^{-1}$) holds exactly $500.0\\text{ cm}^3$ of mercury ($\\gamma_{\\text{Hg}} = 1.82 \\times 10^{-4}\\text{ K}^{-1}$) at $20^\\circ\\text{C}$. How much mercury overflows when heated uniformly to $100^\\circ\\text{C}$?

**Step 1 — Compute $\\Delta T$ and $\\gamma_{\\text{glass}}$**:
$$\\Delta T = 100 - 20 = 80\\text{ K}$$
$$\\gamma_{\\text{glass}} = 3\\alpha_{\\text{glass}} = 3(9.0 \\times 10^{-6}) = 2.7 \\times 10^{-5} = 0.27 \\times 10^{-4}\\text{ K}^{-1}$$

**Step 2 — Apparent expansion coefficient**:
$$\\gamma_{\\text{app}} = \\gamma_{\\text{Hg}} - \\gamma_{\\text{glass}} = (1.82 - 0.27) \\times 10^{-4} = 1.55 \\times 10^{-4}\\text{ K}^{-1}$$

**Step 3 — Overflow volume**:
$$\\Delta V_{\\text{overflow}} = V_0\\,\\gamma_{\\text{app}}\\,\\Delta T = 500.0 \\times (1.55 \\times 10^{-4}) \\times 80 = 6.20\\text{ cm}^3$$

**Sanity check**: Hg expands by $500(1.82\\times 10^{-4})(80) = 7.28\\text{ cm}^3$; flask expands by $500(2.7\\times 10^{-5})(80) = 1.08\\text{ cm}^3$; overflow $= 7.28 - 1.08 = 6.20\\text{ cm}^3$ ✓

**Common Mistake**: Subtracting $\\alpha_{\\text{glass}}$ instead of $\\gamma_{\\text{glass}} = 3\\alpha_{\\text{glass}}$ from $\\gamma_{\\text{Hg}}$!
`,

  'phy103-t03': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Heat Capacity vs. Specific Heat Capacity vs. Molar Heat Capacity (Deep Conceptual Explanation)
- **Heat Capacity ($C = Q/\\Delta T$, unit $\\text{J K}^{-1}$)**: Depends on *both* material and mass (extensive).
- **Specific Heat Capacity ($c = \\frac{Q}{m\\Delta T}$, unit $\\text{J kg}^{-1}\\text{ K}^{-1}$)**: Intrinsic property per unit mass. Water's remarkably high $c \\approx 4200\\text{ J kg}^{-1}\\text{ K}^{-1}$ moderates coastal climates and makes water an ideal coolant.
- **Molar Heat Capacity ($C_m = \\frac{Q}{n\\Delta T}$, unit $\\text{J mol}^{-1}\\text{ K}^{-1}$)**: Note $C_m = M c$ where $M$ is molar mass in $\\text{kg mol}^{-1}$.

### 2. First-Principles Derivation: Electrical Heating & Continuous-Flow Calorimetry
If electrical heater supplies voltage $V$ and current $I$ for time $t$, energy input is $Q = VIt = I^2 R t$.
In steady-state **continuous-flow** (Callendar–Barnes) calorimetry, fluid of mass flow rate $\\dot{m} = \\frac{dm}{dt}$ enters at $T_1$ and exits at $T_2$. At steady state, heat loss rate $h$ is constant:
$$V_1 I_1 = \\dot{m}_1 c(T_2 - T_1) + h \\quad (1)$$
$$V_2 I_2 = \\dot{m}_2 c(T_2 - T_1) + h \\quad (2)$$
Keep $(T_2 - T_1)$ identical and subtract $(1)$ from $(2)$ — **heat loss $h$ cancels completely!**
$$V_2 I_2 - V_1 I_1 = (\\dot{m}_2 - \\dot{m}_1)c(T_2 - T_1) \\implies c = \\frac{V_2 I_2 - V_1 I_1}{(\\dot{m}_2 - \\dot{m}_1)(T_2 - T_1)}$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: In a continuous-flow experiment maintaining the same $\\Delta T = 5.0\\text{ K}$:
- Run 1: $V_1 = 6.0\\text{ V}$, $I_1 = 2.0\\text{ A}$, mass flow $\\dot{m}_1 = 0.00050\\text{ kg s}^{-1}$.
- Run 2: $V_2 = 9.0\\text{ V}$, $I_2 = 3.0\\text{ A}$, mass flow $\\dot{m}_2 = 0.00120\\text{ kg s}^{-1}$.
Calculate $c$ of the liquid and the steady heat-loss rate $h$.

**Step 1 — Compute electrical power in both runs**:
- $P_1 = V_1 I_1 = 6.0 \\times 2.0 = 12.0\\text{ W}$
- $P_2 = V_2 I_2 = 9.0 \\times 3.0 = 27.0\\text{ W}$

**Step 2 — Subtract to eliminate heat loss $h$**:
$$c = \\frac{27.0 - 12.0}{(0.00120 - 0.00050)(5.0)} = \\frac{15.0}{(0.00070)(5.0)} = \\frac{15.0}{0.00350} = 4286\\text{ J kg}^{-1}\\text{ K}^{-1}$$

**Step 3 — Recover heat-loss rate $h$ from Run 1**:
$$h = P_1 - \\dot{m}_1 c\\Delta T = 12.0 - (0.00050)(4286)(5.0) = 12.0 - 10.71 = 1.29\\text{ W}$$
Check Run 2: $27.0 - (0.00120)(4286)(5.0) = 27.0 - 25.71 = 1.29\\text{ W}$ ✓

**Common Mistake**: Computing $c$ from Run 1 alone ($12.0 / (0.0005 \\times 5) = 4800$), which inflates $c$ because it ignores the $1.29\\text{ W}$ heat loss!
`,

  'phy103-t04': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. The Energy Balance Principle of Calorimetry (Deep Conceptual Explanation)
In an insulated (adiabatic) calorimeter, no heat escapes to the surroundings:
$$\\sum Q_{\\text{lost}} = \\sum Q_{\\text{gained}} \\qquad (\\text{equivalently } \\sum m_i c_i (T_f - T_i) = 0)$$
**Fail-safe rule**: Always write temperature changes as **positive** values on both sides: $(T_{\\text{hot}} - T_f)$ for cooling bodies and $(T_f - T_{\\text{cold}})$ for warming bodies. Always include the **calorimeter vessel itself** ($C_{\\text{cal}} = m_{\\text{cal}} c_{\\text{cal}}$) when given!

### 2. First-Principles Derivation: Equilibrium Temperature of Mixtures
For two bodies (masses $m_1, m_2$, specific heats $c_1, c_2$, temperatures $T_1 > T_2$) in a calorimeter of heat capacity $C_c$ starting at $T_2$:
$$m_1 c_1(T_1 - T_f) = (m_2 c_2 + C_c)(T_f - T_2)$$
Expand both sides:
$$m_1 c_1 T_1 - m_1 c_1 T_f = (m_2 c_2 + C_c)T_f - (m_2 c_2 + C_c)T_2$$
Group $T_f$ on the right and known terms on the left:
$$T_f = \\frac{m_1 c_1 T_1 + (m_2 c_2 + C_c)T_2}{m_1 c_1 + m_2 c_2 + C_c}$$
Notice $T_f$ is the **heat-capacity-weighted average** of the initial temperatures!

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A $0.20\\text{ kg}$ copper block ($c_{\\text{Cu}} = 400\\text{ J kg}^{-1}\\text{ K}^{-1}$) at $100^\\circ\\text{C}$ is dropped into $0.15\\text{ kg}$ of water ($c_w = 4200\\text{ J kg}^{-1}\\text{ K}^{-1}$) at $20^\\circ\\text{C}$ inside an aluminium calorimeter of heat capacity $C_c = 90\\text{ J K}^{-1}$ also at $20^\\circ\\text{C}$. Find the final equilibrium temperature $T_f$.

**Step 1 — Compute thermal capacities ($mc$ or $C$)**:
- Copper: $C_{\\text{Cu}} = 0.20 \\times 400 = 80\\text{ J K}^{-1}$
- Water: $C_w = 0.15 \\times 4200 = 630\\text{ J K}^{-1}$
- Calorimeter: $C_c = 90\\text{ J K}^{-1}$
- Total cold thermal capacity: $630 + 90 = 720\\text{ J K}^{-1}$

**Step 2 — Set Heat Lost = Heat Gained**:
$$80(100 - T_f) = 720(T_f - 20)$$
Divide both sides by $80$ (makes arithmetic effortless!):
$$100 - T_f = 9(T_f - 20) = 9T_f - 180$$
$$280 = 10T_f \\implies T_f = 28.0^\\circ\\text{C}$$

**Step 3 — Sanity check**:
- Heat lost by Cu: $80(100 - 28) = 80(72) = 5760\\text{ J}$.
- Heat gained by water + calorimeter: $720(28 - 20) = 720(8) = 5760\\text{ J}$ ✓

**Common Mistake**: Forgetting to include the calorimeter's heat capacity $90\\text{ J K}^{-1}$, which overestimates $T_f$ as $29.0^\\circ\\text{C}$!
`,

  'phy103-t05': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Temperature Stays Constant During a Phase Change (Deep Conceptual Explanation)
During melting or boiling, incoming heat $Q = mL$ breaks **intermolecular bonds** (increasing microscopic *potential* energy) without increasing average molecular *kinetic* energy — so the thermometer stays flat!
**Always** break multi-stage problems into a clean horizontal timeline: e.g. $\\text{ice at }-10^\\circ\\text{C} \\xrightarrow{mc_i\\Delta T} \\text{ice at }0^\\circ\\text{C} \\xrightarrow{mL_f} \\text{water at }0^\\circ\\text{C} \\xrightarrow{mc_w\\Delta T} \\text{water at }T_f$.

### 2. Why $L_v \\gg L_f$ (Qualitative First-Principles Reason)
For water, $L_v = 2.26 \\times 10^6\\text{ J kg}^{-1}$ is nearly **$7\\times$ larger** than $L_f = 3.34 \\times 10^5\\text{ J kg}^{-1}$. Why?
1. Melting only *loosens* hydrogen bonds so molecules can slide past each other while remaining packed closely.
2. Boiling must **completely tear molecules apart** against strong hydrogen bonds **AND** perform external expansion work $W = P\\Delta V$ against atmospheric pressure (volume expands $\\sim 1600\\times$!).

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: $0.050\\text{ kg}$ of steam at $100^\\circ\\text{C}$ is bubbled into $0.40\\text{ kg}$ of ice–water mixture containing $0.10\\text{ kg}$ ice and $0.30\\text{ kg}$ liquid water at $0^\\circ\\text{C}$. Find the final temperature $T_f$ ($c_w = 4200\\text{ J kg}^{-1}\\text{ K}^{-1}$, $L_f = 3.34 \\times 10^5\\text{ J kg}^{-1}$, $L_v = 2.26 \\times 10^6\\text{ J kg}^{-1}$).

**Step 1 — Check whether ALL the ice melts and whether ALL the steam condenses (critical sanity test!)**:
- Max heat needed to melt all $0.10\\text{ kg}$ ice: $Q_{\\text{melt}} = 0.10(3.34 \\times 10^5) = 33{,}400\\text{ J}$.
- Max heat released if all $0.050\\text{ kg}$ steam condenses to water at $100^\\circ\\text{C}$:
  $$Q_{\\text{cond}} = 0.050(2.26 \\times 10^6) = 113{,}000\\text{ J}$$
Since $113{,}000\\text{ J} > 33{,}400\\text{ J}$, **all ice melts!**
- Heat needed to warm total $0.40\\text{ kg}$ cold water from $0^\\circ\\text{C}$ to $100^\\circ\\text{C}$:
  $$Q_{\\text{warm}} = 0.40(4200)(100) = 168{,}000\\text{ J}$$
Total heat to reach $100^\\circ\\text{C}$ water $= 33{,}400 + 168{,}000 = 201{,}400\\text{ J} > 113{,}000\\text{ J}$!
Therefore **all steam condenses**, and the final equilibrium temperature lies strictly in **$(0^\\circ\\text{C}, 100^\\circ\\text{C})$**!

**Step 2 — Write exact Heat Lost = Heat Gained**:
- Steam (condense + cool condensed $0.050\\text{ kg}$ water from $100 \\to T_f$):
  $$Q_{\\text{lost}} = 113{,}000 + 0.050(4200)(100 - T_f) = 113{,}000 + 210(100 - T_f) = 134{,}000 - 210T_f$$
- Ice + water (melt ice + warm total $0.40\\text{ kg}$ from $0 \\to T_f$):
  $$Q_{\\text{gained}} = 33{,}400 + 0.40(4200)(T_f - 0) = 33{,}400 + 1680T_f$$

**Step 3 — Equate and solve for $T_f$**:
$$134{,}000 - 210T_f = 33{,}400 + 1680T_f$$
$$100{,}600 = 1890T_f \\implies T_f = \\frac{100{,}600}{1890} = 53.2^\\circ\\text{C}$$

**Common Mistake**: Forgetting to include the heat lost by the **condensed steam water** cooling from $100^\\circ\\text{C}$ to $T_f$ ($210(100 - T_f)$), or blindly setting up equations without checking if all steam actually condenses!
`,

  'phy103-t06': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Three Heat Transfer Mechanisms & Thermal Resistance (Deep Conceptual Explanation)
- **Conduction**: Microscopic vibrations/free electrons transfer energy through a solid: $\\dot{Q} = -kA\\frac{dT}{dx}$ (**Fourier's Law**).
- **Convection**: Bulk fluid motion driven by buoyancy differences ($\\rho$ drops as fluid warms).
- **Radiation**: Electromagnetic waves requiring **no medium**: $P = \\varepsilon\\sigma A T^4$ (**Stefan–Boltzmann Law**, $T$ strictly in **Kelvin**!).

### 2. First-Principles Derivation: Series Composite Wall (Thermal Resistance Analogy)
Two slabs in contact (area $A$, thicknesses $L_1, L_2$, conductivities $k_1, k_2$) connect hot temperature $T_H$ and cold $T_C$ with interface temperature $T_i$. At **steady state**, the heat current $H = \\frac{dQ}{dt}$ through both slabs **must be equal** (no heat builds up at the junction!):
$$H = \\frac{k_1 A(T_H - T_i)}{L_1} = \\frac{k_2 A(T_i - T_C)}{L_2}$$
Rewrite using **thermal resistance** $R_{\\text{th}} = \\frac{L}{kA}$ (exact analogue of electrical resistance $R = \\frac{\\rho L}{A}$!):
$$T_H - T_i = H R_1, \\qquad T_i - T_C = H R_2$$
Add both equations so $T_i$ cancels identically:
$$T_H - T_C = H(R_1 + R_2) \\implies H = \\frac{T_H - T_C}{R_1 + R_2} = \\frac{A(T_H - T_C)}{\\frac{L_1}{k_1} + \\frac{L_2}{k_2}}$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A composite rod joins copper ($L_1 = 0.40\\text{ m}$, $k_1 = 400\\text{ W m}^{-1}\\text{ K}^{-1}$) end-to-end with steel ($L_2 = 0.20\\text{ m}$, $k_2 = 50\\text{ W m}^{-1}\\text{ K}^{-1}$), both of area $A = 2.0 \\times 10^{-3}\\text{ m}^2$. Ends are held at $100^\\circ\\text{C}$ (copper) and $0^\\circ\\text{C}$ (steel). Find the steady heat flow $H$ and junction temperature $T_i$.

**Step 1 — Compute thermal resistances $R = \\frac{L}{kA}$**:
- $R_1 = \\frac{0.40}{400 \\times 2.0 \\times 10^{-3}} = \\frac{0.40}{0.80} = 0.50\\text{ K W}^{-1}$
- $R_2 = \\frac{0.20}{50 \\times 2.0 \\times 10^{-3}} = \\frac{0.20}{0.10} = 2.00\\text{ K W}^{-1}$

**Step 2 — Total series resistance and steady heat current $H$**:
$$R_{\\text{tot}} = 0.50 + 2.00 = 2.50\\text{ K W}^{-1}$$
$$H = \\frac{100 - 0}{2.50} = 40\\text{ W}$$

**Step 3 — Junction temperature $T_i$**:
$$T_i = T_H - H R_1 = 100 - (40)(0.50) = 100 - 20 = 80^\\circ\\text{C}$$
**Sanity check through steel**: $H = \\frac{80 - 0}{2.00} = 40\\text{ W}$ ✓ (Notice copper only drops $20^\\circ\\text{C}$ while insulating steel drops $80^\\circ\\text{C}$!)

**Common Mistake**: Averaging conductivities $(400 + 50)/2 = 225$ or taking $T_i = 50^\\circ\\text{C}$!
`,

  'phy103-t07': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Linking Macroscopic Pressure to Microscopic Collisions (Deep Conceptual Explanation)
Gas pressure is simply the continuous hailstorm of billions of elastic molecular collisions transferring momentum to the container walls.
Remember the **3 distinct molecular speeds** (always ordered $v_{\\text{mp}} < v_{\\text{avg}} < v_{\\text{rms}}$):
- $v_{\\text{mp}} = \\sqrt{\\frac{2RT}{M}}$ (peak of Maxwell–Boltzmann curve)
- $v_{\\text{avg}} = \\sqrt{\\frac{8RT}{\\pi M}}$ (arithmetic mean speed)
- $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$ (used for kinetic energy: $\\overline{K} = \\frac{1}{2}m v_{\\text{rms}}^2 = \\frac{3}{2}k_B T$!)

### 2. First-Principles Derivation of $P = \\frac{1}{3}\\rho\\,\\overline{c^2}$
Consider $N$ identical molecules of mass $m$ in a cube of side $L$ (volume $V = L^3$).
1. One molecule with $x$-velocity $v_x$ hits the right wall elastically: momentum change $\\Delta p_x = -2mv_x$ (wall receives $+2mv_x$).
2. Round-trip time between collisions with that same wall: $\\Delta t = \\frac{2L}{v_x}$.
3. Average force by one molecule on the wall:
   $$F_1 = \\frac{\\Delta p_x}{\\Delta t} = \\frac{2mv_x}{2L/v_x} = \\frac{mv_x^2}{L}$$
4. Sum over all $N$ molecules and divide by wall area $A = L^2$:
   $$P = \\frac{1}{L^2}\\sum_{i=1}^{N}\\frac{mv_{ix}^2}{L} = \\frac{Nm}{L^3}\\overline{v_x^2} = \\frac{Nm}{V}\\overline{v_x^2}$$
5. By **isotropy** (random motion has no preferred axis): $\\overline{v_x^2} = \\overline{v_y^2} = \\overline{v_z^2}$. Since $\\overline{c^2} = \\overline{v_x^2} + \\overline{v_y^2} + \\overline{v_z^2} = 3\\overline{v_x^2}$, substitute $\\overline{v_x^2} = \\frac{1}{3}\\overline{c^2}$:
   $$P = \\frac{1}{3}\\frac{Nm}{V}\\overline{c^2} = \\frac{1}{3}\\rho\\,\\overline{c^2}$$
6. Multiply by $V$ and match with $PV = nRT = Nk_B T$:
   $$\\frac{1}{3}Nm\\overline{c^2} = Nk_B T \\implies \\frac{1}{2}m\\overline{c^2} = \\frac{3}{2}k_B T \\implies v_{\\text{rms}} = \\sqrt{\\frac{3k_B T}{m}} = \\sqrt{\\frac{3RT}{M}}$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Calculate the rms speed of nitrogen ($\\text{N}_2$, molar mass $M = 28.0\\text{ g mol}^{-1}$) molecules at $27^\\circ\\text{C}$ ($R = 8.314\\text{ J mol}^{-1}\\text{ K}^{-1}$).

**Step 1 — Convert $M$ to $\\text{kg mol}^{-1}$ and $T$ to Kelvin**:
- $M = 28.0 \\times 10^{-3} = 0.0280\\text{ kg mol}^{-1}$
- $T = 27 + 273.15 = 300.15\\text{ K}$

**Step 2 — Substitute into $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$**:
$$v_{\\text{rms}} = \\sqrt{\\frac{3(8.314)(300.15)}{0.0280}} = \\sqrt{\\frac{7486.3}{0.0280}} = \\sqrt{267{,}369} = 517\\text{ m s}^{-1}$$

**Common Mistake**: Plugging $M = 28$ (in grams) instead of $0.028\\text{ kg mol}^{-1}$, which yields $16.4\\text{ m s}^{-1}$ (smaller than a gentle breeze — clear sanity-check failure!).
`,

  'phy103-t08': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Ideal Gas Equation & Real Gas Deviations (Deep Conceptual Explanation)
Combining Boyle's ($PV = \\text{const}$), Charles's ($V/T = \\text{const}$), Gay-Lussac's ($P/T = \\text{const}$), and Avogadro's ($V/n = \\text{const}$) laws gives $PV = nRT$ (with $T$ **strictly in Kelvin** and $P$ absolute, never gauge pressure!).
Real gases deviate from $PV = nRT$ at **high pressure** (finite molecular volume $b$) and **low temperature** (intermolecular attractions $a$), modelled by van der Waals:
$$\\left(P + \\frac{an^2}{V^2}\\right)(V - nb) = nRT$$

### 2. First-Principles Derivation: Molar Mass from Gas Density ($M = \\frac{\\rho RT}{P}$)
Write moles as $n = \\frac{m}{M}$ inside $PV = nRT$:
$$PV = \\frac{m}{M}RT$$
Multiply by $M$ and divide by $V$:
$$PM = \\left(\\frac{m}{V}\\right)RT = \\rho RT \\implies \\mathbf{M = \\frac{\\rho RT}{P}}$$
(Equivalently, density $\\rho = \\frac{PM}{RT}$.)

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A gas has density $\\rho = 1.96\\text{ g L}^{-1}$ at STP ($P = 1.00\\text{ atm}$, $T = 273.15\\text{ K}$). Use $R = 0.08206\\text{ L atm mol}^{-1}\\text{ K}^{-1}$ to determine its molar mass $M$ and identify the likely gas.

**Step 1 — Check unit consistency**:
- $\\rho = 1.96\\text{ g L}^{-1}$ matches $\\text{L}$ in $R$.
- $P = 1.00\\text{ atm}$ matches $\\text{atm}$ in $R$.
- $T = 273.15\\text{ K}$ matches $\\text{K}$ in $R$.

**Step 2 — Apply derived equation $M = \\frac{\\rho RT}{P}$**:
$$M = \\frac{(1.96)(0.08206)(273.15)}{1.00} = 43.93\\text{ g mol}^{-1} \\approx 44.0\\text{ g mol}^{-1}$$
Matches **$\\text{CO}_2$** ($12 + 2(16) = 44\\text{ g mol}^{-1}$)!

**Sanity check**: At STP, 1 mole occupies $22.41\\text{ L}$, so $M = 1.96 \\times 22.41 = 43.9\\text{ g mol}^{-1}$ ✓

**Common Mistake**: Using $R = 8.314$ with pressure in $\\text{atm}$ and volume in $\\text{L}$! Always match $R$ to the exact units of $P$ and $V$.
`,

  'phy103-t09': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. State Functions vs. Path Functions (Deep Conceptual Explanation)
A **state function** ($U, P, V, T, S, H$) depends *only* on the current equilibrium state — around any closed cycle, $\\oint dU = 0$.
A **path function** (heat $Q$ and work $W$) depends entirely on *how* you moved from state 1 to state 2 (the area under the $P$-$V$ curve!).

### 2. First-Principles Derivation: Boundary Work $W = \\int P\\,dV$
A gas inside a cylinder pushes a frictionless piston of area $A$ outward by small distance $dx$. Force is $F = PA$, so infinitesimal work done **by the gas** is:
$$dW = F\\,dx = PA\\,dx = P\\,dV \\implies W = \\int_{V_i}^{V_f} P\\,dV$$
- **Isobaric** ($P = \\text{const}$): $W = P(V_f - V_i)$.
- **Isochoric** ($V = \\text{const}$): $dV = 0 \\implies W = 0$.
- **Isothermal ideal gas** ($P = nRT/V$): $W = nRT\\int_{V_i}^{V_f}\\frac{dV}{V} = nRT\\ln\\!\\left(\\frac{V_f}{V_i}\\right)$.

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: $2.0\\text{ mol}$ of an ideal gas expands **isothermally** at $T = 300\\text{ K}$ from $V_i = 5.0\\text{ L}$ to $V_f = 20.0\\text{ L}$ ($R = 8.314\\text{ J mol}^{-1}\\text{ K}^{-1}$). Find the work done **by** the gas and the heat absorbed $Q$.

**Step 1 — Verify $W$ uses dimensionless volume ratio**:
$$W = nRT\\ln\\!\\left(\\frac{V_f}{V_i}\\right) = (2.0)(8.314)(300)\\ln\\!\\left(\\frac{20.0}{5.0}\\right)$$
$$= 4988.4 \\times \\ln(4) = 4988.4 \\times 1.3863 = +6915\\text{ J} \\approx +6.92\\text{ kJ}$$

**Step 2 — Heat absorbed $Q$**:
Since the process is isothermal, $\\Delta T = 0 \\implies \\Delta U = 0$ (for an ideal gas). Therefore $Q = \\Delta U + W = +6.92\\text{ kJ}$.

**Common Mistake**: Using $\\log_{10}(4) = 0.602$ instead of natural logarithm $\\ln(4) = 1.386$!
`,

  'phy103-t10': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Sign Convention of the First Law (Deep Conceptual Explanation)
In physics (heat-engine convention):
$$\\Delta U = Q - W \\qquad (\\text{equivalently } Q = \\Delta U + W)$$
- $Q > 0$: heat flows **into** the system.
- $W > 0$: work done **by** the system (expansion: $V_f > V_i$).
- $\\Delta U = nC_V\\Delta T$ holds for **ALL** processes of an ideal gas — isothermal, isobaric, isochoric, or adiabatic!

### 2. First-Principles Derivations

#### A. Mayer's Relation: $C_P - C_V = R$
Take $1\\text{ mol}$ of ideal gas heated by $\\Delta T$ at constant pressure:
- $Q_P = C_P\\Delta T$
- $\\Delta U = C_V\\Delta T$ (true for *any* process!)
- $W = P\\Delta V = R\\Delta T$ (from $PV = RT$)
Substitute into $Q_P = \\Delta U + W$:
$$C_P\\Delta T = C_V\\Delta T + R\\Delta T \\implies \\mathbf{C_P - C_V = R}$$
For a monatomic ideal gas ($C_V = \\frac{3}{2}R$): $C_P = \\frac{5}{2}R$, $\\gamma = \\frac{C_P}{C_V} = \\frac{5}{3} \\approx 1.67$.

#### B. Adiabatic Law: $PV^\\gamma = \\text{constant}$
For an adiabatic process, $Q = 0$, so $dU = -dW \\implies nC_V\\,dT = -P\\,dV = -\\frac{nRT}{V}\\,dV$.
Divide by $nT$:
$$C_V\\frac{dT}{T} + R\\frac{dV}{V} = 0$$
Substitute $R = C_P - C_V$ and divide by $C_V$ (letting $\\gamma = C_P/C_V$):
$$\\frac{dT}{T} + (\\gamma - 1)\\frac{dV}{V} = 0$$
Integrate both sides:
$$\\ln T + (\\gamma - 1)\\ln V = \\text{const} \\implies TV^{\\gamma - 1} = \\text{const}$$
Using $T = \\frac{PV}{nR}$, substitute to obtain:
$$PV^\\gamma = \\text{const}$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: $1.0\\text{ mol}$ of a monatomic ideal gas ($C_V = \\frac{3}{2}R$, $\\gamma = \\frac{5}{3}$) at $P_1 = 1.0 \\times 10^5\\text{ Pa}$, $T_1 = 300\\text{ K}$ is compressed **adiabatically** to $\\frac{1}{8}$ of its original volume. Find $T_2$, $P_2$, and the work done **by** the gas ($R = 8.314\\text{ J mol}^{-1}\\text{ K}^{-1}$).

**Step 1 — Final temperature $T_2$ from $TV^{\\gamma-1} = \\text{const}$**:
$\\gamma - 1 = \\frac{5}{3} - 1 = \\frac{2}{3}$.
$$T_2 = T_1\\left(\\frac{V_1}{V_2}\\right)^{\\gamma - 1} = 300(8)^{2/3} = 300(2^2) = 300(4) = 1200\\text{ K}$$

**Step 2 — Final pressure $P_2$ from $PV^\\gamma = \\text{const}$**:
$$P_2 = P_1\\left(\\frac{V_1}{V_2}\\right)^\\gamma = (1.0 \\times 10^5)(8)^{5/3} = (1.0 \\times 10^5)(2^5) = 3.2 \\times 10^6\\text{ Pa} = 3.2\\text{ MPa}$$

**Step 3 — Work done **by** the gas ($Q = 0 \\implies W = -\\Delta U = -nC_V\\Delta T$)**:
$$W = -(1.0)\\left(\\frac{3}{2}\\right)(8.314)(1200 - 300) = -12.471(900) = -11{,}224\\text{ J} \\approx -11.2\\text{ kJ}$$
(Negative because work was done *on* the gas during compression!)

**Common Mistake**: Using $TV^\\gamma$ instead of $TV^{\\gamma - 1}$ — double-check the exponent: $\\gamma$ is on $PV^\\gamma$, and $(\\gamma - 1)$ is on $TV^{\\gamma - 1}$!
`,
};
