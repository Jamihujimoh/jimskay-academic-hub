import type { DeepTopicNote } from './mth101_part1';

export const GST111_DEEP_PART3: Record<string, DeepTopicNote> = {
  'gst111-t15': {
    estimatedMinutes: 40,
    objectives: [
      'Detect and eliminate tautologies, pleonasms, and non-standard verb/noun pairings.',
      'Master tricky dependent prepositions (*congratulate on, accuse of, comply with, abide by*).',
      'Apply correlative conjunction pairings (*hardly...when* vs *no sooner...than*).',
    ],
    fullNoteMarkdown: `## 1. High-Frequency Error & Correction Table
| ❌ Common Error | ✅ Standard Academic English | Why It Fails |
| :--- | :--- | :--- |
| *many **advices*** | *much **advice*** / *pieces of advice* | *advice, equipment, furniture, information* are uncountable |
| ***discuss about** transport* | ***discuss** transport* | *discuss* is transitive — no *about* |
| ***return back** the book* | ***return** the book* | **Tautology** (*return* already means *back*) |
| ***reverse back*** | ***revert to*** | Redundant directional adverb |
| ***comprise of** four members* | ***comprise** four / **consist of** four* | Active *comprise* takes no *of* |
| ***despite of** the rain* | ***despite** the rain / **in spite of** the rain* | Never blend *despite* + *of* |
| *prefer tea **than** coffee* | *prefer tea **to** coffee* | Fixed idiom: **prefer X to Y** |
| ***senior than** my brother* | ***senior to** my brother* | Latin comparatives (*senior, junior, superior, inferior, prior*) take **to** |
| *good **in** mathematics* | *good **at** mathematics* | Use **good at** for subjects/skills |
| *One should keep **his** word* | *One should keep **one’s** word* | Formal BrE pronoun consistency |
| ***Hardly** had we arrived **than**...* | ***Hardly** had we arrived **when**...* | *hardly/scarcely ... **when*** |
| ***No sooner** had he spoken **when**...* | ***No sooner** had he spoken **than**...* | *no sooner ... **than*** |
| *It is high time we **go*** | *It is high time we **went*** | Past tense marks overdue action |
| *He **lacks of** discipline* | *He **lacks** discipline* | Verb *lack* takes no *of* (noun *lack of* does) |

## 2. Dependent Preposition Cheat Sheet
| Verb / Adjective | Required Preposition | Trap to Avoid |
| :--- | :--- | :--- |
| **congratulate** someone | **on** (winning) | NOT *for* |
| **accuse** someone | **of** (plagiarism) | NOT *for* |
| **comply** | **with** (safety codes) | NOT *to* |
| **adhere** | **to** (the standard) | NOT *with* |
| **abide** | **by** (regulations) | NOT *with* |
| **differ / different** | **from** (formal BrE) | NOT *than* |
| **allergic** | **to** (penicillin) | NOT *with* |
| **consist** | **of** (parts) | NOT *with* |
| **look forward** | **to + V-ing** (*to welcoming*) | NOT *to welcome* |
| **succeed** | **in + V-ing** | NOT *at* |

## 3. Common Mistakes & Exam Traps
1. **Confusing *consist of* and *comprise*:** Remember *C-O* (*consist of*) vs *C* (*comprise* — no *of*).
2. **Double comparatives/superlatives:** Never write *more better* or *most highest*.

## 4. Self-Check Exercises (with Solutions)
1. Fix: *"No sooner had we started when the alarm rang."* → **than** (not *when*).
2. Fix: *"She congratulated him for passing GST 111."* → **on**.`,
    keyEquations: [
      { label: 'Correlative Pairings', expression: '\\text{hardly/scarcely} \\dots \\text{when} \\quad|\\quad \\text{no sooner} \\dots \\text{than}' },
    ],
    examTips: [
      'Spot redundancy fast: if deleting a word (*back, again, of, about*) loses zero meaning, delete it!',
    ],
  },

  'gst111-t16': {
    estimatedMinutes: 40,
    objectives: [
      'Select the right reading strategy: skimming, scanning, intensive, or extensive reading.',
      'Apply the SQ3R active reading workflow to university textbooks.',
      'Extract main ideas, logical inferences, contextual vocabulary, and author tone.',
    ],
    fullNoteMarkdown: `## 1. Four Core Reading Strategies
| Strategy | Speed | Goal | Typical University Task |
| :--- | :--- | :--- | :--- |
| **Skimming** | Fast | Grasp **general gist** & structure | Previewing a chapter before class |
| **Scanning** | Very Fast | Locate one **specific fact, date, name, or number** | Finding a citation year or table entry |
| **Intensive (Close)** | Slow & Deep | Master **dense arguments, proofs, and nuances** | Analyzing exam passages or lab protocols |
| **Extensive** | Comfortable | Build **fluency, vocabulary, and breadth** | Reading novels, biographies, broad articles |

## 2. The SQ3R Active Reading System
1. **S — Survey:** Skim title, headings, visuals, bold terms, and summary box.
2. **Q — Question:** Turn every heading into a focused question (*"What causes...?"*).
3. **R — Read:** Read actively to answer your questions — annotate margins sparingly.
4. **R — Recite:** Close the book and explain key points aloud or in brief notes.
5. **R — Review:** Revisit summaries via spaced recall before exams.

## 3. Critical Comprehension Skills
- **Main Idea vs Detail:** The main idea covers the **entire passage** (often signalled by topic sentences and contrast pivots like *Yet, However, Still*). Eliminate choices that are too narrow (one minor example) or too broad (unsupported generalization).
- **Inference:** A logical conclusion **forced by textual evidence**, never wild speculation or outside bias.
- **Author’s Tone:** Judge diction and hedging (*balanced & pragmatic, cautiously supportive, satirical, sceptical, urgent*).
- **Contextual Vocabulary:** Always substitute your choice back into the passage sentence — ignore memorized dictionary meanings that clash with context!

## 4. Worked Example — Identifying Rhetorical Pivot
> *"Reclaiming coastal wetlands for housing looks profitable on municipal balance sheets, **yet** cities pay a steep hidden bill through multiplied flood repairs."*
- **Main Idea:** Short-term profit conflicts with long-term flood costs.
- **Pivot Word:** **yet** introduces the author’s central warning.

## 5. Self-Check Exercises (with Solutions)
1. Which strategy locates the exact publication year in a 20-page PDF? → **Scanning**.
2. Name the five steps of SQ3R in order. → **Survey, Question, Read, Recite, Review**.`,
    keyEquations: [
      { label: 'Active Reading Cycle', expression: '\\text{Survey} \\to \\text{Question} \\to \\text{Read} \\to \\text{Recite} \\to \\text{Review}' },
    ],
    examTips: [
      'In exam comprehension passages, watch pivot words (**but, yet, however, although, still**) — the author’s true stance almost always follows them!',
    ],
  },

  'gst111-t17': {
    estimatedMinutes: 35,
    objectives: [
      'Condense wordy, nominalized sentences into crisp, accurate academic prose.',
      'Separate genuine paraphrasing from plagiarism and patchwriting.',
      'Write objective, complete-sentence summaries faithful to source tone and hedging.',
    ],
    fullNoteMarkdown: `## 1. Summary vs Paraphrase vs Quotation
| Technique | Length | Word Choice | Citation Required? |
| :--- | :--- | :--- | :--- |
| **Summary** | Much **shorter** (main ideas only) | Your own words & syntax | **Yes** |
| **Paraphrase** | Roughly **same length** (full detail) | Your own words & syntax | **Yes** |
| **Direct Quote** | Exact brief excerpt | Verbatim inside **“ ”** | **Yes (+ page no.)** |

> **Plagiarism Trap — Patchwriting:** Swapping only 2–3 synonyms while preserving the original sentence skeleton is **NOT** paraphrasing — it is plagiarism! Always change **both** vocabulary and clause structure.

## 2. Eliminating Wordiness (Exam Tightening Table)
| Wordy Expression | Tight Replacement |
| :--- | :--- |
| *due to the fact that* | **because** |
| *at this point in time / currently* | **now** |
| *in the event that* | **if** |
| *in spite of the fact that* | **although** |
| *for the purpose of reducing* | **to reduce** |
| *has the ability to* | **can** |
| *made a decision / arrived at a decision* | **decided** |
| *carried out an investigation of* | **investigated** |
| *conducted an analysis of* | **analyzed** |
| *consensus of opinion* | **consensus / agreed** |
| *each and every single* | **every** |
| *loud and audible voice* | **loudly** |

## 3. Five Golden Rules of Exam Summary Writing
1. Read the **entire passage twice** before drafting.
2. **Exclude** long anecdotes, repeated illustrations, statistics, and rhetorical flourishes.
3. **Never** inject personal opinions or outside facts.
4. Preserve the author’s **degree of certainty** (*might cause* ≠ *always causes*).
5. Write concise, **complete grammatical sentences** (not clipped note fragments unless asked).

## 4. Self-Check Exercises (with Solutions)
1. Tighten: *"The authors are of the opinion that the sample was too small."* → *"The authors **believe** the sample was too small."*
2. Does a genuine paraphrase still require a citation? → **Yes** — ideas remain the original author’s intellectual property.`,
    keyEquations: [],
    examTips: [
      'Unlock nominalizations! Turn *gave approval to → approved* and *provided an explanation for → explained* to save 3–5 words effortlessly.',
    ],
  },

  'gst111-t18': {
    estimatedMinutes: 35,
    objectives: [
      'Build unified, coherent paragraphs anchored by clear topic sentences.',
      'Select appropriate organization patterns (deductive, inductive, spatial, chronological, emphatic).',
      'Deploy transitions and anaphoric/cataphoric reference ties accurately.',
    ],
    fullNoteMarkdown: `## 1. Properties of an Effective Paragraph
1. **Unity:** Every sentence supports **one controlling idea** declared in the topic sentence. Remove any fascinating yet off-topic tangent!
2. **Coherence:** Sentences link smoothly through transitions, consistent key terms, parallel structure, and clear pronoun ties.
3. **Adequate Development:** Support claims with concrete explanation, evidence, examples, or data — avoid bare 1-sentence assertions.

## 2. Paragraph Ordering Strategies
| Order Pattern | Logic | Best Used For |
| :--- | :--- | :--- |
| **Deductive** | Topic sentence **first** → evidence | Most academic essays & exam answers |
| **Inductive** | Evidence first → topic sentence **last** | Persuasive build-up / discovery |
| **Chronological** | Time sequence | Narratives, historical trends, lab procedures |
| **Spatial** | Physical location (left→right, top→bottom) | Describing spaces, devices, campuses |
| **Climactic / Emphatic** | Least → **strongest** argument | Persuasive arguments |

## 3. Cohesive Devices (Transitions Matrix)
| Logical Relation | Key Transitions |
| :--- | :--- |
| **Addition** | *furthermore, moreover, in addition, besides* |
| **Contrast** | *however, by contrast, conversely, on the other hand* |
| **Concession** | *nevertheless, nonetheless, yet, although, despite* |
| **Cause → Effect** | *therefore, consequently, thus, hence, accordingly* |
| **Comparison** | *similarly, likewise, by the same token* |
| **Example / Detail** | *for instance, for example, specifically, namely* |
| **Sequence** | *first, subsequently, meanwhile, finally* |
| **Alternative** | *otherwise, instead, alternatively* |

### Reference Ties
- **Anaphoric (backward-pointing):** *"The polymer melted early. **This** halted extrusion."*
- **Cataphoric (forward-pointing):** *"Consider **this**: clear writing saves lives."*

## 4. Self-Check Exercises (with Solutions)
1. Pick connector: *"Poor sleep hurts recall. ___, chronic stress impairs focus."* → **Similarly** (comparison).
2. What distinguishes unity from coherence? → **Unity** = all sentences serve *one* central idea; **coherence** = sentences *flow logically* from one to the next.`,
    keyEquations: [],
    examTips: [
      'Always test a transition’s **exact logic**: never drop *However* where you need *Therefore*, or *Moreover* where ideas contradict!',
    ],
  },

  'gst111-t19': {
    estimatedMinutes: 45,
    objectives: [
      'Craft strong, debatable thesis statements for academic essays.',
      'Differentiate expository, argumentative, descriptive, and narrative essays.',
      'Apply Aristotelian rhetoric (*ethos, pathos, logos*) and spot major logical fallacies.',
    ],
    fullNoteMarkdown: `## 1. Anatomy of an Academic Essay
- **Introduction:** Hook / context → narrowed focus → **clear, specific, debatable thesis statement**.
- **Body Paragraphs:** Topic sentence → evidence & citations → analysis → link back to thesis (plus counter-argument & rebuttal in persuasive essays!).
- **Conclusion:** Synthesize core insights, restate thesis in **fresh wording**, and emphasize broader implication — **never** dump brand-new unrelated evidence!

### Weak vs Strong Thesis Statement
| ❌ Weak Thesis | ✅ Strong Argumentative Thesis |
| :--- | :--- |
| *This essay is about solar power.* (announcement) | *Although upfront installation costs are steep, decentralized solar mini-grids outperform diesel generators in rural resilience and warrant targeted public financing.* |
| *Nigeria is in West Africa.* (fact — non-debatable) | *Strategic investment in urban wetland preservation reduces municipal flood costs more sustainably than repeated drainage expansion.* |

## 2. Four Major Essay Genres
| Genre | Primary Purpose | Signature Trait |
| :--- | :--- | :--- |
| **Expository** | Inform / explain neutrally | Definitions, mechanisms, processes, facts |
| **Argumentative** | Persuade with evidence | Defends a debatable claim + refutes counter-arguments |
| **Descriptive** | Evoke a place/person/scene | Vivid sensory imagery |
| **Narrative** | Recount events through time | Plot, setting, sequence, reflection |

## 3. Classical Rhetoric (Aristotle’s Triad)
- **Ethos (Credibility):** fair scholarship, accurate citations, acknowledging limitations, respectful tone.
- **Logos (Logic):** verifiable statistics, clear reasoning, sound structure, valid deductions.
- **Pathos (Emotion):** human stakes and vivid empathy (use sparingly in scholarly papers!).

## 4. Logical Fallacies to Avoid & Detect
| Fallacy | Definition | Exam Illustration |
| :--- | :--- | :--- |
| **Ad hominem** | Attacking the **person** instead of the claim | *Rejecting his policy because he dresses shabbily.* |
| **Straw man** | Distorting the opponent’s view into a caricature | *"Wanting shorter queues means hating all exams."* |
| **False dilemma** | Only two extreme choices offered | *"Ban smartphones or literacy dies completely!"* |
| **Slippery slope** | Unsupported extreme chain reaction | *"Allow one extension and nobody submits anything ever."* |
| **Hasty generalization** | Broad rule from tiny biased sample | *Two rude passengers → "The whole city is hostile."* |
| **Post hoc ergo propter hoc** | Sequence mistaken for causation | *"I wore a blue shirt and got an A; the shirt caused it."* |
| **Bandwagon (Popularity)** | Assuming viral = true | *"Millions share it online, so it’s scientific."* |
| **Circular reasoning** | Conclusion restated as premise | *"This book is reliable because it has complete authority."* |

## 5. Self-Check Exercises (with Solutions)
1. Identify fallacy: *"Everyone believes this rumour on social media, so it must be true."* → **Appeal to popularity (bandwagon)**.
2. Which rhetorical appeal uses peer-reviewed statistics? → **Logos**.`,
    keyEquations: [
      { label: 'Rhetorical Triad', expression: '\\text{Persuasion} = \\text{Ethos (trust)} + \\text{Logos (reason)} + \\text{Pathos (empathy)}' },
    ],
    examTips: [
      'A thesis statement must be **debatable** — if a reasonable reader cannot disagree with it, sharpen it!',
    ],
  },

  'gst111-t20': {
    estimatedMinutes: 40,
    objectives: [
      'Format British formal letters accurately (addresses, subject heading, salutation–close pairing, signature block).',
      'Draft structured internal memos, objective meeting minutes, and formal reports.',
      'Cite accurately in **APA 7th edition** and **MLA 9th edition**, distinguishing *References* from *Bibliography*.',
    ],
    fullNoteMarkdown: `## 1. Formal Letter Conventions (British Standard)
1. **Sender’s address + Date** (top right in traditional semi-block; left in full-block).
2. **Recipient’s inside address** (left side, below date).
3. **Salutation & Complimentary Close Pairing (STRICT!):**
   - Unknown name (**Dear Sir / Dear Madam / Dear Sir/Madam,**) → **Yours faithfully,**
   - Known name (**Dear Dr. Bello / Dear Professor Okafor,**) → **Yours sincerely,**
4. **Subject Heading:** concise, underlined/bold, title or uppercase — **no exclamation marks**.
5. **Signature Block:** handwritten signature **above** typed full name (+ title/matric/role).
6. **Tone:** complete formal spellings — **zero** slang (*u, btw, gonna*) or emojis.

## 2. Internal Memos, Minutes & Reports
- **Internal Memorandum (Memo):** omits *Dear...* and *Yours faithfully*; opens with **TO / FROM / DATE / SUBJECT**.
- **Committee Minutes:** objective, **past-tense** record of attendance, motions, decisions, and action owners (approved at the **next** meeting).
- **Formal Report Structure:** Title Page → **Executive Summary** (self-contained overview for busy decision-makers) → Table of Contents → Introduction → Methodology → Findings → Conclusions → **Recommendations** (must flow directly from findings!) → References → Appendices.

## 3. Referencing Styles: APA 7th vs MLA 9th
| Feature | **APA 7th Edition** | **MLA 9th Edition** |
| :--- | :--- | :--- |
| **In-text (1 author)** | \`(Adeyemi, 2024, p. 18)\` | \`(Okoro 42)\` — **NO comma, NO *p.*** |
| **In-text (3+ authors)** | \`(Bello et al., 2023)\` — from 1st mention! | \`(Bello et al. 42)\` |
| **Page range** | \`pp. 12–18\` (en-dash) | \`12–18\` |
| **End-list heading** | **References** | **Works Cited** |
| **Ordering** | Alphabetical by 1st author surname + hanging indent | Alphabetical by 1st author surname + hanging indent |

### Key Citation Terms
- **References vs Bibliography:** *References* lists **only sources explicitly cited** in the essay; a *Bibliography* can also include background works consulted.
- **et al.** (*and others*): space after *et*, **NO comma**, period after *al.* (**et al.**).
- **Ibid.** (*in the same place*): repeats the immediately preceding source (footnote styles like Chicago/OSCOLA; **not** used in APA!).

## 4. Self-Check Exercises (with Solutions)
1. Format an APA 7th quote citation for Musa (2025, page 64): → **(Musa, 2025, p. 64)**.
2. You open a formal letter with *"Dear Professor Nwosu,"*. Which close? → **Yours sincerely,**.`,
    keyEquations: [
      { label: 'APA 7th Quote', expression: '\\text{(Author, Year, p. Page)}' },
      { label: 'MLA 9th Quote', expression: '\\text{(Author Page)}' },
    ],
    examTips: [
      'Memorize **F-U / S-N**: **F**aithfully for **U**nnamed (*Sir/Madam*); **S**incerely for **N**amed (*Dr. Bello*).',
    ],
  },
};
