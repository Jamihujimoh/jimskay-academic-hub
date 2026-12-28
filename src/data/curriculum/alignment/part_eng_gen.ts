import type { AlignmentEntry } from './part_stem_math';

/**
 * Supplemental textbook sections ensuring every MEE 101, GET 101, GST 111,
 * BIO 101, and LIB 001 topic note covers every concept and cross-topic
 * question subtopic appearing in their 5,000-question banks.
 */

const MEE_FLUIDS_HEAT_NOTE = `
## Question-Bank Mastery Addendum: Fluids & Heat Cross-Topic Essentials
- **Continuity Equation (incompressible steady pipe flow):** $A_1 v_1 = A_2 v_2$ with $A = \\frac{\\pi d^2}{4}$. Halving internal diameter $d$ cuts cross-sectional area by $4\\times$ and **quadruples** velocity ($v_2 = 4v_1$).
- **Three Modes of Heat Transfer:** Conduction ($q = -kA\\frac{dT}{dx}$), Convection ($q = hA\\Delta T$), and Radiation ($q = \\varepsilon\\sigma A T^4$).
- **First Law of Thermodynamics:** $\\Delta U = Q - W$ (energy is conserved across heat, work, and internal energy).`;

const GET_CORE_FOUNDATIONS_NOTE = `
## Question-Bank Mastery Addendum: Cross-Topic Engineering Practice Essentials
- **Engineering Family Roles:** Chartered/Registered Engineer (design & innovation), Engineering Technologist (implementation & operations), Technician (testing, diagnostics & maintenance), and Craftsman/Artisan (skilled fabrication) — every cadre is indispensable.
- **Engineering Ethics:** Avoid undisclosed vendor gifts and conflicts of interest; disclose limitations honestly and place **public health, safety, and welfare paramount** (COREN/NSE/IEEE canons).
- **Hierarchy of Controls (Safety Hierarchy):** Ordered from most effective to least: **(1) Elimination → (2) Substitution → (3) Engineering Controls → (4) Administrative Controls → (5) PPE** (always the last resort!).
- **Risk & Reliability:** Series system reliability multiplies ($R_s = \\prod R_i < \\min R_i$); parallel redundant reliability increases ($R_{\\text{par}} = 1 - \\prod(1 - R_i) > \\max R_i$).
- **Simple Payback Period:** $\\text{Payback (yr)} = \\frac{\\text{Capital Expenditure (CapEx)}}{\\text{Annual Net Savings}}$.`;

const BIO_CORE_FOUNDATIONS_NOTE = `
## Question-Bank Mastery Addendum: Cross-Topic Biology Essentials
- **Cell Water Potential:** $\\Psi = \\Psi_s + \\Psi_p$ (solute potential $\\Psi_s \\le 0$; pressure potential $\\Psi_p \\ge 0$ in turgid plant cells). Water always moves from **higher (less negative) $\\Psi$** to **lower (more negative) $\\Psi$**.
- **Enzymology:** Enzymes lower activation energy $E_a$ without altering $\\Delta G$ or equilibrium; competitive inhibitors increase apparent $K_m$ (same $V_{\\max}$), non-competitive lower $V_{\\max}$ (same $K_m$).
- **Cellular Respiration:** Glycolysis (cytosol, net 2 ATP) → Link reaction → Krebs cycle (matrix) → Oxidative phosphorylation / ETC (inner mitochondrial membrane, $\\sim 28$–$32$ ATP).
- **Cell Division:** Mitosis produces **2 genetically identical diploid** cells (growth/repair); Meiosis produces **4 genetically distinct haploid** gametes via crossing over & independent assortment.
- **Molecular Genetics:** Central Dogma: DNA $\\xrightarrow{\\text{transcription}}$ mRNA $\\xrightarrow{\\text{translation}}$ Protein (semiconservative DNA replication via DNA polymerase $5'\\to 3'$).`;

const LIB_CORE_FOUNDATIONS_NOTE = `
## Question-Bank Mastery Addendum: Cross-Topic Library & Information Essentials
- **Dewey Decimal Classification (DDC) Main Classes (Hundreds):** $000$ Generalities/CS, $100$ Philosophy, $200$ Religion, $300$ Social Sciences, $400$ Language, $500$ Science, $600$ Technology, $700$ Arts, $800$ Literature, $900$ History/Geography. Truncate any decimal call number down to its leading hundred (e.g., \`10.10\` → main class **$000$ / $0$**).
- **Information Retrieval:** Combine Boolean operators (**AND** narrows, **OR** broadens, **NOT** excludes), phrase quotes \`"..."\`, and truncation \`*\`.
- **Classification & Cataloguing:** LCC uses alphanumeric subject classes; DDC uses pure numeric hierarchy; OPAC searches by author, title, subject, keyword, or ISBN.
- **CRAAP Source Evaluation:** **C**urrency, **R**elevance, **A**uthority, **A**ccuracy, **P**urpose.
- **Academic Integrity:** Cite every quote, paraphrase, table, and borrowed idea to prevent plagiarism, patchwriting, and self-plagiarism.`;

const GET_IDS = Array.from({ length: 21 }, (_, i) => `get101-t${String(i + 1).padStart(2, '0')}`);
const BIO_IDS = Array.from({ length: 24 }, (_, i) => `bio101-t${String(i + 1).padStart(2, '0')}`);
const LIB_IDS = Array.from({ length: 20 }, (_, i) => `lib001-t${String(i + 1).padStart(2, '0')}`);
const MEE_FLUID_IDS = [
  'mee101-t01', 'mee101-t02', 'mee101-t05', 'mee101-t07',
  'mee101-t10', 'mee101-t11', 'mee101-t12', 'mee101-t13', 'mee101-t14',
];

const SPECIFIC_MEE: Record<string, string> = {
  'mee101-t03': `
## Question-Bank Mastery Addendum: First-Principles Modelling & Analysis vs Synthesis
- **First-principles modelling:** Constructing simplified free-body diagrams and control-volume balances catches *garbage-in, garbage-out* errors in FEA/CFD simulations immediately using conservation laws and order-of-magnitude checks.
- **Analysis vs synthesis:** **Analysis** breaks a given physical system down into governing equations to predict performance; **synthesis** combines physics, materials, and constraints creatively to *invent* a new design meeting a need. Engineers alternate iteratively between both.`,
  'mee101-t04': `
## Question-Bank Mastery Addendum: Tribology
**Tribology** is the science and engineering of interacting surfaces in relative motion — uniting **friction, wear, and lubrication**. Proper tribological design (bearing selection, surface hardening, oil film thickness) drastically lowers parasitic energy losses and prevents seizure in rotating machinery.`,
  'mee101-t06': `
## Question-Bank Mastery Addendum: Cavitation
**Cavitation** occurs inside centrifugal pump impellers and ship propellers when local static pressure drops **below the liquid's vapour pressure**. Vapour bubbles form and subsequently **implode violently** in higher-pressure zones, creating shock waves and micro-jets that pit and erode metallic blades.`,
  'mee101-t09': `
## Question-Bank Mastery Addendum: DFMA Principles
**Design for Manufacturing and Assembly (DFMA)** simplifies part geometry, minimizes unique fasteners and part count, and standardizes tolerances early. Because roughly **70% of a product's total manufacturing cost** is locked in during conceptual design, DFMA delivers massive cost and quality gains.`,
  'mee101-t10': `
## Question-Bank Mastery Addendum: Additive Aerospace Parts
Rocket engine builders 3D-print regenerative cooling nozzles and turbopump manifolds as **single-piece metal additive manufacturing (AM)** parts to eliminate hundreds of welds/brazed leak paths, incorporate complex internal cooling channels impossible to machine, reduce mass, and improve heat-transfer reliability.`,
};

const SPECIFIC_GET: Record<string, string> = {
  'get101-t02': `
### Evolutionary Stages of Engineering
Engineering evolved from **craft/empirical trial-and-error** (ancient irrigation, pyramids) → **mechanical/industrial power** (steam engines, factory tooling) → **scientific/analytical engineering** (Maxwell, thermodynamics, electronics) → **systems, digital & sustainable engineering** (cyber-physical systems, AI, net-zero life-cycle design).`,
  'get101-t03': `
### Technological Determinism vs Social Shaping
- **Technological determinism** claims technology develops autonomously and drives social change unilaterally.
- **Social shaping of technology (SST)** argues that human values, economics, culture, politics, and regulations actively shape *which* technologies are designed, funded, and adopted.`,
  'get101-t04': `
### Triad Distinctions: Science vs Engineering vs Technology
- **Science** seeks to **understand** nature (discover laws, explain *why*).
- **Engineering** **applies** science & maths under constraints (cost, safety, time) to **design** solutions (*how*).
- **Technology** comprises the resulting **tools, artifacts, processes, and systems** deployed by society.`,
  'get101-t08': `
### Plagiarism, Attribution & Competence Boundary
- **Plagiarism & attribution:** Always credit prior designs, data, code, and publications; presenting another's work as original violates academic and professional ethics.
- **Competence boundary:** Engineers must accept assignments **only within their area of verified competence** or work under the supervision of a qualified specialist.`,
  'get101-t10': `
### Triple Bottom Line (TBL)
Sustainable engineering evaluates projects across three coupled pillars: **People** (social equity, health, safety), **Planet** (ecological footprint, climate, resources), and **Profit** (economic viability and long-term value).`,
  'get101-t11': `
### Intellectual Property (IP)
Key IP protections: **Patents** (novel, non-obvious, useful technical inventions — time-limited monopoly in exchange for public disclosure), **Copyright** (creative/literary expression & software source code), **Trademarks** (brand identifiers), **Industrial Designs** (aesthetic shape), and **Trade Secrets** (undisclosed proprietary know-how).`,
  'get101-t15': `
### FMEA, ALARP & Series System Reliability
- **FMEA (Failure Modes and Effects Analysis):** Prioritizes failure modes via the **Risk Priority Number**: $\\text{RPN} = \\text{Severity} \\times \\text{Occurrence} \\times \\text{Detection}$.
- **ALARP Principle (As Low As Reasonably Practicable):** Reduce risk until further reduction costs are grossly disproportionate to the safety benefit gained.
- **Series System Reliability:** For independent components wired in series, $R_s = R_1 R_2 \\cdots R_n$ (always lower than the weakest link).`,
};

const SPECIFIC_BIO: Record<string, string> = {
  'bio101-t02': `
### Virus Edge Case
Viruses are typically placed **outside cellular living organisms** because they are acellular (protein capsid + DNA or RNA, no organelles or ribosomes), lack independent metabolism, and behave as **obligate intracellular parasites** — straddling the boundary between chemistry and life.`,
  'bio101-t04': `
### Taxonomic Hierarchy (Broadest → Most Specific)
**Domain → Kingdom → Phylum (Division in plants) → Class → Order → Family → Genus → Species** (*"Dear King Philip Came Over For Good Soup"*). Binomial nomenclature writes *Genus species* (italicized; genus capitalized, species lowercase).`,
  'bio101-t09': `
### Osmotic Effects on Cells
- **Hypotonic medium:** Water enters cell — animal cell **lyses (bursts)**; plant cell becomes **turgid** (cell wall resists lysis).
- **Isotonic medium:** Zero net water movement — animal cell stays normal; plant cell becomes **flaccid**.
- **Hypertonic medium:** Water leaves cell — animal cell **crenates (shrinks)**; plant cell undergoes **plasmolysis**.`,
  'bio101-t13': `
### C4 & CAM Photosynthetic Adaptations
Both minimize wasteful **photorespiration** in hot/dry climates by using **PEP carboxylase** (no $\\text{O}_2$ affinity!):
- **C4 plants (maize, sugarcane):** **Spatial separation** — initial carbon fixation in mesophyll, Calvin cycle in bundle-sheath cells (Kranz anatomy).
- **CAM plants (cactus, pineapple):** **Temporal separation** — stomata open at **night** to fix $\\text{CO}_2$ into malic acid, closed by **day** to conserve water while running the Calvin cycle.`,
  'bio101-t16': `
### Hardy–Weinberg Carrier Frequency
In a genetic equilibrium population ($p + q = 1$, $p^2 + 2pq + q^2 = 1$):
1. Start from the **recessive phenotype frequency** $q^2$ to compute $q = \\sqrt{q^2}$.
2. Compute $p = 1 - q$.
3. Compute **heterozygous carrier frequency** $= 2pq$ (e.g., if $q^2 = 0.04$, then $q = 0.2$, $p = 0.8$, and $2pq = 0.32 = 32\\%$).`,
  'bio101-t17': `
### Evolutionary Mechanisms
Major forces changing allele frequencies: **Natural selection** (adaptive, non-random), **Genetic drift** (random sampling errors — bottleneck & founder effects, strongest in small populations), **Gene flow** (migration reducing inter-population differences), **Mutation** (ultimate source of new alleles), and **Non-random mating**.`,
};

const SPECIFIC_LIB: Record<string, string> = {
  'lib001-t04': `
### Interlibrary Loan (ILL)
When a university library does not own a required book or journal article, **Interlibrary Loan (ILL)** formally borrows the physical item or obtains a digital scan from a partner library — expanding scholarly access far beyond local holdings.`,
  'lib001-t06': `
### Circulation Overdue Fine Computation
$$\\text{Total Fine} = (\\text{Number of overdue items}) \\times (\\text{Days overdue}) \\times (\\text{Policy rate per item per day})$$
Check whether grace periods or weekends/holidays are excluded by the specific policy prompt.`,
  'lib001-t17': `
### CRAAP Evaluation Test (Detailed)
- **Currency:** Publication/update date, active links, relevance to fast-moving fields.
- **Relevance:** Matches assignment depth, audience, and research question.
- **Authority:** Author credentials, institutional affiliation, editorial/peer review.
- **Accuracy:** Supported by verifiable evidence, references, reproducible data, unbiased tone.
- **Purpose:** Inform, teach, sell, entertain, or persuade (check for commercial/political bias).`,
};

const SPECIFIC_GST: Record<string, AlignmentEntry> = {
  'gst111-t01': {
    markdown: `
## Question-Bank Mastery Addendum: Articulatory Classification
Consonants are classified by three parameters — **Voicing** (voiced vs voiceless), **Place of articulation** (bilabial, labiodental, dental, alveolar, palato-alveolar, palatal, velar, glottal), and **Manner of articulation** (plosive/stop, fricative, affricate, nasal, lateral, approximant). Vowels are classified by **tongue height** (close/high, mid, open/low), **backness** (front, central, back), and **lip rounding**.`,
  },
  'gst111-t02': {
    markdown: `
## Question-Bank Mastery Addendum: Syllable Counting
Count **distinct vowel sounds (nucleus peaks)**, NOT written vowel letters! Silent final *-e* (*make* = 1), vowel digraphs (*bread* = 1, *boat* = 1), and diphthongs (*coin* = 1, *house* = 1) each count as **one** syllable.`,
  },
  'gst111-t03': {
    markdown: `
## Question-Bank Mastery Addendum: Listening Principles
Effective academic listening applies: **(1) preparation** (pre-reading topic vocabulary), **(2) selective attention** to thesis statements & discourse markers, **(3) suspended judgment** (listen fully before evaluating), and **(4) structured synthesis** (Cornell cues + 24-hour summary review).`,
  },
  'gst111-t06': {
    markdown: `
## Question-Bank Mastery Addendum: Type 0 Conditionals & Mandative / *Lest*
- **Type 0 Conditional (General Truth / Scientific Law):** *If + Present Simple, Present Simple* (*If water reaches $100^\\circ\\text{C}$, it boils.*).
- **Mandative Subjunctive & *Lest*:** Use the **base form** of the verb (no *-s* or *-ed*) after verbs/adjectives of urgency (*insist, demand, recommend, essential, vital*) and after **lest** (*He revised thoroughly **lest** he **fail** / **should fail** the exam.*).`,
  },
  'gst111-t11': {
    markdown: `
## Question-Bank Mastery Addendum: Parentheses vs Brackets
- **Parentheses \`( )\`** enclose the *writer's own* supplementary, explanatory, or clarifying remarks (*including citations*).
- **Square brackets \`[ ]\`** enclose *editorial* additions, corrections, or clarifications inserted inside a **direct quotation** (*e.g., "[sic]", "[the dean] confirmed"*).`,
  },
  'gst111-t12': {
    markdown: `
## Question-Bank Mastery Addendum: Morphological Processes
Quick exam checklist of English **morphological processes**: **Affixation** (prefix/suffix), **Compounding** (*blackboard*), **Conversion / Zero-derivation** (*email* noun → verb), **Clipping** (*exam* ← examination), **Blending** (*smog* = smoke + fog), **Back-formation** (*edit* ← editor), **Acronym / Initialism** (*UNESCO* vs *WHO*), and **Borrowing**.`,
  },
  'gst111-t14': {
    markdown: `
## Question-Bank Mastery Addendum: Idiomatic Expressions
**Idiomatic expressions** carry fixed **figurative meanings** that cannot be decoded literally from their individual words (e.g., *spill the beans* = reveal a secret; *hit the nail on the head* = identify the exact issue; *burn the midnight oil* = study late; *sit on the fence* = avoid taking a side). Always read the surrounding sentence context.`,
  },
  'gst111-t16': {
    markdown: `
## Question-Bank Mastery Addendum: Reading Concession & Contrast Passages
Many GST 111 comprehension passages (covering real-world topics such as **solar mini-grids**, **urban wetlands**, **scientific peer review**, and **digital archives**) follow a **concession → pivot → balanced conclusion** structure:
- **Concession opener:** *Although / While / Even though...* introduces a benefit or flaw.
- **Pivot marker:** *Yet / However / Still / Nevertheless...* signals the **author's true emphasis** or hidden trade-off!
- When answering main-idea or inference questions, capture **both halves** of the balanced argument rather than picking an extreme "always/never" distractor.`,
  },
  'gst111-t17': {
    markdown: `
## Question-Bank Mastery Addendum: Conciseness & Tightening
Replace wordy filler phrases with crisp single words in summary writing:
- *in spite of the fact that* → **although**
- *due to the fact that* → **because**
- *at this point in time* → **now**
- *take into consideration* → **consider**
- Eliminate redundant pairs (*free gift → gift*, *past history → history*, *return back → return*).`,
  },
  'gst111-t18': {
    markdown: `
## Question-Bank Mastery Addendum: Additive, Contrastive & Causal Cohesion
- **Additive cohesion:** *furthermore, moreover, in addition, similarly, likewise.*
- **Contrastive cohesion:** *however, nevertheless, conversely, on the other hand, whereas, yet.*
- **Causal cohesion:** *therefore, consequently, thus, hence, as a result, accordingly.*`,
  },
  'gst111-t20': {
    markdown: `
## Question-Bank Mastery Addendum: Salutation, Subscription & Citation Norms
- **Salutation & subscription (formal British standard):** *Dear Sir/Madam,* → **Yours faithfully,**; *Dear Dr. Adeyemi,* → **Yours sincerely,**.
- **Correspondence & citation norms:** Keep memos headed with *TO / FROM / DATE / SUBJECT* (no salutations), distinguish **References** (cited only) from **Bibliography** (cited + background), and follow exact **APA 7th** \`(Author, Year, p. x)\` vs **MLA 9th** \`(Author x)\` rules.`,
  },
};

export const ALIGNMENT_ENG_GEN: Record<string, AlignmentEntry> = {
  // MEE 101
  ...Object.fromEntries(
    Array.from({ length: 14 }, (_, i) => `mee101-t${String(i + 1).padStart(2, '0')}`)
      .filter((id) => SPECIFIC_MEE[id] || MEE_FLUID_IDS.includes(id))
      .map((id) => [
        id,
        {
          markdown: [SPECIFIC_MEE[id] || '', MEE_FLUID_IDS.includes(id) ? MEE_FLUIDS_HEAT_NOTE : '']
            .filter(Boolean)
            .join('\n'),
        },
      ])
  ),

  // GET 101
  ...Object.fromEntries(
    GET_IDS.map((id) => [
      id,
      {
        markdown: [GET_CORE_FOUNDATIONS_NOTE, SPECIFIC_GET[id] || ''].filter(Boolean).join('\n'),
      },
    ])
  ),

  // BIO 101
  ...Object.fromEntries(
    BIO_IDS.map((id) => [
      id,
      {
        markdown: [BIO_CORE_FOUNDATIONS_NOTE, SPECIFIC_BIO[id] || ''].filter(Boolean).join('\n'),
      },
    ])
  ),

  // LIB 001
  ...Object.fromEntries(
    LIB_IDS.map((id) => [
      id,
      {
        markdown: [LIB_CORE_FOUNDATIONS_NOTE, SPECIFIC_LIB[id] || ''].filter(Boolean).join('\n'),
      },
    ])
  ),

  // GST 111
  ...SPECIFIC_GST,
};
