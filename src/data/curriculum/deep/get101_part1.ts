import type { DeepTopicNote } from './mth101_part1';

export const GET101_DEEP_PART1: Record<string, DeepTopicNote> = {
  'get101-t01': {
    estimatedMinutes: 35,
    objectives: [
      'Trace the historical milestones of science, engineering, and technology from Mesopotamia/Egypt/Greece through the Scientific Revolution and African/global indigenous metallurgy.',
      'Explain how empirical craft evolved into theory-guided modern engineering.',
    ],
    fullNoteMarkdown: `## 1. Chronological History of Science, Engineering & Technology
| Period | Major Centres | Signature Engineering & Scientific Milestones |
| :--- | :--- | :--- |
| **Ancient River Valleys** ($3000-500\\,\\text{BCE}$) | Egypt, Mesopotamia, Indus, China | Pyramids, irrigation canals, bronze metallurgy, surveying ropes, sewage drainage |
| **Classical & Hellenistic** ($500\\,\\text{BCE}-400\\,\\text{CE}$) | Greece, Alexandria, Rome | Archimedes (buoyancy/levers), Roman aqueducts & arches, concrete (*pozzolana*), Hero’s aeolipile |
| **African & Asian Metallurgy** | Nok (Nigeria), Benin, Ife, India, China | **Nok iron-smelting furnaces** ($\\sim 500\\,\\text{BCE}$), Ife lost-wax bronze casting, compass, paper, gunpowder |
| **Islamic Golden Age** ($800-1300$) | Baghdad, Cordoba | Algebra (Al-Khwarizmi), optics (Ibn al-Haytham), crankshaft/automata (Al-Jazari) |
| **Scientific Revolution** ($1543-1700$) | Europe | Copernicus, Galileo, **Newton’s Laws & Calculus**, Boyle, Hooke |
| **Industrial & Modern Eras** ($1760-$present) | Global | Steam, electricity, radio, transistors, Internet, AI, spaceflight |

## 2. Worked Examples

### Worked Example 1 — Structural Mechanics Behind Roman Arches vs. Post-and-Lintel
**Problem:** Stone and unreinforced concrete are **strong in compression** ($\\sigma_c \\approx 25\\,\\text{MPa}$) but **very weak in tension** ($\\sigma_t \\approx 1 - 2\\,\\text{MPa}$). Explain why Roman aqueducts spanned huge valleys using **semicircular arches** whereas flat stone beams cracked across wide spans.

**Solution:**
- A **flat beam (lintel)** bends downward under self-weight: top fibres experience compression while **bottom fibres experience high tension**, causing brittle vertical cracks across long spans.
- A **semicircular arch** redirects vertical gravity loads tangentially along its voussoir stones **purely into axial compression**, pressing adjacent stones tightly together and pushing outward thrust into massive abutments — enabling aqueducts like Pont du Gard to stand for **2,000 years** without steel rebar!

## 3. Common Mistakes & Exam Traps
1. **Ignoring pre-colonial African engineering heritage:** Always mention **Nok iron smelting**, **Benin City earthworks**, **Ife lost-wax casting**, and **Great Zimbabwe dry-stone masonry**.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Which ancient engineer coined the principle of buoyancy and the lever?
   - *Solution:* **Archimedes of Syracuse** ($287 - 212\\,\\text{BCE}$).`,
    keyEquations: [
      { label: 'Archimedes Lever Balance', expression: 'F_1 d_1 = F_2 d_2' },
    ],
    examTips: [
      'Highlight the shift from **trial-and-error craft** (ancient/medieval) to **math-predicted engineering** after Newton (1687).',
    ],
  },

  'get101-t02': {
    estimatedMinutes: 35,
    objectives: [
      'Distinguish **evolution** (incremental optimisation) from **revolution** (paradigm-shifting breakthroughs) across computing, energy, transport, and communications.',
      'Analyse Moore’s Law, S-curve technology adoption, and technology convergence.',
    ],
    fullNoteMarkdown: `## 1. The Technology S-Curve & Waves of Evolution
Technologies evolve through four S-curve phases: **Emergence** (slow, costly) $\\to$ **Rapid Growth** (investment & scale) $\\to$ **Maturity** (diminishing returns) $\\to$ **Obsolescence / Disruption** (replaced by a new S-curve, e.g., vacuum tubes $\\to$ transistors $\\to$ integrated circuits).

- **Computing Evolution:** Abacus $\\to$ Babbage mechanical engine $\\to$ Vacuum tubes (ENIAC) $\\to$ Transistors (1947) $\\to$ Microprocessors (1971) $\\to$ Cloud / AI / Quantum.
- **Communications:** Smoke/talking drums $\\to$ Telegraph $\\to$ Telephone $\\to$ Radio/TV $\\to$ Fibre optics & 5G/Satellite Internet.
- **Materials:** Stone $\\to$ Bronze $\\to$ Iron $\\to$ Steel $\\to$ Aluminium/Polymers $\\to$ Silicon/Carbon-fibre/Nanomaterials.

## 2. Worked Examples

### Worked Example 1 — Moore’s Law Doubling Calculation
**Problem:** Moore’s Law observed transistor count on an IC doubles roughly every $2\\,\\text{years}$. If a 1971 CPU (Intel 4004) contained $2{,}300$ transistors, estimate the predicted count in 2011 ($40\\,\\text{years}$ later) and compare with real 2011 CPUs ($\\sim 2.6\\,\\text{billion}$).

**Solution:**
Number of doublings: $n = 40 / 2 = 20$.
$$N = 2{,}300 \\times 2^{20} = 2{,}300 \\times 1{,}048{,}576 = \\mathbf{2.41 \\times 10^9\\text{ transistors}}$$
Predicted **$2.41\\,\\text{billion}$** matches actual **$2.6\\,\\text{billion}$** remarkably closely!

## 3. Common Mistakes & Exam Traps
1. **Assuming exponential trends run forever:** Quantum tunnelling at sub-2 nm gates slows classic Moore scaling, driving parallel multicore/GPU/chiplet innovation instead.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Name two converging technologies creating modern smartphones.
   - *Solution:* Miniaturised CMOS processors, Li-ion batteries, capacitive touchscreens, MEMS sensors, and wireless RF packets.`,
    keyEquations: [
      { label: 'Exponential Doubling', expression: 'N(t) = N_0 \\cdot 2^{t/T_d}' },
    ],
    examTips: [
      'Always illustrate the **S-curve** showing when an incumbent matures and a disruptive technology jumps onto a higher curve.',
    ],
  },

  'get101-t03': {
    estimatedMinutes: 35,
    objectives: [
      'Explain epistemological foundations of science (empiricism, falsifiability — Karl Popper, paradigm shifts — Thomas Kuhn).',
      'Apply technological ethics and engineering philosophy (instrumental vs. value-laden technology).',
    ],
    fullNoteMarkdown: `## 1. Epistemology of Science, Engineering & Technology
- **Karl Popper (Falsifiability):** A claim is scientific only if there is a conceivable experimental observation that could **prove it false**.
- **Thomas Kuhn (Paradigm Shifts):** Science progresses via periods of *normal science* interrupted by anomalies triggering *scientific revolutions* (e.g., Newtonian $\\to$ Einsteinian relativity).
- **Engineering Philosophy:** Unlike pure truth-seeking, engineering embraces **bounded rationality, satisficing, optimisation under constraints**, and **value-laden design** (every product embeds safety, privacy, and sustainability choices!).

## 2. Worked Examples

### Worked Example 1 — Applying Popper’s Falsifiability Criterion
**Problem:** Classify each statement as *falsifiable/scientific* or *non-falsifiable*, and justify: (a) "Water boils at $100\\,^\\circ\\text{C}$ at sea level"; (b) "Invisible undetectable gremlins cause machine vibration"; (c) "Increasing carbon content from $0.1\\%$ to $0.8\\%$ increases steel tensile yield strength."

**Solution:**
- **(a) Falsifiable:** test with calibrated thermometer at $1\\,\\text{atm}$ — one reproducible counter-example refutes it.
- **(b) Non-falsifiable:** "undetectable" shields the claim from any possible disproof — **unscientific**!
- **(c) Falsifiable:** universal tensile test machine measures $\\sigma_y$ directly across alloy samples.

## 3. Common Mistakes & Exam Traps
1. **Thinking "value-neutral technology" exists:** A bridge design that omits pedestrian walkways makes an implicit social value choice prioritising cars over walkers.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What is **satisficing** in engineering design?
   - *Solution:* Selecting a solution that meets all constraints and is "good enough" within time/cost budgets rather than searching endlessly for a theoretical global optimum.`,
    keyEquations: [
      { label: 'Scientific Epistemology', expression: '\\text{Hypothesis} \\xrightarrow{\\text{Experiment}} \\text{Corroborated or Falsified}' },
    ],
    examTips: [
      'Cite **Popper (falsifiability)** and **Kuhn (paradigm shifts)** accurately — both are classic GET 101 essay questions.',
    ],
  },

  'get101-t04': {
    estimatedMinutes: 30,
    objectives: [
      'Compare Science, Engineering, and Technology systematically across goal, method, output, evaluation metric, and historical interdependence.',
    ],
    fullNoteMarkdown: `## 1. Science vs. Engineering vs. Technology Matrix
| Dimension | **Science** | **Engineering** | **Technology** |
| :--- | :--- | :--- | :--- |
| **Primary Goal** | **Understand & explain** nature | **Design & build** practical solutions | **Tools, artifacts & systems** applied in society |
| **Core Question** | *Why?* / *How does it work?* | *How can we make it safely & cheaply?* | *What can humans do with it?* |
| **Primary Method** | Scientific method (hypothesis/test) | Engineering design process (constraints/trade-offs) | Production, deployment, adoption |
| **Typical Output** | Laws, theories, papers | Blueprints, specs, prototypes, plants | Smartphones, solar panels, MRI scanners |
| **Evaluation Metric** | Truth / predictive accuracy | Efficiency, safety, cost, reliability | Utility, market adoption, impact |

## 2. Worked Examples

### Worked Example 1 — Tracing One Breakthrough Across All Three Domains (Solar PV)
**Problem:** Distinguish the **science**, **engineering**, and **technology** roles in solar photovoltaic electricity.

**Solution:**
- **Science:** Albert Einstein explained the **photoelectric effect** (1905); solid-state physicists characterised silicon bandgaps ($E_g = 1.1\\,\\text{eV}$).
- **Engineering:** Electrical, chemical, and mechanical engineers doped $p$–$n$ junctions, designed anti-reflective glass encapsulation, MPPT inverter algorithms, and wind-rated mounting frames.
- **Technology:** Commercial rooftop solar panels, solar lanterns, and utility-scale solar farms generating clean power worldwide.

## 3. Common Mistakes & Exam Traps
1. **Claiming technology always follows science:** Historically, **steam engines existed before thermodynamics** — engineering sometimes *drives* new science!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Give one example where technology preceded the scientific theory explaining it.
   - *Solution:* **Steam engines** (Newcomen 1712 / Watt 1769) preceded Carnot’s thermodynamics (1824); the **magnetic compass** preceded Maxwell’s electromagnetism.`,
    keyEquations: [
      { label: 'Silicon Bandgap Photon', expression: 'E = \\frac{hc}{\\lambda} \\ge 1.1\\,\\text{eV} \\implies \\lambda \\le 1127\\,\\text{nm}' },
    ],
    examTips: [
      'Always clarify that **Science, Engineering, and Technology form a bidirectional cycle**, not a strictly one-way pipeline.',
    ],
  },

  'get101-t05': {
    estimatedMinutes: 35,
    objectives: [
      'Explain the hallmarks of a true profession (systematic knowledge, statutory regulation, code of ethics, public trust, CPD).',
      'Trace the licensure pathway to becoming a **COREN-Registered Engineer (R.Eng)** in Nigeria.',
    ],
    fullNoteMarkdown: `## 1. Hallmarks & Licensure Pathway (Nigeria Context)
A profession differs from a trade/occupation by: (1) specialised university-level body of knowledge; (2) statutory licensing board; (3) enforceable Code of Ethics; (4) fiduciary duty to public safety; (5) **Continuing Professional Development (CPD)**.

### Pathway to COREN Registration (R.Eng)
1. **Accredited Engineering Degree** (B.Eng / B.Sc Eng, 5 years, NUC/COREN accredited — e.g., OAU).
2. **SIWES Industrial Training** (6 months hands-on industry attachment) + **NYSC**.
3. **Structured Graduate Pupilage** (**minimum 4 years** supervised engineering experience across design, site, and management).
4. **NSE Corporate Membership Exam (MNSE)** & **COREN Registration Interview / Technical Report** $\\to$ **R.Eng** stamp and seal!

## 2. Worked Examples

### Worked Example 1 — Scope of the Engineer’s Seal & Liability
**Problem:** A client asks an unregistered fresh B.Sc. graduate to sign and stamp structural drawings for a 4-storey hostel, saying *"I’ll pay double."* Evaluate legality and career consequence.

**Solution:**
- Under the **COREN Act (as amended 2018)**, practising independently or signing/stamping regulated engineering designs without **active COREN registration** is a **criminal offence** carrying fines/imprisonment and permanent blacklisting from future licensure!
- **Correct action:** Decline to stamp; route drawings for formal checking, redesign, and sealing by a **COREN-registered engineer (R.Eng)**.

## 3. Common Mistakes & Exam Traps
1. **Thinking graduation automatically makes you a "Registered Engineer":** B.Eng/B.Sc qualifies you as a **graduate engineer** — legal title **Engr.** requires **COREN registration**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What is the difference between **NSE** and **COREN**?
   - *Solution:* **NSE** is a *voluntary professional association* (advocacy, exams, welfare); **COREN** is the *statutory federal regulatory body* empowered by law to license and discipline engineers.`,
    keyEquations: [
      { label: 'Licensure Timeline', expression: '\\text{B.Eng (5 yr)} + \\text{Experience (4 yr)} + \\text{Exams} \\to \\text{R.Eng}' },
    ],
    examTips: [
      'Always distinguish **regulatory bodies (COREN)** from **professional societies (NSE)** — guaranteed exam question!',
    ],
  },

  'get101-t06': {
    estimatedMinutes: 35,
    objectives: [
      'Contrast all four cadres of the **Engineering Family**: Engineers, Engineering Technologists, Engineering Technicians, and Craftsmen/Artisans.',
      'Explain team ratio guidelines and complementary workflow on real construction/manufacturing sites.',
    ],
    fullNoteMarkdown: `## 1. The Four Cadres of the Engineering Family (COREN)
| Cadre | Qualification | Typical Role & Focus | Recommended Ratio |
| :--- | :--- | :--- | :---: |
| **Engineer** | B.Eng / B.Sc Eng (5 yrs) + 4 yrs | Conceptualisation, **design, analysis, R&D, management**, sealing drawings | **1** |
| **Engineering Technologist** | HND / B.Tech (4–5 yrs) | Applied design, **supervision, operation, testing, troubleshooting** | **2** |
| **Engineering Technician** | OND / ND (2 yrs) | Instrumentation, **CAD drafting, field measurements, maintenance logs** | **4** |
| **Craftsman / Artisan** | Trade Test / NABTEB / Guild | **Hands-on fabrication**: welding, machining, plumbing, wiring, bricklaying | **8–16** |

## 2. Worked Examples

### Worked Example 1 — Site Staffing Ratio for a Power Substation Project
**Problem:** A utility substation employs **3 Registered Engineers**. Using the standard **1 : 2 : 4 : 10** engineering family ratio, estimate the ideal team size across all cadres and assign one task per cadre for installing a $15\\,\\text{MVA}$ transformer.

**Solution:**
- **3 Engineers:** specify fault ratings, protection relays, foundation structural design, sign commissioning certificate.
- **6 Technologists:** supervise rigging, oil filtration/dielectric breakdown tests, relay calibration.
- **12 Technicians:** log insulation-resistance (Megger) readings, terminate control wiring diagrams, operate survey levels.
- **30 Craftsmen:** cast reinforced plinth, weld busbar frames, bolt switchgear cabinets, pull armoured cables.
- **Total team:** **$51$ personnel** (balanced execution avoids both ivory-tower paralysis and unguided site errors!).

## 3. Common Mistakes & Exam Traps
1. **Viewing the hierarchy as superiority rather than complementary:** An engineer who designs a bracket without consulting the machinist/welder risks unbuildable tolerances!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Which cadre converts the engineer’s design intent into routine workshop welding and pipe-fitting?
   - *Solution:* **Craftsmen / Artisans**.`,
    keyEquations: [
      { label: 'Ideal Engineering Family Ratio', expression: '1 : 2 : 4 : 8\\text{–}16 \\; (\\text{Eng : Tech : Tn : Craft})' },
    ],
    examTips: [
      'Memorise the exact **qualification ladder** (B.Eng / HND / OND / Trade Test) and COREN registration titles for each cadre.',
    ],
  },

  'get101-t07': {
    estimatedMinutes: 35,
    objectives: [
      'Identify key Nigerian and international engineering bodies (COREN, NSE, NIMECHE, NICE, NIEEE, NSChE, APWEN, ASME, IEEE, ASCE, IMechE).',
      'Distinguish **statutory regulators** from **learned societies** and **standards bodies** (SON, ISO, ASTM, IEC).',
    ],
    fullNoteMarkdown: `## 1. Key Engineering Bodies & Standards Organisations
| Acronym | Full Name | Type | Core Mandate |
| :--- | :--- | :--- | :--- |
| **COREN** | Council for the Regulation of Engineering in Nigeria | **Statutory Regulator** | Accredits programs, registers R.Eng, enforces law |
| **NSE** | Nigerian Society of Engineers | Professional Society | Advocacy, MNSE exams, CPD, welfare |
| **NIMECHE / NICE / NIEEE / NSChE** | Mechanical / Civil / Electrical / Chemical divisions of NSE | Discipline Societies | Technical journals, divisional conferences |
| **APWEN** | Assoc. of Professional Women Engineers of Nigeria | Affinity Division | STEM mentorship, gender equity |
| **SON / ISO / ASTM / IEC** | Standards Org. of Nigeria / International Standards | **Standards Bodies** | Product specs, testing codes, safety standards |
| **ASME / IEEE / ASCE / IMechE** | Global Mechanical / Electrical / Civil societies | International Bodies | Boiler codes (ASME), IEEE 802.11 Wi-Fi, CPD |

## 2. Worked Examples

### Worked Example 1 — Choosing the Right Body & Code for a Pressure-Vessel Plant
**Problem:** A Nigerian company intends to manufacture LPG cooking-gas cylinders locally. Identify which **3 organisations/codes** must be involved and what each enforces.

**Solution:**
1. **ASME Boiler & Pressure Vessel Code (Section VIII):** design equations, wall thickness, weld radiography, hydro-test pressure.
2. **Standards Organisation of Nigeria (SON — NIS):** mandatory product quality certification (MANCAP) and retail cylinder safety testing.
3. **COREN (via R.Eng fabrication supervisor):** ensures only competent registered engineers certify design calculations and weld inspection.

## 3. Common Mistakes & Exam Traps
1. **Confusing ASME/IEEE with Nigerian statutory law:** International codes are **technical benchmarks** adopted into law when referenced by SON/COREN/DPR.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What is the IEEE standard governing Wi-Fi wireless LAN?
   - *Solution:* **IEEE 802.11**.`,
    keyEquations: [
      { label: 'Thin-Wall Cylinder Hoop Stress', expression: '\\sigma_h = \\frac{Pr}{t} \\le \\sigma_{\\text{allow}}' },
    ],
    examTips: [
      'Group bodies cleanly into three buckets: **Regulators (COREN)**, **Societies (NSE/ASME/IEEE)**, and **Standards (SON/ISO/ASTM)**.',
    ],
  },

  'get101-t08': {
    estimatedMinutes: 35,
    objectives: [
      'Apply ethical frameworks (utilitarianism, deontology/duty, virtue ethics, rights ethics) to complex engineering dilemmas.',
      'Analyse landmark historical engineering disasters (Challenger, Bhopal, collapsed buildings) for ethical root causes.',
    ],
    fullNoteMarkdown: `## 1. Ethical Frameworks for Engineering Decisions
| Framework | Core Principle | Engineering Test |
| :--- | :--- | :--- |
| **Utilitarianism** | Greatest net good for the greatest number | Cost–benefit + public harm analysis |
| **Duty Ethics (Deontology)** | Some duties are inviolable regardless of cost | Never falsify test data or bribe |
| **Rights Ethics** | Respect fundamental human rights (life, privacy, consent) | Informed consent before high-risk trials |
| **Virtue Ethics** | Act with integrity, honesty, courage, fairness | "Would a model engineer do this publicly?" |

## 2. Worked Examples

### Worked Example 1 — Root-Cause Ethics Analysis: *Space Shuttle Challenger* (1986)
**Problem:** Engineers warned that O-ring rubber seals lost elasticity below $11\\,^\\circ\\text{C}$ (launch morning was $2\\,^\\circ\\text{C}$), yet managers overturned the recommendation to avoid launch delays (*"Take off your engineering hat and put on your management hat"*). Identify 3 ethical failures and design 2 governance safeguards.

**Solution:**
- **Failures:** (1) Subordinating **public/crew safety** to schedule/political pressure; (2) Shifting **burden of proof** ("prove it's unsafe" instead of "prove it's safe"); (3) **Normalisation of deviance** (previous partial O-ring erosion treated as acceptable!).
- **Safeguards:** (1) **Stop-work authority** for safety engineers; (2) **Independent safety review board** reporting outside schedule management.

## 3. Common Mistakes & Exam Traps
1. **Blaming "human error" solely on one junior engineer:** Disasters almost always combine **technical limits + organisational silence/incentive failures**.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What is *normalisation of deviance*?
   - *Solution:* Repeatedly tolerating small rule/safety deviations because no disaster occurred yet, until a catastrophe happens.`,
    keyEquations: [
      { label: 'Acceptable Risk Check', expression: '\\text{ALARP: As Low As Reasonably Practicable}' },
    ],
    examTips: [
      'Use the *Challenger* O-ring lesson ("prove it IS safe, never assume it won’t fail") in every safety-ethics essay!',
    ],
  },

  'get101-t09': {
    estimatedMinutes: 40,
    objectives: [
      'Interpret orthographic projections (1st vs. 3rd angle), isometric views, section views, GD&T tolerances, and engineering units/bill of materials (BOM).',
      'Read and author clear technical reports, executive summaries, memos, and safety manuals.',
    ],
    fullNoteMarkdown: `## 1. Pillars of Engineering Literacy
Engineering literacy spans **four core languages**:
1. **Visual / Graphical:** Orthographic projections (ISO 1st-angle vs. ASME 3rd-angle), isometric sketches, P&ID flowcharts, electrical schematics.
2. **Mathematical / Quantitative:** Dimensional checks, orders of magnitude, statistics, plots with labelled axes & error bars.
3. **Verbal / Written:** Structured technical reports (Title $\\to$ Abstract $\\to$ Intro $\\to$ Methodology $\\to$ Results $\\to$ Discussion $\\to$ Conclusion $\\to$ References).
4. **Digital / Code:** CAD models, spreadsheets, scripts, Git version control.

### Shaft–Hole Fit Classification
- **Clearance fit:** hole min $>$ shaft max (always slides/rotates freely, e.g., door hinge).
- **Interference fit:** shaft min $>$ hole max (press-fit permanent lock, e.g., bearing race).
- **Transition fit:** tolerance zones overlap (locating pins).

## 2. Worked Examples

### Worked Example 1 — Tolerance Stack & Fit Determination
**Problem:** A shaft is specified as $\\varnothing 25.00^{+0.02}_{-0.01}\\,\\text{mm}$ and its mating bore as $\\varnothing 25.05^{+0.03}_{-0.01}\\,\\text{mm}$. Determine (a) min/max shaft and hole limits, (b) minimum and maximum clearance, and (c) classify the fit.

**Solution:**
- **Shaft:** min $= 24.99\\,\\text{mm}$, max $= 25.02\\,\\text{mm}$ (tolerance $= 0.03\\,\\text{mm}$).
- **Hole:** min $= 25.04\\,\\text{mm}$, max $= 25.08\\,\\text{mm}$ (tolerance $= 0.04\\,\\text{mm}$).
- **Min clearance** (tightest pair): $H_{\\min} - S_{\\max} = 25.04 - 25.02 = \\mathbf{+0.02\\,\\text{mm}}$.
- **Max clearance** (loosest pair): $H_{\\max} - S_{\\min} = 25.08 - 24.99 = \\mathbf{+0.09\\,\\text{mm}}$.
- **Fit type:** Since both clearances are strictly positive, it is a **CLEARANCE FIT**!

## 3. Common Mistakes & Exam Traps
1. **Confusing 1st-angle (Europe/Nigeria BS) vs. 3rd-angle (USA) projection:** In 1st-angle, the **top view sits BELOW** the front view; in 3rd-angle, the **top view sits ABOVE**.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What is the purpose of a **Bill of Materials (BOM)**?
   - *Solution:* Complete structured parts list (part ID, description, material, quantity, standard size, supplier) required to manufacture/assemble a product.`,
    keyEquations: [
      { label: 'Clearance Fit Check', expression: 'C_{\\min} = H_{\\min} - S_{\\max} > 0' },
    ],
    examTips: [
      'Every technical graph MUST have axis titles, SI units, legend, caption, and proper significant figures!',
    ],
  },

  'get101-t10': {
    estimatedMinutes: 35,
    objectives: [
      'Connect the **17 UN Sustainable Development Goals (SDGs)** directly to core engineering interventions.',
      'Resolve engineering trade-offs across **Economic, Social, and Environmental** pillars quantitatively.',
    ],
    fullNoteMarkdown: `## 1. Key Engineering-Driven UN SDGs (2030 Agenda)
| SDG # | Goal Title | Primary Engineering Interventions |
| :---: | :--- | :--- |
| **SDG 6** | Clean Water & Sanitation | Boreholes, RO desalination, wastewater treatment, solar pumping |
| **SDG 7** | Affordable & Clean Energy | Solar PV microgrids, wind, mini-hydro, battery storage |
| **SDG 9** | Industry, Innovation & Infrastructure | Resilient roads, rail, broadband, local manufacturing |
| **SDG 11** | Sustainable Cities & Communities | Green HVAC buildings, BRT transit, flood drainage, waste-to-energy |
| **SDG 12** | Responsible Consumption & Production | Circular design, recycling, lean scrap reduction |
| **SDG 13** | Climate Action | Decarbonisation, EVs, carbon capture, climate-resilient design |

## 2. Worked Examples

### Worked Example 1 — Evaluating SDG Synergies & Trade-Offs (Mini-Grid vs. Diesel)
**Problem:** Design a 500-household rural mini-grid weighing SDG 7 (affordable energy), SDG 13 (climate), SDG 6 (clean water pumping), and SDG 8 (local jobs). Show 2 synergies and 1 potential trade-off needing mitigation.

**Solution:**
- **Synergy 1 (SDG 7 + SDG 6):** Solar daytime surplus powers borehole pumps filling elevated storage tanks — clean water with zero fuel cost!
- **Synergy 2 (SDG 7 + SDG 8):** Cold-room agro-processing extends crop shelf-life by $4\\times$, lifting farmer incomes.
- **Trade-off (SDG 12 + SDG 7):** Spent lead-acid / Li-ion batteries pose **toxic heavy-metal hazards** if dumped! *Mitigation:* mandate closed-loop manufacturer take-back and certified recycling contracts from Day 1.

## 3. Common Mistakes & Exam Traps
1. **Treating sustainability as "only environmental":** True sustainability balances **ALL THREE pillars** — Environmental, Economic viability, and Social equity!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Name the three SDGs most directly tied to mechanical engineering power & manufacturing systems.
   - *Solution:* **SDG 7** (Clean Energy), **SDG 9** (Industry & Infrastructure), **SDG 12** (Responsible Production) — plus **SDG 13** (Climate Action).`,
    keyEquations: [
      { label: 'Levelised Cost of Energy', expression: '\\text{LCOE} = \\frac{\\sum \\text{Lifecycle Costs}}{\\sum \\text{kWh Generated}}' },
    ],
    examTips: [
      'Always cite specific **SDG numbers and exact titles** (e.g., SDG 6 Clean Water & Sanitation, SDG 7 Affordable & Clean Energy) rather than vague phrases.',
    ],
  },
};
