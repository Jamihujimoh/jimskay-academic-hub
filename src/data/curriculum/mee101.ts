import type { CourseCurriculum } from './types';

export const MEE101_CURRICULUM: CourseCurriculum = {
  courseId: 'mee-101',
  courseCode: 'MEE 101',
  title: 'Introduction to Mechanical Engineering',
  provisionalNote: 'Provisional OAU 100-level outline (14 topics). No lecture slides uploaded yet — full textbook-depth study notes provided for every topic.',
  topics: [
    {
      id: 'mee101-t01',
      courseId: 'mee-101',
      courseCode: 'MEE 101',
      orderIndex: 1,
      title: 'Introduction to Engineering',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 25,
      slideRefs: [],
      objectives: [
        'Define engineering formally and distinguish it from pure science and craftsmanship.',
        'Describe the stages of the engineering design process from problem identification to deployment.',
        'Identify the core analytical tools used by engineers to solve real-world constraints.',
      ],
      fullNoteMarkdown: `## 1. Definition & Core Mission of Engineering
**Engineering** is the disciplined application of mathematics, physical sciences, economics, and practical judgment to invent, design, build, test, and maintain structures, machines, devices, systems, and processes that safely satisfy human needs under real-world constraints (cost, time, materials, safety, and environmental impact).

| Dimension | Pure Science | Engineering | Technology |
| :--- | :--- | :--- | :--- |
| **Primary Goal** | Discover how nature works | Create reliable solutions to problems | Practical tools, products & methods |
| **Key Question** | *Why does this happen?* | *How can we make this work safely & cheaply?* | *How do we operate and apply it?* |
| **Typical Output** | Laws, theories, papers | Designs, prototypes, specifications | Machines, software, infrastructure |
| **Guiding Criterion** | Experimental truth | Optimization under constraints | Usability & economic value |

## 2. The Engineering Design Process
Every engineering project follows an iterative cycle rather than a strictly linear path:
1. **Problem Identification & Needs Assessment:** Define the stakeholder need, target users, and measurable requirements.
2. **Research & Constraint Analysis:** Gather standards, material limits, budget caps, codes, and safety regulations.
3. **Conceptual Design (Ideation):** Brainstorm multiple candidate concepts without premature judgment.
4. **Preliminary Analysis & Modeling:** Apply governing equations (statics, thermodynamics, circuits, material strength) to screen options.
5. **Detailed Design & CAD/Simulation:** Produce exact dimensions, tolerances, drawings, bills of materials, and finite-element/CFD checks.
6. **Prototyping & Testing:** Build a physical or digital model, measure performance, and record failure modes.
7. **Iteration & Optimization:** Refine geometry, material, or control logic based on test evidence.
8. **Manufacture, Deployment & Maintenance:** Scale production, ensure quality assurance, train operators, and plan lifecycle disposal or recycling.

## 3. Core Engineering Constraints & Trade-Offs
An engineer rarely finds a single "perfect" answer; instead, design seeks the **best feasible trade-off** among:
- **Performance:** efficiency, strength, speed, accuracy, or output capacity.
- **Safety & Reliability:** factor of safety ($\\text{FoS} = \\sigma_{\\text{yield}} / \\sigma_{\\text{allowable}}$), redundancy, fail-safe operation.
- **Cost & Manufacturability:** raw materials, tooling, labor, maintenance, and total lifecycle cost.
- **Sustainability:** carbon footprint, recyclability, resource depletion, and local community impact.

## 4. Worked Example: Factor of Safety Check
A structural tie-rod uses steel with yield strength $\\sigma_y = 250\\,\\text{MPa}$ and must carry a working tensile load of $F = 50\\,\\text{kN}$. If the required factor of safety is $\\text{FoS} = 2.5$, find the minimum cross-sectional area $A$.

**Solution:**
1. Compute allowable stress:
   $$\\sigma_{\\text{allow}} = \\frac{\\sigma_y}{\\text{FoS}} = \\frac{250\\,\\text{MPa}}{2.5} = 100\\,\\text{MPa} = 100 \\times 10^6\\,\\text{Pa}$$
2. Relate stress, force, and area ($\\sigma = F/A$):
   $$A_{\\min} = \\frac{F}{\\sigma_{\\text{allow}}} = \\frac{50 \\times 10^3\\,\\text{N}}{100 \\times 10^6\\,\\text{N/m}^2} = 5.0 \\times 10^{-4}\\,\\text{m}^2 = 500\\,\\text{mm}^2$$

> **Takeaway:** Always choose standard stock dimensions **equal to or greater than** $A_{\\min}$, never smaller.`,
      keyEquations: [
        { label: 'Factor of Safety', expression: '\\text{FoS} = \\frac{\\sigma_y}{\\sigma_{\\text{allow}}}', note: 'Always $\\text{FoS} > 1$ for safe elastic operation.' },
        { label: 'Normal Stress', expression: '\\sigma = \\frac{F}{A}', note: 'Force $F$ in N, area $A$ in $\\text{m}^2$ gives Pa.' },
      ],
      examTips: [
        'Contrast science, engineering, and technology cleanly using purpose, question, and output.',
        'Mention iteration and feedback loops when describing the engineering design process.',
        'Keep unit conversions consistent ($1\\,\\text{MPa} = 1\\,\\text{N/mm}^2$).',
      ],
    },
    {
      id: 'mee101-t02',
      courseId: 'mee-101',
      courseCode: 'MEE 101',
      orderIndex: 2,
      title: 'Historical Development of Mechanical Engineering',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 25,
      slideRefs: [],
      objectives: [
        'Trace mechanical engineering milestones from ancient machines to Industry 4.0.',
        'Explain how the Industrial Revolution transformed energy conversion and manufacturing.',
        'Link key inventors and scientists to their lasting engineering contributions.',
      ],
      fullNoteMarkdown: `## 1. Ancient & Classical Foundations (Before 1500 CE)
Mechanical engineering began with practical devices designed to multiply human and animal force:
- **Six Classical Simple Machines:** lever, wheel and axle, pulley, inclined plane, wedge, and screw.
- **Archimedes (c. 287–212 BCE):** formalized the law of the lever, buoyancy, and the Archimedes screw for lifting water.
- **Hero of Alexandria (1st century CE):** built the *aeolipile*, the earliest recorded steam reaction turbine, alongside gears and automata.
- **Islamic Golden Age (8th–14th century):** Al-Jazari invented the **crankshaft**, camshaft, connecting rod, and programmable water clocks — mechanisms fundamental to modern engines.

## 2. Scientific Revolution & The Industrial Revolution (1600–1850)
| Era / Year | Breakthrough | Key Contributor(s) | Mechanical Impact |
| :--- | :--- | :--- | :--- |
| **1687** | Laws of Motion & Calculus | Isaac Newton | Mathematical foundation for mechanics & machines |
| **1712 / 1769** | Atmospheric & Separate-Condenser Steam Engine | Newcomen / James Watt | Mechanized mining, textiles, railways & factories |
| **1824** | Carnot Cycle & Efficiency Limit | Sadi Carnot | Birth of engineering thermodynamics |
| **1847** | Formalization of IMechE (UK) | George Stephenson et al. | Mechanical engineering recognized as a distinct profession |

## 3. Second Industrial Revolution & Modern Era (1850–Present)
- **Internal Combustion Engines:** Nikolaus Otto (4-stroke gasoline, 1876) and Rudolf Diesel (compression-ignition, 1892) revolutionized transport and power generation.
- **Turbomachinery & Flight:** Charles Parsons (steam turbine, 1884), Wright brothers (powered flight, 1903), and Frank Whittle / Hans von Ohain (jet engine, 1930s–40s).
- **Mass Production & Precision Control:** Henry Ford’s moving assembly line (1913) and standardized interchangeable parts.
- **Computing, Robotics & Industry 4.0:** CNC machining (1950s), CAD/CAM/FEA software, industrial robots (Unimate, 1961), additive manufacturing (3D printing), digital twins, and AI-assisted autonomous systems.

## 4. Development in Nigeria & Africa
In Nigeria, mechanical engineering grew alongside railways, textile mills, petroleum refineries, power plants, manufacturing plants, and universities such as **Obafemi Awolowo University (OAU)**, regulated by **COREN** (Council for the Regulation of Engineering in Nigeria) and represented by **NSE** and **NIMechE** (Nigerian Institution of Mechanical Engineers).`,
      keyEquations: [
        { label: 'Carnot Maximum Efficiency', expression: '\\eta_{\\text{Carnot}} = 1 - \\frac{T_C}{T_H}', note: 'Temperatures $T_C, T_H$ must be in Kelvin.' },
        { label: 'Mechanical Advantage (Ideal)', expression: '\\text{MA} = \\frac{\\text{Load}}{\\text{Effort}}', note: 'Actual MA is lower due to friction losses.' },
      ],
      examTips: [
        'Always note that James Watt improved the steam engine with a separate condenser (he did not invent the very first steam engine).',
        'Link the four Industrial Revolutions: Steam → Electricity/Mass Production → Computing/Automation → Cyber-Physical/AI (Industry 4.0).',
      ],
    },
    {
      id: 'mee101-t03',
      courseId: 'mee-101',
      courseCode: 'MEE 101',
      orderIndex: 3,
      title: 'Philosophy and Scope of Mechanical Engineering',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: [
        'Articulate the guiding philosophy of mechanical engineering as safe, optimal energy and motion control.',
        'Explain why mechanical engineering is called the broadest engineering discipline.',
        'Map the full lifecycle scope of mechanical systems from concept to decommissioning.',
      ],
      fullNoteMarkdown: `## 1. Philosophy of Mechanical Engineering
The philosophy of mechanical engineering rests on **using physical laws responsibly to transform energy, materials, and information into reliable motion and useful work for society**. It balances four enduring pillars:
1. **First-Principles Rigor:** Relying on conservation laws (mass, momentum, energy) rather than guesswork.
2. **Design for Purpose & Safety:** Ensuring systems perform predictably under worst-case loads and fail gracefully if overloaded.
3. **Efficiency & Economy:** Minimizing waste of fuel, raw materials, money, and human effort.
4. **Stewardship & Ethics:** Respecting human dignity, environmental limits, and intergenerational equity.

## 2. Scope of Mechanical Engineering
Mechanical engineering operates across **12+ orders of magnitude** in scale — from MEMS micro-actuators ($10^{-6}\\,\\text{m}$) to wind turbines, ships, and power stations ($10^2\\,\\text{m}$):

| Lifecycle Phase | Key Mechanical Engineering Activities |
| :--- | :--- |
| **Research & Modeling** | Governing PDEs, material testing, thermodynamic & fluid simulation |
| **Design & Synthesis** | Kinematics, stress sizing, CAD modeling, tolerance stack-up |
| **Manufacturing** | Machining, casting, welding, forming, additive manufacturing |
| **Testing & QA** | Vibration diagnostics, pressure testing, NDT, calibration |
| **Operations & Maintenance** | Condition monitoring, reliability engineering, lubrication, overhaul |
| **Decommissioning** | Disassembly, remanufacturing, material recycling, safe disposal |

## 3. Core Foundational Disciplines
Everything inside the scope of mechanical engineering rests on four core pillars: **Solid Mechanics & Materials**, **Thermo-Fluids & Energy**, **Dynamics, Vibrations & Control**, and **Design & Manufacturing**.`,
      keyEquations: [
        { label: 'Thermal Efficiency', expression: '\\eta = \\frac{W_{\\text{out}}}{Q_{\\text{in}}}', note: 'Dimensionless ratio of useful work to energy input.' },
      ],
      examTips: [
        'Use the phrase "from concept to decommissioning" to demonstrate lifecycle awareness.',
        'Emphasize the four core pillars: Solid Mechanics, Thermo-Fluids, Dynamics/Control, and Design/Manufacturing.',
      ],
    },
    {
      id: 'mee101-t04',
      courseId: 'mee-101',
      courseCode: 'MEE 101',
      orderIndex: 4,
      title: 'Branches and Specialisations of Mechanical Engineering',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 25,
      slideRefs: [],
      objectives: [
        'Classify major mechanical engineering specialisations and their industrial roles.',
        'Match practical problems (e.g., HVAC, turbines, robotics, engines) to the appropriate branch.',
        'Identify emerging interdisciplinary specialisations.',
      ],
      fullNoteMarkdown: `## 1. Major Classical Branches
| Branch | Core Focus | Typical Applications |
| :--- | :--- | :--- |
| **Applied Mechanics & Solid Mechanics** | Forces, deformation, stress, strain, fatigue & fracture | Bridges, shafts, pressure vessels, gears |
| **Thermodynamics & Heat Transfer** | Energy conversion, refrigeration, power cycles | Gas turbines, boilers, HVAC, heat exchangers |
| **Fluid Mechanics & Hydraulics** | Liquids/gases at rest & in motion, pumps, aerodynamics | Pipelines, dams, aircraft wings, compressors |
| **Machine Design & Dynamics** | Mechanisms, linkages, bearings, vibrations, balancing | Automobiles, cranes, industrial presses |
| **Materials & Metallurgy** | Microstructure, alloys, composites, polymers, corrosion | Turbine blades, implants, aerospace frames |
| **Industrial & Production Engineering** | Factory layout, machining, supply chains, quality control | Assembly plants, lean manufacturing |
| **Control & Mechatronics** | Sensors, actuators, PLC/microcontrollers, automation | Robots, CNC machines, ABS braking |
| **Automotive, Aerospace & Marine** | Propulsion, chassis, aerodynamics, naval architecture | Cars, EVs, rockets, ships, submarines |

## 2. Emerging Specialisations
- **Biomechanics & Biomedical Engineering:** prosthetic limbs, artificial heart valves, surgical robots.
- **Renewable & Sustainable Energy Engineering:** wind turbine rotors, solar thermal receivers, battery thermal management, green hydrogen systems.
- **Micro/Nano-Electro-Mechanical Systems (MEMS/NEMS):** smartphone accelerometers, inkjet nozzles, lab-on-a-chip diagnostics.
- **Computational Mechanics (CAE):** Finite Element Analysis (FEA), Computational Fluid Dynamics (CFD), and digital twins.

## 3. Quick Diagnostic Guide
- Sizing a drive shaft against twisting? → **Solid Mechanics / Machine Design**.
- Designing a cold room or boiler? → **Thermo-Fluids / HVAC**.
- Reducing robotic arm overshoot? → **Mechatronics / Control**.
- Minimizing assembly line bottlenecks? → **Industrial & Production Engineering**.`,
      keyEquations: [],
      examTips: [
        'Be able to give at least two real-world products for each major branch.',
        'Note how modern projects (like an EV) combine thermodynamics, solid mechanics, materials, and mechatronics.',
      ],
    },
    {
      id: 'mee101-t05',
      courseId: 'mee-101',
      courseCode: 'MEE 101',
      orderIndex: 5,
      title: 'Applied Mechanics',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 30,
      slideRefs: [],
      objectives: [
        'Distinguish between statics, dynamics (kinematics & kinetics), and mechanics of materials.',
        'Apply the three equilibrium equations in 2D to determine support reactions.',
        'Differentiate normal stress, shear stress, and axial strain.',
      ],
      fullNoteMarkdown: `## 1. Sub-divisions of Applied Mechanics
**Applied Mechanics** predicts how rigid and deformable bodies respond to forces and moments:
- **Statics:** bodies at rest or moving at constant velocity ($\\sum \\vec{F} = \\vec{0}$, $\\sum \\vec{M} = \\vec{0}$).
- **Dynamics:**
  - *Kinematics:* geometry of motion ($s, v, a, t$) without considering forces.
  - *Kinetics:* forces and moments causing motion ($\\vec{F} = m\\vec{a}$, $\\tau = I\\alpha$).
- **Mechanics of Materials (Strength of Materials):** internal stresses, strains, deflections, and buckling inside real deformable bodies.

## 2. Core Equations Table
| Concept | Formula | SI Unit |
| :--- | :--- | :--- |
| 2D Static Equilibrium | $\\sum F_x = 0,\\; \\sum F_y = 0,\\; \\sum M_O = 0$ | N, N·m |
| Moment of a Force | $M = F d_\\perp$ | $\\text{N}\\cdot\\text{m}$ |
| Normal Stress | $\\sigma = \\dfrac{F}{A}$ | $\\text{Pa}$ ($\\text{N/m}^2$) |
| Axial Strain | $\\varepsilon = \\dfrac{\\Delta L}{L_0}$ | Dimensionless |
| Hooke’s Law (Elastic Region) | $\\sigma = E\\varepsilon$ | $E$ in $\\text{Pa}$ (GPa typical) |
| Shear Stress | $\\tau = \\dfrac{V}{A_s}$ | $\\text{Pa}$ |

## 3. Worked Example: Simply Supported Beam Reactions
A $6\\,\\text{m}$ horizontal beam rests on pin support $A$ (left) and roller support $B$ (right). A vertical downward point load of $12\\,\\text{kN}$ acts at $2\\,\\text{m}$ from $A$. Find reactions $R_A$ and $R_B$.

**Solution:**
1. Take moments about $A$ (counter-clockwise positive):
   $$\\sum M_A = 0 \\implies R_B(6) - 12(2) = 0 \\implies R_B = \\frac{24}{6} = 4\\,\\text{kN}$$
2. Vertical force balance:
   $$\\sum F_y = 0 \\implies R_A + R_B - 12 = 0 \\implies R_A = 12 - 4 = 8\\,\\text{kN}$$
3. Check moments about $B$: $12(4) - 8(6) = 48 - 48 = 0$ ✓

## 4. Material Stress–Strain Curve Landmarks
- **Proportional / Elastic Limit:** stress is proportional to strain; unloading restores original length.
- **Yield Strength ($\\sigma_y$):** onset of permanent (plastic) deformation.
- **Ultimate Tensile Strength (UTS):** peak engineering stress before necking.
- **Fracture Point:** complete separation of the specimen.`,
      keyEquations: [
        { label: 'Equilibrium', expression: '\\sum F_x = 0,\\quad \\sum F_y = 0,\\quad \\sum M_O = 0', note: 'Required for every stationary rigid body in 2D.' },
        { label: 'Hooke’s Law', expression: '\\sigma = E\\varepsilon = \\frac{F}{A}', note: 'Valid only within the linear elastic region.' },
      ],
      examTips: [
        'Always sketch a clear Free-Body Diagram (FBD) before writing equilibrium equations.',
        'Take moments about a pin support to eliminate two unknown reactions in one equation.',
      ],
    },
    {
      id: 'mee101-t06',
      courseId: 'mee-101',
      courseCode: 'MEE 101',
      orderIndex: 6,
      title: 'Fluid and Thermal Engineering',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 30,
      slideRefs: [],
      objectives: [
        'Explain the fundamental equations of fluid statics, continuity, and Bernoulli flow.',
        'Distinguish the three modes of heat transfer: conduction, convection, and radiation.',
        'Identify major thermo-fluid power cycles and machines.',
      ],
      fullNoteMarkdown: `## 1. Fluid Mechanics Essentials
A **fluid** (liquid or gas) deforms continuously under any applied shear stress, no matter how small.

| Law / Principle | Equation | Meaning / Condition |
| :--- | :--- | :--- |
| Hydrostatic Pressure | $P = P_0 + \\rho g h$ | Pressure increases linearly with depth $h$ |
| Continuity (Incompressible) | $Q = A_1 v_1 = A_2 v_2$ | Volume flow rate conserved in steady pipe flow |
| Bernoulli’s Equation | $P + \\frac{1}{2}\\rho v^2 + \\rho g z = \\text{const}$ | Steady, inviscid, incompressible flow along a streamline |
| Reynolds Number | $\\text{Re} = \\frac{\\rho v D}{\\mu}$ | Pipe: $<2300$ laminar; $>4000$ turbulent |

## 2. Heat Transfer Modes
| Mode | Mechanism | Governing Law | Everyday Example |
| :--- | :--- | :--- | :--- |
| **Conduction** | Lattice vibration & free electrons in solids | $q = -kA\\frac{dT}{dx}$ (Fourier) | Hot metal spoon in tea |
| **Convection** | Bulk fluid motion across a surface | $q = hA(T_s - T_\\infty)$ (Newton) | Radiator fan, sea breeze |
| **Radiation** | Electromagnetic waves (no medium needed) | $q = \\varepsilon \\sigma A (T_s^4 - T_{\\text{sur}}^4)$ (Stefan–Boltzmann) | Solar heat reaching Earth |

## 3. Thermodynamics & Power Cycles
- **Steam Power Plant (Rankine Cycle):** boiler → turbine → condenser → pump.
- **Gas Turbine (Brayton Cycle):** compressor → combustor → turbine.
- **Internal Combustion Engines:** Otto (spark-ignition petrol) and Diesel (compression-ignition).
- **Vapor-Compression Refrigeration / Heat Pump:** compressor → condenser → expansion valve → evaporator.

## 4. Worked Example: Continuity in a Reducing Pipe
Water flows at $v_1 = 2\\,\\text{m/s}$ through a pipe of diameter $D_1 = 0.10\\,\\text{m}$ narrowing to $D_2 = 0.05\\,\\text{m}$. Find the exit velocity $v_2$.

**Solution:**
$$A_1 v_1 = A_2 v_2 \\implies v_2 = v_1 \\left(\\frac{D_1}{D_2}\\right)^2 = 2 \\times \\left(\\frac{0.10}{0.05}\\right)^2 = 2 \\times 4 = 8\\,\\text{m/s}$$`,
      keyEquations: [
        { label: 'Continuity Equation', expression: 'A_1 v_1 = A_2 v_2', note: 'For incompressible steady flow, halving diameter quadruples speed.' },
        { label: 'Bernoulli’s Equation', expression: 'P + \\frac{1}{2}\\rho v^2 + \\rho g z = \\text{const}', note: 'Energy balance per unit volume.' },
      ],
      examTips: [
        'Remember that radiation requires NO physical medium and depends on $T^4$ in **Kelvin**.',
        'Always state Bernoulli assumptions: steady, incompressible, inviscid, along a streamline.',
      ],
    },
    {
      id: 'mee101-t07',
      courseId: 'mee-101',
      courseCode: 'MEE 101',
      orderIndex: 7,
      title: 'Industrial and Production Engineering',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 25,
      slideRefs: [],
      objectives: [
        'Classify major manufacturing processes into casting, forming, machining, joining, and additive.',
        'Explain Lean, Six Sigma, and Total Quality Management principles.',
        'Compute basic productivity and break-even point metrics.',
      ],
      fullNoteMarkdown: `## 1. Classification of Manufacturing Processes
| Category | Mechanism | Examples |
| :--- | :--- | :--- |
| **Casting & Molding** | Pouring molten material into a cavity to solidify | Sand casting, die casting, injection molding |
| **Forming** | Plastic deformation by applied force | Rolling, forging, extrusion, wire drawing |
| **Machining (Subtractive)** | Controlled material removal as chips | Turning (lathe), milling, drilling, grinding |
| **Joining** | Permanent or temporary assembly of parts | Welding, brazing, riveting, bolting, adhesives |
| **Additive (3D Printing)** | Layer-by-layer build from a digital CAD model | FDM, SLA, Selective Laser Melting (SLM) |

## 2. Production Systems & Quality Frameworks
- **Job Shop:** low volume, high variety (custom tools, repairs).
- **Batch Production:** medium volume in distinct lots (valves, garments).
- **Mass / Flow Production:** high volume, low variety, dedicated lines (bottling, cars).
- **Lean Manufacturing:** systematically eliminates the 7 wastes (*TIMWOOD*: Transport, Inventory, Motion, Waiting, Overproduction, Overprocessing, Defects).
- **Six Sigma (DMAIC):** *Define, Measure, Analyze, Improve, Control* — targets $< 3.4$ defects per million opportunities.

## 3. Break-Even Analysis Formula
A factory has fixed cost $F_c$, variable cost per unit $V_c$, and selling price per unit $S_p$. The break-even quantity $Q_{\\text{BE}}$ is:
$$Q_{\\text{BE}} = \\frac{F_c}{S_p - V_c}$$

**Worked Example:** If $F_c = \\text{₦}2{,}000{,}000$, $V_c = \\text{₦}3{,}000/\\text{unit}$, and $S_p = \\text{₦}5{,}000/\\text{unit}$:
$$Q_{\\text{BE}} = \\frac{2{,}000{,}000}{5{,}000 - 3{,}000} = 1{,}000\\,\\text{units}$$`,
      keyEquations: [
        { label: 'Break-Even Quantity', expression: 'Q_{\\text{BE}} = \\frac{F_c}{S_p - V_c}', note: 'Denominator $(S_p - V_c)$ is unit contribution margin.' },
        { label: 'Productivity', expression: '\\text{Productivity} = \\frac{\\text{Output}}{\\text{Input}}', note: 'Can be measured for labor, machines, energy, or capital.' },
      ],
      examTips: [
        'Distinguish additive (layer-by-layer) vs subtractive (chip removal) manufacturing clearly.',
        'Recall the 5 DMAIC steps for Six Sigma quality improvement.',
      ],
    },
    {
      id: 'mee101-t08',
      courseId: 'mee-101',
      courseCode: 'MEE 101',
      orderIndex: 8,
      title: 'Relationship Between Mechanical Engineering and Other Disciplines',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: [
        'Explain how mechanical engineering interfaces with civil, electrical, chemical, computer, and biomedical engineering.',
        'Describe real interdisciplinary products requiring collaborative teams.',
      ],
      fullNoteMarkdown: `## 1. Interdisciplinary Interface Matrix
Modern systems are rarely purely mechanical. Mechanical engineers serve as physical-system integrators across disciplines:

| Partner Discipline | Shared Overlap | Real-World Example |
| :--- | :--- | :--- |
| **Electrical & Electronic** | Mechatronics, motors, power generation, HVAC controls | Wind turbine generators, electric vehicles |
| **Computer & Software** | Robotics, embedded firmware, CAD/CAM/FEA, AI control | Autonomous drones, CNC machining centers |
| **Civil & Structural** | Statics, material testing, building services (MEP) | HVAC/plumbing/elevators in skyscrapers |
| **Chemical & Materials** | Heat exchangers, pressure vessels, pumps, corrosion | Oil refineries, hydrogen electrolysers |
| **Agricultural & Food** | Farm machinery, irrigation pumps, cold-chain storage | Combine harvesters, grain silos |
| **Medicine & Biology** | Biomechanics, fluid flow in blood vessels, prosthetics | Robotic surgery, ventilators, artificial joints |
| **Business & Economics** | Cost estimation, lifecycle analysis, project management | Factory feasibility & procurement |

## 2. Case Study: Modern Electric Vehicle (EV)
- **Mechanical:** chassis crashworthiness, suspension dynamics, battery cooling plates, gearbox.
- **Electrical:** traction motor, inverter, high-voltage harness, charging port.
- **Computer:** Battery Management System (BMS), ADAS perception, torque vectoring software.
- **Materials/Chemical:** lithium-ion cell chemistry, lightweight aluminum/composite body.`,
      keyEquations: [],
      examTips: [
        'Use a strong multi-disciplinary case study (like an EV, hospital ventilator, or skyscraper) to score full marks on essay questions.',
      ],
    },
    {
      id: 'mee101-t09',
      courseId: 'mee-101',
      courseCode: 'MEE 101',
      orderIndex: 9,
      title: 'Innovation in Mechanical Engineering',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: [
        'Distinguish invention, incremental innovation, and disruptive innovation.',
        'Explain key drivers of modern mechanical innovation including digital twins, topology optimization, and smart materials.',
      ],
      fullNoteMarkdown: `## 1. Invention vs. Innovation
- **Invention:** creating a novel idea, mechanism, or prototype for the first time.
- **Innovation:** successfully transforming an invention into a **practical, adopted, value-creating product or process** in the real world.

| Innovation Type | Description | Mechanical Example |
| :--- | :--- | :--- |
| **Incremental** | Continuous improvement to existing designs | Raising jet engine bypass ratio to cut fuel burn |
| **Radical / Disruptive** | Replaces an entire existing paradigm | Electric drivetrains replacing ICE; 3D-printed rocket nozzles |
| **Frugal / Appropriate** | Low-cost, robust solutions for local realities | Solar-powered cold rooms & pedal water pumps |

## 2. Modern Enablers of Mechanical Innovation
- **Topology Optimization & Generative Design:** algorithms place material strictly along load paths, cutting part mass by 30–60%.
- **Digital Twins:** real-time virtual replicas updated by IoT sensors to predict bearing or turbine failure before shutdown.
- **Smart Materials:** shape-memory alloys (Nitinol), piezoelectric actuators, and self-healing polymers.
- **Additive Manufacturing:** produces internal cooling channels impossible to drill conventionally.

## 3. Intellectual Property (IP) Protection
Innovators safeguard ideas using **Patents** (inventions), **Industrial Designs** (ornamental shape), **Trademarks** (brand), and **Trade Secrets** (confidential know-how).`,
      keyEquations: [],
      examTips: [
        'Always distinguish invention (new idea) from innovation (commercialized/adopted value).',
        'Include frugal/appropriate local engineering examples relevant to Nigeria and Africa.',
      ],
    },
    {
      id: 'mee101-t10',
      courseId: 'mee-101',
      courseCode: 'MEE 101',
      orderIndex: 10,
      title: 'Applications of Mechanical Engineering',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: [
        'Summarize major societal sectors transformed by mechanical engineering systems.',
        'Explain core mechanical subsystems inside transportation, energy, agriculture, healthcare, and buildings.',
      ],
      fullNoteMarkdown: `## 1. Sector-by-Sector Applications
| Sector | Core Mechanical Systems | Societal Benefit |
| :--- | :--- | :--- |
| **Energy & Power** | Steam/gas/hydro/wind turbines, boilers, pumps | Reliable electricity generation |
| **Transportation** | Engines, transmissions, brakes, aerodynamics, HVAC | Safe mobility of people & freight |
| **Manufacturing** | Lathes, CNC mills, robotics, conveyors, presses | Affordable mass-produced goods |
| **Agriculture & Food** | Tractors, threshers, irrigation pumps, cold rooms | Food security & reduced post-harvest loss |
| **Building Services (MEP)** | Chillers, AHUs, lifts, escalators, fire sprinklers | Human comfort, sanitation & safety |
| **Healthcare** | MRI mechanical gantries, ventilators, prosthetics | Precision diagnosis & rehabilitation |
| **Oil, Gas & Petrochemicals** | Compressors, pipelines, valves, heat exchangers | Industrial feedstock & fuel supply |
| **Aerospace & Defence** | Jet engines, airframes, guidance actuators | Global connectivity & Earth observation |

## 2. Everyday Micro-Scale Applications
From a **wristwatch gear train** and **refrigerator compressor** to **smartphone haptics** and **ceiling fan bearings**, mechanical principles govern almost every physical product used daily.`,
      keyEquations: [],
      examTips: [
        'Organize answers by sector (Energy, Transport, Agriculture, Health, Buildings, Manufacturing) for crisp structure.',
      ],
    },
    {
      id: 'mee101-t11',
      courseId: 'mee-101',
      courseCode: 'MEE 101',
      orderIndex: 11,
      title: 'Mechanical Engineers and Society',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: [
        'Analyze how mechanical engineering improves public health, living standards, and economic productivity.',
        'Discuss unintended negative externalities and the engineer’s duty to mitigate them.',
      ],
      fullNoteMarkdown: `## 1. Positive Societal Contributions
Mechanical engineering underpins nearly every measure of modern human development:
- **Water & Sanitation:** municipal water pumps, boreholes, filtration plants, and sewage pumping stations.
- **Public Health & Cold Chains:** refrigerated vaccine transport and hospital air-handling systems.
- **Economic Industrialization:** local fabrication, agro-processing machinery, and reliable power raise GDP and create skilled employment.
- **Connectivity & Safety:** crash-tested vehicles, rail networks, and accessible mobility devices for persons with disabilities.

## 2. Unintended Consequences & Mitigation
Every technology introduces trade-offs that responsible engineers must address proactively:
- **Air & Noise Pollution:** catalytic converters, electric mobility, mufflers, acoustic enclosures.
- **Industrial Accidents:** guards, interlocks, pressure relief valves, ergonomic workstations, PPE.
- **E-waste & Plastic Pollution:** Design for Disassembly (DfD), biodegradable packaging, modular repairable products.
- **Job Displacement via Automation:** workforce reskilling and human-robot collaboration (*cobots*).

## 3. Social License to Operate
An engineer designs **for people, not merely for equations**. Consulting affected communities, respecting local culture, and prioritizing accessibility prevent costly technical failures and public rejection.`,
      keyEquations: [],
      examTips: [
        'Balance positive impacts with honest mitigation of pollution, safety risks, and social displacement.',
      ],
    },
    {
      id: 'mee101-t12',
      courseId: 'mee-101',
      courseCode: 'MEE 101',
      orderIndex: 12,
      title: 'Professional Ethics and Responsibilities',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 25,
      slideRefs: [],
      objectives: [
        'State the fundamental canons of engineering ethics (public safety paramount, competence, honesty, conflict of interest).',
        'Explain the regulatory roles of COREN, NSE, and NIMechE in Nigeria.',
        'Apply ethical reasoning to real engineering failure cases.',
      ],
      fullNoteMarkdown: `## 1. Core Canons of Engineering Ethics
Across COREN, NSE, ASME, and IMechE codes, mechanical engineers commit to:
1. **Paramount Duty to Public Safety:** Hold paramount the safety, health, and welfare of the public above employer profit or personal gain.
2. **Competence Only:** Practice and stamp designs strictly within areas of proven qualification and experience.
3. **Truthfulness & Integrity:** Issue objective, evidence-based reports — never falsify test data or sign unverified drawings.
4. **Avoid Conflicts of Interest:** Disclose financial ties, bribes, or kickbacks immediately; refuse corrupt inducements.
5. **Confidentiality & IP Respect:** Protect client trade secrets and properly credit others’ work.
6. **Lifelong Learning:** Maintain technical competence through Continuing Professional Development (CPD).

## 2. Regulatory & Professional Bodies (Nigeria & International)
| Body | Full Name | Role |
| :--- | :--- | :--- |
| **COREN** | Council for the Regulation of Engineering in Nigeria | Statutory licensing, accreditation & disciplinary body |
| **NSE** | Nigerian Society of Engineers | Umbrella professional association for all engineers |
| **NIMechE** | Nigerian Institution of Mechanical Engineers | Mechanical engineering division of NSE |
| **ASME / IMechE** | American / Institution of Mechanical Engineers | Global codes, standards & technical societies |

## 3. Whistleblowing & Moral Courage
When a hazardous flaw is ignored by management (e.g., *Challenger* O-ring disaster, 1986), ethical protocol follows escalation: (a) document objective technical evidence, (b) alert immediate supervisor, (c) escalate through executive/safety channels, and (d) notify statutory regulators only if imminent public danger remains unresolved.`,
      keyEquations: [],
      examTips: [
        'Remember: "Public safety, health, and welfare are ALWAYS paramount."',
        'Distinguish statutory regulation (COREN) from voluntary professional societies (NSE, NIMechE).',
      ],
    },
    {
      id: 'mee101-t13',
      courseId: 'mee-101',
      courseCode: 'MEE 101',
      orderIndex: 13,
      title: 'Climate Change and Environmental Sustainability',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 25,
      slideRefs: [],
      objectives: [
        'Explain the greenhouse effect and major engineering sources of GHG emissions.',
        'Apply the three pillars of sustainability and Life Cycle Assessment (LCA).',
        'Propose practical mechanical engineering strategies for decarbonization.',
      ],
      fullNoteMarkdown: `## 1. Climate Change & Engineering Emissions
Burning fossil fuels releases greenhouse gases ($\\ce{CO2}$, $\\ce{CH4}$, $\\ce{N2O}$) that trap outgoing infrared radiation, driving rising global temperatures, extreme weather, sea-level rise, and heat stress.

Key mechanical-engineering emission sources include **power generation**, **road/air/marine transport**, **industrial heat & steel/cement plants**, and **space heating/cooling**.

## 2. Three Pillars of Sustainability & Circular Economy
Sustainable engineering simultaneously protects:
1. **Environmental Integrity:** low emissions, clean air/water, biodiversity.
2. **Social Equity:** safe jobs, affordable energy, resilient communities.
3. **Economic Viability:** durable, cost-effective solutions over full lifecycle.

| Linear Economy ("Take–Make–Dispose") | Circular Economy ("Reduce–Reuse–Recycle") |
| :--- | :--- |
| Virgin raw materials extracted continuously | Recycled/bio-based feedstocks prioritized |
| Short product lifespan, non-repairable | Modular design for easy repair & remanufacturing |
| Ends in landfill or incineration | Materials recovered back into production loops |

## 3. Life Cycle Assessment (LCA) & Engineering Strategies
LCA evaluates environmental impact **"cradle-to-grave"** (extraction → manufacture → transport → use → disposal). Practical decarbonization tools:
- **Efficiency First:** high-efficiency motors (IE4/IE5), waste-heat recovery, insulation, variable-speed drives.
- **Electrification:** heat pumps replacing boilers; EVs replacing ICE vehicles.
- **Low-GWP Refrigerants:** transitioning away from ozone-depleting CFCs/HCFCs and high-GWP HFCs.
- **Carbon Accounting:** $\\text{Annual CO}_2 = \\text{Activity} \\times \\text{Emission Factor}$.`,
      keyEquations: [
        { label: 'Carbon Emissions Estimate', expression: 'E_{\\ce{CO2}} = A \\times EF', note: 'Activity (e.g., kWh or litres) multiplied by emission factor.' },
      ],
      examTips: [
        'Mention the four stages of LCA: Goal & Scope, Inventory, Impact Assessment, and Interpretation.',
        'Tie mechanical choices directly to UN SDG 7 (Clean Energy), SDG 9 (Industry/Innovation), and SDG 13 (Climate Action).',
      ],
    },
    {
      id: 'mee101-t14',
      courseId: 'mee-101',
      courseCode: 'MEE 101',
      orderIndex: 14,
      title: 'Energy Systems and Renewable Energy',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 30,
      slideRefs: [],
      objectives: [
        'Compare non-renewable and renewable energy conversion systems.',
        'Calculate wind turbine available power and solar PV panel output.',
        'Explain grid integration challenges and energy storage solutions.',
      ],
      fullNoteMarkdown: `## 1. Energy Systems Comparison
| Energy Source | Conversion Mechanism | Key Advantages | Main Limitations |
| :--- | :--- | :--- | :--- |
| **Solar PV** | Photovoltaic semiconductor effect | Modular, silent, abundant in Nigeria | Intermittent (daytime only), needs storage |
| **Solar Thermal / CSP** | Mirrors heat fluid to drive turbine | Can store thermal energy in molten salt | High capital cost, needs direct sun |
| **Wind Power** | Aerodynamic rotor → generator | High energy yield, zero fuel cost | Variable wind speeds, site-specific |
| **Hydropower** | Falling water drives turbine | Dispatchable, long life, very efficient | Ecological & displacement impacts |
| **Biomass / Biogas** | Combustion or anaerobic digestion | Uses agricultural/organic waste | Emissions & feedstock competition |
| **Geothermal** | Earth’s heat drives steam turbine | Steady baseload 24/7 output | Geographically limited |
| **Fossil Fuels (Gas/Oil/Coal)** | Chemical → heat → mechanical → electrical | High energy density, dispatchable | $\\ce{CO2}$ emissions, finite reserves |

## 2. Fundamental Power Equations
- **Wind Power Available in Swept Area $A = \\pi R^2$:**
  $$P_{\\text{wind}} = \\frac{1}{2}\\rho A v^3 C_p$$
  where Betz limit caps the power coefficient at $C_{p,\\max} = \\frac{16}{27} \\approx 0.593$ (59.3%).
- **Hydropower Output:**
  $$P_{\\text{hydro}} = \\eta \\rho g Q H$$
- **Solar PV Electrical Output:**
  $$P_{\\text{PV}} = \\eta_{\\text{panel}} \\cdot G \\cdot A_{\\text{panel}}$$

## 3. Worked Example: Hydroelectric Station Power
Water falls through a net head of $H = 40\\,\\text{m}$ at a volume flow rate $Q = 5\\,\\text{m}^3/\\text{s}$ into a turbine-generator with overall efficiency $\\eta = 85\\%$. Taking $\\rho = 1000\\,\\text{kg/m}^3$ and $g = 9.81\\,\\text{m/s}^2$, find the electrical power output.

**Solution:**
$$P = \\eta \\rho g Q H = 0.85 \\times 1000 \\times 9.81 \\times 5 \\times 40 = 1{,}667{,}700\\,\\text{W} \\approx 1.67\\,\\text{MW}$$

## 4. Energy Storage for Intermittency
Common solutions include **Lithium-ion / LFP batteries**, **pumped-hydro storage**, **compressed air**, **flywheels**, **molten-salt thermal storage**, and **green hydrogen**.`,
      keyEquations: [
        { label: 'Wind Power', expression: 'P_{\\text{wind}} = \\frac{1}{2}\\rho A v^3 C_p', note: 'Power scales with the **cube** of wind speed $v^3$.' },
        { label: 'Hydropower', expression: 'P_{\\text{hydro}} = \\eta \\rho g Q H', note: '$Q$ in $\\text{m}^3/\\text{s}$, head $H$ in m.' },
        { label: 'Betz Limit', expression: 'C_{p,\\max} = \\frac{16}{27} \\approx 59.3\\%', note: 'Theoretical ceiling for horizontal-axis wind turbines.' },
      ],
      examTips: [
        'Doubling wind speed increases available wind power by $2^3 = 8$ times!',
        'State the Betz limit ($59.3\\%$) when discussing wind turbine efficiency.',
      ],
    },
  ],
};
