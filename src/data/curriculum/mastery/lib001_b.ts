import type { TopicMasterySupplement } from './types';

export const LIB001_MASTERY_B: Record<string, TopicMasterySupplement> = {
  'lib001-t11': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Library Classification Systems (**DDC vs LCC** — GUARANTEED EXAM TOPIC!)
| Feature | **Dewey Decimal Classification (DDC)** | **Library of Congress Classification (LCC)** |
| :--- | :--- | :--- |
| Creator | **Melvil Dewey (1876)** | Library of Congress (USA, 1897+) |
| Notation Type | **Pure numeric** (\`000–999\` + decimals) | **Alphanumeric** (\`A–Z\` letters + numbers!) |
| Best Suited For | Public & School libraries | **Large University/Academic libraries (e.g. OAU!)** |
| Main Classes | \`000\` CS/Info, \`100\` Phil, \`200\` Rel, \`300\` SocSci, \`400\` Lang, \`500\` Science, \`600\` Tech, \`700\` Arts, \`800\` Lit, \`900\` Hist/Geo | \`A\` General, \`G\` Geo, \`H\` SocSci, \`K\` Law, \`L\` Educ, \`P\` Lang/Lit, **\`Q\` Science**, \`R\` Medicine, **\`T\` Tech/Engineering** |

- **Exam Clue:** **Pure science = \`500\` (DDC) / \`Q\` (LCC)**; **Engineering/Technology = \`600\` (DDC) / \`T\` (LCC)** (\`TJ\` = Mechanical, \`TK\` = Electrical, \`QA\` = Mathematics, \`QC\` = Physics, \`QD\` = Chemistry, \`QH\` = Biology!).
- **Call Number Anatomy:** Combines **Classification Number** (subject) + **Cutter/Author Number** (e.g. \`.S58\`) + **Year** — uniquely locates **every single book on the shelf**!`,
  },
  'lib001-t12': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Cataloguing & the Library Catalogue (Access Points & Standards)
- **3 Core Access Points (Card/Electronic Catalogue):** **Author** entry, **Title** entry, **Subject** entry (+ **Call Number / ISBN**!).
- **Key Cataloguing Standards to Know:** **AACR2** $\\to$ **RDA** (*Resource Description and Access* — current!), **MARC 21** (*Machine-Readable Cataloging*), **LCSH** (*Library of Congress Subject Headings*).
- **Difference Clue:** **Cataloguing** = *describing a book's physical/bibliographic details* (author, title, pages, ISBN); **Classification** = *assigning its subject number* (where it lives on the shelf!).`,
  },
  'lib001-t13': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: OPAC (Online Public Access Catalogue) Mastery
- **Key Advantages Over Card Catalogues:** **24/7 remote search**, instant **real-time availability** (*On Shelf / Checked Out / Reserved*), **keyword/Boolean/truncation** search, multiple users simultaneously, zero drawer filing errors!
- **Essential Search Fields:** **Title**, **Author**, **Subject**, **Keyword** (broadest!), **Call Number**, **ISBN**.
- **Shelf-Reading Tip:** Always copy the **entire Call Number** AND check the **Location/Collection status** (*Main Stacks vs Reserve vs Reference*) before walking to the shelves!`,
  },
  'lib001-t14': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Information Retrieval Skills (Boolean, Truncation & Wildcards!)
### Complete Search Operator Matrix
| Operator / Tool | Effect on Results | Example |
| :--- | :--- | :--- |
| **\`AND\`** | **Narrows** (BOTH terms must appear!) | \`solar AND battery\` |
| **\`OR\`** | **Broadens** (EITHER synonym appears!) | \`(solar OR photovoltaic)\` |
| **\`NOT\`** | **Excludes** unwanted terms | \`python NOT snake\` |
| **Phrase \`"..."\`** | Matches **exact phrase order** | \`"renewable energy policy"\` |
| **Truncation \`*\`** | Matches **all word endings** | \`engin*\` $\\to$ engine, engineer, engineering! |
| **Wildcard \`?\` / \`#\`** | Replaces **1 character** (spelling variants!) | \`wom?n\` $\\to$ woman, women! |
| **Parentheses \`( )\`** | Forces **evaluation order**! | \`(A OR B) AND C\` |

- **Precision vs Recall Trade-off:** **Adding \`AND\` / quotes** boosts **Precision** (fewer irrelevant hits) but may lower **Recall**. **Adding \`OR\` / truncation** boosts **Recall** (more total relevant hits) but may lower **Precision**!`,
  },
  'lib001-t15': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Internet & Electronic Information Resources
- **Domain Reliability Clues:** \`.edu\` / \`.edu.ng\` (universities — usually credible!), \`.gov\` / \`.gov.ng\` (government data/laws!), \`.org\` (non-profits — *still verify bias!*), \`.com\` (commercial — *watch for sales bias!*).
- **Surface Web vs Deep Web vs Dark Web:** Ordinary Google **only indexes the Surface Web** (~small fraction!); most **peer-reviewed journal PDFs, subscription databases, and library catalogues live on the Deep/Academic Web** (requires login/campus access!).`,
  },
  'lib001-t16': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Digital Libraries & Databases (Open Access Models!)
- **Open Access Models to Distinguish:**
  - **Gold OA:** Published freely on the journal's own site (often via APC paid by author/funder, e.g. *PLOS ONE*).
  - **Green OA:** Author self-archives a free copy in an **Institutional Repository** or preprint server (**arXiv**!).
  - **Hybrid OA:** Subscription journal where individual papers are unlocked for a fee.
  - **Diamond / Platinum OA:** Free to **both** readers **and** authors!
- **Never Confuse With Predatory Journals:** Predatory outlets skip genuine peer review, spam unsolicited emails, promise 24-hour acceptance, and vanish from **Scopus / Web of Science / DOAJ**!`,
  },
  'lib001-t17': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Academic Research Skills (7-Step Research Process)
1. **Select & narrow a topic** (avoid too broad!).
2. **Formulate clear research question(s) / objectives.**
3. **Conduct preliminary reading** (textbooks, encyclopaedias, review papers).
4. **Search systematically** (scholarly databases, Boolean strings, keep search log!).
5. **Evaluate sources critically** (**CRAAP** Test + peer-review status!).
6. **Synthesize & write with proper citations** (outline $\\to$ draft $\\to$ revise $\\to$ proofread!).
7. **Compile complete Reference List** (match every in-text citation 1-to-1!).`,
  },
  'lib001-t18': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Referencing & Citation (APA 7th vs IEEE vs MLA!)
### Master Format Comparison Table (Know the Differences Cold!)
| Style | Common Fields | In-Text Citation | Key Reference Rule |
| :--- | :--- | :--- | :--- |
| **APA 7th** | Social Sciences, Education, Sciences | **\`(Adeyemi, 2024, p. 15)\`** | Alphabetical; Surname, F. M. (Year). *Title*. Publisher/Journal, DOI. |
| **IEEE** | **Engineering, CS, Electronics** | **\`[1]\`, \`[2–4]\`** | **Numbered in order of appearance** in text! |
| **MLA 9th** | Humanities, Literature | **\`(Adeyemi 15)\`** (no comma, no \`p.\`) | "Works Cited", author-page! |

- **APA 7th Quick Traps:** **3+ authors** $\\implies$ use **\`et al.\`** right from the **first** citation (\`Okafor et al., 2023\`)! **References** list = *cited sources only*; **Bibliography** = *all consulted works*! Include **DOI** as clickable URL (\`https://doi.org/...\`) whenever available!`,
  },
  'lib001-t19': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Plagiarism & Academic Integrity (Types & Avoidance!)
- **5 Types of Plagiarism Examiners Test:** (1) **Verbatim/Direct** (copy-paste without quotes!), (2) **Patchwriting/Mosaic** (swapping a few synonyms without citing!), (3) **Paraphrasing plagiarism** (own words, *no citation*!), (4) **Self-plagiarism** (resubmitting your own old graded paper!), (5) **Collusion / Ghostwriting** (submitting another person's work as yours!).
- **Golden Rule of Academic Integrity:** **When in doubt, CITE!** Only *undisputed common knowledge* (e.g. "Nigeria gained independence in 1960", "$F=ma$") needs no citation!
- **Tools:** Turnitin, iThenticate (remember: a similarity score is **NOT** automatically plagiarism — check *uncited matches* excluding bibliography and quoted definitions!).`,
  },
  'lib001-t20': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Information Literacy (ACRL Pillars & Lifelong Learning)
- **6 Core Competencies of an Information-Literate Student:** **Recognize** when information is needed $\\to$ **Locate** efficiently $\\to$ **Evaluate** critically (authority, bias, accuracy, currency!) $\\to$ **Organize & Manage** (Zotero, Mendeley, EndNote!) $\\to$ **Synthesize & Create** new knowledge $\\to$ **Use Ethically & Legally** (respect copyright, cite properly, avoid misinformation/deepfakes!).
- **Lateral Reading Clue:** To verify an unfamiliar website quickly, **don't just read down its own "About Us" page** — open a **new tab** and search what independent fact-checkers/scholars say about it!`,
  },
};
