import type { CourseCurriculum } from './types';

export const GET101_CURRICULUM: CourseCurriculum = {
  courseId: 'get-101',
  courseCode: 'GET 101',
  title: 'Engineer in Society',
  provisionalNote: 'Provisional OAU 100-level outline (21 topics). No lecture slides uploaded yet — full textbook-depth study notes provided for every topic.',
  topics: [
    {
      id: 'get101-t01',
      courseId: 'get-101',
      courseCode: 'GET 101',
      orderIndex: 1,
      title: 'History of Science, Engineering and Technology',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 25,
      slideRefs: [],
      objectives: [
        'Trace major historical eras of science, engineering, and technology globally and in Africa.',
        'Link landmark inventions to their societal transformations.',
      ],
      fullNoteMarkdown: `## 1. Historical Eras
| Period | Major Milestones | Societal Impact |
| :--- | :--- | :--- |
| **Prehistoric (~2.5M–3500 BCE)** | Stone tools, fire, agriculture, pottery, wheel | Settlement, food surplus, permanent villages |
| **Ancient Empires (~3500 BCE–500 CE)** | Pyramids, irrigation, bronze/iron smelting, Roman roads & aqueducts | Cities, trade networks, water sanitation |
| **Islamic Golden Age & Medieval (500–1500)** | Algebra, optics, windmills, crankshafts, printing press | Mathematical science & mechanical automation |
| **Scientific & Industrial Rev. (1600–1850)** | Newtonian physics, steam engine, textile looms, railways | Shift from agrarian to industrial factory economies |
| **2nd Industrial Rev. (1870–1940)** | Electricity, internal combustion, steel, radio, flight | Mass production, global telecommunications |
| **Information & AI Era (1950–Present)** | Transistors, internet, spaceflight, renewables, AI | Knowledge economy & cyber-physical systems |

## 2. Indigenous African & Nigerian Heritage
Africa pioneered early engineering achievements including **Nok iron smelting (Nigeria)**, **Benin bronze lost-wax casting**, **Great Zimbabwe dry-stone masonry**, **Timbuktu architecture**, and traditional dye, textile, and irrigation systems.`,
      keyEquations: [],
      examTips: ['Always highlight indigenous African/Nigerian metallurgical & civil achievements alongside global milestones.'],
    },
    {
      id: 'get101-t02',
      courseId: 'get-101',
      courseCode: 'GET 101',
      orderIndex: 2,
      title: 'Evolution of Science, Engineering and Technology',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: ['Explain the cyclical feedback loop connecting science, engineering, and technology over time.'],
      fullNoteMarkdown: `## 1. From Craft Trial-and-Error to Science-Based Engineering
Early engineering preceded formal science — Roman arches and medieval cathedrals were built using **empirical rules of thumb**. Starting in the 17th–19th centuries, quantitative science (calculus, thermodynamics, electromagnetism) enabled **predictive engineering design** before construction.

## 2. The Modern Feedback Loop
$$\\text{Science (Discovery)} \\longleftrightarrow \\text{Engineering (Design)} \\longleftrightarrow \\text{Technology (Tools/Products)}$$
- Science discovers **electromagnetic induction** → Engineering designs **generators & grids** → Technology delivers **smartphones & CT scanners** → Better instruments enable **new scientific discoveries** (e.g., James Webb Space Telescope, particle accelerators).`,
      keyEquations: [],
      examTips: ['Emphasize that science and technology reinforce each other bidirectionally — it is NOT a one-way street.'],
    },
    {
      id: 'get101-t03',
      courseId: 'get-101',
      courseCode: 'GET 101',
      orderIndex: 3,
      title: 'Philosophy of Science, Engineering and Technology',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: ['Summarize key philosophical questions around scientific method, design epistemology, and technological determinism.'],
      fullNoteMarkdown: `## 1. Philosophy of Science
Examines **how we know nature**: observation → hypothesis → controlled experiment → **falsifiability** (Karl Popper) → theory refinement and paradigm shifts (Thomas Kuhn).

## 2. Philosophy of Engineering
Unlike pure science seeking *universal truth*, engineering epistemology focuses on **satisficing** (good-enough optimal design under uncertainty), **heuristics**, **failure analysis**, and **ethical responsibility** for artifacts that directly reshape society.

## 3. Philosophy of Technology
- **Technological Determinism:** claims technology drives social change independently.
- **Social Construction of Technology (SCOT):** argues society’s values, laws, and markets shape which technologies succeed and how they are used.`,
      keyEquations: [],
      examTips: ['Contrast Karl Popper’s falsifiability in science with "optimal design under constraints" in engineering.'],
    },
    {
      id: 'get101-t04',
      courseId: 'get-101',
      courseCode: 'GET 101',
      orderIndex: 4,
      title: 'Differences Between Science, Engineering and Technology',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 15,
      slideRefs: [],
      objectives: ['Contrast science, engineering, and technology accurately across goal, method, output, and examples.'],
      fullNoteMarkdown: `## 1. Comprehensive Comparison Table
| Criterion | Science | Engineering | Technology |
| :--- | :--- | :--- | :--- |
| **Core Purpose** | Understand natural phenomena | Design solutions to human problems | Apply tools/processes practically |
| **Driving Question** | *Why?* / *How does it work?* | *How do we build it safely & economically?* | *How do we use it to get work done?* |
| **Primary Process** | Scientific method (hypothesis & test) | Engineering design process (iterate & optimize) | Deployment, operation & improvement |
| **Output** | Laws, theories, discoveries | Blueprints, prototypes, systems | Products, apps, machines, infrastructure |
| **Example (Solar)** | Photovoltaic effect physics | Sizing inverter, cooling & tilt mounts | Rooftop solar mini-grid powering a clinic |`,
      keyEquations: [],
      examTips: ['A crisp 3-column table with one concrete example (e.g., solar or bridges) earns full marks every time.'],
    },
    {
      id: 'get101-t05',
      courseId: 'get-101',
      courseCode: 'GET 101',
      orderIndex: 5,
      title: 'The Engineering Profession',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: ['Explain the defining attributes of a true profession and the pathway to becoming a Registered Engineer in Nigeria.'],
      fullNoteMarkdown: `## 1. Characteristics of a True Profession
A profession is distinguished from an ordinary occupation by:
1. Systematic specialized **body of knowledge** (degree-level education).
2. Formal **regulatory licensing** and entry standards.
3. Binding **code of ethics** placing public interest first.
4. **Autonomy & accountability** for stamped decisions.
5. **Lifelong learning** (CPD) and service to society.

## 2. Pathway to Registered Engineer in Nigeria (` + '`Engr.`' + `)
1. Accredited **B.Eng / B.Sc (Eng)** degree (5 years in Nigerian universities).
2. Minimum **4 years supervised post-graduation engineering experience** (including logbook/technical reports).
3. Passing **NSE / COREN professional interview & exams**.
4. Registration with **COREN** — legally authorizing the prefix **\`Engr.\`** and official design stamping.`,
      keyEquations: [],
      examTips: ['Only COREN-registered engineers may legally use the title **Engr.** in Nigeria!'],
    },
    {
      id: 'get101-t06',
      courseId: 'get-101',
      courseCode: 'GET 101',
      orderIndex: 6,
      title: 'The Engineering Family: Engineers, Engineering Technologists, Engineering Technicians and Craftsmen',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: ['Differentiate the four cadres of the engineering family by education, typical role, and Nigerian registration.'],
      fullNoteMarkdown: `## 1. The Four Cadres of the Engineering Family
| Cadre | Typical Qualification | Primary Focus | Work Ratio (Theory : Practice) |
| :--- | :--- | :--- | :--- |
| **Engineer** | B.Eng / B.Sc (Eng) / M.Eng | Conceptual design, complex analysis, innovation, management | High theory + design leadership |
| **Engineering Technologist** | HND / B.Tech | Applied design, commissioning, plant operations, supervision | Balanced theory & hands-on |
| **Engineering Technician** | ND / Technical Diploma | Testing, calibration, troubleshooting, drawings, maintenance | Hands-on technical execution |
| **Craftsman / Artisan** | Trade Test / NABTEB / Apprenticeship | Skilled fabrication, welding, wiring, machining, plumbing | Deep practical craft mastery |

## 2. Teamwork Synergy
No engineering project succeeds with engineers alone — all four cadres depend on each other like a surgical team. COREN maintains separate registers for **Engineers, Technologists, Technicians, and Craftsmen**.`,
      keyEquations: [],
      examTips: ['List all four cadres in exact hierarchy and show how they complement each other on a real project site.'],
    },
    {
      id: 'get101-t07',
      courseId: 'get-101',
      courseCode: 'GET 101',
      orderIndex: 7,
      title: 'Engineering Professional Bodies and Societies',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: ['Distinguish statutory regulators from voluntary technical societies in Nigeria and globally.'],
      fullNoteMarkdown: `## 1. Nigerian Statutory & Professional Bodies
| Body | Full Name | Core Mandate |
| :--- | :--- | :--- |
| **COREN** | Council for the Regulation of Engineering in Nigeria | **Statutory regulator**: licensing, university accreditation, discipline |
| **NSE** | Nigerian Society of Engineers | Umbrella voluntary professional society for all disciplines |
| **NIMechE / NICE / NIEEE / NSChE** | Mechanical / Civil / Electrical / Chemical divisions of NSE | Specialized technical conferences, journals & CPD |
| **NATE / NASE / NISET** | Associations for Technologists & Technicians | Career growth & advocacy for respective cadres |

## 2. Major International Bodies
- **ASME / IMechE** (Mechanical), **IEEE / IET** (Electrical & Computing), **ASCE / ICE** (Civil), **AIChE / IChemE** (Chemical).
- International education accords: **Washington Accord** (Engineers), **Sydney Accord** (Technologists), **Dublin Accord** (Technicians).`,
      keyEquations: [],
      examTips: ['Remember: **COREN = law/regulator**; **NSE = professional association** (you register with COREN to practice legally).'],
    },
    {
      id: 'get101-t08',
      courseId: 'get-101',
      courseCode: 'GET 101',
      orderIndex: 8,
      title: 'Engineers’ Code of Conduct and Ethics',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: ['Apply ethical canons to conflicts of interest, safety reporting, bribery, and professional competence.'],
      fullNoteMarkdown: `## 1. Fundamental Ethical Principles
1. **Safety First:** Hold paramount public safety, health, and welfare.
2. **Integrity & Honesty:** Never falsify concrete cube tests, structural calculations, or environmental readings.
3. **Competence:** Undertake work only within areas of verified qualification.
4. **Impartiality & Anti-Corruption:** Reject kickbacks, bribes, and biased procurement.
5. **Respect for Society & Environment:** Design for minimal ecological harm and accessible public benefit.
6. **Confidentiality & Credit:** Protect proprietary data and never claim credit for others’ designs.

## 2. Ethical Failure Case Lessons
- **Building Collapses (Nigeria):** often caused by substandard steel/concrete, unlicensed designers, and ignored inspections — direct breaches of ethical duty.
- **Bhopal (1984) & Space Shuttle *Challenger* (1986):** catastrophic consequences when management overrode engineering safety warnings.`,
      keyEquations: [],
      examTips: ['Frame ethical dilemma answers around: Public Safety → Objective Evidence → Escalation → Legal Compliance.'],
    },
    {
      id: 'get101-t09',
      courseId: 'get-101',
      courseCode: 'GET 101',
      orderIndex: 9,
      title: 'Engineering Literacy',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 15,
      slideRefs: [],
      objectives: ['Define engineering literacy and explain its importance for both engineers and the general public.'],
      fullNoteMarkdown: `## 1. Definition
**Engineering literacy** is the ability to understand, read, communicate, and critically evaluate engineering concepts, drawings, standards, data, systems, and technological impacts in everyday and professional life.

## 2. Core Dimensions
- **Technical Reading & Visual Literacy:** interpreting schematics, blueprints, units, tolerances, and flowcharts.
- **Quantitative Judgment:** order-of-magnitude checks (*sanity checks*) and unit consistency.
- **Systems Thinking:** seeing how inputs, feedback loops, energy, and people interact.
- **Public Technology Literacy:** enabling citizens and policymakers to make informed decisions about power, water, AI, and climate infrastructure.`,
      keyEquations: [],
      examTips: ['Link engineering literacy to effective communication between engineers and non-technical stakeholders.'],
    },
    {
      id: 'get101-t10',
      courseId: 'get-101',
      courseCode: 'GET 101',
      orderIndex: 10,
      title: 'Sustainable Development Goals (SDGs)',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: ['Explain the 2030 UN SDGs and identify the specific goals most directly driven by engineering.'],
      fullNoteMarkdown: `## 1. What Are the UN SDGs?
Adopted in 2015 by all UN Member States, the **17 Sustainable Development Goals (2015–2030)** form a global blueprint to end poverty, protect the planet, and ensure prosperity for all.

## 2. Key Engineering-Led SDGs
| SDG | Title | Engineering Contribution |
| :--- | :--- | :--- |
| **SDG 6** | Clean Water & Sanitation | Boreholes, treatment plants, drainage, waste-water recycling |
| **SDG 7** | Affordable & Clean Energy | Solar PV, mini-grids, wind, hydro, efficient appliances |
| **SDG 9** | Industry, Innovation & Infrastructure | Roads, rail, telecoms, resilient factories, R&D |
| **SDG 11** | Sustainable Cities & Communities | Safe housing, mass transit, green buildings, waste management |
| **SDG 12** | Responsible Consumption & Production | Circular manufacturing, recycling, lean resource use |
| **SDG 13** | Climate Action | Decarbonization, flood resilience, carbon capture |`,
      keyEquations: [],
      examTips: ['Memorize SDG 6 (Water), 7 (Energy), 9 (Infrastructure/Industry), 11 (Cities), and 13 (Climate).'],
    },
    {
      id: 'get101-t11',
      courseId: 'get-101',
      courseCode: 'GET 101',
      orderIndex: 11,
      title: 'Engineering and Innovation',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: ['Describe design thinking, entrepreneurship, and commercialization pathways for engineering innovations.'],
      fullNoteMarkdown: `## 1. Design Thinking for Engineers
**Empathize → Define → Ideate → Prototype → Test** — keeps innovation anchored to actual human needs instead of building clever gadgets nobody wants.

## 2. Technology Readiness Levels (TRL 1–9)
- **TRL 1–3:** Basic concept & proof-of-concept lab experiments.
- **TRL 4–6:** Working prototype validated in relevant field environments.
- **TRL 7–9:** Full operational deployment and commercial scaling.

## 3. Enablers of Local Innovation in Nigeria
University innovation hubs, makerspaces, hackathons, patent offices, startup accelerators, and industry–academia partnerships convert student final-year projects into scalable local businesses.`,
      keyEquations: [],
      examTips: ['Emphasize the gap between **prototype** and **market-ready product** (reliability, compliance, cost, serviceability).'],
    },
    {
      id: 'get101-t12',
      courseId: 'get-101',
      courseCode: 'GET 101',
      orderIndex: 12,
      title: 'Infrastructure and Nation Building',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: ['Analyze how physical and digital infrastructure drive national economic growth and human welfare.'],
      fullNoteMarkdown: `## 1. Pillars of National Infrastructure
- **Power & Energy:** grids, substations, gas plants, renewables (backbone of manufacturing).
- **Transport:** highways, bridges, railways, seaports, airports.
- **Water & Sanitation:** dams, pipelines, storm drainage, sewage plants.
- **Digital & Telecoms:** fiber-optic backbones, 4G/5G towers, data centers.
- **Social Infrastructure:** hospitals, universities, affordable housing.

## 2. Maintenance Culture — The Hidden Factor
Building new assets without **preventive maintenance funding** leads to rapid decay, higher accident rates, and wasted national wealth. Sustainable nation building pairs **quality construction + anti-corruption oversight + lifelong maintenance**.`,
      keyEquations: [],
      examTips: ['Always highlight **preventive maintenance** and **local content development** as essential to lasting infrastructure.'],
    },
    {
      id: 'get101-t13',
      courseId: 'get-101',
      courseCode: 'GET 101',
      orderIndex: 13,
      title: 'Engineering, Economy, Politics and Business',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: ['Explain how engineering decisions interact with project economics, public policy, regulation, and entrepreneurship.'],
      fullNoteMarkdown: `## 1. Engineering Economics Basics
Engineers evaluate **Net Present Value (NPV)**, **Payback Period**, **Return on Investment (ROI)**, and **Lifecycle Cost (CAPEX + OPEX)**:
$$\\text{Simple Payback} = \\frac{\\text{Initial Capital Cost}}{\\text{Annual Net Savings}}$$

## 2. Politics, Policy & Business Realities
- **Policy & Legislation:** tariffs, environmental laws, building codes, and national budgets determine which projects get funded.
- **Business Management:** procurement, contracts (FIDIC), cash flow, intellectual property, and supply chain risk.
- **Engineer’s Civic Duty:** advise policymakers honestly with objective data rather than partisan bias.`,
      keyEquations: [
        { label: 'Simple Payback Period', expression: 'T_{\\text{payback}} = \\frac{\\text{CAPEX}}{\\text{Annual Savings}}', note: 'Quick screening tool; does not capture time value of money.' },
      ],
      examTips: ['Always distinguish **CAPEX** (one-time build cost) from **OPEX** (ongoing fuel, staff & maintenance cost).'],
    },
    {
      id: 'get101-t14',
      courseId: 'get-101',
      courseCode: 'GET 101',
      orderIndex: 14,
      title: 'Safety in Engineering Practice',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: ['Apply the Hierarchy of Controls to workplace hazards and distinguish PPE from higher-order controls.'],
      fullNoteMarkdown: `## 1. The Hierarchy of Hazard Controls (Most → Least Effective)
1. **Elimination:** physically remove the hazard completely.
2. **Substitution:** replace a toxic chemical or dangerous process with a safer one.
3. **Engineering Controls:** machine guards, ventilation hoods, lockout-tagout (LOTO), pressure relief valves.
4. **Administrative Controls:** SOPs, safety training, shift rotation, warning signs, permits-to-work.
5. **PPE (Personal Protective Equipment):** helmets, safety boots, goggles, gloves, ear protection — **last line of defence!**

## 2. Safety Culture Principles
- **Zero-Harm Mindset:** every accident is preventable through proactive planning.
- **Near-Miss Reporting:** logging close calls prevents future fatalities (Heinrich’s Safety Triangle).`,
      keyEquations: [],
      examTips: ['Memorize the exact 5-tier order: **Elimination → Substitution → Engineering → Administrative → PPE**.'],
    },
    {
      id: 'get101-t15',
      courseId: 'get-101',
      courseCode: 'GET 101',
      orderIndex: 15,
      title: 'Risk Analysis and Risk Management',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 25,
      slideRefs: [],
      objectives: ['Distinguish hazard from risk and compute qualitative/quantitative risk scores.'],
      fullNoteMarkdown: `## 1. Hazard vs. Risk
- **Hazard:** anything with the **potential** to cause harm (e.g., high-voltage line, chlorine gas cylinder).
- **Risk:** the combination of the **likelihood (probability)** of harm occurring and the **severity (consequence)** of that harm:
$$\\text{Risk} = \\text{Likelihood} \\times \\text{Severity}$$

## 2. Common Risk Assessment Matrix ($5 \\times 5$)
| Risk Score | Level | Required Action |
| :--- | :--- | :--- |
| **1–4** | Low | Acceptable; maintain routine controls |
| **5–9** | Medium | Monitor and apply targeted mitigation |
| **10–16** | High | Immediate engineering/administrative controls required |
| **17–25** | Critical / Extreme | **STOP WORK** until risk is reduced to ALARP |

*ALARP = As Low As Reasonably Practicable.*

## 3. Common Tools
- **HAZOP** (Hazard & Operability Study) for process plants.
- **FMEA** (Failure Mode and Effects Analysis) for products & machines.
- **Fault Tree Analysis (FTA)** for tracing root causes of catastrophic events.`,
      keyEquations: [
        { label: 'Risk Formula', expression: 'R = L \\times S', note: 'Likelihood ($L$) multiplied by Severity ($S$).' },
      ],
      examTips: ['Never confuse **hazard** (source of potential harm) with **risk** (probability × severity).'],
    },
    {
      id: 'get101-t16',
      courseId: 'get-101',
      courseCode: 'GET 101',
      orderIndex: 16,
      title: 'Engineering Competency Skills',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 15,
      slideRefs: [],
      objectives: ['Describe the T-shaped engineering graduate competency profile blending depth, breadth, and ethics.'],
      fullNoteMarkdown: `## 1. The T-Shaped Engineer
Employers and global accreditation bodies (ABET, COREN) expect engineers to develop:
- **Vertical Stem (Deep Core):** rigorous mastery of mathematics, science, and your specific engineering discipline.
- **Horizontal Bar (Broad Skills):** communication, project management, teamwork, ethics, business awareness, and digital fluency.

## 2. Core Graduate Attributes
Problem analysis, design of solutions, investigation/experimentation, modern tool usage, ethics, teamwork, communication, project finance, and lifelong learning.`,
      keyEquations: [],
      examTips: ['Strong grades alone are insufficient — modern engineering combines analytical depth with communication and ethics.'],
    },
    {
      id: 'get101-t17',
      courseId: 'get-101',
      courseCode: 'GET 101',
      orderIndex: 17,
      title: 'Technical Skills',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 15,
      slideRefs: [],
      objectives: ['List core technical competencies every 100-level engineering student must build progressively.'],
      fullNoteMarkdown: `## 1. Essential Engineering Technical Toolkit
- **Applied Math & Science:** calculus, linear algebra, differential equations, statistics, mechanics, thermodynamics, circuits.
- **Engineering Graphics & CAD:** orthographic/isometric drawing, AutoCAD, SolidWorks, Fusion 360, Revit.
- **Simulation & Analysis:** MATLAB/Simulink, Python, ANSYS (FEA/CFD), SPICE circuit simulation.
- **Measurement & Lab Skills:** calipers, multimeters, oscilloscopes, uncertainty propagation, technical report writing.
- **Standards & Codes:** reading ISO, BS, ASTM, IEEE, ASME, and Nigerian Industrial Standards (NIS).`,
      keyEquations: [],
      examTips: ['Distinguish clearly between **technical (hard) skills**, **soft skills**, and **digital skills**.'],
    },
    {
      id: 'get101-t18',
      courseId: 'get-101',
      courseCode: 'GET 101',
      orderIndex: 18,
      title: 'Soft Skills',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 15,
      slideRefs: [],
      objectives: ['Explain why communication, teamwork, leadership, and emotional intelligence determine engineering career impact.'],
      fullNoteMarkdown: `## 1. High-Impact Soft Skills for Engineers
- **Written & Oral Communication:** turning dense calculations into clear executive summaries, memos, and slide decks.
- **Multidisciplinary Teamwork:** respecting diverse perspectives across engineers, technicians, clients, and communities.
- **Critical Thinking & Adaptability:** staying calm and resourceful when field conditions deviate from textbook assumptions.
- **Time & Stress Management:** breaking large projects into milestones with Gantt charts and buffer time.
- **Leadership, Negotiation & Emotional Intelligence:** resolving site conflicts constructively without ego.`,
      keyEquations: [],
      examTips: ['Most engineering project failures stem from **communication or management breakdowns**, not bad calculus!'],
    },
    {
      id: 'get101-t19',
      courseId: 'get-101',
      courseCode: 'GET 101',
      orderIndex: 19,
      title: 'Digital Skills',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 15,
      slideRefs: [],
      objectives: ['Identify vital digital tools, data literacy practices, and cybersecurity habits for modern engineers.'],
      fullNoteMarkdown: `## 1. Core Digital Competencies
- **Productivity & Documentation:** spreadsheets (Excel formulas, pivot tables), LaTeX/Word technical reports, slide design.
- **Programming & Automation:** Python, C/C++ (embedded), MATLAB, Git version control.
- **Data Literacy & Visualization:** cleaning sensor logs, regression, plotting labeled charts with error bars.
- **Cloud Collaboration & BIM:** shared CAD models, issue trackers, digital project management.
- **Cybersecurity & Privacy:** strong passwords, 2FA, protecting industrial OT/SCADA systems from ransomware.`,
      keyEquations: [],
      examTips: ['Highlight version control (Git) and basic scripting (Python/MATLAB) as force multipliers for engineering productivity.'],
    },
    {
      id: 'get101-t20',
      courseId: 'get-101',
      courseCode: 'GET 101',
      orderIndex: 20,
      title: 'Emerging Technological Transformations',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: ['Assess opportunities and ethical challenges of Industry 4.0, AI, IoT, robotics, green tech, and biotechnology.'],
      fullNoteMarkdown: `## 1. Transformative Technologies Shaping Engineering
| Technology | Core Capability | Engineering Impact |
| :--- | :--- | :--- |
| **Artificial Intelligence & ML** | Pattern recognition, optimization, forecasting | Predictive maintenance, generative design, smart grids |
| **Internet of Things (IoT)** | Connected low-cost sensors & edge computing | Smart agriculture, flood monitoring, digital twins |
| **Robotics & Autonomy** | Precision sensing + actuation | Automated factories, drones, surgical assistance |
| **Additive Manufacturing (3D)** | Direct digital-to-physical parts | Rapid prototyping, custom prosthetics, spare parts |
| **Clean Energy & Storage** | Low-carbon generation & LFP/hydrogen storage | Grid decarbonization & off-grid rural power |
| **Quantum & Nanotechnology** | Atomic-scale materials & computing | Next-gen batteries, drug delivery, catalysts |

## 2. Responsible Governance
Emerging tech must be evaluated for **safety, bias, job transitions, data privacy, energy use, and equitable access**.`,
      keyEquations: [],
      examTips: ['Pair every exciting benefit of AI/automation with one concrete risk and engineering safeguard.'],
    },
    {
      id: 'get101-t21',
      courseId: 'get-101',
      courseCode: 'GET 101',
      orderIndex: 21,
      title: 'Guest Seminars and Professional Engineering Lectures',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 15,
      slideRefs: [],
      objectives: ['Apply structured listening, critical questioning, and reflective reporting to industry guest lectures.'],
      fullNoteMarkdown: `## 1. Purpose of Industry Guest Seminars
Guest lectures bridge classroom theory and **live Nigerian & global engineering practice**, exposing freshmen to:
- Real career pathways across oil & gas, power, tech, construction, telecoms, and academia.
- Field realities (budgets, regulations, contractor delays, client expectations).
- Mentorship, SIWES internship networks, and professional society membership.

## 2. How to Write a Strong Seminar Reflection Report
1. **Header Details:** speaker name, role/organization, date, and lecture title.
2. **Executive Summary:** 3–5 concise bullet points capturing core messages.
3. **Technical Takeaways:** key standards, tools, or case studies cited.
4. **Personal Action Plan:** concrete skill, course, or habit you will pursue next.

## 3. Great Questions to Ask Guest Engineers
- *"What early technical or communication habit made the biggest difference in your career?"*
- *"Which engineering assumption from school surprised you most in the field?"*`,
      keyEquations: [],
      examTips: ['Use the 4-part template (Header → Summary → Technical Insights → Personal Action Plan) for seminar assignments.'],
    },
  ],
};
