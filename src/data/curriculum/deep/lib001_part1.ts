import type { DeepTopicNote } from './mth101_part1';

export const LIB001_DEEP_PART1: Record<string, DeepTopicNote> = {
  'lib001-t01': {
    estimatedMinutes: 30,
    objectives: [
      'Define the modern university library as an academic information ecosystem (physical + digital).',
      'Explain the core mission of a university library (teaching, learning, research, community service) and its role in OAU’s Hezekiah Oluwasanmi Library context.',
    ],
    fullNoteMarkdown: `## 1. Definition & Core Mission of the University Library
Derived from the Latin *liber* ("book"), a **university library** is far more than a book warehouse: it is a professionally curated **information gateway** acquiring, organising, preserving, and providing equitable access to print, multimedia, and licensed digital scholarly resources.

### Four Pillars of University Library Mission
1. **Instructional Support:** aligned textbooks, course reserves, e-books, past questions, reading lists.
2. **Research Support:** peer-reviewed journals, theses/dissertations, institutional repositories, bibliometrics, citation management.
3. **Preservation & Heritage:** special collections, African/local archives, legal deposit materials.
4. **Information Literacy & Collaboration:** training students to locate, evaluate, and ethically cite credible sources.

## 2. Worked Examples

### Worked Example 1 — Mapping a 100-Level Lab Report to Library Ecosystem Services
**Problem:** A student assigned a technical essay on *"Renewable Energy Challenges in Nigeria"* only searches Google casually. Map 4 specific university library services that elevate the essay from blog-level to university-grade.

**Solution:**
1. **OPAC & Textbooks Shelf:** locate foundational monographs under Library of Congress class **TJ808** (renewable energy).
2. **Subscribed Databases (ScienceDirect / IEEE Xplore / AJOL):** retrieve **peer-reviewed journal articles** instead of unverified websites.
3. **Institutional Repository:** examine prior OAU theses and Nigerian field data.
4. **Reference Desk & Plagiarism Check:** verify APA/IEEE citations and screen originality before submission!

## 3. Common Mistakes & Exam Traps
1. **Thinking "everything is free on Google":** High-impact peer-reviewed engineering journals and standards are **paywalled** — university libraries pay millions in institutional licences so students access them free!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What is the formal name of Obafemi Awolowo University’s main library?
   - *Solution:* **Hezekiah Oluwasanmi Library (HOL)**.`,
    keyEquations: [
      { label: 'Core Library Value Chain', expression: '\\text{Acquire} \\to \\text{Organise} \\to \\text{Preserve} \\to \\text{Retrieve} \\to \\text{Use Ethically}' },
    ],
    examTips: [
      'Always emphasize the **hybrid (print + electronic + institutional repository)** character of modern academic libraries.',
    ],
  },

  'lib001-t02': {
    estimatedMinutes: 35,
    objectives: [
      'Trace the chronological evolution of libraries across writing media: clay tablets → papyrus → parchment/codex → printing press → digital/cloud libraries.',
      'Highlight landmark ancient, medieval (including Timbuktu!), and Nigerian library milestones.',
    ],
    fullNoteMarkdown: `## 1. Historical Eras of Libraries & Writing Media
| Era | Writing Medium | Landmark Libraries | Key Innovation |
| :--- | :--- | :--- | :--- |
| **Ancient Mesopotamia** ($3000-600\\,\\text{BCE}$) | **Clay tablets** (cuneiform) | **Ashurbanipal** (Nineveh) | Earliest catalogued royal archive |
| **Classical Egypt / Greece** | **Papyrus scrolls** | **Library of Alexandria** (~300 BCE) | Subject ordering, scholarship hub |
| **Medieval Europe / Islam / Africa** | **Parchment / Vellum / Paper** (codex) | House of Wisdom (Baghdad); **Timbuktu Manuscripts** (Mali, Sankore!) | Bound **codex** books, algebra/science translation |
| **Print Revolution** ($1450\\text{s}$) | Rag/wood-pulp **paper** | Bodleian, British Library, US LoC | **Gutenberg movable type** — mass literacy |
| **Modern Nigeria** | Print $\\to$ Hybrid | **UI Library (1948)**, National Library (1964), **OAU HOL** | Legal deposit, academic networks |
| **Digital Era** ($1990-$present) | **Digital / Cloud** | Institutional Repositories, arXiv, DOAJ, WorldCat | Global instant access, OPAC, e-books |

## 2. Worked Examples

### Worked Example 1 — Explaining How the Codex & Printing Press Transformed Scholarship
**Problem:** Compare **scrolls** vs. **codex (bound book)** vs. **Gutenberg printing press** across three metrics: random-access lookup speed, durability/storage density, and cost of copying.

**Solution:**
- **Scroll:** sequential access only (slow to find page 90!), fragile papyrus edges, manual copying error-prone.
- **Codex:** instant **random access** (flip straight to any page/index!), double-sided writing, compact shelf storage.
- **Printing Press (c. 1450):** slashed copying cost by $> 95\\%$, ensured **identical error-checked editions** across universities (enabling modern scientific peer review!).

## 3. Common Mistakes & Exam Traps
1. **Omitting African manuscript heritage:** Always cite the **Timbuktu Sankore libraries** (Mali, astronomy, law, medicine manuscripts dating from the 13th–16th centuries).

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Name the earliest university library established in Nigeria and the year.
   - *Solution:* **University of Ibadan Library (1948)** (now Kenneth Dike Library).`,
    keyEquations: [
      { label: 'Media Evolution', expression: '\\text{Clay} \\to \\text{Papyrus} \\to \\text{Parchment} \\to \\text{Paper (Print)} \\to \\text{Digital}' },
    ],
    examTips: [
      'Always link each library era to its **dominant writing medium AND cataloguing/access breakthrough**.',
    ],
  },

  'lib001-t03': {
    estimatedMinutes: 30,
    objectives: [
      'Classify all six major library types (**National, Academic, Public, School, Special, Virtual/Digital**) by mandate, clientele, funding, and collection scope.',
    ],
    fullNoteMarkdown: `## 1. Comprehensive Comparison of Library Types
| Library Type | Primary Clientele | Core Mandate / Collection | Classic Example |
| :--- | :--- | :--- | :--- |
| **National** | Entire nation / researchers | **Legal deposit**, National Bibliography, ISBN/ISSN issuance | **National Library of Nigeria (Abuja)** |
| **Academic** | Students, lecturers, researchers | Curriculum, research journals, theses | **Hezekiah Oluwasanmi Library (OAU)** |
| **Public** | General citizens (all ages) | Lifelong learning, literacy, community access (free!) | Lagos / Osun State Public Library |
| **School** | Primary & secondary pupils | Reading habits, syllabus enrichment | Secondary school media centre |
| **Special** | Specific profession / agency | Narrow deep domain (law, medicine, banking, oil) | **CBN Library, IITA Library, Law Court Library** |
| **Virtual / Digital** | Remote global users | Born-digital or digitised online collections | **DOAJ, PubMed Central, arXiv** |

## 2. Worked Examples

### Worked Example 1 — Routing Four Specific Information Requests to the Right Library
**Problem:** Direct each requester to the exact **most appropriate** library type and justify: (a) author requesting an **ISBN** for a new book; (b) judge checking a 1962 appellate court ruling; (c) 12-year-old needing illustrated novels; (d) civil engineering PhD seeking IEEE conference papers.

**Solution:**
- **(a) National Library** (statutory ISBN/ISSN & legal-deposit agency!).
- **(b) Special Library** (Law / Judiciary library specialised in legal precedents).
- **(c) Public or School Library** (age-appropriate reading collections).
- **(d) Academic Library** (university subscription to IEEE Xplore / scholarly databases).

## 3. Common Mistakes & Exam Traps
1. **Confusing National Libraries with Public Libraries:** A **National Library** is primarily a *reference & legal-deposit archive* (generally non-lending to the public!).

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What is **Legal Deposit**?
   - *Solution:* Statutory law compelling publishers to deposit a specified number of copies of every published work free with the **National Library** for permanent national preservation.`,
    keyEquations: [
      { label: 'Legal Deposit Rule', expression: '\\text{Every Published Work} \\to \\text{National Library Archive}' },
    ],
    examTips: [
      'Recognise **ISBN/ISSN issuance and Legal Deposit** as unique defining functions of a **National Library**.',
    ],
  },

  'lib001-t04': {
    estimatedMinutes: 30,
    objectives: [
      'Explain core university library functions (collection development, technical processing, circulation, reference, SDI, CAS, ILL, bindery/reprography).',
      'Distinguish **CAS (Current Awareness Service)** from **SDI (Selective Dissemination of Information)** and **ILL (Inter-Library Loan)**.',
    ],
    fullNoteMarkdown: `## 1. Key University Library Services Matrix
| Service | Acronym | Description & Benefit |
| :--- | :---: | :--- |
| **Circulation / Lending** | — | Borrowing, renewing, returning, overdue fines, **reserve desk** |
| **Reference & Information** | — | Direct Q&A, bibliographic guidance, database coaching |
| **Current Awareness Service** | **CAS** | Broad alerts on **newly arrived** books, journal TOCs, announcements |
| **Selective Dissemination of Info.** | **SDI** | **Personalised** alerts matched to a researcher’s exact keyword profile! |
| **Inter-Library Loan** | **ILL** | Borrowing unavailable books/articles from partner universities worldwide |
| **Reprography & Bindery** | — | Photocopying (fair use!), scanning, repairing damaged spines, thesis binding |

## 2. Worked Examples

### Worked Example 1 — Distinguishing CAS vs. SDI vs. ILL in Practice
**Problem:** A mechanical engineering lecturer researching *"nanofluid heat exchangers"* wants (a) a monthly list of *all* new engineering books bought by the library; (b) automatic email alerts **only** when articles matching \`"nanofluid" AND "heat exchanger"\` appear; (c) a rare 1998 German monograph held only at another university. Name each exact service!

**Solution:**
- **(a) Current Awareness Service (CAS)** — broad broadcast of new arrivals.
- **(b) Selective Dissemination of Information (SDI)** — tailored profile-matched alerts.
- **(c) Inter-Library Loan (ILL)** / Document Delivery!

## 3. Common Mistakes & Exam Traps
1. **Treating CAS and SDI as synonyms:** **CAS = one-to-many (broad)**; **SDI = one-to-one (personalised)**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What is a **Reserve / Short-Loan Collection**?
   - *Solution:* High-demand core course texts restricted to in-library or 2-hour/overnight loans so entire classes share fair access.`,
    keyEquations: [
      { label: 'Service Precision', expression: '\\text{CAS (Broad)} \\quad \\text{vs.} \\quad \\text{SDI (Tailored Profile)}' },
    ],
    examTips: [
      'Memorise **CAS vs. SDI vs. ILL** definitions — they appear in virtually every LIB 001 exam paper!',
    ],
  },

  'lib001-t05': {
    estimatedMinutes: 30,
    objectives: [
      'Map the organisational hierarchy of a university library (**University Librarian → Deputies → Divisions → Sections**) and distinguish **Public Services** from **Technical Services**.',
    ],
    fullNoteMarkdown: `## 1. Two Operational Wings of a University Library
| Wing | Key Sections | Visibility to Students | Core Tasks |
| :--- | :--- | :---: | :--- |
| **Technical Services** (*back-of-house*) | Collection Development / **Acquisition**, **Cataloguing & Classification**, Bindery, Serials Processing | Hidden | Selecting, buying, accessioning, stamping, assigning **call marks**, barcode labelling |
| **Public / Reader Services** (*front-of-house*) | **Circulation Desk**, **Reference**, **Serials Reading Room**, **Reserve**, **E-Library**, Special Collections | Direct daily contact | Charging/discharging loans, answering queries, shelving, digital access |
| **Admin & ICT** | Office of University Librarian, Systems/ICT Unit | Support | Budget, policy, OPAC server, institutional repository, security |

## 2. Worked Examples

### Worked Example 1 — Lifecycle of a New Textbook ("Order to Shelf")
**Problem:** Trace the exact 6-section sequence a brand-new *Engineering Thermodynamics* textbook passes through before a student can borrow it.

**Solution:**
1. **Collection Development / Acquisition:** faculty recommends $\\to$ library orders, receives, inspects invoice, assigns unique **accession number**.
2. **Cataloguing & Classification:** creates MARC/OPAC bibliographic record + assigns subject **call mark** (e.g., \`TJ265 .C46 2023\`).
3. **Processing / Bindery:** stamps ownership, attaches spine label, barcode/RFID security strip, reinforces cover.
4. **Circulation / Shelving:** shelves in **Engineering / Science stack** by call mark and toggles status to *"Available"* in OPAC!

## 3. Common Mistakes & Exam Traps
1. **Putting Cataloguing inside Reader Services:** Cataloguing is strictly a **Technical Services** (behind-the-scenes) unit!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What is the difference between an **accession number** and a **call number**?
   - *Solution:* **Accession number** = sequential inventory ID assigned on arrival (unique per copy); **Call number** = subject classification + author code locating the book on the shelf!`,
    keyEquations: [
      { label: 'Head of University Library', expression: '\\text{University Librarian (Principal Officer)}' },
    ],
    examTips: [
      'Always distinguish **Technical Services** (Acquisition, Cataloguing, Bindery) from **Reader Services** (Circulation, Reference, E-Library).',
    ],
  },

  'lib001-t06': {
    estimatedMinutes: 25,
    objectives: [
      'Explain standard university library rules, borrowing privileges, overdue penalties, security ethics, and preservation rationale behind each policy.',
    ],
    fullNoteMarkdown: `## 1. Core Library Rules & Underlying Rationale
| Rule | Policy | Operational / Preservation Rationale |
| :--- | :--- | :--- |
| **ID & Registration** | Present valid student ID/library card | Protects university assets; tracks loan liability |
| **Silence & Phone Etiquette** | Silent reading halls; phones on silent | Enables deep concentration & exam prep |
| **No Food / Drink / Smoking** | Strictly banned near stacks | Liquids warp paper; crumbs attract **insects/rodents**; smoke degrades cellulose! |
| **No Mutilation / Dog-earing** | Never tear pages, underline, or mark books | **Mutilation is theft/vandalism** denying thousands of future students access |
| **No Reshelving** | Leave consulted books on study tables/trolleys | Prevents **mis-shelving** (a mis-shelved book is effectively *lost*!) |
| **Bag Drop & Security Gates** | Store bags in cloakroom; check out loans | Deters theft and accidental gate alarms |

## 2. Worked Examples

### Worked Example 1 — Library Conduct & Asset Loss Calculation
**Problem:** A student tears out 6 formula pages from a reference textbook costing **₦45,000** to avoid paying ₦300 for photocopying. Evaluate the academic, ethical, and institutional consequences.

**Solution:**
- **Preservation impact:** destroying 6 pages renders the entire ₦45,000 reference volume unusable (costing **150×** the photocopy fee!).
- **Disciplinary impact:** violates university examination/library statutes — liable for **replacement fine + library ban + disciplinary suspension/expulsion**.
- **Correct alternative:** photograph/scan or photocopy legally under **educational fair use**!

## 3. Common Mistakes & Exam Traps
1. **Thinking reshelving a book yourself is "helpful":** Placing a book one slot off its call mark renders it invisible until annual shelf-reading!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What is **shelf-reading**?
   - *Solution:* Periodic systematic inspection verifying every book on a shelf stands in exact ascending call-number order.`,
    keyEquations: [
      { label: 'Fair-Use Copy vs Mutilation', expression: '\\text{Photocopy Cost} \\ll \\text{Replacement Value + Disciplinary Penalty}' },
    ],
    examTips: [
      'Always pair each rule with its **preservation or equitable-access justification** to earn full essay marks.',
    ],
  },

  'lib001-t07': {
    estimatedMinutes: 30,
    objectives: [
      'Categorise library resources by **format**, **publication frequency** (monographs vs. serials), **target audience**, and **intellectual content**.',
    ],
    fullNoteMarkdown: `## 1. Taxonomy of Library Materials
- **Monographs (Books):** single finite publication (1 or finite volumes), identified by **ISBN** (13-digit International Standard Book Number).
- **Serials / Periodicals:** issued continuously in successive parts at regular/irregular intervals (journals, magazines, newspapers, annual reports), identified by **ISSN** (8-digit International Standard Serial Number).
- **Grey Literature:** unpublished or non-commercial research documents (**theses, dissertations, technical reports, preprints, government white papers**).
- **Ephemera & Realia:** pamphlets, posters, maps, globes, physical engineering models.

## 2. Worked Examples

### Worked Example 1 — Distinguishing ISBN vs. ISSN & Journal vs. Magazine
**Problem:** A lecturer tells you to cite *"peer-reviewed articles with ISSNs, not popular magazines or random textbooks."* Distinguish **Scholarly Journals** vs. **Popular Magazines** across 4 criteria.

**Solution:**
| Criterion | Scholarly Journal | Popular Magazine |
| :--- | :--- | :--- |
| **Authors** | Subject experts / PhDs (credentials listed) | Staff journalists / freelancers |
| **Review Process** | **Double-blind peer review** | Editor review only |
| **Citations / References** | Extensive bibliography + data tables | Rare or absent |
| **Visual Style & Purpose** | Sober text, charts; advance knowledge | Glossy photos, ads; entertain / inform |

## 3. Common Mistakes & Exam Traps
1. **Swapping ISBN and ISSN:** **ISBN = Books** (B for Book, 13 digits); **ISSN = Serials/Journals** (S for Serial, 8 digits)!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What is **grey literature**? Give two examples.
   - *Solution:* Materials outside commercial publishing channels, e.g., **M.Sc./Ph.D. theses** and **technical/government research reports**.`,
    keyEquations: [
      { label: 'Standard Identifiers', expression: '\\text{ISBN (13 digits, Books)} \\quad | \\quad \\text{ISSN (8 digits, Serials)}' },
    ],
    examTips: [
      'Remember the mnemonic **ISBN → Book**, **ISSN → Serial**!',
    ],
  },

  'lib001-t08': {
    estimatedMinutes: 30,
    objectives: [
      'Compare **print**, **non-print (audio-visual, microforms)**, and **electronic/digital** resources across cost, durability, portability, access speed, and infrastructure needs.',
    ],
    fullNoteMarkdown: `## 1. Print vs. Non-Print vs. Electronic Resources
| Criterion | Print (Books/Journals) | Microforms (Microfilm/Fiche) | Electronic / Digital (PDF, Databases) |
| :--- | :--- | :--- | :--- |
| **Power / Device Needed** | **None** | Microform reader | Laptop/phone + electricity + Internet |
| **Simultaneous Users** | **1** user per copy | 1 user | **Unlimited** (site licence dependent) |
| **Full-Text Search** | Manual index only | Very slow | **Instant keyword search** |
| **Storage Density** | Low (heavy shelves) | Very high (archival) | **Ultra-high** (terabytes on cloud) |
| **Long-Term Preservation** | Acid-free paper: 300+ yrs | Silver-halide: 500+ yrs | Risk of **format obsolescence / bit-rot** |

## 2. Worked Examples

### Worked Example 1 — Selecting Format for Remote Campus Backup & Archiving
**Problem:** A Nigerian university library has $500$ fragile 1960s doctoral theses deteriorating from humidity. Recommend a **hybrid preservation + access strategy** justifying each format.

**Solution:**
1. **Digitisation (PDF/A + OCR):** creates searchable digital copies hosted in the **Institutional Repository** for unlimited global concurrent student access.
2. **Archival Storage (3-2-1 Cloud + Cold Copy):** safeguards against fire/server crash.
3. **Physical Originals:** de-acidify and store in climate-controlled **Special Collections** (restricting direct handling!).

## 3. Common Mistakes & Exam Traps
1. **Assuming "digital is permanent":** Hard drives fail and proprietary formats become unreadable — **acid-free paper and microfilm** actually outlast consumer flash drives!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Name two advantages of **print textbooks** during campus power outages.
   - *Solution:* Zero electricity/Internet required, no screen eye strain, immune to server downtime.`,
    keyEquations: [
      { label: 'Preservation Format', expression: '\\text{PDF/A} = \\text{ISO Archival PDF Standard}' },
    ],
    examTips: [
      'Balanced exam answers evaluate **both** benefits and infrastructure/preservation risks of print vs. digital.',
    ],
  },

  'lib001-t09': {
    estimatedMinutes: 35,
    objectives: [
      'Classify **Primary, Secondary, and Tertiary** information sources precisely — recognising how the exact same document can shift roles depending on research question!',
    ],
    fullNoteMarkdown: `## 1. Primary vs. Secondary vs. Tertiary Information Sources
| Level | Definition | Representative Examples |
| :--- | :--- | :--- |
| **Primary** | **First-hand, original, raw** data, eyewitness account, or new research discovery | **Peer-reviewed research articles**, **patents**, **theses**, **lab notebooks**, raw census data, diaries, speeches, court rulings |
| **Secondary** | **Analyses, interprets, reviews, or synthesises** primary sources | **Textbooks**, **review articles**, **monographs**, **biographies**, commentaries, literary critiques |
| **Tertiary** | **Compiles, indexes, or locates** primary & secondary sources (distilled overview!) | **Encyclopaedias**, **dictionaries**, **bibliographies**, **abstracts/indexes**, **directories**, almanacs, textbooks (introductory) |

## 2. Worked Examples

### Worked Example 1 — Classifying 8 Specific Academic Sources (Tricky Cases Included!)
**Problem:** Classify each as **Primary (P), Secondary (S), or Tertiary (T)**:
1. An original IEEE lab experiment article reporting a new solar-cell efficiency record.
2. A textbook (*Halliday & Resnick: Fundamentals of Physics*).
3. *Web of Science* citation index database.
4. A 2024 *Systematic Review* comparing 40 clinical trials.
5. Nigerian Patent No. NG/P/2023/114.
6. *Encyclopaedia Britannica* entry on Thermodynamics.
7. Oral interview transcript with a veteran bridge engineer.
8. *Engineering Index* abstract volume.

**Solution:**
- **Primary (P):** **1** (original experimental data), **5** (patent specification), **7** (eyewitness interview).
- **Secondary (S):** **2** (textbook synthesis), **4** (systematic review analysing primary trials).
- **Tertiary (T):** **3** (citation index locating papers), **6** (encyclopaedia summary), **8** (abstract index).

## 3. Common Mistakes & Exam Traps
1. **Putting *review articles* in Primary:** An original *research* paper is **Primary**; a *literature/systematic review* analysing other papers is **Secondary**!
2. **Putting *patents* or *theses* in Secondary:** Both report **original first-hand inventions/data**, so both are **Primary**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** In what scenario could an *encyclopaedia from 1911* serve as a **primary** source?
   - *Solution:* For a historian studying **1911 cultural attitudes and knowledge**, it is direct first-hand evidence of that era!`,
    keyEquations: [
      { label: 'Information Flow', expression: '\\text{Primary (Raw)} \\to \\text{Secondary (Analysed)} \\to \\text{Tertiary (Indexed)}' },
    ],
    examTips: [
      'Watch out for the #1 exam trap: **Patents, Theses, Research Articles, and Raw Data = PRIMARY**; **Textbooks & Review Articles = SECONDARY**!',
    ],
  },

  'lib001-t10': {
    estimatedMinutes: 35,
    objectives: [
      'Match specific quick-fact and background queries to the exact **reference source** (encyclopaedia, dictionary, almanac, yearbook, directory, gazetteer, atlas, handbook, bibliography, index, abstract).',
      'Apply the **CRAAP / 5-Criteria evaluation** test to reference tools.',
    ],
    fullNoteMarkdown: `## 1. Reference Sources Quick-Lookup Matrix
| Reference Source | What Question Does It Answer? | Classic Example |
| :--- | :--- | :--- |
| **Dictionary / Thesaurus** | Spelling, meaning, etymology, synonyms | *Oxford English Dictionary (OED)* |
| **Encyclopaedia** | Broad overview / background on a topic | *Britannica*, *McGraw-Hill Science & Tech* |
| **Handbook / Manual** | Quick technical **formulas, tables, specs, data** | *Perry’s Chemical Engineers’ Handbook*, *CRC* |
| **Almanac / Yearbook** | **Annual statistics, recent events, records** | *World Almanac*, *Statesman’s Yearbook* |
| **Directory** | **Addresses, contacts, affiliations** of people/orgs | *World of Learning*, phone/campus directory |
| **Gazetteer / Atlas** | **Geographical places** (Gazetteer = dictionary of place names; Atlas = maps!) | *Times Comprehensive Atlas* |
| **Biographical Source** | Life facts of notable people | *Who’s Who*, *Dictionary of National Biography* |
| **Index vs. Abstract** | **Index** = bibliographic citation only; **Abstract** = citation + **summary!** | *Chemical Abstracts*, *Engineering Index* |

## 2. Worked Examples

### Worked Example 1 — Routing 5 Ready-Reference Questions
**Problem:** Pick the single best reference source for each query:
1. Viscosity of water at $45\\,^\\circ\\text{C}$ and steam-table enthalpy.
2. Exact latitude, elevation, and population of Ile-Ife, Osun State.
3. Contact email and faculty head of a university in Ghana.
4. Summary of a 1995 journal article on polymer corrosion without reading all 22 pages.
5. Total Nigerian crude oil export volume recorded last year.

**Solution:**
1. **Handbook** (*Steam Tables / Perry’s / CRC Handbook*).
2. **Gazetteer** (geographical dictionary — paired with **Atlas** for visual map).
3. **Directory** (*World of Learning / AAU Directory*).
4. **Abstracting source** (*Chemical Abstracts / Scopus*).
5. **Almanac / Yearbook** (*CBN Statistical Bulletin / Statesman’s Yearbook*).

## 3. Common Mistakes & Exam Traps
1. **Confusing *Gazetteer* with *Gazette*:** A **Gazetteer** is a geographical dictionary; a **Gazette** is an official government legal/announcement newspaper!
2. **Confusing *Index* with *Abstract*:** An abstract includes a **concise summary**; an index gives only location/citation metadata.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** What distinguishes a **General Encyclopaedia** from a **Subject Encyclopaedia**?
   - *Solution:* General covers all fields broadly (*Britannica*); Subject covers one discipline deeply (*Encyclopaedia of Chemical Technology*).`,
    keyEquations: [
      { label: 'Reference Loan Rule', expression: '\\text{Reference Books} \\implies \\text{In-Library Use Only (Non-Circulating)}' },
    ],
    examTips: [
      'Memorise **Gazetteer (place names), Handbook (engineering tables/data), Yearbook/Almanac (annual stats), Directory (contacts), Abstract (citation + summary)**!',
    ],
  },
};
