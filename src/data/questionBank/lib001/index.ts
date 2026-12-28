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
  { id: 'lib001-t01', title: 'Introduction to the University Library' },
  { id: 'lib001-t02', title: 'History and Development of Libraries' },
  { id: 'lib001-t03', title: 'Types of Libraries' },
  { id: 'lib001-t04', title: 'Functions and Services of a University Library' },
  { id: 'lib001-t05', title: 'Library Organisation and Sections' },
  { id: 'lib001-t06', title: 'Library Rules and Regulations' },
  { id: 'lib001-t07', title: 'Library Resources and Materials' },
  { id: 'lib001-t08', title: 'Print and Non-Print Resources' },
  { id: 'lib001-t09', title: 'Information Sources' },
  { id: 'lib001-t10', title: 'Reference Sources and Services' },
  { id: 'lib001-t11', title: 'Library Classification Systems' },
  { id: 'lib001-t12', title: 'Cataloguing and Library Catalogue' },
  { id: 'lib001-t13', title: 'OPAC (Online Public Access Catalogue)' },
  { id: 'lib001-t14', title: 'Information Retrieval Skills' },
  { id: 'lib001-t15', title: 'Internet and Electronic Information Resources' },
  { id: 'lib001-t16', title: 'Digital Libraries and Databases' },
  { id: 'lib001-t17', title: 'Academic Research Skills' },
  { id: 'lib001-t18', title: 'Referencing and Citation' },
  { id: 'lib001-t19', title: 'Plagiarism and Academic Integrity' },
  { id: 'lib001-t20', title: 'Information Literacy' },
];

const CONCEPTS: Record<number, ConceptItem[]> = {
  0: [
    { subtopic: 'University Library Mission', difficulty: 'intermediate', stem: 'Why is the university library traditionally described as the "heart" of higher education?', answer: 'It acquires, organizes, preserves, and connects faculty and students to authoritative knowledge supporting teaching, learning, and research.', distractors: ['It issues university tuition receipts exclusively', 'It replaces all lecture halls and laboratories', 'It sells commercial textbooks for retail profit'], explanation: 'Every discipline depends on curated, verifiable scholarly information.' },
  ],
  1: [
    { subtopic: 'Historical Eras', difficulty: 'intermediate', stem: 'Which chronological sequence accurately tracks the evolution of recording media in library history?', answer: 'Clay tablets & papyrus scrolls → parchment codices → printed paper books → microforms & digital repositories', distractors: ['Digital cloud PDFs → clay tablets → Gutenberg press', 'Microfilm → papyrus → laser discs → stone carvings', 'E-books → handwritten vellum → cuneiform tablets'], explanation: 'Gutenberg’s movable-type press (~1450) catalyzed mass knowledge democratization.' },
    { subtopic: 'Library of Alexandria', difficulty: 'intermediate', stem: 'What historic contribution made the ancient Royal Library of Alexandria legendary?', answer: 'Systematically collecting, copying, cataloguing (Pinakes), and translating manuscripts across the Mediterranean world', distractors: ['Inventing the modern SQL OPAC engine', 'Issuing ISO barcode student ID cards', 'Hosting peer-reviewed IEEE online journals'], explanation: 'Callimachus’s *Pinakes* served as the earliest known bibliographic catalogue.' },
  ],
  2: [
    { subtopic: 'Types of Libraries', difficulty: 'intermediate', stem: 'Which library type serves as a nation’s legal-deposit archive preserving all indigenous publications and assigning ISBNs?', answer: 'National Library (e.g. National Library of Nigeria)', distractors: ['School library', 'Corporate special library', 'Departmental reading room'], explanation: 'National libraries enforce legal deposit and compile the National Bibliography.' },
    { subtopic: 'Special vs Public Libraries', difficulty: 'advanced', stem: 'How does a **special library** (e.g. central bank, hospital, engineering R&D institute) differ from a **public library**?', answer: 'It curates narrow mission-critical collections strictly for a specialized parent organization’s staff/researchers', distractors: ['It lends general fiction exclusively to toddlers', 'It refuses to keep technical standards or reports', 'It charges zero budget for journals'], explanation: 'Public libraries serve every citizen; special libraries serve targeted institutional mandates.' },
  ],
  3: [
    { subtopic: 'SDI vs CAS Services', difficulty: 'expert', stem: 'How does **Selective Dissemination of Information (SDI)** differ from **Current Awareness Service (CAS)**?', answer: 'SDI pushes customized alerts matching an *individual* researcher’s profile; CAS broadcasts new arrivals broadly to all users.', distractors: ['CAS encrypts books permanently while SDI burns outdated journals', 'SDI is strictly for overdue fines', 'Both prohibit digital email alerts'], explanation: 'SDI personalizes alerts; CAS provides general bulletins (e.g. new-acquisitions lists).' },
    { subtopic: 'Interlibrary Loan (ILL)', difficulty: 'intermediate', stem: 'When a university library does not own a required journal article, which formal service borrows it from a partner institution?', answer: 'Interlibrary Loan / Document Delivery Service (ILL)', distractors: ['Shelf mutilation', 'Binding department', 'Security gate audit'], explanation: 'Resource sharing expands access beyond local physical holdings.' },
  ],
  4: [
    { subtopic: 'Technical vs Reader Services', difficulty: 'intermediate', stem: 'Which library department performs **acquisition, classification, cataloguing, and spine labelling** behind the scenes?', answer: 'Technical Services (Collection Development & Cataloguing Division)', distractors: ['Circulation Loan Desk', 'Security Bag-Check Cloakroom', 'Photocopy kiosk'], explanation: 'Technical services process materials before readers discover them in public areas.' },
  ],
  5: [
    { subtopic: 'Preservation & Conduct', difficulty: 'intermediate', stem: 'Why do university libraries strictly forbid **eating, drinking, and highlighting/dog-earing** library books?', answer: 'Food attracts pests/mould while ink and folds cause irreversible chemical and mechanical deterioration of shared heritage copies', distractors: ['Books become heavier to shelve after lunch', 'Ink increases magnetic theft-alarm voltage', 'Pests eat only digital e-books'], explanation: 'Preservation safeguards long-term equitable access for future student cohorts.' },
    { subtopic: 'Environmental Control', difficulty: 'advanced', stem: 'Which physical storage conditions best retard paper yellowing, brittleness, and fungal growth in archival stacks?', answer: 'Cool, stable temperature with moderate controlled relative humidity and limited UV light', distractors: ['Direct tropical sunlight and open windows', 'High humidity above $85\\%$ near steam pipes', 'Daily soaking in tap water'], explanation: 'Excess heat, moisture, and UV light accelerate acid hydrolysis and mould spores.' },
  ],
  6: [
    { subtopic: 'Grey Literature', difficulty: 'expert', stem: 'Which set consists strictly of **grey literature** (valuable academic info outside traditional commercial publishing)?', answer: 'Technical reports, conference preprints, theses/dissertations, and government policy briefs', distractors: ['Mass-market glossy magazines', 'Comic strips', 'Commercial bestseller novels'], explanation: 'Grey literature carries cutting-edge empirical data often never appearing in textbooks.' },
    { subtopic: 'Serials & Periodicals', difficulty: 'intermediate', stem: 'Which international standard number uniquely identifies a continuing **serial or academic journal** rather than an individual book?', answer: 'ISSN (International Standard Serial Number)', distractors: ['ISBN (book identifier)', 'Call number shelf code', 'Postal ZIP code'], explanation: 'ISSN (8 digits) identifies periodicals/journals; ISBN (13 digits) identifies monographs/books.' },
  ],
  7: [
    { subtopic: 'Print vs Electronic Resources', difficulty: 'intermediate', stem: 'Which unique advantage makes **electronic journals** superior to bound print backfiles for STEM researchers?', answer: 'Simultaneous multi-user 24/7 remote access, full-text keyword searchability, and hyperlinked DOI references', distractors: ['Immunity to electricity outages and licensing expiration', 'Zero need for internet or devices', 'Permanent tactile ownership even after cancellation'], explanation: 'Hybrid libraries balance digital discoverability with archival print durability.' },
    { subtopic: 'DOI Identifiers', difficulty: 'intermediate', stem: 'Why is a **Digital Object Identifier (DOI)** preferred over a plain webpage URL in scholarly references?', answer: 'It provides a persistent, permanent link that still resolves even if the publisher reorganizes its website', distractors: ['It shortens the article word count automatically', 'It guarantees the paper is free to read forever', 'It replaces the need to list author names'], explanation: 'DOIs eliminate "link rot" by routing through a central registry.' },
  ],
  8: [
    { subtopic: 'Primary vs Secondary vs Tertiary', difficulty: 'advanced', stem: 'An original peer-reviewed **experimental journal paper**, a **review article**, and a **subject encyclopedia** represent respectively:', answer: 'Primary, Secondary, and Tertiary information sources', distractors: ['Tertiary, Primary, and Secondary', 'All three are primary sources', 'Secondary, Tertiary, and Primary'], explanation: 'Primary = firsthand data; Secondary = interprets/synthesizes primary; Tertiary = distills/indexes both.' },
    { subtopic: 'Bibliographic Indexes', difficulty: 'advanced', stem: 'Which category does a **subject abstracting and indexing database** (such as Chemical Abstracts) belong to?', answer: 'Tertiary source (it organizes and points readers to primary and secondary works)', distractors: ['Raw primary lab notebook', 'Fictional monograph', 'Unpublished oral rumour'], explanation: 'Indexes and abstracts help scholars locate primary articles efficiently.' },
  ],
  9: [
    { subtopic: 'Reference Tool Selection', difficulty: 'intermediate', stem: 'Which reference tool is best for verifying **quick annual statistics, calendars, records, and facts** up to the previous year?', answer: 'An almanac or yearbook', distractors: ['A historical novel', 'A thesaurus', 'A fiction anthology'], explanation: 'Use atlases for maps, directories for contact info, gazetteers for place names, encyclopedias for overviews.' },
    { subtopic: 'Gazetteer vs Atlas', difficulty: 'intermediate', stem: 'Which reference work lists **place names alphabetically** with coordinates, spellings, and brief geographical descriptions?', answer: 'A gazetteer', distractors: ['A biographical dictionary', 'A rhyming thesaurus', 'A concordancer'], explanation: 'Atlases display maps visually, whereas gazetteers serve as geographical dictionaries.' },
  ],
  10: [
    { subtopic: 'Dewey Decimal (DDC) Classes', difficulty: 'advanced', stem: 'In the **Dewey Decimal Classification (DDC)**, which main class covers **Pure Sciences & Mathematics** vs **Technology / Engineering**?', answer: '500 (Science & Math) and 600 (Technology & Engineering)', distractors: ['000 and 100', '300 and 400', '800 and 900'], explanation: 'DDC: 000 Generalia, 100 Phil, 200 Rel, 300 SocSci, 400 Lang, 500 Sci, 600 Tech, 700 Arts, 800 Lit, 900 Hist.' },
    { subtopic: 'Library of Congress (LCC)', difficulty: 'expert', stem: 'Under **Library of Congress Classification (LCC)** used widely in Nigerian universities, which letter prefixes denote **Science** and **Technology/Engineering**?', answer: 'Q (Science: QA Math, QC Physics, QD Chemistry) and T (Technology: TA–TJ Engineering)', distractors: ['A (General) and B (Philosophy)', 'H (Social Sciences) and L (Education)', 'P (Literature) and N (Fine Arts)'], explanation: 'Alphanumeric LCC enables granular shelving across massive university research collections.' },
  ],
  11: [
    { subtopic: 'Cataloguing Standards', difficulty: 'expert', stem: 'What is the modern international encoding standard enabling libraries worldwide to exchange machine-readable bibliographic records?', answer: 'MARC 21 (paired with RDA cataloguing rules)', distractors: ['MP3 audio framing', 'JPEG compression', 'ASCII art banners'], explanation: 'MARC tags (e.g. `100` Author, `245` Title, `650` Subject) power interoperable OPAC discovery.' },
    { subtopic: 'Subject Headings', difficulty: 'advanced', stem: 'Why do library catalogues apply **controlled vocabulary** (such as LCSH) instead of only free-text keywords?', answer: 'It gathers synonyms and related terms under one consistent heading so fewer relevant items are missed', distractors: ['It deletes older books automatically', 'It hides author names from search results', 'It restricts searches to one language globally'], explanation: 'Controlled headings prevent scattering records across variant spellings or synonyms.' },
  ],
  12: [
    { subtopic: 'OPAC Call-Number Status', difficulty: 'intermediate', stem: 'When searching a university OPAC, what does the status **"Available — Reference Only (Non-Circulating)"** mean?', answer: 'The item is physically on the Reference shelf for in-library consultation only and cannot be checked out overnight', distractors: ['The item is permanently lost', 'It may be borrowed for 6 months', 'Only off-campus tourists can view it'], explanation: 'High-demand reference works stay accessible continuously inside the library.' },
  ],
  13: [
    { subtopic: 'Boolean Search Logic', difficulty: 'intermediate', stem: 'A student researching renewable energy wants **solar OR photovoltaic** excluding **nuclear**. Which Boolean query works best?', answer: '`(solar OR photovoltaic) AND energy NOT nuclear`', distractors: ['`solar AND photovoltaic AND nuclear`', '`solar NOT energy OR nuclear`', '`nuclear AND photovoltaic`'], explanation: 'Parentheses force `OR` expansion before `AND` narrowing and `NOT` exclusion.' },
    { subtopic: 'Truncation & Wildcards', difficulty: 'advanced', stem: 'What does searching `educat*` (right-hand truncation) retrieve in an academic database?', answer: 'Variant word endings such as *educate, education, educator, educational* simultaneously', distractors: ['Only the exact string `educat` with zero letters after it', 'Deleted library records only', 'Pages containing literal asterisks'], explanation: 'Truncation boosts **recall** by capturing morphological variants.' },
  ],
  14: [
    { subtopic: 'Open Access Models', difficulty: 'advanced', stem: 'What distinguishes **Gold Open Access** from **Green Open Access**?', answer: 'Gold publishes freely directly on the journal site; Green self-archives a preprint/postprint in an institutional repository.', distractors: ['Gold requires paid subscriptions forever', 'Green bans all peer review permanently', 'Both forbid readers outside Europe'], explanation: 'Both broaden equitable global access to taxpayer-funded research.' },
    { subtopic: 'Institutional Repositories', difficulty: 'intermediate', stem: 'What is the main purpose of a university’s **institutional repository** (such as OAU Scholar)?', answer: 'To preserve, showcase, and provide open access to the institution’s theses, preprints, and faculty research outputs', distractors: ['To store cafeteria receipts only', 'To block external researchers permanently', 'To sell textbooks at retail markup'], explanation: 'Repositories boost visibility, citation impact, and long-term preservation of local scholarship.' },
  ],
  15: [
    { subtopic: 'Scholarly Databases', difficulty: 'intermediate', stem: 'Which database specializes specifically in peer-reviewed **electrical, electronics, computing, and engineering** literature?', answer: 'IEEE Xplore', distractors: ['A local supermarket coupon portal', 'A celebrity gossip blog', 'An informal social video feed'], explanation: 'Match database to discipline: IEEE Xplore/Compendex (Eng), PubMed (Biomed), AJOL (African journals).' },
  ],
  16: [
    { subtopic: 'CRAAP Evaluation Test', difficulty: 'intermediate', stem: 'In the **CRAAP** test for evaluating information sources, the two "A"s represent:', answer: 'Authority and Accuracy', distractors: ['Aesthetics and Advertising', 'Anonymity and Anger', 'Availability and Automation'], explanation: 'Currency, Relevance, Authority, Accuracy, Purpose guard against misinformation.' },
    { subtopic: 'Peer Review Process', difficulty: 'intermediate', stem: 'What does **double-blind peer review** ensure before a scholarly manuscript is accepted?', answer: 'Neither the authors nor the independent expert reviewers know each other’s identity, reducing bias', distractors: ['The paper is reviewed only by the author’s friends', 'No references or data are ever checked', 'The article is published immediately without edits'], explanation: 'Anonymizing both sides helps reviewers judge purely on methodological rigour.' },
  ],
  17: [
    { subtopic: 'Citation Styles', difficulty: 'advanced', stem: 'Which citation style uses **bracketed sequential numbers** like `[1]`, `[2]` in text — standard in engineering?', answer: 'IEEE citation style', distractors: ['APA 7th (Author, Year)', 'MLA 9th (Author Page)', 'Harvard (Author Year)'], explanation: 'Engineering papers favour numbered IEEE; social sciences favour APA 7th.' },
    { subtopic: 'APA 7th In-Text Format', difficulty: 'intermediate', stem: 'Under **APA 7th edition**, how is a work with **three or more authors** cited in text from the very first citation?', answer: '`(FirstAuthor et al., 2024)`', distractors: ['Listing all ten authors every single time', 'Writing only the publisher city', 'Omitting the year entirely'], explanation: 'APA 7 simplified 3+ authors to *et al.* immediately on first mention.' },
  ],
  18: [
    { subtopic: 'Types of Plagiarism', difficulty: 'advanced', stem: 'Reusing your **own previously graded assignment** for a different course without lecturer permission is termed:', answer: 'Self-plagiarism (text recycling / double submission)', distractors: ['Authorized literature synthesis', 'Proper Boolean truncation', 'Valid open-access archiving'], explanation: 'Academic integrity requires disclosing and citing prior work when allowed.' },
    { subtopic: 'Mosaic / Patchwriting', difficulty: 'expert', stem: 'Swapping a few synonyms inside copied sentences while keeping the original structure without quotation marks constitutes:', answer: 'Mosaic plagiarism (patchwriting) — still a serious integrity violation even if cited', distractors: ['Model scholarly paraphrasing', 'Original empirical discovery', 'Acceptable note publishing'], explanation: 'True paraphrasing restates ideas fully in fresh syntax and voice, plus citation.' },
  ],
  19: [
    { subtopic: 'Creative Commons Licenses', difficulty: 'advanced', stem: 'Under a **`CC BY-NC-SA`** Creative Commons license, users may adapt and share the work provided they:', answer: 'Attribute the author, restrict to non-commercial use, and license derivatives identically (*ShareAlike*)', distractors: ['Sell it commercially without crediting the creator', 'Claim sole copyright over the original work', 'Remove the license permanently'], explanation: 'BY = credit, NC = non-commercial, SA = same license, ND = no derivatives.' },
  ],
};

const COMMON_TF: TFItem[] = [
  { subtopic: 'Information Retrieval', difficulty: 'intermediate', statement: 'Connecting search terms with **OR** narrows a database search and reduces the total number of hits.', isTrue: false, explanation: '**OR** *broadens* recall; **AND** narrows precision.' },
  { subtopic: 'Academic Integrity', difficulty: 'intermediate', statement: 'Paraphrasing an author’s original idea completely in your own words removes the need to include an in-text citation.', isTrue: false, explanation: 'Ideas must ALWAYS be credited even when fully rephrased.' },
  { subtopic: 'Classification', difficulty: 'intermediate', statement: 'Call numbers give every book both a subject location and a unique shelving address.', isTrue: true, explanation: 'Subject class + Cutter/author number + year prevents shelving collisions.' },
  { subtopic: 'Evaluation', difficulty: 'intermediate', statement: 'A high Turnitin similarity percentage alone automatically proves intentional plagiarism without human inspection.', isTrue: false, explanation: 'Quoted references, bibliography entries, and standard formulas inflate raw similarity scores.' },
];

function buildNumericForTopic(tIdx: number) {
  return (ctx: CourseCtx, k: number): Question => {
    if (tIdx === 13) { // Precision & Recall numericals!
      const relRet = 18 + (k % 25);
      const irrelRet = 6 + (Math.floor(k / 2) % 20);
      const missedRel = 8 + (Math.floor(k / 3) % 18);
      if (k % 2 === 0) {
        const prec = (relRet / (relRet + irrelRet)) * 100;
        const { options, correctAnswer } = buildNumericOptions(prec, [(relRet / (relRet + missedRel)) * 100, prec * 0.5, Math.min(99, prec + 18), (irrelRet / (relRet + irrelRet)) * 100], 1, '%', ctx.rng);
        return makeCourseMcq(ctx, { subtopic: 'Information Retrieval Precision', difficulty: 'expert', stem: `A query returns $${relRet + irrelRet}$ articles, of which **${relRet}** are relevant (and ${missedRel} relevant items in the database were missed). Calculate **Precision**.`, options, correctAnswer, explanation: `$\\text{Precision} = \\frac{\\text{Rel}_{\\text{ret}}}{\\text{Total}_{\\text{ret}}} = \\frac{${relRet}}{${relRet + irrelRet}} = ${fmt(prec, 1)}\\%$.` });
      }
      const rec = (relRet / (relRet + missedRel)) * 100;
      return makeCourseNum(ctx, { subtopic: 'Information Retrieval Recall', difficulty: 'expert', stem: `A database holds $${relRet + missedRel}$ relevant papers on a topic; your Boolean query retrieves **${relRet}** of them (plus ${irrelRet} irrelevant hits). Compute **Recall (%)** (1 d.p., number only).`, correctAnswer: fmt(rec, 1), explanation: `$\\text{Recall} = \\frac{\\text{Rel}_{\\text{ret}}}{\\text{Total}_{\\text{rel}}} = \\frac{${relRet}}{${relRet + missedRel}} = ${fmt(rec, 1)}\\%$.` });
    }
    if (tIdx === 5) { // Library Overdue Fine Calculations
      const books = 1 + (k % 5);
      const days = 3 + (k % 21);
      const rate = 50 + (k % 4) * 25;
      const total = books * days * rate;
      return makeCourseNum(ctx, { subtopic: 'Circulation Overdue Fine Computation', difficulty: 'intermediate', stem: `A borrower keeps **${books} book(s)** overdue by **${days} days** at a policy fine of **₦${rate} per book per day**. Compute the total fine in Naira (integer only).`, correctAnswer: String(total), explanation: `$${books} \\times ${days} \\times ${rate} = ₦${total}$.` });
    }
    // DDC numeric shelving order / range question
    const base = 100 * (k % 9) + 10 + (k % 75);
    return makeCourseNum(ctx, { subtopic: 'DDC Numeric Class Hierarchy', difficulty: 'intermediate', stem: `In Dewey Decimal Classification (Set #${k + 1}), rounding call number **${base}.${10 + (k % 89)}** down to its **hundreds main class** gives what class number? (e.g. 500, 600; integer only.)`, correctAnswer: String(Math.floor(base / 100) * 100), explanation: `Truncating to the leading hundred maps ${base}.${10 + (k % 89)} into main class **${Math.floor(base / 100) * 100}**.` });
  };
}

function buildTopic(ctx: CourseCtx, target: number, tIdx: number): Question[] {
  return fillConceptualTopic(ctx, target, CONCEPTS[tIdx] || CONCEPTS[0], COMMON_TF, buildNumericForTopic(tIdx));
}

let cached: Question[] | null = null;
export function getLib001QuestionBank(): Question[] {
  if (!cached) cached = buildCourseBank('lib-001', 'lib001', 20260901, TOPICS, buildTopic);
  return cached;
}
