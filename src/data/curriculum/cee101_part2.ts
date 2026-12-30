import type { CurriculumTopic } from './types';

export const CEE101_TOPICS_PART2: CurriculumTopic[] = [
  {
    id: 'cee101-t07',
    courseId: 'cee-101',
    courseCode: 'CEE 101',
    orderIndex: 7,
    title: 'Soil and Foundation Engineering',
    coverageStatus: 'full_note_generated',
    coverageNote: 'Complete textbook note covering all 9 soil mechanics and foundation engineering sub-topics.',
    estimatedMinutes: 60,
    slideRefs: [],
    objectives: [
      'Trace the geological origin, formation, and engineering classification of soils.',
      'Compute key soil phase relationships: void ratio, porosity, water content, degree of saturation, bulk/dry density, and submerged unit weight.',
      'Explain Darcy’s law of soil permeability, Proctor compaction, optimum moisture content, and shear/bearing capacity fundamentals.',
      'Select appropriate shallow or deep foundation types based on soil profile, structural load, and groundwater conditions.',
    ],
    fullNoteMarkdown: `## 1. Introduction to Soil Mechanics
**Soil mechanics** — formalised by **Karl Terzaghi (1925)**, the *father of modern soil mechanics* — applies physics, mechanics, and hydraulics to predict how soil behaves under structural loads and water flow. Unlike steel or concrete (manufactured to tight specifications), **soil is a natural, heterogeneous, particulate, three-phase material** consisting of **solid mineral grains**, **water**, and **air**.

Because soil transfers loads through grain-to-grain contact, **Terzaghi’s Effective Stress Principle** governs strength and deformation:
$$\\sigma' = \\sigma - u$$
where $\\sigma$ = total stress, $u$ = pore-water pressure, and $\\sigma'$ = **effective stress** (the stress actually carried by the soil skeleton).

## 2. Origin and Formation of Soils
Soils originate from the **weathering of parent rocks** via:
- **Physical (Mechanical) Weathering:** thermal expansion/contraction, frost wedging, abrasion by rivers/wind/glaciers — produces **coarse-grained soils** (gravels, sands) with same mineralogy as parent rock.
- **Chemical Weathering:** oxidation, hydration, carbonation, hydrolysis — produces **fine-grained clay minerals** (kaolinite, illite, montmorillonite) and tropical **laterites**.
- **By Transport:**
  - *Residual soils:* remain directly over parent rock (common Nigerian **lateritic soils**).
  - *Transported soils:* **Alluvial** (rivers), **Aeolian** (wind — loess/dunes), **Marine/Estuarine** (coasts/Lagos soft clays), **Colluvial** (gravity/talus), **Glacial** (ice).

## 3. Classification of Soils
Engineers classify soils primarily by **particle size** and **plasticity** (USCS / BSCS / AASHTO):
| Soil Group | Particle Size | Key Behaviour |
| :--- | :--- | :--- |
| **Gravel** | $2\\text{–}60\\text{ mm}$ *(or $4.75\\text{–}75\\text{ mm}$)* | Non-cohesive, free-draining, high strength |
| **Sand** | $0.06\\text{–}2\\text{ mm}$ *(or $0.075\\text{–}4.75\\text{ mm}$)* | Non-cohesive, permeable, compacts by vibration |
| **Silt** | $0.002\\text{–}0.06\\text{ mm}$ | Low plasticity, high capillarity, frost/erosion susceptible |
| **Clay** | $< 0.002\\text{ mm}$ | Cohesive, plastic, **very low permeability**, long-term consolidation & shrink–swell (*montmorillonite* expansive!) |

- **Coarse-grained soils** classified by **sieve analysis** ($C_u = D_{60}/D_{10}$, $C_c = D_{30}^2 / (D_{10} D_{60})$ — well-graded vs poorly graded).
- **Fine-grained soils** classified by **Atterberg Consistency Limits** on the Casagrande plasticity chart:
  - *Liquid Limit ($LL$)*, *Plastic Limit ($PL$)*, *Shrinkage Limit ($SL$)*
  - **Plasticity Index:** $PI = LL - PL$.

## 4. Physical Properties of Soils (Phase Relationships)
- **Water (Moisture) Content ($w$):** $w = \\frac{W_w}{W_s} \\times 100\\%$
- **Void Ratio ($e$):** $e = \\frac{V_v}{V_s}$ *(can exceed 1.0!)*
- **Porosity ($n$):** $n = \\frac{V_v}{V} = \\frac{e}{1 + e}$ *(always $0 < n < 1$)*
- **Degree of Saturation ($S_r$):** $S_r = \\frac{V_w}{V_v} \\times 100\\%$ ($S_r = 0\\%$ dry, $100\\%$ saturated)
- **Fundamental Phase Identity:**
  $$S_r \\cdot e = w \\cdot G_s$$
- **Unit Weights:** bulk $\\gamma = W/V$, dry $\\gamma_d = \\frac{\\gamma}{1 + w}$, submerged/buoyant $\\gamma' = \\gamma_{\\text{sat}} - \\gamma_w$ (where $\\gamma_w = 9.81\\text{ kN/m}^3$).

## 5. Soil Permeability
**Permeability ($k$)** measures how easily water flows through interconnected soil voids. Governed by **Darcy’s Law** (laminar flow):
$$q = k \\cdot i \\cdot A, \\qquad v = k \\cdot i, \\qquad i = \\frac{\\Delta h}{L}$$
- Typical values: **Gravels** ($10^{-2}\\text{–}1\\text{ m/s}$), **Sands** ($10^{-5}\\text{–}10^{-2}\\text{ m/s}$), **Silts** ($10^{-8}\\text{–}10^{-5}\\text{ m/s}$), **Clays** ($<10^{-8}\\text{ m/s}$ — virtually impermeable, used as landfill/dam clay liners!).
- Measured by **Constant-Head Test** (coarse soils) and **Falling-Head Test** (fine-grained soils).

## 6. Soil Compaction
**Compaction** is the *mechanical densification* of soil by **expelling air** (not water!) using rolling, tamping, or vibration. *(Contrast with **consolidation**, which is the slow expulsion of **water** from saturated clay under sustained load.)*
- **Benefits:** increases shear strength & bearing capacity, lowers permeability, minimises future settlement.
- **Proctor Compaction Curve** ($\gamma_d$ vs $w$): peaks at **Maximum Dry Density (MDD)** and **Optimum Moisture Content (OMC)**. Below OMC = friction resists packing; above OMC = excess water occupies void space, lowering dry density.
- **Field Equipment:** Sheepsfoot rollers (cohesive clays), Smooth-wheel & Vibratory rollers (sands/gravels/road sub-bases), Pneumatic-tyred rollers (finishing asphalt/soils). Quality checked by **Sand Replacement Test** or **Nuclear Density Gauge**.

## 7. Bearing Capacity of Soil
**Ultimate bearing capacity ($q_u$)** is the maximum load per unit area the soil can sustain before shear failure. **Allowable bearing capacity ($q_a$)** applies a Factor of Safety (typically $\\text{FoS} = 2.5\\text{–}3.0$):
$$q_a = \\frac{q_u}{\\text{FoS}} \\qquad \\text{or net allowable } q_{na} = \\frac{q_u - \\gamma D_f}{\\text{FoS}}$$
*(Terzaghi’s classic shallow strip-footing equation: $q_u = c N_c + q N_q + 0.5\\gamma B N_\\gamma$ where $c$ = cohesion, $q = \\gamma D_f$ = overburden, $B$ = footing width.)*
- Measured/estimated via **Standard Penetration Test (SPT)**, **Cone Penetration Test (CPT)**, **Plate Load Test**, and lab triaxial/direct-shear tests.

## 8. Types of Foundations & 9. Shallow vs Deep Foundations
| Criterion | **Shallow Foundations ($D_f \\le B$)** | **Deep Foundations ($D_f > B$)** |
| :--- | :--- | :--- |
| **When Used** | Competent soil near surface; moderate structural loads | Weak/compressible top layers (e.g., Lagos soft clay/swamp), very heavy loads, scour/uplift |
| **Common Types** | **Pad (isolated)**, **Strip** (wall), **Combined**, **Strap**, **Raft / Mat** (covers whole building) | **Driven piles** (timber, precast RC, steel H/pipe), **Bored/cast-in-situ RC piles**, **Piers / Caissons / Wells** |
| **Load Transfer** | Primarily bearing at base $D_f$ | **End-bearing** on hard stratum + **Shaft/skin friction** along pile length ($Q_u = Q_b + Q_s$) |
| **Cost & Equipment** | Economical; simple excavation | Higher cost; requires piling rigs, hammers, drilling mud, integrity tests |`,
    keyEquations: [
      { label: 'Terzaghi Effective Stress', expression: "\\sigma' = \\sigma - u", note: 'Rising groundwater raises u, lowering effective stress σ′ and weakening soil!' },
      { label: 'Soil Phase Identity', expression: 'S_r e = w G_s, \\qquad n = \\frac{e}{1 + e}, \\qquad \\gamma_d = \\frac{\\gamma}{1 + w}', note: 'Use consistent decimal form for Sr and w when plugging into Sr·e = w·Gs.' },
      { label: 'Darcy’s Law of Permeability', expression: 'q = k i A = k \\left(\\frac{\\Delta h}{L}\\right) A', note: 'q = discharge (m³/s), k = hydraulic conductivity (m/s), i = hydraulic gradient.' },
      { label: 'Safe / Allowable Bearing Capacity', expression: 'q_a = \\frac{q_u}{\\text{FoS}}, \\qquad A_{\\text{footing}} \\ge \\frac{P}{q_a}', note: 'Minimum footing area equals column service load divided by allowable soil bearing pressure.' },
    ],
    examTips: [
      'Always distinguish **Compaction** (rapid, mechanical, expels **air**, unsaturated soil) from **Consolidation** (slow, static load, expels **water**, saturated clay).',
      'Remember **Constant-Head** permeability test is for **coarse soils (sand/gravel)**; **Falling-Head** is for **fine soils (silt/clay)**.',
      'In **pile capacity** questions, add both components: $Q_{\\text{ult}} = Q_{\\text{end-bearing}} + Q_{\\text{skin friction}}$, then divide by FoS.',
    ],
  },
  {
    id: 'cee101-t08',
    courseId: 'cee-101',
    courseCode: 'CEE 101',
    orderIndex: 8,
    title: 'Water Resources and Environmental Engineering',
    coverageStatus: 'full_note_generated',
    coverageNote: 'Complete textbook note covering all 10 water resources and environmental engineering sub-topics.',
    estimatedMinutes: 65,
    slideRefs: [],
    objectives: [
      'Describe the hydrological cycle, surface/groundwater sources, and municipal water supply distribution networks.',
      'Sequence conventional potable water treatment and wastewater treatment unit processes.',
      'Explain urban drainage, Rational Method runoff estimation, flood control strategies, and dam/reservoir classifications.',
      'Identify major air/water/soil pollution controls and integrated solid waste management hierarchies.',
    ],
    fullNoteMarkdown: `## 1. Introduction to Water Resources Engineering
Water resources engineering manages the **hydrological cycle** (evaporation, transpiration, condensation, precipitation, infiltration, runoff, groundwater recharge) to secure reliable water supply while mitigating extremes (**floods and droughts**). Key balance equation over a catchment:
$$P = R + ET + I + \\Delta S$$
($P$ = precipitation, $R$ = surface runoff, $ET$ = evapotranspiration, $I$ = deep infiltration, $\\Delta S$ = change in storage).

## 2. Sources of Water
- **Rainwater:** collected via roof catchment & cisterns (soft, low minerals; needs first-flush diverter & disinfection).
- **Surface Water:** rivers, lakes, streams, impounding reservoirs — **high yield** for cities, but **variable turbidity, pathogens, and algae** requiring full treatment.
- **Groundwater:** unconfined/confined aquifers tapped by boreholes, wells, and springs — naturally **filtered, low turbidity, steady temperature**, though may contain excess **iron, manganese, hardness, or fluoride**.
- **Desalination / Reclaimed Water:** reverse osmosis (RO) for arid/coastal regions.

## 3. Water Supply Systems
Components from source to consumer tap:
**Intake / Borehole** $\\to$ **Pumping / Raw Water Main** $\\to$ **Treatment Plant (WTP)** $\\to$ **Clear-Water Tank / Elevated Service Reservoir** (maintains gravity head & fire/peak reserve!) $\\to$ **Distribution Network**:
- *Dead-End (Tree) System:* cheap, simple, suitable for irregular towns — **drawback:** stagnant water at dead ends; single break cuts off downstream users.
- *Grid-Iron / Ring / Looped System:* interconnected pipes — **superior:** continuous flow, balanced pressure, isolates bursts cleanly.

## 4. Potable Water Treatment Processes (Conventional Sequence)
1. **Screening:** coarse/fine bar screens remove floating debris, sticks, and fish.
2. **Aeration:** exposes water to air to remove dissolved gases ($\\text{H}_2\\text{S}, \\text{CO}_2$) and oxidise iron/manganese.
3. **Coagulation & Flocculation:** adding **alum** ($\\text{Al}_2(\\text{SO}_4)_3$) or ferric salts destabilises charged colloidal particles (rapid mix) $\\to$ gentle stirring merges them into heavy **flocs**.
4. **Sedimentation (Clarification):** slow flow allows flocs to settle under gravity as sludge.
5. **Filtration:** water passes through **Rapid Sand Filters** (or Slow Sand Filters) removing residual fine particles and cysts.
6. **Disinfection:** kills remaining pathogens — **Chlorination** (cheap, leaves protective **residual chlorine**!), UV radiation, or ozonation.
7. **Storage & pH Adjustment:** lime/soda ash prevents pipe corrosion before distribution.

## 5. Wastewater Collection and Treatment
- **Collection:** **Separate sewers** (sanitary wastewater isolated from stormwater — modern best practice!) vs **Combined sewers** (risks overflow during heavy rain).
- **Wastewater Strength Indicators:** **BOD₅** (5-day Biochemical Oxygen Demand — biodegradable organic load), **COD** (Chemical Oxygen Demand), **TSS** (Total Suspended Solids), pH, pathogens, N & P nutrients.
- **Treatment Stages:**
  - *Preliminary:* screens + **grit chamber** (removes sand protecting pumps).
  - *Primary:* gravity sedimentation tank (removes ~50–60% TSS and ~30% BOD).
  - *Secondary (Biological):* microbes oxidise dissolved organics — **Activated Sludge Process**, **Trickling Filters**, **Waste Stabilisation Ponds** (very effective in warm tropical climates like Nigeria!).
  - *Tertiary (Advanced):* nutrient removal (N, P against **eutrophication**), membrane filtration, disinfection before river discharge or reuse.
  - *Sludge Handling:* thickening $\\to$ **anaerobic digestion** (produces **biogas/methane!**) $\\to$ dewatering $\\to$ biosolids/compost.

## 6. Drainage Systems
Collect and safely convey surface/subsurface stormwater away from roads, buildings, and farmlands:
- **Surface Drainage:** street gutters, side ditches, lined rectangular/trapezoidal open channels, swales, **culverts**, storm sewers.
- **Subsurface Drainage:** perforated French/under-drains lowering high water tables below road subgrades and foundations.
- **Rational Method (Peak Runoff for Small Catchments):**
  $$Q = 0.278 \\cdot C \\cdot I \\cdot A$$
  ($Q$ in $\\text{m}^3/\\text{s}$, $C$ = dimensionless runoff coefficient, $I$ = rainfall intensity in $\\text{mm/hr}$, $A$ = catchment area in $\\text{km}^2$.) *(In consistent SI units: $Q = C \\cdot i \\cdot A$.)*

## 7. Flood Control and Management
- **Structural Measures:** **levees/dykes**, **floodwalls**, **retention/detention dams**, channelisation/widening, bypass relief channels, **pumped drainage**, permeable pavements / **SuDS (Sustainable Drainage Systems)**.
- **Non-Structural Measures:** **floodplain zoning** (banning building in natural floodways!), early-warning telemetry, afforestation/watershed protection, flood insurance, solid-waste enforcement so drains stay unblocked!

## 8. Dams and Reservoirs
- **By Material & Structural Action:**
  - *Gravity Dam (concrete/masonry):* resists water thrust by sheer self-weight.
  - *Arch Dam (concrete):* curved upstream; transfers load laterally to **narrow steep rock canyons** (very economical in concrete!).
  - *Buttress Dam:* sloping watertight deck supported by triangular piers.
  - *Embankment Dam (earthfill / rockfill):* uses local soil/rock with impervious clay core (**Kainji** has earth + concrete gravity sections; **Shiroro, Jebba**!).
- **Hydrostatic Force on Vertical Dam Face:** $F = \\frac{1}{2}\\gamma_w H^2 b$ acting at $H/3$ above the base!
- **Essential Appurtenances:** **Spillway** (safely passes extreme floods so earth dams never **overtop**!), outlet works/penstocks, stilling basin (energy dissipation), cut-off wall.

## 9. Environmental Pollution and Control
- **Water Pollution:** sewage, industrial effluent, agricultural fertiliser runoff (**eutrophication**), oil spills, heavy metals — controlled by effluent standards (**NESREA** in Nigeria), zero-liquid discharge, and treatment.
- **Air Pollution:** $\\text{PM}_{2.5}/\\text{PM}_{10}$, $\\text{SO}_x$, $\\text{NO}_x$, CO, VOCs — controlled by electrostatic precipitators, baghouse filters, wet scrubbers, catalytic converters, clean fuels.
- **Noise & Soil Pollution:** acoustic barriers, zoning, remediation/bioremediation, bunded fuel storage.
- **ESIA (Environmental & Social Impact Assessment):** mandatory pre-project screening evaluating air, water, biodiversity, resettlement, and mitigation plans before approval.

## 10. Solid Waste Management
Follows the **Integrated Waste Management Hierarchy** *(most preferred $\\to$ least preferred)*:
1. **Source Reduction (Prevent)** $\\to$ 2. **Reuse** $\\to$ 3. **Recycle & Compost** $\\to$ 4. **Energy Recovery** (waste-to-energy incineration, anaerobic biogas) $\\to$ 5. **Sanitary Landfilling** *(bottom clay + HDPE geomembrane liner, **leachate** collection & treatment, **methane** gas venting/capture, daily soil cover — strictly superior to illegal open dumping!)*.`,
    keyEquations: [
      { label: 'Water Balance Equation', expression: 'P = R + ET + I + \\Delta S', note: 'Fundamental catchment conservation of water mass.' },
      { label: 'Rational Method (Peak Runoff)', expression: 'Q = 0.278\\,C\\,I\\,A', note: 'Q (m³/s), C (runoff coeff. 0–1), I (mm/hr), A (km²). Asphalt has C ≈ 0.85–0.95; grass ≈ 0.15–0.25.' },
      { label: 'Hydrostatic Thrust on Dam Wall', expression: 'F = \\frac{1}{2}\\,\\gamma_w H^2 b \\quad \\text{at } \\bar{y} = \\frac{H}{3}\\text{ above base}', note: 'Force scales quadratically with water depth H!' },
      { label: 'Per-Capita Water Demand', expression: 'Q_{\\text{day}} = \\text{Population} \\times q_{\\text{per capita}}', note: 'Multiply average daily demand by peak-day factor (~1.5–1.8) for design capacity.' },
    ],
    examTips: [
      'Memorise the exact **potable water treatment order**: Screening → Aeration → Coagulation/Flocculation → Sedimentation → Filtration → Disinfection → Storage.',
      'Know the **two advantages of chlorine**: high pathogen kill AND a persistent **protective residual** inside distribution pipes (UV/ozone leave no residual).',
      'Watch **Arch dam vs Gravity dam**: Arch dams need **narrow, strong rock gorges**; Gravity/Embankment dams suit wide valleys.',
    ],
  },
  {
    id: 'cee101-t09',
    courseId: 'cee-101',
    courseCode: 'CEE 101',
    orderIndex: 9,
    title: 'Transportation Engineering',
    coverageStatus: 'full_note_generated',
    coverageNote: 'Complete textbook note covering all 10 transportation engineering sub-topics including geometric design, traffic, pavement, rail, airport, and bridges.',
    estimatedMinutes: 65,
    slideRefs: [],
    objectives: [
      'Compare major transportation modes across speed, capacity, energy efficiency, flexibility, and cost.',
      'Classify roads functionally and compute stopping sight distance, superelevation, and basic traffic flow parameters (q = k·v).',
      'Contrast flexible asphalt pavements and rigid concrete pavements and name essential layer functions.',
      'Outline fundamental principles of railway, airport, and bridge engineering.',
    ],
    fullNoteMarkdown: `## 1. Introduction to Transportation Engineering
Transportation engineering applies science, technology, and economics to plan, design, build, operate, and manage facilities providing **safe, rapid, comfortable, economical, and environmentally sustainable movement** of people and goods.

## 2. Types (Modes) of Transportation Systems
| Mode | Strengths | Limitations | Typical Use |
| :--- | :--- | :--- | :--- |
| **Road / Highway** | Door-to-door flexibility, high network coverage | Higher accident rate, congestion, lower bulk efficiency | Short–medium passenger & freight |
| **Railways** | Huge bulk/commuter capacity, low energy per tonne-km | Fixed track, high initial capital cost | Heavy freight, intercity/metro transit |
| **Waterways / Maritime** | Lowest cost per tonne-km for bulk cargo | Slowest speed, port-limited access | International trade, oil, containers |
| **Airways** | Fastest speed over long distances | Highest cost, high carbon intensity, strict weather limits | Long-haul passengers, urgent freight |
| **Pipelines** | Continuous 24/7 safe transfer, weather-proof | Single commodity (liquids/gases) | Crude oil, refined fuel, natural gas, water |

## 3. Highway Development
In Nigeria and globally, highway planning progresses from **economic corridor selection** $\\to$ **reconnaissance & topographic surveys** $\\to$ **traffic demand forecasting** $\\to$ **environmental appraisal** $\\to$ **geometric & pavement design** $\\to$ **staged construction & asset maintenance**. Major Nigerian corridors include **Trunk A (Federal)** roads (e.g., Lagos–Ibadan, Benin–Ore, Abuja–Kaduna–Kano), **Trunk B (State)**, and **Trunk C (Local Government)** feeder roads.

## 4. Road Classification (Functional Hierarchy)
1. **Expressways / Freeways / Motorways:** highest mobility, full access control, grade-separated interchanges, divided carriageways, no pedestrians/stops.
2. **Arterial Roads:** high-speed inter-district/regional traffic, limited side access.
3. **Collector Roads:** link local streets to arterials (balance mobility & access).
4. **Local / Access Streets:** lowest speed, direct property access, pedestrian priority.
*(Inverse relationship: **Mobility $\\uparrow$ $\\iff$ Access $\\downarrow$**!)*

## 5. Road Geometric Design
Designs the visible **3D physical layout** of the road for a chosen **Design Speed ($V$)**:
- **Cross-Section Elements:** carriageway/lane width ($3.5\\text{–}3.75\\text{ m}$), **camber/crossfall** (~2–2.5% to shed rainwater!), shoulders, median, kerbs, side drains, right-of-way (ROW).
- **Stopping Sight Distance (SSD):** minimum distance a driver needs to spot an obstacle and brake safely to a stop:
  $$\\text{SSD} = v t_r + \\frac{v^2}{2 g (f \\pm G)}$$
  ($v$ in $\\text{m/s}$, $t_r \\approx 2.0\\text{–}2.5\\text{ s}$ perception-reaction time, $f \\approx 0.35$ longitudinal friction, $G$ = longitudinal grade: $+$ uphill, $-$ downhill).
- **Horizontal Alignment:** straight tangents, circular curves, **transition/spiral curves**, and **superelevation ($e$)** (banking outer edge upward to counter centrifugal force):
  $$e + f = \\frac{v^2}{g R} = \\frac{V^2}{127 R} \\quad (V\\text{ in km/h},\\; R\\text{ in m})$$
- **Vertical Alignment:** gradients, **summit (crest) curves** (governed by sight distance), and **sag (valley) curves** (governed by headlight sight distance & comfort).

## 6. Traffic Flow and Traffic Management
Fundamental macroscopic traffic-flow equation linking **Flow $q$** (veh/h), **Density $k$** (veh/km), and **Space-Mean Speed $v$** (km/h):
$$q = k \\cdot v$$
- **Level of Service (LOS):** qualitative grade from **A** (free flow) to **F** (forced breakdown/gridlock).
- **Traffic Management Tools:** channelisation, roundabouts, coordinated signal phasing, one-way pairs, speed humps/calming, dedicated BRT lanes, parking control, road markings & signage, ITS cameras.
- **PCU (Passenger Car Unit):** converts mixed traffic (bikes, cars, buses, trailers) into equivalent cars for junction/capacity design.

## 7. Pavement Materials (Flexible vs Rigid)
| Feature | **Flexible Pavement (Asphalt)** | **Rigid Pavement (Concrete Slab)** |
| :--- | :--- | :--- |
| **Layers (top → bottom)** | Surface/Wearing course (HMA) $\\to$ Binder course $\\to$ Base course (crushed stone) $\\to$ Sub-base (laterite/granular) $\\to$ Compacted **Subgrade** | **Reinforced/Plain Concrete Slab** $\\to$ Sub-base (optional lean concrete) $\\to$ **Subgrade** |
| **Load Distribution** | Grain-to-grain spreading wider with depth (low flexural stiffness) | Slab bending spreads load over wide area (**high modulus**) |
| **Initial Cost vs Life** | Lower upfront cost; ~10–15 yr overlay cycle | Higher upfront cost; ~30–40 yr service life |
| **Joints & Repair** | Seamless; easy patching | Needs expansion/contraction joints; harder utility cuts |

## 8. Railway Engineering
- **Components:** steel **rails** (I-profile transferring wheel load), **sleepers/ties** (concrete/timber/steel holding gauge), **ballast** (crushed angular stone draining water & distributing load), **sub-ballast/formation**.
- **Standard Gauge:** **1,435 mm** (used in new Nigerian lines e.g. Lagos–Ibadan, Abuja–Kaduna; legacy colonial gauge = **1,067 mm** *Cape gauge*).
- Key features: **low rolling resistance** enables massive trains, **gentle ruling gradients** ($\le 1\text{–}2\%$), wide horizontal curve radii, **cant** (superelevation).

## 9. Airport Engineering
- **Airside:** **Runway** (oriented along **prevailing wind** — wind-rose diagram!), **Taxiways**, **Apron** (parking/boarding/refuelling), **Hangar**, navigation aids (ILS, beacon).
- **Landside:** Terminal building, baggage handling, customs/security, parking, multimodal access roads.
- Runway length adjusted for **aircraft design mass, elevation/altitude, ambient temperature, and longitudinal slope**.

## 10. Bridge Engineering
Structures carrying roads, railways, or pedestrians over obstacles (rivers, valleys, roads):
- **Substructure:** **Abutments** (end supports holding earth approaches), **Piers** (intermediate supports), bearings, foundations/piles/caissons.
- **Superstructure:** deck slab, girders/beams, trusses, arches, cables.
- **Common Types:** Beam/Girder, Box-Girder, Truss, **Arch**, **Suspension** (longest spans, e.g., >1000 m), **Cable-Stayed** (e.g., **Lekki–Ikoyi Link Bridge, Lagos**). Selection depends on span length, navigation clearance, soil condition, scour depth, and cost.`,
    keyEquations: [
      { label: 'Fundamental Traffic Flow', expression: 'q = k \\cdot v', note: 'q = flow (veh/h), k = density (veh/km), v = space-mean speed (km/h).' },
      { label: 'Stopping Sight Distance (SSD)', expression: '\\text{SSD} = v t_r + \\frac{v^2}{2g(f \\pm G)}', note: 'Convert speed V (km/h) to v (m/s) by dividing by 3.6!' },
      { label: 'Superelevation Formula', expression: 'e + f = \\frac{V^2}{127 R}', note: 'V in km/h, R in metres, e = superelevation (decimal), f = transverse friction (~0.15).' },
    ],
    examTips: [
      'Always convert **km/h to m/s by dividing by 3.6** before plugging speed into SSD!',
      'Memorise **Standard Rail Gauge = 1,435 mm** vs Nigerian legacy **Cape Gauge = 1,067 mm**.',
      'Understand the core pavement difference: **Flexible = layered load dispersion via grain-to-grain contact**; **Rigid = slab bending action**.',
    ],
  },
  {
    id: 'cee101-t10',
    courseId: 'cee-101',
    courseCode: 'CEE 101',
    orderIndex: 10,
    title: 'Construction Management',
    coverageStatus: 'full_note_generated',
    coverageNote: 'Complete textbook note covering all 9 construction management sub-topics including CPM, estimating, contracts, safety, and sustainability.',
    estimatedMinutes: 60,
    slideRefs: [],
    objectives: [
      'Apply core construction management principles across the classic Iron Triangle (time, cost, quality) plus safety and sustainability.',
      'Construct basic schedules using Bar/Gantt charts, CPM/PERT networks, critical paths, and float.',
      'Distinguish estimation methods, contract types, site layout principles, heavy machinery, HSE controls, EVM monitoring, and sustainable construction.',
    ],
    fullNoteMarkdown: `## 1. Principles of Construction Management
Construction management plans, organises, staffs, directs, coordinates, and controls resources — the **5 Ms**: *Men (labour), Materials, Machines (plant), Money (finance), and Methods* — to achieve the **Iron Triangle** of **Time, Cost, and Quality**, expanded today to include **Health/Safety (HSE)** and **Sustainability**.

Project lifecycle: **Initiation / Brief** $\\to$ **Design & Feasibility** $\\to$ **Tendering & Procurement** $\\to$ **Construction & Commissioning** $\\to$ **Defects Liability / Handover** $\\to$ **Operation & Maintenance**.

## 2. Construction Planning and Scheduling
- **Work Breakdown Structure (WBS):** splits a project hierarchically into manageable work packages/activities.
- **Gantt / Bar Chart:** visual timeline showing start/finish dates and overlaps — intuitive for crews, weak at showing logical dependencies.
- **Critical Path Method (CPM):** activity network computing **Early Start/Finish (ES/EF)**, **Late Start/Finish (LS/LF)**, and **Total Float ($TF = LS - ES = LF - EF$)**:
  - **Critical Path:** the **longest duration path** through the network — activities with **zero float ($TF = 0$)**. Delaying *any* critical activity delays the entire project!
- **PERT (Program Evaluation & Review Technique):** probabilistic scheduling for uncertain durations:
  $$t_e = \\frac{t_o + 4 t_m + t_p}{6}, \\qquad \\sigma = \\frac{t_p - t_o}{6}$$
  ($t_o$ = optimistic, $t_m$ = most likely, $t_p$ = pessimistic).

## 3. Project Estimation and Costing
- **Approximate / Preliminary Estimates:** prepared during feasibility (per $\\text{m}^2$ plinth area, per $\\text{m}^3$ cubic content, per unit e.g. hospital bed / km of road).
- **Detailed Estimate (Bill of Quantities, BOQ):** exact **taking-off** from working drawings using standard measurement rules (SMM/BESMM): quantities × unit rate (labour + material + plant + overheads + profit).
- **Key Cost Components:** *Direct costs* (materials, labour, plant, subcontractors), *Indirect/Overheads* (site offices, insurance, supervision, utilities), *Contingency* (~5–10%), *Profit margin*, and **Retention** (typically 5% held until end of Defects Liability Period).

## 4. Construction Contracts
Legally binding agreements allocating **risk, price, and responsibility** between Client (Employer), Engineer/Consultant, and Contractor (e.g., **FIDIC Red/Yellow/Silver Books**, JCT, NEC):
| Contract Type | How Contractor Is Paid | Risk Allocation | Best Used When |
| :--- | :--- | :--- | :--- |
| **Lump-Sum (Fixed Price)** | Single agreed total sum | High risk on **Contractor** | Design is 100% complete & scope stable |
| **Unit-Rate / BOQ (Admeasurement)** | Measured actual quantities × tendered unit rates | Shared risk | Roads, earthworks, pipelines (quantities may shift) |
| **Cost-Plus (Reimbursable)** | Actual audited cost + fixed fee or % | High risk on **Client** | Urgent, emergency, or poorly defined scope |
| **Design–Build (DB) / Turnkey** | One firm designs & builds | Single-point responsibility | Fast-track delivery |
| **BOT / PPP** | Private firm builds, operates for concession, transfers back | Private financing risk | Toll bridges, deep-sea ports, power plants |

## 5. Site Organisation and Management
Good **site layout** cuts wasted haulage, theft, and accidents:
- Clear **hoarding/fencing**, controlled gate, site office, first-aid room, welfare toilets/canteen.
- Material laydown yards near crane reach; dry weatherproof **cement store** (raised wooden pallets, FIFO rotation!).
- Segregated **pedestrian walkways vs plant haul routes**, designated waste skips, concrete batching area, temporary water/power, fire assembly point.

## 6. Construction Equipment and Machinery
- **Earthmoving:** **Excavators** (trenching/digging), **Bulldozers** (clearing/pushing short distances), **Scrapers** (cut-haul-spread), **Motor Graders** (fine levelling road crowns), **Dump Trucks/Tippers**.
- **Compaction:** Smooth-wheel, Vibratory, Sheepsfoot, Pneumatic rollers, plate compactors.
- **Concrete Plant:** Batching plants, transit mixer trucks, **concrete pumps**, poker/needle vibrators.
- **Lifting:** **Tower cranes** (high-rises), mobile telescopic cranes, hoists, forklifts.
- **Piling & Pavement:** Piling rigs, asphalt pavers, bitumen sprayers, milling machines.

## 7. Health and Safety in Construction (HSE)
Construction carries high fatal risks (**falls from height, struck-by objects, trench collapse, electrocution, confined spaces, machinery**). Apply the **Hierarchy of Hazard Controls** *(most effective $\\to$ least effective)*:
1. **Elimination** $\\to$ 2. **Substitution** $\\to$ 3. **Engineering Controls** (guardrails, trench shoring, scaffolding toe-boards) $\\to$ 4. **Administrative Controls** (permits-to-work, toolbox talks, RAMS, safety signage) $\\to$ 5. **PPE** *(last line of defence: hard hats, hi-vis vests, steel-toe boots, safety glasses, harnesses, ear protection)*.

## 8. Project Monitoring and Control
Compares **actual site progress** against **baseline plan** via weekly inspections, S-curves, site diaries, and **Earned Value Management (EVM)**:
- **Planned Value (PV)**, **Earned Value (EV)**, **Actual Cost (AC)**
- **Cost Variance:** $CV = EV - AC$ (negative = over budget!)
- **Schedule Variance:** $SV = EV - PV$ (negative = behind schedule!)
- **Indices:** $CPI = EV/AC$ ($<1$ over budget) and $SPI = EV/PV$ ($<1$ behind schedule).
*(Also track QA/QC cube tests, RFIs, variation orders, and delay logs.)*

## 9. Sustainable Construction (Green Building)
Reduces resource depletion, **embodied carbon** (~8% of global $\\text{CO}_2$ comes from cement alone!), waste, and lifecycle operating energy:
- **Low-Carbon Materials:** blended cements (fly ash/GGBS/calcined clay LC3), recycled concrete aggregates, sustainably certified timber, interlocking laterite blocks.
- **Passive Design:** building orientation, solar shading, natural cross-ventilation, daylighting, rainwater harvesting, greywater reuse, solar PV integration.
- **Frameworks:** **LEED**, **BREEAM**, **EDGE** (popular in Africa/Nigeria), ISO 14001 environmental management, circular deconstruction.`,
    keyEquations: [
      { label: 'PERT Expected Duration', expression: 't_e = \\frac{t_o + 4 t_m + t_p}{6}, \\qquad \\sigma = \\frac{t_p - t_o}{6}', note: 'Most likely time t_m carries 4× weight.' },
      { label: 'Total Float & Critical Path', expression: 'TF = LS - ES = LF - EF \\quad (\\text{Critical: } TF = 0)', note: 'Longest duration path through a CPM network determines minimum project duration.' },
      { label: 'Earned Value Indices (EVM)', expression: 'CPI = \\frac{EV}{AC}, \\qquad SPI = \\frac{EV}{PV}', note: 'Index > 1.0 is favourable (under budget / ahead of schedule); < 1.0 signals trouble.' },
    ],
    examTips: [
      'Classic MCQ trap: the **Critical Path** is the **LONGEST** path through the network (NOT the shortest!) — because every parallel path must finish before the project ends.',
      'In **Hierarchy of Hazard Controls**, **PPE is always the LAST resort**, never the first!',
      'Memorise **CPI = EV/AC** and **SPI = EV/PV**: remember **EV always goes on top**!',
    ],
  },
  {
    id: 'cee101-t11',
    courseId: 'cee-101',
    courseCode: 'CEE 101',
    orderIndex: 11,
    title: 'Professional Practice',
    coverageStatus: 'full_note_generated',
    coverageNote: 'Comprehensive textbook note covering NSE, COREN, NICE, international bodies, licensing, ethics, career pathways, government/industry/academia roles, and allied professionals.',
    estimatedMinutes: 70,
    slideRefs: [],
    objectives: [
      'Differentiate the mandates, membership tiers, and legal authority of NSE, COREN, NICE, and major international civil engineering bodies.',
      'Trace the complete Nigerian professional registration and licensing pathway from accredited B.Eng. to R.Eng. (COREN).',
      'Compare civil engineering roles in government, private industry, and academia/research, and map career opportunities across sectors.',
      'Explain collaboration between civil engineers and allied built-environment professionals (architects, surveyors, quantity surveyors, planners, builders, geoscientists, MEP engineers).',
    ],
    fullNoteMarkdown: `## 1. Professional & Regulatory Bodies in Nigeria *(Core Exam Focus Area)*

### A. Nigerian Society of Engineers (NSE)
- **Founded:** **16 February 1958** (in London, UK; formally inaugurated in Lagos later in 1958).
- **Nature:** **Umbrella professional (voluntary/learned) body** representing *all* engineering disciplines in Nigeria (Civil, Mechanical, Electrical, Chemical, Computer, Agricultural, etc.).
- **Key Functions:** promotes engineering knowledge, CPD (Continuing Professional Development), conferences, welfare, advocacy, ethical standards, technical divisions, and awards **MNSE** (*Corporate Member*) and **FNSE** (*Fellow*).
- **Important Exam Distinction:** **NSE does NOT legally license engineers to practise** — that statutory power belongs solely to **COREN**!

### B. Council for the Regulation of Engineering in Nigeria (COREN)
- **Established:** **1970** (Decree 55 of 1970, amended by Decree 27 of 1992; **Engineers (Registration, etc.) Act, Cap E11, LFN 2004**; further strengthened by the **2018 Amendment Act** granting enforcement, prosecutorial, and site-inspection powers!).
- **Nature:** **Statutory federal regulatory body** created by an Act of Parliament.
- **Key Statutory Powers:**
  1. Accredit university/polytechnic/college engineering curricula (B.Eng., HND, ND).
  2. Maintain the **National Register** of all four cadres of the **Engineering Family**: **Engineers (R.Eng.)**, **Technologists (R.Eng.Tech.)**, **Technicians**, and **Craftsmen**.
  3. Regulate and license engineering **consulting & contracting firms**.
  4. Enforce ethics via the **Engineering Investigating Panel** and **Engineering Disciplinary Tribunal** (authority equivalent to a High Court!).
  5. Prosecute unregistered practitioners ("quacks") and investigate building collapses.

### C. Nigerian Institution of Civil Engineers (NICE)
- **Origin:** Evolved as the **Civil Engineering Division of the NSE** (formalised in the 1980s/1999 transition into **NICE** as an autonomous-in-discipline institutional division of NSE).
- **Nature:** **Discipline-specific learned society for Civil Engineers** in Nigeria (analogous to UK’s ICE or US’s ASCE).
- **Key Functions:** civil-specific CPD workshops, Eurocode/Nigerian code training, technical journals, student chapters (**NICE Student Chapter** at OAU & universities!), advocacy on roads/bridges/water/building safety, and honours (**MNICE**, **FNICE**).

### D. Major International Civil Engineering & Regulatory Bodies *(Core Exam Focus Area)*
| Body | Country / Scope | Significance |
| :--- | :--- | :--- |
| **ICE** (*Institution of Civil Engineers*) | United Kingdom (est. **1818**) | **World’s oldest civil engineering society**; awards **CEng MICE**; publishes NEC contracts |
| **ASCE** (*American Society of Civil Engineers*) | United States (est. **1852**) | Oldest US national engineering society; publishes **ASCE 7** loads & Infrastructure Report Card |
| **NSPE** (*National Society of Professional Engineers*) | USA | Champions **PE** licensing and widely cited Code of Ethics |
| **IStructE** (*Institution of Structural Engineers*) | UK / Global | Premier global specialist body for structural safety & design |
| **Washington Accord** | International (IEA) | Mutual global recognition of accredited 4/5-year engineering degrees (mobility of engineers!) |
| **FIDIC** (*Int. Federation of Consulting Engineers*) | Switzerland / Global | Publishes globally standard **Red, Yellow, Silver, Green Books** of construction contracts |
| **WFEO** (*World Federation of Engineering Organisations*) | Global (UNESCO-affiliated) | International voice of national engineering societies (NSE is a member!) |
| **FAEO / CESA** | Africa / Regional | Federation of African Engineering Organisations — harmonises African engineering practice |

## 2. Professional Registration & Licensing Pathway (Nigeria)
1. **Earn an Accredited Degree:** e.g., 5-year **B.Eng. Civil Engineering** from a **COREN- and NUC-accredited** university (such as OAU).
2. **SIWES & NYSC:** industrial attachment (6 months) + 1-year National Youth Service Corps.
3. **Gain Pupillage / Post-Graduation Experience:** minimum **4 years** of supervised, progressively responsible civil engineering practice (design, site, management).
4. **Maintain a Technical Logbook & Prepare Report:** submit a **Technical Report on Engineering Experience**, detailed **Work Experience Summary**, and referees (already registered engineers!).
5. **Professional Examinations & Interviews:** sit NSE Corporate Membership exam (**MNSE**) and/or **COREN Registration Interview** (written + oral assessment on ethics, design, law, site judgement).
6. **Induction, Seal & Practising Licence:** receive **R.Eng.** title, official **COREN stamp/seal** (mandatory to sign off public drawings!), and annual **Practising Licence** backed by mandatory **CPD** hours.

> **The 4-Cadre Engineering Family (COREN):** *Engineer* (B.Eng. — design, policy, leadership) : *Technologist* (HND — supervision, operations, applied design) : *Technician* (ND — field testing, surveying, drafting) : *Craftsman* (Trade Test/NTC — skilled manual execution: masonry, bar-bending, carpentry).

## 3. Engineering Ethics in Practice
*(Reinforcing Topic 1)* Core statutory duties under COREN/NSE Codes of Conduct:
- **Never sign/stamp drawings** you did not design or rigorously check (*prohibits "rubber-stamping"*).
- **Never accept undisclosed commissions** from contractors or material suppliers.
- **Maintain competence** through lifelong learning (CPD) before tackling unfamiliar structures (e.g., seismic zones or tall buildings).
- **Protect public safety & whistleblower duty** when concrete cubes fail, steel is under-sized, or soils are misrepresented — the **direct antidote to Nigeria’s building-collapse epidemic!**

## 4. Roles of Civil Engineers in Government, Industry & Academia *(Core Exam Focus Area)*
| Sector | Typical Employers | Core Roles & Responsibilities |
| :--- | :--- | :--- |
| **Government / Public Sector** | Federal/State **Ministries of Works, Housing, Water Resources, Environment**; **FERMA**; **Lagos/Ogun/Osun PWD**; **FCDA**; **River Basin Dev. Authorities**; **NESREA**; **Local Govt Works** | Policy & standards drafting, master planning, **public procurement & tendering**, statutory design approval, road/dam maintenance, **building-control inspections**, disaster relief, public interest protection |
| **Private Industries** | **Consulting firms** (design & supervision); **Contracting firms** (e.g., Julius Berger, Reynolds/RCC, Cappa & D’Alberto, CCECC); **Oil & Gas / Energy** (Chevron, Shell, Dangote, NNPC); **Real Estate & Telecoms**; **Materials Mfg** (Lafarge, Dangote Cement) | Feasibility studies, structural/geotech/hydraulic design, BOQs, project management, heavy site construction, offshore jetties, cell-tower foundations, QA/QC lab testing, commercial bidding & innovation |
| **Academia & Research** | Universities (**OAU**, UI, UNILAG, ABU, etc.), Polytechnics, **NBRRI** (*Nigerian Building & Road Research Institute*), **RMRDC**, global R&D labs | Teaching & mentoring future engineers, **fundamental & applied research** (local laterite/pozzolana cements, flood modelling, seismic/wind resilience), publishing peer-reviewed journals, revising **national design codes**, specialist forensic consultancy |

## 5. Career Opportunities in Civil Engineering *(Core Exam Focus Area)*
- **Design & Consultancy:** Structural, Bridge, Geotechnical, Highway/Geometric, Hydraulic/Drainage, Environmental/EIA, Façade Engineer.
- **Construction & Delivery:** Site Engineer, Project Manager, Planning/Scheduling Engineer (Primavera), QA/QC Engineer, Health & Safety (HSE) Manager, Cost/Contract Engineer.
- **Asset Management & Forensics:** Building Inspector, Structural Auditor/Rehabilitation Engineer, Forensic Collapse Investigator, Facilities Manager.
- **Specialist & Emerging Careers:** **BIM Coordinator / Digital Twin Lead**, GIS & Remote-Sensing Analyst, Renewable Energy Civil Engineer (wind/solar/hydro foundations), Coastal Resilience Specialist, Urban Mobility Analyst, Real-Estate Developer, **Entrepreneur / Contractor**, International Development Consultant (World Bank, AfDB, UN-Habitat).

## 6. Allied Professionals & Collaboration *(Core Exam Focus Area)*
Delivering safe, functional, affordable infrastructure requires **respectful, clearly bounded teamwork** across the built-environment professions:
| Allied Professional | Nigerian Regulatory Body | Core Role & How They Collaborate with Civil Engineers |
| :--- | :--- | :--- |
| **Architect** | **ARCON** (*Architects Registration Council of Nigeria*) | Form, aesthetics, spatial planning, user comfort, building concept. *Collaborates:* Architect leads layout/aesthetics; **Civil/Structural Engineer** ensures skeleton stability, load paths, and safety! |
| **Land Surveyor** | **SURCON** (*Surveyors Council of Nigeria*) | Boundary cadastres, precise coordinates, topographic base maps, setting-out control. *Collaborates:* Provides accurate benchmarks $(E, N, Z)$ before civil design & construction begin. |
| **Quantity Surveyor (QS)** | **QSRBN** (*Quantity Surveyors Registration Board of Nigeria*) | Cost planning, **Bills of Quantities (BOQ)**, interim payment valuations, final accounts, contract financial control. *Collaborates:* Prices civil drawings & specs to maintain budget discipline. |
| **Builder** | **CORBON** (*Council of Registered Builders of Nigeria*) | Construction methodology, buildability reviews, **construction production management**, workmanship & quality plans on site. *Collaborates:* Translates engineering specs into efficient site execution. |
| **Urban & Regional Planner** | **TOPREC** (*Town Planners Registration Council*) | Zoning, land-use master plans, density controls, development permits. *Collaborates:* Ensures civil projects align with city transport, drainage, and environmental corridors. |
| **Estate Surveyor & Valuer** | **ESVARBON** | Land valuation, acquisition/compensation, property feasibility, facility management. *Collaborates:* Guides right-of-way acquisition and project return-on-investment. |
| **Geologist / Engineering Geologist** | **COMEG** (*Council of Nigerian Mining Engineers & Geoscientists*) | Rock stratigraphy, faults, groundwater hydrogeology, quarry reserves. *Collaborates:* Gives geotechnical engineers subsurface geological context. |
| **Mechanical & Electrical (MEP) Engineers** | **COREN** | HVAC, plumbing, lifts, fire sprinklers, power distribution, controls. *Collaborates:* Coordinated via **BIM clash detection** so ducts/pipes never cut critical structural beams! |`,
    keyEquations: [
      { label: 'Core Statutory Distinction', expression: '\\text{NSE / NICE} = \\text{Professional Learned Societies} \\quad \\neq \\quad \\text{COREN} = \\text{Statutory Legal Regulator}', note: 'Only COREN has legal authority in Nigeria to license engineers and prosecute unregistered practice.' },
    ],
    examTips: [
      'HIGH-YIELD EXAM QUESTION: Distinguish **NSE** (founded 1958, umbrella voluntary body for ALL engineering disciplines), **NICE** (Civil Engineering learned division/institution), and **COREN** (est. 1970, **statutory** federal licensing & regulatory council).',
      'Memorise **allied Nigerian regulatory acronyms**: **ARCON** (Architects), **SURCON** (Surveyors), **QSRBN** (Quantity Surveyors), **CORBON** (Builders), **TOPREC** (Town Planners), **ESVARBON** (Estate Surveyors), **COMEG** (Geologists/Mining), **COREN** (Engineers).',
      'When asked about the **Engineering Family**, list all 4 cadres in exact order: **Engineer (B.Eng.) → Technologist (HND) → Technician (ND) → Craftsman (Trade Test/NTC)**.',
      'For essay prep across the **6 Major Areas**: (1) History & Pioneers, (2) 10 Branches, (3) Govt vs Industry vs Academia roles, (4) Allied Professionals matrix, (5) Career paths, (6) NSE/COREN/NICE + ICE/ASCE/NSPE/FIDIC/Washington Accord.',
    ],
  },
];
