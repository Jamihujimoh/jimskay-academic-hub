import type { Question } from '../../../types/academic';
import {
  buildCourseBank,
  buildNumericOptions,
  fillConceptualTopic,
  fmt,
  makeCourseMcq,
  makeCourseNum,
  type ConceptItem,
  type CourseCtx,
  type TFItem,
  type TopicSpec,
} from '../shared';

const TOPICS: TopicSpec[] = [
  { id: 'get101-t01', title: 'History of Science, Engineering and Technology' },
  { id: 'get101-t02', title: 'Evolution of Science, Engineering and Technology' },
  { id: 'get101-t03', title: 'Philosophy of Science, Engineering and Technology' },
  { id: 'get101-t04', title: 'Differences Between Science, Engineering and Technology' },
  { id: 'get101-t05', title: 'The Engineering Profession' },
  { id: 'get101-t06', title: 'The Engineering Family: Engineers, Engineering Technologists, Engineering Technicians and Craftsmen' },
  { id: 'get101-t07', title: 'Engineering Professional Bodies and Societies' },
  { id: 'get101-t08', title: 'Engineers’ Code of Conduct and Ethics' },
  { id: 'get101-t09', title: 'Engineering Literacy' },
  { id: 'get101-t10', title: 'Sustainable Development Goals (SDGs)' },
  { id: 'get101-t11', title: 'Engineering and Innovation' },
  { id: 'get101-t12', title: 'Infrastructure and Nation Building' },
  { id: 'get101-t13', title: 'Engineering, Economy, Politics and Business' },
  { id: 'get101-t14', title: 'Safety in Engineering Practice' },
  { id: 'get101-t15', title: 'Risk Analysis and Risk Management' },
  { id: 'get101-t16', title: 'Engineering Competency Skills' },
  { id: 'get101-t17', title: 'Technical Skills' },
  { id: 'get101-t18', title: 'Soft Skills' },
  { id: 'get101-t19', title: 'Digital Skills' },
  { id: 'get101-t20', title: 'Emerging Technological Transformations' },
  { id: 'get101-t21', title: 'Guest Seminars and Professional Engineering Lectures' },
];

const CONCEPTS: Record<number, ConceptItem[]> = {
  0: [
    { subtopic: 'Ancient Civilizations', difficulty: 'intermediate', stem: 'Which ancient engineering feat demonstrated mastery of surveying, fluid hydraulics, and structural masonry centuries before modern steel?', answer: 'Roman aqueducts, Egyptian pyramids, and Mesopotamian irrigation canals', distractors: ['Fiber-optic transoceanic cables', 'Jet turbine airliners', 'Lithium-ion gigafactories'], explanation: 'Empirical engineering preceded formal modern physics by millennia.' },
    { subtopic: 'Scientific Revolution', difficulty: 'advanced', stem: 'How did the Scientific Revolution (Galileo, Newton) transform engineering practice?', answer: 'It replaced purely trial-and-error craft with quantitative predictive equations and controlled experiments.', distractors: ['It ended all bridge construction permanently', 'It removed mathematics from structural design', 'It banned mechanical clocks and telescopes'], explanation: 'Mathematical physics enabled safe scaling beyond historical guesswork.' },
  ],
  1: [
    { subtopic: 'Evolutionary Stages', difficulty: 'intermediate', stem: 'Which sequence accurately reflects the historical evolution of energy prime movers?', answer: 'Muscle/animal → wind/water → coal/steam → oil/electricity → nuclear/solar/wind renewables', distractors: ['Solar PV → coal steam → waterwheel → ox plough', 'Nuclear fusion → diesel → candle → windmill', 'Electricity → wood fire → stone hammer'], explanation: 'Energy density, controllability, and decarbonization drive prime-mover evolution.' },
    { subtopic: 'Moore’s Law & Digital Scale', difficulty: 'advanced', stem: 'The rapid miniaturization of transistors accelerated engineering mainly by enabling:', answer: 'Real-time simulation (FEA/CFD), embedded microcontrollers, and ubiquitous sensing', distractors: ['Higher steam-boiler pressure inside clay pots', 'Elimination of structural load paths', 'Zero energy loss in frictionless gears'], explanation: 'Computing transformed both design tools and physical products.' },
  ],
  2: [
    { subtopic: 'Epistemology of Science vs Engineering', difficulty: 'expert', stem: 'In the philosophy of technology, **epistemic validation** in engineering differs from pure science because engineering asks:', answer: '"Does it perform reliably, safely, and affordably under real operating constraints?"', distractors: ['"Can it be proved purely in abstract set theory?"', '"Is it completely independent of human needs?"', '"Does it require zero physical testing?"'], explanation: 'Engineering knowledge is judged by functional reliability and optimality, not solely abstract truth.' },
    { subtopic: 'Determinism vs Social Shaping', difficulty: 'expert', stem: 'The view that society’s values, regulations, and economics actively steer which technologies succeed is termed:', answer: 'Social Construction of Technology (SCOT)', distractors: ['Newtonian gravitational determinism', 'Thermodynamic entropy law', 'Hookean elasticity'], explanation: 'Technologies co-evolve with policy, culture, financing, and public acceptance.' },
  ],
  3: [
    { subtopic: 'Triad Distinctions', difficulty: 'intermediate', stem: 'Which statement cleanly distinguishes **Science**, **Engineering**, and **Technology**?', answer: 'Science discovers natural laws; engineering designs solutions using them; technology comprises the resulting tools, systems, and processes.', distractors: ['All three are identical legal synonyms', 'Technology discovers laws while science sells consumer goods', 'Engineering avoids applying scientific knowledge'], explanation: 'Knowledge → Design/Synthesis → Artifacts/Deployment captures the triad.' },
    { subtopic: 'Primary Output', difficulty: 'intermediate', stem: 'What is the characteristic output of a **pure scientist** vs a **professional engineer**?', answer: 'Verified theory/publications vs functional, safe, buildable specifications and systems', distractors: ['Construction permits vs poetic essays', 'Only patents vs zero documentation', 'Consumer retail prices vs tax returns'], explanation: 'Their goals, metrics, and accountabilities differ fundamentally.' },
  ],
  4: [
    { subtopic: 'Hallmarks of a Profession', difficulty: 'intermediate', stem: 'Which combination defines engineering as a **regulated profession** rather than an ordinary trade?', answer: 'Specialized higher education, statutory registration, enforceable code of ethics, public-interest duty, and CPD', distractors: ['Informal apprenticeship with zero accountability', 'Exclusive secrecy with no safety standards', 'Profit maximization overriding human life'], explanation: 'Regulatory bodies protect the public by verifying competence and ethical conduct.' },
    { subtopic: 'Fiduciary Public Duty', difficulty: 'advanced', stem: 'When an engineer stamps a structural design, they assume:', answer: 'Personal legal and ethical accountability that the design meets applicable codes and public safety', distractors: ['Zero responsibility if a subcontractor builds it', 'Immunity from professional disciplinary boards', 'Ownership of all client revenue'], explanation: 'The professional seal signifies responsible charge and competency.' },
  ],
  5: [
    { subtopic: 'The Engineering Family (COREN)', difficulty: 'intermediate', stem: 'In the Engineering Family pyramid (Engineer, Technologist, Technician, Craftsman), who focuses chiefly on **conceptual design, R&D, complex analysis, and systems innovation**?', answer: 'The Registered Engineer (B.Eng / M.Eng / COREN R.Eng)', distractors: ['The Craftsman/Artisan', 'Only non-technical procurement clerks', 'Security personnel'], explanation: 'Engineers handle high-level synthesis, complex analysis, and policy/management.' },
    { subtopic: 'Engineering Technologist Role', difficulty: 'advanced', stem: 'What is the typical academic pathway and primary role of an **Engineering Technologist** in Nigeria?', answer: 'HND (or B.Tech) holder specializing in applying proven standards, supervision, installation, and operations', distractors: ['Trade-test certificate doing manual bricklaying only', 'Pure theoretical astrophysics research', 'Legal court advocacy'], explanation: 'Technologists bridge conceptual engineering designs and hands-on field execution.' },
    { subtopic: 'Technician vs Craftsman', difficulty: 'intermediate', stem: 'How do an **Engineering Technician** (ND) and a **Craftsman/Artisan** complement each other on site?', answer: 'Technicians test, troubleshoot, and inspect subsystems; craftsmen execute skilled manual fabrication, welding, and wiring.', distractors: ['Craftsmen approve bridge structural calculations', 'Technicians never read technical schematics', 'Both hold identical statutory stamping powers'], explanation: 'Smooth teamwork across all four cadres delivers safe, high-quality projects.' },
  ],
  6: [
    { subtopic: 'COREN Mandate', difficulty: 'intermediate', stem: 'What is the statutory role of **COREN** (Council for the Regulation of Engineering in Nigeria)?', answer: 'Regulating engineering practice, accrediting programmes, maintaining registers, and enforcing discipline', distractors: ['Operating commercial airlines directly', 'Setting retail petrol pump prices', 'Issuing driver’s licences'], explanation: 'COREN is Nigeria’s statutory regulatory body, distinct from voluntary societies like NSE.' },
    { subtopic: 'NSE vs COREN', difficulty: 'advanced', stem: 'How does the **Nigerian Society of Engineers (NSE)** differ from **COREN**?', answer: 'NSE is a voluntary learned/advocacy society for networking and CPD; COREN is a statutory government regulator.', distractors: ['NSE is a federal tax authority', 'COREN is a private student sports club', 'Neither accepts university engineering graduates'], explanation: 'Statutory licensing (COREN) is legally required; society membership (NSE/ASME/IEEE) supports growth.' },
    { subtopic: 'Washington Accord', difficulty: 'expert', stem: 'What does signatory status to the **Washington Accord** facilitate for accredited engineering degrees?', answer: 'International substantial equivalency and mutual recognition of professional engineering education', distractors: ['Automatic waiver of all safety codes worldwide', 'Free international airfare for students', 'Elimination of final-year projects'], explanation: 'Outcome-based accreditation enables global mobility of engineering graduates.' },
  ],
  7: [
    { subtopic: 'Paramount Safety Canon', difficulty: 'intermediate', stem: 'Under virtually all international codes of ethics (NSE, IEEE, ASME, NSPE), engineers must **hold paramount**:', answer: 'The safety, health, and welfare of the public', distractors: ['Minimizing project capital expenditure', 'Securing rapid executive promotions', 'Hiding minor code deviations from clients'], explanation: 'Canon 1 supersedes employer loyalty whenever human life or safety is threatened.' },
    { subtopic: 'Plagiarism & Attribution', difficulty: 'advanced', stem: 'Reusing another firm’s proprietary CAD drawing as your own submission without permission violates:', answer: 'Intellectual honesty, copyright law, and professional integrity canons', distractors: ['Thermodynamic reversibility', 'SI base unit rules', 'Material toughness specs'], explanation: 'Engineers must give proper credit and never misrepresent authorship.' },
    { subtopic: 'Competence Boundary', difficulty: 'expert', stem: 'A mechanical engineer asked to certify a high-voltage substation beyond their training should:', answer: 'Decline to seal outside their area of competence and engage a qualified electrical engineer', distractors: ['Certify it immediately using web estimates', 'Delegate the signature to an intern', 'Sign secretly without documentation'], explanation: 'Engineers perform services strictly within their areas of verified competence.' },
  ],
  8: [
    { subtopic: 'Engineering Literacy', difficulty: 'intermediate', stem: 'An engineering-literate graduate communicates technical trade-offs to non-technical policymakers chiefly by:', answer: 'Translating equations into clear risk, cost, benefit, and reliability impacts with visual evidence', distractors: ['Reading raw differential equations aloud for an hour', 'Hiding uncertainties behind jargon', 'Avoiding written executive summaries'], explanation: 'Clear translation enables sound public funding and policy decisions.' },
  ],
  9: [
    { subtopic: 'Core Engineering SDGs', difficulty: 'intermediate', stem: 'Which UN Sustainable Development Goals map **most directly** to water sanitation, clean energy, and resilient infrastructure?', answer: 'SDG 6 (Clean Water), SDG 7 (Clean Energy), and SDG 9 (Industry, Innovation & Infrastructure)', distractors: ['None of the SDGs involve engineering', 'Only arts and tourism goals', 'Strictly military expansion treaties'], explanation: 'Engineers are indispensable delivery agents for SDG 6, 7, 9, 11, 12, and 13.' },
    { subtopic: 'Triple Bottom Line', difficulty: 'advanced', stem: 'Sustainable engineering evaluates projects simultaneously across which three pillars?', answer: 'Economic viability, environmental stewardship, and social equity (People, Planet, Profit)', distractors: ['Speed, secrecy, and monopoly power', 'Short-term profit alone', 'Aesthetics, hype, and marketing'], explanation: 'True sustainability balances inter-generational welfare without exhausting ecological capacity.' },
  ],
  10: [
    { subtopic: 'Intellectual Property', difficulty: 'advanced', stem: 'Which IP mechanism grants an inventor temporary exclusive commercial rights in exchange for **publicly disclosing** technical details?', answer: 'A patent (typically 20 years from filing)', distractors: ['A trade secret kept permanently hidden', 'An unregistered rumour', 'A warranty receipt'], explanation: 'Patents reward innovation while advancing collective public technical knowledge.' },
  ],
  11: [
    { subtopic: 'Nation Building', difficulty: 'intermediate', stem: 'Why is reliable electric power and transport infrastructure called a **force multiplier** for national GDP?', answer: 'It lowers manufacturing costs, attracts investment, enables cold chains, and unlocks SME productivity nationwide.', distractors: ['It removes the need for skilled technicians', 'It discourages local industrialization', 'It only benefits mining exports'], explanation: 'Energy and transport reliability anchor every modern industrial economy.' },
  ],
  12: [
    { subtopic: 'Political & Policy Reality', difficulty: 'advanced', stem: 'Why do technically brilliant public infrastructure projects often stall during execution?', answer: 'Policy discontinuity, poor stakeholder engagement, weak procurement governance, and lifecycle maintenance underfunding', distractors: ['Newton’s laws changing mid-construction', 'Steel losing mass after elections', 'SI units expiring annually'], explanation: 'Engineering projects live inside economic, legal, and political ecosystems.' },
  ],
  13: [
    { subtopic: 'Hierarchy of Controls', difficulty: 'intermediate', stem: 'In industrial safety management (ISO 45001), which hazard control is **most effective** (top of pyramid) vs **least effective** (bottom)?', answer: 'Elimination (most effective) vs Personal Protective Equipment / PPE (last resort)', distractors: ['PPE (most effective) vs Elimination (least effective)', 'Administrative signs above elimination', 'Ignoring hazards altogether'], explanation: 'Elimination → Substitution → Engineering Controls → Administrative Controls → PPE.' },
    { subtopic: 'Lockout / Tagout (LOTO)', difficulty: 'advanced', stem: 'What is the life-saving purpose of **Lockout/Tagout (LOTO)** before servicing rotating machinery?', answer: 'Isolating and locking all hazardous energy sources (electrical, hydraulic, pneumatic, potential) so equipment cannot start unexpectedly', distractors: ['Increasing production speed during repairs', 'Replacing safety goggles inside offices', 'Labeling spare stationery'], explanation: 'Zero-energy verification protects maintenance crews from catastrophic entanglement/electrocution.' },
  ],
  14: [
    { subtopic: 'ALARP Principle', difficulty: 'expert', stem: 'In engineering risk governance, what does **ALARP** require?', answer: 'Driving residual risks "As Low As Reasonably Practicable" until mitigation cost becomes grossly disproportionate to safety gain', distractors: ['Accepting every fatal risk without mitigation', 'Always spending infinite money regardless of benefit', 'Ignoring low-probability catastrophic failures'], explanation: 'ALARP balances rigorous risk reduction with practical resource allocation.' },
    { subtopic: 'FMEA Diagnostics', difficulty: 'advanced', stem: 'In Failure Modes and Effects Analysis (FMEA), **RPN** multiplies which three 1–10 ratings?', answer: 'Severity × Occurrence × Detection ($S \\times O \\times D$)', distractors: ['Cost + Mass + Colour', 'Voltage × Current × Time', 'Speed + Noise − Profit'], explanation: 'High RPN prioritizes preventive redesign and improved inspection before launch.' },
  ],
  15: [
    { subtopic: 'Outcome-Based Competencies', difficulty: 'intermediate', stem: 'Under modern accreditation frameworks (Washington Accord/COREN), graduate competency combines:', answer: 'Technical mastery, open-ended problem solving, ethics, teamwork, communication, and lifelong learning', distractors: ['Memorizing formulas solely without applying them', 'Working in total isolation from society', 'Ignoring safety regulations'], explanation: 'Balanced T-shaped competencies prepare graduates for complex interdisciplinary work.' },
  ],
  16: [
    { subtopic: 'Technical Core', difficulty: 'intermediate', stem: 'Which engineering skill translates physical concepts into testable geometric models and tolerance specs?', answer: 'CAD/GD&T engineering drawing and numerical simulation (FEA/CFD)', distractors: ['Social-media influencer scheduling', 'Unstructured guesswork', 'Oral storytelling alone'], explanation: 'GD&T ensures parts manufactured globally interchange accurately.' },
  ],
  17: [
    { subtopic: 'Team Conflict & Communication', difficulty: 'intermediate', stem: 'During a high-stakes design disagreement, which soft skill leads to the safest technical resolution?', answer: 'Evidence-based active listening, psychological safety, and objective criteria-matrix evaluation', distractors: ['Shouting down junior dissenting voices', 'Personal attacks in group chats', 'Silencing safety worries to protect egos'], explanation: 'Psychological safety allows early warning of design flaws before deployment.' },
  ],
  18: [
    { subtopic: 'Digital Engineering Workflow', difficulty: 'advanced', stem: 'Why do modern engineering teams manage CAD/scripts with **version control (e.g. Git / PLM)**?', answer: 'Full change traceability, rollback safety, parallel collaboration, and auditability of released revisions', distractors: ['To hide mistakes by overwriting files silently', 'To prevent teammates from opening drawings', 'To bypass quality assurance'], explanation: 'Uncontrolled filenames like `final_v2_REAL.pdf` cause costly scrap and safety recalls.' },
  ],
  19: [
    { subtopic: 'Emerging Tech Governance', difficulty: 'expert', stem: 'Deploying AI-driven predictive maintenance or autonomous vehicles places what **non-negotiable** obligation on engineers?', answer: 'Explainability, cybersecurity hardening, rigorous edge-case validation, and fail-safe human override', distractors: ['Removing all testing because AI learns forever', 'Skipping regulatory safety certification', 'Training strictly on unverified synthetic jokes'], explanation: 'Cyber-physical systems require deterministic fail-safes alongside probabilistic AI.' },
  ],
  20: [
    { subtopic: 'CPD & Professional Seminars', difficulty: 'intermediate', stem: 'Why do professional engineering bodies mandate **Continuing Professional Development (CPD)** seminars after graduation?', answer: 'Rapid technological, code, and sustainability shifts make lifelong learning essential to remain competent', distractors: ['To punish engineers who work full-time', 'Because engineering physics expires every 6 months', 'To replace undergraduate education completely'], explanation: 'CPD sustains technical currency, ethics awareness, and licensure renewal.' },
  ],
};

const COMMON_TF: TFItem[] = [
  { subtopic: 'Engineering Ethics', difficulty: 'intermediate', statement: 'Accepting an undisclosed luxury gift from a vendor actively bidding on your contract is acceptable if you still pick the lowest price.', isTrue: false, explanation: 'Even the *appearance* of conflict of interest compromises professional integrity.' },
  { subtopic: 'Risk & Reliability', difficulty: 'advanced', statement: 'Adding redundant backup components in **parallel** increases overall system reliability above any single component.', isTrue: true, explanation: '$R_{\\text{par}} = 1 - \\prod(1 - R_i) > R_i$ for reliable independent branches.' },
  { subtopic: 'Engineering Family', difficulty: 'intermediate', statement: 'Only university-trained engineers matter on infrastructure projects; technicians and craftsmen are easily eliminated.', isTrue: false, explanation: 'Every cadre plays an indispensable complementary role from design through commissioning.' },
  { subtopic: 'Safety Hierarchy', difficulty: 'intermediate', statement: 'Personal Protective Equipment (PPE) is the most reliable primary line of hazard control.', isTrue: false, explanation: 'PPE is the **last resort** after elimination, substitution, engineering, and administrative controls.' },
];

function buildNumericForTopic(tIdx: number) {
  return (ctx: CourseCtx, k: number): Question => {
    if (tIdx === 12) { // Engineering Economy: Break-even OR Simple/Compound Interest
      if (k % 2 === 0) {
        const FC = 120000 + (k % 25) * 15000;
        const price = 150 + (k % 15) * 12;
        const varCost = 65 + (k % 10) * 6;
        const be = FC / (price - varCost);
        return makeCourseNum(ctx, { subtopic: 'Break-Even Analysis', difficulty: 'advanced', stem: `A manufacturing line incurs fixed cost $${FC.toLocaleString()}$, unit variable cost $${varCost}$, and selling price $${price}$. Compute the **break-even quantity** (nearest whole unit, number only).`, correctAnswer: String(Math.round(be)), explanation: `$Q_{\\text{BE}} = \\frac{FC}{P - VC} = \\frac{${FC}}{${price - varCost}} \\approx ${Math.round(be)}$ units.` });
      }
      const P = 10000 + (k % 20) * 2500;
      const r = 0.06 + (k % 9) * 0.015;
      const n = 3 + (k % 7);
      const fv = P * Math.pow(1 + r, n);
      return makeCourseNum(ctx, { subtopic: 'Compound Time Value of Money', difficulty: 'advanced', stem: `Evaluate the future value of $${P.toLocaleString()}$ invested at $${fmt(r * 100, 1)}\\%$ annual compound interest for $${n}$ years (nearest whole dollar, number only).`, correctAnswer: String(Math.round(fv)), explanation: `$FV = P(1+r)^n = ${P}(1+${fmt(r, 3)})^{${n}} \\approx ${Math.round(fv)}$.` });
    }
    if (tIdx === 14) { // Risk Analysis: RPN = S*O*D or System Reliability
      if (k % 2 === 0) {
        const s = 4 + (k % 7);
        const o = 2 + (Math.floor(k / 2) % 7);
        const d = 2 + (Math.floor(k / 3) % 8);
        const rpn = s * o * d;
        const { options, correctAnswer } = buildNumericOptions(rpn, [s + o + d, rpn * 2, rpn + 24, Math.max(1, rpn - 18)], 0, '', ctx.rng);
        return makeCourseMcq(ctx, { subtopic: 'FMEA Risk Priority Number (RPN)', difficulty: 'intermediate', stem: `A brake-caliper failure mode rates Severity $S=${s}$, Occurrence $O=${o}$, and Detection difficulty $D=${d}$. Compute its RPN.`, options, correctAnswer, explanation: `$\\text{RPN} = S \\times O \\times D = ${s}\\times${o}\\times${d} = ${rpn}$.` });
      }
      const r1 = Number((0.82 + (k % 15) * 0.01).toFixed(2));
      const r2 = Number((0.85 + (Math.floor(k / 2) % 12) * 0.01).toFixed(2));
      const isPar = k % 4 === 1;
      const rSys = isPar ? 1 - (1 - r1) * (1 - r2) : r1 * r2;
      return makeCourseNum(ctx, { subtopic: isPar ? 'Parallel Redundancy Reliability' : 'Series System Reliability', difficulty: 'expert', stem: `Two independent subsystems with reliabilities $R_1=${r1.toFixed(2)}$ and $R_2=${r2.toFixed(2)}$ are wired in **${isPar ? 'parallel (redundant)' : 'series'}**. Compute system reliability (4 d.p., number only).`, correctAnswer: fmt(rSys, 4), explanation: isPar ? `$R_s = 1 - (1-${r1.toFixed(2)})(1-${r2.toFixed(2)}) = ${fmt(rSys, 4)}$.` : `$R_s = R_1 R_2 = ${fmt(rSys, 4)}$.` });
    }
    // General project schedule / payback / safety factor numerical
    const inv = 50000 + (k % 30) * 10000;
    const annSave = 12000 + (k % 15) * 2500;
    return makeCourseNum(ctx, { subtopic: 'Simple Payback Period', difficulty: 'intermediate', stem: `An engineering upgrade costs $${inv.toLocaleString()}$ and saves $${annSave.toLocaleString()}$ per year (Project #${k + 1}). Compute simple payback period in **years** (2 d.p., number only).`, correctAnswer: fmt(inv / annSave, 2), explanation: `$\\text{Payback} = \\frac{\\text{CapEx}}{\\text{Annual Savings}} = ${fmt(inv / annSave, 2)}\\,\\text{yr}$.` });
  };
}

function buildTopic(ctx: CourseCtx, target: number, tIdx: number): Question[] {
  return fillConceptualTopic(ctx, target, CONCEPTS[tIdx] || CONCEPTS[0], COMMON_TF, buildNumericForTopic(tIdx));
}

let cached: Question[] | null = null;
export function getGet101QuestionBank(): Question[] {
  if (!cached) cached = buildCourseBank('get-101', 'get101', 20260701, TOPICS, buildTopic);
  return cached;
}
