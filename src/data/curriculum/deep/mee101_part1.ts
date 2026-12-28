import type { DeepTopicNote } from './mth101_part1';

export const MEE101_DEEP_PART1: Record<string, DeepTopicNote> = {
  'mee101-t01': {
    estimatedMinutes: 45,
    objectives: [
      'Define engineering formally (ABET/COREN perspective) and distinguish scientists, engineers, technologists, and technicians.',
      'Execute the complete Engineering Design Process from problem framing through prototyping, testing, and iteration.',
      'Apply weighted decision matrices and engineering economics basics to compare competing design alternatives.',
    ],
    fullNoteMarkdown: `## 1. Defining Engineering & the Engineering Design Process
**Engineering** is the creative, mathematical, and scientific discipline of designing, analysing, building, and optimising safe, economical, and sustainable systems, structures, machines, and processes for human benefit. While a *scientist* asks **"Why does nature behave this way?"**, an *engineer* asks **"How can we harness natural laws reliably, safely, and affordably to solve a human need?"**

### The 8-Step Engineering Design Process
1. **Define the Problem & Constraints** (performance specs, budget, codes/standards, safety, environment).
2. **Research & Benchmarking** (existing patents, standards, failure modes).
3. **Brainstorm / Concept Generation** (divergent thinking, morphological charts).
4. **Concept Evaluation** (weighted decision matrix / Pugh matrix).
5. **Detailed Engineering Analysis** (free-body diagrams, CAD, FEA/CFD, material selection).
6. **Prototyping & Fabrication** (rapid prototyping, tolerance stacks).
7. **Testing & Validation** (verify against specifications, factor of safety).
8. **Documentation, Deployment & Lifecycle Iteration** (drawings, BOM, O&M manual, recycling).

## 2. Worked Examples

### Worked Example 1 — Weighted Decision Matrix for Rural Water Pump Design
**Problem:** An engineering team must select a solar borehole pump for an off-grid community in Osun State using three candidates (**A: Submersible DC centrifugal**, **B: Helical-rotor positive displacement**, **C: Surface piston pump**). Weights: Reliability $30\\%$, Total Lifecycle Cost $25\\%$, Head Performance ($60\\,\\text{m}$) $25\\%$, Local Maintainability $20\\%$. Scores (1–5):
- A: Rel $4$, Cost $4$, Head $3$, Maint $3$
- B: Rel $5$, Cost $3$, Head $5$, Maint $4$
- C: Rel $3$, Cost $5$, Head $2$, Maint $4$
Calculate weighted totals and justify the recommendation (including technical reason why C fails a $60\\,\\text{m}$ suction head!).

**Solution:**
| Criterion | Weight | A (Centrifugal) | B (Helical Rotor) | C (Surface Piston) |
| :--- | :---: | :---: | :---: | :---: |
| Reliability | $0.30$ | $1.20$ | $1.50$ | $0.90$ |
| Lifecycle Cost | $0.25$ | $1.00$ | $0.75$ | $1.25$ |
| Head ($60\\,\\text{m}$) | $0.25$ | $0.75$ | $1.25$ | $0.50$ |
| Maintainability | $0.20$ | $0.60$ | $0.80$ | $0.80$ |
| **Total Score** | **$1.00$** | **$3.55$** | **$\\mathbf{4.30}$** | **$3.45$** |

**Recommendation:** Select **Candidate B (Helical-Rotor Submersible)** ($4.30/5.00$). Note a decisive *physical constraint*: Candidate C (surface suction) is **physically impossible** beyond the atmospheric suction limit ($h_{\\max} \\approx P_{\\text{atm}}/(\\rho g) \\approx 10.3\\,\\text{m}$ theoretical, $\\sim 7\\,\\text{m}$ practical!). Always apply **pass/fail physical feasibility gates** before scoring matrices!

## 3. Common Mistakes & Exam Traps
1. **Treating engineering as "building things without math":** Engineering designs are quantitatively verified by physics, tolerances, and codes *before* fabrication.
2. **Scoring infeasible concepts:** Always eliminate options violating physical laws (e.g., suction $> 10.3\\,\\text{m}$, efficiency $> \\eta_{\\text{Carnot}}$) before weighting!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Compute the maximum theoretical suction lift of water at $P_{\\text{atm}} = 101.3\\,\\text{kPa}$.
   - *Solution:* $h = \\dfrac{101{,}300}{(1000)(9.81)} = \\mathbf{10.33\\,\\text{m}}$.`,
    keyEquations: [
      { label: 'Weighted Decision Score', expression: 'S_j = \\sum_{i=1}^n w_i\\,s_{ij} \\quad (\\sum w_i = 1)' },
      { label: 'Atmospheric Suction Limit', expression: 'h_{\\max} = \\frac{P_{\\text{atm}}}{\\rho g} \\approx 10.3\\,\\text{m}' },
    ],
    examTips: [
      'Always list **constraints vs. criteria**: constraints are hard pass/fail limits; criteria are scored trade-offs.',
    ],
  },

  'mee101-t02': {
    estimatedMinutes: 40,
    objectives: [
      'Trace major historical eras of mechanical engineering from ancient simple machines through the Industrial Revolutions (Industry 1.0–4.0).',
      'Analyse landmark inventions (Archimedes screw, Watt steam engine, Bessemer steel, internal combustion, CNC, additive manufacturing) and their societal impacts.',
    ],
    fullNoteMarkdown: `## 1. Historical Eras & the Four Industrial Revolutions
| Era | Period | Defining Mechanical Breakthroughs | Energy Source / Paradigm |
| :--- | :---: | :--- | :--- |
| **Antiquity** | $3000\\,\\text{BCE} - 500\\,\\text{CE}$ | Lever, pulley, wedge, screw, Archimedes’ screw, waterwheel, gears (Antikythera) | Muscle, wind, hydro |
| **Medieval / Islamic Golden Age** | $500 - 1700$ | Crankshaft & connecting rod (Al-Jazari), mechanical clocks, camshafts, windmills | Water, wind, animal |
| **Industry 1.0 (1st IR)** | $1760 - 1840$ | **James Watt’s separate-condenser steam engine**, textile mills, steam locomotives | **Coal / Steam** (mechanisation) |
| **Industry 2.0 (2nd IR)** | $1870 - 1914$ | Bessemer steel, **Otto/Diesel IC engines**, assembly line (Ford), interchangeable parts | **Oil & Electricity** (mass production) |
| **Industry 3.0 (3rd IR)** | $1969 - 2000$ | **CNC machining**, PLCs, robotics, CAD/CAM/FEA, turbofans, nuclear plants | **Electronics / IT** (automation) |
| **Industry 4.0 (4th IR)** | $2010 - \\text{present}$ | **IIoT, Digital Twins**, AI predictive maintenance, cobots, **metal 3D printing** | **Cyber-physical systems** |

## 2. Worked Examples

### Worked Example 1 — Thermal Efficiency Jump from Newcomen to Watt to Modern CCGT
**Problem:** Early Newcomen atmospheric steam engines achieved $\\eta \\approx 1\\%$; Watt’s separate condenser reached $\\eta \\approx 3 - 5\\%$; modern combined-cycle gas-steam turbines reach $\\eta \\approx 60\\%$. How many **tonnes of coal** ($\\text{HHV} = 28\\,\\text{MJ kg}^{-1}$) are required to generate **$1\\,\\text{GWh}$** ($3.6 \\times 10^{12}\\,\\text{J}$) of mechanical work under each technology?

**Solution:**
Fuel energy input $Q = W / \\eta$, coal mass $m = Q / (28\\times 10^6\\,\\text{J kg}^{-1})$:
- **Newcomen ($1\\%$):** $Q = 3.6\\times 10^{14}\\,\\text{J} \\implies m = \\mathbf{12{,}860\\text{ tonnes}}$!
- **Watt ($4\\%$):** $Q = 9.0\\times 10^{13}\\,\\text{J} \\implies m = \\mathbf{3{,}214\\text{ tonnes}}$ ($4\\times$ savings — unlocked profitable mining worldwide!).
- **Modern Combined Cycle ($60\\%$):** $Q = 6.0\\times 10^{12}\\,\\text{J} \\implies m = \\mathbf{214\\text{ tonnes}}$ (**$60\\times$ cleaner and cheaper** than Newcomen!).

## 3. Common Mistakes & Exam Traps
1. **Crediting James Watt with inventing the steam engine:** Thomas Newcomen built the first practical piston steam engine (1712); **Watt dramatically improved its efficiency** with a **separate condenser** (1769)!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Name two core mechanical innovations credited to Ibn al-Razzaz al-Jazari ($1206\\,\\text{CE}$).
   - *Solution:* The **crankshaft–connecting rod** mechanism (converting rotary to reciprocating motion) and programmable water clocks/automata.`,
    keyEquations: [
      { label: 'Fuel Requirement vs Efficiency', expression: 'm_{\\text{fuel}} = \\frac{W_{\\text{out}}}{\\eta \\cdot \\text{HHV}}' },
    ],
    examTips: [
      'Tie every Industrial Revolution to its signature **energy source + manufacturing paradigm** (1.0 Steam/Mechanisation, 2.0 Oil-Electricity/Mass Production, 3.0 Electronics/Automation, 4.0 Cyber-Physical/Digital Twins).',
    ],
  },

  'mee101-t03': {
    estimatedMinutes: 35,
    objectives: [
      'Articulate the core philosophy of mechanical engineering: transforming energy, materials, and information into safe, functional, optimised machines.',
      'Explain the dual-pillar structure of mechanical engineering (Mechanics/Design vs. Thermo-Fluids) plus manufacturing and controls.',
      'Apply **Factor of Safety ($\\text{FoS}$)** and lifecycle engineering trade-offs (performance vs. cost vs. safety vs. sustainability).',
    ],
    fullNoteMarkdown: `## 1. Philosophy, Scope & the Four Pillars of Mechanical Engineering
Mechanical engineering is often called the **"broadest engineering discipline"** because nearly every physical product requires structural integrity, energy conversion, materials selection, or manufacturing.
1. **Mechanics, Design & Materials** (statics, dynamics, strength of materials, machine design, vibrations, tribology).
2. **Thermal & Fluid Sciences** (thermodynamics, fluid mechanics, heat transfer, HVAC, power generation, propulsion).
3. **Manufacturing, Industrial & Production** (machining, casting, welding, metrology, lean/Six Sigma, supply chains).
4. **Mechatronics, Controls & Robotics** (sensors, actuators, PID feedback, embedded automation).

### Factor of Safety (FoS) Design Philosophy
$$\\text{FoS} = \\frac{\\text{Material Failure Stress (Yield or UTS)}}{\\text{Maximum Working / Allowable Stress}} = \\frac{\\sigma_y}{\\sigma_{\\text{allow}}}$$
Typical ranges: Aerospace ($1.2 - 1.5$, weight-critical, strict inspection); Automotive/Machinery ($2.0 - 3.0$); Lifting cranes / elevators ($5.0 - 10.0$, human life critical!).

## 2. Worked Examples

### Worked Example 1 — Selecting Safe Shaft Diameter Under Factor of Safety
**Problem:** A steel tie-rod in a pedestrian footbridge must carry a maximum axial tensile load of $F = 120\\,\\text{kN}$. Structural steel has yield strength $\\sigma_y = 250\\,\\text{MPa}$. Using a design Factor of Safety $\\text{FoS} = 2.5$, compute the minimum required circular rod diameter $d$.

**Solution:**
1. Allowable working stress: $\\sigma_{\\text{allow}} = \\dfrac{\\sigma_y}{\\text{FoS}} = \\dfrac{250}{2.5} = \\mathbf{100\\,\\text{MPa}}$.
2. Minimum cross-sectional area: $A_{\\min} = \\dfrac{F}{\\sigma_{\\text{allow}}} = \\dfrac{120{,}000}{100\\times 10^6} = 1.20\\times 10^{-3}\\,\\text{m}^2$.
3. Solve for diameter ($A = \\pi d^2/4$):
   $$d_{\\min} = \\sqrt{\\frac{4 A_{\\min}}{\\pi}} = \\sqrt{\\frac{4(1.20\\times 10^{-3})}{\\pi}} = \\mathbf{0.0391\\,\\text{m} = 39.1\\,\\text{mm}}$$
   *Engineering practice:* round UP to the next **standard stock bar size**, e.g., **$\\mathbf{40\\,\\text{mm}}$**!

## 3. Common Mistakes & Exam Traps
1. **Rounding minimum safe diameter *down*:** Always round UP to the next standard manufactured stock size!
2. **Using UTS instead of Yield Strength** for ductile steel components — permanent plastic yielding already constitutes structural failure!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Why do aerospace structures use lower $\\text{FoS}$ ($\\sim 1.4$) than passenger elevators ($\\sim 8 - 10$)?
   - *Solution:* Aircraft are severely weight-penalised, operate with tightly quantified loads, and undergo rigorous non-destructive testing; elevators prioritize ultra-long unattended public safety margins.`,
    keyEquations: [
      { label: 'Factor of Safety', expression: '\\text{FoS} = \\frac{\\sigma_y}{\\sigma_{\\text{allow}}}, \\quad d_{\\min} = \\sqrt{\\frac{4F\\,\\text{FoS}}{\\pi\\sigma_y}}' },
    ],
    examTips: [
      'Always mention **standard stock sizing** after computing theoretical minimum dimensions.',
    ],
  },

  'mee101-t04': {
    estimatedMinutes: 35,
    objectives: [
      'Distinguish all major specialisations of mechanical engineering and map each to core 100–500 level courses and career sectors.',
      'Select the appropriate specialisation(s) for complex multi-disciplinary engineering projects.',
    ],
    fullNoteMarkdown: `## 1. Specialisations & Industry Mapping Matrix
| Specialisation | Core Technical Focus | Signature Tools | Typical Career Industries |
| :--- | :--- | :--- | :--- |
| **Solid Mechanics & Machine Design** | Stress, fatigue, gears, shafts, bearings, vibration | SolidWorks, ANSYS FEA | Automotive, rail, heavy machinery |
| **Thermo-Fluids & Energy** | Power plants, turbines, HVAC, refrigeration, CFD | MATLAB, ANSYS Fluent | Power, oil & gas, solar/wind energy |
| **Manufacturing & Production** | CNC, casting, welding, tooling, quality (SPC) | Mastercam, Minitab | Steelworks, assembly plants, aerospace |
| **Industrial & Systems** | Ergonomics, scheduling, operations research, Lean | Arena, Excel Solver | Logistics, hospitals, banking, factories |
| **Mechatronics & Robotics** | Actuators, sensors, PID control, embedded systems | Simulink, ROS, Arduino/PLC | Automation, UAVs, medical robots |
| **Automotive / Aerospace** | Propulsion, aerodynamics, vehicle dynamics, NVH | CATIA, Wind tunnel | Vehicle OEMs, airlines, defence |
| **Biomechanical / Materials** | Prosthetics, implants, composites, corrosion | Abaqus, SEM | Healthcare devices, polymer/alloy plants |

## 2. Worked Examples

### Worked Example 1 — Multidisciplinary Project Team Allocation
**Problem:** Assign four core mechanical specialisations to design a **commercial solar-powered cold-storage room** for Nigerian tomato farmers and state one quantifiable deliverable for each specialist.

**Solution:**
1. **Thermo-Fluids / HVAC Engineer:** calculates total cooling load ($Q_{\\text{tot}}$ in kW), sizes vapour-compression refrigeration cycle, evaporator, and phase-change thermal battery.
2. **Materials & Structural Design Engineer:** selects polyurethane sandwich-panel insulation (minimising $U$-value), designs load-bearing steel racking, and checks thermal-bridge stress.
3. **Energy Systems Engineer:** sizes PV array ($\\text{kWp}$), MPPT charge controller, and LiFePO₄ storage for 48-hour rainy-season autonomy.
4. **Manufacturing & Industrial Engineer:** establishes modular sheet-metal assembly flow, bill of materials (BOM), preventive maintenance schedule, and lifecycle cost/kg of preserved produce.

## 3. Common Mistakes & Exam Traps
1. **Viewing specialisations as isolated silos:** Modern engineering products demand integrated **cross-functional teams**.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Which specialisation handles **failure analysis by repeated cyclic loading below yield stress**?
   - *Solution:* **Solid Mechanics / Materials (Fatigue & Fracture Mechanics)**.`,
    keyEquations: [
      { label: 'Cooling Load Check', expression: '\\dot{Q}_{\\text{cool}} = \\dot{Q}_{\\text{wall}} + \\dot{Q}_{\\text{product}} + \\dot{Q}_{\\text{infiltration}}' },
    ],
    examTips: [
      'Notice how every project brief spans at least 3–4 specialisations: always identify *interfaces* between them (thermal, mechanical, electrical, cost).',
    ],
  },

  'mee101-t05': {
    estimatedMinutes: 50,
    objectives: [
      'Distinguish the three branches of applied mechanics: **Statics**, **Dynamics** (kinematics & kinetics), and **Mechanics of Materials**.',
      'Calculate shear force, bending moment, axial stress/strain, and torsional shear stress in basic engineering members.',
    ],
    fullNoteMarkdown: `## 1. The Three Pillars of Applied Mechanics
| Branch | Core Condition | Key Governing Equations | Typical Member |
| :--- | :--- | :--- | :--- |
| **Statics** | Equilibrium ($\\vec{a} = \\vec{0}$) | $\\sum F_x=0,\\; \\sum F_y=0,\\; \\sum M=0$ | Trusses, frames, brackets |
| **Dynamics** | Accelerated motion | $\\sum\\vec{F}=m\\vec{a},\\; \\sum\\vec{M}=I\\vec{\\alpha}$ | Engines, cams, robots, vehicles |
| **Mechanics of Materials** | Deformable bodies | $\\sigma = F/A,\\; \\sigma_b = My/I,\\; \\tau = Tr/J$ | Beams, shafts, pressure vessels |

- **Bending stress** (beam second moment of area, rectangle: $I = \\dfrac{bh^3}{12}$): $\\sigma_b = \\dfrac{M y}{I}$.
- **Torsional shear stress** (solid shaft polar moment $J = \\dfrac{\\pi d^4}{32}$): $\\tau_{\\max} = \\dfrac{16T}{\\pi d^3}$, torque–power relation **$P = T\\omega = \\dfrac{2\\pi N T}{60}$**.

## 2. Worked Examples

### Worked Example 1 — Power Transmission Shaft Sizing (Torque + Shear Stress)
**Problem:** A solid steel drive shaft transmits $P = 45.0\\,\\text{kW}$ at $N = 1200\\,\\text{rpm}$. If allowable torsional shear stress is $\\tau_{\\text{allow}} = 60.0\\,\\text{MPa}$, calculate: (a) transmitted torque $T$; (b) minimum shaft diameter $d$.

**Solution:**
- **(a)** Angular speed: $\\omega = \\dfrac{2\\pi(1200)}{60} = 125.66\\,\\text{rad s}^{-1}$.
  $$T = \\frac{P}{\\omega} = \\frac{45{,}000}{125.66} = \\mathbf{358.1\\,\\text{N m}}$$
- **(b)** Solid circular shaft torsion formula ($\\tau_{\\max} = \\dfrac{16T}{\\pi d^3}$):
  $$d^3 = \\frac{16T}{\\pi\\tau_{\\text{allow}}} = \\frac{16(358.1)}{\\pi(60.0\\times 10^6)} = 3.040\\times 10^{-5}\\,\\text{m}^3$$
  $$d_{\\min} = (3.040\\times 10^{-5})^{1/3} = \\mathbf{0.0312\\,\\text{m} = 31.2\\,\\text{mm}}$$ *(select standard **$32\\,\\text{mm}$** or **$35\\,\\text{mm}$** shaft!).*

### Worked Example 2 — Simply Supported Beam Maximum Bending Stress
**Problem:** A rectangular timber beam ($b = 100\\,\\text{mm}$, $h = 200\\,\\text{mm}$, span $L = 4.0\\,\\text{m}$) carries a central point load $W = 12.0\\,\\text{kN}$. Compute max bending moment $M_{\\max}$, second moment $I$, and max bending stress $\\sigma_{\\max}$.

**Solution:**
- $M_{\\max} = \\dfrac{WL}{4} = \\dfrac{12{,}000(4.0)}{4} = \\mathbf{12.0\\,\\text{kN m}}$.
- $I = \\dfrac{bh^3}{12} = \\dfrac{(0.100)(0.200)^3}{12} = 6.667\\times 10^{-5}\\,\\text{m}^4$; extreme fibre $y_{\\max} = h/2 = 0.100\\,\\text{m}$.
- $\\sigma_{\\max} = \\dfrac{M_{\\max} y_{\\max}}{I} = \\dfrac{(12{,}000)(0.100)}{6.667\\times 10^{-5}} = \\mathbf{18.0\\,\\text{MPa}}$.

## 3. Common Mistakes & Exam Traps
1. **Using $rpm$ directly inside $P = T\\omega$:** Always multiply by $2\\pi/60$ to get $\\text{rad s}^{-1}$!
2. **Putting beam height $h$ on the wrong power:** For bending about the neutral horizontal axis, **$h$ is CUBED** ($bh^3/12$)! That is why joists stand **vertically**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Compare bending stiffness $I$ of a $100\\times 200\\,\\text{mm}$ beam standing upright vs. laid flat.
   - *Solution:* Upright: $I = 6.67\\times 10^{-5}\\,\\text{m}^4$; flat: $I = 1.67\\times 10^{-5}\\,\\text{m}^4$ (**$4\\times$ stiffer upright!**).`,
    keyEquations: [
      { label: 'Torque & Power', expression: 'P = T\\omega = \\frac{2\\pi NT}{60}' },
      { label: 'Shaft Torsion Stress', expression: '\\tau_{\\max} = \\frac{16T}{\\pi d^3}' },
      { label: 'Beam Bending Stress', expression: '\\sigma_b = \\frac{My}{I}, \\quad I_{\\text{rect}} = \\frac{bh^3}{12}' },
    ],
    examTips: [
      'Remember $P = T\\omega$ links rotational mechanics directly to motor/engine sizing!',
    ],
  },

  'mee101-t06': {
    estimatedMinutes: 50,
    objectives: [
      'Apply the continuity equation ($A_1 v_1 = A_2 v_2$), Bernoulli’s equation, and hydrostatic pressure ($P = \\rho gh$) to engineering pipe networks.',
      'Differentiate laminar ($Re < 2300$) vs. turbulent ($Re > 4000$) pipe flow.',
      'Apply steady-flow energy balance to pumps, turbines, heat exchangers, and nozzles.',
    ],
    fullNoteMarkdown: `## 1. Core Fluid & Thermal Engineering Equations
- **Continuity (incompressible steady flow):** $Q = A_1 v_1 = A_2 v_2$
- **Bernoulli’s Equation (inviscid, steady, incompressible):**
  $$P_1 + \\frac{1}{2}\\rho v_1^2 + \\rho g z_1 = P_2 + \\frac{1}{2}\\rho v_2^2 + \\rho g z_2$$
- **Reynolds Number (internal pipe flow):** $Re = \\dfrac{\\rho v D}{\\mu}$ ($< 2300$: **laminar**; $2300 - 4000$: transitional; $> 4000$: **turbulent**).
- **Thermal Power / Heat Exchanger:** $\\dot{Q} = \\dot{m}c_p\\Delta T = UA\\,\\Delta T_{\\text{lm}}$.

## 2. Worked Examples

### Worked Example 1 — Bernoulli Venturi Flow & Pump Power Requirement
**Problem:** Water ($\\rho = 1000\\,\\text{kg m}^{-3}$, $\\mu = 1.0\\times 10^{-3}\\,\\text{Pa s}$) flows through a horizontal Venturi pipe tapering from $D_1 = 0.200\\,\\text{m}$ to throat $D_2 = 0.100\\,\\text{m}$. Static pressure drops from $P_1 = 250\\,\\text{kPa}$ to $P_2 = 175\\,\\text{kPa}$. Find: (a) flow velocities $v_1, v_2$ and volume flow rate $Q$; (b) Reynolds number in the main pipe (laminar or turbulent?).

**Solution:**
- **(a)** Area ratio: $A_1/A_2 = (D_1/D_2)^2 = 4 \\implies v_2 = 4v_1$.
  Bernoulli ($z_1 = z_2$):
  $$P_1 - P_2 = \\frac{1}{2}\\rho(v_2^2 - v_1^2) = \\frac{1}{2}\\rho(16v_1^2 - v_1^2) = 7.5\\rho v_1^2$$
  $$75{,}000 = 7.5(1000)v_1^2 \\implies v_1^2 = 10.0 \\implies \\mathbf{v_1 = 3.162\\,\\text{m s}^{-1}}, \\quad \\mathbf{v_2 = 12.65\\,\\text{m s}^{-1}}$$
  Volume flow rate: $Q = A_1 v_1 = \\frac{\\pi}{4}(0.200)^2(3.162) = \\mathbf{0.0993\\,\\text{m}^3\\text{s}^{-1}} = 99.3\\,\\text{L s}^{-1}$.
- **(b)** Reynolds number:
  $$Re = \\frac{(1000)(3.162)(0.200)}{1.0\\times 10^{-3}} = \\mathbf{6.32 \\times 10^5 > 4000 \\implies \\text{strongly turbulent!}}$$

## 3. Common Mistakes & Exam Traps
1. **Claiming velocity increases → pressure *increases*:** By Bernoulli, faster flow inside a constriction produces **LOWER static pressure**!
2. **Using diameter ratio instead of *squared* diameter ratio** in continuity: $v_2/v_1 = (D_1/D_2)^2$.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A pump lifts $0.050\\,\\text{m}^3\\text{s}^{-1}$ of water up $24\\,\\text{m}$ with $75\\%$ overall efficiency. Find shaft power required.
   - *Solution:* $P_{\\text{hyd}} = \\rho g Q H = 1000(9.81)(0.050)(24) = 11.77\\,\\text{kW} \\implies P_{\\text{in}} = 11.77/0.75 = \\mathbf{15.7\\,\\text{kW}}$.`,
    keyEquations: [
      { label: 'Continuity & Bernoulli', expression: 'A_1 v_1 = A_2 v_2, \\quad P + \\frac{1}{2}\\rho v^2 + \\rho gz = C' },
      { label: 'Hydraulic Pump Power', expression: 'P_{\\text{in}} = \\frac{\\rho g Q H}{\\eta}' },
    ],
    examTips: [
      'Always square the diameter ratio when moving from $D$ to $v$ in incompressible pipe problems!',
    ],
  },

  'mee101-t07': {
    estimatedMinutes: 45,
    objectives: [
      'Classify manufacturing processes: casting, forming, machining (subtractive), joining (welding/fastening), and additive (3D printing).',
      'Apply **Taylor’s tool-life equation**, **break-even cost analysis**, and **OEE (Overall Equipment Effectiveness)** in production engineering.',
    ],
    fullNoteMarkdown: `## 1. Manufacturing Families & Production Metrics
| Family | Process Examples | Strengths | Limitations |
| :--- | :--- | :--- | :--- |
| **Casting** | Sand, die, investment casting | Complex internal shapes, economical at scale | Porosity, coarse grain, shrinkage |
| **Forming** | Forging, rolling, extrusion, stamping | Strong grain flow, minimal scrap | Very high tooling/die cost |
| **Machining** | Turning, milling, drilling, grinding | Tight tolerances ($\\pm 0.01\\,\\text{mm}$), great finish | Material waste (chips) |
| **Joining** | Arc/MIG/TIG welding, brazing, bolting | Large structures, dissimilar materials | Heat-affected zone (HAZ), distortion |
| **Additive (AM)** | FDM, SLA, DMLS metal printing | Zero tooling, organic lattice geometry | Slow for high volumes, anisotropy |

- **Overall Equipment Effectiveness:** $\\text{OEE} = \\text{Availability} \\times \\text{Performance} \\times \\text{Quality}$ (world-class $\\ge 85\\%$).
- **Break-Even Quantity:** $Q_{\\text{BE}} = \\dfrac{FC}{P - VC}$ (or comparing two machines: $Q^* = \\dfrac{FC_2 - FC_1}{VC_1 - VC_2}$).

## 2. Worked Examples

### Worked Example 1 — Break-Even Process Selection (3D Printing vs. CNC vs. Injection Moulding)
**Problem:** A polymer gear housing can be produced by:
- **Process A (3D Printing):** Fixed setup cost $FC_A = 200\\text{ USD}$, variable unit cost $VC_A = 28\\text{ USD}$.
- **Process B (Injection Moulding):** Mould/tooling cost $FC_B = 15{,}000\\text{ USD}$, variable unit cost $VC_B = 3.00\\text{ USD}$.
Find the crossover production volume $Q^*$ and recommend the best process for batches of (a) $250$ units and (b) $2{,}000$ units.

**Solution:**
Set total costs equal:
$$200 + 28Q^* = 15{,}000 + 3Q^* \\implies 25Q^* = 14{,}800 \\implies \\mathbf{Q^* = 592\\text{ units}}$$
- **(a) $250$ units ($< 592$):** **3D Printing** ($7{,}200\\text{ USD}$ vs. $15{,}750\\text{ USD}$ — saves $8{,}550\\text{ USD}$!).
- **(b) $2{,}000$ units ($> 592$):** **Injection Moulding** ($21{,}000\\text{ USD}$ vs. $56{,}200\\text{ USD}$ — saves $35{,}200\\text{ USD}$!).

## 3. Common Mistakes & Exam Traps
1. **Choosing lowest unit cost without checking tooling amortisation:** High fixed-cost dies lose money on small prototype runs!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A CNC line has Availability $= 90\\%$, Performance $= 85\\%$, Quality $= 96\\%$. Compute OEE.
   - *Solution:* $\\text{OEE} = 0.90 \\times 0.85 \\times 0.96 = \\mathbf{73.4\\%}$.`,
    keyEquations: [
      { label: 'OEE Metric', expression: '\\text{OEE} = A \\times P \\times Q' },
      { label: 'Process Crossover Volume', expression: 'Q^* = \\frac{FC_2 - FC_1}{VC_1 - VC_2}' },
    ],
    examTips: [
      'Always plot or compare **Total Cost = Fixed + Variable × Q** when selecting between prototyping and mass-production methods.',
    ],
  },
};
