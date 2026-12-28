export const MEE101_DERIVATIONS: Record<string, string> = {
  'mee101-t01': `
---

## Expanded Conceptual Guide, First-Principles Breakdown & Step-by-Step Worked Examples

### 1. Why Mechanical Engineering Is Called the "Mother of Engineering" (Deep Conceptual Explanation)
Mechanical Engineering applies **physics (mechanics, thermodynamics, fluid mechanics, materials science) + mathematics** to conceive, analyse, manufacture, and maintain **anything that moves, converts energy, or carries mechanical loads** — from micro-actuators and prosthetic joints to gas turbines, HVAC chillers, aircraft wings, and manufacturing robots.

### 2. Step-by-Step Worked Example: Decomposing a Real Mechanical System (Air Conditioner)
1. **Thermodynamics**: Vapour-compression refrigeration cycle transfers heat *against* its natural direction using work input ($\\text{COP} = Q_L / W_{\\text{in}}$).
2. **Fluid Mechanics**: Centrifugal compressor raises refrigerant pressure; axial fans move air across coils.
3. **Heat Transfer**: Finned copper tubes maximise surface area for forced convection.
4. **Solid Mechanics & Vibration**: Rubber anti-vibration mounts isolate compressor imbalance forces.
5. **Materials & Manufacturing**: Corrosion-resistant coated aluminium fins + brazed copper joints!
`,

  'mee101-t02': `
---

## Expanded Conceptual Guide, Historical Causality & Step-by-Step Worked Examples

### 1. Why Each Era Multiplied Human Mechanical Power (Deep Conceptual Explanation)
Track mechanical engineering history via **energy-density leaps**:
- **Muscle & Water/Wind** (ancient levers, pulleys, screws, Hero's *aeolipile*, waterwheels).
- **Coal & Steam** (Newcomen 1712 $\\to$ Watt 1769 $\\to$ Stephenson steam locomotive): freed factories from rivers!
- **Petroleum & Internal Combustion** (Otto 4-stroke 1876, Diesel 1892, Wright flyer 1903): compact portable power!
- **Gas Turbines, Nuclear & Robotics** (Whittle/von Ohain jet engines, CNC machining, CAD/CAM).
- **Modern Zero-Carbon & Mechatronics**: EV powertrains, wind turbines, biomimetic robotics, additive manufacturing!

### 2. Step-by-Step Worked Example: Thermal Efficiency Leap Across History
Compare useful shaft power from **100 MJ of fuel energy**:
- Early Newcomen atmospheric steam engine ($\\eta \\approx 1\\%$): **1 MJ** useful work (**99 MJ** wasted!).
- Watt separate-condenser engine ($\\eta \\approx 3\\%$): **3 MJ** useful work ($3\\times$ leap!).
- Modern automotive petrol engine ($\\eta \\approx 30\\%$): **30 MJ** useful work.
- Combined-cycle gas turbine (CCGT) power plant ($\\eta \\approx 60\\%$): **60 MJ** useful work!
`,

  'mee101-t03': `
---

## Expanded Conceptual Guide, Design Framework & Step-by-Step Worked Examples

### 1. Scope & Core Design Philosophy of Mechanical Engineering (Deep Conceptual Explanation)
Three overarching mechanical philosophies govern every product:
1. **Factor of Safety (FoS)**: $\\text{FoS} = \\frac{\\text{Material Yield/Ultimate Strength}}{\\text{Allowable Working Stress}}$ — always $> 1$ (e.g. $1.5$–$2.0$ aerospace where weight is critical; $3$–$6+$ cranes/elevators where safety dominates!).
2. **Design for X (DfX)**: Design for **Manufacturability** (DfM), **Assembly** (DfA), **Reliability**, **Maintenance**, and **Disassembly/Recycling**.
3. **First-Principles Validation**: Never trust intuition alone — balance forces, moments, mass, energy, and entropy!

### 2. Step-by-Step Worked Example: Sizing a Lift Cable Using Factor of Safety
**Problem**: A steel lift cable must carry max load $F = 20\\text{ kN}$ with steel yield strength $\\sigma_y = 400\\text{ MPa}$ and mandatory **$\\text{FoS} = 4.0$**. Find minimum cross-sectional area $A$!
- **Step 1 — Allowable working stress**: $\\sigma_{\\text{allow}} = \\frac{\\sigma_y}{\\text{FoS}} = \\frac{400}{4.0} = 100\\text{ MPa} = 100 \\times 10^6\\text{ Pa}$.
- **Step 2 — Minimum area**: $A = \\frac{F}{\\sigma_{\\text{allow}}} = \\frac{20\\,000}{100 \\times 10^6} = 2.0 \\times 10^{-4}\\text{ m}^2 = 200\\text{ mm}^2$.
- **Step 3 — Equivalent solid diameter**: $d = \\sqrt{\\frac{4A}{\\pi}} = \\sqrt{\\frac{800}{\\pi}} = \\mathbf{15.96\\text{ mm}}$ (select standard $16\\text{ mm}$ or larger wire rope!).
`,

  'mee101-t04': `
---

## Expanded Conceptual Guide, Discipline Map & Step-by-Step Worked Examples

### 1. The Four Major Branches of Mechanical Engineering (Deep Conceptual Explanation)
1. **Solid / Applied Mechanics & Design**: statics, dynamics, strength of materials, machine elements (gears, bearings, shafts), vibrations, CAD/FEA.
2. **Thermofluids & Energy Systems**: thermodynamics, heat transfer, fluid mechanics, HVAC, internal combustion engines, turbomachinery, power plants, renewables.
3. **Manufacturing, Industrial & Production**: machining, casting, welding, forming, CNC/CAD/CAM, metrology, quality control, operations research, supply chains.
4. **Mechatronics, Controls & Robotics**: sensors, actuators, feedback PID control, embedded systems, autonomous vehicles.

### 2. Step-by-Step Worked Example: Assigning Specialists to a Wind Turbine
- **Blade aerodynamics & tower wind drag** $\\to$ Thermofluids engineer.
- **Gearbox fatigue life, shaft torsion & tower buckling** $\\to$ Solid Mechanics / Design engineer.
- **Composite blade lay-up & automated factory quality control** $\\to$ Manufacturing/Production engineer.
- **Yaw/pitch motors & power-tracking feedback loop** $\\to$ Mechatronics / Controls engineer!
`,

  'mee101-t05': `
---

## Expanded Conceptual Guide, First-Principles Derivation & Step-by-Step Worked Examples

### 1. Statics vs. Dynamics vs. Mechanics of Materials (Deep Conceptual Explanation)
- **Statics**: rigid bodies at rest/constant velocity ($\\Sigma\\mathbf{F} = \\mathbf{0},\\; \\Sigma\\mathbf{M} = \\mathbf{0}$).
- **Dynamics**: accelerating bodies (*kinematics* = geometry of motion; *kinetics* = forces causing motion, $\\Sigma\\mathbf{F} = m\\mathbf{a},\\; \\Sigma\\mathbf{M} = I\\boldsymbol{\\alpha}$).
- **Mechanics of Materials**: **deformable** bodies — stress ($\\sigma = F/A$, shear $\\tau = V/A$), strain ($\\varepsilon = \\Delta L/L$), bending ($\\sigma = My/I$), torsion ($\\tau = Tr/J$).

### 2. Step-by-Step Worked Example: Maximum Bending Stress on a Simply Supported Shaft
**Problem**: A simply supported beam of length $L = 2.0\\text{ m}$ carries a central point load $P = 4000\\text{ N}$. Rectangular cross-section: width $b = 40\\text{ mm}$, height $h = 80\\text{ mm}$. Find maximum bending stress $\\sigma_{\\max}$!
- **Step 1 — Maximum bending moment at midspan**:
  $$M_{\\max} = \\frac{PL}{4} = \\frac{4000 \\times 2.0}{4} = 2000\\text{ N m}$$
- **Step 2 — Second moment of area $I = \\frac{bh^3}{12}$** (convert mm $\\to$ m!):
  $$I = \\frac{(0.040)(0.080)^3}{12} = \\frac{(0.040)(5.12 \\times 10^{-4})}{12} = 1.707 \\times 10^{-6}\\text{ m}^4$$
- **Step 3 — Distance to outer fibre $y_{\\max} = h/2 = 0.040\\text{ m}$, compute $\\sigma_{\\max} = \\frac{M y_{\\max}}{I}$**:
  $$\\sigma_{\\max} = \\frac{2000 \\times 0.040}{1.707 \\times 10^{-6}} = 4.69 \\times 10^7\\text{ Pa} = \\mathbf{46.9\\text{ MPa}}$$
- **Common Mistake**: Mixing $b$ and $h$ inside $bh^3/12$ (putting $h$ upright makes a beam **$4\\times$ stiffer** than laying it flat!).
`,

  'mee101-t06': `
---

## Expanded Conceptual Guide, First-Principles Derivation & Step-by-Step Worked Examples

### 1. Bernoulli's Equation & Steady-Flow Fluid Power (Deep Conceptual Explanation)
For an incompressible, inviscid fluid in steady streamlined flow, mechanical energy per unit volume stays constant (**Bernoulli's Equation**):
$$P + \\frac{1}{2}\\rho v^2 + \\rho gz = \\text{constant}$$
Combined with **Continuity** ($A_1 v_1 = A_2 v_2$): where a pipe **narrows**, velocity $v$ **increases** and static pressure $P$ **decreases** (Venturi effect, aircraft lift, carburettors!).

### 2. Step-by-Step Worked Example: Pump Hydraulic & Shaft Power
**Problem**: A pump lifts water ($\\rho = 1000\\text{ kg m}^{-3}$, $g = 9.81\\text{ m s}^{-2}$) at flow rate $Q = 0.020\\text{ m}^3\\text{ s}^{-1}$ through total head $H = 25\\text{ m}$. If pump efficiency is $\\eta = 75\\%$, find required electrical shaft power $P_{\\text{in}}$!
- **Step 1 — Hydraulic output power**:
  $$P_{\\text{out}} = \\rho g Q H = (1000)(9.81)(0.020)(25) = 4905\\text{ W} = 4.91\\text{ kW}$$
- **Step 2 — Input shaft power** ($P_{\\text{in}} = P_{\\text{out}} / \\eta$):
  $$P_{\\text{in}} = \\frac{4.905}{0.75} = \\mathbf{6.54\\text{ kW}}$$
- **Common Mistake**: Multiplying by $0.75$ instead of dividing (a real pump always needs **more** input power than its hydraulic output!).
`,

  'mee101-t07': `
---

## Expanded Conceptual Guide, First-Principles Derivation & Step-by-Step Worked Examples

### 1. Productivity, Quality & Break-Even Analysis (Deep Conceptual Explanation)
Industrial & Production Engineering turns prototypes into profitable, repeatable, defect-free output using Lean (eliminating 7 wastes: *TIMWOOD*), Six Sigma (reducing variability to $< 3.4$ defects/million), and **Break-Even Analysis**:
$$\\text{Total Cost} = FC + v\\cdot Q, \\qquad \\text{Revenue} = p\\cdot Q \\implies Q_{\\text{BE}} = \\frac{FC}{p - v}$$
(where $FC$ = fixed cost, $p$ = selling price/unit, $v$ = variable cost/unit, and $(p - v)$ = **unit contribution margin**!).

### 2. Step-by-Step Worked Example: Factory Break-Even Quantity
**Problem**: A workshop making machined brackets has fixed monthly cost $FC =$ ₦2,400,000, variable material+labour cost $v =$ ₦1,200/unit, selling price $p =$ ₦2,000/unit. Find monthly break-even units $Q_{\\text{BE}}$ and profit at $Q = 4{,}000$ units.
- **Step 1 — Contribution margin**: $p - v = 2000 - 1200 =$ ₦800/unit.
- **Step 2 — Break-even**: $Q_{\\text{BE}} = \\frac{2{,}400{,}000}{800} =$ **3,000 units/month**.
- **Step 3 — Profit at 4,000 units**: $(4000 - 3000) \\times 800 =$ **₦800,000/month**!
`,

  'mee101-t08': `
---

## Expanded Conceptual Guide, Cross-Disciplinary Matrix & Step-by-Step Worked Examples

### 1. Why Modern Systems Are Inherently Multidisciplinary (Deep Conceptual Explanation)
No major artefact is purely "mechanical" anymore — every discipline intersects Mechanical Engineering:
- **Electrical/Electronic**: electric motors, inverters, sensors, PCB cooling.
- **Civil/Structural**: HVAC ducts, elevators, bridge wind-loading, seismic dampers.
- **Chemical/Materials**: reactors, distillation heat exchangers, corrosion, metallurgy, polymers.
- **Computer/Software**: embedded firmware, robotics, CAD/CAE/digital twins.
- **Biomedical**: artificial knees, heart valves, MRI cryogenics, surgical robots!

### 2. Step-by-Step Worked Example: Electric Vehicle (EV) Interface Map
1. **Mechanical**: chassis crashworthiness, suspension kinematics, reduction gearbox, battery thermal cooling plates.
2. **Electrical**: high-voltage traction battery, silicon-carbide inverter, permanent-magnet motor windings.
3. **Chemical/Materials**: lithium-ion cathode chemistry, thermal runaway flame retardants.
4. **Software**: Battery Management System (BMS), regenerative braking controller, ADAS!
`,

  'mee101-t09': `
---

## Expanded Conceptual Guide, Innovation Frameworks & Step-by-Step Worked Examples

### 1. Modern Mechanical Innovation Frontiers (Deep Conceptual Explanation)
Key transformation engines in mechanical engineering today:
- **Additive Manufacturing (3D Printing)**: builds complex organic topology-optimised parts impossible to mill or cast (e.g. hollow titanium jet-engine brackets cutting weight by 40%!).
- **Biomimicry**: copying nature's tested geometries (Shinkansen bullet-train nose modelled on kingfisher beak to stop tunnel sonic booms!).
- **Soft Robotics & Smart Materials**: shape-memory alloys (Nitinol), piezoelectric actuators.
- **Frugal Engineering**: reliable agricultural dryers, treadle pumps, solar cold-rooms tailored to West African climates!

### 2. Step-by-Step Worked Example: Weight-Saving Ratio Analysis
Switching an aerospace bracket from machined aluminium ($1.80\\text{ kg}$) to topology-optimised 3D-printed titanium ($1.08\\text{ kg}$):
- Percentage mass reduction $= \\frac{1.80 - 1.08}{1.80} \\times 100\\% = \\frac{0.72}{1.80} \\times 100\\% = \\mathbf{40\\%}$! (Over a 25-year aircraft life, each kg saved burns thousands fewer litres of jet fuel!)
`,

  'mee101-t10': `
---

## Expanded Conceptual Guide, Real-World Mapping & Step-by-Step Worked Examples

### 1. Everyday & Industrial Applications of Mechanical Engineering (Deep Conceptual Explanation)
Map applications across 6 sectors: (1) **Power & Energy** (turbines, solar trackers, hydro); (2) **Transport** (cars, trains, aircraft, ships); (3) **Agriculture & Food** (harvesters, cassava mills, cold chains); (4) **Healthcare** (prosthetics, ventilators, centrifuges); (5) **Building Services** (HVAC, lifts, fire sprinklers); (6) **Defence & Aerospace** (rockets, satellites, drones).

### 2. Step-by-Step Worked Example: Sizing a Cold-Chain Produce Store
A rural tomato cooperative needs to prevent **40% post-harvest spoilage**. A mechanical engineer sizes:
- **Insulation thickness** ($R$-value of polyurethane walls limiting heat gain $Q = UA\\Delta T$).
- **Refrigeration load** (product sensible heat $mc\\Delta T$ + respiration heat + door-infiltration load).
- **Power match** (off-grid solar PV + phase-change thermal ice battery for night hold-over!).
`,

  'mee101-t11': `
---

## Expanded Conceptual Guide, Societal Impact & Step-by-Step Worked Examples

### 1. Dual-Use Responsibility & Appropriate Technology (Deep Conceptual Explanation)
Every mechanical invention carries both **upsides** (mobility, clean water, life expectancy, food security) and **externalities** (air pollution, noise, traffic fatalities, resource depletion, job displacement). **Appropriate technology** selects solutions that are locally maintainable, affordable, culturally accepted, and environmentally sound — not just imported cutting-edge hardware that breaks down with no spare parts!

### 2. Step-by-Step Worked Example: Evaluating a Village Water Pump Design
Compare an imported sealed high-tech electric pump vs. a standardised **Afridev handpump**:
- Sealed pump needs continuous grid power + specialist foreign spares $\\implies$ fails permanently after 8 months.
- Afridev uses replaceable PVC/rubber seals swapped locally in 20 minutes with simple wrenches $\\implies$ **95%+ uptime** for 15 years!
`,

  'mee101-t12': `
---

## Expanded Conceptual Guide, Ethical Reasoning & Step-by-Step Worked Examples

### 1. Core Ethical Duties of Mechanical Engineers (Deep Conceptual Explanation)
Under **COREN / NSE / ASME** codes:
1. Public safety, health, and welfare **above** employer revenue or schedule!
2. Practise strictly within areas of verified **competence** (never stamp structural/pressure designs you aren't qualified for!).
3. Disclose **conflicts of interest** (kickbacks from suppliers, owning shares in a bidding vendor).
4. Issue objective, truthful reports (never falsify weld X-rays, fatigue tests, or emissions data — remember the *Dieselgate* scandal!).

### 2. Step-by-Step Worked Example: Resolving a Supplier Kickback Dilemma
A valve vendor offers you a personal "consultation bonus" of 5% to specify their brand on an oil-pipeline tender even though it fails API pressure-testing specs.
- **Violations**: (1) Compromises **public safety** (catastrophic rupture risk!); (2) **Conflict of interest / bribery**; (3) Violates **objective truthful specification**.
- **Required action**: Reject immediately, document the attempted inducement, report to procurement/ethics compliance, and specify **only** independently certified API-compliant valves!
`,

  'mee101-t13': `
---

## Expanded Conceptual Guide, Life-Cycle Thinking & Step-by-Step Worked Examples

### 1. Cradle-to-Grave Life-Cycle Assessment (LCA) & Circular Economy (Deep Conceptual Explanation)
Sustainability evaluates **4 full lifecycle stages**: (1) Raw material extraction; (2) Manufacturing & transport; (3) Use-phase energy/emissions; (4) End-of-life (reuse, remanufacture, recycle vs. landfill!).
Follow the **Circular Hierarchy**: *Refuse/Reduce $\\to$ Reuse $\\to$ Repair/Remanufacture $\\to$ Recycle $\\to$ Recover energy $\\to$ Landfill (last resort!)*

### 2. Step-by-Step Worked Example: Carbon Footprint of Motor Efficiency Upgrade
A factory runs a $75\\text{ kW}$ electric motor for $6000\\text{ h/yr}$ (grid emission factor $0.50\\text{ kg CO}_2/\\text{kWh}$). Upgrading from standard ($\\eta_1 = 88\\%$) to premium efficiency ($\\eta_2 = 95\\%$):
- **Old input power**: $75 / 0.88 = 85.23\\text{ kW}$.
- **New input power**: $75 / 0.95 = 78.95\\text{ kW}$.
- **Annual electricity saved**: $(85.23 - 78.95) \\times 6000 = 37{,}680\\text{ kWh/yr}$.
- **Annual $\\text{CO}_2$ avoided**: $37{,}680 \\times 0.50 = \\mathbf{18{,}840\\text{ kg CO}_2 = 18.8\\text{ tonnes CO}_2/\\text{yr}}$ (from ONE single motor!).
`,

  'mee101-t14': `
---

## Expanded Conceptual Guide, Renewable Formulas & Step-by-Step Worked Examples

### 1. Fundamental Power Equations for Renewables (Deep Conceptual Explanation)
1. **Solar PV**: $P = G \\cdot A \\cdot \\eta$ ($G$ = irradiance $\\text{W m}^{-2}$, $A$ = panel area, $\\eta$ = efficiency $\\sim 18$–$22\\%$).
2. **Wind Turbine**: $P = \\frac{1}{2}\\rho A v^3 C_p$ (**Betz Limit**: maximum theoretical $C_p = \\frac{16}{27} \\approx 59.3\\%$ — no turbine can ever extract 100% of wind energy because air must still exit behind the rotor!). Notice power scales with **$v^3$** — doubling wind speed gives **$8\\times$** more power!
3. **Hydroelectric**: $P = \\eta \\rho g Q H$.
4. **Energy Storage**: solves intermittency (Li-ion/LFP batteries, pumped-storage hydro, green hydrogen).

### 2. Step-by-Step Worked Example: Wind Turbine Power Check
**Problem**: A wind turbine has blade length (radius) $R = 10\\text{ m}$, air density $\\rho = 1.2\\text{ kg m}^{-3}$, wind speed $v = 8.0\\text{ m s}^{-1}$, and overall power coefficient $C_p = 0.40$. Calculate electrical output $P$!
- **Step 1 — Swept area**: $A = \\pi R^2 = \\pi(10)^2 = 314.2\\text{ m}^2$.
- **Step 2 — Cube wind speed**: $v^3 = 8^3 = 512\\text{ m}^3\\text{ s}^{-3}$.
- **Step 3 — Compute power**:
  $$P = \\frac{1}{2}(1.2)(314.2)(512)(0.40) = 38{,}608\\text{ W} = \\mathbf{38.6\\text{ kW}}$$
- **Common Mistake**: Using $v^2$ instead of **$v^3$**, or ignoring the Betz Limit ($C_p \\le 0.593$)!
`,
};
