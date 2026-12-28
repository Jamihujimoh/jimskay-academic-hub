export const PHY103_EXAMPLES_A: Record<string, string> = {
  'phy103-t01': `

## Step-by-Step Worked Examples Bank: Temperature & Heat

### Example 1 — Faulty Thermometer Calibration
**Problem:** A faulty mercury thermometer reads $-2^\\circ\\text{C}$ in pure melting ice and $103^\\circ\\text{C}$ in boiling water. What is the **true** temperature when it reads $40^\\circ\\text{C}$?
- **Step 1 — Write linear proportion:** $\\dfrac{X - X_{\\text{ice}}}{X_{\\text{steam}} - X_{\\text{ice}}} = \\dfrac{C}{100}$.
- **Step 2 — Substitute:** $\\dfrac{40 - (-2)}{103 - (-2)} = \\dfrac{C}{100} \\implies \\dfrac{42}{105} = \\dfrac{C}{100}$.
- **Step 3 — Solve:** $0.40 \\times 100 = \\mathbf{40.0^\\circ\\text{C}}$ *(coincidentally crosses exact at $40^\\circ\\text{C}$!)*.`,

  'phy103-t02': `

## Step-by-Step Worked Examples Bank: Thermal Expansion

### Example 1 — Steel Railway Track Expansion & Thermal Stress
**Problem:** A $20.0\\,\\text{m}$ steel rail ($\\alpha = 1.2\\times 10^{-5}\\,\\text{K}^{-1}$, $Y = 2.0\\times 10^{11}\\,\\text{Pa}$) is heated from $20^\\circ\\text{C}$ to $45^\\circ\\text{C}$. Find **(a)** free gap needed and **(b)** thermal stress if rigidly clamped.
- **Step 1 — $\\Delta T = 45 - 20 = 25\\,\\text{K}$.**
- **Step 2 — Free expansion:** $\\Delta L = L\\alpha\\Delta T = 20(1.2\\times 10^{-5})(25) = \\mathbf{6.0\\times 10^{-3}\\,\\text{m} = 6.0\\,\\text{mm}}$.
- **Step 3 — Clamped thermal stress:** $\\sigma = Y\\alpha\\Delta T = (2.0\\times 10^{11})(1.2\\times 10^{-5})(25) = \\mathbf{6.0\\times 10^7\\,\\text{Pa} = 60\\,\\text{MPa}}$.`,

  'phy103-t03': `

## Step-by-Step Worked Examples Bank: Heat Capacity & Specific Heat

### Example 1 — Continuous-Flow Calorimeter (Eliminating Heat Loss!)
**Problem:** In Trial 1, $15\\,\\text{W}$ heats water flowing at $0.05\\,\\text{kg/min}$ by $4^\\circ\\text{C}$. In Trial 2, $29\\,\\text{W}$ heats water flowing at $0.10\\,\\text{kg/min}$ by the **same** $4^\\circ\\text{C}$. Find $c$.
- **Step 1 — Convert flow rates to $\\text{kg/s}$:** $\\dot{m}_1 = \\frac{0.05}{60}$, $\\dot{m}_2 = \\frac{0.10}{60}$, so $\\Delta\\dot{m} = \\frac{0.05}{60} = 8.333\\times 10^{-4}\\,\\text{kg/s}$.
- **Step 2 — Subtract equations (kills heat loss $H$!):**
  $$c = \\frac{P_2 - P_1}{(\\dot{m}_2 - \\dot{m}_1)\\Delta T} = \\frac{29 - 15}{(8.333\\times 10^{-4})(4)} = \\frac{14}{3.333\\times 10^{-3}} = \\mathbf{4200\\,\\text{J/(kg K)}}$$`,

  'phy103-t04': `

## Step-by-Step Worked Examples Bank: Calorimetry

### Example 1 — Method of Mixtures Including Calorimeter Cup
**Problem:** A $200\\,\\text{g}$ heated copper block ($c_{\\text{Cu}} = 390\\,\\text{J/kg K}$) at $100^\\circ\\text{C}$ is dropped into $150\\,\\text{g}$ of water ($c_w = 4200$) inside a $100\\,\\text{g}$ aluminium calorimeter ($c_{\\text{Al}} = 900$) initially at $20^\\circ\\text{C}$. Find final temperature $T_f$.
- **Step 1 — Heat lost by copper:** $0.20(390)(100 - T_f) = 78(100 - T_f)$.
- **Step 2 — Heat gained by water + Al cup:**
  $$[0.15(4200) + 0.10(900)](T_f - 20) = (630 + 90)(T_f - 20) = 720(T_f - 20)$$
- **Step 3 — Equate and solve:**
  $$7800 - 78T_f = 720T_f - 14400 \\implies 798T_f = 22200 \\implies \\mathbf{T_f = 27.8^\\circ\\text{C}}$$`,

  'phy103-t05': `

## Step-by-Step Worked Examples Bank: Change of State & Latent Heat

### Example 1 — Steam Condensed Into Cold Water
**Problem:** How much steam at $100^\\circ\\text{C}$ must condense into $500\\,\\text{g}$ of water at $20^\\circ\\text{C}$ to raise it to $60^\\circ\\text{C}$? ($c_w = 4.2\\,\\text{J/g K}, L_v = 2260\\,\\text{J/g}$).
- **Step 1 — Heat gained by cold water:** $Q = 500(4.2)(60 - 20) = 84{,}000\\,\\text{J}$.
- **Step 2 — Heat lost per gram of steam (condense + cool from $100\\to 60^\\circ\\text{C}$!):**
  $$q = L_v + c_w(100 - 60) = 2260 + 4.2(40) = 2260 + 168 = 2428\\,\\text{J/g}$$
- **Step 3 — Divide:** $m = \\dfrac{84{,}000}{2428} = \\mathbf{34.6\\,\\text{g}}$.`,

  'phy103-t06': `

## Step-by-Step Worked Examples Bank: Heat Transfer

### Example 1 — Stefan–Boltzmann Blackbody Radiation Power
**Problem:** A spherical filament ($e = 0.8$, surface area $A = 2.0\\times 10^{-4}\\,\\text{m}^2$) glows at $1227^\\circ\\text{C}$ ($\\sigma = 5.67\\times 10^{-8}\\,\\text{W m}^{-2}\\text{K}^{-4}$). Find radiated power and peak wavelength $\\lambda_{\\max}$.
- **Step 1 — Convert to Kelvin:** $T = 1227 + 273 = 1500\\,\\text{K}$.
- **Step 2 — Radiated power:**
  $$P = e\\sigma A T^4 = (0.8)(5.67\\times 10^{-8})(2.0\\times 10^{-4})(1500)^4 = (9.072\\times 10^{-12})(5.0625\\times 10^{12}) = \\mathbf{45.9\\,\\text{W}}$$
- **Step 3 — Wien's peak wavelength:** $\\lambda_{\\max} = \\dfrac{2.90\\times 10^{-3}}{1500} = \\mathbf{1.93\\times 10^{-6}\\,\\text{m} = 1.93\\,\\mu\\text{m}}$ (infrared!).`,

  'phy103-t07': `

## Step-by-Step Worked Examples Bank: Kinetic Theory of Gases

### Example 1 — RMS Speed of Oxygen vs Helium at $300\\,\\text{K}$
**Problem:** Find $v_{\\text{rms}}$ of $\\ce{O2}$ ($M = 0.032\\,\\text{kg/mol}$) at $27^\\circ\\text{C}$ ($R = 8.314$).
- **Step 1 — Convert $T$:** $T = 27 + 273 = 300\\,\\text{K}$.
- **Step 2 — Apply $v_{\\text{rms}} = \\sqrt{\\dfrac{3RT}{M}}$:**
  $$v_{\\text{rms}} = \\sqrt{\\frac{3(8.314)(300)}{0.032}} = \\sqrt{233{,}831} = \\mathbf{483.6\\,\\text{m/s}}$$`,

  'phy103-t08': `

## Step-by-Step Worked Examples Bank: Gas Laws

### Example 1 — Combined Gas Law Scuba Bubble Problem
**Problem:** An air bubble of volume $2.0\\,\\text{cm}^3$ rises from the bottom of a lake ($P_1 = 3.0\\,\\text{atm}, T_1 = 7^\\circ\\text{C}$) to the surface ($P_2 = 1.0\\,\\text{atm}, T_2 = 27^\\circ\\text{C}$). Find its new volume.
- **Step 1 — Convert BOTH temperatures to Kelvin:** $T_1 = 280\\,\\text{K}$, $T_2 = 300\\,\\text{K}$.
- **Step 2 — Apply $\\dfrac{P_1 V_1}{T_1} = \\dfrac{P_2 V_2}{T_2}$:**
  $$V_2 = V_1\\left(\\frac{P_1}{P_2}\\right)\\left(\\frac{T_2}{T_1}\\right) = 2.0\\left(\\frac{3.0}{1.0}\\right)\\left(\\frac{300}{280}\\right) = \\mathbf{6.43\\,\\text{cm}^3}$$`,

  'phy103-t09': `

## Step-by-Step Worked Examples Bank: Thermodynamics

### Example 1 — Adiabatic Compression of Air ($\\gamma = 1.4$)
**Problem:** Air at $P_1 = 100\\,\\text{kPa}, T_1 = 300\\,\\text{K}$ is compressed adiabatically to $\\frac{1}{8}$ of its original volume ($V_2 = V_1/8$). Find final pressure $P_2$ and temperature $T_2$.
- **Step 1 — Final pressure:** $P_2 = P_1(V_1/V_2)^\\gamma = 100(8)^{1.4} = 100(18.38) = \\mathbf{1838\\,\\text{kPa}}$.
- **Step 2 — Final temperature:** $T_2 = T_1(V_1/V_2)^{\\gamma - 1} = 300(8)^{0.4} = 300(2.297) = \\mathbf{689\\,\\text{K}}$ ($416^\\circ\\text{C}$ — why diesel engines need NO spark plugs!).`,

  'phy103-t10': `

## Step-by-Step Worked Examples Bank: First Law of Thermodynamics

### Example 1 — Isothermal Expansion + Isobaric Compression
**Problem:** $2.0\\,\\text{mol}$ of ideal gas expands isothermally at $300\\,\\text{K}$ from $10\\,\\text{L}$ to $30\\,\\text{L}$ ($R=8.314$). Find $W$, $\\Delta U$, and $Q$.
- **Step 1 — Isothermal means $\\Delta T = 0 \\implies \\mathbf{\\Delta U = 0}$.**
- **Step 2 — Work done BY gas:**
  $$W = nRT\\ln\\left(\\frac{V_2}{V_1}\\right) = 2.0(8.314)(300)\\ln(3) = 4988.4(1.0986) = \\mathbf{+5480\\,\\text{J}}$$
- **Step 3 — First Law ($Q = \\Delta U + W$):** $\\mathbf{Q = +5480\\,\\text{J}}$ (absorbed from reservoir!).`,
};
