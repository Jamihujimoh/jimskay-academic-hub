import type { DeepTopicNote } from './mth101_part1';

export const GST111_DEEP_PART2: Record<string, DeepTopicNote> = {
  'gst111-t08': {
    estimatedMinutes: 35,
    objectives: [
      'Select subjective, objective, and possessive pronoun cases accurately (*I/me, who/whom, whoever/whomever*).',
      'Eliminate ambiguous pronoun references and misuse of reflexive pronouns.',
      'Apply articles (*a/an/the/zero*) and countable vs uncountable quantifiers (*few/little, fewer/less*).',
    ],
    fullNoteMarkdown: `## 1. Pronoun Case Reference Matrix
| Case | Pronouns | Syntactic Function | Exam Example |
| :--- | :--- | :--- | :--- |
| **Subjective (Nominative)** | *I, he, she, we, they, who, whoever* | Subject; formal complement after *be* | *It was **they** who called; **whoever** wins leads.* |
| **Objective (Accusative)** | *me, him, her, us, them, whom, whomever* | Direct/indirect object; object of preposition | *Between you and **me**; to **whom** did you write?* |
| **Possessive Determiner** | *my, his, her, our, their, its, whose* | Before nouns and **gerunds** | *We debated **his** proposing the change.* |
| **Possessive Pronoun** | *mine, his, hers, ours, theirs* | Stands alone (**NO apostrophe!**) | *That script is **hers**, not **yours**.* |

### Quick Tests for Tricky Cases
- **Comparisons with *than / as*:** Mentally complete the hidden verb (*"She runs faster than **he** [does]."*).
- **Preposition test:** Always objective after *between, for, with, to, except* (*"Between you and **me**"* — never *between you and I*!).
- **Who vs Whom:** Substitute **he/they** → *who*; substitute **him/them** → *whom*.
- **Gerund test:** Formal English prefers possessive before *-ing* nouns (*"I appreciated **his** arriving early."*).

## 2. Reference Clarity & Reflexive Rules
- **Ambiguous Antecedent:** Avoid *"When Ade met Musa, he smiled."* Rewrite: *"Ade smiled when he met Musa."*
- **Do not overuse *myself*:** Never write *"Contact myself tomorrow."* Use **me**. Reserve *myself* strictly for reflexive (*"I cut myself"*) or emphatic (*"I myself checked it"*) roles.
- **Its vs It’s / Whose vs Who’s:** **its / whose** = possessive; **it’s / who’s** = contractions (*it is/has, who is/has*).
- **One another vs Each other:** Traditionally *each other* for two; *one another* for three or more.

## 3. Articles & Quantifiers
- **Sound decides *a* vs *an* (NOT letter!):**
  - *a **u**niversity, a **e**uro, a **o**ne-way street* (consonant sounds /j/, /w/ → **a**).
  - *an **h**our, an **h**onest dean, an **M**Sc holder* (vowel sounds → **an**).
- **Zero article:** plural/uncountable general nouns (*"**Engineers** solve problems; **water** is essential"*).

| Countable Plural | Uncountable (Mass) | Meaning |
| :--- | :--- | :--- |
| **few** (*few errors*) | **little** (*little time*) | Scarcity (negative — *hardly any*) |
| **a few** (*a few friends*) | **a little** (*a little hope*) | Sufficiency (positive — *some*) |
| **fewer** (*fewer typos*) | **less** (*less noise*) | Comparative reduction |
| **many** | **much** | Large quantity |

## 4. Self-Check Exercises (with Solutions)
1. *"The award went to ___ solved the proof first."* → **whoever** (subject inside noun clause).
2. Choose article: *"She earned ___ MSc after ___ hour-long viva."* → **an**, **an**.`,
    keyEquations: [
      { label: 'Who / Whom Substitution', expression: '\\text{he/they} \\to \\text{who} \\quad|\\quad \\text{him/them} \\to \\text{whom}' },
    ],
    examTips: [
      'Always test *a/an* by the **opening spoken sound**, never the first written letter.',
    ],
  },

  'gst111-t09': {
    estimatedMinutes: 45,
    objectives: [
      'Differentiate phrases from clauses by the presence of a finite subject–verb unit.',
      'Classify noun, relative (defining vs non-defining), and adverbial clauses.',
      'Diagnose and repair fragments, run-ons, comma splices, and dangling/misplaced modifiers.',
    ],
    fullNoteMarkdown: `## 1. Phrase vs Clause
- **Phrase:** A group of related words **without** a finite subject–verb pair (*with the red satchel, running fast, to win the prize*).
- **Clause:** Contains a **subject and finite verb**.
  - **Independent (Main):** stands alone as a complete sentence.
  - **Dependent (Subordinate):** begins with a subordinator (*because, although, if, that, which, who*) and **cannot** stand alone.

## 2. Types of Subordinate Clauses
| Clause Type | Function | Example |
| :--- | :--- | :--- |
| **Noun Clause** | Subject, object, or complement | ***What the senate decided** surprised everyone.* |
| **Defining Relative** | Identifies *which* noun (**NO commas**, allows *that*) | *The book **that you lent me** vanished.* |
| **Non-Defining Relative** | Extra non-essential info (**commas**, **never** *that*) | *OAU, **which opened in 1962**, sits in Ile-Ife.* |
| **Adverbial — Time** | *when?* (*after, before, until, since*) | ***After the storm subsided**, we left.* |
| **Adverbial — Reason** | *why?* (*because, since, as*) | *We stayed **because the road flooded**.* |
| **Adverbial — Concession** | contrast (*although, though, whereas*) | ***Although data were noisy**, the trend held.* |
| **Adverbial — Condition** | *if?* (*if, unless, provided that*) | *You pass **provided that you revise**.* |
| **Adverbial — Purpose** | *to what end?* (*so that, in order that*) | *Speak clearly **so that all can hear**.* |

## 3. Structural Sentence Types
- **Simple:** 1 independent clause (*"The library opens at eight."*).
- **Compound:** 2+ independent clauses joined by FANBOYS (*for, and, nor, but, or, yet, so*) or semicolon.
- **Complex:** 1 independent + 1+ dependent clauses.
- **Compound-Complex:** 2+ independent + 1+ dependent clauses.

### Functional Sentence Types
**Declarative** (statement), **Interrogative** (question), **Imperative** (command — understood subject *you*), **Exclamatory** (strong feeling).

## 4. Major Sentence Faults & Fixes
| Fault | Bad Example | Corrected Version |
| :--- | :--- | :--- |
| **Fragment** | *When the bell finally rang.* | *When the bell finally rang, we stopped writing.* |
| **Run-on (Fused)** | *Slides were clear students took notes.* | *Slides were clear; students took notes.* |
| **Comma Splice** | *He finished early, he left quietly.* | *He finished early, **so** he left quietly.* |
| **Dangling Modifier** | *Walking past, the trees looked tall.* | *Walking past, **I** saw that the trees looked tall.* |
| **Misplaced Modifier** | *Covered in dust, she cleaned the books.* | *She cleaned the books, **which were covered in dust**.* |

## 5. Self-Check Exercises (with Solutions)
1. Fix: *"To improve grades, essays should be proofread twice."* → *"To improve grades, **you** should proofread essays twice."*
2. Name the bold clause: *"The dean announced **that exams start Monday**."* → **Noun clause (direct object)**.`,
    keyEquations: [
      { label: 'Compound Sentence Rule', expression: '\\text{IC}_1 + \\text{, FANBOYS} \\;\\text{ OR }\\; \\text{; } + \\text{IC}_2' },
    ],
    examTips: [
      'After any opening participial phrase (*Exhausted..., Running..., To win...*), the **very next noun** must be the one doing that action!',
    ],
  },

  'gst111-t10': {
    estimatedMinutes: 35,
    objectives: [
      'Backshift tenses, pronouns, and time/place adverbials accurately from direct to indirect speech.',
      'Convert statements, WH-questions, yes/no questions, and positive/negative commands.',
      'Know the key exceptions where tenses do **not** backshift.',
    ],
    fullNoteMarkdown: `## 1. Tense Backshift Table (Past Reporting Verb)
When the reporting verb is in the **past** (*said, asked, told, reported*):
| Direct Speech | Indirect (Reported) Speech |
| :--- | :--- |
| Simple Present (*write*) | Simple Past (*wrote*) |
| Present Continuous (*am revising*) | Past Continuous (*was revising*) |
| Present Perfect (*have finished*) | Past Perfect (*had finished*) |
| Simple Past (*submitted*) | Past Perfect (*had submitted*) |
| *will / can / may / must (duty)* | *would / could / might / had to* |

## 2. Adverbial & Demonstrative Shifts
| Direct | Indirect | Direct | Indirect |
| :--- | :--- | :--- | :--- |
| *now* | *then / at that moment* | *today* | *that day* |
| *yesterday* | *the previous day / the day before* | *tomorrow* | *the following day / the next day* |
| *last week* | *the previous week* | *here* | *there* |
| *this / these* | *that / those* | *ago* | *before* |

## 3. Questions & Commands
1. **Yes/No Questions:** Insert **if / whether**, remove question mark, restore **statement word order** (*Subject + Verb*).
   - Direct: *"Did you proofread your abstract?"* → Indirect: *He asked **whether I had proofread** my abstract.*
2. **WH-Questions:** Retain the WH-word, drop auxiliary *do/did*, restore statement order.
   - Direct: *"Where did you leave the draft?"* → Indirect: *She asked **where I had left** the draft.*
3. **Positive Commands:** Reporting verb + object + **to + base verb** (*"Close the door."* → *He ordered us **to close** the door.*).
4. **Negative Commands:** Reporting verb + object + **not to + base verb** (*"Do not plagiarize."* → *She warned students **not to plagiarize**.*).

## 4. Crucial No-Backshift Exceptions
- **Universal / scientific truths:** *"The sun rises in the east"* → *He said that the sun **rises** in the east.*
- **Present/future reporting verb:** *"She **says** she **is** ready."*
- **Still-true immediate facts** where speaker treats truth as enduring.

## 5. Self-Check Exercises (with Solutions)
1. Convert: *Ada said, "I will submit my report tomorrow."* → *Ada said that **she would submit her report the following day**.*
2. Convert: *Dr. Bello asked, "When will results arrive?"* → *Dr. Bello asked **when the results would arrive**.* (no question mark!).`,
    keyEquations: [],
    examTips: [
      'Two instant elimination checks on MCQs: **no question mark** on indirect questions, and **no *did/do* inversion** (*asked where I had left*, never *asked where did I leave*).',
    ],
  },

  'gst111-t11': {
    estimatedMinutes: 35,
    objectives: [
      'Use semicolons, colons, apostrophes, hyphens, dashes, ellipses, and square brackets precisely.',
      'Apply British logical quotation punctuation and standard academic capitalization.',
      'Eliminate comma splices and misplaced apostrophes on possessive pronouns.',
    ],
    fullNoteMarkdown: `## 1. Major Punctuation Marks & Exact Roles
| Mark | Primary Academic Role | Correct Example |
| :--- | :--- | :--- |
| **Semicolon (;)** | Joins two closely linked independent clauses; precedes conjunctive adverbs; separates complex list items | *The test ended; **however,** scripts stayed sealed.* |
| **Colon (:)** | After a **complete** clause to introduce a list, definition, or quote | *Bring three items**:** pen, ruler, and ID.* |
| **Apostrophe (’)** | Contractions (*don’t*) & noun possessives (**students’** lounge; **children’s** books) | Never on *its, hers, yours, ours, theirs*! |
| **Hyphen (-)** | Compound modifiers **before** a noun; compound numbers (*twenty-one*) | *a **well-written** review* (after noun: *well written*) |
| **En-dash (–)** | Numeric/date ranges (*to / through*) | *pages **12–28**; **2022–2025*** |
| **Em-dash (—)** | Dramatic break or parenthetical emphasis | *Only one variable—temperature—changed.* |
| **Square Brackets [ ]** | Editorial insertions or *[sic]* inside a direct quote | *"The lab [Annex B] passed audit."* |
| **Ellipsis (...)** | Intentional omission inside a quotation | *"Language ... shapes critical thought."* |
| **Oxford / Serial Comma** | Comma before final *and/or* in 3+ item lists for clarity | *...to my parents, Ada**,** and Musa.* |

## 2. Capitalization & Quotation Conventions (BrE)
- **Capitalize:** sentence starts, *I*, proper nouns (people, cities, months, days, full institution names like *University of Lagos*), languages/nationalities (*English, Yoruba, Nigerian*).
- **Do NOT capitalize:** ordinary school subjects (*chemistry, physics, mathematics* — unless a course title or language!).
- **Partial Quotes (BrE logical style):** Sentence-ending full stops go **outside** closing quotation marks unless part of the original full quoted sentence.

## 3. Common Mistakes & Exam Traps
1. **Colon after a verb or preposition:** *"My hobbies are: reading and cycling"* ❌ → remove the colon!
2. **Plural possessive error:** *student’s lounge* (one student!) vs **students’ lounge** (all students).
3. **Confusing *its* and *it’s*:** *It’s* = *it is / it has*; *its* = belonging to it.

## 4. Self-Check Exercises (with Solutions)
1. What does *[sic]* signal inside a quote? → That a spelling/grammar error appeared in the **original source**, not introduced by the writer.
2. Correct: *"The committee met, however no vote occurred."* → *"The committee met**;** however**,** no vote occurred."*`,
    keyEquations: [],
    examTips: [
      'Before inserting a **colon (:)**, check that the words to its **left** form a complete standalone sentence!',
    ],
  },

  'gst111-t12': {
    estimatedMinutes: 40,
    objectives: [
      'Identify English word-formation processes: derivation, compounding, blending, clipping, acronymy, initialism, back-formation, and conversion.',
      'Decode unfamiliar scholarly vocabulary using high-yield Greek and Latin roots and prefixes.',
      'Match specialized lexical sets to appropriate professional registers.',
    ],
    fullNoteMarkdown: `## 1. Word-Formation Processes in English
| Process | Definition | Examples |
| :--- | :--- | :--- |
| **Derivation (Affixation)** | Adding prefixes (*un-, anti-, mis-, mal-*) or suffixes (*-tion, -ify, -able*) | *unbelievable, rewrite, clarify* |
| **Compounding** | Joining two free words into one concept | *blackboard, greenhouse, software, textbook* |
| **Blending (Portmanteau)** | Fusing parts of two words | *smog (smoke+fog), brunch, motel, webinar* |
| **Clipping** | Truncating a longer word | *exam, lab, phone, memo, flu, ad, gym* |
| **Acronymy** | Initials pronounced **as a word** | *UNESCO, NATO, laser, radar* |
| **Initialism** | Initials pronounced **letter by letter** | *PDF, WHO, CPU, FAQ, ISBN* |
| **Back-formation** | Stripping a perceived affix to create a new word | *edit (<editor), televise, donate, burgle* |
| **Conversion (Zero-derivation)** | Changing word class with **no affix** | *to email, to Google, to bookmark* |

## 2. High-Yield Greek & Latin Roots
| Root | Meaning | Academic Words |
| :--- | :--- | :--- |
| **bene- / mal-** | good / bad | *beneficial, benevolent / malfunction, malpractice* |
| **chron-** | time | *chronology, synchronize, chronic* |
| **bio- / geo-** | life / earth | *biosphere, biography / geology, geometry* |
| **mono- / poly-** | one / many | *monologue, monopoly / polyglot, polygon* |
| **auto- / tele-** | self / distant | *autonomy / telemetry, telescope* |
| **cred- / dict-** | believe / say | *credible, incredulous / contradict, dictate* |
| **scrib / script-** | write | *manuscript, transcribe, subscribe* |
| **phob- / phil-** | fear / love | *claustrophobia, xenophobia / philosophy* |

## 3. Domain Registers (Field-Specific Diction)
- **Legal / Courtroom:** *plaintiff, affidavit, subpoena, litigation, verdict, writ*
- **Medical / Clinical:** *diagnosis, prognosis, biopsy, triage, suture, dosage*
- **Journalism / Publishing:** *byline, editorial, masthead, scoop, deadline*
- **Finance / Banking:** *collateral, dividend, overdraft, amortization, tariff*
- **Committee / Parliamentary:** *quorum, motion, addendum, minutes, adjournment*
- **Engineering / Lab:** *tolerance, fatigue, blueprint, calibration, reagent, titration*

## 4. Self-Check Exercises (with Solutions)
1. Distinguish **acronym** vs **initialism** using *UNESCO* and *PDF*. → *UNESCO* is spoken as a word (acronym); *PDF* is spelled P-D-F (initialism).
2. Classify *televise* (from *television*) and *webinar* (from *web + seminar*). → **Back-formation** and **Blending**.`,
    keyEquations: [],
    examTips: [
      'A quick exam shortcut: if you **say it as a word** (*radar, NATO*), it is an **acronym**; if you **spell the letters** (*WHO, CPU*), it is an **initialism**.',
    ],
  },

  'gst111-t13': {
    estimatedMinutes: 35,
    objectives: [
      'Select exact contextual synonyms and antonyms rather than rough dictionary matches.',
      'Master high-frequency homophones and confusable pairs (*affect/effect, principal/principle*).',
      'Apply natural academic collocations (*conduct research, draw a distinction, withstand scrutiny*).',
    ],
    fullNoteMarkdown: `## 1. High-Yield Academic Synonyms & Antonyms
| Word | Nearest Synonym | Opposite (Antonym) | Context |
| :--- | :--- | :--- | :--- |
| **pragmatic** | practical | idealistic | *a pragmatic schedule* |
| **lucid** | clear | obscure | *a lucid explanation* |
| **ephemeral** | fleeting | permanent | *ephemeral fame* |
| **mitigate** | alleviate | aggravate | *mitigate flooding* |
| **candid** | frank | evasive | *a candid review* |
| **ambiguous** | vague | unequivocal | *ambiguous wording* |
| **meticulous** | thorough | careless | *meticulous notes* |
| **concise** | succinct | verbose | *concise summary* |
| **frugal** | thrifty | extravagant | *frugal budget* |
| **robust** | resilient | fragile | *robust design* |
| **coherent** | logical | disjointed | *coherent argument* |
| **feasible** | viable | impractical | *feasible plan* |
| **sparse** | scanty | abundant | *sparse data* |
| **obsolete** | outdated | current | *obsolete format* |

## 2. Classic Confusable Pairs & Homophones
| Pair | Exact Distinction | Memory Trick |
| :--- | :--- | :--- |
| **affect / effect** | *affect* (v) = influence; *effect* (n) = result | **A**ction (*affect*) vs **E**nd result (*effect*) |
| **principle / principal** | *principle* = rule/ethics; *principal* = head/main/sum | Your *princi**pal*** is your **pal** (person!) |
| **complement / compliment** | *complement* = complete/enhance; *compliment* = praise | *Compl**e**ment* = compl**e**te |
| **stationary / stationery** | *stationary* = unmoving; *stationery* = paper/pens | *Station**e**ry* = **e**nvelope |
| **counsel / council** | *counsel* = advice/lawyer; *council* = governing body | *Council* = **c**ommittee |
| **elicit / illicit** | *elicit* (v) = draw out; *illicit* (adj) = unlawful | *ill* = illegal (*illicit*) |
| **disinterested / uninterested** | *disinterested* = impartial; *uninterested* = bored | Judges must be *disinterested*! |
| **allusion / illusion** | *allusion* = indirect reference; *illusion* = false image | *Allusion* → *allude* |
| **cite / site** | *cite* = quote source; *site* = location/webpage | *Cite* → *citation* |
| **ensure / insure** | *ensure* = make certain; *insure* = financial policy | *Insure* a car; *ensure* accuracy |

## 3. Natural Academic Collocations
| ✅ Natural Scholarly Collocation | ❌ Unnatural / Weak Pairing |
| :--- | :--- |
| **conduct / carry out** research | *make* research |
| **draw / make** a distinction | *paint* a distinction |
| **draw** conclusions | *fetch / take* conclusions |
| **withstand** scrutiny | *resist to* scrutiny |
| **take** measures / steps | *do* measures |
| **draw** attention to | *pull* attention to |

## 4. Self-Check Exercises (with Solutions)
1. *"An external examiner must act as a ___ judge."* → **disinterested** (impartial, NOT *uninterested*).
2. Antonym of **ephemeral**? → **permanent**.`,
    keyEquations: [],
    examTips: [
      'Always read whether the prompt asks for **nearest in meaning** (synonym) or **most nearly opposite** (antonym) — rushing loses easy marks!',
    ],
  },

  'gst111-t14': {
    estimatedMinutes: 35,
    objectives: [
      'Interpret high-frequency English idioms figuratively rather than literally.',
      'Select accurate phrasal verbs (*put off* vs *put out*, *look up* vs *look into*).',
      'Identify major figures of speech including metaphor, simile, metonymy, synecdoche, irony, and oxymoron.',
    ],
    fullNoteMarkdown: `## 1. High-Yield English Idioms
| Idiom | Figurative Meaning |
| :--- | :--- |
| *burn the midnight oil* | study or work late into the night |
| *hit the nail on the head* | identify the exact point or cause |
| *sit on the fence* | avoid taking a clear side in a dispute |
| *cut corners* | act carelessly to save time or cost |
| *once in a blue moon* | very rarely |
| *beat about the bush* | avoid addressing the main issue directly |
| *bite the bullet* | face a difficult/unpleasant task courageously |
| *pull someone’s leg* | tease playfully |
| *let the cat out of the bag* | reveal a secret accidentally |
| *turn over a new leaf* | reform one’s habits for the better |

## 2. Essential Phrasal Verbs
| Phrasal Verb | Meaning | Example |
| :--- | :--- | :--- |
| **put off** | postpone | *We **put off** the vote until Friday.* |
| **put out** | extinguish | *Crew **put out** the lab fire.* |
| **look up** | search in a reference | ***Look up** unfamiliar terms.* |
| **look into** | investigate formally | *Senate will **look into** the claim.* |
| **turn down** | reject / lower volume | *The board **turned down** the bid.* |
| **run out of** | exhaust supply | *We **ran out of** reagents.* |
| **come across** | find by chance | *She **came across** a 1965 map.* |
| **play down** | minimize importance | *Never **play down** safety checks.* |

## 3. Figures of Speech Matrix
| Device | Defining Feature | Classic Example |
| :--- | :--- | :--- |
| **Simile** | Explicit comparison using *like / as* | *As quiet **as** a graveyard.* |
| **Metaphor** | Direct implied comparison (no *like/as*) | *Her mind is a **sharp razor**.* |
| **Personification** | Human qualities given to non-humans | *The library **whispered** secrets.* |
| **Hyperbole** | Deliberate extreme exaggeration | *I revised this **a million times**!* |
| **Metonymy** | Associated object names an institution | *The **White House** commented.* |
| **Synecdoche** | Physical **part** stands for the whole | *All **hands** on deck!* (hands = sailors) |
| **Oxymoron** | Two contradictory words side by side | *A **deafening silence**.* |
| **Situational Irony** | Outcome opposes expectation | *The fire station burned down.* |
| **Alliteration** | Repeated initial consonant sounds | ***P**eter **P**iper **p**icked...* |
| **Onomatopoeia** | Sound-imitating words | *The clock **ticked**; kettle **hissed**.* |

## 4. Self-Check Exercises (with Solutions)
1. Distinguish **metonymy** and **synecdoche**. → **Synecdoche** uses a literal **part of the thing** (*wheels* for car, *hands* for crew); **metonymy** uses a closely **associated label** (*crown* for monarchy, *press* for journalists).
2. Choose phrasal verb: *"The committee decided to ___ the meeting."* (postpone) → **put off**.`,
    keyEquations: [],
    examTips: [
      'In idioms, **eliminate any option repeating literal words** from the idiom (e.g., *oil, bush, bullet, cat*).',
    ],
  },
};
