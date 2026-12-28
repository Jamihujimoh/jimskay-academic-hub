import type { DeepTopicNote } from './mth101_part1';

export const GET101_DEEP_PART2: Record<string, DeepTopicNote> = {
  'get101-t11': {
    estimatedMinutes: 35,
    objectives: [
      'Apply **Design Thinking** (Empathise, Define, Ideate, Prototype, Test) and SCAMPER creativity techniques to real engineering problems.',
      'Differentiate incremental, radical, architectural, and disruptive innovation with industrial case studies.',
    ],
    fullNoteMarkdown: `## 1. Design Thinking & Innovation Types
- **Five Stages of Design Thinking:** **Empathise** (field interviews) $\\to$ **Define** (root-cause problem statement) $\\to$ **Ideate** (brainstorming, SCAMPER) $\\to$ **Prototype** (low-cost mockups) $\\to$ **Test** (user feedback & iterate).
- **SCAMPER Checklist:** **S**ubstitute, **C**ombine, **A**dapt, **M**odify, **P**ut to another use, **E**liminate, **R**everse.
- **Innovation Matrix:** *Incremental* (better battery density), *Disruptive* (mobile money / M-Pesa replacing rural branch banks), *Radical* (mRNA vaccines, CRISPR).

## 2. Worked Examples

### Worked Example 1 — SCAMPER Redesign of a Solar Lantern
**Problem:** Apply at least 4 SCAMPER prompts to redesign a kerosene lantern into an affordable rural solar lantern for off-grid students.

**Solution:**
- **Substitute:** replace kerosene wick & glass chimney with high-efficiency **LED + LiFePO₄ battery** (zero indoor smoke!).
- **Combine:** integrate a **5 V USB phone-charging port** so the lantern generates household economic value.
- **Eliminate:** remove fragile glass casing and disposable AA batteries — use rugged IP65 polycarbonate.
- **Adapt:** add a **pay-as-you-go (PAYG) GSM lockout chip** so low-income families pay tiny weekly mobile-money instalments instead of huge upfront cash.

## 3. Common Mistakes & Exam Traps
1. **Jumping straight to prototyping before defining the real user problem:** Classic cause of beautifully engineered products nobody buys!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What is an **MVP (Minimum Viable Product)**?
   - *Solution:* Simplest working prototype delivering core user value to test real demand cheaply before committing full manufacturing capital.`,
    keyEquations: [
      { label: 'Innovation Equation', expression: '\\text{Innovation} = \\text{Invention} \\times \\text{Commercialisation}' },
    ],
    examTips: [
      'Cite concrete local & global disruptive innovations (e.g., **mobile payments, PAYG solar, cold-chain solar hubs**) in GET 101 essays.',
    ],
  },

  'get101-t12': {
    estimatedMinutes: 35,
    objectives: [
      'Evaluate how critical infrastructure (power, transport, water/sanitation, telecoms, housing, industrial parks) drives GDP growth and national security.',
      'Analyse **Build–Operate–Transfer (BOT)** / Public–Private Partnership (PPP) financing models and maintenance culture.',
    ],
    fullNoteMarkdown: `## 1. Infrastructure Pillars & Asset Lifecycle
- **Economic Infrastructure:** electric grid, highways/rail/ports, broadband fibre, dams & irrigation, industrial estates.
- **Social Infrastructure:** hospitals, universities, schools, potable water networks, housing.
- **Maintenance Hierarchy:** *Corrective* (fix after breakdown — costliest!) $\\to$ *Preventive* (scheduled servicing) $\\to$ *Predictive / Condition-Based* (vibration/thermal sensors catching faults early!).
- **PPP Models:** **BOT** (Build–Operate–Transfer, e.g., toll roads/power plants); **BOOT** (Build–Own–Operate–Transfer).

## 2. Worked Examples

### Worked Example 1 — Preventive vs. Corrective Maintenance Cost Analysis
**Problem:** A municipal water booster station runs 24/7. A pump bearing failure causes an unplanned outage costing **₦1,200,000** (emergency parts + overtime + lost water revenue). Scheduled preventive bearing replacement every 6 months costs **₦180,000**. Over a 3-year horizon (assuming 3 corrective failures without PM), quantify net savings of PM and explain the uptime benefit.

**Solution:**
- **Corrective strategy (3 failures):** $3 \\times \\text{₦}1{,}200{,}000 = \\mathbf{\\text{₦}3{,}600{,}000}$ + severe public water outages!
- **Preventive strategy (6 planned swaps):** $6 \\times \\text{₦}180{,}000 = \\mathbf{\\text{₦}1{,}080{,}000}$ (done off-peak!).
- **Net direct savings:** **₦2,520,000 ($70\\%$ reduction!)** plus reliable service continuity.

## 3. Common Mistakes & Exam Traps
1. **Focusing only on building new projects while starving O&M:** Poor maintenance destroys infrastructure value in a fraction of its design life (capital depreciation!).

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Name two core advantages of **BOT/PPP** infrastructure financing.
   - *Solution:* Mobilises private capital/technical efficiency and shifts construction/operational performance risk to the private operator.`,
    keyEquations: [
      { label: 'Availability Metric', expression: '\\text{Availability} = \\frac{\\text{MTBF}}{\\text{MTBF} + \\text{MTTR}}' },
    ],
    examTips: [
      'Remember **MTBF** (Mean Time Between Failures) measures reliability, while **MTTR** (Mean Time To Repair) measures maintainability!',
    ],
  },

  'get101-t13': {
    estimatedMinutes: 45,
    objectives: [
      'Apply core engineering economics tools: **simple vs. compound interest**, **Net Present Value (NPV)**, **Payback Period**, and **Benefit–Cost Ratio (BCR)**.',
      'Analyse how public policy, tariffs, procurement law, and political economy affect engineering project viability.',
    ],
    fullNoteMarkdown: `## 1. Time Value of Money & Project Appraisal Formulas
$$F = P(1 + i)^n, \\qquad P = \\frac{F}{(1 + i)^n}, \\qquad \\text{NPV} = -C_0 + \\sum_{t=1}^n \\frac{CF_t}{(1 + r)^t}$$
- **Decision rules:** Accept project if **$\\text{NPV} > 0$** (or **$\\text{BCR} > 1.0$**); when comparing mutually exclusive options, pick **highest positive NPV**!
- **Engineering–Politics Interface:** Public budgets, zoning/permits, environmental impact assessments (EIA), currency/FX volatility, and local-content laws strongly govern real feasibility.

## 2. Worked Examples

### Worked Example 1 — NPV & Payback Appraisal of an Energy-Efficient Motor
**Problem:** A factory compares upgrading to a premium-efficiency motor costing **$C_0 = 12{,}000\\text{ USD}$**, saving **$CF = 4{,}200\\text{ USD yr}^{-1}$** in electricity over **$n = 4\\,\\text{years}$** (zero salvage) at a discount rate of **$r = 10\\%$**. Compute: (a) Simple Payback Period; (b) **Net Present Value (NPV)**; (c) Benefit–Cost Ratio (BCR).

**Solution:**
- **(a) Simple payback:** $12{,}000 / 4{,}200 = \\mathbf{2.86\\text{ years}}$.
- **(b) Discounted cash flows:**
  - Year 1: $4200 / 1.10^1 = 3{,}818.18\\text{ USD}$
  - Year 2: $4200 / 1.10^2 = 3{,}471.07\\text{ USD}$
  - Year 3: $4200 / 1.10^3 = 3{,}155.52\\text{ USD}$
  - Year 4: $4200 / 1.10^4 = 2{,}868.66\\text{ USD}$
  - Total PV of benefits $= \\mathbf{13{,}313.43\\text{ USD}}$!
  $$\\text{NPV} = 13{,}313.43 - 12{,}000 = \\mathbf{+1{,}313.43\\text{ USD} > 0 \\implies \\text{ACCEPT!}}$$
- **(c) BCR:** $13{,}313.43 / 12{,}000 = \\mathbf{1.11 > 1.0}$ $\\checkmark$.

## 3. Common Mistakes & Exam Traps
1. **Adding undiscounted future cash flows directly:** A naira/dollar received in Year 4 is worth **less** than today due to inflation, risk, and opportunity cost!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What is the present value of $10{,}000\\text{ USD}$ received $5$ years from now at $8\\%$ annual interest?
   - *Solution:* $P = 10{,}000 / (1.08)^5 = \\mathbf{6{,}805.83\\text{ USD}}$.`,
    keyEquations: [
      { label: 'Net Present Value', expression: '\\text{NPV} = -C_0 + \\sum_{t=1}^n \\frac{CF_t}{(1+r)^t}' },
      { label: 'Compound Factor', expression: 'F = P(1+i)^n' },
    ],
    examTips: [
      'Always state your **decision rule** explicitly ($\\text{NPV} > 0 \\implies$ economically viable!) after calculating the number.',
    ],
  },

  'get101-t14': {
    estimatedMinutes: 40,
    objectives: [
      'Apply the **Hierarchy of Controls** (Elimination → Substitution → Engineering → Administrative → PPE) strictly in effectiveness order.',
      'Explain OSHA/ILO safety concepts: **Lockout/Tagout (LOTO)**, Permit-to-Work (PTW), fire classes (A–D/K), and **Heinrich’s Safety Triangle**.',
    ],
    fullNoteMarkdown: `## 1. Hierarchy of Hazard Controls (Most → Least Effective)
1. **Elimination:** physically remove the hazard completely (best!).
2. **Substitution:** replace with a safer material/process (e.g., water-based paint instead of toxic solvent).
3. **Engineering Controls:** isolate people from the hazard (**machine guards, interlocked shields, fume hoods, circuit breakers**).
4. **Administrative Controls:** procedures, training, rotation, signage, **Lockout/Tagout (LOTO)**, PTW.
5. **Personal Protective Equipment (PPE):** last line of defence (helmets, goggles, ear defenders, insulated gloves, respirators).

### Fire Classes & Extinguisher Selection
- **Class A:** solid combustibles (wood, paper) $\\to$ Water, foam, dry powder.
- **Class B:** flammable liquids (petrol, oil) $\\to$ **Foam, CO₂, dry powder** (NEVER water!).
- **Class C / E (Electrical):** live equipment $\\to$ **CO₂ or dry powder** (NEVER water/foam!).
- **Class D:** combustible metals (Mg, Na) $\\to$ Special dry powder (Class D).

## 2. Worked Examples

### Worked Example 1 — Applying LOTO & Hierarchy of Controls on a Grinding Line
**Problem:** A workshop faces flying steel sparks, $105\\,\\text{dB}$ noise, and entanglement risk on a belt conveyor. Propose **one control at each tier** of the Hierarchy of Controls for the maintenance technician servicing the conveyor drive belt.

**Solution:**
1. **Elimination:** relocate drive motor outside the walkway zone where possible.
2. **Substitution:** replace high-tension chain drive with enclosed quieter V-belt or direct-drive brushless motor.
3. **Engineering:** install **interlocked mesh machine guards** that automatically kill motor power when opened.
4. **Administrative:** mandatory **Lockout/Tagout (LOTO)** — de-energise breaker, attach personal padlock & tag, **verify zero energy** ("try start") before touching belt!
5. **PPE:** steel-toe boots, safety glasses/face shield, snug-fitting clothing (NO loose sleeves or jewellery!), hearing protection.

## 3. Common Mistakes & Exam Traps
1. **Relying on PPE as the *first* safety fix:** PPE protects only when controls above it fail and relies completely on human compliance!
2. **Spraying water on electrical or petrol fires:** Water conducts electricity (electrocution!) and floats petrol (spreads fire!).

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What is a **near-miss** and why should engineers report them?
   - *Solution:* An unplanned event that *could* have caused injury/damage but didn’t; reporting reveals hidden systemic hazards before a fatality occurs (Heinrich’s Triangle).`,
    keyEquations: [
      { label: 'OHS Exposure Limit Ratio', expression: '\\text{Dose} = \\sum_i \\frac{C_i}{\\text{PEL}_i} \\le 1.0' },
    ],
    examTips: [
      'Memorise the exact top-to-bottom order: **Eliminate → Substitute → Engineer → Administer → PPE**!',
    ],
  },

  'get101-t15': {
    estimatedMinutes: 45,
    objectives: [
      'Quantify risk ($R = \\text{Likelihood} \\times \\text{Severity}$) using a $5\\times 5$ **Risk Matrix** and apply **ALARP**.',
      'Execute a structured **FMEA (Failure Modes and Effects Analysis)** computing **RPN = Severity × Occurrence × Detection**.',
      'Distinguish **HAZOP**, **Fault Tree Analysis (FTA)**, and **Event Tree Analysis (ETA)**.',
    ],
    fullNoteMarkdown: `## 1. Risk Assessment & FMEA Framework
- **Basic Risk Score:** $R = P \\times S$ (Likelihood $1–5$ $\\times$ Severity $1–5$).
- **FMEA Risk Priority Number (RPN):**
  $$\\text{RPN} = S \\times O \\times D \\quad (\\text{each } 1\\text{–}10;\\; \\max = 1000)$$
  - **$S$ (Severity):** consequence if failure occurs ($10$ = catastrophic/fatal).
  - **$O$ (Occurrence):** probability/frequency of failure ($10$ = almost certain).
  - **$D$ (Detection):** difficulty of catching it *before* reaching user ($10$ = completely undetectable!).

## 2. Worked Examples

### Worked Example 1 — FMEA Calculation & Mitigation Redesign (Lithium Battery Pack)
**Problem:** Evaluate three failure modes of an e-bike Li-ion pack:
| Failure Mode | $S$ | $O$ | $D$ |
| :--- | :---: | :---: | :---: |
| A: Connector latch loose | $4$ | $5$ | $3$ |
| B: Overcharge thermal runaway | $10$ | $3$ | $6$ |
| C: Casing cosmetic scratch | $2$ | $8$ | $2$ |
Compute RPN, rank priority, propose engineering mitigation for the top failure, and recompute residual RPN!

**Solution:**
- **A:** $4 \\times 5 \\times 3 = \\mathbf{60}$ (Rank 2)
- **B:** $10 \\times 3 \\times 6 = \\mathbf{180}$ (**Rank 1 — CRITICAL!**)
- **C:** $2 \\times 8 \\times 2 = \\mathbf{32}$ (Rank 3)
- **Mitigation for B:** Add redundant **BMS cell-voltage cutoff + PTC thermal fuse + NTC temp sensor**!
  - Occurrence drops $3 \\to 1$; Detection improves (easy electronic alert!) $6 \\to 2$; Severity stays $10$ (intrinsic chemistry).
  - **Residual RPN** $= 10 \\times 1 \\times 2 = \\mathbf{20}$ (**89% risk reduction!**).

## 3. Common Mistakes & Exam Traps
1. **Ignoring Severity when RPN is moderate:** Any mode with **$S = 9 - 10$ (safety/fatal)** requires mandatory mitigation **even if RPN is low**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** In Fault Tree Analysis (FTA), distinguish an **AND gate** from an **OR gate**.
   - *Solution:* **OR gate**: *any one* child fault triggers parent failure ($P \\approx \\sum p_i$). **AND gate**: *ALL* redundant child faults must occur simultaneously ($P = \\prod p_i$ — vastly safer!).`,
    keyEquations: [
      { label: 'Risk Priority Number (FMEA)', expression: '\\text{RPN} = S \\times O \\times D' },
      { label: 'Parallel Redundancy Failure', expression: 'P_{\\text{both fail}} = p_1 \\cdot p_2' },
    ],
    examTips: [
      'Remember **higher Detection score $D$ means *harder* to detect** (worse risk!) — a classic FMEA exam trap!',
    ],
  },

  'get101-t16': {
    estimatedMinutes: 30,
    objectives: [
      'Explain the Washington Accord / COREN **12 Graduate Attributes** (competency framework) linking academic knowledge to lifelong professional practice.',
      'Build a structured **Personal Development Plan (PDP)** using SMART goals.',
    ],
    fullNoteMarkdown: `## 1. The T-Shaped Engineer & Graduate Competency Attributes
Modern employers seek **T-shaped engineers**: deep mastery in one technical discipline (vertical bar) paired with broad fluency in systems thinking, communication, teamwork, business, ethics, and digital tools (horizontal bar).

**Key COREN / Washington Accord Attributes:** (1) Engineering knowledge; (2) Problem analysis; (3) Design/development of solutions; (4) Investigation; (5) Modern tool usage; (6) Engineer & society; (7) Environment & sustainability; (8) Ethics; (9) Individual & teamwork; (10) Communication; (11) Project management & finance; (12) **Lifelong learning**.

## 2. Worked Examples

### Worked Example 1 — Converting a Vague Goal into a SMART Engineering Competency Plan
**Problem:** Transform *"I want to get good at CAD and coding before graduation"* into two **SMART** goals (**S**pecific, **M**easurable, **A**ttainable, **R**elevant, **T**ime-bound).

**Solution:**
1. **CAD:** *"Complete a 20-hour SolidWorks part-and-assembly course, model a 10-part gearbox with proper tolerances/BOM, and pass the **CSWA certification exam** by **end of 200-level Semester 2**."*
2. **Coding:** *"Write and document **3 Python engineering scripts** (beam deflection, thermodynamic cycle, data plotting) in a public **GitHub portfolio** within **12 weeks**."*

## 3. Common Mistakes & Exam Traps
1. **Treating technical GPA alone as sufficient:** Surveys consistently show recruiters reject high-GPA candidates lacking teamwork, problem-framing, and communication skills.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What does the **L** in Bloom's/CPD lifelong learning emphasise?
   - *Solution:* Technologies evolve faster than 5-year curricula, so continuous self-directed upskilling is mandatory throughout a career.`,
    keyEquations: [
      { label: 'Competency Pillars', expression: '\\text{Competence} = \\text{Knowledge} + \\text{Skill} + \\text{Attitude/Ethics}' },
    ],
    examTips: [
      'Always anchor personal development answers to concrete **measurable milestones and deadlines (SMART)**.',
    ],
  },

  'get101-t17': {
    estimatedMinutes: 35,
    objectives: [
      'Categorise core hands-on technical skills required of modern 100-level engineers (workshop practice, metrology, technical drawing, circuit diagnostics, lab instrumentation, technical writing).',
      'Apply proper measurement hygiene (calibration, significant figures, tolerances, troubleshooting).',
    ],
    fullNoteMarkdown: `## 1. Essential Core Technical Skill Domains
- **Metrology & Workshop Practice:** Vernier callipers, micrometer screw gauges, dial indicators, lathe/milling/drilling/welding safety, fitting & tolerances.
- **Technical Drawing & CAD:** 2D orthographic/isometric drawings, GD&T, AutoCAD/SolidWorks/Revit.
- **Lab & Diagnostics:** Multimeters, oscilloscopes, thermocouples, pressure gauges, **root-cause troubleshooting** (divide-and-conquer!).
- **Data Analysis & Technical Writing:** Error bars, regression ($R^2$), clean units, reproducible lab reports.

## 2. Worked Examples

### Worked Example 1 — Systematic Divide-and-Conquer Fault Isolation
**Problem:** A lab DC motor fails to spin when the switch flips ON. Outline a safe **binary-split troubleshooting protocol** in 4 ordered steps.

**Solution:**
1. **Visual & Safety check (de-energised):** check fuse, loose terminals, burnt smell, jammed mechanical shaft (LOTO applied!).
2. **Power supply check:** energise & measure output voltage ($V_{\\text{dc}}$) at supply terminals with a multimeter.
3. **Half-split (midpoint check):** measure voltage directly across **motor input terminals** — if present, fault lies **inside the motor** (brushes/winding continuity); if absent, fault lies **upstream** (switch/relay/cable).
4. **Verify repair:** test resistance/insulation, clear guards, run loaded check, log root cause in maintenance ledger.

## 3. Common Mistakes & Exam Traps
1. **Guess-and-replace ("parts cannon") troubleshooting:** Always **measure systematically** from energy source inward (half-split cuts search time logarithmically: $\\log_2 N$!).

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** In a chain of 16 series blocks, how many midpoint tests isolate a single faulty block?
   - *Solution:* $\\log_2(16) = \\mathbf{4\\text{ tests}}$!`,
    keyEquations: [
      { label: 'Binary Fault Search', expression: 'N_{\\text{tests}} = \\lceil \\log_2 M \\rceil' },
    ],
    examTips: [
      'Always emphasize **safe isolation + measurement hygiene** when asked how to develop technical competence.',
    ],
  },

  'get101-t18': {
    estimatedMinutes: 30,
    objectives: [
      'Apply structured team collaboration (Tuckman’s stages: Forming, Storming, Norming, Performing, Adjourning) and conflict resolution.',
      'Deliver concise technical briefings using the **Pyramid Principle** (conclusion first → supporting evidence → details).',
    ],
    fullNoteMarkdown: `## 1. High-Impact Soft Skills for Engineers
- **Structured Communication:** active listening, written concision, **BLUF (Bottom Line Up Front)** for executives.
- **Tuckman’s Team Stages:** *Forming* (polite) $\\to$ *Storming* (friction/ideas clash) $\\to$ *Norming* (roles & ground rules) $\\to$ *Performing* (high output) $\\to$ *Adjourning* (lessons learned).
- **Negotiation & Emotional Intelligence (EQ):** separate **people from problems**, focus on **objective criteria/data** rather than ego.
- **Time Management:** **Eisenhower Matrix** (Urgent vs. Important) — spend maximum energy in Quadrant II (*Important, Not Urgent*: deep study, design review, maintenance!).

## 2. Worked Examples

### Worked Example 1 — Turning a Hostile Design Review into Data-Driven Alignment
**Problem:** Two teammates clash angrily over aluminium vs. steel for a drone frame during *Storming*. Draft a 3-step professional mediation response.

**Solution:**
1. **Acknowledge shared goal:** *"Both of us want the lightest frame that passes our 3g crash test within ₦80k budget."*
2. **Shift to objective criteria:** Build a quick decision matrix comparing **specific strength ($\\sigma_y/\\rho$)**, stiffness, machinability, lead time, and cost.
3. **Commit & assign owner:** Test both options via quick FEA/spreadsheet tonight; pick the objectively higher-scoring material at tomorrow’s 10-minute stand-up.

## 3. Common Mistakes & Exam Traps
1. **Confusing "being busy" with "being effective":** Constant firefighting (Quadrant I) signals poor Quadrant II planning!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Name all 5 stages of Tuckman’s team model in exact order.
   - *Solution:* **Forming → Storming → Norming → Performing → Adjourning**.`,
    keyEquations: [
      { label: 'Specific Strength Ratio', expression: 'S_{\\text{spec}} = \\frac{\\sigma_y}{\\rho}' },
    ],
    examTips: [
      'Use **data-driven conflict resolution** and **Tuckman’s 5 stages** verbatim on leadership/teamwork questions.',
    ],
  },

  'get101-t19': {
    estimatedMinutes: 35,
    objectives: [
      'Outline core digital skills for modern engineers: scientific computing (Python/MATLAB), CAD/CAE (FEA/CFD), version control (Git), spreadsheets, SQL/data pipelines, and cybersecurity hygiene.',
      'Apply **data literacy** and basic verification against garbage-in/garbage-out simulation errors.',
    ],
    fullNoteMarkdown: `## 1. The Modern Engineering Digital Stack
| Layer | Tools / Standards | Engineering Purpose |
| :--- | :--- | :--- |
| **Spreadsheets & Reporting** | Excel, Google Sheets, LaTeX | Costing, BOM, regression, crisp equations |
| **Programming & Simulation** | Python (NumPy/SciPy), MATLAB, C/C++ | Numerical ODEs, sensor processing, automation |
| **CAD / CAM / CAE** | SolidWorks, AutoCAD, ANSYS, Revit | 3D modelling, stress (FEA), airflow (CFD) |
| **Collaboration & Version Control** | **Git / GitHub**, PLM, Slack/Notion | Traceable revisions, rollback, team review |
| **Cybersecurity & OT Safety** | MFA, backups (**3-2-1 rule**), encryption | Protecting SCADA/industrial plants from ransomware |

## 2. Worked Examples

### Worked Example 1 — Verifying an FEA Simulation ("GIGO" Protection)
**Problem:** A student runs a finite-element stress analysis on a cantilever beam ($F = 1000\\,\\text{N}, L = 1.0\\,\\text{m}, b = 0.05\\,\\text{m}, h = 0.10\\,\\text{m}$), and the software outputs max stress $\\sigma = 1200\\,\\text{MPa}$! Run a 30-second hand calculation to diagnose the simulation error.

**Solution:**
Hand beam theory ($M = FL = 1000\\,\\text{N m}$; $I = bh^3/12 = 4.167\\times 10^{-6}\\,\\text{m}^4$; $y = 0.050\\,\\text{m}$):
$$\\sigma_{\\text{exact}} = \\frac{My}{I} = \\frac{1000(0.050)}{4.167\\times 10^{-6}} = \\mathbf{12.0\\,\\text{MPa}}$$
**Diagnosis:** FEA is off by exactly **$100\\times$** — classic **unit-entry error** (entering force in $\\text{N}$ while model geometry defaulted to $\\text{cm}$ or $\\text{mm}$, or wrong mesh constraint)! *NEVER trust black-box software without a hand check!*

## 3. Common Mistakes & Exam Traps
1. **Emailing \`Final_v2_REALLY_FINAL.docx\`:** Always use **Git** or structured ISO revision tags (\`RevA\`, \`RevB\`).

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** State the **3-2-1 Backup Rule**.
   - *Solution:* **3** copies of data, on **2** different media types, with **1** copy stored **off-site / cloud**.`,
    keyEquations: [
      { label: 'Cantilever Tip Bending Stress', expression: '\\sigma_{\\max} = \\frac{6FL}{bh^2}' },
    ],
    examTips: [
      'Always emphasize **hand-calculation verification** of every CAD/FEA/AI/spreadsheet output — "Garbage In, Garbage Out!"',
    ],
  },

  'get101-t20': {
    estimatedMinutes: 35,
    objectives: [
      'Evaluate major emerging technologies reshaping engineering: **AI/ML, IIoT & Digital Twins, Additive Manufacturing, Clean Hydrogen/Batteries, Robotics/Cobots, Quantum Computing, Smart Grids**.',
      'Assess technical readiness, cyber/ethical risks, and workforce implications critically.',
    ],
    fullNoteMarkdown: `## 1. Frontier Engineering Transformations (Industry 4.0 → 5.0)
| Transformation | Core Capability | Real Industrial Use | Key Risk / Limitation |
| :--- | :--- | :--- | :--- |
| **AI & Predictive Maintenance** | Detect anomalies from vibration/audio | Turbine bearing fault warnings weeks early | Model bias, hallucination, data privacy |
| **Digital Twins** | Live sensor-linked virtual asset model | Stress/thermal tracking of jet engines | Sensor reliability, cybersecurity |
| **Metal Additive Mfg (DMLS)** | Topology-optimised hollow lattices | $30\\%$ lighter rocket injectors | Cost, porosity, slow throughput |
| **Green Hydrogen & Batteries** | Zero-carbon grid/heavy transport storage | Steel reduction, grid peaking | Round-trip efficiency ($\\sim 35\\%$ $\\text{H}_2$ vs $85\\%$ Li-ion!) |
| **Cobots (Collaborative Robots)** | Force-limited safe human–robot teams | Electronics/automotive assembly | Job transition & safety certification |

## 2. Worked Examples

### Worked Example 1 — Battery EV vs. Hydrogen Fuel-Cell Well-to-Wheel Efficiency
**Problem:** Compare **100 kWh** of renewable electricity powering:
- **Path A (Battery EV):** transmission ($95\\%$) $\\times$ charger ($92\\%$) $\\times$ battery ($95\\%$) $\\times$ inverter/motor ($90\\%$).
- **Path B (Hydrogen FCEV):** electrolyser ($70\\%$) $\\times$ compression/liquefaction ($85\\%$) $\\times$ fuel cell ($55\\%$) $\\times$ inverter/motor ($90\\%$).

**Solution:**
- **Path A (BEV):** $100 \\times 0.95 \\times 0.92 \\times 0.95 \\times 0.90 = \\mathbf{74.7\\,\\text{kWh at wheels}}$!
- **Path B (H₂ FCEV):** $100 \\times 0.70 \\times 0.85 \\times 0.55 \\times 0.90 = \\mathbf{29.5\\,\\text{kWh at wheels}}$!
**Engineering conclusion:** Passenger cars strongly favour **BEVs** ($2.5\\times$ more efficient!), whereas **heavy shipping, aviation, and green steel** favour hydrogen/synthetic fuels where battery mass becomes prohibitive.

## 3. Common Mistakes & Exam Traps
1. **Unbridled hype without energy/cost physics:** Always compare **efficiency, energy density, lifecycle cost, and safety**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What distinguishes **Industry 5.0** from Industry 4.0?
   - *Solution:* Industry 5.0 adds **human-centricity, resilience, and environmental sustainability** alongside automation and connectivity.`,
    keyEquations: [
      { label: 'Well-to-Wheel Efficiency', expression: '\\eta_{\\text{WTW}} = \\prod \\eta_{\\text{stage}}' },
    ],
    examTips: [
      'Quantitative comparisons (like $75\\%$ BEV vs. $30\\%$ $\\text{H}_2$ efficiency!) earn top marks on emerging-technology essays.',
    ],
  },

  'get101-t21': {
    estimatedMinutes: 30,
    objectives: [
      'Extract actionable technical, regulatory, and career lessons from industry guest seminars and professional lectures.',
      'Write a structured, reflective **Engineering Seminar Critique Report** linking theory to field reality.',
    ],
    fullNoteMarkdown: `## 1. Purpose of Professional Seminars & Structured Note-Taking
Industry seminars bridge classroom equations and **real-world constraints**: budgets, client delays, regulatory audits, procurement ethics, safety culture, and multidisciplinary teamwork.

### The 5-Part Engineering Seminar Synthesis Template
1. **Metadata & Speaker Credentials** (date, speaker, R.Eng/role, organisation, theme).
2. **Core Technical Problem & Constraints** (specs, budget, regulatory code, site challenges).
3. **Methodology & Engineering Tools Applied** (software, standards, testing, risk mitigation).
4. **Key Insights, Failures & Lessons Learned** (what went wrong and how it was fixed!).
5. **Personal Reflection & Curriculum Link** (how it connects to MTH/PHY/CHM/MEE/GET coursework + action items for SIWES/career).

## 2. Worked Examples

### Worked Example 1 — Converting Raw Seminar Notes into an Executive Summary
**Problem:** Turn three bullet fragments (*"Plant tripped at 2 PM — bearing overheated — vibration log ignored for 3 weeks — cost ₦18M — switched to wireless accelerometers"*) into a crisp 1-paragraph professional engineering brief.

**Solution:**
> *"During the seminar on industrial reliability, the lead plant engineer analysed an unplanned ₦18 million shutdown triggered by catastrophic overheating of a main turbine bearing. Root-cause investigation showed warning vibration trends had been logged manually for three weeks without triggering an escalation rule. Implementing continuous wireless IIoT accelerometer monitoring with automated threshold alarms eliminated blind spots, reducing unplanned downtime by more than 60% and illustrating the direct link between predictive maintenance (MEE 101) and risk management (GET 101)."*

## 3. Common Mistakes & Exam Traps
1. **Summarizing biography instead of technical takeaways:** Focus 80% of your seminar report on **engineering challenges, standards, failures, and actionable lessons**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Draft two intelligent technical questions suitable for a guest seminar Q&A.
   - *Solution:* Focus on *trade-offs*, e.g., *"Which design constraint forced the biggest compromise on your budget?"* or *"How did you validate your model before field commissioning?"*`,
    keyEquations: [
      { label: 'Seminar Synthesis Framework', expression: '\\text{Context} \\to \\text{Constraint} \\to \\text{Method} \\to \\text{Outcome} \\to \\text{Lesson}' },
    ],
    examTips: [
      'Prepare 1–2 thoughtful technical questions during every seminar — networking starts in 100-level!',
    ],
  },
};
