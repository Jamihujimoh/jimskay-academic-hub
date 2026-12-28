import type { DeepTopicNote } from './mth101_part1';

export const MEE101_DEEP_PART2: Record<string, DeepTopicNote> = {
  'mee101-t08': {
    estimatedMinutes: 40,
    objectives: [
      'Map concrete engineering interfaces connecting mechanical engineering to electrical, civil, chemical, computer, biomedical, and agricultural engineering.',
      'Analyse electro-mechanical coupling (motors, generators, efficiency chains) quantitatively.',
    ],
    fullNoteMarkdown: `## 1. Cross-Disciplinary Engineering Interfaces
| Partner Discipline | Shared Interface Domain | Concrete Real-World System |
| :--- | :--- | :--- |
| **Electrical / Electronic** | Electromechanics, control, power electronics | EV traction motor, wind generator, CNC servo |
| **Civil / Structural** | Statics, soil–structure, building HVAC, cranes | Skyscraper tuned mass damper, bridges, water dams |
| **Chemical / Process** | Thermodynamics, heat/mass transfer, pressure vessels | Refineries, distillation columns, reactors, pumps |
| **Computer / Software** | Embedded C/Python, CAD/FEA/CFD, Digital Twins | Autonomous drones, robotic arms, predictive AI |
| **Agricultural / Food** | Tractors, irrigation, grain dryers, cold chains | Solar rice mill, drip irrigation, silos |
| **Biomedical** | Biomechanics, fluid haemodynamics, biomaterials | Artificial hip joint, mechanical ventilator, dialysis |

## 2. Worked Examples

### Worked Example 1 — End-to-End Electro-Mechanical Efficiency Chain
**Problem:** A wind turbine extracts $P_{\\text{wind}} = 2.00\\,\\text{MW}$ from the rotor air stream. It passes through: rotor blades ($C_p = 42\\%$, note Betz limit $= 59.3\\%$), gearbox ($\\eta_g = 96\\%$), generator ($\\eta_{\\text{gen}} = 94\\%$), and power electronics inverter ($\\eta_{\\text{inv}} = 97\\%$). Compute grid output power and total wasted heat (requiring mechanical cooling!).

**Solution:**
Overall efficiency:
$$\\eta_{\\text{tot}} = 0.42 \\times 0.96 \\times 0.94 \\times 0.97 = \\mathbf{36.8\\%}$$
- Grid electrical power: $P_{\\text{out}} = 2.00 \\times 0.3677 = \\mathbf{735\\,\\text{kW}}$.
- Mechanical/electrical heat dissipated inside the nacelle (after the rotor):
  - Shaft power entering gearbox $= 2.00(0.42) = 840\\,\\text{kW}$.
  - Losses in nacelle $= 840 - 735 = \\mathbf{105\\,\\text{kW}}$ *(must be rejected by heat exchangers so windings do not overheat!)*.

## 3. Common Mistakes & Exam Traps
1. **Adding efficiencies instead of multiplying:** Series subsystem efficiencies ALWAYS **multiply**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What is the theoretical maximum fraction of wind kinetic power any open-air turbine can extract?
   - *Solution:* **Betz Limit = $16/27 = 59.3\\%$**.`,
    keyEquations: [
      { label: 'Series Efficiency Chain', expression: '\\eta_{\\text{total}} = \\prod_i \\eta_i' },
      { label: 'Betz Wind Limit', expression: 'C_{p,\\max} = \\frac{16}{27} \\approx 59.3\\%' },
    ],
    examTips: [
      'Highlight concrete *shared physics* (e.g., thermal load from electrical losses) when describing interdisciplinary interfaces.',
    ],
  },

  'mee101-t09': {
    estimatedMinutes: 35,
    objectives: [
      'Distinguish invention, innovation, and commercialisation, and explain TRL (Technology Readiness Levels 1–9).',
      'Apply TRIZ/biomimicry/generative design concepts and intellectual property basics (patents, trade secrets, copyrights).',
    ],
    fullNoteMarkdown: `## 1. Invention vs. Innovation & Technology Readiness Levels (TRL)
- **Invention:** creating a novel working idea/device. **Innovation:** turning that invention into **adopted, value-creating, scalable reality**.
- **TRL Scale:** TRL 1–3 (basic research / proof of concept) → TRL 4–6 (lab/field prototypes) → TRL 7–9 (full-scale operational deployment).
- **IP Protection:** **Patents** (20-year monopoly for novel, non-obvious technical inventions in exchange for public disclosure); **Trade Secrets** (indefinite if kept confidential, e.g., alloy recipes); **Industrial Designs** (appearance); **Copyright** (code/docs).

## 2. Worked Examples

### Worked Example 1 — Biomimicry Case: Shinkansen Bullet Train Nose Cone
**Problem:** Early high-speed trains exiting tunnels generated deafening sonic "tunnel booms" due to compressed air piston waves. Explain how Japanese engineer Eiji Nakatsu applied biomimicry from the **kingfisher beak** to solve this fluid-mechanics problem and quantify the power savings.

**Solution:**
- **Problem physics:** Blunt train nose pushed a piston-like pressure wave down tight tunnels, emitting $100+\\,\\text{dB}$ booms upon exit and spiking aerodynamic drag ($F_D = \\frac{1}{2}\\rho C_D A v^2$).
- **Biomimetic solution:** The kingfisher dives silently from air ($\\rho \\approx 1.2\\,\\text{kg m}^{-3}$) into water ($\\rho = 1000\\,\\text{kg m}^{-3}$) without splashing using a streamlined parabolic beak profile.
- **Impact:** Redesigning the 500-series nose reduced drag by **$30\\%$**, cut electricity consumption by **$15\\%$**, raised cruising speed by **$10\\%$**, and eliminated the tunnel boom!

## 3. Common Mistakes & Exam Traps
1. **Equating patents with permanent secrecy:** Patents **publish** full technical details publicly so others can innovate after expiry.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** How does aerodynamic drag power scale with vehicle speed $v$?
   - *Solution:* $P_D = F_D v = \\frac{1}{2}\\rho C_D A v^3$ (**cubes with speed!** Doubling speed needs $8\\times$ drag power!).`,
    keyEquations: [
      { label: 'Aerodynamic Drag Power', expression: 'P_D = \\frac{1}{2}\\rho C_D A v^3' },
    ],
    examTips: [
      'Use **TRL levels** and **IP choices** concretely when answering engineering innovation essays.',
    ],
  },

  'mee101-t10': {
    estimatedMinutes: 40,
    objectives: [
      'Evaluate major application domains of mechanical engineering: power plants, transport, HVAC/refrigeration, agriculture, medical devices, oil & gas, and consumer products.',
      'Perform basic refrigeration/air-conditioning sizing and automotive energy-balance calculations.',
    ],
    fullNoteMarkdown: `## 1. Flagship Mechanical Engineering Application Domains
1. **Energy & Power:** Steam/gas turbines, hydro Francis/Pelton turbines, solar CSP, wind rotors.
2. **Transportation:** IC/hybrid/EV drivetrains, braking systems, rail bogies, marine propellers, jet turbofans.
3. **HVAC & Cold Chain:** Building air-conditioning, pharmaceutical cold rooms, food blast freezers.
4. **Water & Agriculture:** Centrifugal/borehole pumps, grain mills, tractors, irrigation pivots.
5. **Process & Manufacturing:** Compressors, piping networks, pressure vessels, robotic weld cells.

## 2. Worked Examples

### Worked Example 1 — Sizing an Industrial Cold Room Refrigeration Unit
**Problem:** A cold store cools $2{,}000\\,\\text{kg}$ of mangoes ($c = 3.70\\,\\text{kJ kg}^{-1}\\text{K}^{-1}$) from $32\\,^\\circ\\text{C}$ to $10\\,^\\circ\\text{C}$ over $12\\,\\text{hours}$. Wall/roof heat infiltration is $4.5\\,\\text{kW}$. Calculate: (a) required cooling capacity in $\\text{kW}$ and **tons of refrigeration (TR)** ($1\\,\\text{TR} = 3.517\\,\\text{kW}$); (b) electrical power draw if $\\text{COP} = 2.80$.

**Solution:**
- **(a)** Product pull-down heat:
  $$Q_p = mc\\Delta T = 2000(3.70)(22) = 162{,}800\\,\\text{kJ} \\implies \\dot{Q}_p = \\frac{162{,}800}{12 \\times 3600} = 3.77\\,\\text{kW}$$
  Total load (with $15\\%$ safety margin for door openings/fans):
  $$\\dot{Q}_{\\text{tot}} = 1.15(3.77 + 4.50) = \\mathbf{9.51\\,\\text{kW}} = \\mathbf{2.70\\,\\text{TR}}$$
- **(b)** Compressor electrical power:
  $$P_{\\text{elec}} = \\frac{9.51}{2.80} = \\mathbf{3.40\\,\\text{kW}}$$

## 3. Common Mistakes & Exam Traps
1. **Confusing electrical power input with cooling capacity:** An air conditioner rated "$1.5\\,\\text{TR}$" delivers $5.28\\,\\text{kW}$ of *cooling* while drawing only $\\sim 1.7 - 1.9\\,\\text{kW}$ of electricity!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Convert a $2.0\\,\\text{TR}$ split AC rating to kW of cooling.
   - *Solution:* $2.0 \\times 3.517 = \\mathbf{7.03\\,\\text{kW}}$.`,
    keyEquations: [
      { label: 'Ton of Refrigeration', expression: '1\\,\\text{TR} = 3.517\\,\\text{kW}' },
      { label: 'HVAC Power Draw', expression: 'P_{\\text{elec}} = \\frac{\\dot{Q}_{\\text{cooling}}}{\\text{COP}}' },
    ],
    examTips: [
      'Always add a safety margin (10–20%) on cold-chain and HVAC cooling loads for door openings, lighting, and occupant/respiration heat.',
    ],
  },

  'mee101-t11': {
    estimatedMinutes: 35,
    objectives: [
      'Assess positive and negative societal impacts of mechanical technology (clean water, mobility, longevity vs. pollution, displacement, accidents).',
      'Apply **human-centred / appropriate technology** criteria in developing-economy engineering contexts.',
    ],
    fullNoteMarkdown: `## 1. Engineering–Society Feedback Loop
Mechanical engineering directly shapes **public health, productivity, urbanisation, and equity**:
- **Transformative benefits:** mechanised agriculture (famine reduction), municipal water pumping/sanitation (life expectancy), mass transit, life-support ventilators.
- **Unintended harms:** fossil-fuel emissions, urban congestion, industrial noise/particulates, unsafe machinery, worker displacement without reskilling.
- **Appropriate Technology Principles:** locally maintainable, repairable with standard spares, affordable lifecycle cost, culturally compatible, low energy footprint.

## 2. Worked Examples

### Worked Example 1 — Socio-Technical Impact Assessment (Cassava Processing Mill)
**Problem:** Compare an imported automated cassava mill vs. a locally fabricated semi-mechanised diesel/electric mill for a rural cooperative of 40 farmers across four dimensions: capital cost, uptime/spare parts, local job impact, and food-safety hygiene.

**Solution:**
- **Capital & Risk:** Imported line ties up scarce FX and carries high debt default risk; local mill uses accessible financing and stages capacity growth.
- **Uptime:** Proprietary PLC boards may stall production for 3 months awaiting imports; standard bearings/belts/stainless hoppers are serviceable by local welders within 24 hours.
- **Jobs:** Semi-mechanised mill preserves sorting/peeling livelihoods while removing back-breaking manual grating/pressing.
- **Hygiene:** Upgrade food-contact zones to **AISI 304 stainless steel** (eliminating iron rust/wear contamination) to satisfy NAFDAC food-grade standards!

## 3. Common Mistakes & Exam Traps
1. **Assuming the "most high-tech" solution is always best:** Context, maintenance ecosystem, grid reliability, and affordability decide real societal success.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Define **inclusive/universal design** with one mechanical example.
   - *Solution:* Designing products usable by people of all abilities without special retrofits (e.g., lever door handles, low-floor ramped buses).`,
    keyEquations: [
      { label: 'Triple Bottom Line', expression: '\\text{Value} = f(\\text{People},\\; \\text{Planet},\\; \\text{Profit})' },
    ],
    examTips: [
      'Always evaluate *both* technical performance AND social/environmental externalities in society-focused engineering essays.',
    ],
  },

  'mee101-t12': {
    estimatedMinutes: 40,
    objectives: [
      'Apply core canons of NSE, COREN, and ASME codes of ethics to real workplace dilemmas.',
      'Resolve ethical conflicts (whistleblowing, safety vs. schedule pressure, conflict of interest, bribery/kickbacks, competence boundaries) using structured ethical reasoning.',
    ],
    fullNoteMarkdown: `## 1. Fundamental Ethical Canons (COREN / NSE / ASME / NSPE)
1. **Paramount Public Safety:** Hold paramount the **safety, health, and welfare of the public** above employer profit or schedule!
2. **Competence Boundary:** Perform engineering services **only in areas of your competence**.
3. **Truthfulness & Objectivity:** Issue public statements and test reports honestly and transparently.
4. **Faithful Agency & Confidentiality:** Avoid undisclosed **conflicts of interest**; refuse bribes, kickbacks, and gratuities.
5. **Accountability & Mentoring:** Take responsibility for stamped drawings; never sign off unverified work.

## 2. Worked Examples

### Worked Example 1 — Structural Crack Whistleblowing Dilemma (Case Study)
**Problem:** A junior mechanical engineer discovers fatigue cracks in a batch of pressurised boiler welds scheduled to ship tomorrow. The project manager orders: *"Paint over the marks and sign the QA sheet — delaying delivery incurs a ₦25 million penalty."* Lay out the exact **ethically and legally compliant escalation path**.

**Solution:**
1. **Immediate refusal to falsify:** Never sign a false QA certificate — signing constitutes fraud, malpractice, and potential manslaughter!
2. **Document objectively:** Photograph defects, log NDT (ultrasonic/dye-penetrant) measurements, and calculate burst risk versus $\\text{FoS}$.
3. **Internal escalation:** Present written technical evidence to the **Chief Engineer / Head of Quality / Executive Safety Officer**, proposing immediate quarantine + rework schedule.
4. **External escalation (if ignored):** Because public life is at imminent risk (boiler explosion), notify the **regulatory authority / COREN / Standards Organisation of Nigeria (SON)** (whistleblowing protects public welfare as the paramount duty!).

## 3. Common Mistakes & Exam Traps
1. **Conflating "loyalty to employer" with hiding safety defects:** True professional duty puts **public safety FIRST** — protecting the company from catastrophic liability as well!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A vendor offers you an all-expenses-paid holiday before a tender evaluation. What is the correct action?
   - *Solution:* **Politely decline** and **disclose** the offer in writing to procurement/ethics compliance immediately.`,
    keyEquations: [
      { label: 'Risk Exposure', expression: 'R = P(\\text{failure}) \\times \\text{Severity of Consequence}' },
    ],
    examTips: [
      'In every ethics exam case study, structure your answer in 4 steps: **1. Identify violated canon(s) → 2. Stakeholders affected → 3. Technical facts/alternatives → 4. Escalation action plan**.',
    ],
  },

  'mee101-t13': {
    estimatedMinutes: 40,
    objectives: [
      'Quantify Scope 1, 2, and 3 greenhouse-gas emissions and carbon footprint using emission factors.',
      'Apply **Life Cycle Assessment (LCA)** ("cradle-to-grave" / "cradle-to-cradle") and circular-economy principles (design for disassembly, remanufacturing).',
    ],
    fullNoteMarkdown: `## 1. Climate Engineering, Carbon Accounting & LCA
- **Scope 1:** Direct emissions from owned combustion/vehicles (diesel generators, boilers).
- **Scope 2:** Indirect emissions from purchased grid electricity.
- **Scope 3:** Upstream/downstream value chain (steel smelting, shipping, product use, end-of-life landfill).
- **LCA Stages:** Raw material extraction $\\to$ Manufacturing $\\to$ Transport $\\to$ **Use phase** $\\to$ End-of-life (recycle / reuse / remanufacture / landfill).

## 2. Worked Examples

### Worked Example 1 — Diesel Generator vs. Solar PV Carbon Payback
**Problem:** A university workshop runs a $20\\,\\text{kW}$ load for $8\\,\\text{h/day}$ ($300\\,\\text{days/yr}$) on a diesel generator consuming $0.30\\,\\text{L kWh}^{-1}$ ($\\text{EF}_{\\text{diesel}} = 2.68\\,\\text{kg CO}_2\\,\\text{L}^{-1}$). A solar + battery replacement has **embodied manufacturing emissions** of $45{,}000\\,\\text{kg CO}_2$. Calculate: (a) annual diesel $\\text{CO}_2$ emissions; (b) **carbon payback time** of the solar system.

**Solution:**
- **(a)** Annual energy: $E = 20 \\times 8 \\times 300 = \\mathbf{48{,}000\\,\\text{kWh yr}^{-1}}$.
  Diesel used: $48{,}000 \\times 0.30 = 14{,}400\\,\\text{L yr}^{-1}$.
  Annual $\\text{CO}_2$: $14{,}400 \\times 2.68 = \\mathbf{38{,}592\\,\\text{kg CO}_2\\text{ yr}^{-1}} = \\mathbf{38.6\\text{ tonnes yr}^{-1}}$.
- **(b)** Carbon payback time:
  $$t_{\\text{payback}} = \\frac{45{,}000}{38{,}592} = \\mathbf{1.17\\text{ years}}$$ *(over a 25-year life, saves **$> 900\\text{ tonnes CO}_2$**!)*.

## 3. Common Mistakes & Exam Traps
1. **Ignoring embodied carbon** of renewables or EV batteries: honest LCA compares **full cradle-to-grave** emissions, not just tailpipe exhaust!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Distinguish **recycling** from **remanufacturing**.
   - *Solution:* Recycling melts/reprocesses material back to raw feedstock (energy intensive); **remanufacturing** restores worn components (e.g., engines, alternators) to like-new specification with far less energy!`,
    keyEquations: [
      { label: 'Carbon Emissions', expression: 'm_{\\text{CO}_2} = \\text{Activity} \\times \\text{Emission Factor}' },
      { label: 'Carbon Payback Time', expression: 't_{\\text{CPB}} = \\frac{E_{\\text{embodied}}}{\\dot{E}_{\\text{avoided}}}' },
    ],
    examTips: [
      'Always define **Scope 1, 2, and 3** accurately when answering sustainability engineering questions.',
    ],
  },

  'mee101-t14': {
    estimatedMinutes: 45,
    objectives: [
      'Compare renewable energy technologies (solar PV, CSP, wind, hydro, biomass, geothermal) and energy storage (Li-ion, pumped hydro, hydrogen).',
      'Size a **solar PV array**, **hydroelectric turbine**, and **wind turbine** quantitatively.',
    ],
    fullNoteMarkdown: `## 1. Renewable Energy Sizing Formulas
- **Solar PV array power:** $P = \\eta_{\\text{PV}}\\,G\\,A$; Daily energy $E_{\\text{day}} = P_{\\text{rated}} \\times \\text{PSH} \\times \\text{PR}$ (PSH = Peak Sun Hours, PR = Performance Ratio $\\approx 0.75 - 0.80$).
- **Hydroelectric power:** $P = \\eta\\,\\rho\\,g\\,Q\\,H$
- **Wind power:** $P = \\frac{1}{2}\\,\\eta\\,\\rho\\,A\\,v^3 = \\frac{1}{2}\\,\\eta\\,\\rho\\,(\\pi R^2)\\,v^3$

## 2. Worked Examples

### Worked Example 1 — Sizing an Off-Grid Solar PV + Battery System
**Problem:** A faculty clinic requires $18.0\\,\\text{kWh day}^{-1}$ at a site receiving $\\text{PSH} = 5.0\\,\\text{h day}^{-1}$ with system performance ratio $\\text{PR} = 0.75$. Using $450\\,\\text{W}$ panels and a $48\\,\\text{V}$ LiFePO₄ battery bank (DoD $= 80\\%$, $2$ days autonomy, inverter $\\eta = 92\\%$), determine: (a) required PV capacity & panel count; (b) battery bank capacity in kWh and Ah.

**Solution:**
- **(a) PV sizing:**
  $$P_{\\text{PV}} = \\frac{18.0}{5.0 \\times 0.75} = \\mathbf{4.80\\,\\text{kWp}}$$
  Panel count: $4800 / 450 = 10.67 \\implies$ round UP to **$\\mathbf{11\\text{ panels}}$** ($12$ for clean $4\\times 3$ string balance = $5.4\\,\\text{kWp}$!).
- **(b) Battery sizing:**
  $$E_{\\text{batt}} = \\frac{18.0 \\times 2\\,\\text{days}}{0.80 \\times 0.92} = \\mathbf{48.9\\,\\text{kWh}} \\implies C_{\\text{Ah}} = \\frac{48{,}900}{48\\,\\text{V}} = \\mathbf{1019\\,\\text{Ah}} \\; (\\text{select } 1050\\,\\text{Ah}).$$

### Worked Example 2 — Micro-Hydro Turbine Output
**Problem:** A small stream delivers $Q = 0.40\\,\\text{m}^3\\text{s}^{-1}$ down a net head $H = 35.0\\,\\text{m}$ through a Pelton turbine ($\\eta_{\\text{tot}} = 80\\%$). Compute continuous electrical output and annual energy (capacity factor $= 0.85$).

**Solution:**
$$P = 0.80(1000)(9.81)(0.40)(35.0) = \\mathbf{109.9\\,\\text{kW}}$$
$$E_{\\text{yr}} = 109.9 \\times 8760 \\times 0.85 = \\mathbf{818\\,\\text{MWh yr}^{-1}}$$

## 3. Common Mistakes & Exam Traps
1. **Ignoring DoD (Depth of Discharge) and PR (Performance Ratio):** Real solar/battery banks always need derating factors so batteries survive and heat losses are covered!
2. **Doubling wind speed gives $2\\times$ power:** Wind power scales as **$v^3$** — doubling wind speed yields **$8\\times$ more power**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A wind turbine rotor radius doubles from $20\\,\\text{m}$ to $40\\,\\text{m}$. By what factor does power output increase?
   - *Solution:* $A \\propto R^2$, so power increases by **$2^2 = 4\\times$**.`,
    keyEquations: [
      { label: 'Hydro Power', expression: 'P = \\eta\\rho gQH' },
      { label: 'Wind Power', expression: 'P = \\frac{1}{2}\\eta\\rho\\pi R^2 v^3' },
      { label: 'Solar PV Sizing', expression: 'P_{\\text{PV}} = \\frac{E_{\\text{day}}}{\\text{PSH} \\times \\text{PR}}' },
    ],
    examTips: [
      'Always round panel counts and battery ratings **UP** to whole practical units and clean series–parallel strings.',
    ],
  },
};
