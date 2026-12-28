import type { TopicMasterySupplement } from './types';

export const GET101_MASTERY_B: Record<string, TopicMasterySupplement> = {
  'get101-t12': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Infrastructure & Nation Building (PPP Models & Nigeria Context)
- **Hard (Physical) vs Soft Infrastructure:** **Hard** = roads, rail, power grids, ports, dams, fibre cables. **Soft** = schools, hospitals, banking, legal/regulatory systems!
- **Financing Models to Name:** **PPP** (*Public–Private Partnership*), **BOT** (*Build–Operate–Transfer* — private firm builds, collects tolls to recover cost, then transfers to government!), **Green Bonds**, Development Bank loans.
- **Maintenance Culture Clue:** Nigeria's biggest infrastructure barrier is rarely initial construction — it is **preventive maintenance budgeting, local spare-parts manufacturing, and transparent procurement**!`,
  },
  'get101-t13': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Engineering, Economy, Politics & Business (Cost & Payback!)
- **Engineering Economics Core Concepts:**
  - **CAPEX** (one-time capital purchase/construction cost) vs **OPEX** (ongoing fuel, wages, maintenance cost!).
  - **Simple Payback Period** $= \\dfrac{\\text{Initial Investment}}{\\text{Annual Net Savings}}$.
  - **Break-Even Point:** $\\text{Fixed Costs} + (\\text{Variable Cost}\\times Q) = \\text{Price}\\times Q \\implies Q_{\\text{BE}} = \\dfrac{\\text{FC}}{P - \\text{VC}}$.
  - **Time Value of Money:** A naira today is worth **more** than a naira next year (inflation + interest — evaluated via **NPV** & **IRR**!).`,
  },
  'get101-t14': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Safety in Engineering Practice (Hierarchy of Controls!)
### The 5-Level Hierarchy of Hazard Controls (Most $\\to$ Least Effective — GUARANTEED EXAM ORDER!)
1. **Elimination** — physically *remove* the hazard completely! (**BEST!**)
2. **Substitution** — replace hazardous material/process with a *safer* one.
3. **Engineering Controls** — isolate people via **machine guards, interlocks, ventilation hoods, RCD breakers**.
4. **Administrative Controls** — **SOPs, training, signage, warning alarms, Lockout/Tagout (LOTO), shift rotation**.
5. **PPE (Personal Protective Equipment)** — hard hats, goggles, ear plugs, safety boots, gloves (**LAST RESORT — never primary!**).
- **Fire Triangle:** **Fuel + Oxygen + Heat** (remove ANY one side to extinguish!). **Classes of Fire:** **A** (wood/paper), **B** (flammable liquids — foam/CO$_2$), **C** (gases), **D** (metals), **Electrical** (**CO$_2$ / dry powder — NEVER WATER!**).`,
  },
  'get101-t15': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Risk Analysis & Risk Management (Matrix & ALARP)
- **Fundamental Risk Formula:** **$\\text{Risk} = \\text{Likelihood (Probability)} \\times \\text{Severity (Consequence)}$**!
  *(Hazard = potential source of harm; Risk = chance + severity of harm actually happening!)*
- **Key Tools to Name:** **HAZOP** (Hazard & Operability study), **FMEA** (Failure Mode & Effects Analysis — **RPN = Severity $\\times$ Occurrence $\\times$ Detection**!), **Fault Tree Analysis (FTA)**, **ALARP** (*As Low As Reasonably Practicable*)!
- **4 Risk Response Strategies:** **Avoid**, **Reduce/Mitigate**, **Transfer** (insurance/warranty), **Accept/Retain** (low-impact residual risks).`,
  },
  'get101-t16': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Engineering Competency Skills (T-Shaped Engineer)
- **T-Shaped Model:** Deep mastery in **ONE core discipline** (vertical bar — e.g. Mechanical Engineering!) + broad fluency across **economics, software, communication, ethics, project management & sustainability** (horizontal bar!).
- **Core Outcome-Based Accreditation Competencies (COREN/Washington Accord):** Engineering knowledge, problem analysis, design/development, investigation, modern tool usage, society/safety/ethics, environment, teamwork, communication, project finance, **lifelong learning**!`,
  },
  'get101-t17': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Technical Skills (Core Hard-Skill Pillars)
- **4 Essential Hard-Skill Layers for 100L–500L Engineering:**
  1. **Analytical Foundations:** Calculus, linear algebra, ODEs, probability/statistics, physics, chemistry.
  2. **Graphics & CAD:** Technical drawing (1st & 3rd angle projection), **AutoCAD, SolidWorks, Inventor**, GD&T.
  3. **Lab & Workshop Skills:** Soldering, welding, lathe/milling, oscilloscope/multimeter diagnostics, Vernier/micrometer precision.
  4. **Simulation & Modelling:** MATLAB/Simulink, Python, ANSYS (FEA/CFD), SPICE circuit simulation!`,
  },
  'get101-t18': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Soft Skills (Why Technical Genius Alone Fails Projects!)
- **High-Yield Soft Skills in Engineering Careers:** Clear **written & oral communication** (executives & clients don't read raw equations!), **active listening**, **teamwork & conflict resolution**, **time/priority management** (Eisenhower Matrix: Urgent vs Important!), **negotiation & leadership**, **emotional intelligence (EQ)**, **adaptability & ethics under pressure**!
- **Famous Failure Lesson:** Many historic engineering disasters (e.g. *Challenger* O-ring, *Mars Climate Orbiter* imperial-vs-metric mismatch!) happened because of **communication & organizational failures**, NOT lack of physics!`,
  },
  'get101-t19': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Digital Skills (Industry 4.0 Stack & Cybersecurity)
- **Must-Know Digital Competencies for Modern Engineers:** **Spreadsheets** (Excel formulas, PivotTables, Solver), **Programming** (Python, C++, MATLAB), **Version Control** (\`Git\` / GitHub), **Data Analytics & Visualization**, **Cloud Collaboration**, **Cybersecurity hygiene** (strong unique passwords, 2FA, phishing awareness, encrypted backups)!
- **Data Literacy Rule:** *Garbage In, Garbage Out (GIGO)* — ALWAYS validate simulation outputs with **hand calculations and limiting-case sanity checks**!`,
  },
  'get101-t20': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Emerging Technological Transformations (AI, IoT, Digital Twins)
- **Quick Definitions Table:**
  - **AI / Machine Learning:** Algorithms learning predictive patterns from data (fault detection, autonomous vision).
  - **IoT (Internet of Things):** Networked sensors streaming live equipment data (temperature, vibration, power draw).
  - **Digital Twin:** Live virtual 3D replica synced with a physical machine/plant for *"what-if"* testing & predictive maintenance!
  - **Additive Manufacturing:** 3D-printing complex lightweight parts with minimal waste.
  - **Green Hydrogen & Grid-Scale Storage:** Decarbonizing heavy steel, shipping, and solar/wind intermittency!`,
  },
  'get101-t21': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Guest Seminars & Professional Engineering Lectures (Note-Taking & Reflection)
- **Cornell Note-Taking Method (Best for Seminars!):** Divide page into **Cue Column** (questions/keywords, left), **Notes Column** (main points/metrics/standards, right), and **Summary Box** (3-sentence synthesis, bottom!).
- **High-Scoring Seminar Report Structure:** (1) Title, Speaker, Date & Venue; (2) Core Technical Theme & Engineering Challenge; (3) Key Standards, Ethics & Industry Insights; (4) Personal Relevance to Your Degree & Career; (5) Actionable Takeaways & Questions!`,
  },
};
