import type { DeepTopicNote } from './mth101_part1';

export const GST111_DEEP_PART1: Record<string, DeepTopicNote> = {
  'gst111-t01': {
    estimatedMinutes: 45,
    objectives: [
      'Distinguish all 12 English monophthongs and 8 diphthongs using IPA symbols.',
      'Classify English consonants by voicing, place, and manner of articulation.',
      'Identify silent letters and accurately pronounce regular *-ed* and plural *-s* inflections.',
    ],
    fullNoteMarkdown: `## 1. The English Sound System (RP / Standard BrE)
English spelling is **not** strictly phonetic: 26 letters represent roughly **44 distinct phonemes** — **20 vowels** (12 monophthongs + 8 diphthongs) and **24 consonants**. Because the same letters shift sound across words (*cough, though, through, rough*), university exams test sounds rather than spellings.

### A. Pure Vowels (12 Monophthongs)
| IPA | Type | Key Words | Spelling Traps |
| :--- | :--- | :--- | :--- |
| /iː/ | Long close front | *seat, key, machine* | *quay, people, police* |
| /ɪ/ | Short lax front | *ship, bit, sit* | *women, busy, build, guilt* |
| /e/ | Short mid front | *bed, ten, pen* | *head, buried, leopard, says* |
| /æ/ | Short open front | *cat, back, hand* | *plait, plaid* |
| /ɑː/ | Long open back | *car, palm, father* | *heart, clerk, laugh, sergeant* |
| /ɒ/ | Short open back | *cot, hot, clock* | *was, cough, knowledge* |
| /ɔː/ | Long mid back | *caught, law, fork* | *board, broad, sword, water* |
| /ʊ/ | Short rounded back | *foot, put, book* | *could, wolf, woman, sugar* |
| /uː/ | Long rounded back | *pool, food, blue* | *tomb, shoe, fruit, juice* |
| /ʌ/ | Short open-mid central | *cup, sun, bus* | *flood, blood, love, rough* |
| /ɜː/ | Long mid central | *bird, turn, learn* | *colonel, journey, courtesy* |
| /ə/ | Unstressed schwa | *about, sofa, pilot* | Occurs in weak syllables |

### B. Diphthongs (8 Gliding Vowels)
| IPA | Glide Direction | Examples |
| :--- | :--- | :--- |
| /eɪ/ | closing | *gate, steak, great, veil, survey* |
| /aɪ/ | closing | *time, height, aisle, buy, dye* |
| /ɔɪ/ | closing | *boy, noise, buoy, royal* |
| /əʊ/ | closing | *go, sew, though, plateau, foe* |
| /aʊ/ | closing | *house, bough, plough, drought* |
| /ɪə/ | centring | *near, weird, fierce, beer* |
| /eə/ | centring | *care, heir, pear, scarce, mayor* |
| /ʊə/ | centring | *tour, moor, pure, cure* |

## 2. Consonants: Voicing, Place & Manner
Every consonant is defined by three articulatory coordinates:
- **Voicing:** vocal folds vibrate (**voiced**: /b, d, g, v, ð, z, ʒ, dʒ, m, n, ŋ, l, r, j, w/) or stay open (**voiceless**: /p, t, k, f, θ, s, ʃ, tʃ, h/).
- **Place:** bilabial (/p, b, m/), labio-dental (/f, v/), dental (/θ, ð/), alveolar (/t, d, s, z, n, l/), palato-alveolar (/ʃ, ʒ, tʃ, dʒ/), palatal (/j/), velar (/k, g, ŋ/), glottal (/h/).
- **Manner:** plosive, fricative, affricate, nasal, lateral, approximant.

### Past-Tense *-ed* Realization Rules
| Ending of Base Verb | *-ed* Sound | Examples |
| :--- | :--- | :--- |
| Voiceless consonant (not /t/) | **/t/** | *worked, laughed, washed, missed, stopped* |
| Voiced consonant or vowel (not /d/) | **/d/** | *played, robbed, begged, cleaned, judged* |
| Alveolar stop **/t/** or **/d/** | **/ɪd/** | *wanted, decided, added, invited, mended* |

## 3. High-Frequency Silent Letters
- **Silent b:** *debt, doubt, subtle, comb, lamb, plumber, tomb*
- **Silent p:** *receipt, psalm, psychology, pneumonia, cupboard, corps*
- **Silent t:** *castle, listen, whistle, fasten, ballet, depot*
- **Silent k / g:** *knight, knee, know, gnaw, sign, reign*
- **Silent w / h:** *sword, answer, wrist, honest, hour, heir, honour*
- **Tricky exceptions:** *colonel* (/ˈkɜːnəl/), *indict* (/ɪnˈdaɪt/), *rendezvous* (/ˈrɒndɪvuː/), *salmon* (/ˈsæmən/).

## 4. Worked Examples

### Worked Example 1 — Vowel Matching Beyond Spelling
**Question:** Which word shares the vowel sound of **ea** in *head*? (*bead, buried, beard, healed*)
- **Step 1:** Transcribe *head* → /hed/ (short mid front **/e/**).
- **Step 2:** Check options: *bead* /iː/, *buried* /ˈberɪd/ → **/e/**, *beard* /ɪə/, *healed* /iː/.
- **Answer:** **buried**.

### Worked Example 2 — Distinguishing /θ/ vs /ð/
**Question:** Contrast **breath** and **breathe**.
- *breath* (noun) ends in **voiceless /θ/** (/breθ/).
- *breathe* (verb) ends in **voiced /ð/** (/briːð/), and the vowel lengthens to /iː/.

## 5. Common Mistakes & Exam Traps
1. **Confusing /iː/ and /ɪ/:** *sheep* vs *ship*, *seat* vs *sit*, *leave* vs *live*.
2. **Pronouncing silent letters:** never pronounce **b** in *debt*, **p** in *receipt*, or **t** in *listen*.
3. **Treating *of* as voiceless /f/:** *of* is pronounced **/ɒv/** (voiced /v/); *off* is **/ɒf/** (voiceless /f/).

## 6. Self-Check Exercises (with Solutions)
1. How is *-ed* pronounced in *judged* and *watched*?
   - *Solution:* *judged* → **/d/** (after voiced /dʒ/); *watched* → **/t/** (after voiceless /tʃ/).
2. Which letter is silent in *indict*?
   - *Solution:* **c** (/ɪnˈdaɪt/).`,
    keyEquations: [
      { label: 'English Phoneme Inventory', expression: '20\\text{ vowels }(12+8) + 24\\text{ consonants} = 44\\text{ phonemes}' },
      { label: 'Regular -ed Rule', expression: '\\text{voiceless} \\to /t/,\\quad \\text{voiced} \\to /d/,\\quad /t,d/ \\to /\\mathrm{I}d/' },
    ],
    examTips: [
      'Always sound out words silently in your head — never rely on identical spelling!',
      'Memorize high-yield oddities: *women* (/ɪ/), *colonel* (/ɜː/), *clerk* (/ɑː/ in BrE), *choir* (/kw/).',
    ],
  },

  'gst111-t02': {
    estimatedMinutes: 40,
    objectives: [
      'Count syllables accurately based on vowel sounds rather than letter count.',
      'Apply suffix-driven primary stress rules (*-tion, -ic, -ity, -graphy, -logy, -eer, -ee*).',
      'Distinguish noun vs verb stress shifts and select accurate rising/falling intonation tunes.',
    ],
    fullNoteMarkdown: `## 1. Syllable Structure
A **syllable** is a single beat of sound built around one **vowel nucleus** (monophthong or diphthong), optionally surrounded by onset and coda consonants: $(C)^3 V (C)^4$ in English (e.g., *strengths* = /streŋθs/).
- Silent final *-e* does **not** create a syllable (*make* = 1, *chocolate* = 2/3 in rapid speech).
- Always count **vowel peaks heard**, not vowel letters written (*beautiful* = 3: /bjuː-tɪ-fəl/).

## 2. Suffix-Driven Word Stress Rules
English is a **stress-timed language**. Adding certain suffixes reliably pulls primary stress to a predictable position:

| Suffix | Primary Stress Rule | Examples |
| :--- | :--- | :--- |
| **-tion / -sion / -cian** | Penultimate (syllable right **before** suffix) | *ex-am-i-**NA**-tion, math-e-ma-**TI**-cian* |
| **-ic / -ical** | Syllable right **before** *-ic* | *e-co-**NOM**-ic, a-ca-**DEM**-ic, sci-en-**TIF**-ic* |
| **-ity** | Syllable right **before** *-ity* | *u-ni-**VER**-si-ty, e-lec-**TRI**-ci-ty, re-spon-si-**BIL**-i-ty* |
| **-graphy / -logy / -cracy** | Antepenultimate (right before suffix) | *pho-**TOG**-ra-phy, ge-**OL**-o-gy, de-**MOC**-ra-cy* |
| **-eer / -ee / -ette** | **On the final suffix** itself | *en-gi-**NEER**, ref-u-**GEE**, cig-a-**RETTE*** |
| **Exceptions** | Memorize directly | *com-**MIT**-tee, **TEL**-e-vi-sion, la-**BOR**-a-to-ry (BrE)* |

## 3. Noun–Verb Stress Shift (Homographs)
Two-syllable words spelled identically change stress with word class:
- **Noun / Adjective → FIRST syllable:** *REC-ord, EX-port, IM-port, CON-flict, PER-mit, OB-ject, PROJ-ect, REB-el, SUS-pect, PROG-ress, CON-tract.*
- **Verb → SECOND syllable:** *re-CORD, ex-PORT, im-PORT, con-FLICT, per-MIT, ob-JECT, pro-JECT, re-BEL, sus-PECT, pro-GRESS, con-TRACT.*

## 4. Intonation Contours
| Utterance Type | Standard Tune | Example |
| :--- | :--- | :--- |
| Declarative statement | Falling (↘) | *Lectures begin at eight.* |
| WH- (information) question | Falling (↘) | *Where is the seminar room?* |
| Yes/No (polar) question | Rising (↗) | *Did you submit the report?* |
| Polite request | Rising (↗) | *Could you lend me your pen?* |
| Direct command | Falling (↘) | *Close your booklets now.* |
| Confirmation tag (expects yes) | Falling (↘) | *It is warm today, isn’t it? (↘)* |
| Uncertain tag (real question) | Rising (↗) | *You locked the door, didn’t you? (↗)* |
| Lists | Rise on non-final, **fall on last** | *pens (↗), rulers (↗), and books (↘).* |

## 5. Worked Examples

### Worked Example 1 — Multi-Suffix Stress
**Question:** Mark primary stress in *responsibility*.
- **Solution:** Count back from *-ity*: \`re-spon-si-BIL-i-ty\` (syllable **4** of 6).

### Worked Example 2 — Contextual Shift
**Question:** Stress *project* in *"Engineers must project future demand."*
- **Solution:** *project* follows modal *must* → **verb** → **pro-JECT**.

## 6. Common Mistakes & Exam Traps
1. **Stressing *committee* on the last syllable:** It breaks the *-ee* pattern (\`com-MIT-tee\`).
2. **Confusing WH-questions with yes/no questions:** WH-questions normally **fall**; yes/no questions **rise**.

## 7. Self-Check Exercises (with Solutions)
1. How many syllables are in *opportunity*? → **5** (\`op-por-TU-ni-ty\`).
2. Which tune ends *"What an extraordinary discovery!"*? → **Falling tune (↘)**.`,
    keyEquations: [
      { label: 'Two-Syllable Homograph Shift', expression: '\\text{Noun} = \\text{1st syllable} \\quad|\\quad \\text{Verb} = \\text{2nd syllable}' },
    ],
    examTips: [
      'Always test *-tion, -ic, -ity, -graphy, -logy* by jumping **one syllable left** of the suffix.',
    ],
  },

  'gst111-t03': {
    estimatedMinutes: 35,
    objectives: [
      'Contrast passive hearing with purposeful active and critical listening.',
      'Diagnose physical, physiological, psychological, semantic, and prejudicial barriers.',
      'Apply the Cornell note-taking method and recognize lecture discourse markers.',
    ],
    fullNoteMarkdown: `## 1. Hearing vs Active Listening
- **Hearing** is passive, involuntary physiological reception of sound waves.
- **Listening** is an intentional cognitive skill: **Receiving → Attending → Understanding → Evaluating → Remembering → Responding**.

## 2. Types of Listening
| Type | Purpose | University Example |
| :--- | :--- | :--- |
| **Comprehensive (Informational)** | Grasp facts and instructions | Following lab safety rules |
| **Critical (Evaluative)** | Judge logic, evidence, and bias | Assessing a debate or thesis defence |
| **Empathic (Therapeutic)** | Understand feelings without judging | Peer mentoring / counselling |
| **Appreciative** | Enjoyment & aesthetics | Poetry recital, music |

## 3. Barriers ("Noise") to Effective Listening
1. **Physical / External:** traffic, faulty microphone, hall echo, whispering peers.
2. **Physiological:** hunger, fatigue, sleep deprivation, illness.
3. **Psychological:** anxiety, daydreaming, preoccupation with personal worries.
4. **Semantic:** unfamiliar jargon, ambiguous phrasing, unexplained acronyms.
5. **Prejudicial / Attitudinal:** dismissing content due to dislike of the speaker’s accent, attire, or stance.

## 4. Note-Taking Systems & The Cornell Method
The **Cornell Method** partitions every page into **three zones**:
- **Left Cue Column (~25%):** keywords, study prompts, exam questions written shortly after class.
- **Right Notes Area (~75%):** main ideas, structured outlines, examples, diagrams, abbreviations.
- **Bottom Summary Box:** 2–4 concise sentences synthesizing the whole page in your own words.

Other strong formats include the **Outline Method** (indented hierarchy), **Mind Mapping** (radial concept branches for relationships), and **Charting** (comparison matrices).

### Essential Academic Abbreviations
| Abbreviation | Meaning | Abbreviation | Meaning |
| :--- | :--- | :--- | :--- |
| **e.g.** | for example | **i.e.** | that is (in other words) |
| **cf.** | compare with | **viz.** | namely |
| **N.B.** | note well / pay close attention | **w.r.t.** | with respect to |
| **esp.** | especially | **approx.** | approximately |

## 5. Lecture Signposts (Discourse Markers)
- **Contrast:** *however, nevertheless, conversely, on the other hand*
- **Cause/Effect:** *therefore, consequently, thus, hence*
- **Addition:** *furthermore, moreover, in addition*
- **Example:** *for instance, namely, to illustrate*
- **Summary:** *in brief, to sum up, overall*

## 6. Common Mistakes & Exam Traps
1. **Attempting verbatim transcription:** Humans speak ~125–150 wpm while thinking far faster; copying every word kills comprehension.
2. **Confusing *e.g.* and *i.e.*:** *e.g.* gives **examples**; *i.e.* **rephrases/specifies** exactly.

## 7. Self-Check Exercises (with Solutions)
1. A listener confused by unexplained technical jargon experiences what noise? → **Semantic noise**.
2. Reviewing notes within 24 hours combats which memory phenomenon? → **The forgetting curve**.`,
    keyEquations: [
      { label: 'Cornell Page Split', expression: '\\text{25\\% Cues} + \\text{75\\% Notes} + \\text{Bottom Summary}' },
    ],
    examTips: [
      'Recognize that semantic noise can occur even inside a completely silent hall.',
    ],
  },

  'gst111-t04': {
    estimatedMinutes: 40,
    objectives: [
      'Distinguish open (lexical) word classes from closed (function) classes.',
      'Determine a word’s part of speech strictly by its **syntactic function in context**.',
      'Separate gerunds from participles, linking verbs from action verbs, and determiners from pronouns.',
    ],
    fullNoteMarkdown: `## 1. Open vs Closed Word Classes
| Category | Word Classes | Feature |
| :--- | :--- | :--- |
| **Open (Lexical)** | Nouns, Main Verbs, Adjectives, Adverbs | Continuously accept new words (*podcast, blog, app*) |
| **Closed (Function)** | Pronouns, Prepositions, Conjunctions, Determiners, Auxiliaries | Small, fixed sets signalling grammatical links |

## 2. Functional Shift (Same Word, Different Class!)
Never label a word out of context — inspect **what job it does in the sentence**:

| Word | Sentence | Word Class | Reason |
| :--- | :--- | :--- | :--- |
| **fast** | The **fast** train arrived early. | Adjective | Modifies noun *train* |
| **fast** | She walked **fast**. | Adverb | Modifies verb *walked* |
| **fast** | Muslims **fast** during Ramadan. | Verb | Expresses action |
| **fast** | The three-day **fast** ended. | Noun | Preceded by *the three-day* |
| **since** | We waited **since** morning. | Preposition | Takes noun object *morning* |
| **since** | **Since** it rained, we stayed in. | Subordinating conj. | Introduces a finite clause |
| **since** | I have not seen him **since**. | Adverb | No object; modifies verb |
| **this** | **This** thesis is sharp. | Determiner | Precedes noun *thesis* |
| **this** | **This** is sharp. | Pronoun | Stands alone as subject |

## 3. High-Yield Traps Tested in GST 111
- **Gerund vs Participle:** *-ing* acting as a **noun** = gerund (*"**Swimming** builds stamina."*). *-ing* modifying a noun or forming a progressive verb = participle (*"The **swimming** coach"*).
- **Linking Verbs take Adjectives:** *seem, appear, sound, look, taste, feel, become* take **predicate adjectives**, not adverbs (*"Her explanation sounded **clear**,"* not *clearly*).
- **Not every *-ly* word is an adverb:** *friendly, lovely, lonely, elderly, costly, silly* are **adjectives**!
- **Uncountable (Mass) Nouns:** *advice, information, furniture, luggage, equipment, knowledge* never take plural *-s*. Use partitives: *a piece of advice, items of equipment*.
- **Hard vs Hardly:** *hard* = with great effort (*"She worked **hard**"*); *hardly* = barely/scarcely (*"He **hardly** slept"*).

## 4. Worked Examples

### Worked Example 1 — *But* as Preposition vs Conjunction
1. *"Everyone passed **but** Samuel."* → *but* means *except* + noun → **Preposition**.
2. *"The proof is concise, **but** step 3 fails."* → links two clauses → **Coordinating conjunction**.

## 5. Self-Check Exercises (with Solutions)
1. Classify **well** in *"After resting, the patient feels well again."* → **Adjective** (follows linking verb *feels*, meaning healthy).
2. Classify **before** in *"Submit your script before the bell rings."* → **Subordinating conjunction** (introduces a clause).`,
    keyEquations: [],
    examTips: [
      'Before choosing a word class, test: does it govern a noun (preposition), a clause (conjunction), or stand alone (adverb/pronoun)?',
    ],
  },

  'gst111-t05': {
    estimatedMinutes: 45,
    objectives: [
      'Apply grammatical concord, notional concord, and the rule of proximity accurately.',
      'Ignore intervening parenthetical phrases when matching subject to verb.',
      'Master special traps: *a number of* vs *the number of*, *one of the X who*, *-ics*, fractions, and amounts.',
    ],
    fullNoteMarkdown: `## 1. The Three Pillars of English Concord
1. **Grammatical Concord:** Singular subjects take singular verbs; plural subjects take plural verbs.
2. **Notional Concord:** Agreement follows *intended meaning* (e.g., *"The committee **is** united"* vs *"The committee **are** divided in their opinions"* in BrE; *"Ten kilometres **is** far"*).
3. **Rule of Proximity:** With correlative pairs (*neither...nor, either...or, not only...but also*), the verb agrees with the **nearest** subject.

## 2. High-Frequency Concord Matrix
| Pattern | Verb Number | Exam Example |
| :--- | :--- | :--- |
| Subject + *together with / as well as / along with / in addition to* + N | **Follows head subject** | *The lecturer, together with the TAs, **is** here.* |
| *Neither A nor B / Either A or B* | **Follows B (nearest)** | *Neither the notes nor the **textbook was** submitted.* |
| *A number of* + plural N | **Plural** | *A number of students **have** protested.* |
| *The number of* + plural N | **Singular** | *The number of applicants **has** doubled.* |
| *Each / Every / Neither / Either / One* + *of* + plural N | **Singular** | *Each of the essays **shows** strong logic.* |
| *More than one* + singular N / *Many a* + singular N | **Singular** | *Many a student **has** struggled here.* |
| Fractions/percentages + *of* + N | **Follows N after *of*** | *Two-thirds of the **water has** gone; two-thirds of the **scripts have** arrived.* |
| Academic disciplines (*physics, ethics, economics, mathematics*) | **Singular** | *Economics **is** a social science.* |
| *Statistics* meaning raw **figures/data** | **Plural** | *His statistics **are** flawed.* |
| Diseases (*measles, mumps, rickets*) & *news* | **Singular** | *Measles **is** preventable.* |
| Summation plurals (*scissors, trousers, pliers, spectacles*) | **Plural** (*pair of* → **sg.**) | *The scissors **are** sharp; a **pair** of goggles **is** required.* |
| Sums of money, time, distance (single unit) | **Singular** | *Five million naira **was** allocated.* |
| Single-unit compound food/concept | **Singular** | *Bread and butter **is** served.* |
| *Police, cattle, people, clergy* | **Plural** | *The police **are** investigating.* |
| *One of the [pl. N] who...* | **Plural** | *One of the lecturers who **teach** calculus.* |
| *The **only one** of the [pl. N] who...* | **Singular** | *The only one of the finalists who **is** fluent.* |

## 3. Worked Examples

### Worked Example 1 — Intervening Phrase Trap
**Sentence:** *"The quality of those imported microphones ___ disappointing."*
- Cross out the prepositional phrase *of those imported microphones*.
- Head subject = *The quality* (**singular**) → **is**.

### Worked Example 2 — Proximity Rule Reversal
- *"Neither the deans nor the **provost is** attending."* (nearer = singular *provost*)
- *"Neither the provost nor the **deans are** attending."* (nearer = plural *deans*)

## 4. Self-Check Exercises (with Solutions)
1. *"A pair of safety goggles ___ issued to every student."* → **is** (head = *pair*).
2. *"Not only the professors but also the head of department ___ the change."* → **supports** (nearer = singular).`,
    keyEquations: [
      { label: 'Proximity Rule', expression: '\\text{Neither } A \\text{ nor } B + V_{\\text{number}(B)}' },
    ],
    examTips: [
      'Always bracket out *of ...* and parenthetical phrases (*along with, as well as*) before selecting your verb!',
    ],
  },

  'gst111-t06': {
    estimatedMinutes: 45,
    objectives: [
      'Choose the exact tense-aspect form using time adverbials (*since, for, by, before, last night*).',
      'Form Zero, First, Second, Third, and Mixed conditional clauses accurately.',
      'Apply the mandative subjunctive, *wish* clauses, and standard irregular verb triads.',
    ],
    fullNoteMarkdown: `## 1. High-Yield Tense & Aspect Triggers
| Signal / Context | Required Tense | Example |
| :--- | :--- | :--- |
| Finished past time (*yesterday, last night, in 2020*) | **Simple Past** | *She proofread the draft **last night**.* |
| *Since + start point* / *for + duration* up to now | **Present Perfect / Perf. Cont.** | *He **has published** three papers since 2023.* |
| Earlier of **two past events** (*before, after, already*) | **Past Perfect** (*had + V3*) | *She **had finished** before the examiner arrived.* |
| Interrupted ongoing past action (*when*) | **Past Continuous** | *I **was plotting** data when power failed.* |
| *By + future deadline* | **Future Perfect** | *We **will have calibrated** it by Friday.* |
| Ongoing duration up to future event | **Future Perf. Cont.** | *She **will have been revising** for two hours.* |
| Scientific facts / stative verbs (*know, own, believe*) | **Simple Present** | *Water **boils** at 100 °C; I **know** the rule.* |

## 2. Conditionals & Subjunctive Mood
| Type | If-Clause | Main Clause | Use |
| :--- | :--- | :--- | :--- |
| **Type 0** | Simple Present | Simple Present | Universal scientific truth |
| **Type 1** | Simple Present | *will* + base verb | Real future possibility |
| **Type 2** | Past / *were* (subjunctive) | *would* + base verb | Hypothetical / unreal present |
| **Type 3** | Past Perfect (*had + V3*) | *would have + V3* | Unreal past regret |
| **Mixed** | Past Perfect (*had + V3*) | *would* + base verb | Past condition → **present** result |

### Subjunctive Constructions
- **Mandative Subjunctive** (after *demand, insist, recommend, require*): use the **bare infinitive** (*"The senate demanded that every candidate **arrive** early."* — not *arrives*).
- **It is high time + subject:** takes **simple past** (*"It is high time students **selected** their topics."*).
- **Wish clauses:** *wish + past* (present regret: *I wish I knew*); *wish + had + V3* (past regret: *I wish I **had paid** attention*).

## 3. Essential Irregular Verb Triads
| Base | Simple Past | Past Participle | Trap Note |
| :--- | :--- | :--- | :--- |
| **lie** (recline) | **lay** | **lain** | Intransitive (no object) |
| **lay** (put down) | **laid** | **laid** | Transitive (*laid the book*) |
| **rise / raise** | *rose / raised* | *risen / raised* | *rise* = intransitive |
| **hang** (object / execute) | *hung / hanged* | *hung / hanged* | People executed are *hanged* |
| **broadcast / burst** | *broadcast / burst* | *broadcast / burst* | Never *broadcasted* |
| **forbid** | *forbade* | *forbidden* | Formal standard |
| **swim / ring / shrink** | *swam / rang / shrank* | *swum / rung / shrunk* | Use V3 after *has/have/had* |

## 4. Common Mistakes & Exam Traps
1. **Putting *would* inside the *if*-clause:** Write *"If I **had** studied"*, never *"If I would have studied"*.
2. **Present perfect with finished past time:** Never write *"I have seen him yesterday"*; use **saw**.

## 5. Self-Check Exercises (with Solutions)
1. *"If he had taken the morning bus, he ___ in the exam hall right now."* → **would be** (Mixed conditional).
2. Past participle of *swim*? → **swum**.`,
    keyEquations: [
      { label: 'Third Conditional', expression: '\\text{If } + \\text{had} + V_3,\\; \\text{would have} + V_3' },
      { label: 'Mandative Subjunctive', expression: '\\text{demand/insist that } S + V_{\\text{bare}}' },
    ],
    examTips: [
      'Check time adverbs first: *yesterday/ago* → simple past; *since/yet* → present perfect; *by Friday* → future perfect.',
    ],
  },

  'gst111-t07': {
    estimatedMinutes: 35,
    objectives: [
      'Convert active sentences into passive voice faithfully across all tenses and modals.',
      'Differentiate key modal nuances (*must not* vs *need not*, *must have* vs *cannot have*).',
      'Identify indicative, imperative, and subjunctive moods in academic texts.',
    ],
    fullNoteMarkdown: `## 1. Active → Passive Voice Formula
Only **transitive verbs** (verbs with a direct object) passivize cleanly. Promote the object to subject and insert the matching form of **BE + Past Participle ($V_3$)**:

| Active Tense | Active Example | Passive Equivalent |
| :--- | :--- | :--- |
| Simple Present | Examiners **mark** scripts. | Scripts **are marked** by examiners. |
| Simple Past | Tech **calibrated** the gauge. | The gauge **was calibrated** by the tech. |
| Present Continuous | Senate **is reviewing** the syllabus. | The syllabus **is being reviewed** by senate. |
| Past Continuous | Crew **was painting** the hall. | The hall **was being painted** by the crew. |
| Present Perfect | Panel **has approved** our plan. | Our plan **has been approved** by the panel. |
| Past Perfect | Fire **had destroyed** the annex. | The annex **had been destroyed** by fire. |
| Future Simple | Dean **will sign** transcripts. | Transcripts **will be signed** by the dean. |
| Future Perfect | They **will have built** it. | It **will have been built**. |
| Modal | You **must submit** the essay. | The essay **must be submitted**. |

*Note:* Scientific **Methods** sections often use **agentless passives** (*"The mixture was heated to 80 °C"*) to spotlight procedure over the experimenter.

## 2. High-Frequency Modal Contrasts
| Modal Expression | Exact Meaning | Example |
| :--- | :--- | :--- |
| **must not** | Strict **prohibition** | *You **must not** smoke near solvents.* |
| **need not / don’t have to** | **No obligation** (optional) | *Admission is free; you **need not** pay.* |
| **must have + $V_3$** | Strong **past deduction** (certain) | *Lights are off; everyone **must have** left.* |
| **cannot/couldn’t have + $V_3$** | **Past impossibility** | *She **cannot have** taken it — she was away!* |
| **should/ought to have + $V_3$** | Unfulfilled past advice/duty | *You **ought to have** backed up your thesis.* |
| **used to + base** | Discontinued past habit | *Villagers **used to** cross that bridge.* |
| **may** (formal) | Polite permission | ***May** I borrow your dictionary?* |
| **shall** (1st person) | Polite offer / suggestion | ***Shall** we begin the seminar?* |

## 3. Grammar Rules for Modals
- Central modals (*can, could, may, might, shall, should, will, would, must*) **never** take *-s* (*he must*, never *he musts*).
- Never stack two central modals (*will can* ❌ → *will be able to* ✅; *might must* ❌ → *might have to* ✅).

## 4. Common Mistakes & Exam Traps
1. **Equating *must not* and *need not*:** *Must not* = forbidden; *need not* = optional!
2. **Passivizing intransitive verbs:** Verbs like *arrive, occur, happen, sleep* never take a passive (*"was occurred"* is always wrong).

## 5. Self-Check Exercises (with Solutions)
1. Passivize: *"The committee gave her a prize."* → *"She **was given** a prize by the committee."* (or *"A prize was given to her..."*).
2. Choose modal: *"The lab is locked and dark; everyone ___ have left."* → **must**.`,
    keyEquations: [
      { label: 'Passive Voice Formula', expression: '\\text{Object} + \\text{BE}_{(\\text{active tense})} + V_3 \\;(+\\text{ by Agent})' },
    ],
    examTips: [
      'Continuous passives always include **being** (*is being reviewed*); perfect passives always include **been** (*has been approved*).',
    ],
  },
};
