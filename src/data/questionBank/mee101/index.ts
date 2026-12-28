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
  { id: 'mee101-t01', title: 'Introduction to Engineering' },
  { id: 'mee101-t02', title: 'Historical Development of Mechanical Engineering' },
  { id: 'mee101-t03', title: 'Philosophy and Scope of Mechanical Engineering' },
  { id: 'mee101-t04', title: 'Branches and Specialisations of Mechanical Engineering' },
  { id: 'mee101-t05', title: 'Applied Mechanics' },
  { id: 'mee101-t06', title: 'Fluid and Thermal Engineering' },
  { id: 'mee101-t07', title: 'Industrial and Production Engineering' },
  { id: 'mee101-t08', title: 'Relationship Between Mechanical Engineering and Other Disciplines' },
  { id: 'mee101-t09', title: 'Innovation in Mechanical Engineering' },
  { id: 'mee101-t10', title: 'Applications of Mechanical Engineering' },
  { id: 'mee101-t11', title: 'Mechanical Engineers and Society' },
  { id: 'mee101-t12', title: 'Professional Ethics and Responsibilities' },
  { id: 'mee101-t13', title: 'Climate Change and Environmental Sustainability' },
  { id: 'mee101-t14', title: 'Energy Systems and Renewable Energy' },
];

const TOPIC_CONCEPTS: Record<number, ConceptItem[]> = {
  0: [
    { subtopic: 'Engineering Design Process', difficulty: 'intermediate', stem: 'What is the **primary distinction** between pure science and engineering design?', answer: 'Engineering applies scientific and mathematical principles under constraints to create useful, safe, economical artifacts.', distractors: ['Engineering seeks universal laws without considering cost or safety', 'Science requires COREN licensing while engineering does not', 'Engineering avoids mathematical modelling entirely'], explanation: 'Engineers synthesize optimal practical solutions under cost, safety, ethical, and environmental constraints.' },
    { subtopic: 'Iterative Design Cycle', difficulty: 'advanced', stem: 'Why must prototyping and testing precede mass manufacturing in the engineering design cycle?', answer: 'To uncover failure modes, verify safety margins, and optimize performance cheaply before tooling lock-in.', distractors: ['To eliminate the need for engineering drawings', 'To guarantee zero future maintenance forever', 'To bypass regulatory certification requirements'], explanation: 'Late-stage design changes cost orders of magnitude more than early prototype iterations.' },
    { subtopic: 'Constraints vs Criteria', difficulty: 'advanced', stem: 'In a design brief, "maximum component mass must not exceed $2.5\\,\\text{kg}$" is classified as a:', answer: 'Hard design constraint (mandatory pass/fail boundary)', distractors: ['Weighted aesthetic preference', 'Optional marketing slogan', 'Unverifiable qualitative goal'], explanation: 'Constraints set strict feasibility thresholds; criteria score feasible alternatives.' },
    { subtopic: 'Engineering Trade-offs', difficulty: 'expert', stem: 'Selecting aerospace titanium instead of low-carbon steel for a compressor blade primarily illustrates:', answer: 'Multi-objective trade-off between strength-to-weight, thermal stability, manufacturability, and cost', distractors: ['Elimination of all engineering risk', 'Ignoring fatigue life in favour of appearance', 'Replacing thermodynamics with economics'], explanation: 'Optimal material selection balances competing performance and cost metrics (e.g. Ashby charts).' },
    { subtopic: 'Failure Analysis', difficulty: 'intermediate', stem: 'Which engineering activity systematically traces the underlying physical cause of a field fracture?', answer: 'Root Cause Failure Analysis (RCFA)', distractors: ['Routine cosmetic repainting', 'Marketing focus-group survey', 'Payroll reconciliation'], explanation: 'RCFA inspects fracture surfaces, load histories, and material specs to prevent recurrence.' },
  ],
  1: [
    { subtopic: 'First Industrial Revolution', difficulty: 'intermediate', stem: 'Which breakthrough by James Watt (1769) dramatically cut coal consumption and powered Industrial Revolution 1.0?', answer: 'The separate condenser added to the steam engine', distractors: ['The brushless DC traction motor', 'The photovoltaic silicon wafer', 'The CNC multi-axis milling spindle'], explanation: 'Keeping the main cylinder hot while condensing steam separately multiplied thermal efficiency.' },
    { subtopic: 'Second Industrial Revolution', difficulty: 'advanced', stem: 'Which combination best defines the technological leap of Industrial Revolution 2.0 (late 19th–early 20th c.)?', answer: 'Internal combustion engines, electrical power grids, Bessemer steel, and assembly-line mass production', distractors: ['Waterwheels, windmills, and bronze casting', 'Autonomous AI factories and digital twins', 'Solar microgrids and CRISPR gene editing'], explanation: 'Electrification, steel, and Taylorist/Fordist mass production transformed scale.' },
    { subtopic: 'Third Industrial Revolution', difficulty: 'intermediate', stem: 'Which innovation anchored Industrial Revolution 3.0 in mechanical manufacturing?', answer: 'Programmable logic controllers (PLCs), CNC machining, and CAD/CAM digital automation', distractors: ['Animal-drawn ploughs and water screws', 'Manually filed interchangeable flintlocks', 'Open-hearth blast furnaces alone'], explanation: 'Microprocessors enabled repeatable, software-driven precision manufacturing.' },
    { subtopic: 'Fourth Industrial Revolution', difficulty: 'advanced', stem: 'In Industry 4.0 mechanical plants, what defines a **digital twin**?', answer: 'A live physics- and sensor-coupled virtual replica predicting performance and maintenance before failure', distractors: ['A static scanned PDF of a legacy blueprint', 'A printed duplicate spare gearbox kept in storage', 'A two-person shift handover logbook'], explanation: 'Digital twins integrate real-time IoT telemetry with simulation models.' },
    { subtopic: 'Ancient Pioneers', difficulty: 'intermediate', stem: 'Archimedes contributed foundational principles to mechanical engineering via:', answer: 'The lever law, buoyancy principle, and water-lifting Archimedes screw', distractors: ['The Rankine steam cycle equation', 'The Otto four-stroke spark ignition cycle', 'The Navier–Stokes turbulence model'], explanation: 'Classical mechanics and fluid pumping originated in ancient Greek engineering.' },
  ],
  2: [
    { subtopic: 'Analysis vs Synthesis', difficulty: 'advanced', stem: 'How do **engineering analysis** and **engineering synthesis** differ?', answer: 'Analysis predicts behaviour of a given system; synthesis creates a new configuration meeting target specs.', distractors: ['Analysis uses intuition only while synthesis avoids math', 'Synthesis is exclusively done after disposal', 'Both mean identical copy-pasting of older drawings'], explanation: 'Engineers alternate iteratively between synthesizing concepts and analysing their physics.' },
    { subtopic: 'First-Principles Modelling', difficulty: 'expert', stem: 'Why do mechanical engineers construct simplified free-body diagrams and control volumes before running FEA/CFD?', answer: 'To capture dominant physics, check limiting cases, and verify simulation outputs against sanity bounds.', distractors: ['To hide unit mismatches from reviewers', 'Because commercial software cannot handle gravity', 'To eliminate experimental validation permanently'], explanation: 'Garbage-in-garbage-out CFD/FEA errors are caught rapidly via first-principles checks.' },
    { subtopic: 'Systems Thinking', difficulty: 'advanced', stem: 'Optimizing a car engine purely for peak torque while ignoring gearbox losses and chassis cooling violates:', answer: 'Holistic systems thinking across coupled subsystems', distractors: ['Newton’s First Law of Inertia', 'The SI prefix naming rule', 'Drafting projection standards'], explanation: 'Sub-optimizing one component often degrades overall system performance or reliability.' },
    { subtopic: 'Life-Cycle Scope', difficulty: 'intermediate', stem: 'What does "cradle-to-grave" scope encompass in modern mechanical engineering?', answer: 'Raw material extraction, manufacturing, operation, maintenance, and end-of-life disposal/recycling', distractors: ['Only the hours spent inside a CAD workstation', 'Only warranty repairs during year one', 'Only shipping from factory gate to warehouse'], explanation: 'Full life-cycle scope accounts for embodied energy, durability, and disposal impact.' },
  ],
  3: [
    { subtopic: 'Core Specialisations', difficulty: 'intermediate', stem: 'Which specialisation studies stress distributions, fatigue crack growth, buckling, and vibration of load-bearing parts?', answer: 'Solid Mechanics & Mechanical Design', distractors: ['Psychrometrics & Acoustics only', 'Supply-chain warehousing', 'Textile dye chemistry'], explanation: 'Solid mechanics guarantees structural integrity under static, dynamic, and cyclic loads.' },
    { subtopic: 'Mechatronics', difficulty: 'intermediate', stem: 'Mechatronics integrates which core engineering domains?', answer: 'Mechanical hardware, electronics/sensors, control theory, and embedded computing', distractors: ['Botany, geology, and masonry alone', 'Accounting, law, and marketing alone', 'Only manual foundry casting'], explanation: 'Modern robots, ABS brakes, and drones rely on tightly coupled mechatronic loops.' },
    { subtopic: 'HVAC & Thermal Systems', difficulty: 'advanced', stem: 'Which mechanical engineering sub-field designs vapour-compression chillers, air-handling units, and thermal comfort systems?', answer: 'HVAC and Refrigeration Engineering', distractors: ['Tribology of railway bearings', 'Powder metallurgy', 'Acoustic violin luthiery'], explanation: 'HVAC combines thermodynamics, heat transfer, psychrometrics, and fluid flow.' },
    { subtopic: 'Tribology', difficulty: 'expert', stem: 'What is the focus of **tribology** in rotating machinery design?', answer: 'Friction, lubrication film regimes, and surface wear between interacting moving contacts', distractors: ['Combustion flame chemistry in boilers', 'Electromagnetic antenna radiation patterns', 'Concrete slump testing'], explanation: 'Effective tribological design dramatically cuts parasitic energy losses and seizure risk.' },
  ],
  4: [
    { subtopic: 'Stress–Strain Mechanics', difficulty: 'intermediate', stem: 'In ductile steel design, what does the **yield strength** ($\\sigma_y$) indicate?', answer: 'The stress threshold marking the onset of permanent plastic deformation', distractors: ['The exact point of explosive fracture', 'The density of the raw ore', 'The electrical conductivity limit'], explanation: 'Ductile components are normally designed to stay safely below $\\sigma_y$ using a Factor of Safety.' },
    { subtopic: 'Factor of Safety', difficulty: 'advanced', stem: 'Why do aircraft wings typically use a lower Factor of Safety ($\\sim 1.5$) than static passenger elevators ($\\sim 8\\text{–}12$)?', answer: 'Strict mass penalties demand rigorous testing, NDT inspection, and precise load knowledge vs extreme uncertainty in elevator abuse.', distractors: ['Aircraft never experience aerodynamic turbulence', 'Elevators are constructed exclusively from polymers', 'Safety factors are chosen randomly without analysis'], explanation: 'FoS reflects load uncertainty, consequence of failure, inspection rigour, and weight penalty.' },
    { subtopic: 'Fatigue Failure', difficulty: 'expert', stem: 'Why can a rotating steel shaft snap under cyclic stresses **far below** its static yield strength?', answer: 'Cumulative fatigue crack initiation and propagation at stress concentrations (keyways, fillets, scratches)', distractors: ['Gravity increases tenfold while rotating', 'Static yield strength drops to zero at room temperature', 'Magnetic attraction dissolves grain boundaries'], explanation: 'Fatigue accounts for the majority of in-service mechanical structural failures.' },
  ],
  5: [
    { subtopic: 'Thermodynamic Cycles', difficulty: 'intermediate', stem: 'Which ideal power cycle models modern gas-turbine jet engines and stationary combustion turbines?', answer: 'The Brayton (Joule) cycle', distractors: ['The vapour-compression refrigeration cycle', 'The Stirling isothermal solid cycle', 'The Carnot liquid-only loop'], explanation: 'Brayton combines adiabatic compression, constant-pressure heat addition, and adiabatic expansion.' },
    { subtopic: 'Steam Power Plants', difficulty: 'intermediate', stem: 'Which thermodynamic cycle underpins coal, biomass, and nuclear steam-turbine power stations?', answer: 'The Rankine cycle', distractors: ['The Otto spark-ignition cycle', 'The Diesel compression-ignition cycle', 'The reversed Carnot cooling cycle'], explanation: 'Rankine uses a pump, boiler, turbine, and condenser with phase-change water/steam.' },
    { subtopic: 'Fluid Flow Regimes', difficulty: 'advanced', stem: 'What does a Reynolds number $Re > 4000$ indicate for internal circular pipe flow?', answer: 'Fully turbulent flow dominated by inertial forces over viscous damping', distractors: ['Strictly laminar parabolic flow', 'Zero fluid motion (hydrostatic equilibrium)', 'Supercritical vacuum evaporation'], explanation: '$Re = \\rho v D / \\mu$ characterizes the inertia-to-viscosity ratio controlling friction loss and mixing.' },
    { subtopic: 'Cavitation', difficulty: 'expert', stem: 'What causes damaging **cavitation** inside centrifugal pump impellers?', answer: 'Local static pressure dropping below the liquid’s vapour pressure, forming bubbles that implode violently downstream', distractors: ['Excessive ambient barometric pressure', 'Complete solidification of water', 'Static electricity from plastic pipes alone'], explanation: 'Imploding vapour micro-jets pit and erode metallic impeller blades rapidly.' },
  ],
  6: [
    { subtopic: 'Manufacturing Processes', difficulty: 'intermediate', stem: 'Which manufacturing category forms parts layer-by-layer directly from a 3D CAD mesh?', answer: 'Additive manufacturing (3D printing)', distractors: ['Subtractive turning on a lathe', 'Bulk sand casting', 'Open-die forging'], explanation: 'Additive processes excel at complex internal lattices and low-volume custom parts.' },
    { subtopic: 'Lean Manufacturing', difficulty: 'advanced', stem: 'In Toyota’s Lean philosophy, **Kaizen** refers to:', answer: 'Continuous incremental improvement involving every worker to eliminate waste (*muda*)', distractors: ['Once-a-decade factory demolition', 'Maximizing excess inventory buffers', 'Disabling quality inspection checkpoints'], explanation: 'Lean targets the 8 wastes: defects, overproduction, waiting, talent, transport, inventory, motion, over-processing.' },
    { subtopic: 'Just-in-Time (JIT)', difficulty: 'intermediate', stem: 'What is the central objective of **Just-in-Time (JIT)** production scheduling?', answer: 'Delivering components only as needed to cut work-in-process inventory and surface bottlenecks quickly', distractors: ['Hoarding six months of raw material stock', 'Producing goods strictly before customer demand exists', 'Eliminating supplier quality audits'], explanation: 'JIT minimizes holding costs and exposes quality defects early.' },
    { subtopic: 'Quality Control (SPC)', difficulty: 'expert', stem: 'On a Statistical Process Control (SPC) chart, a point plotting outside $\\pm 3\\sigma$ control limits signals:', answer: 'A special-cause assignable variation requiring immediate process investigation', distractors: ['Normal random common-cause perfection', 'Automatic proof that zero defects exist', 'The machine needs faster feed rate'], explanation: 'Points outside $3\\sigma$ indicate non-random drift (e.g. worn tool, material batch change).' },
  ],
  7: [
    { subtopic: 'Cross-Disciplinary Interfaces', difficulty: 'intermediate', stem: 'In electric vehicle (EV) development, mechanical engineers collaborate closely with **electrical engineers** chiefly on:', answer: 'Battery thermal management, structural pack crashworthiness, and drivetrain packaging', distractors: ['Writing web-browser CSS stylesheets', 'Drafting maritime tax treaties', 'Conducting soil pH crop trials'], explanation: 'EV safety and range rely on coupled thermal-structural-electrochemical engineering.' },
    { subtopic: 'Civil–Mechanical Interface', difficulty: 'intermediate', stem: 'Where do mechanical and civil engineering most directly overlap on high-rise buildings?', answer: 'Elevators, HVAC ductwork, fire-suppression pumping, and seismic base-isolation dampers', distractors: ['Concrete curing chemistry alone', 'Topographic land surveying alone', 'Urban zoning bylaw drafting'], explanation: 'Building services make structural shells habitable, safe, and energy-efficient.' },
    { subtopic: 'Biomedical Interface', difficulty: 'advanced', stem: 'Designing a titanium hip implant requires mechanical engineers to coordinate with clinicians on:', answer: 'Biocompatibility, fatigue life under cyclic gait loads, wear debris, and stress-shielding stiffness match', distractors: ['Radio broadcast frequencies', 'Bitumen road compaction curves', 'Industrial steam-boiler scaling'], explanation: 'Implant stiffness close to cortical bone prevents bone resorption.' },
  ],
  8: [
    { subtopic: 'Technology Readiness Level', difficulty: 'advanced', stem: 'On the NASA/ISO Technology Readiness Level (TRL 1–9) scale, **TRL 9** represents:', answer: 'An actual system fully proven through successful operational mission deployment', distractors: ['Basic scientific principles first observed on paper', 'An untested conceptual napkin sketch', 'A failed laboratory breadboard'], explanation: 'TRL tracks maturity from basic research (1) through prototypes (4–6) to operational proof (9).' },
    { subtopic: 'DFMA Principles', difficulty: 'expert', stem: 'Applying **Design for Manufacturing and Assembly (DFMA)** primarily aims to:', answer: 'Minimize part count, eliminate tricky fasteners, and simplify tooling to cut cost and assembly errors', distractors: ['Increase part count for visual complexity', 'Mandate exotic custom screws for every bracket', 'Hide tolerances from machine operators'], explanation: 'Up to 70% of a product’s manufacturing cost is locked in during early design.' },
    { subtopic: 'Biomimicry', difficulty: 'intermediate', stem: 'Shaping Japan’s Shinkansen bullet-train nose after a kingfisher beak to cut tunnel sonic booms exemplifies:', answer: 'Biomimicry (bio-inspired engineering innovation)', distractors: ['Obsolete trial-and-error metallurgy', 'Regulatory lobbying', 'Financial hedging'], explanation: 'Nature’s evolutionary optimizations often guide aerodynamic and structural breakthroughs.' },
  ],
  9: [
    { subtopic: 'Industrial Applications', difficulty: 'intermediate', stem: 'Which rotating mechanical device converts fluid enthalpy/pressure directly into shaft work in power plants?', answer: 'A turbine (steam, gas, or hydraulic)', distractors: ['An evaporative cooling tower', 'A static check valve', 'A thermocouple junction'], explanation: 'Turbines extract continuous shaft torque from expanding or flowing working fluids.' },
    { subtopic: 'Additive Aerospace Parts', difficulty: 'advanced', stem: 'Why do rocket engine builders increasingly 3D-print regenerative cooling nozzles in a single piece?', answer: 'It eliminates fragile brazed joints while enabling intricate internal cooling channels impossible to machine', distractors: ['It softens the metal above melting point', 'It doubles overall launch mass deliberately', 'It removes the need for pressure testing'], explanation: 'Single-piece metal AM improves reliability and heat-transfer effectiveness.' },
  ],
  10: [
    { subtopic: 'Societal Impact', difficulty: 'intermediate', stem: 'How does mechanical engineering most directly advance agricultural productivity in developing economies?', answer: 'Mechanized tillage, efficient solar irrigation pumps, cold-chain storage, and agro-processing mills', distractors: ['Restricting spare parts availability', 'Replacing clean water pipes with open ditches', 'Eliminating food preservation technology'], explanation: 'Post-harvest cold storage and mechanization slash food losses and labour drudgery.' },
    { subtopic: 'Human-Centred Ergonomics', difficulty: 'advanced', stem: 'Incorporating **anthropometric and ergonomic data** into workstation design primarily reduces:', answer: 'Musculoskeletal strain, operator fatigue, and human-error accident rates', distractors: ['Component melting points', 'Electrical resistance of copper wiring', 'Gravity on the factory floor'], explanation: 'Fitting machines to human physiology boosts both safety and sustained productivity.' },
  ],
  11: [
    { subtopic: 'Professional Ethics', difficulty: 'intermediate', stem: 'A supervisor orders a junior engineer to approve a lifting crane with hairline weld cracks to avoid a delay. The engineer must:', answer: 'Refuse to certify it, document the defect objectively, and escalate through safety/regulatory channels', distractors: ['Sign off quietly and hope no load reaches max rating', 'Delete inspection photos before auditing', 'Ask a non-technical clerk to forge the stamp'], explanation: 'Public safety, health, and welfare hold paramount precedence over employer schedule or profit.' },
    { subtopic: 'Conflict of Interest', difficulty: 'advanced', stem: 'An engineer evaluating competing pump bids discovers their spouse owns 40% of Bidder B. The ethical obligation is to:', answer: 'Disclose the conflict formally in writing and recuse oneself from bid evaluation', distractors: ['Quietly favour Bidder B to keep peace at home', 'Hide the ownership until after contract payment', 'Reject all bidders without documentation'], explanation: 'Impartiality and transparent disclosure preserve public and client trust.' },
    { subtopic: 'Whistleblowing', difficulty: 'expert', stem: 'Under professional engineering codes (COREN/NSE/ASME), when is **external whistleblowing** ethically justified?', answer: 'When an unresolved imminent threat to public safety persists after good-faith internal escalation fails', distractors: ['Whenever a minor disagreement occurs over office decor', 'To leak proprietary competitor drawings for profit', 'Before verifying any technical evidence whatsoever'], explanation: 'External disclosure is a serious last-resort duty when human lives are endangered.' },
  ],
  12: [
    { subtopic: 'GHG Emissions Scopes', difficulty: 'advanced', stem: 'Under the Greenhouse Gas Protocol, electricity purchased from the grid to run factory CNC mills is classified as:', answer: 'Scope 2 (indirect emissions from purchased energy)', distractors: ['Scope 1 (direct on-site combustion)', 'Scope 3 (upstream mining or customer end-use)', 'Zero-carbon exempt activity'], explanation: 'Scope 1 = direct fuel burn; Scope 2 = purchased electricity/steam; Scope 3 = value-chain indirect.' },
    { subtopic: 'Circular Economy', difficulty: 'intermediate', stem: 'Which hierarchy best aligns mechanical design with the **circular economy**?', answer: 'Repair, remanufacture, reuse components, then recycle materials — minimizing virgin extraction and landfill', distractors: ['Extract, make once, discard immediately after minor wear', 'Glue dissimilar plastics permanently to prevent disassembly', 'Burn all scrap metals in open pits'], explanation: 'Modular fastening enables disassembly, remanufacturing, and closed-loop recovery.' },
    { subtopic: 'Life Cycle Assessment', difficulty: 'expert', stem: 'Why can a lightweight aluminium car frame still achieve lower **lifetime** CO₂ emissions than steel despite higher smelting energy?', answer: 'Reduced vehicle mass cuts fuel/electricity consumption over hundreds of thousands of kilometres in the use phase', distractors: ['Aluminium disappears chemically after driving', 'Steel emits methane during highway cruising', 'Use-phase emissions are excluded from LCA'], explanation: 'LCA balances embodied production emissions against cumulative use-phase energy savings.' },
  ],
  13: [
    { subtopic: 'Wind Turbine Betz Limit', difficulty: 'expert', stem: 'What is the theoretical maximum fraction of kinetic energy any open-rotor wind turbine can extract (the **Betz limit**)?', answer: '$59.3\\%$ ($16/27$)', distractors: ['$100\\%$ complete air stopping', '$85.0\\%$', '$25.0\\%$'], explanation: 'Stopping wind entirely prevents air from leaving the rotor swept area; momentum theory caps $C_p \\le 16/27$.' },
    { subtopic: 'Capacity Factor', difficulty: 'advanced', stem: 'What does a solar farm’s **capacity factor** of $22\\%$ mean?', answer: 'Annual actual energy output equals $22\\%$ of what it would generate running continuously at rated peak power 24/7', distractors: ['$78\\%$ of the panels are physically broken', 'It converts $22\\%$ of photons to electrons (panel efficiency)', 'It only functions 22 days each year'], explanation: 'Capacity factor accounts for night, clouds, and curtailment — distinct from conversion efficiency.' },
    { subtopic: 'Energy Storage', difficulty: 'intermediate', stem: 'Which utility-scale mechanical energy storage method stores the largest share of global grid storage capacity?', answer: 'Pumped-storage hydropower (PSH)', distractors: ['Small handheld alkaline AA banks', 'Rubber-band torsion reels', 'Compressed spring watches'], explanation: 'PSH pumps water uphill during surplus generation and releases it through turbines at peak demand.' },
  ],
};

const COMMON_TF: TFItem[] = [
  { subtopic: 'Mechanical Engineering Principles', difficulty: 'intermediate', statement: 'Increasing a component’s Factor of Safety always decreases its weight and material cost.', isTrue: false, explanation: 'Higher FoS demands thicker sections or stronger alloys, typically raising mass and cost.' },
  { subtopic: 'Thermodynamics & Renewables', difficulty: 'advanced', statement: 'No real heat engine operating between fixed hot and cold temperatures can exceed the Carnot efficiency.', isTrue: true, explanation: 'The Second Law bounds all cyclic engines by $\\eta_{\\text{Carnot}} = 1 - T_c/T_h$.' },
  { subtopic: 'Professional Practice', difficulty: 'intermediate', statement: 'Engineers may ethically seal and sign technical drawings they did not prepare or personally review.', isTrue: false, explanation: 'Rubber-stamping unverified work violates competence and accountability clauses of engineering codes.' },
  { subtopic: 'Sustainability', difficulty: 'advanced', statement: 'Remanufacturing a worn engine block generally consumes far less energy than melting and re-casting it.', isTrue: true, explanation: 'Preserving geometric form saves the majority of embodied smelting and machining energy.' },
  { subtopic: 'Fluids & Heat', difficulty: 'intermediate', statement: 'In incompressible steady pipe flow, halving the internal diameter doubles the fluid velocity.', isTrue: false, explanation: 'Since $A \\propto d^2$, halving diameter cuts area by $4\\times$, **quadrupling** velocity ($v_2 = 4v_1$).' },
];

function buildNumericForTopic(tIdx: number) {
  return (ctx: CourseCtx, k: number): Question => {
    if (tIdx === 4) { // Applied Mechanics: Stress & Factor of Safety
      const forceKN = 20 + (k % 35) * 8;
      const areaMm2 = 150 + (k % 20) * 25;
      const stressMPa = (forceKN * 1000) / areaMm2;
      if (k % 2 === 0) {
        const { options, correctAnswer } = buildNumericOptions(stressMPa, [stressMPa * 10, stressMPa * 0.1, stressMPa * 2, stressMPa + 40], 1, 'MPa', ctx.rng);
        return makeCourseMcq(ctx, { subtopic: 'Axial Stress Calculation', difficulty: 'intermediate', stem: `An axial steel link ($A=${areaMm2}\\,\\text{mm}^2$) carries a tensile load of $${forceKN}\\,\\text{kN}$. Compute the normal stress in $\\text{MPa}$.`, options, correctAnswer, explanation: `$\\sigma = F/A = ${forceKN * 1000}/${areaMm2} = ${fmt(stressMPa, 1)}\\,\\text{MPa}$.` });
      }
      const sy = 250 + (k % 12) * 30;
      const fos = sy / stressMPa;
      return makeCourseNum(ctx, { subtopic: 'Factor of Safety Calculation', difficulty: 'advanced', stem: `A ductile bracket ($\\sigma_y=${sy}\\,\\text{MPa}$) operates under working stress $${fmt(stressMPa, 1)}\\,\\text{MPa}$. Enter its Factor of Safety (2 d.p., number only).`, correctAnswer: fmt(fos, 2), explanation: `$\\text{FoS} = \\sigma_y / \\sigma_{\\text{allow}} = ${sy}/${fmt(stressMPa, 1)} = ${fmt(fos, 2)}$.` });
    }
    if (tIdx === 5) { // Fluid & Thermal: Continuity / Reynolds / Hydrostatic
      const d1 = 0.08 + (k % 10) * 0.015;
      const d2 = d1 * 0.6;
      const v1 = 1.2 + (k % 15) * 0.35;
      const v2 = v1 * Math.pow(d1 / d2, 2);
      if (k % 2 === 0) {
        const { options, correctAnswer } = buildNumericOptions(v2, [v1 * (d1 / d2), v1, v2 * 0.5, v2 * 1.4], 2, 'm/s', ctx.rng);
        return makeCourseMcq(ctx, { subtopic: 'Continuity Equation (Pipe Reducer)', difficulty: 'advanced', stem: `Water flows at $${fmt(v1, 2)}\\,\\text{m s}^{-1}$ in a pipe of diameter $${fmt(d1 * 100, 1)}\\,\\text{cm}$ narrowing to $${fmt(d2 * 100, 1)}\\,\\text{cm}$. Find outlet velocity.`, options, correctAnswer, explanation: `$v_2 = v_1(d_1/d_2)^2 = ${fmt(v2, 2)}\\,\\text{m s}^{-1}$.` });
      }
      const h = 5 + (k % 40) * 2;
      const pKpa = (1000 * 9.81 * h) / 1000;
      return makeCourseNum(ctx, { subtopic: 'Hydrostatic Gauge Pressure', difficulty: 'intermediate', stem: `Compute gauge pressure in $\\text{kPa}$ (1 d.p., number only) at depth $${h}\\,\\text{m}$ in freshwater ($\\rho=1000\\,\\text{kg m}^{-3}$).`, correctAnswer: fmt(pKpa, 1), explanation: `$P = \\rho g h = ${fmt(pKpa, 1)}\\,\\text{kPa}$.` });
    }
    if (tIdx === 6) { // Industrial & Production: OEE = Availability × Performance × Quality
      const A = Number((0.78 + (k % 11) * 0.02).toFixed(2));
      const P = Number((0.75 + (Math.floor(k / 3) % 12) * 0.02).toFixed(2));
      const Q = Number((0.90 + (k % 9) * 0.01).toFixed(2));
      const oee = A * P * Q * 100;
      return makeCourseNum(ctx, { subtopic: 'Overall Equipment Effectiveness (OEE)', difficulty: 'expert', stem: `A CNC cell logs Availability $${(A * 100).toFixed(0)}\\%$, Performance $${(P * 100).toFixed(0)}\\%$, and Quality $${(Q * 100).toFixed(0)}\\%$. Calculate its **OEE percentage** (1 d.p., number only).`, correctAnswer: fmt(oee, 1), explanation: `$\\text{OEE} = A \\times P \\times Q = ${fmt(oee, 1)}\\%$.` });
    }
    if (tIdx === 12) { // Sustainability: CO2 emissions calculation
      const kwh = 1500 + (k % 40) * 450;
      const ef = 0.35 + (k % 9) * 0.04; // kg CO2/kWh
      const tonnes = (kwh * ef) / 1000;
      return makeCourseNum(ctx, { subtopic: 'Scope 2 Carbon Accounting', difficulty: 'advanced', stem: `A workshop consumes $${kwh}\\,\\text{kWh}$ from a grid with emission factor $${fmt(ef, 2)}\\,\\text{kg CO}_2\\,\\text{kWh}^{-1}$. Compute Scope 2 emissions in **metric tonnes CO₂** (3 d.p., number only).`, correctAnswer: fmt(tonnes, 3), explanation: `$\\text{CO}_2 = \\frac{${kwh}\\times${fmt(ef, 2)}}{1000} = ${fmt(tonnes, 3)}\\,\\text{t}$.` });
    }
    if (tIdx === 13) { // Renewable Energy: Wind Power P = 0.5 * rho * A * v^3 * Cp
      const R = 18 + (k % 25) * 2.5;
      const v = 5 + (k % 12) * 0.8;
      const cp = 0.35 + (k % 6) * 0.02;
      const A = Math.PI * R * R;
      const pKw = (0.5 * 1.225 * A * Math.pow(v, 3) * cp) / 1000;
      return makeCourseNum(ctx, { subtopic: 'Wind Turbine Power Extraction', difficulty: 'expert', stem: `A wind turbine ($R=${fmt(R, 1)}\\,\\text{m}$, $C_p=${fmt(cp, 2)}$) runs in wind speed $${fmt(v, 1)}\\,\\text{m s}^{-1}$ ($\\rho=1.225\\,\\text{kg m}^{-3}$). Compute power output in $\\text{kW}$ (1 d.p., number only).`, correctAnswer: fmt(pKw, 1), explanation: `$P = \\frac{1}{2}\\rho\\pi R^2 v^3 C_p = ${fmt(pKw, 1)}\\,\\text{kW}$.`, formula: 'P = \\tfrac{1}{2}\\rho A v^3 C_p' });
    }
    // General engineering quantitative check (efficiency, power, work) for conceptual topics
    const pin = 80 + (k % 50) * 12;
    const eff = 0.55 + (k % 20) * 0.02;
    const pout = pin * eff;
    return makeCourseNum(ctx, { subtopic: 'Engineering System Efficiency', difficulty: 'intermediate', stem: `A mechanical system receives $${pin}\\,\\text{kW}$ input power at overall efficiency $${fmt(eff * 100, 0)}\\%$ (Case #${k + 1}). Enter useful output power in $\\text{kW}$ (2 d.p., number only).`, correctAnswer: fmt(pout, 2), explanation: `$P_{\\text{out}} = \\eta P_{\\text{in}} = ${fmt(pout, 2)}\\,\\text{kW}$.` });
  };
}

function buildTopic(ctx: CourseCtx, target: number, tIdx: number): Question[] {
  const concepts = TOPIC_CONCEPTS[tIdx] || TOPIC_CONCEPTS[0];
  return fillConceptualTopic(ctx, target, concepts, COMMON_TF, buildNumericForTopic(tIdx));
}

let cached: Question[] | null = null;
export function getMee101QuestionBank(): Question[] {
  if (!cached) cached = buildCourseBank('mee-101', 'mee101', 20260601, TOPICS, buildTopic);
  return cached;
}
