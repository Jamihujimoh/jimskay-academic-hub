import type { TopicMasterySupplement } from './types';

export const MEE101_MASTERY: Record<string, TopicMasterySupplement> = {
  'mee101-t01': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Introduction to Engineering (Design Loop & Exam Essay Framework)

### The 6-Stage Engineering Design Process (Know in Exact Order!)
1. **Define the Problem & Constraints** (safety, cost, materials, Nigerian climate/standards, timeline).
2. **Research & Benchmark** (literature, existing products, COREN/SON standards).
3. **Generate Multiple Concepts** (brainstorming, sketching, morphological charts).
4. **Evaluate & Select** (Weighted Decision Matrix: score $\\times$ weight!).
5. **Detail Design, Prototype & Test** (CAD, FEA, stress/thermal calculations, failure testing).
6. **Manufacture, Deploy & Iterate** (QA/QC, maintenance feedback, lifecycle disposal).
- **High-Yield Exam Question Clue:** Always contrast **Science** (*discovers natural laws, asks "WHY?"*) vs **Engineering** (*applies math & science under constraints to build safe, economical solutions, asks "HOW?"*) vs **Technology** (*the resulting tools/systems used by society*)!`,
  },

  'mee101-t02': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Historical Development of Mechanical Engineering (The 4 Industrial Revolutions)

### Complete Timeline Table for Essay & MCQ Questions
| Era | Period | Breakthrough Power / Tech | Key Pioneers |
| :--- | :---: | :--- | :--- |
| **Pre-Industrial** | Antiquity–1750 | Levers, pulleys, gears, waterwheels, printing press | Archimedes, Hero, Al-Jazari, da Vinci |
| **1st Industrial Rev.** | 1760–1840 | **Coal & Steam engine**, mechanized textiles, ironworks | **James Watt** (separate condenser!), Trevithick |
| **2nd Industrial Rev.** | 1870–1914 | **Electricity, IC engine, mass assembly line**, Bessemer steel | Diesel, Otto, Benz, **Henry Ford**, Tesla |
| **3rd Industrial Rev.** | 1969–2000s | **CNC, PLCs, industrial robotics**, CAD/CAM, electronics | Automation pioneers |
| **4th Industrial Rev. (Industry 4.0)** | 2010s–Now | **AI, IoT, Digital Twins, Additive Mfg (3D printing)**, smart grids | Cyber-physical systems |

- **Exam Clue:** Link **Nigerian context** (e.g. Kainji hydro, Ajaokuta steel dream, Lagos–Ibadan rail modernization, local solar mini-grids) to earn top marks in MEE 101 essays!`,
  },

  'mee101-t03': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Philosophy & Scope of Mechanical Engineering

### Core Pillars & Holistic Philosophy
Mechanical engineering rests on **three universal laws** (**Newton's laws**, **Thermodynamics Laws 1 & 2**, and **Conservation of Mass/Momentum/Energy**) applied across **any scale** from **nano-MEMS sensors** to **mega-turbines, aircraft, and offshore rigs**!
- **Systems Thinking Clue:** A mechanical engineer NEVER designs a single shaft in isolation — they account for **bearing loads, thermal expansion, vibration resonance, lubrication, corrosion, manufacturability (DFM), cost, ergonomics, and end-of-life recycling** simultaneously!`,
  },

  'mee101-t04': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Branches & Specialisations of Mechanical Engineering

### Complete Specialisation Mapping Table
| Branch | Core Physical Principles | Typical Equipment / Industries |
| :--- | :--- | :--- |
| **Applied Mechanics & Design** | Statics, dynamics, strength of materials, CAD/FEA | Bridges, gearboxes, chassis, prosthetics |
| **Thermo-Fluids & Energy** | Thermodynamics, heat transfer, fluid mechanics | Turbines, boilers, HVAC, IC engines, solar thermal |
| **Manufacturing / Production** | Machining, casting, welding, CNC, lean Six Sigma | Automotive plants, breweries, Dangote Refinery |
| **Materials & Metallurgy** | Microstructure, alloys, composites, polymers | Aerospace blades, oil pipelines, corrosion protection |
| **Mechatronics & Robotics** | Mechanics + electronics + sensors + control | Autonomous drones, CNC mills, surgical robots |
| **Automotive / Aerospace** | Propulsion, aerodynamics, vehicle dynamics | Aircraft, EVs, trains, satellites |`,
  },

  'mee101-t05': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Applied Mechanics (Statics, Dynamics & Failure Modes)

### 3 Core Sub-Disciplines & Exam Formulas
- **Statics** ($\\sum F = 0, \\sum M = 0$): trusses, beams, cables, shafts in equilibrium.
- **Dynamics** ($\\sum F = ma, \\sum \\tau = I\\alpha$): mechanisms, flywheels, vehicle suspension, vibration.
- **Mechanics / Strength of Materials:** Normal stress $\\sigma = F/A$, shear stress $\\tau = V/A$, **Factor of Safety**:
  $$\\text{FoS} = \\frac{\\text{Yield / Ultimate Strength}}{\\text{Allowable Working Stress}}$$
  *(Must always have **$\\text{FoS} > 1$** — typically $1.5–4$ for ductile steel, $5–10$ for elevators/cables!)*
- **Classic Mechanical Failures to Name in Essays:** **Yielding**, **brittle fracture**, **fatigue** (cyclic loads below yield!), **creep** (slow stretch under high temperature), **buckling** (slender columns in compression!), **wear & corrosion**.`,
  },

  'mee101-t06': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Fluid & Thermal Engineering (Key Numbers & Cycles)

### High-Yield Concepts for MEE 101 Tests
- **Reynolds Number** (predicts flow regime!): $Re = \\frac{\\rho v D}{\\mu}$ ($Re < 2300$ = **laminar** smooth; $Re > 4000$ = **turbulent**!).
- **Bernoulli's Principle:** $P + \\frac{1}{2}\\rho v^2 + \\rho gz = \\text{const}$ (faster flow $\\implies$ **lower static pressure** — explains aircraft lift, carburettors, Venturi meters!).
- **4 Core Thermodynamic Power Cycles to Distinguish:**
  - **Otto Cycle:** Petrol / spark-ignition engines.
  - **Diesel Cycle:** Compression-ignition engines (higher compression ratio $\\implies$ higher thermal efficiency!).
  - **Rankine Cycle:** Steam power plants (boiler $\\to$ turbine $\\to$ condenser $\\to$ pump!).
  - **Brayton Cycle:** Gas turbines / jet engines!`,
  },

  'mee101-t07': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Industrial & Production Engineering (Manufacturing Processes)

### Complete Manufacturing Classification Table
| Family | How Shape Is Formed | Typical Processes & Examples |
| :--- | :--- | :--- |
| **Casting** | Pour molten metal into mould | Sand casting (engine blocks), die casting (toys/housings) |
| **Forming** | Plastic deformation (no cutting!) | Forging (crankshafts — strongest grain flow!), rolling, extrusion |
| **Machining (Subtractive)** | Remove chips with sharp tool | Turning (lathe), milling, drilling, grinding |
| **Joining** | Permanently bond pieces | Arc/MIG/TIG welding, brazing, riveting, adhesives |
| **Additive (3D Printing)** | Build layer by layer from CAD | FDM, SLA, SLM/DMLS (complex aerospace brackets!) |

- **Productivity & Lean Terms:** **Kaizen** (continuous improvement), **5S**, **Just-In-Time (JIT)**, **Quality Control (QC)** vs **Quality Assurance (QA)**, **ISO 9001**!`,
  },

  'mee101-t08': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Mechanical Engineering & Other Disciplines

### Interdisciplinary Interface Matrix (Classic Essay Answer!)
- **ME + Electrical/Electronics = Mechatronics** (EV powertrains, ABS brakes, industrial robots, wind-turbine pitch control).
- **ME + Civil = Building Services & Infrastructure** (HVAC, lifts/escalators, firefighting pumps, crane structures, dams/turbines).
- **ME + Chemical = Process Equipment** (pressure vessels, heat exchangers, compressors, distillation columns, oil refineries).
- **ME + Medicine = Biomedical Engineering** (artificial heart valves, titanium hip implants, dialysis machines, ventilators).
- **ME + Computer Science = Digital Engineering** (CFD simulations, FEA, digital twins, AI predictive maintenance).`,
  },

  'mee101-t09': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Innovation in Mechanical Engineering (Case Studies & IP)

### Protecting & Structuring Engineering Innovation
- **Patent:** Exclusive legal right for **20 years** protecting a *novel, non-obvious, industrially useful* invention (in exchange for public disclosure!).
- **Copyright:** Software code, CAD drawings, manuals. **Trademark:** Brand names & logos. **Trade Secret:** Confidential formulas/processes (e.g. proprietary alloy heat-treat).
- **Modern Innovation Frontiers:** Solid-state EV batteries & thermal management, green hydrogen turbines, biomimetic robotics, autonomous agricultural harvesters tailored for **African smallholder farms** (cassava peelers, solar cold-storage rooms!).`,
  },

  'mee101-t10': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Applications of Mechanical Engineering (Sector-by-Sector)

### High-Scoring Essay Checklist (Always Cite 5–6 Distinct Sectors!)
1. **Power & Energy:** Steam/gas/hydro turbines, wind nacelles, solar trackers, cooling towers.
2. **Transportation:** Automotive engines/EV drivetrains, aircraft jet engines, railway braking, ship propulsion.
3. **Oil, Gas & Petrochemicals:** Pipelines, centrifugal pumps, compressors, valves, offshore rigs (huge Nigerian employer!).
4. **Agriculture & Food Processing:** Tractors, grain mills, cold-chain refrigeration, cassava/palm-oil processing lines.
5. **HVAC & Building Systems:** Chillers, ventilation ducts, lifts, escalators, water supply pumps.
6. **Healthcare & Defence:** MRI cryocoolers, ventilators, surgical tools, prosthetics, armoured vehicles.`,
  },

  'mee101-t11': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Mechanical Engineers & Society (Impact, Accessibility & Ethics)

### Balancing Triple Bottom Line (3Ps) in Engineering Decisions
Every major engineering project affects **People** (safety, jobs, health, noise, accessibility), **Planet** (emissions, water pollution, resource depletion), and **Profit** (lifecycle cost, affordability, maintenance).
- **Appropriate Technology Clue (African Context!):** The *best* engineering design is NOT the most complex — it is one that is **locally repairable, affordable, energy-efficient, culturally acceptable, and uses available materials** (e.g. manual treadle pumps, solar dryers, biogas digesters for rural campuses/villages!).`,
  },

  'mee101-t12': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Professional Ethics & Responsibilities (COREN, NSE & Whistleblowing)

### Core Nigerian & Global Regulatory Bodies
- **COREN** (*Council for the Regulation of Engineering in Nigeria*): Statutory licensing/regulating body — **ONLY COREN-registered engineers (\`R.Eng\`)** may legally sign off structural/safety engineering drawings in Nigeria!
- **NSE** (*Nigerian Society of Engineers*) & **NIMechE** (*Nigerian Institution of Mechanical Engineers*): Professional development, conferences, codes of conduct.
- **Canon #1 (Paramount Law of Engineering Ethics!):** Hold **paramount the safety, health, and welfare of the public** — above employer profit, deadlines, and client pressure!
- **Conflict of Interest & Whistleblowing:** Disclose any financial ties immediately; never accept bribes/kickbacks; report unsafe designs internally first, and escalate to **COREN/regulatory authorities** if management ignores an imminent public danger!`,
  },

  'mee101-t13': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Climate Change & Environmental Sustainability

### Key Concepts, Carbon Math & Engineering Solutions
- **Life-Cycle Assessment (LCA — "Cradle-to-Grave"):** Evaluates total environmental impact across **5 stages**: Raw material extraction $\\to$ Manufacturing $\\to$ Transport $\\to$ Use phase $\\to$ End-of-life disposal/recycling!
- **Circular Economy vs Linear Economy:** Linear = *take–make–dispose*; Circular = **Reduce, Reuse, Remanufacture, Recycle**!
- **3 Greenhouse Gases to Know:** $\\ce{CO2}$ (fossil combustion), $\\ce{CH4}$ (methane — **~$28\\times$ higher** 100-year GWP than $\\ce{CO2}$!), $\\ce{N2O}$ (fertilizers), plus HFCs (refrigerants — shift to low-GWP alternatives!).`,
  },

  'mee101-t14': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Energy Systems & Renewable Energy (Nigeria's Mix & Sizing)

### Renewable Energy Comparison Table
| Source | Conversion Principle | Key Strength | Key Limitation |
| :--- | :--- | :--- | :--- |
| **Solar PV** | Photovoltaic effect (DC $\\to$ inverter AC) | Zero moving parts, ideal for Nigeria! | Intermittent (needs batteries at night!) |
| **Wind** | $P = \\frac{1}{2}\\rho A v^3 C_p$ (**cubic in $v$!**) | Zero fuel cost, high output | Needs strong steady wind sites |
| **Hydro** | $P = \\eta\\rho g Q H$ | Dispatchable, long lifespan (Kainji/Shiroro/Zungeru!) | High capital cost, drought risk |
| **Biomass / Biogas** | Anaerobic digestion $\\to \\ce{CH4}$ | Turns farm/campus waste into fuel! | Feedstock collection logistics |
| **Geothermal** | Earth's subsurface heat | 24/7 baseload | Location-specific |

- **Worked Sizing Example (Solar Array):** A campus room runs a $200\\,\\text{W}$ load for $8\\,\\text{h/day}$ ($= 1.6\\,\\text{kWh/day}$). With $5$ peak sun hours/day and $80\\%$ system efficiency, required solar panel wattage $= \\frac{1600}{5 \\times 0.80} = \\mathbf{400\\,\\text{W}}$!`,
  },
};
