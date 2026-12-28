import type { DeepTopicNote } from './mth101_part1';

export const LIB001_DEEP_PART2: Record<string, DeepTopicNote> = {
  'lib001-t11': {
    estimatedMinutes: 50,
    objectives: [
      'Compare **Dewey Decimal Classification (DDC)** and **Library of Congress Classification (LCC)** across notation, structure, main classes, and library suitability.',
      'Decode complete LCC call numbers line by line and **sort mixed alphanumeric call marks into exact shelf order**!',
    ],
    fullNoteMarkdown: `## 1. DDC vs. LCC Comparison Matrix
| Feature | **Dewey Decimal (DDC)** | **Library of Congress (LCC)** |
| :--- | :--- | :--- |
| **Creator / Year** | Melvil Dewey (1876) | US Library of Congress (1897) |
| **Notation Type** | **Pure numeric** (3 digits + decimal, e.g., \`530.1\`) | **Mixed alphanumeric** (1–3 letters + numbers + Cutter, e.g., \`QA76.73 .P98 2022\`) |
| **Main Divisions** | **10 main classes** (\`000–999\`) | **21 letter classes** (\`A–Z\`, omitting \`I, O, W, X, Y\`) |
| **Best Suited For** | **Public & school libraries** (smaller collections) | **University & research libraries** (e.g., **OAU HOL!**) |

### Key Science & Engineering Main Classes (Memorise!)
- **DDC:** \`500\` Science (\`510\` Math, \`530\` Physics, \`540\` Chem, \`570\` Bio); \`600\` Technology (\`620\` Engineering, \`621\` Mechanical/Electrical).
- **LCC:** \`Q\` Science (\`QA\` **Math/CS**, \`QC\` **Physics**, \`QD\` **Chemistry**, \`QH\` **Biology**); \`T\` Technology (\`TA\` General Eng, \`TJ\` **Mechanical Eng**, \`TK\` **Electrical Eng**, \`TP\` Chemical Eng); \`Z\` Library Science / Bibliography!

## 2. Exact Rules for Sorting LCC Call Numbers (Exam Favourite!)
Read **line by line, left to right**:
1. **Letters** alphabetically (\`Q\` before \`QA\` before \`QB\`).
2. **Class number** as a **WHOLE / REAL NUMBER** (\`QA9\` before \`QA76\` before \`QA105\`, NOT \`105 < 76\`!).
3. **Decimal extension** numerically (\`QA76.15\` before \`QA76.6\` before \`QA76.73\`).
4. **Cutter number** (starts with dot + letter, e.g., \`.P98\`) — letter alphabetically, **digits AS A DECIMAL!** (\`.B12\` before \`.B2\` because $0.12 < 0.2$!).
5. **Publication year** chronologically (\`2018\` before \`2024\`).

## 3. Worked Examples

### Worked Example 1 — Full LCC Call Number Sorting Challenge
**Problem:** Arrange these 6 engineering/math books in **exact left-to-right shelf order**:
- **1.** \`TJ265 .C46 2019\`
- **2.** \`T17 .B9 2021\`
- **3.** \`TJ145 .S5 2020\`
- **4.** \`TJ265 .C412 2022\`
- **5.** \`TA330 .K74 2018\`
- **6.** \`TJ265 .C46 2015\`

**Solution:**
1. **\`T17 .B9 2021\`** *(single letter \`T\` comes before double letters \`TA, TJ\`!)*
2. **\`TA330 .K74 2018\`** *(\`TA\` precedes \`TJ\`!)*
3. **\`TJ145 .S5 2020\`** *(number \`145 < 265\`!)*
4. **\`TJ265 .C412 2022\`** *(**Cutter trap:** \`.C412 = 0.412 < 0.46 = .C46\`!)*
5. **\`TJ265 .C46 2015\`** *(same Cutter; year \`2015 < 2019\`!)*
6. **\`TJ265 .C46 2019\`** *(latest edition last!)*

## 4. Common Mistakes & Exam Traps
1. **Sorting Cutter numbers as whole integers:** \`.C412\` comes **BEFORE** \`.C46\` because Cutter numbers are **DECIMAL fractions** ($0.412 < 0.460$)!
2. **Sorting class numbers alphabetically:** \`TJ145\` comes **after** \`TJ25\`, because class numbers are **ordinary whole numbers** ($25 < 145$)!

## 5. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Decode \`QD453.2 .A83 2022\` line by line.
   - *Solution:* \`Q\` Science → \`QD\` Chemistry → \`453.2\` Physical Chemistry → \`.A83\` Author Cutter (Atkins) → \`2022\` Year.`,
    keyEquations: [
      { label: 'LCC Sorting Rule', expression: '\\text{Letter (Alpha)} \\to \\text{Class\\# (Whole)} \\to \\text{.Cutter (Decimal)} \\to \\text{Year}' },
    ],
    examTips: [
      'Memorise **QA (Math), QC (Physics), QD (Chem), QH (Bio), TA (Gen Eng), TJ (Mech Eng), TK (Elec Eng), Z (Bibliography)** — tested in every LIB 001 exam!',
    ],
  },

  'lib001-t12': {
    estimatedMinutes: 35,
    objectives: [
      'Distinguish **Descriptive Cataloguing** (physical description, AACR2/RDA) from **Subject Cataloguing** (LCSH, call numbers).',
      'Compare card catalogues (Author, Title, Subject, Dictionary, Classified) and trace the 8 areas of an **ISBD / catalogue record**.',
    ],
    fullNoteMarkdown: `## 1. Cataloguing Fundamentals & Entry Types
- **Catalogue:** complete organised inventory of a library's holdings (answers *Cutter's Objectives*: locate a known item by author/title/subject and show what the library owns by an author or on a topic).
- **Main Entry** (usually author) vs. **Added Entries** (title, co-authors, editor, series, subject headings).
- **Access Points:** Author, Title, Subject (controlled **LCSH** vocabulary), ISBN/ISSN, Call Number.
- **Physical Forms:** Book catalogue $\\to$ **Card catalogue** (3×5 in. cards) $\\to$ Microfiche $\\to$ **OPAC** (computerised).
- **Metadata Standards:** **AACR2 / RDA** (descriptive rules), **ISBD** (standard punctuation), **MARC 21** (machine-readable tags: \`100\` Author, \`245\` Title, \`260/264\` Publication, \`650\` Subject!).

## 2. Worked Examples

### Worked Example 1 — Reading a Standard MARC/Catalogue Entry
**Problem:** Identify every element in this textbook catalogue record:
- \`Call No.: QC21.3 .Y68 2020\`
- \`Young, Hugh D.\`
- \`Sears and Zemansky's University Physics with Modern Physics / Hugh D. Young, Roger A. Freedman. — 15th ed. — Harlow : Pearson, 2020. — xxviii, 1592 p. : col. ill. ; 28 cm.\`
- \`ISBN: 978-1-292-31473-0\`
- \`1. Physics — Textbooks. I. Freedman, Roger A. II. Title.\`

**Solution:**
- **Main Entry:** Young, Hugh D. (1st author).
- **Title Statement:** *Sears and Zemansky's University Physics…*
- **Edition:** 15th ed. **Imprint (Place : Publisher, Year):** Harlow : Pearson, 2020.
- **Collation (Physical Description):** xxviii + 1592 pages, colour illustrations, 28 cm tall.
- **Tracing (Added Entries):** Subject heading (*Physics — Textbooks*); co-author added entry (*Freedman*); title added entry.

## 3. Common Mistakes & Exam Traps
1. **Confusing Cataloguing with Classification:** *Cataloguing* creates the full bibliographic description/access points; *Classification* assigns the **subject call number**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Distinguish a **Shelf List** from a **Public Subject Catalogue**.
   - *Solution:* A **Shelf List** arranges records strictly in **call-number order** matching the physical shelves (used by staff for inventory/shelf-reading!).`,
    keyEquations: [
      { label: 'Core MARC 21 Tags', expression: '\\text{100 Author} \\mid \\text{245 Title} \\mid \\text{650 Subject} \\mid \\text{020 ISBN}' },
    ],
    examTips: [
      'Always identify **Main Entry, Edition, Imprint, Collation, ISBN, and Tracing** accurately when interpreting a sample catalogue card!',
    ],
  },

  'lib001-t13': {
    estimatedMinutes: 30,
    objectives: [
      'Execute **Basic** and **Advanced** OPAC searches (title, author, subject, keyword, call number, ISBN) and interpret real-time availability status.',
      'Explain key advantages of **OPAC** over traditional card catalogues (remote 24/7 access, instant status, Boolean filtering, multi-branch search).',
    ],
    fullNoteMarkdown: `## 1. OPAC Capabilities & Search Modes
**OPAC (Online Public Access Catalogue)** is the searchable digital database of all holdings inside a library (or consortium).
- **Search Keys:** *Keyword* (broad discovery), *Author* (exact surname first), *Title*, *Subject* (LCSH controlled terms — high precision!), *Call Number*, *ISBN/ISSN*.
- **Status Fields:** \`Available\` (on shelf), \`Checked Out — Due [date]\` (place **Hold/Recall**!), \`In Processing\`, \`Reserve (Short Loan)\`, \`Lost / Missing\`.

## 2. Worked Examples

### Worked Example 1 — Keyword vs. Controlled Subject Search in OPAC
**Problem:** Searching OPAC keyword \`"fluid"\` returns **1,840 hits** (including bodily fluids, brake fluid, and poetry). Outline a 3-step OPAC refinement strategy to locate only *undergraduate mechanical engineering fluid mechanics textbooks published since 2015 that are currently on the shelf*.

**Solution:**
1. Switch from keyword to **Subject Heading / Title**: \`"Fluid mechanics"\` (or add call-mark prefix **\`TA357\`**).
2. Apply **Advanced Filters / Facets:** Date range \`2015–2026\`, Format \`Book\`, Status \`Available\`.
3. Inspect the hit’s **location + call mark** (e.g., *Main Stack — Floor 2, \`TA357 .C46 2018\`*) and copy both before walking to the shelves!

## 3. Common Mistakes & Exam Traps
1. **Confusing OPAC with a Full-Text Database:** Traditional **OPAC** shows *whether and where* the library owns an item — it does NOT always contain the full text unless linked to an e-book/repository!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** List 3 advantages of OPAC over a physical card catalogue.
   - *Solution:* 24/7 remote access, real-time loan availability status, and multi-field Boolean keyword search.`,
    keyEquations: [
      { label: 'OPAC Workflow', expression: '\\text{Search} \\to \\text{Filter Facets} \\to \\text{Check Status} \\to \\text{Copy Location + Call No.}' },
    ],
    examTips: [
      'Always copy **BOTH the exact shelving location (e.g., Reserve vs. Main Stack) AND the complete call number** from an OPAC hit.',
    ],
  },

  'lib001-t14': {
    estimatedMinutes: 40,
    objectives: [
      'Construct complex **Boolean search queries** using \`AND\`, \`OR\`, \`NOT\`, **phrase quotes (\`"..."\`)**, **nesting parentheses**, and **truncation/wildcards (\`*\`, \`?\`)**.',
      'Measure and balance **Precision** vs. **Recall** systematically.',
    ],
    fullNoteMarkdown: `## 1. Search Operators Cheat Sheet
| Operator | Symbol | Effect on Hits | Example |
| :--- | :---: | :---: | :--- |
| **AND** | \`AND\` | **Narrows** (both terms MUST appear!) | \`solar AND battery\` |
| **OR** | \`OR\` | **Broadens** (synonyms/either term!) | \`(engine OR motor OR turbine)\` |
| **NOT** | \`NOT\` | **Excludes** unwanted meaning | \`python NOT snake\` |
| **Phrase Quotes** | \`"..."\` | Exact adjacent word order | \`"finite element analysis"\` |
| **Truncation** | \`*\` | Matches all word endings | \`comput*\` $\\to$ computer, computing, computation |
| **Wildcard** | \`?\` / \`#\` | Replaces single letter (spelling variants!) | \`wom?n\` $\\to$ woman/women; \`behavio?r\` |

- **Precision** $= \\dfrac{\\text{Relevant retrieved}}{\\text{Total retrieved}}$ (accuracy / low noise).
- **Recall** $= \\dfrac{\\text{Relevant retrieved}}{\\text{Total relevant in database}}$ (completeness).
*(Rule of thumb: narrowing boosts **precision**; broadening boosts **recall**!)*

## 2. Worked Examples

### Worked Example 1 — Building a Production Boolean Query & Computing Precision/Recall
**Problem:** (a) Build a single properly nested Boolean query retrieving peer-reviewed papers on *solar or photovoltaic water pumping in Nigeria or Ghana, excluding diesel generators*. (b) A database holds $80$ truly relevant articles on a topic. Your query returns $50$ results, of which $40$ are relevant. Calculate **Precision** and **Recall**.

**Solution:**
- **(a) Nested Boolean Query:**
  > \`(solar OR photovoltaic* OR PV) AND "water pump*" AND (Nigeria OR Ghana) NOT diesel\`
  *(Parentheses are MANDATORY around \`OR\` groups so \`AND\` binds cleanly!)*
- **(b) Metrics:**
  $$\\text{Precision} = \\frac{40}{50} \\times 100\\% = \\mathbf{80.0\\%}, \\qquad \\text{Recall} = \\frac{40}{80} \\times 100\\% = \\mathbf{50.0\\%}$$

## 3. Common Mistakes & Exam Traps
1. **Using \`AND\` for synonyms (\`solar AND photovoltaic\`):** Accidentally drops papers using only one term — use **\`OR\`** inside parentheses for synonyms!
2. **Forgetting parentheses around \`OR\` clauses:** Precedence rules evaluate \`AND\` before \`OR\`, scrambling your results!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Use truncation and quotes to capture *renewable energy* or *renewables* paired with *microgrid* or *microgrids*.
   - *Solution:* \`("renewable energy" OR renewables) AND microgrid*\`.`,
    keyEquations: [
      { label: 'Precision', expression: 'P = \\frac{\\text{Relevant Retrieved}}{\\text{Total Retrieved}}' },
      { label: 'Recall', expression: 'R = \\frac{\\text{Relevant Retrieved}}{\\text{Total Relevant}}' },
    ],
    examTips: [
      'Always wrap **\`OR\` synonym lists in parentheses** before joining concepts with **\`AND\`**!',
    ],
  },

  'lib001-t15': {
    estimatedMinutes: 35,
    objectives: [
      'Distinguish the **Surface Web**, **Deep/Academic Web**, and **Dark Web** and use advanced web search operators (\`site:\`, \`filetype:\`, \`intitle:\`).',
      'Apply **lateral reading** and **CRAAP Test** criteria to vet online sources rapidly.',
    ],
    fullNoteMarkdown: `## 1. Search Operators & the CRAAP Evaluation Test
- **Power Search Operators:**
  - \`site:edu.ng\` or \`site:gov.ng\` (restrict to Nigerian university/government domains!)
  - \`filetype:pdf\` (locate formal reports, lecture slides, policies!)
  - \`intitle:"heat transfer"\` (term must appear in page title!).
- **CRAAP Test:** **C**urrency (recent date?), **R**elevance (fits level?), **A**uthority (qualified author/institution?), **A**ccuracy (citations, peer-reviewed?), **P**urpose (educate vs. sell/mislead?).

## 2. Worked Examples

### Worked Example 1 — Auditing Two Online Sources Using CRAAP
**Problem:** Compare **Source A** (*"SolarEnergyFactsBlog.com — Buy Our Secret Inverter Guide!"*, no author, no refs, 2014) vs. **Source B** (IRENA 2025 PDF technical report found via \`site:irena.org filetype:pdf "solar minigrid Nigeria"\`).

**Solution:**
- **Source A:** fails **Currency** (2014), **Authority** (anonymous), **Accuracy** (zero citations), and **Purpose** (commercial sales hype!) $\\to$ **REJECT**!
- **Source B:** passes all 5 CRAAP checks (**2025**, intergovernmental **International Renewable Energy Agency**, audited statistical tables, open non-commercial policy mission) $\\to$ **CITE**!

## 3. Common Mistakes & Exam Traps
1. **Using Wikipedia as a cited academic reference:** Use Wikipedia ONLY for initial orientation and follow its **primary footnotes** at the bottom of the page!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Write a Google query returning PDFs about *COREN ethics* hosted exclusively on \`.edu.ng\` university websites.
   - *Solution:* \`"COREN" ethics filetype:pdf site:edu.ng\`.`,
    keyEquations: [
      { label: 'CRAAP Framework', expression: '\\text{Currency} + \\text{Relevance} + \\text{Authority} + \\text{Accuracy} + \\text{Purpose}' },
    ],
    examTips: [
      'Always combine \`filetype:pdf\` with \`site:edu.ng\` or \`site:gov.ng\` when searching for official standards and syllabi!',
    ],
  },

  'lib001-t16': {
    estimatedMinutes: 35,
    objectives: [
      'Classify major scholarly **databases** (ScienceDirect, IEEE Xplore, SpringerLink, Scopus, Web of Science, PubMed, **AJOL**, Research4Life, **DOAJ**, Google Scholar) by discipline and open-access model.',
      'Differentiate **Gold, Green, and Hybrid Open Access** from **predatory journals**.',
    ],
    fullNoteMarkdown: `## 1. Discipline-Specific Scholarly Databases
| Database | Core Disciplines | Model / Access |
| :--- | :--- | :--- |
| **IEEE Xplore** | Electrical, Mechanical, CS, Robotics, Standards | Subscription (often via campus!) |
| **ScienceDirect (Elsevier)** | Engineering, Chemistry, Physics, Life Sciences | Subscription + OA articles |
| **PubMed / Medline** | Medicine, Biology, Biochemistry, Public Health | **Free abstract index** + PMC full text |
| **AJOL** | **African Journals Online** (Nigerian/African research!) | Mixed Free / Open Access |
| **Research4Life (HINARI/AGORA/OARE)** | Health, Agriculture, Environment (developing nations) | Free/low-cost institutional access |
| **DOAJ / arXiv** | Open-access peer-reviewed journals / Physics-Math preprints | **100% Free** |
| **Scopus / Web of Science** | Cross-disciplinary **citation indexing** ($h$-index, IF) | Subscription |

## 2. Worked Examples

### Worked Example 1 — Identifying a Predatory Journal Scam
**Problem:** A researcher receives a spam email: *"Greetings esteemed professor! Submit to Global Journal of Everything Today — guaranteed peer-review acceptance in 24 hours for USD 150!"* List 4 red flags proving it is **predatory**.

**Solution:**
1. **Unsolicited flattery email** soliciting random unrelated topics.
2. **Impossible 24-hour "peer review"** (real engineering peer review takes weeks to months!).
3. **Unusually broad kitchen-sink scope** (*"Journal of Everything"*).
4. **Absence from Scopus/Web of Science/DOAJ** and aggressive upfront fee guarantee!

## 3. Common Mistakes & Exam Traps
1. **Equating Open Access (OA) with low quality:** Legitimate OA journals (*Nature Communications*, *PLOS ONE*, DOAJ-listed) run **rigorous peer review**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What is an **Institutional Repository (IR)**?
   - *Solution:* University-run open digital archive preserving its own **theses, dissertations, faculty papers, and lecture notes** (Green Open Access).`,
    keyEquations: [
      { label: 'Journal Impact Factor', expression: '\\text{IF}_{2025} = \\frac{\\text{Citations in 2025 to 2023–24 papers}}{\\text{Total citable papers in 2023–24}}' },
    ],
    examTips: [
      'Know the exact Research4Life programmes: **HINARI** (Health), **AGORA** (Agriculture), **OARE** (Environment), **ARDI** (Innovation)!',
    ],
  },

  'lib001-t17': {
    estimatedMinutes: 35,
    objectives: [
      'Execute the complete **Academic Research Workflow** (topic narrowing → research questions → literature review → methodology → synthesis → drafting → revision).',
      'Distinguish **qualitative, quantitative, and mixed-methods** research designs and build a Literature Matrix.',
    ],
    fullNoteMarkdown: `## 1. The 7-Step Academic Research Workflow
1. **Select & Narrow Topic** (avoid too broad: *"Energy"* $\\to$ focused: *"Efficiency of rooftop monocrystalline PV panels in dusty Harmattan conditions in Ile-Ife"*).
2. **Formulate Research Problem, Objectives & Questions** (measurable!).
3. **Systematic Literature Review** (synthesise themes & **identify the research gap** — do NOT just summarise papers one by one!).
4. **Design Methodology** (quantitative experiments/stats, qualitative interviews, or mixed).
5. **Collect & Analyse Data** (with ethics approval & calibrated error bars).
6. **Discuss & Interpret** (compare results against prior studies; state limitations honestly).
7. **Write, Cite, Proofread & Disseminate** (IMRaD structure: **I**ntroduction, **M**ethods, **R**esults, **a**nd **D**iscussion).

## 2. Worked Examples

### Worked Example 1 — Narrowing a Broad Undergraduate Term Paper Topic
**Problem:** Narrow *"Climate Change"* into a sharp, researchable 100-level engineering paper title using **3 narrowing lenses** (Technology, Geography, Time/Metric).

**Solution:**
- Broad: *Climate Change* (impossible — 50 million papers!).
- + Technology: *Solar microgrid mitigation of carbon emissions*
- + Geography: *…in rural off-grid communities in Osun State, Nigeria*
- + Metric/Time: *"**Lifecycle CO₂ Savings and Cost Payback of 20 kWp Solar Microgrids vs. Diesel Generators in Rural Osun State (2020–2025)**"* — sharp, measurable, verifiable!

## 3. Common Mistakes & Exam Traps
1. **Writing a "book report" literature review:** Group sources **thematically** (comparing agreements, contradictions, and gaps) rather than listing "Author A said… Author B said…".

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What does **IMRaD** stand for?
   - *Solution:* **I**ntroduction, **M**ethods, **R**esults, **a**nd **D**iscussion.`,
    keyEquations: [
      { label: 'Narrowing Formula', expression: '\\text{Topic} + \\text{Variable} + \\text{Population/Place} + \\text{Time/Metric}' },
    ],
    examTips: [
      'Always build a **Literature Review Synthesis Matrix** (columns: Author/Year, Method, Key Finding, Limitation/Gap) before writing Chapter 2!',
    ],
  },

  'lib001-t18': {
    estimatedMinutes: 45,
    objectives: [
      'Format **in-text citations and reference list entries** accurately in **APA 7th**, **IEEE**, and **MLA 9th** styles across books, journal articles, and websites.',
      'Explain **DOI**, hanging indents, `et al.`, and reference-manager automation (Zotero, Mendeley, EndNote).',
    ],
    fullNoteMarkdown: `## 1. APA 7th vs. IEEE vs. MLA 9th Comparison
| Feature | **APA 7th** (Social Sci/Educ/Gen) | **IEEE** (Engineering & CS!) | **MLA 9th** (Humanities) |
| :--- | :--- | :--- | :--- |
| **In-text style** | Author–Date: \`(Okoro, 2023, p. 14)\` | **Numeric bracketed:** \`[1]\`, \`[2]–[4]\` | Author–Page: \`(Okoro 14)\` |
| **Reference ordering** | **Alphabetical** by first author | **Order of first appearance** (\`[1], [2]\`) | **Alphabetical** |
| **3+ Authors in-text** | \`Okoro et al. (2023)\` (from 1st cite!) | Numbers only | \`(Okoro et al. 14)\` |
| **Preferred Discipline** | General OAU LIB 001 exams | **MEE / EEE / CSC / Tech** | Literature / History |

## 2. Worked Examples

### Worked Example 1 — Formatting the Exact Same Journal Article in APA 7th & IEEE
**Source Details:** Authors: Adeyemi, T. O., & Balogun, K. A. | Year: 2024 | Title: *Thermal efficiency of hybrid solar dryers in southwestern Nigeria* | Journal: *Nigerian Journal of Mechanical Engineering* | Volume: 12, Issue: 3, Pages: 45–59 | DOI: \`https://doi.org/10.1234/njme.2024.012\`

**Solution:**
- **APA 7th In-Text:** \`(Adeyemi & Balogun, 2024)\` or \`Adeyemi and Balogun (2024)\`
- **APA 7th Reference:**
  > Adeyemi, T. O., & Balogun, K. A. (2024). Thermal efficiency of hybrid solar dryers in southwestern Nigeria. *Nigerian Journal of Mechanical Engineering*, *12*(3), 45–59. https://doi.org/10.1234/njme.2024.012
  *(Note: **sentence case** for article title; **Title Case + italics** for journal title & volume; NO italics on issue \`(3)\`; hanging indent!)*
- **IEEE In-Text:** \`[1]\`
- **IEEE Reference:**
  > [1] T. O. Adeyemi and K. A. Balogun, “Thermal efficiency of hybrid solar dryers in southwestern Nigeria,” *Nigerian J. Mech. Eng.*, vol. 12, no. 3, pp. 45–59, 2024, doi: 10.1234/njme.2024.012.

## 3. Common Mistakes & Exam Traps
1. **Mixing up *Reference List* vs. *Bibliography*:** A **Reference List** contains *only* works **actually cited** in the text; a **Bibliography** may include *all* consulted background reading!
2. **Putting APA article titles in Title Case or forgetting the comma before \`&\`:** APA uses sentence case + Oxford comma + \`&\` inside parenthetical citations (and \`and\` in narrative text!).

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Format a 1-author APA 7th book reference: *Cengel, Yunus A. (2020), Thermodynamics: An Engineering Approach, 9th ed., McGraw-Hill.*
   - *Solution:* Cengel, Y. A. (2020). *Thermodynamics: An engineering approach* (9th ed.). McGraw-Hill.`,
    keyEquations: [
      { label: 'APA 7th Golden Rule', expression: '\\text{Author (Year). } \\textit{Sentence-case title.} \\text{ Publisher / } \\textit{Journal, Vol}(Issue), \\text{pp.}' },
    ],
    examTips: [
      'Watch **every single comma, period, parenthesis, and italic** in APA 7th — lecturers grade punctuation strictly!',
    ],
  },

  'lib001-t19': {
    estimatedMinutes: 35,
    objectives: [
      'Define plagiarism rigorously and distinguish all major types (**verbatim/direct, mosaic/patchwriting, accidental, self-plagiarism, collusion, AI-generated unattributed text**).',
      'Master **ethical paraphrasing, summarising, and quoting** plus interpreting similarity reports (Turnitin/iThenticate).',
    ],
    fullNoteMarkdown: `## 1. Forms of Plagiarism & Prevention Rules
| Type | Definition | How to Fix It |
| :--- | :--- | :--- |
| **Direct / Verbatim** | Copy-pasting exact words without quotes or citation | Enclose in \`"..."\` + **page number** + citation |
| **Mosaic / Patchwriting** | Swapping a few synonyms while keeping original sentence skeleton | Close the source, **rewrite from memory** in your own voice + cite! |
| **Self-Plagiarism** | Resubmitting your own prior graded paper as "new" | Disclose & obtain instructor permission; cite prior work |
| **Accidental / Citation Failure** | Forgetting to cite or inventing fake references | Keep meticulous notes while reading; verify DOIs! |
| **Collusion** | Submitting shared/copied group work as individual | Respect individual assignment boundaries |

*(Remember: **Paraphrasing STILL requires an in-text citation!** Only widely accepted **common knowledge**—e.g., "water boils at $100\\,^\\circ\\text{C}$"—is exempt!)*

## 2. Worked Examples

### Worked Example 1 — Correcting Patchwriting into Legitimate Academic Paraphrasing
**Original Source (Okonkwo, 2023, p. 42):** *"High ambient dust deposition during the Harmattan season reduces solar photovoltaic panel output across northern Nigeria by between 18% and 35% unless panels are cleaned biweekly."*

- **❌ Patchwriting (PLAGIARISM!):** *"Elevated surrounding dust settling during the Harmattan period decreases solar PV module output across northern Nigeria by 18% to 35% unless modules are washed every two weeks."* *(Just swapped synonyms — fails!)*
- **✅ Proper Paraphrase + Citation:** *"In northern Nigeria, seasonal Harmattan dust accumulation can cut photovoltaic energy yield by roughly one-fifth to one-third, making regular fortnightly cleaning schedules essential for performance (Okonkwo, 2023)."*

## 3. Common Mistakes & Exam Traps
1. **Thinking a low Turnitin % guarantees zero plagiarism:** Uncited paraphrasing can show $0\\%$ similarity yet still be **plagiarism**; conversely, properly quoted references/tables inflate % without violating integrity!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What is **common knowledge**?
   - *Solution:* Well-established, undisputed factual information known by most educated readers in the field (does not require citation).`,
    keyEquations: [
      { label: 'Paraphrase Check', expression: '\\text{Own Words} + \\text{Own Structure} + \\text{In-Text Citation} = \\text{Ethical Use}' },
    ],
    examTips: [
      'Always remind examiners that **paraphrasing changes BOTH wording AND sentence structure** — AND still requires a citation!',
    ],
  },

  'lib001-t20': {
    estimatedMinutes: 35,
    objectives: [
      'Apply the **ACRL / CILIP Information Literacy Framework** (Recognise need → Locate → Critically Evaluate → Manage & Synthesise → Communicate Ethically → Lifelong Learn).',
      'Explain why **information literacy** combats misinformation, echo chambers, and AI hallucinations in academic and engineering decisions.',
    ],
    fullNoteMarkdown: `## 1. The Six Core Pillars of Information Literacy
An **information-literate** graduate is able to:
1. **Recognise** exactly when information is needed and define its scope.
2. **Locate** authoritative sources efficiently (OPAC, LCC, Boolean queries, scholarly databases).
3. **Evaluate** critically for bias, currency, authority, methodology, and evidence (**CRAAP + lateral reading**).
4. **Manage & Organise** PDFs, notes, data, and citations systematically (Zotero, Mendeley, folders).
5. **Synthesise & Create** original insight integrating multiple viewpoints.
6. **Use Ethically & Legally** (respect copyright, Creative Commons, privacy, and anti-plagiarism norms).

## 2. Worked Examples

### Worked Example 1 — Full End-to-End Information Literacy Audit (Engineering Brief)
**Problem:** A viral WhatsApp video claims *"A free-energy magnet motor powers a house forever with zero fuel!"* Apply all 6 information-literacy pillars to evaluate and refute it responsibly.

**Solution:**
1. **Need:** Determine whether the claimed device is physically viable before investing funds.
2. **Locate:** Check peer-reviewed physics textbooks (1st & 2nd Laws of Thermodynamics) and patent office records (USPTO/NOTAP reject perpetual-motion claims without working prototypes!).
3. **Evaluate:** Anonymous video, hidden wires/batteries, zero independent laboratory test reports, violates **Conservation of Energy**.
4. **Manage:** Save authoritative physics references & debunking reports with full metadata.
5. **Synthesise:** Contrast real high-efficiency devices (heat pumps $\\text{COP}=3-4$ *move* heat, not create energy!) with perpetual-motion scams.
6. **Communicate Ethically:** Share a respectful, evidence-backed note citing credible physics/engineering sources!

## 3. Common Mistakes & Exam Traps
1. **Equating *IT literacy* (clicking buttons/coding) with *Information Literacy*:** IT literacy is operating tools; **Information Literacy** is **critical thinking, evaluating truth, and ethical scholarship**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Name two core Creative Commons licence elements.
   - *Solution:* **BY** (Attribution required), **NC** (Non-Commercial), **ND** (No Derivatives), **SA** (ShareAlike).`,
    keyEquations: [
      { label: 'IL Lifelong Loop', expression: '\\text{Need} \\to \\text{Find} \\to \\text{Evaluate} \\to \\text{Synthesise} \\to \\text{Cite} \\to \\text{Act}' },
    ],
    examTips: [
      'Tie **LIB 001 Information Literacy** directly back to **lifelong professional engineering competence (GET 101)** — examiners love cross-course synthesis!',
    ],
  },
};
