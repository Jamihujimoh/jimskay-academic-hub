import type { TopicMasterySupplement } from './types';

export const PHY103_MASTERY_A: Record<string, TopicMasterySupplement> = {
  'phy103-t01': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Temperature & Heat (Thermometric Scales & Calibration)

### Universal Scale-Conversion Formula
$$\\frac{X - X_{\\text{ice}}}{X_{\\text{steam}} - X_{\\text{ice}}} = \\frac{C}{100} = \\frac{F - 32}{180} = \\frac{K - 273.15}{100}$$
- **Classic CBT Clue:** At what temperature do Celsius and Fahrenheit read the **exact same value**? Set $C = F = x$: $\\frac{x}{100} = \\frac{x-32}{180} \\implies \\mathbf{-40^\\circ}$!
- **Heat vs Temperature:** Heat ($Q$, Joules) is **energy in transit** due to $\\Delta T$; Temperature ($T$, K) measures **average random translational KE per molecule**!`,
  },

  'phy103-t02': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Thermal Expansion (Area/Volume Ratios, Bimetallic & Water Anomaly)

### Key Relations & Traps
- **Coefficient Relations (isotropic solid):** $\\mathbf{\\beta = 2\\alpha}$ (area), $\\mathbf{\\gamma = 3\\alpha}$ (volume)!
- **Apparent Expansion of a Liquid in a Container:** $\\gamma_{\\text{apparent}} = \\gamma_{\\text{liquid}} - \\gamma_{\\text{glass}} = \\gamma_{\\text{real}} - 3\\alpha_{\\text{glass}}$.
- **Thermal Stress (clamped rod preventing expansion!):** $\\sigma = Y\\alpha\\Delta T$, Force $F = YA\\alpha\\Delta T$ (**independent of rod length $L$**!).
- **Pendulum Clock Error:** When hot, $L$ expands $\\implies T$ **increases $\\implies$ clock runs SLOW** (loses time $\\frac{\\Delta T}{T} = \\frac{1}{2}\\alpha\\Delta\\theta$)!
- **Anomalous Expansion of Water ($0^\\circ\\text{C} \\to 4^\\circ\\text{C}$):** Water **contracts** on heating from $0$ to $4^\\circ\\text{C}$, reaching **maximum density at $4^\\circ\\text{C}$** ($1000\\,\\text{kg/m}^3$), allowing fish to survive under frozen lakes!`,
  },

  'phy103-t03': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Heat Capacity & Specific Heat Capacity (Key Distinctions & Electrical Heating)

### Full Conceptual Comparison
| Quantity | Symbol & Formula | SI Unit | Depends on Mass? |
| :--- | :--- | :---: | :---: |
| **Heat Capacity** | $C = \\frac{Q}{\\Delta T} = mc$ | $\\text{J K}^{-1}$ | **YES** (extensive) |
| **Specific Heat Capacity** | $c = \\frac{Q}{m\\Delta T}$ | $\\text{J kg}^{-1}\\text{K}^{-1}$ | **NO** (intensive material property!) |
| **Molar Heat Capacity** | $C_m = \\frac{Q}{n\\Delta T} = Mc$ | $\\text{J mol}^{-1}\\text{K}^{-1}$ | **NO** |

### Electrical Heating & Continuous-Flow Method
- **Heater immersion:** $IVt = mc\\Delta T + H_{\\text{loss}}$. *(Exam Trick: Run two trials at the **same $\\Delta T$ and same time $t$** with different flow rates $\\dot{m}_1, \\dot{m}_2$ so heat loss $H_{\\text{loss}}$ **cancels when subtracted**!)*
  $$c = \\frac{(P_2 - P_1)}{(\\dot{m}_2 - \\dot{m}_1)\\Delta T}$$
- **Worked Example:** A $2000\\,\\text{W}$ kettle heats $1.5\\,\\text{kg}$ of water ($c=4200$) from $20^\\circ\\text{C}$ to $100^\\circ\\text{C}$ at $80\\%$ efficiency. Find time taken.
  - Useful power $= 0.8 \\times 2000 = 1600\\,\\text{W}$.
  - $Q = 1.5 \\times 4200 \\times 80 = 504{,}000\\,\\text{J}$.
  - $t = \\frac{504{,}000}{1600} = \\mathbf{315\\,\\text{s} = 5.25\\,\\text{min}}$.`,
  },

  'phy103-t04': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Calorimetry (Method of Mixtures & Cooling Correction)

### Ironclad Method of Mixtures Workflow
1. List **every** substance losing heat (hotter than final $T_f$) and **every** substance gaining heat (cooler than $T_f$).
2. **Never forget the calorimeter cup itself!** ($C_{\\text{cal}} = m_{\\text{cal}}c_{\\text{cal}}$.)
3. Write positive temperature drops: $T_{\\text{hot}} - T_f$ and $T_f - T_{\\text{cold}}$.
4. Set $\\sum Q_{\\text{lost}} = \\sum Q_{\\text{gained}}$ and solve for the unknown!
5. **Ice-in-water trap:** Always check **FIRST** whether there is enough heat in the hot water to **melt ALL the ice** ($m_{\\text{ice}}L_f$)! If NOT, the final temperature is **clamped at $0^\\circ\\text{C}$** with some unmelted ice remaining!

### Additional Worked Example (Ice Check Trap!)
$100\\,\\text{g}$ of ice at $0^\\circ\\text{C}$ is mixed with $200\\,\\text{g}$ of water at $30^\\circ\\text{C}$ ($c_w = 4.2\\,\\text{J/g K}, L_f = 336\\,\\text{J/g}$). Find final state!
- Max heat water can give cooling to $0^\\circ\\text{C}$: $200 \\times 4.2 \\times 30 = 25{,}200\\,\\text{J}$.
- Heat needed to melt **ALL** $100\\,\\text{g}$ ice: $100 \\times 336 = 33{,}600\\,\\text{J}$.
- Since $25{,}200 < 33{,}600$, **NOT all ice melts!** Final temperature $= \\mathbf{0^\\circ\\text{C}}$.
- Mass of ice melted $= \\frac{25{,}200}{336} = 75\\,\\text{g}$ $\\implies$ **$25\\,\\text{g}$ ice + $275\\,\\text{g}$ water at $0^\\circ\\text{C}$**!`,
  },

  'phy103-t05': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Change of State & Latent Heat (Heating Curves & Steam Burns)

### Multi-Stage Heating Curve Rule
Heating ice from $-20^\\circ\\text{C}$ to steam at $120^\\circ\\text{C}$ requires **5 separate terms** (NEVER combine them!):
1. Warm ice ($-20 \\to 0$): $mc_{\\text{ice}}(20)$
2. Melt ice (flat plateau at $0^\\circ\\text{C}$!): **$mL_f$** ($L_f = 3.36\\times 10^5\\,\\text{J/kg}$)
3. Warm water ($0 \\to 100$): $mc_w(100)$
4. Boil water (flat plateau at $100^\\circ\\text{C}$!): **$mL_v$** ($L_v = 2.26\\times 10^6\\,\\text{J/kg}$ — nearly **$6.7\\times$ larger** than $L_f$!)
5. Superheat steam ($100 \\to 120$): $mc_{\\text{steam}}(20)$.
- **Why steam burns far worse than boiling water at $100^\\circ\\text{C}$:** Steam releases an extra **$2.26\\,\\text{MJ/kg}$** of latent heat of vaporization upon condensing on skin!
- **Pressure effect:** Higher pressure **raises** boiling point (pressure cooker) and **lowers** melting point of ice (**regelation** — wire cutting through ice!).`,
  },

  'phy103-t06': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Heat Transfer (Thermal Resistance, Stefan–Boltzmann & Wien's Law)

### Complete 3-Mode Equation Sheet
| Mode | Governing Law | Key Exam Proportionality |
| :--- | :--- | :--- |
| **Conduction** | $\\dot{Q} = \\dfrac{kA(T_H - T_C)}{L}$ | Thermal resistance $R_{\\text{th}} = \\dfrac{L}{kA}$ (**adds in series** like electrical resistors!) |
| **Convection** | Newton's Cooling: $\\dot{Q} = hA(T_s - T_\\infty)$ | Needs bulk fluid motion (zero in vacuum!) |
| **Radiation** | Stefan–Boltzmann: $P = e\\sigma A T^4$ | **$T$ MUST be in Kelvin!** Doubling Kelvin $T$ multiplies $P$ by **$2^4 = 16$**! |
| **Peak Emission** | Wien's Displacement: $\\lambda_{\\max} T = b = 2.90\\times 10^{-3}\\,\\text{m K}$ | Hotter stars glow **bluer** (shorter $\\lambda_{\\max}$)! |

### Additional Worked Example (Two Slabs in Series — Interface Temp!)
A wall consists of brick ($k_1 = 0.8,\\; L_1 = 0.2\\,\\text{m}$) at $30^\\circ\\text{C}$ touching insulation ($k_2 = 0.04,\\; L_2 = 0.05\\,\\text{m}$) at $10^\\circ\\text{C}$. Find the interface temperature $T_i$.
- Steady state $\\implies$ equal heat flux: $\\frac{k_1}{L_1}(30 - T_i) = \\frac{k_2}{L_2}(T_i - 10)$.
- $\\frac{0.8}{0.2}(30 - T_i) = \\frac{0.04}{0.05}(T_i - 10) \\implies 4(30 - T_i) = 0.8(T_i - 10) \\implies 120 - 4T_i = 0.8T_i - 8 \\implies 4.8T_i = 128 \\implies \\mathbf{T_i = 26.7^\\circ\\text{C}}$.`,
  },

  'phy103-t07': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Kinetic Theory of Gases (RMS Speed & Equipartition)

### High-Yield Kinetic Theory Clues
- **Pressure formula:** $P = \\frac{1}{3}\\rho\\overline{c^2} = \\frac{1}{3}\\frac{Nm}{V}\\overline{c^2}$.
- **RMS speed:** $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}} = \\sqrt{\\frac{3k_B T}{m}}$ *(TRAP: **$M$ MUST be in $\\text{kg/mol}$**, e.g. $\\ce{O2} = 0.032\\,\\text{kg/mol}$, NOT $32$! And **$T$ MUST be in Kelvin**!)*.
- **Speed ordering (always!):** $v_{\\text{mp}} < v_{\\text{avg}} < v_{\\text{rms}}$ (ratios $1 : 1.128 : 1.225$).
- **Equipartition of Energy:** Each quadratic degree of freedom $f$ contributes $\\frac{1}{2}RT$ to $C_V$:
  - **Monatomic** ($\\ce{He, Ne, Ar}$): $f=3 \\implies C_V=\\frac{3}{2}R,\\; C_P=\\frac{5}{2}R,\\; \\gamma = \\frac{5}{3} = 1.67$.
  - **Diatomic** ($\\ce{O2, N2, H2}$): $f=5 \\implies C_V=\\frac{5}{2}R,\\; C_P=\\frac{7}{2}R,\\; \\gamma = \\frac{7}{5} = 1.40$.`,
  },

  'phy103-t08': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Gas Laws (Ideal vs Real Gases & Combined Trap Checks)

### Exam Recognition Clues
- **Unit Checklist for $PV = nRT$:** $P$ in $\\text{Pa}$, $V$ in $\\text{m}^3$ ($1\\,\\text{L} = 10^{-3}\\,\\text{m}^3$), $T$ in **K**, $R = 8.314\\,\\text{J/(mol K)}$.
- **Density Form:** $\\rho = \\frac{PM}{RT}$ (remember $M$ in $\\text{kg/mol}$!).
- **Dalton's Partial Pressures (gas collected over water!):** $P_{\\text{dry gas}} = P_{\\text{total}} - P_{\\text{water vapour}}$.
- **Van der Waals Real Gas Corrections:** $\\left(P + \\frac{an^2}{V^2}\\right)(V - nb) = nRT$, where **$a$** corrects for intermolecular attraction and **$b$** corrects for finite molecular volume! Gases behave most ideally at **HIGH $T$ and LOW $P$**.`,
  },

  'phy103-t09': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Thermodynamics (All 4 Processes on $P$–$V$ Diagrams)

### Complete 4-Process Master Matrix (Ideal Gas)
| Process | Held Constant | First Law Result | Work Done $W$ (by gas) |
| :--- | :---: | :---: | :---: |
| **Isobaric** | $P$ | $Q = \\Delta U + P\\Delta V$ | $P(V_2 - V_1)$ |
| **Isochoric (isovolumetric)** | $V$ | $Q = \\Delta U$ ($W=0$!) | **$0$** |
| **Isothermal** | $T$ ($\\Delta U = 0$!) | $Q = W$ | $nRT\\ln\\left(\\dfrac{V_2}{V_1}\\right)$ |
| **Adiabatic** | $Q = 0$ ($PV^\\gamma = \\text{const}$) | $W = -\\Delta U$ | $\\dfrac{P_1V_1 - P_2V_2}{\\gamma - 1}$ |

- **Exam Clue — Slope Comparison:** On a $P$–$V$ diagram, an **adiabat is ALWAYS steeper** than an isotherm by a factor of $\\gamma$ ($\\gamma > 1$)!`,
  },

  'phy103-t10': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: First Law of Thermodynamics (Sign Conventions & Cyclic Engines)

### Sign Convention Mastery (Double-Check Which Your Lecturer Uses!)
In the **engineering/physics standard** $\\Delta U = Q - W$:
- **$Q > 0$:** heat absorbed **BY** system; **$Q < 0$:** heat rejected.
- **$W > 0$:** work done **BY** gas (expansion, $V_2 > V_1$); **$W < 0$:** work done **ON** gas (compression).
- **For ANY complete cycle:** $\\Delta U_{\\text{cycle}} = 0 \\implies Q_{\\text{net}} = W_{\\text{net}} =$ **enclosed area of the $P$–$V$ loop**! (**Clockwise** loop $\\implies W > 0$, heat engine; **anticlockwise** $\\implies W < 0$, refrigerator!).
- **Mayer's Relation:** $C_P - C_V = R$ (always true for 1 mol ideal gas!).`,
  },
};
