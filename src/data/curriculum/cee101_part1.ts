import type { CurriculumTopic } from './types';

export const CEE101_TOPICS_PART1: CurriculumTopic[] = [
  {
    id: 'cee101-t01',
    courseId: 'cee-101',
    courseCode: 'CEE 101',
    orderIndex: 1,
    title: 'Introduction to Civil Engineering',
    coverageStatus: 'full_note_generated',
    coverageNote: 'Comprehensive standalone textbook note covering all syllabus sub-topics and major exam focus areas.',
    estimatedMinutes: 55,
    slideRefs: [],
    objectives: [
      'Define civil engineering, state its scope, and explain its historical transition from empirical craft to quantitative science.',
      'Trace global, ancient, Islamic-era, Industrial Revolution, modern, and Nigerian/African civil engineering milestones.',
      'Evaluate the societal importance of civil engineering infrastructure and list core roles, responsibilities, and desirable qualities of a civil engineer.',
      'Relate civil engineering to mechanical, electrical, chemical, computer, and industrial engineering disciplines.',
      'Apply core engineering ethics and professional conduct rules to safety-critical public works.',
    ],
    fullNoteMarkdown: `## 1. Definition and Scope of Civil Engineering
**Civil engineering** is the oldest non-military engineering discipline. Formally defined by the Institution of Civil Engineers (ICE, 1828 Royal Charter drafted by **Thomas Tredgold**), it is *"the art of directing the great sources of power in nature for the use and convenience of man"* — specifically through planning, analysis, design, construction, operation, maintenance, rehabilitation, and safe decommissioning of the **built environment** and supporting public infrastructure.

The term **"civil"** distinguishes civilian public works (roads, bridges, waterworks, housing, dams, ports) from **military engineering** (fortifications, siege engines, field bridges). Modern scope spans the entire infrastructure lifecycle:
- **Feasibility & Planning:** site appraisal, environmental/social impact assessment (ESIA), demand forecasting, and economic viability.
- **Analysis & Design:** structural safety, geotechnical stability, hydraulic capacity, geometric alignment, and durability to codes (BS, Eurocodes, AASHTO, NCP/Nigerian Codes).
- **Construction & Supervision:** procurement, tendering, scheduling, quality assurance/quality control (QA/QC), safety, and contract administration.
- **Operation, Maintenance & Asset Management:** inspection, rehabilitation, retrofitting, and sustainable end-of-life deconstruction.

## 2. History and Development of Civil Engineering *(Core Exam Focus Area)*
| Era | Landmark Achievements | Engineering Significance |
| :--- | :--- | :--- |
| **Prehistoric & Neolithic (~8000–3500 BCE)** | Mud-brick shelters, timber pile dwellings, stone causeways, early wells | Transition from nomadic life to permanent settlements requiring shelter and water |
| **Ancient Civilisations (~3500 BCE–500 CE)** | Egyptian Pyramids (**Imhotep**, ~2650 BCE, Step Pyramid of Djoser), Mesopotamian canals & ziggurats, **Indus Valley** drainage grids, **Roman** aqueducts, *pozzolana* hydraulic concrete, arched bridges, and roads (*Via Appia*) | Mastery of gravity-fed hydraulics, masonry arches, long-term road networks, and urban sanitation |
| **Medieval & Islamic Golden Age (500–1500 CE)** | Gothic flying buttresses, pointed arches, stone bridge piers, *qanat* underground water channels, advanced surveying instruments (astrolabe) | Intuitive force-flow channeling and precision angular measurement |
| **Early Modern & Empirical Codification (1500–1750)** | **Leonardo da Vinci** & **Galileo** beam studies, **Hooke’s Law (1660)**, **Eddystone Lighthouse** by **John Smeaton** (first self-titled *"civil engineer"*, 1750s; hydraulic lime mortar) | Birth of *strength of materials*, structural testing, and civil engineering as a named profession |
| **Industrial Revolution (1750–1900)** | Cast-iron & wrought-iron bridges (Ironbridge, 1779), **Joseph Aspdin** patents **Portland cement (1824)**, **Reinforced Concrete** (Monier, Hennebique), **Bessemer steel**, **Thomas Telford** & **Isambard Kingdom Brunel**, **ICE founded (1818)**, **ASCE founded (1852)** | Mass production of steel and cement, long-span bridges, railways, canals, and formal engineering societies |
| **20th Century Modern Era (1900–2000)** | Skyscrapers, **Hoover Dam**, **Prestressed Concrete** (**Freyssinet**), **Karl Terzaghi** establishes *Soil Mechanics (1925)*, Interstate highways, **Eurocodes**, computers & **Finite Element Method (FEM)** | Quantitative geotechnics, seismic design, high-speed transport, and computational analysis |
| **21st Century Digital & Sustainable Era** | **Building Information Modelling (BIM)**, GIS/LiDAR, self-healing & ultra-high-performance concrete (UHPC), green/net-zero buildings, smart cities, climate-resilient coastal defences | Carbon reduction, lifecycle digital twins, automation, and resilience |

### Milestones in Nigeria & Sub-Saharan Africa
- **Pre-Colonial Heritage:** Benin City earthworks/moats (*Iya*), Kano City defensive mud walls, dry-stone masonry across Africa, Great Zimbabwe enclosures, traditional laterite architecture.
- **Colonial to Early Post-Independence:** Lagos–Kano railway (begun 1896), **Carter Bridge** & **Eko Bridge**, **Kainji Hydroelectric Dam (1968)**, **Ibadan–Lagos Expressway**, **Third Mainland Bridge (1990)**.
- **Contemporary Works:** **Lekki-Ikoyi Link Bridge** (cable-stayed), **Second Niger Bridge**, **Lagos Blue/Red Rail**, **Abuja–Kaduna Standard Gauge Rail**, **Dangote Refinery Jetty & Heavy Civil Works**, and ongoing urban BRT corridors.

> **Exam Key:** Always distinguish **Imhotep** (first recorded master builder/engineer), **John Smeaton** (father of civil engineering; coined the title *"civil engineer"*), **Thomas Telford** (first President of ICE, 1820), **Joseph Aspdin** (Portland cement, 1824), and **Karl Terzaghi** (father of modern soil mechanics, 1925).

## 3. Importance of Civil Engineering to Society
Civil engineering underpins virtually every United Nations Sustainable Development Goal (SDG), notably **SDG 6 (Clean Water & Sanitation)**, **SDG 9 (Industry, Innovation & Infrastructure)**, **SDG 11 (Sustainable Cities)**, and **SDG 13 (Climate Action)**:
1. **Shelter & Safety:** homes, schools, hospitals, and industrial plants resilient against wind, floods, fire, and earthquakes.
2. **Public Health:** potable water treatment, sewerage, drainage, and sanitary landfills that dramatically cut waterborne disease.
3. **Mobility & Trade:** roads, bridges, railways, ports, and airports connecting rural producers to urban and global markets.
4. **Energy Infrastructure:** hydroelectric dams, wind-turbine foundations, power-plant structures, and transmission towers.
5. **Disaster Resilience & Economic Growth:** flood barriers, coastal seawalls, slope stabilization, and long-term job creation.

## 4. Roles and Responsibilities of Civil Engineers
Across a project lifecycle, civil engineers:
- Survey, map, and collect geotechnical, hydrological, and traffic data.
- Perform structural, hydraulic, geotechnical, and cost analyses using engineering principles and design codes.
- Prepare engineering drawings, **Bills of Quantities (BOQ)**, technical specifications, and contract documents.
- Plan schedules, supervise construction crews, inspect materials, enforce health/safety (HSE), and certify interim payment valuations.
- Ensure statutory compliance, environmental stewardship, ethical accountability, and clear stakeholder communication.

## 5. Overview of Branches and Specialisations
Civil engineering subdivides into interconnected specialisations — explored in full depth in **Topic 2** — including **Structural**, **Geotechnical**, **Transportation**, **Highway & Pavement**, **Water Resources**, **Environmental**, **Construction Engineering & Management**, **Coastal & Harbour**, **Urban & Regional Planning**, and **Surveying & Geomatics**.

## 6. Relationship Between Civil Engineering and Other Engineering Disciplines
| Allied Engineering Discipline | Point of Collaboration with Civil Engineering |
| :--- | :--- |
| **Mechanical Engineering** | Elevators, HVAC, pumps/turbines in waterworks & dams, cranes/construction machinery, dynamic vibration analysis |
| **Electrical & Electronic Engineering** | Building power distribution, street/highway lighting, traffic signal control, SCADA telemetry in treatment plants, smart structural sensors |
| **Chemical Engineering** | Water/wastewater chemical kinetics, cement/admixture chemistry, corrosion protection, soil stabilisation reagents, hazardous waste treatment |
| **Computer & Software Engineering** | Structural/FEM solvers, BIM platforms, GIS spatial analytics, AI traffic forecasting, digital twins |
| **Industrial & Production Engineering** | Construction logistics, lean site workflows, supply-chain scheduling, factory layout for precast concrete |
| **Materials & Metallurgical Engineering** | High-strength reinforcing steels, fibre-reinforced polymers (FRP), alloy durability, fatigue and corrosion behaviour |
| **Agricultural / Bio-resources Engineering** | Irrigation schemes, farm-to-market rural roads, grain silos, watershed conservation, drainage structures |

## 7. Engineering Ethics and Professional Conduct
Because structural or hydraulic failures threaten human lives directly, **public safety, health, and welfare** override employer convenience, cost cutting, or profit. Core ethical pillars (NSE/COREN/ASCE/NSPE codes):
1. **Paramount Public Duty:** Never endorse unsafe designs or ignore substandard concrete/steel test results.
2. **Competence:** Practise strictly within areas of verified qualification and experience.
3. **Honesty & Objectivity:** Submit truthful test reports, transparent tender evaluations, and unbiased site certifications; reject kickbacks, bribery, and bid-rigging.
4. **Confidentiality & Conflict of Interest:** Disclose any financial interest in contractors or suppliers immediately.
5. **Sustainability & Environmental Responsibility:** Design to minimise ecological harm, embodied carbon, and resource waste.
6. **Whistle-blowing Duty:** Report imminent public danger through appropriate technical and regulatory channels when internal remedies fail.

## 8. Qualities of a Good Civil Engineer
- **Technical Competence & Analytical Rigour:** strong grounding in mathematics, mechanics, materials, and design codes.
- **Integrity & Ethical Courage:** willingness to halt unsafe pours or reject compromised materials regardless of commercial pressure.
- **Problem-Solving & Creativity:** balancing strength, economy, constructability, aesthetics, and sustainability.
- **Communication & Teamwork:** translating complex calculations into clear drawings, specifications, reports, and briefings for clients, artisans, and regulators.
- **Leadership, Project & Risk Management:** coordinating multidisciplinary teams under tight budgets, weather, and statutory deadlines.
- **Attention to Detail & Lifelong Learning:** checking units, load paths, and drawings rigorously while keeping pace with new codes, software, and climate data.`,
    keyEquations: [
      { label: 'Core Engineering Trade-off', expression: '\\text{Safety} \\ge \\text{Economy} \\quad \\text{with} \\quad \\text{Factor of Safety } (\\text{FoS}) = \\frac{\\text{Capacity}}{\\text{Demand}} > 1', note: 'All civil engineering design keeps structural/geotechnical capacity safely above maximum credible demand.' },
    ],
    examTips: [
      'Memorise the pioneers: Imhotep (Pyramids), John Smeaton ("Civil Engineer", Eddystone Lighthouse), Joseph Aspdin (Portland Cement, 1824), Thomas Telford (ICE, 1820), Karl Terzaghi (Soil Mechanics, 1925).',
      'Always connect Nigerian infrastructure landmarks (Kainji Dam, Third Mainland Bridge, Second Niger Bridge, Carter Bridge) when discussing civil engineering history in Nigeria.',
      'In ethics scenario questions, "holding paramount the safety, health, and welfare of the public" is ALWAYS the highest priority—above client profit or employer loyalty.',
    ],
  },
  {
    id: 'cee101-t02',
    courseId: 'cee-101',
    courseCode: 'CEE 101',
    orderIndex: 2,
    title: 'Major Branches of Civil Engineering',
    coverageStatus: 'full_note_generated',
    coverageNote: 'Complete branch-by-branch breakdown covering all 10 listed civil engineering specialisations.',
    estimatedMinutes: 50,
    slideRefs: [],
    objectives: [
      'Distinguish all ten major branches/specialisations of civil engineering by scope, governing principles, outputs, and tools.',
      'Recognise how multiple branches collaborate seamlessly on a single mega-project (e.g., an airport, bridge, or hydroelectric dam).',
      'Compare structural vs geotechnical, transportation vs highway/pavement, and water resources vs environmental engineering.',
    ],
    fullNoteMarkdown: `## Overview: Interlocking Specialisations *(Core Exam Focus Area)*
Modern civil engineering projects rarely belong to a single branch. A **coastal airport**, for instance, demands **Surveying & Geomatics** for site control, **Coastal Engineering** for reclamation/breakwaters, **Geotechnical** for soft-clay consolidation, **Highway & Pavement** for runways, **Structural** for terminals, **Water Resources** for stormwater drainage, **Environmental** for runoff quality & noise, **Transportation** for multimodal access, **Urban Planning** for land-use integration, and **Construction Management** to deliver safely on budget.

## Detailed Matrix of the 10 Major Branches

### 1. Structural Engineering
- **Core Focus:** Analysis and design of load-bearing systems (**skeletons**) so they safely carry dead, live, wind, seismic, snow, and impact loads without collapse or excessive deflection/vibration.
- **Typical Works:** High-rise buildings, bridges, stadiums, towers, silos, offshore platforms, industrial portals.
- **Key Tools/Concepts:** Statics, mechanics of materials, reinforced/prestressed concrete, structural steel, masonry, timber, **ETABS, SAP2000, STAAD.Pro, Tekla, Eurocodes/BS 8110**.

### 2. Geotechnical Engineering
- **Core Focus:** Mechanical and hydraulic behaviour of **earth materials (soil and rock)** supporting or interacting with structures.
- **Typical Works:** Soil investigations (boreholes, SPT, CPT), shallow & deep foundations (pads, rafts, piles), retaining walls, tunnels, earth dams, slope stabilisation, dewatering.
- **Key Tools/Concepts:** Effective stress, consolidation, shear strength, bearing capacity, seepage, **PLAXIS, GeoStudio**.

### 3. Transportation Engineering
- **Core Focus:** Multimodal planning, design, operations, and management of systems moving **people and freight** safely, efficiently, and sustainably.
- **Typical Works:** Regional transit systems, BRT corridors, railways, airports, seaports, logistics hubs, traffic signal networks, intelligent transport systems (ITS).
- **Key Tools/Concepts:** Origin–destination (O–D) surveys, four-step travel demand modelling, capacity/Level of Service (LOS), queueing, road safety audits.

### 4. Water Resources Engineering
- **Core Focus:** Quantity, distribution, control, and optimal management of **natural and engineered water systems**.
- **Typical Works:** Dams, spillways, reservoirs, irrigation canals, hydropower intakes, municipal water supply networks, river training, flood forecasting, stormwater detention.
- **Key Tools/Concepts:** Hydrology (rainfall–runoff, IDF curves), open-channel hydraulics, pipe networks, **HEC-RAS, HEC-HMS, EPANET, SWMM**.

### 5. Environmental Engineering
- **Core Focus:** Protecting human health and ecosystems by controlling **water, air, soil, and noise pollution** and engineering sustainable resource recovery.
- **Typical Works:** Water & wastewater treatment plants (WTP/WWTP), solid waste collection & sanitary landfills, air-pollution scrubbers, EIA/ESIA studies, hazardous waste remediation, recycling facilities.
- **Key Tools/Concepts:** BOD/COD/TSS kinetics, coagulation/filtration, activated sludge, carbon footprinting, circular economy.

### 6. Construction Engineering and Management (CEM)
- **Core Focus:** Turning paper designs into safe, physical reality **on time, within budget, and to specified quality**.
- **Typical Works:** Site layout, temporary works/formwork, heavy plant selection, scheduling (CPM/PERT), tendering, cost control, contract law (FIDIC, JCT), HSE compliance, claims management.
- **Key Tools/Concepts:** **Primavera P6, MS Project, BIM 4D/5D**, Earned Value Management (EVM), quality management (ISO 9001).

### 7. Highway and Pavement Engineering
- **Core Focus:** Focused sub-discipline of transportation dealing specifically with **road alignments, pavement layer design, surfacing materials, and maintenance**.
- **Typical Works:** Expressways, arterial/collector/local roads, roundabouts, interchanges, flexible asphalt & rigid concrete pavements, drainage culverts, road markings, pavement rehabilitation.
- **Key Tools/Concepts:** CBR, Marshal mix design, Superpave, AASHTO/Overseas Road Note 31, stopping/overtaking sight distance, superelevation.

### 8. Coastal and Harbour Engineering
- **Core Focus:** Engineering interfaces between **land, rivers, estuaries, and oceans** subject to waves, tides, currents, storm surge, and sediment transport.
- **Typical Works:** Seaports, jetties, quays, breakwaters, groynes, seawalls, dredging channels, land reclamation, beach nourishment, coastal erosion mitigation (e.g., Lagos **Bar Beach / Eko Atlantic Great Wall**).
- **Key Tools/Concepts:** Wave mechanics, tidal hydraulics, littoral drift, armour rock sizing, sea-level rise resilience.

### 9. Urban and Regional Planning
- **Core Focus:** Spatial organisation of land uses, infrastructure corridors, zoning, housing density, green spaces, and economic hubs across cities and regions.
- **Typical Works:** Master plans, city transport integration, drainage basins & utility rights-of-way, smart-city frameworks, peri-urban renewal, informal settlement upgrading.
- **Key Tools/Concepts:** GIS zoning overlays, demographic projection, transit-oriented development (TOD), participatory planning.

### 10. Surveying and Geomatics
- **Core Focus:** Measuring, mapping, positioning, and monitoring spatial coordinates on, above, and beneath the Earth’s surface.
- **Typical Works:** Topographic base maps, setting out buildings/roads/tunnels, boundary cadastres, deformation monitoring of dams & skyscrapers, photogrammetry, bathymetric hydrography.
- **Key Tools/Concepts:** Total stations, GNSS/RTK-GPS, automatic/digital levels, LiDAR, drones/UAVs, GIS, remote sensing, least-squares error adjustment.

## Quick Comparison Table
| Branch | Primary Medium / System | Signature Question Answered |
| :--- | :--- | :--- |
| **Structural** | Concrete, steel, timber, masonry frames | *"Will the structure carry its loads safely without collapsing or sagging?"* |
| **Geotechnical** | Soil, rock, groundwater | *"Can the ground support the structure without sinking or sliding?"* |
| **Transportation** | Multimodal networks & traffic flow | *"How do people and goods move safely with minimal delay?"* |
| **Highway & Pavement** | Road geometry & layered pavement | *"What curve radius and pavement thickness handle axle loads safely?"* |
| **Water Resources** | Rivers, rainfall, dams, pipes | *"How much water arrives, and how do we store, route, or control it?"* |
| **Environmental** | Water quality, waste, air, ecosystems | *"How do we treat contaminants and keep habitats healthy?"* |
| **Construction Mgmt** | Time, cost, labour, plant, contracts | *"How do we build this safely, accurately, cheaply, and on schedule?"* |
| **Coastal & Harbour** | Waves, tides, ports, shorelines | *"How do we protect coasts and berth ships reliably?"* |
| **Urban/Regional Planning** | Land use, zoning, growth corridors | *"Where should homes, industry, transit, and parks go over 30 years?"* |
| **Surveying & Geomatics** | Coordinates, levels, maps, satellites | *"Exactly where on Earth is every point, elevation, and boundary?"* |`,
    keyEquations: [
      { label: 'Core Structural-Geotech Interface', expression: 'q_{\\text{applied}} = \\frac{P}{A} \\le q_{\\text{allowable}}', note: 'Structural engineers compute column load P; geotechnical engineers determine safe soil bearing capacity q_allowable.' },
    ],
    examTips: [
      'Be ready to distinguish **Transportation Engineering** (broad multimodal planning, rail, air, transit, traffic flow) from **Highway & Pavement Engineering** (road alignment, subgrade, base, asphalt/concrete layers).',
      'Be ready to distinguish **Water Resources Engineering** (quantity, hydrology, dams, irrigation, floods) from **Environmental Engineering** (quality, treatment, pollution, solid waste, EIA).',
      'Give real Nigerian examples for branches (e.g., Coastal: Eko Atlantic seawall / Apapa & Lekki Deep Sea Port; Water Resources: Kainji & Shiroro Dams; Structural: Second Niger Bridge).',
    ],
  },
  {
    id: 'cee101-t03',
    courseId: 'cee-101',
    courseCode: 'CEE 101',
    orderIndex: 3,
    title: 'Engineering Materials',
    coverageStatus: 'full_note_generated',
    coverageNote: 'Complete textbook note covering all 12 sub-topics on construction materials, testing, and quality control.',
    estimatedMinutes: 65,
    slideRefs: [],
    objectives: [
      'Classify civil engineering materials by origin, composition, and mechanical role.',
      'Define physical, mechanical, thermal, chemical, and durability properties relevant to material selection.',
      'Explain Portland cement manufacture, Bogue’s compounds, hydration, concrete constituents, water–cement ratio, workability, and specialised concrete types.',
      'Describe properties, applications, and quality-control tests for steel, timber, bricks/blocks, stones/aggregates, glass, plastics/polymers, and bitumen/asphalt.',
    ],
    fullNoteMarkdown: `## 1. Classification of Engineering Materials
Civil engineering materials can be classified in three standard ways:
1. **By Composition:**
   - **Metallic:** ferrous (cast iron, wrought iron, mild/high-tensile/stainless steel) and non-ferrous (aluminium, copper, zinc, brass).
   - **Non-metallic Inorganic / Ceramic:** stone, clay bricks, Portland cement, concrete, glass, lime, gypsum.
   - **Organic / Polymeric:** timber, bamboo, bitumen, asphalt, plastics (PVC, uPVC, HDPE, polycarbonate), rubbers/elastomers, epoxies.
   - **Composite:** reinforced concrete (RC), prestressed concrete, fibre-reinforced polymers (FRP), plywood, asphaltic concrete.
2. **By Origin:** natural (stone, sand, timber, laterite), manufactured/processed (steel, cement, glass, PVC), recycled/by-product (fly ash, GGBS, silica fume, recycled concrete aggregate).
3. **By Structural Role:** load-bearing (steel, RC, masonry, timber), binding (cement, lime, bitumen), insulating/finishing (glass, gypsum board, paints, tiles).

## 2. Properties of Construction Materials
- **Physical Properties:** bulk density $\\rho = m/V$, specific gravity $G_s$, porosity $n = V_v/V$, void ratio $e = V_v/V_s$, water absorption, permeability, soundness.
- **Mechanical Properties:**
  - *Strength* (compressive, tensile, flexural, shear)
  - *Stiffness / Elastic Modulus* $E = \\sigma/\\varepsilon$
  - *Ductility* (plastic elongation before fracture — vital for seismic warning!)
  - *Brittleness* (fractures abruptly with little plastic strain — e.g., glass, unreinforced concrete)
  - *Toughness* (energy absorbed before fracture), *Hardness* (resistance to abrasion/indentation), *Creep* (time-dependent strain under sustained load), *Fatigue* (failure under cyclic stress).
- **Thermal, Acoustic & Durability Properties:** thermal conductivity, coefficient of thermal expansion (concrete $\\approx 10\\times10^{-6}/^\\circ\\text{C}$, steel $\\approx 12\\times10^{-6}/^\\circ\\text{C}$ — their compatibility makes RC possible!), fire resistance, corrosion resistance, and weatherability.

## 3. Cement and Its Properties
**Ordinary Portland Cement (OPC)** is a *hydraulic binder* manufactured by burning calibrated proportions of **calcareous** (limestone/chalk, CaO) and **argillaceous** (clay/shale, $\\text{SiO}_2, \\text{Al}_2\\text{O}_3, \\text{Fe}_2\\text{O}_3$) materials at **~1,450 °C** to produce **clinker**, then grinding clinker with **~3–5% gypsum** (which prevents *flash setting*).

### Bogue’s Four Main Clinker Compounds
| Compound | Formula | Name | Role in Hydration |
| :--- | :--- | :--- | :--- |
| **$\text{C}_3\\text{S}$** | $3\\text{CaO}\\cdot\\text{SiO}_2$ | Alite | High **early strength** (1–28 days); high heat of hydration |
| **$\text{C}_2\\text{S}$** | $2\\text{CaO}\\cdot\\text{SiO}_2$ | Belite | Slow hydration; contributes **long-term strength** (>28 days); low heat |
| **$\text{C}_3\\text{A}$** | $3\\text{CaO}\\cdot\\text{Al}_2\\text{O}_3$ | Aluminate | Fast initial set; highest heat; **vulnerable to sulphate attack** |
| **$\text{C}_4\\text{AF}$** | $4\\text{CaO}\\cdot\\text{Al}_2\\text{O}_3\\cdot\\text{Fe}_2\\text{O}_3$ | Ferrite | Fluxing agent during burning; imparts grey colour; minimal strength |

- **Key Physical Properties (BS EN 197 / NIS 444):** fineness (Blaine / sieve residue), **normal consistency** (Vicat ~26–33%), **initial setting time $\\ge 60\\text{ min}$** (45–60 min depending on class/standard; BS 12 historic min 45 min), **final setting time $\\le 10\\text{ hours}$**, **soundness** (Le Chatelier expansion $\\le 10\\text{ mm}$), compressive strength classes **32.5, 42.5, 52.5 MPa** (N or R).
- **Special Cements:** Rapid-Hardening (RHPC), Sulphate-Resisting (SRC, low $\\text{C}_3\\text{A}$), Low-Heat (mass dams), White/Coloured, Pozzolanic/Blended (OPC + fly ash/GGBS for lower carbon and durability).

## 4. Concrete and Its Constituents
Concrete is an engineered composite of:
1. **Binder (Cement + Supplementary Cementitious Materials):** forms hydrated paste (C–S–H gel) binding aggregates.
2. **Fine Aggregate (Sand, $< 4.75\\text{ mm}$):** fills voids between coarse aggregate; improves workability and cohesion.
3. **Coarse Aggregate (Crushed granite/gravel, $4.75\\text{–}40\\text{ mm}$):** forms rigid load-bearing skeleton; reduces shrinkage and cost.
4. **Potable Water:** drives **hydration** and provides **workability** (impurities like excess chlorides/sulphates corrode steel or retard set).
5. **Admixtures (optional, $<5\\%$ by cement mass):** plasticisers/superplasticisers (reduce w/c while keeping workability), retarders (hot weather), accelerators, air-entraining agents (freeze–thaw), waterproofing agents.

### Abrams’ Water–Cement Ratio Law
For fully compacted concrete made with sound aggregates, compressive strength is **inversely proportional** to the **water–cement ratio ($w/c$)**:
$$f_c \\propto \\frac{1}{(w/c)} \\qquad \\text{(e.g., } w/c = 0.40\\text{–}0.55\\text{ for structural grades)}$$
Excess water evaporates, leaving capillary **pores** that weaken concrete and accelerate permeability/corrosion. Typical **nominal mix ratios** by volume: **M15 = 1:2:4**, **M20 = 1:1.5:3**, **M25 = 1:1:2** (higher grades require formal **designed mixes**).

### Stages of Concrete Production
Batching (weigh-batching preferred) $\\to$ Mixing $\\to$ Transporting $\\to$ Placing (avoid drop $>1.5\\text{ m}$ to prevent **segregation**) $\\to$ Compacting (vibrators remove trapped air voids; **1% air voids $\\approx$ 5–6% strength loss!**) $\\to$ Finishing $\\to$ **Curing** (keeping moist 7–28 days for continued hydration and minimal shrinkage cracking).

## 5. Types of Concrete
- **Plain Cement Concrete (PCC):** no steel reinforcement; good in compression, weak in tension (used in blinding, mass foundations, paving).
- **Reinforced Cement Concrete (RCC):** steel bars embedded in tension zones (strong in both compression and tension).
- **Prestressed Concrete (PSC):** steel tendons pre-tensioned or post-tensioned to keep concrete in net compression — enables long-span bridges and slender beams.
- **High-Strength / High-Performance Concrete (HSC/HPC):** $f_{cu} > 60\\text{ MPa}$ using superplasticisers and silica fume.
- **Self-Compacting Concrete (SCC):** flows under its own weight through congested steel without vibration.
- **Lightweight Concrete:** density $<1800\\text{ kg/m}^3$ (aerated/foamed or lightweight aggregate — reduces dead load).
- **Fibre-Reinforced Concrete (FRC):** dispersed steel, glass, or polypropylene fibres improve crack control and toughness.
- **Ready-Mix Concrete (RMC)**, **Precast Concrete**, **Shotcrete (sprayed)**, and **Roller-Compacted Concrete (RCC dams)**.

## 6. Steel and Its Applications
Steel is an iron–carbon alloy ($\\text{C} < 2.0\\%$, structural steel typically $0.15\\text{–}0.25\\%$ C). It provides exceptional **tensile strength, high stiffness ($E_s \\approx 200\\text{ GPa}$), and ductility**.
- **Mild / Plain Round Bars (R-bars, e.g., $f_y = 250\\text{ MPa}$):** links, stirrups, light ties.
- **High-Yield Deformed Bars (Y/T/B-bars, e.g., $f_y = 415\\text{–}500\\text{ MPa}$):** ribbed surfaces increase mechanical **bond** with concrete; used as main flexural/column reinforcement.
- **Structural Steel Sections:** Universal Beams (UB/I-sections), Universal Columns (UC/H-sections), Channels, Angles, Hollow Sections (SHS/CHS) for portals, warehouses, bridges, and trusses.
- **Prestressing Tendons:** ultra-high-strength wire/strand ($f_{pu} \\approx 1770\\text{–}1860\\text{ MPa}$).
- **Stainless / Galvanised Steel:** corrosion-exposed roofs, fixings, coastal hardware.

## 7. Timber and Wood Products
Timber is a **natural, renewable, anisotropic, orthotropic** material (strongest *parallel* to the grain).
- **Softwoods** (conifers: pine, cedar, spruce) — fast-growing, lighter, framing/formwork.
- **Hardwoods** (broadleaf: *Iroko, Mahogany, Obeche, Teak, Afara*) — denser, durable, joinery/heavy beams/roof trusses.
- **Seasoning** (natural air or kiln drying to 12–18% moisture content) increases strength, reduces shrinkage/warping, and resists fungal decay.
- **Preservation:** pressure-treated creosote, CCA/borate salts against **termites, fungi, and borers**.
- **Engineered Wood Products:** **Plywood** (cross-laminated veneers — isotropic panels), **Glulam** (glued laminated beams for long spans), **CLT** (cross-laminated timber), **LVL**, **MDF**, and **Particleboard/OSB**.

## 8. Bricks and Blocks
- **Clay Bricks:** moulded, dried, and fired (~900–1100 °C). Standard UK/common nominal size ~215 × 102.5 × 65 mm. Compressive strength: 5–70+ MPa (engineering bricks). Tested for absorption, efflorescence, crushing strength, and warpage.
- **Sandcrete Blocks (very common in Nigeria):** cement + sharp sand + low water, compacted and cured. Standard sizes: **225 mm (9″)** load-bearing hollow/solid and **150 mm (6″)** non-load-bearing partition blocks (nominal length 450 mm, height 225 mm). NIS minimum compressive strength typically $\\ge 2.5\\text{–}3.5\\text{ N/mm}^2$.
- **AAC (Autoclaved Aerated Concrete) Blocks & Interlocking Laterite/Hydraform Blocks:** lighter, thermally insulating, sustainable alternatives.

## 9. Stones and Aggregates
- **Building Stones:** **Igneous** (granite, basalt — very hard, durable, crushed aggregate & kerbs), **Sedimentary** (sandstone, limestone — ashlar cladding, cement raw material), **Metamorphic** (marble, slate, quartzite — finishes, tiles, roofing).
- **Aggregate Quality Requirements:** clean (free of silt/organic matter), hard/strong, angular/well-graded (reduces void ratio and cement demand!), sound, chemically inert (no **alkali–silica reaction, ASR**).
- **Key Aggregate Tests:** Sieve analysis (Fineness Modulus & gradation), Flakiness/Elongation Index, **Los Angeles Abrasion Test**, **Aggregate Crushing Value (ACV)**, **Aggregate Impact Value (AIV)**, Specific Gravity & Water Absorption.

## 10. Glass and Plastics in Construction
- **Glass:** brittle amorphous silicate — **Float/Annealed** (windows), **Tempered/Toughened** (4–5× stronger, shatters into blunt granules — doors/facades), **Laminated** (PVB interlayer holds shards — skylights/security), **Double-Glazed / Low-E** (thermal/acoustic insulation), **Glass Blocks**.
- **Plastics / Polymers:** lightweight, corrosion-free, durable — **uPVC/PVC** (drainage/sewer pipes, window frames, conduits), **HDPE/PPR** (pressurised water supply, geomembranes in landfills), **Polycarbonate** (impact-resistant skylights), **EPDM/Bituminous membranes** (roof waterproofing), **Geotextiles/Geogrids** (soil separation & reinforcement), **FRP** (bridge decks & column wraps). Watch out for **UV degradation, creep, and fire/smoke toxicity**.

## 11. Bitumen and Asphalt
- **Bitumen:** dark, viscous, viscoelastic hydrocarbon binder obtained from crude oil distillation (distinct from **tar**, which comes from destructive distillation of coal/wood). Waterproof, adhesive, thermoplastic.
- **Asphalt / Asphaltic Concrete (Hot-Mix Asphalt, HMA):** carefully graded crushed aggregates bound together with hot bitumen — primary surfacing for flexible highway pavements and airport runways.
- **Forms:** penetration-grade bitumen (e.g., 60/70, 80/100), **Bitumen Emulsions** (cold-applied, water-dispersed), **Cutback Bitumen** (dissolved in solvents for tack/prime coats), **Polymer-Modified Bitumen (PMB)** (resists rutting & thermal cracking in hot Nigerian climates).
- **Key Tests:** Penetration test, Softening Point (Ring & Ball), Ductility, Flash & Fire Point, Viscosity, and **Marshall Stability & Flow** (on compacted asphalt).

## 12. Material Testing and Quality Control (QA/QC)
| Material | Standard Lab / Site Tests | What It Verifies |
| :--- | :--- | :--- |
| **Cement** | Vicat setting time, Le Chatelier soundness, Fineness, Mortar cube compression | Setting window, volume stability, strength class |
| **Fresh Concrete** | **Slump test**, Compacting Factor, Vee-Bee, Flow table, Temperature | **Workability / consistency** & batch uniformity |
| **Hardened Concrete** | **Cube (150 mm) / Cylinder crushing test** (7 & 28 days), **Schmidt Rebound Hammer** (NDT), **UPV** (ultrasonic pulse velocity), Core test | Characteristic compressive strength $f_{cu}$ / $f_{ck}$ & defects |
| **Reinforcing Steel** | **Tensile test** (yield $f_y$, ultimate $f_u$, % elongation), Bend/Rebend test | Strength, **ductility** ($f_u/f_y$), weldability |
| **Aggregates** | Sieve analysis, ACV, AIV, LA Abrasion, Specific Gravity | Gradation, toughness, wear resistance |
| **Bitumen / Asphalt** | Penetration, Softening Point, Ductility, Marshall Stability | Stiffness, temperature susceptibility, rutting resistance |
| **Bricks / Blocks** | Compression, Water absorption, Dimensional check, Efflorescence | Load capacity, durability, salt attack risk |`,
    keyEquations: [
      { label: 'Water–Cement Ratio', expression: 'w/c = \\frac{m_{\\text{water}}}{m_{\\text{cement}}}', note: 'Lower w/c gives higher strength and durability, provided adequate compaction/workability is maintained.' },
      { label: 'Bulk Density & Porosity', expression: '\\rho = \\frac{m}{V}, \\qquad n = \\frac{V_v}{V} \\times 100\\%', note: 'Higher porosity generally lowers compressive strength and increases permeability.' },
      { label: 'Characteristic Strength', expression: 'f_{ck} = f_m - 1.64\\,\\sigma', note: '95% of test cubes exceed the characteristic strength (5% failure allowance).' },
    ],
    examTips: [
      'Memorise **Bogue’s 4 compounds** (C3S = early strength, C2S = long-term strength, C3A = rapid set/sulphate vulnerability, C4AF = flux/colour) and why **gypsum** is added (to prevent flash set).',
      'Always state **Abrams’ Law** correctly: strength drops as $w/c$ increases — *assuming full compaction*. If $w/c$ is too low to compact, trapped air voids collapse strength.',
      'Know the **3 key concrete workability tests** (Slump, Compacting Factor, Vee-Bee) and **150 mm cube vs 150×300 mm cylinder** ($f_{cyl} \\approx 0.8\\,f_{cube}$).',
    ],
  },
  {
    id: 'cee101-t04',
    courseId: 'cee-101',
    courseCode: 'CEE 101',
    orderIndex: 4,
    title: 'Building Construction',
    coverageStatus: 'full_note_generated',
    coverageNote: 'Complete textbook note covering all 11 building construction sub-topics from foundations to building services.',
    estimatedMinutes: 60,
    slideRefs: [],
    objectives: [
      'State fundamental principles and classifications of buildings.',
      'Identify structural and non-structural building components from substructure to superstructure.',
      'Compare foundation systems, walls/partitions, floors, roofs, doors/windows, stairs, finishes, and integrated building services.',
    ],
    fullNoteMarkdown: `## 1. Principles of Building Construction
Every sound building satisfies five overarching functional requirements:
1. **Strength and Stability:** safely transmit all vertical and lateral loads down to the soil without collapse or excessive movement.
2. **Weather Resistance & Durability:** exclude rainwater, groundwater (**rising damp** via DPC/DPM), wind, and solar heat.
3. **Fire Safety & Escape:** compartmentation, fire-rated walls/doors, safe exit routes, and non-combustible finishes.
4. **Thermal, Acoustic & Lighting Comfort:** passive orientation, cross-ventilation, insulation, shading, and daylighting (vital in Nigeria’s humid/hot tropics).
5. **Economy, Constructability, Accessibility & Sustainability:** low lifecycle cost, universal access (ramps), and efficient water/energy use.

## 2. Types of Buildings
- **By Occupancy/Use:** Residential (bungalows, duplexes, flats), Educational (schools, lecture halls), Institutional (hospitals, prisons), Commercial (offices, malls, banks), Assembly (auditoria, stadiums, worship centres), Industrial (factories, warehouses), Storage/Agricultural.
- **By Construction System:**
  - *Load-bearing masonry:* brick/sandcrete walls transfer loads directly to strip foundations (typically $\\le 3\\text{–}4$ storeys).
  - *Framed structures (RC or Steel):* beams + columns carry all loads; walls are lightweight infill partitions (multi-storey & high-rise).
  - *Composite / Prefabricated / Modular:* factory-built elements assembled rapidly on site.
- **By Height:** Low-rise ($\\le 3\\text{–}4$ storeys), Mid-rise (5–12 storeys), High-rise ($> 12$ storeys / $> 35\\text{ m}$), Supertall ($> 300\\text{ m}$).

## 3. Building Components (Substructure vs Superstructure)
- **Substructure** *(below ground / up to ground-floor slab / DPC)*: excavation, blinding, **foundation**, foundation walls, ground beams, **hardcore**, sand blinding, **DPM (damp-proof membrane)**, **oversite concrete slab**, basement retaining walls.
- **Superstructure** *(above DPC)*: columns, beams, walls/partitions, lintels, upper floor slabs, **staircases**, doors/windows, **roof structure & covering**, ceiling, finishes, and building services.

## 4. Foundation Systems
The foundation safely spreads building loads into underlying soil/rock to avoid **bearing capacity failure** and excessive/differential **settlement**.
- **Shallow Foundations** ($D_f \\le B$, depth $\\le$ width): *Strip* (under load-bearing walls), *Pad/Isolated* (under individual columns), *Combined* (two closely spaced columns), *Raft/Mat* (covers entire footprint on weak or variable soil).
- **Deep Foundations** ($D_f > B$): *Piles* (driven precast/steel or bored RC — transferring load by **end bearing**, **skin friction**, or both), *Piers/Caissons* (deep bridge/heavy marine foundations). *(See Topic 7 for design calculations.)*

## 5. Walls and Partitions
- **Load-bearing walls:** carry roof/floor loads + self-weight (solid masonry, RC shear walls, 225 mm grouted/solid blocks).
- **Non-load-bearing / Partition walls:** divide internal space only (150 mm hollow sandcrete blocks, drywall/gypsum stud partitions, glass partitions, timber frames).
- **Retaining walls:** resist lateral earth/water pressure (gravity, cantilever, counterfort, sheet-pile).
- **Essential Wall Details:** **Damp-Proof Course (DPC)** 150 mm above external ground level prevents capillary moisture rise; **lintels** span openings above doors/windows; **bonding patterns** (stretcher, Flemish, English bond) prevent aligned vertical weak joints; **plaster/render** protects surfaces.

## 6. Floors and Flooring Systems
- **Ground-Supported Floors:** compacted subsoil $\\to$ **hardcore** (150–300 mm crushed stone/broken brick to resist capillary rise & create level base) $\\to$ sand blinding $\\to$ **DPM** (polythene sheet) $\\to$ **oversite concrete slab** (100–150 mm) $\\to$ **screed** $\\to$ final floor finish.
- **Suspended Floors (upper storeys or expansive clay soils):** one-way/two-way RC solid slabs, **ribbed/waffle slabs**, **hollow-pot/beam-and-block**, **flat slabs** (no beams, punched-shear checked), **composite metal-deck steel floors**, or timber joist floors.
- **Common Floor Finishes:** ceramic/porcelain tiles, **terrazzo**, marble/granite, epoxy coatings (factories), hardwood/laminate, vinyl/rubber, polished concrete screed.

## 7. Roofs and Roofing Materials
- **Flat Roofs** (pitch $< 10^\\circ$): RC slabs with waterproof screed, falls (~1:40 to 1:60), bituminous/EPDM membranes, roof drains/parapets (useful as terraces or plant decks).
- **Pitched / Sloped Roofs** (pitch $\\ge 10^\\circ$): shed/mono-pitch, gable, hip, gambrel, mansard, saw-tooth (north-light industrial). Timber or steel trusses support purlins and covering sheets.
- **Roofing Materials:** long-span coated aluminium sheets, **corrugated galvanised iron (CGI)**, stone-coated steel tiles, clay/concrete tiles, fibre-cement sheets, polycarbonate skylight panels, green roofs. *(Key components: ridge cap, hip, valley, eaves, fascia board, gutter, soffit, wall plate, tie beam, rafter, strut, purlin.)*

## 8. Doors and Windows
- **Doors** (access, security, privacy, fire compartmentation): **Flush** (hollow/solid core), **Panelled**, **Steel/Security**, **Sliding**, **Folding/Bi-fold**, **Revolving**, **Fire-rated**, **Roller shutters**.
- **Windows** (light, ventilation, view, thermal control): **Casement** (hinged side), **Sliding**, **Awning/Top-hung**, **Louvre** (adjustable ventilation), **Fixed/Picture**, **Sash**.
- **Key Frame Parts:** jambs, head, sill (with drip throat outside!), mullion (vertical divider), transom (horizontal divider), architrave, ironmongery (hinges, locks, closers).

## 9. Stairs and Staircases
Connect floor levels safely and comfortably. Key terminology & ergonomics:
- **Rise ($R$):** vertical height of one step (~150–175 mm).
- **Going / Tread ($G$):** horizontal depth of one step (~250–300 mm).
- **Ergonomic Comfort Rule (Blondel’s Rule):**
  $$2R + G \\approx 550\\text{–}650\\text{ mm} \\quad (\\text{ideal } \\approx 600\\text{ mm})$$
- **Components:** riser, tread, nosing, waist (slab thickness), stringer, landing, baluster/spindle, **handrail** (900–1000 mm height), newel post, headroom ($\\ge 2.0\\text{ m}$).
- **Configurations:** straight-flight, **dog-legged (half-turn)**, **quarter-turn (L-shape)**, open-well, **helical/spiral** (compact but less safe for heavy traffic/fire egress).

## 10. Finishing Materials
Protect structural fabric from weathering/abrasion and deliver aesthetics:
- **Plastering & Rendering:** cement–sand mortar (typically 1:4 external render, 1:6 internal plaster), gypsum plaster, POP (Plaster of Paris) ceilings.
- **Painting & Coatings:** primer $\\to$ undercoat $\\to$ finishing coats (emulsion for interior walls, gloss/oil for timber & metal, weather-shield/textured acrylic externally, epoxy/anti-corrosion on steel).
- **Tiling, Cladding & Ceilings:** ceramic/porcelain wall tiles, granite/aluminium composite panels (ACP), suspended acoustic ceiling grids, gypsum board, PVC ceiling strips.

## 11. Building Services (MEP & Life-Safety Systems)
Modern buildings function like living organisms via integrated services:
- **Water Supply & Plumbing:** borehole/mains intake, overhead/underground storage tanks, hot/cold distribution, sanitary appliances, traps (water seals against sewer odour), soil/waste/vent stacks, septic tank + soakaway / municipal sewer.
- **Electrical Services:** distribution boards (DB), earthing & bonding, lightning arrestors, miniature circuit breakers (MCBs), RCDs, sockets, lighting, standby generators/solar PV inverters.
- **HVAC & Mechanical:** cross-ventilation, extract fans, split/VRF/chiller air conditioning, **lifts/elevators**, escalators.
- **Fire Protection:** smoke/heat detectors, fire alarms, extinguishers, hose reels, wet/dry risers, automatic sprinklers, emergency lighting & exit signage.
- **Telecommunications & Smart Automation:** structured cabling, fibre, CCTV, access control, building management systems (BMS).`,
    keyEquations: [
      { label: 'Blondel’s Stair Ergonomic Rule', expression: '2R + G \\approx 600\\text{ mm} \\quad (550\\text{–}650\\text{ mm})', note: 'R = riser height, G = going (tread depth); typical pitch 25°–42°.' },
      { label: 'Number of Risers', expression: 'N_R = \\frac{H_{\\text{floor-to-floor}}}{R}, \\qquad N_G = N_R - 1', note: 'In a single continuous flight, there is always one fewer tread/going than risers.' },
    ],
    examTips: [
      'Do NOT confuse **DPC** (Damp-Proof *Course*, narrow strip inside walls 150 mm above external ground) with **DPM** (Damp-Proof *Membrane*, continuous sheet under ground-floor slab).',
      'Memorise **Blondel’s formula** $2R + G \\in [550, 650]\\text{ mm}$ and remember **number of treads = risers − 1** in each straight flight.',
      'Be able to sketch and label a **ground-supported floor section** from compacted soil upward: Hardcore → Sand blinding → DPM → Oversite concrete → Screed → Finish.',
    ],
  },
  {
    id: 'cee101-t05',
    courseId: 'cee-101',
    courseCode: 'CEE 101',
    orderIndex: 5,
    title: 'Surveying and Measurement',
    coverageStatus: 'full_note_generated',
    coverageNote: 'Complete textbook note covering all 11 surveying sub-topics, formulas, reductions, and error classification.',
    estimatedMinutes: 65,
    slideRefs: [],
    objectives: [
      'Define surveying, differentiate plane vs geodetic surveying, and apply the two fundamental principles of surveying.',
      'Explain procedures, equipment, and booking for chain, compass, levelling, theodolite, contouring, and plane table surveys.',
      'Compute reduced levels using Rise & Fall and Height of Collimation methods with arithmetic checks.',
      'Classify and correct gross, systematic, and random errors in distance, angle, and elevation measurements.',
    ],
    fullNoteMarkdown: `## 1. Introduction to Surveying
**Surveying** is the art and science of determining the **relative positions of points** on, above, or beneath the Earth’s surface through direct or indirect measurements of **horizontal distances, vertical distances (elevations), and horizontal/vertical angles**, and representing them as maps, plans, profiles, or digital coordinates.
- **Plane Surveying:** assumes the Earth is a **flat plane** (valid for small areas $< 250\\text{ km}^2$ — buildings, campuses, small roads).
- **Geodetic Surveying:** accounts for the **curvature of the Earth** (ellipsoidal/spherical trigonometry — national grids, long highways, satellite geodesy).
- **Common Survey Types:** Topographic, Cadastral (property boundaries), Engineering/Setting-out, Hydrographic (rivers/harbours), Mine/Tunnel, Photogrammetric/LiDAR.

## 2. Two Fundamental Principles of Surveying
1. **Work from the Whole to the Part:** First establish high-precision primary control points enclosing the entire site, then fill in secondary and minor details inward. *(Purpose: **prevent accumulation of errors** and localise mistakes!)*
2. **Locate a New Point by at Least Two Independent Measurements:** Any point $C$ is fixed relative to known baseline $AB$ using: two distances (triangulation/chain), one distance + one angle (polar/traverse), or two angles (intersection).

## 3. Chain Surveying (Linear Measurement Only)
Simplest method suitable for **small, flat, open sites** with minimal detail. Measures only **horizontal distances** dividing the area into **well-conditioned triangles** (all interior angles ideally between **$30^\\circ$ and $120^\\circ$** — equilateral best!).
- **Key Lines:** *Base line* (longest control line), *Tie lines* (locate interior details & check accuracy), *Check lines* (verify triangle plotting).
- **Offsets:** *Perpendicular* ($90^\\circ$, using optical square/cross staff) or *Oblique* measurements from chain line to features (fences, corners).
- **Equipment:** 20 m/30 m steel/metric chain or tape, ranging rods, arrows (chain pins), pegs, plumb bob, optical square, field book.

## 4. Compass Surveying (Linear + Magnetic Bearing)
Used where chaining triangles is obstructed (bush, irregular paths). Measures **horizontal angles/bearings** relative to **Magnetic North** using a **Prismatic Compass** (Whole Circle Bearing, WCB: $0^\\circ\\text{–}360^\\circ$ clockwise from North) or **Surveyor’s Compass** (Quadrantal/Reduced Bearing, RB: $0^\\circ\\text{–}90^\\circ$ from N/S toward E/W).
- **Fore Bearing (FB) vs Back Bearing (BB):** $\\text{BB} = \\text{FB} \\pm 180^\\circ$ ($+$ if $\\text{FB} < 180^\\circ$, $-$ if $\\text{FB} \\ge 180^\\circ$).
- **Magnetic Declination ($\\delta$):** angle between **True North** and **Magnetic North** (True Bearing = Magnetic Bearing $+ \\text{East}$ or $- \\text{West}$).
- **Local Attraction:** deflection of compass needle caused by iron pipes, power cables, vehicles, or magnetic rock — detected when $|\\text{BB} - \\text{FB}| \\ne 180^\\circ$.

## 5. Levelling (Vertical Measurement)
Determines **elevations / Reduced Levels (RL)** relative to a **datum** (e.g., Mean Sea Level, MSL) or **Bench Mark (BM)** using a **Dumpy/Automatic/Digital Level** and a graduated **levelling staff** (e.g., E-staff).
- **Key Terms:**
  - **Backsight (BS):** *first* staff reading taken on a point of known RL after setting up the instrument.
  - **Foresight (FS):** *last* staff reading taken before moving the instrument or closing the run.
  - **Intermediate Sight (IS):** any reading between BS and FS from the same setup.
  - **Turning/Change Point (CP):** firm point receiving *both* an FS (from old setup) and a BS (from new setup).

### Two Reduction Methods
1. **Height of Instrument / Collimation (HI) Method:**
   $$\\text{HI} = \\text{RL}_{\\text{known}} + \\text{BS}, \\qquad \\text{RL}_{\\text{new}} = \\text{HI} - (\\text{IS or FS})$$
   *Arithmetic Check:* $\\Sigma\\text{BS} - \\Sigma\\text{FS} = \\text{Last RL} - \\text{First RL}$ *(does NOT check IS readings individually!)*.
2. **Rise and Fall Method:**
   $$\\text{Difference} = \\text{Previous Reading} - \\text{Current Reading}$$
   Positive = **Rise** ($+$), Negative = **Fall** ($-$).
   *Arithmetic Check:* $\\Sigma\\text{BS} - \\Sigma\\text{FS} = \\Sigma\\text{Rise} - \\Sigma\\text{Fall} = \\text{Last RL} - \\text{First RL}$ *(checks ALL readings including IS!)*.

## 6. Theodolite Surveying
A **theodolite** (optical or electronic) is a precision instrument for measuring both **horizontal angles** and **vertical angles** (to seconds of arc), setting out straight lines, prolonged alignments, curves, and tacheometry.
- **Temporary Adjustments:** (1) Setting up & centering over station (plumb bob/optical plummet), (2) Levelling (foot screws + plate bubble), (3) Focusing eyepiece & objective (eliminating **parallax**).
- **Face Left (FL) & Face Right (FR):** averaging readings taken on both faces eliminates **index/collimation/trunnion-axis** instrumental errors!
- **Modern Successor:** **Total Station** (electronic theodolite + EDM laser + microprocessor) records $3\\text{D}$ coordinates $(E, N, Z)$ automatically.

## 7. Contouring
A **contour line** connects points of **equal elevation** on a map.
- **Contour Interval (CI):** constant vertical spacing between successive contours (e.g., 0.5 m flat site, 5 m hilly).
- **Key Properties:**
  - Closely spaced contours = **steep slope**; widely spaced = **gentle slope**; equal spacing = **uniform slope**.
  - Closed contours with higher values inside = **hill**; lower values inside = **pond/depression**.
  - Contours **never cross** (except vertical overhang/cliff) and **never end abruptly** inside the map boundary.
  - V-shapes pointing **upstream (uphill)** = valley/stream; pointing **downhill** = ridge/spur.
- **Uses:** earthwork cut-and-fill volume estimation, reservoir capacity, drainage/watershed delineation, optimal road/canal routing.

## 8. Plane Table Surveying
A graphical field method where **surveying and plotting happen simultaneously** on a drawing board mounted on a tripod (equipped with alidade, trough compass, plumb bob/fork, spirit level).
- **Four Methods:** *Radiation* (all rays from one central station), *Intersection* (distant/inaccessible points from two stations), *Traversing* (closed/open control loop), *Resection* (fixing occupied station from 2 or 3 known points).
- **Advantage:** quick visual check of completeness on site; **disadvantage:** unsuitable in wet/windy weather and less precise than total station/theodolite.

## 9. Surveying Instruments Summary
| Instrument | Primary Function |
| :--- | :--- |
| **Steel Tape / Chain / EDM** | Linear horizontal/slope distance measurement |
| **Prismatic Compass** | Magnetic bearings (WCB) |
| **Automatic / Digital Level + Staff** | Differential levelling & elevation profiles |
| **Theodolite** | Precise horizontal & vertical angles |
| **Total Station** | Integrated angles + EDM distances + 3D $(E, N, Z)$ logging |
| **GNSS / RTK-GPS Receiver** | Centimetre-level satellite positioning & national grids |
| **LiDAR / UAV Drone** | Rapid aerial mapping, DEMs, stockpile volumes |
| **Planimeter** | Measuring irregular plan areas |

## 10. Measurement of Distances and Angles
- **Distances:** pacing (rough), chaining/taping (precise short lengths with corrections for **temperature, pull/tension, sag, slope, and standardisation**), tacheometry (stadia hairs: $D = KS + C$, typically $K=100, C=0$), **EDM** (time-of-flight/phase shift of infrared/laser waves).
- **Horizontal Angles:** measured by **repetition** (cumulative averaging) or **reiteration** (horizon closing to $360^\\circ$).

## 11. Errors in Surveying
All measurements contain uncertainty classified into three categories:
1. **Gross Errors (Blunders/Mistakes):** human carelessness (misreading 6 as 9, transposing digits, forgetting a tape length). Eliminated by **independent check readings & arithmetic checks**.
2. **Systematic (Cumulative) Errors:** follow a known mathematical/physical law and bias measurements in one direction (tape too short/long, thermal expansion, sag, collimation error, Earth curvature & atmospheric refraction). **Corrected mathematically or eliminated by procedure** (e.g., balancing BS & FS distances eliminates curvature, refraction, and collimation error!).
3. **Random (Accidental) Errors:** small, unpredictable residual variations left after removing blunders and systematic errors. Follow **Gaussian normal distribution** — tend to compensate with repeated observations (adjusted via **Bowditch / Transit / Least-Squares** adjustment).`,
    keyEquations: [
      { label: 'Slope Correction (Tape)', expression: 'C_s = -\\frac{h^2}{2L} \\quad (\\text{or } D = L\\cos\\theta)', note: 'Always negative because slope distance L exceeds horizontal distance D.' },
      { label: 'Height of Instrument & Rise/Fall Check', expression: '\\sum \\text{BS} - \\sum \\text{FS} = \\text{RL}_{\\text{last}} - \\text{RL}_{\\text{first}}', note: 'Rise & Fall adds a second check: equals ΣRise − ΣFall.' },
      { label: 'Curvature + Refraction Correction', expression: 'c_{cr} = -0.0673\\,d^2 \\quad (d\\text{ in km},\\; c_{cr}\\text{ in m})', note: 'Equalising BS and FS distances cancels curvature, refraction, and collimation errors.' },
      { label: 'Angular Misclosure (Closed Polygon Traverse)', expression: '\\sum \\theta_{\\text{interior}} = (2n - 4)\\times 90^\\circ', note: 'For n sides, exterior angle sum equals (2n + 4) × 90°.' },
    ],
    examTips: [
      'Always explain why **equal BS and FS distances** are critical in levelling: they automatically cancel **line-of-collimation error, Earth curvature, and atmospheric refraction**.',
      'Be ready to reduce a 5–8 row level book table using **Rise & Fall** and verify the triple check: $\\Sigma\\text{BS} - \\Sigma\\text{FS} = \\Sigma\\text{Rise} - \\Sigma\\text{Fall} = \\text{Last RL} - \\text{First RL}$.',
      'Watch WCB vs RB questions: $120^\\circ$ WCB = $\\text{S }60^\\circ\\text{ E}$; $225^\\circ$ WCB = $\\text{S }45^\\circ\\text{ W}$; $315^\\circ$ WCB = $\\text{N }45^\\circ\\text{ W}$.',
    ],
  },
  {
    id: 'cee101-t06',
    courseId: 'cee-101',
    courseCode: 'CEE 101',
    orderIndex: 6,
    title: 'Structural Engineering Fundamentals',
    coverageStatus: 'full_note_generated',
    coverageNote: 'Complete textbook note covering all 10 structural engineering fundamentals sub-topics with derivations and worked intuition.',
    estimatedMinutes: 65,
    slideRefs: [],
    objectives: [
      'Differentiate major structural systems, types of structures, and load paths from roof down to foundation.',
      'Classify dead, live/imposed, wind, seismic, snow, earth/water, and thermal loads.',
      'Explain structural stability, determinacy, equilibrium equations, and load-transfer mechanisms in beams, columns, slabs, trusses, and frames.',
      'Calculate axial stress, strain, elongation, Young’s modulus, factor of safety, and simple beam support reactions.',
    ],
    fullNoteMarkdown: `## 1. Introduction to Structural Systems
A **structural system** is an assembly of interconnected load-bearing elements arranged to receive applied loads and transfer them safely along a **continuous load path** into the supporting ground while preserving **strength** (no fracture/yield), **stiffness/serviceability** (limited deflection, cracking, vibration), and **stability** (no overturning, sliding, or buckling).

Typical building **gravity load path**:
$$\\text{Slab} \\longrightarrow \\text{Beams} \\longrightarrow \\text{Columns / Load-Bearing Walls} \\longrightarrow \\text{Foundations} \\longrightarrow \\text{Soil / Rock}$$

## 2. Types of Structures
- **Trusses:** triangulated pin-jointed members carrying predominantly **axial tension or compression** (roofs, long-span bridges, transmission towers).
- **Frames (Moment Frames):** beams and columns joined rigidly to carry **axial force, shear force, and bending moment** (multi-storey buildings, portals).
- **Arches & Vaults:** curved forms carrying load predominantly in **pure compression** (masonry bridges, dams, domes).
- **Cables & Suspension/Cable-Stayed Systems:** high-strength wires carrying **pure tension** (long-span bridges, stadium roofs).
- **Shells & Plates/Slabs:** thin curved or flat surface structures carrying 2D stresses (silos, domes, water tanks, floor slabs).
- **Retaining & Mass Gravity Structures:** resist lateral earth/water pressures primarily through **self-weight** (gravity dams, retaining walls).

## 3. Loads Acting on Structures
Engineers design for combinations of **vertical (gravity)**, **lateral**, and **environmental** actions:
- **Permanent Actions (Dead Loads, $G_k$)**
- **Variable Actions (Live / Imposed Loads, $Q_k$)**
- **Wind Loads ($W_k$)**
- **Seismic / Earthquake Loads ($E_k$)** — inertial forces proportional to structural mass ($F = ma$).
- **Soil & Hydrostatic Water Pressure** (basements, retaining walls, dams, tanks).
- **Thermal, Shrinkage & Settlement Effects** (long bridges need expansion joints!).
- **Accidental / Impact Loads** (vehicle collision, blasts, crane braking).

### Ultimate Limit State (ULS) vs Serviceability Limit State (SLS)
- **ULS (Safety):** prevents collapse/yielding using factored loads (e.g., Eurocode $1.35G_k + 1.5Q_k$; BS 8110 $1.4G_k + 1.6Q_k$).
- **SLS (Comfort & Durability):** limits deflection (e.g., span/250), crack width, and floor vibration using **unfactored loads** ($1.0G_k + 1.0Q_k$).

## 4. Dead Loads and Live Loads
- **Dead Loads (Permanent, $G_k$):** self-weight of structure and permanently fixed items (slabs, beams, columns, walls, screeds, fixed HVAC, roofing). Computed accurately from unit weight $\\gamma$ ($\\text{kN/m}^3$):
  - *Reinforced concrete:* $\\approx 24\\text{–}25\\text{ kN/m}^3$
  - *Plain concrete:* $\\approx 22\\text{–}24\\text{ kN/m}^3$
  - *Structural steel:* $\\approx 78.5\\text{ kN/m}^3$
  - *Water:* $\\approx 9.81\\text{–}10\\text{ kN/m}^3$
  - *Brick/Block masonry:* $\\approx 18\\text{–}22\\text{ kN/m}^3$ (solid); hollow sandcrete lower.
- **Live / Imposed Loads (Variable, $Q_k$):** movable, temporary loads from occupancy (people, furniture, vehicles, stored goods). Specified by codes (e.g., residences $\\sim 1.5\\text{–}2.0\\text{ kN/m}^2$, offices $\\sim 2.5\\text{–}3.0\\text{ kN/m}^2$, classrooms $\\sim 3.0\\text{–}4.0\\text{ kN/m}^2$, assembly/library stacks higher).

## 5. Wind Loads
Dynamic lateral pressure exerted by moving air on walls, roofs, towers, and bridges. Converts kinetic energy into stagnation pressure:
$$q_b = \\frac{1}{2}\\,\\rho_{\\text{air}}\\,v^2 \\qquad (\\rho_{\\text{air}} \\approx 1.25\\text{ kg/m}^3,\\; q_b \\approx 0.613\\,v^2\\text{ Pa with } v\\text{ in m/s})$$
Design wind pressure $p = q_b \\cdot C_p \\cdot C_e$, accounting for **building height, terrain roughness, exposure, and external/internal pressure coefficients** ($+C_p$ = windward push; $-C_p$ = leeward/roof **suction/uplift** — why poorly anchored Nigerian roofs blow off during Harmattan/rainstorm squalls!).

## 6. Structural Stability
A structure is **stable** if small perturbations or full design loads do not cause rigid-body movement or sudden geometric collapse:
- **Overturning:** resisting moment $\\ge \\text{FoS} \\times$ overturning moment (typically $\\text{FoS} \\ge 1.5\\text{–}2.0$).
- **Sliding:** resisting friction force $\\ge \\text{FoS} \\times$ horizontal driving force.
- **Buckling:** slender compression columns fail suddenly sideways well below material crushing strength (**Euler critical load**):
  $$P_{cr} = \\frac{\\pi^2 E I}{(K L)^2}$$
- **Lateral Bracing / Shear Walls:** resist horizontal wind/seismic drift in tall frames (diagonal **cross-bracing**, RC shear walls, moment-resisting joints).

## 7. Beams, Columns and Slabs
| Element | Primary Load Mode | Dominant Internal Actions |
| :--- | :--- | :--- |
| **Beam** | Horizontal spanning member carrying slab/wall loads | **Bending moment ($M$) & Shear force ($V$)** (tension bottom/compression top for sagging) |
| **Column** | Vertical compression member transferring beam loads downward | **Axial compression ($P$)** + bending/buckling ($M$) |
| **Slab** | Horizontal planar surface receiving occupancy loads directly | **Two-way or one-way bending** + punching shear at flat-slab columns |

## 8. Trusses and Frames
- **Plane Truss Assumptions:** straight members connected by **frictionless pins**, loads applied **only at joints**, member self-weight neglected/lumped at joints $\\implies$ every bar carries **pure axial tension (tie)** or **pure axial compression (strut)**.
- **Static Determinacy Check for Plane Trusses** ($m$ = members, $j$ = joints, $r$ = support reactions):
  - $m + r = 2j$: statically determinate (if geometrically stable)
  - $m + r < 2j$: **unstable mechanism** (collapses!)
  - $m + r > 2j$: statically indeterminate (redundant members)
- **Frames:** joints are **rigid/fixed** so angle between beam and column stays constant under load, allowing frames to resist **lateral sway** without diagonal braces.
- **Analysis Methods:** Method of Joints, Method of Sections (for trusses); Equilibrium + Shear/Bending Moment Diagrams (SFD/BMD) for beams/frames.

## 9. Stress and Strain (Hooke’s Law)
- **Normal (Axial) Stress:** internal resisting force per unit cross-sectional area:
  $$\\sigma = \\frac{F}{A} \\quad (\\text{Pa} = \\text{N/m}^2,\\; 1\\text{ MPa} = 1\\text{ N/mm}^2)$$
- **Axial Strain:** fractional change in length (dimensionless):
  $$\\varepsilon = \\frac{\\Delta L}{L_0}$$
- **Hooke’s Law (linear-elastic region):**
  $$\\sigma = E\\,\\varepsilon \\implies \\Delta L = \\frac{F L}{A E}$$
- **Shear Stress:** $\\tau = V/A$ (acts *parallel* to the cross-section).
- **Factor of Safety (FoS):**
  $$\\text{FoS} = \\frac{\\sigma_{\\text{failure / yield}}}{\\sigma_{\\text{allowable / working}}}$$

## 10. Equilibrium of Forces
A stationary structure must be in **static equilibrium** — zero net translation and zero net rotation!
- **2D (Coplanar) Equilibrium Equations (3 equations):**
  $$\\sum F_x = 0, \\qquad \\sum F_y = 0, \\qquad \\sum M_O = 0$$
- **3D Spatial Equilibrium (6 equations):** $\\sum F_x = \\sum F_y = \\sum F_z = 0$ and $\\sum M_x = \\sum M_y = \\sum M_z = 0$.
- **Support Types & Reaction Counts (2D):**
  - *Roller support:* **1** reaction (perpendicular to surface; allows sliding & rotation).
  - *Pin / Hinge support:* **2** reactions ($R_x, R_y$; prevents translation, allows rotation).
  - *Fixed / Cantilever support:* **3** reactions ($R_x, R_y, M$; prevents translation AND rotation).`,
    keyEquations: [
      { label: 'Axial Stress, Strain & Elongation', expression: '\\sigma = \\frac{F}{A}, \\quad \\varepsilon = \\frac{\\Delta L}{L}, \\quad \\Delta L = \\frac{FL}{AE}', note: '1 MPa = 1 N/mm² = 10⁶ Pa.' },
      { label: '2D Static Equilibrium', expression: '\\sum F_x = 0, \\quad \\sum F_y = 0, \\quad \\sum M = 0', note: 'Supports: Roller = 1, Pin = 2, Fixed = 3 unknown reactions.' },
      { label: 'Plane Truss Determinacy', expression: 'm + r = 2j', note: 'm = members, r = reactions, j = joints.' },
      { label: 'Euler Buckling Load', expression: 'P_{cr} = \\frac{\\pi^2 E I}{(K L)^2}', note: 'Effective length KL depends on end fixity (pin-pin K=1.0, fixed-free K=2.0, fixed-fixed K=0.5).' },
      { label: 'Dynamic Wind Pressure', expression: 'q_b = \\frac{1}{2}\\rho_{\\text{air}} v^2 \\approx 0.613\\,v^2\\text{ Pa}', note: 'Pressure scales with the SQUARE of wind speed!' },
    ],
    examTips: [
      'Watch unit traps: convert $\\text{kN} \\to \\text{N}$ ($\\times 10^3$), $\\text{m} \\to \\text{mm}$ ($\\times 10^3$), and remember **$1\\text{ MPa} = 1\\text{ N/mm}^2$** (working in N and mm is the fastest error-proof exam habit!).',
      'Memorise Eurocode vs BS 8110 ULS combinations: **EC = $1.35G + 1.5Q$**, **BS = $1.4G + 1.6Q$**.',
      'For **dynamic wind pressure**, doubling wind speed **quadruples ($4\\times$)** wind pressure — a classic MCQ trap.',
    ],
  },
];
