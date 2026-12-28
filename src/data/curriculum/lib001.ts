import type { CourseCurriculum } from './types';

export const LIB001_CURRICULUM: CourseCurriculum = {
  courseId: 'lib-001',
  courseCode: 'LIB 001',
  title: 'Library Studies',
  provisionalNote: 'Provisional OAU 100-level outline (20 topics). No lecture slides uploaded yet — full textbook-depth study notes provided for every topic.',
  topics: [
    {
      id: 'lib001-t01',
      courseId: 'lib-001',
      courseCode: 'LIB 001',
      orderIndex: 1,
      title: 'Introduction to the University Library',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: [
        'Define a university library and state its core academic mission.',
        'Explain why the library is called the heart of the university.',
        'Recognize the Hezekiah Oluwasanmi Library (HOL) context at OAU.',
      ],
      fullNoteMarkdown: `## 1. Concept of the University Library
A **library** is an organized collection of print, non-print, and digital information resources selected, processed, preserved, and made accessible by professionally trained staff for study, research, and recreation.

A **university library** (such as the **Hezekiah Oluwasanmi Library, Obafemi Awolowo University**) sits at the core of teaching, learning, and original research — serving undergraduates, postgraduates, lecturers, and visiting scholars.

## 2. Why It Is Called the "Heart of the University"
- Supports every academic curriculum across all faculties with verified textbooks, journals, and databases.
- Enables independent, lifelong learning beyond lecture handouts.
- Preserves institutional memory (theses, dissertations, inaugural lectures, archives).
- Fosters academic integrity by teaching citation, evaluation, and ethical information use.

## 3. Core Components of Any Library (The Triad)
1. **Resources (Collection):** books, serials, e-books, databases, maps, manuscripts.
2. **Staff (Professionals):** librarians, cataloguers, systems officers, and support staff who organize and guide users.
3. **Users (Patrons):** students, researchers, faculty, and registered community members.`,
      keyEquations: [],
      examTips: ['Define a library using all four functions: collect, organize, preserve, and disseminate.'],
    },
    {
      id: 'lib001-t02',
      courseId: 'lib-001',
      courseCode: 'LIB 001',
      orderIndex: 2,
      title: 'History and Development of Libraries',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: [
        'Trace the evolution of libraries from ancient clay tablets to digital repositories.',
        'Identify landmark historical libraries and writing media milestones.',
      ],
      fullNoteMarkdown: `## 1. Major Historical Eras of Libraries
| Era | Writing Medium | Landmark Library / Milestone |
| :--- | :--- | :--- |
| **Ancient Near East (~3000–600 BCE)** | Cuneiform clay tablets | Library of Ashurbanipal (Nineveh) |
| **Classical Antiquity (~300 BCE–400 CE)** | Papyrus scrolls & parchment | Great Library of Alexandria (Egypt); Pergamum |
| **Medieval Era (500–1450 CE)** | Handwritten codices (vellum) | Monastic scriptoria; House of Wisdom (Baghdad); Timbuktu manuscripts |
| **Print Revolution (1450s)** | Paper & movable type | Johannes Gutenberg’s printing press democratized books |
| **Modern Public & Academic (1800s–1990s)** | Printed books, microfilm, card catalogues | Library of Congress, Dewey Decimal System (1876), British Library |
| **Digital Age (1990s–Present)** | E-books, PDFs, cloud databases, AI search | OPACs, JSTOR, ScienceDirect, institutional repositories |

## 2. Development in Nigeria
University library development accelerated with the founding of the **University College Ibadan Library (1948)**, followed by first-generation universities including **University of Nigeria Nsukka, ABU Zaria, University of Ife (now OAU, 1962), and University of Lagos**. The **National Library of Nigeria** (established 1964) serves as the legal deposit apex library.`,
      keyEquations: [],
      examTips: ['Link Gutenberg’s printing press (c. 1450) directly to the rapid expansion of libraries and literacy.'],
    },
    {
      id: 'lib001-t03',
      courseId: 'lib-001',
      courseCode: 'LIB 001',
      orderIndex: 3,
      title: 'Types of Libraries',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: [
        'Classify libraries into six major types by purpose, ownership, and target users.',
        'Give Nigerian examples for each library category.',
      ],
      fullNoteMarkdown: `## 1. The Six Major Types of Libraries
| Type | Target Users | Primary Purpose | Example |
| :--- | :--- | :--- | :--- |
| **Academic** | Students, lecturers, researchers | Support tertiary teaching & research | OAU Hezekiah Oluwasanmi Library |
| **National** | Whole nation & researchers | Legal deposit, national bibliography, ISBN/ISSN | National Library of Nigeria, Abuja |
| **Public** | General public (all ages) | Free education, literacy, civic info & leisure | State Public Library Boards |
| **School** | Primary & secondary pupils | Build early reading habits & support curriculum | Secondary school library |
| **Special** | Specific professionals/organization | Focused research for specialized fields | CBN Library, IITA Library, Law libraries |
| **Private / Personal** | Individual or family | Personal study, rare collections, research | Scholars’ personal libraries |

## 2. Key Distinction: Legal Deposit
Only **National Libraries** hold statutory power (*legal deposit*) requiring publishers in the country to deposit specified copies of every published book, journal, or government document.`,
      keyEquations: [],
      examTips: ['National Library issues ISBN (books) and ISSN (serials/journals) and enforces legal deposit.'],
    },
    {
      id: 'lib001-t04',
      courseId: 'lib-001',
      courseCode: 'LIB 001',
      orderIndex: 4,
      title: 'Functions and Services of a University Library',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: [
        'List the core functions of a university library.',
        'Differentiate lending, reference, SDI, CAS, and inter-library loan services.',
      ],
      fullNoteMarkdown: `## 1. Core Functions
- **Selection & Acquisition:** purchasing or subscribing to relevant books, journals, and databases.
- **Organization:** cataloguing and classifying items for rapid retrieval.
- **Preservation & Conservation:** protecting print and digital heritage against decay or loss.
- **Dissemination:** actively connecting users to accurate information.

## 2. Key User Services
| Service | Meaning |
| :--- | :--- |
| **Circulation / Lending** | Borrowing, returning, renewing, and reserving library books |
| **Reference Service** | Direct staff assistance in locating facts, sources, or research strategies |
| **Current Awareness Service (CAS)** | Alerting users to newly acquired books, tables of contents, or journals |
| **Selective Dissemination of Information (SDI)** | Tailored alerts matching a specific researcher’s interest profile |
| **Inter-Library Loan (ILL)** | Borrowing materials a patron’s library does not own from partner libraries |
| **Reprography & Binding** | Authorized photocopying, scanning, printing, and thesis binding |
| **User Education / Orientation** | Teaching freshmen how to use OPAC, databases, and citation tools |`,
      keyEquations: [],
      examTips: ['Know the exact difference between CAS (general new alerts to all) and SDI (personalized alerts to specific researchers).'],
    },
    {
      id: 'lib001-t05',
      courseId: 'lib-001',
      courseCode: 'LIB 001',
      orderIndex: 5,
      title: 'Library Organisation and Sections',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: [
        'Distinguish technical services (behind the scenes) from reader services (public-facing).',
        'Identify the specific roles of key sections in a university library.',
      ],
      fullNoteMarkdown: `## 1. Organizational Divisions
University libraries are headed by the **University Librarian** and organized into major divisions:

| Division | Sections Included | Core Responsibility |
| :--- | :--- | :--- |
| **Administration** | Librarian’s Office, HR, Finance | Budgeting, policy, staffing, strategic planning |
| **Collection Development & Technical Services** | Acquisitions, Cataloguing & Classification, Bindery | Ordering, processing, stamping, labelling, spine call marks |
| **Readers’ / Public Services** | Circulation, Reference, Reserve, Serials, Documents | Serving patrons directly, loans, reading halls |
| **Systems / ICT & Digital Library** | OPAC, E-Library, Institutional Repository | Servers, databases, Wi-Fi, digitization |
| **Special Collections / Africana** | Archives, Theses, Rare Books, Gov. Docs | Preserving unique historical & institutional materials |

## 2. Reserve Book Room (Short-Loan)
Heavily demanded recommended textbooks are placed in the **Reserve Section** for short-term in-library reading (e.g., 2 hours) or overnight loans so all students get fair access.`,
      keyEquations: [],
      examTips: ['Technical Services work "behind the scenes" (acquire/catalogue); Readers’ Services interact directly with users.'],
    },
    {
      id: 'lib001-t06',
      courseId: 'lib-001',
      courseCode: 'LIB 001',
      orderIndex: 6,
      title: 'Library Rules and Regulations',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 15,
      slideRefs: [],
      objectives: [
        'State essential conduct, borrowing, and preservation rules in a university library.',
        'Explain consequences of book mutilation, theft, and overdue loans.',
      ],
      fullNoteMarkdown: `## 1. Purpose of Library Rules
Rules exist to protect shared intellectual resources, preserve silence for focused study, and ensure **fair, equal access** for every student.

## 2. Core Rules Every Student Must Observe
- **Registration & ID Card:** Carry valid university/library ID at all times to enter or borrow materials.
- **Bags & Belongings:** Deposit large bags and umbrellas at the cloakroom/check desk before entering reading areas.
- **Silence & Conduct:** Keep phones on silent; avoid loud conversations, group arguments, eating, or drinking near books.
- **No Shelving by Patrons:** Leave consulted books on reading tables so staff can reshelve them accurately and track usage statistics.
- **Strict Ban on Mutilation & Theft:** Tearing pages, underlining/highlighting library books, dog-earing, or smuggling items out are serious disciplinary offenses leading to suspension, fines, or replacement cost.
- **Timely Returns:** Return or renew borrowed items on or before the due date to avoid overdue fines.`,
      keyEquations: [],
      examTips: ['Never reshelve books yourself — misplaced books are effectively "lost" inside a huge library!'],
    },
    {
      id: 'lib001-t07',
      courseId: 'lib-001',
      courseCode: 'LIB 001',
      orderIndex: 7,
      title: 'Library Resources and Materials',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: [
        'Identify the major categories of resources stocked by academic libraries.',
        'Distinguish monographs, serials, grey literature, and special collections.',
      ],
      fullNoteMarkdown: `## 1. Major Resource Categories
- **Monographs (Books):** single-volume or multi-volume complete works written on a specific subject (textbooks, treaties, fiction).
- **Serials / Periodicals:** publications issued in successive parts at regular or irregular intervals intended to continue indefinitely — e.g., **journals, magazines, newspapers, annual reports**.
- **Reference Works:** books consulted for specific facts rather than read cover-to-cover (dictionaries, encyclopedias, atlases, directories, handbooks).
- **Government Documents:** official gazettes, white papers, census reports, statutes, and parliamentary proceedings.
- **Grey Literature:** research materials not formally distributed by commercial publishers — e.g., **theses, dissertations, conference proceedings, technical reports, preprints**.
- **Electronic Resources:** e-journals, e-books, bibliographic databases, institutional repositories, streaming lectures.`,
      keyEquations: [],
      examTips: ['Serials carry an **ISSN** (8 digits); books/monographs carry an **ISBN** (13 digits).'],
    },
    {
      id: 'lib001-t08',
      courseId: 'lib-001',
      courseCode: 'LIB 001',
      orderIndex: 8,
      title: 'Print and Non-Print Resources',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 15,
      slideRefs: [],
      objectives: [
        'Compare print resources with non-print (audiovisual, microform, electronic) resources.',
        'Identify key advantages and limitations of each format.',
      ],
      fullNoteMarkdown: `## 1. Print vs. Non-Print Comparison
| Criterion | Print Resources | Non-Print Resources |
| :--- | :--- | :--- |
| **Examples** | Textbooks, journals, maps, newspapers, pamphlets | E-books, audio CDs, DVDs, microfilm, slides, databases |
| **Equipment Needed** | None (human eye & light) | Requires computer, projector, reader, or electricity |
| **Searchability** | Manual (index/table of contents) | Instant full-text keyword search |
| **Multi-User Access** | One user per physical copy | Simultaneous access for many users (licensed e-resources) |
| **Portability / Storage** | Bulky & heavy | Thousands of items fit on one drive or cloud |
| **Vulnerability** | Fire, water, insects, tearing | Obsolescence, power outages, cyber/link rot |

## 2. Microforms
**Microfilm** (reel) and **microfiche** (flat sheet) store photographically reduced pages of old newspapers or rare archives for long-term preservation, requiring a specialized magnifying reader.`,
      keyEquations: [],
      examTips: ['Hybrid libraries combine both print and non-print resources to maximize resilience and accessibility.'],
    },
    {
      id: 'lib001-t09',
      courseId: 'lib-001',
      courseCode: 'LIB 001',
      orderIndex: 9,
      title: 'Information Sources',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: [
        'Classify information sources into Primary, Secondary, and Tertiary.',
        'Give accurate academic examples of each tier.',
      ],
      fullNoteMarkdown: `## 1. Three Tiers of Information Sources
| Tier | Definition | Typical Examples |
| :--- | :--- | :--- |
| **Primary Sources** | First-hand, original, uninterpreted evidence or new research | Lab reports, peer-reviewed research articles, theses, patents, diaries, statutes, raw datasets, interviews |
| **Secondary Sources** | Analyze, interpret, summarize, or comment on primary sources | Textbooks, review articles, biographies, monographs, critical essays, commentaries |
| **Tertiary Sources** | Compile, index, or point users to primary and secondary sources | Encyclopedias, dictionaries, bibliographies, indexes, abstracts, directories, almanacs |

## 2. Quick Rule of Thumb
- Did the author **directly witness, create, or measure** the evidence? → **Primary**.
- Did the author **explain or evaluate** someone else’s research? → **Secondary**.
- Does the tool **list, summarize, or help you find** other sources? → **Tertiary**.`,
      keyEquations: [],
      examTips: ['A textbook is **secondary**, an original journal experiment paper is **primary**, and an encyclopedia or index is **tertiary**.'],
    },
    {
      id: 'lib001-t10',
      courseId: 'lib-001',
      courseCode: 'LIB 001',
      orderIndex: 10,
      title: 'Reference Sources and Services',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: [
        'Identify the right reference source for a specific factual or background question.',
        'Explain why reference books are strictly for in-library consultation.',
      ],
      fullNoteMarkdown: `## 1. Matching Questions to Reference Sources
| Type of Question | Best Reference Source | Example |
| :--- | :--- | :--- |
| Spelling, pronunciation, etymology | **Dictionary** | Oxford English Dictionary |
| Broad background overview of a topic | **Encyclopedia** | Encyclopaedia Britannica |
| Quick annual facts, weather, records, stats | **Almanac / Yearbook** | World Almanac, Statesman’s Yearbook |
| Maps, coordinates, elevation, borders | **Atlas / Gazetteer** | Times Atlas of the World |
| Addresses, phone numbers, organizations | **Directory** | Nigeria Directory |
| Life & achievements of notable people | **Biographical Dictionary** | Who’s Who |
| List of books/articles on a subject | **Bibliography / Index / Abstract** | Chemical Abstracts, Index Medicus |
| Concise engineering/science tables & formulas | **Handbook / Manual** | CRC Handbook of Chemistry & Physics |

## 2. Ready Reference vs. Long-Range Reference
- **Ready Reference:** quick, factual answer found in minutes (e.g., *"What is the boiling point of ethanol?"*).
- **Long-Range Reference:** deeper literature search taking hours or days (e.g., *"What studies exist on solar drying in SW Nigeria?"*).`,
      keyEquations: [],
      examTips: ['Reference books bear an **R** or **Ref** prefix and are normally NOT borrowed out of the library.'],
    },
    {
      id: 'lib001-t11',
      courseId: 'lib-001',
      courseCode: 'LIB 001',
      orderIndex: 11,
      title: 'Library Classification Systems',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 25,
      slideRefs: [],
      objectives: [
        'Explain the purpose of library classification and call marks.',
        'Compare the Library of Congress (LC) and Dewey Decimal Classification (DDC) systems.',
        'Interpret major LC class letters used in university libraries.',
      ],
      fullNoteMarkdown: `## 1. Why Libraries Classify Books
Classification groups books **on the same subject together on the shelf**, enabling both exact retrieval and accidental discovery (*browsing*). Every book receives a unique **call number** consisting of the **classification number + Cutter/author number + year of publication** (e.g., \`QA 154.2 .B37 2021\`).

## 2. DDC vs. Library of Congress (LC)
| Feature | Dewey Decimal (DDC) | Library of Congress (LC) |
| :--- | :--- | :--- |
| **Inventor / Origin** | Melvil Dewey (1876) | US Library of Congress (1897) |
| **Notation Type** | Pure numeric ($000$–$999$ + decimals) | Alphanumeric (Letters + Numbers) |
| **Best Suited For** | School & public libraries | Large university & research libraries (incl. **OAU**) |
| **Divisions** | 10 main classes | 21 main classes (A–Z, omitting I, O, W, X, Y) |

## 3. Essential LC Class Letters for Science & Engineering
| Letter | Subject Area | Letter | Subject Area |
| :--- | :--- | :--- | :--- |
| **A** | General Works | **Q** | Science (General) |
| **B** | Philosophy, Psychology, Religion | **QA** | Mathematics & Computer Science |
| **H** | Social Sciences & Economics | **QC** | Physics |
| **L** | Education | **QD** | Chemistry |
| **N** | Fine Arts | **QH–QR** | Biology, Botany, Zoology, Microbiology |
| **P** | Language & Literature | **T** | Technology & Engineering (**TJ**: Mechanical) |
| **Z** | Library Science & Bibliography | **G** | Geography & Anthropology |`,
      keyEquations: [],
      examTips: ['Remember OAU’s Hezekiah Oluwasanmi Library uses the **Library of Congress (LC)** classification system!'],
    },
    {
      id: 'lib001-t12',
      courseId: 'lib-001',
      courseCode: 'LIB 001',
      orderIndex: 12,
      title: 'Cataloguing and Library Catalogue',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: [
        'Define cataloguing and state the purpose of a library catalogue.',
        'Identify the three main access points: Author, Title, and Subject.',
        'Describe physical and digital catalogue forms.',
      ],
      fullNoteMarkdown: `## 1. What Is a Library Catalogue?
A **library catalogue** is a systematic record/index of all items owned by a library, telling users **(a) whether the library owns a specific item**, **(b) which editions/works by an author or subject it holds**, and **(c) exact shelf location via the call mark**.

## 2. Types of Cataloguing
- **Descriptive Cataloguing:** records bibliographic details — author, title, edition, place, publisher, year, pages, ISBN (guided by **AACR2** / **RDA** standards).
- **Subject Cataloguing:** assigns standardized subject headings (e.g., LCSH) and a classification call number.

## 3. Forms of Library Catalogue
| Form | Description |
| :--- | :--- |
| **Book / Printed Catalogue** | Bound volume listing holdings (difficult to update) |
| **Card Catalogue** | $3\\times 5$ inch index cards in wooden drawers (Author, Title, Subject) |
| **Microform Catalogue** | Holdings stored on microfilm/microfiche |
| **OPAC (Online)** | Computerized, searchable, real-time web catalogue |`,
      keyEquations: [],
      examTips: ['Standard bibliographic cards are $3 \\times 5$ inches ($7.5 \\times 12.5\\,\\text{cm}$).'],
    },
    {
      id: 'lib001-t13',
      courseId: 'lib-001',
      courseCode: 'LIB 001',
      orderIndex: 13,
      title: 'OPAC (Online Public Access Catalogue)',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 15,
      slideRefs: [],
      objectives: [
        'Explain how to search an OPAC effectively by keyword, author, title, subject, or ISBN.',
        'Read live circulation status (Available, Checked Out, On Reserve).',
      ],
      fullNoteMarkdown: `## 1. What Is OPAC?
**OPAC** (*Online Public Access Catalogue*) is the digital, web-enabled database replacing wooden card catalogues. Users can search holdings from library terminals or remotely on campus/home devices.

## 2. Core OPAC Features & Advantages
- **Multiple Search Access Points:** Author, Title, Subject, Keyword, Call Number, ISBN/ISSN, Year, or Format.
- **Real-Time Status:** immediately shows whether a copy is *Available on Shelf*, *Checked Out (with due date)*, *On Reserve*, or *At Bindery*.
- **Self-Service Tools:** place holds/reservations, renew borrowed books online, save reading lists, and export citations.
- **Multi-Location Filtering:** filter across main library, faculty branches, and digital collections.

## 3. Step-by-Step Shelf Retrieval Workflow
1. Search the OPAC → select the matching edition.
2. Copy the **entire call mark** (e.g., \`QC 21.3 .Y68 2020\`).
3. Confirm status = *Available* and note the wing/floor.
4. Walk to the matching shelf range and locate the exact spine label (read letter-by-letter, then whole number, then decimal number!).`,
      keyEquations: [],
      examTips: ['In LC call numbers, decimals after the period are read digit-by-digit: `.3` comes **before** `.25`? No, `.25` < `.3`!'],
    },
    {
      id: 'lib001-t14',
      courseId: 'lib-001',
      courseCode: 'LIB 001',
      orderIndex: 14,
      title: 'Information Retrieval Skills',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: [
        'Apply Boolean operators (AND, OR, NOT) to narrow or broaden search queries.',
        'Use phrase searching, truncation, and wildcards accurately.',
      ],
      fullNoteMarkdown: `## 1. Boolean Operators
| Operator | Effect on Results | Example Query |
| :--- | :--- | :--- |
| **AND** | **Narrows** — requires ALL terms to appear | \`thermodynamics AND entropy\` |
| **OR** | **Broadens** — returns ANY term (synonyms) | \`"renewable energy" OR "clean energy"\` |
| **NOT** | **Excludes** unwanted terms | \`python NOT snake\` |

## 2. Advanced Search Modifiers
- **Phrase Searching (\`"..."\`):** matches exact word order — e.g., \`"simple harmonic motion"\`.
- **Truncation (\`*\`):** retrieves word-stem variations — e.g., \`educat*\` finds *educate, education, educator, educational*.
- **Wildcard (\`?\`):** replaces one character for spelling variants — e.g., \`wom?n\` finds *woman/women*, \`behavio?r\`.
- **Parentheses \`(...)\`:** controls logical order — e.g., \`(solar OR wind) AND Nigeria\`.
- **Field Limiting:** \`filetype:pdf\`, \`site:edu.ng\`, \`intitle:"vector"\`.

## 3. Evaluating Retrieval Quality
- **Precision:** fraction of retrieved documents that are actually relevant.
- **Recall:** fraction of all relevant documents in the database that you successfully found.`,
      keyEquations: [],
      examTips: ['`AND` makes results **smaller** (more focused); `OR` makes results **bigger** (more comprehensive).'],
    },
    {
      id: 'lib001-t15',
      courseId: 'lib-001',
      courseCode: 'LIB 001',
      orderIndex: 15,
      title: 'Internet and Electronic Information Resources',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: [
        'Distinguish scholarly e-resources from unverified general web pages.',
        'Apply domain-extension clues (.edu, .gov, .org, .com) and the CRAAP evaluation test.',
      ],
      fullNoteMarkdown: `## 1. Categories of Electronic Resources
- **E-Books & E-Journals:** peer-reviewed digital books and articles with persistent DOIs.
- **Open Educational Resources (OER):** freely licensed textbooks, lectures, and problem sets (e.g., MIT OpenCourseWare, OpenStax).
- **Web Portals & Preprints:** arXiv, PubMed Central, government statistical bureaus.

## 2. Evaluating Web Sources — The CRAAP Test
| Criterion | Questions to Ask |
| :--- | :--- |
| **C — Currency** | When was it published or updated? Are links still active? |
| **R — Relevance** | Does it address my research question at university level? |
| **A — Authority** | Who is the author/publisher? Are credentials verifiable? |
| **A — Accuracy** | Are claims backed by citations, peer review, and evidence? |
| **P — Purpose** | Is it meant to inform, teach, persuade, or sell a product? |

## 3. Domain Hints
- \`.edu\` / \`.edu.ng\` / \`.ac.uk\` → educational/academic institutions.
- \`.gov\` / \`.gov.ng\` → government agencies.
- \`.org\` → non-profit or professional bodies (still verify bias!).
- \`.com\` → commercial sites (check for marketing bias).`,
      keyEquations: [],
      examTips: ['Never cite Wikipedia as a final scholarly source — use it to locate primary references listed at the bottom!'],
    },
    {
      id: 'lib001-t16',
      courseId: 'lib-001',
      courseCode: 'LIB 001',
      orderIndex: 16,
      title: 'Digital Libraries and Databases',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: [
        'Distinguish general web search engines from curated academic databases.',
        'Identify major multidisciplinary and STEM scholarly databases.',
      ],
      fullNoteMarkdown: `## 1. Search Engine vs. Academic Database
| Feature | General Search Engine (Google) | Academic Database (Scopus, ScienceDirect) |
| :--- | :--- | :--- |
| **Content** | Entire open web (blogs, ads, news, PDFs) | Peer-reviewed journals, conference papers, theses |
| **Quality Control** | Minimal | Editorial & peer-review vetting |
| **Search Filters** | Basic | Year, peer-reviewed, author, DOI, subject, methodology |
| **Access** | Free | Often library-subscribed or Open Access |

## 2. Essential Databases for 100-Level Students
- **Multidisciplinary:** Google Scholar, JSTOR, EBSCOhost, ProQuest, Research4Life (HINARI, AGORA, OARE, ARDI).
- **Engineering & Computing:** IEEE Xplore, ACM Digital Library, Engineering Village.
- **Physical Sciences:** ScienceDirect (Elsevier), SpringerLink, arXiv, ACS Publications.
- **Health & Life Sciences:** PubMed / MEDLINE, HINARI.
- **Institutional Repositories (IR):** university-hosted open archives storing faculty publications and postgraduate theses.`,
      keyEquations: [],
      examTips: ['Know the Research4Life programs: **HINARI** (Health), **AGORA** (Agriculture), **OARE** (Environment), **ARDI** (Development/Innovation).'],
    },
    {
      id: 'lib001-t17',
      courseId: 'lib-001',
      courseCode: 'LIB 001',
      orderIndex: 17,
      title: 'Academic Research Skills',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: [
        'Follow a structured 6-step research workflow from topic selection to final submission.',
        'Practice effective note-taking, paraphrasing, and thesis statement formulation.',
      ],
      fullNoteMarkdown: `## 1. The 6-Step Academic Research Process
1. **Select & Narrow the Topic:** convert a broad theme (*"Energy"*) into a focused, answerable research question (*"Solar mini-grid reliability in rural Southwest Nigeria"*).
2. **Formulate Keywords & Search Strategy:** list synonyms and combine with Boolean operators.
3. **Locate & Gather Sources:** use OPAC, peer-reviewed databases, and official reports.
4. **Evaluate & Take Structured Notes:** record exact page numbers, authors, DOIs, and distinguish direct quotes from your own paraphrases immediately.
5. **Synthesize & Outline:** group findings by themes (not just one paragraph per article) and write a clear thesis statement.
6. **Draft, Cite & Proofread:** verify formatting, citation accuracy, logical flow, and grammar.

## 2. SQ3R Reading Method
**Survey → Question → Read → Recite → Review** — dramatically improves textbook retention and exam recall compared to passive highlighting.`,
      keyEquations: [],
      examTips: ['Always record full bibliographic details the moment you copy a note so citations are never lost later.'],
    },
    {
      id: 'lib001-t18',
      courseId: 'lib-001',
      courseCode: 'LIB 001',
      orderIndex: 18,
      title: 'Referencing and Citation',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 25,
      slideRefs: [],
      objectives: [
        'Distinguish in-text citations from full reference list entries.',
        'Format a book and journal article accurately in APA (7th edition) style.',
        'Compare APA, MLA, IEEE, and Chicago citation systems.',
      ],
      fullNoteMarkdown: `## 1. Why Citation Matters
- Gives **intellectual credit** to original authors.
- Allows readers to **verify facts and trace original evidence**.
- Protects the writer against **plagiarism**.
- Demonstrates depth of scholarly reading.

## 2. Major Citation Styles
| Style | Typical Disciplines | In-Text Format |
| :--- | :--- | :--- |
| **APA (7th ed.)** | Social sciences, education, sciences | \`(Okonkwo, 2023, p. 45)\` |
| **IEEE** | Engineering, computer science, electronics | \`[1]\` (numbered in order of appearance) |
| **MLA (9th ed.)** | Humanities, literature, languages | \`(Okonkwo 45)\` |
| **Chicago / Turabian** | History, arts, some humanities | Footnotes/endnotes or author-date |

## 3. APA 7th Edition Reference Templates
- **Book:** Author, A. A. (Year). *Title of work: Capital letter also for subtitle* (Edition). Publisher.
  - *Example:* Adeyemi, T. O. (2022). *Foundations of university study skills* (2nd ed.). OAU Press.
- **Journal Article:** Author, A. A., & Author, B. B. (Year). Title of article. *Journal Name*, *Volume*(Issue), pp–pp. \`https://doi.org/...\`
- **Hanging Indent:** first line flush left; subsequent lines indented by $0.5\\,\\text{in}$ ($1.27\\,\\text{cm}$), alphabetized by surname.

## 4. Reference Management Tools
Software such as **Zotero**, **Mendeley**, and **EndNote** automatically store PDFs and generate accurate citations in Word/LaTeX.`,
      keyEquations: [],
      examTips: ['Notice **et al.** is used for 3+ authors in APA 7th edition right from the very first in-text citation!'],
    },
    {
      id: 'lib001-t19',
      courseId: 'lib-001',
      courseCode: 'LIB 001',
      orderIndex: 19,
      title: 'Plagiarism and Academic Integrity',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: [
        'Define plagiarism and identify all common forms (verbatim, mosaic, self, accidental).',
        'Distinguish acceptable paraphrasing from unacceptable patchwriting.',
        'Explain copyright, fair use, and detection tools like Turnitin.',
      ],
      fullNoteMarkdown: `## 1. Definition of Plagiarism
**Plagiarism** is presenting someone else’s words, ideas, data, code, figures, or creative work as your own without proper acknowledgment — whether intentional or accidental.

## 2. Common Types of Plagiarism
| Type | Description |
| :--- | :--- |
| **Direct / Verbatim** | Copy-pasting word-for-word without quotation marks and citation |
| **Mosaic (Patchwriting)** | Swapping a few synonyms while keeping the source’s exact sentence structure |
| **Paraphrasing Without Citation** | Rewriting in your own words but omitting the author’s credit |
| **Self-Plagiarism** | Resubmitting your own previous graded assignment without permission |
| **Collusion / Ghostwriting** | Submitting work written by a friend, hire-service, or unacknowledged tool |

## 3. How to Avoid Plagiarism
1. **Quote** exact memorable wording inside \`"..."\` with page number.
2. **Paraphrase genuinely:** close the source, write the idea fresh in your own structure/voice, **and still cite the author**.
3. **Summarize** broad findings concisely with attribution.
4. **Check originality** using tools such as **Turnitin**, **iThenticate**, or your own bibliography audit.`,
      keyEquations: [],
      examTips: ['Changing just a few words with a thesaurus does NOT prevent plagiarism — you must rewrite the structure AND cite the source!'],
    },
    {
      id: 'lib001-t20',
      courseId: 'lib-001',
      courseCode: 'LIB 001',
      orderIndex: 20,
      title: 'Information Literacy',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: [
        'Define information literacy using ACRL / UNESCO frameworks.',
        'Apply the five pillars of information literacy to academic and everyday problem solving.',
      ],
      fullNoteMarkdown: `## 1. What Is Information Literacy?
**Information literacy** is the lifelong ability to **recognize when information is needed**, and to **locate, critically evaluate, synthesize, and use it ethically and legally** to solve problems and construct new knowledge.

## 2. The Five Core Competencies
1. **Identify:** define the exact nature and scope of the information need.
2. **Find:** select the most effective sources, databases, and Boolean search strategies.
3. **Evaluate:** assess credibility, accuracy, bias, authority, and currency (CRAAP).
4. **Apply / Synthesize:** integrate multiple trustworthy sources clearly to support an argument or design decision.
5. **Acknowledge / Ethics:** respect copyright, privacy, intellectual property, and proper citation standards.

## 3. Related Modern Literacies
- **Digital Literacy:** safe, fluent use of software, cloud platforms, and cybersecurity practices.
- **Media Literacy:** spotting misinformation, deepfakes, clickbait, and sponsored bias.
- **Data Literacy:** interpreting graphs, statistics, units, and sample sizes honestly.`,
      keyEquations: [],
      examTips: ['Memorize the 5 action verbs of information literacy: **Recognize → Locate → Evaluate → Use Effectively → Use Ethically**.'],
    },
  ],
};
