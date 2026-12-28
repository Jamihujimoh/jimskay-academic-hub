import type { Difficulty, Question } from '../../../types/academic';
import {
  addUniqueQ,
  buildOptions,
  makeCourseMcq,
  makeCourseTF,
  pick,
  type CourseCtx,
} from '../shared';

function pushUntil(ctx: CourseCtx, target: number, make: (k: number) => Question): Question[] {
  const out: Question[] = [];
  let k = 0;
  while (out.length < target && k < target * 14) {
    addUniqueQ(ctx, out, make(k));
    k++;
  }
  return out;
}

// =========================================================================
// Topic 8: Pronoun Reference, Case & Determiners
// =========================================================================
const PRONOUN_CASE_ITEMS: Array<{ stem: string; ans: string; dis: string[]; rule: string }> = [
  { stem: 'Between you and ___, the second draft reads far better.', ans: 'me', dis: ['I', 'myself', 'mine'], rule: 'Prepositions like *between* always govern the **objective case** (*me*, not *I*).' },
  { stem: 'The lecturer praised Adeola and ___ for clear formatting.', ans: 'him', dis: ['he', 'himself', 'his'], rule: 'As part of the direct object of *praised*, use objective **him**.' },
  { stem: 'She runs faster than ___ (does).', ans: 'he', dis: ['him', 'himself', 'his'], rule: 'Expanding the elliptical clause (*than he does*) reveals subject case **he**.' },
  { stem: 'Everyone must bring ___ own examination docket.', ans: 'his or her', dis: ['their own', 'our', 'its'], rule: 'Traditional formal concord pairs singular indefinite *everyone* with singular **his or her** (or rephrase in the plural).' },
  { stem: 'The award went to ___ solved the proof first.', ans: 'whoever', dis: ['whomever', 'whom', 'whose'], rule: 'Inside its own noun clause (*___ solved the proof*), it is the **subject** → **whoever**.' },
  { stem: 'To ___ did the registrar address the circular?', ans: 'whom', dis: ['who', 'whose', 'which'], rule: 'Object of preposition *to* → objective **whom**.' },
  { stem: 'The panel debated ___ proposing the amendment first.', ans: 'his', dis: ['him', 'he', 'himself'], rule: 'Gerunds (*proposing*) formally take a **possessive determiner** (*his proposing*, not *him proposing*).' },
  { stem: 'It was ___ who alerted the security desk.', ans: 'they', dis: ['them', 'themselves', 'their'], rule: 'In formal standard English, linking verb *was* takes the **nominative complement** (*they*).' },
  { stem: 'The cat licked ___ paws after crossing the courtyard.', ans: 'its', dis: ['it’s', 'its’', 'their'], rule: '**Its** (no apostrophe) is possessive; **it’s** contracts *it is / it has*.' },
  { stem: 'We students designed the robot ___ without outside funding.', ans: 'ourselves', dis: ['ourself', 'us', 'theirselves'], rule: 'Plural reflexive/emphatic form for *we* is **ourselves** (*ourself* and *theirselves* are non-standard).' },
  { stem: 'There is ___ water left in the reagent bottle, so handle it sparingly.', ans: 'little', dis: ['a few', 'few', 'many'], rule: '*Water* is uncountable; **little** stresses scarcity (*a little* means some).' },
  { stem: '___ students attended the early tutorial, so the lecturer cancelled it.', ans: 'Few', dis: ['Little', 'A little', 'Much'], rule: '*Students* is countable plural; **few** means *hardly any*.' },
  { stem: 'Luckily, we still have ___ time to proofread our essay.', ans: 'a little', dis: ['little', 'a few', 'many'], rule: '**A little** with uncountable *time* conveys a positive, sufficient amount.' },
  { stem: 'Could you lend me ___ euro coin for the locker?', ans: 'a', dis: ['an', 'some', 'many'], rule: '*Euro* starts with the consonant glide **/j/** (*yoo-*), so use **a**, not *an*.' },
  { stem: 'She completed the diploma in ___ hour and a half.', ans: 'an', dis: ['a', 'one', 'the'], rule: 'Initial **h** in *hour* is silent, so it starts with a vowel sound → **an hour**.' },
  { stem: 'He enrolled at ___ university renowned for engineering research.', ans: 'a', dis: ['an', 'the', 'any'], rule: '*University* opens with the consonant sound **/j/**, requiring **a**.' },
];

export function buildTopic08Pronouns(ctx: CourseCtx, target: number): Question[] {
  const leads = ['Select the grammatically accurate choice', 'Complete this sentence in formal English', 'Choose the standard pronoun or determiner', 'Apply formal case and determiner rules', 'Identify the best completion', 'Choose the correct form', 'Pick the option suited to academic prose', 'Test your knowledge of pronoun case'];
  return pushUntil(ctx, target, (k) => {
    const mode = k % 3;
    if (mode < 2) {
      const p = pick(PRONOUN_CASE_ITEMS, k);
      const qIdx = Math.floor(k / PRONOUN_CASE_ITEMS.length);
      return makeCourseMcq(ctx, {
        subtopic: 'Pronoun Case & Determiners',
        difficulty: 'intermediate',
        stem: `${pick(leads, qIdx)}: *"${p.stem}"*`,
        options: buildOptions(p.ans, p.dis, ctx.rng),
        correctAnswer: p.ans,
        explanation: p.rule,
      });
    }
    const tf: Array<[string, boolean, string]> = [
      ['An **ambiguous pronoun reference** occurs when a pronoun like *it* or *they* could point to two different nouns.', true, 'Example: *When Ade met Musa, he smiled* — it is unclear who *he* refers to.'],
      ['The contraction *it’s* is the correct possessive determiner in *"The dog wagged it’s tail."*', false, 'Possessive is **its** (no apostrophe).'],
      ['Use *whose* only for human beings; *of which* is always banned for objects.', false, '*Whose* is widely accepted for inanimate nouns in natural English (*the car whose brakes failed*).'],
      ['*Each other* traditionally denotes two entities, while *one another* denotes three or more.', true, 'Modern usage overlaps, though formal examiners still distinguish the pair.'],
      ['The reflexive pronoun *myself* is an elegant formal substitute for *me* in *"Contact myself tomorrow."*', false, 'Use *me* as a simple object; reserve *myself* for reflexive or emphatic roles.'],
      ['Use *fewer* with countable plural nouns (*fewer errors*) and *less* with uncountable nouns (*less noise*).', true, 'Example: *fewer citations, less ambiguity*.'],
      ['*Whose* and *who’s* are homophones with identical grammatical functions.', false, '*Whose* = possessive; *who’s* = *who is / who has*.'],
      ['Non-restrictive relative clauses take **which** (not *that*) and are set off by commas.', true, 'Example: *OAU, which sits in Ile-Ife, opened in 1962.*'],
      ['*Every* and *each* are followed by singular countable nouns.', true, 'Write *every student*, not *every students*.'],
      ['The definite article *the* is omitted before plural nouns speaking in general (*Engineers solve problems.*).', true, 'Zero article expresses generic reference with plural and uncountable nouns.'],
    ];
    const [stmt, isTrue, exp] = pick(tf, k);
    const qIdx = Math.floor(k / tf.length);
    const tags = ['Usage check', 'Pronoun rule', 'Determiner test', 'Academic English check', 'Reference clarity', 'Grammar principle', 'Standard prose rule', 'Editing principle'];
    return makeCourseTF(ctx, {
      subtopic: 'Reference Clarity & Articles',
      difficulty: 'intermediate',
      stem: qIdx === 0 ? stmt : `${pick(tags, qIdx)}: ${stmt.charAt(0).toLowerCase()}${stmt.slice(1)}`,
      isTrue,
      explanation: exp,
    });
  });
}

// =========================================================================
// Topic 9: Phrases, Clauses & Sentence Structure
// =========================================================================
const CLAUSE_BANK: Array<{ sent: string; label: string; exp: string }> = [
  { sent: '**After the storm subsided**, the crew inspected the bridge.', label: 'Adverbial clause of time', exp: 'Introduced by *after*, it modifies the verb *inspected* by answering *when?*' },
  { sent: 'We cancelled the field trip **because the road flooded**.', label: 'Adverbial clause of reason', exp: 'Answers *why?* the trip was cancelled.' },
  { sent: '**Although the data were noisy**, the trend remained clear.', label: 'Adverbial clause of concession', exp: '*Although* introduces a contrasting concession.' },
  { sent: 'He spoke louder **so that everyone could hear**.', label: 'Adverbial clause of purpose', exp: '*So that* expresses intended outcome/purpose.' },
  { sent: 'You will pass **provided that you revise daily**.', label: 'Adverbial clause of condition', exp: '*Provided that* sets a stipulation/condition.' },
  { sent: 'The textbook **that you recommended** is out of print.', label: 'Defining (restrictive) relative clause', exp: 'Essential to identify *which* textbook; takes no commas.' },
  { sent: 'Lagos, **which is Nigeria’s commercial hub**, grows rapidly.', label: 'Non-defining relative clause', exp: 'Adds extra information inside commas; cannot use *that*.' },
  { sent: '**What the committee decided** surprised the faculty.', label: 'Noun clause (subject)', exp: 'The entire finite clause acts as the subject of *surprised*.' },
  { sent: 'The dean announced **that exams would begin next Monday**.', label: 'Noun clause (direct object)', exp: 'Answers *what?* after transitive verb *announced*.' },
  { sent: 'The girl **with the red satchel** won the debate.', label: 'Prepositional phrase (adjectival)', exp: 'Has no finite verb and postmodifies the noun *girl*.' },
  { sent: '**Running across the quadrangle**, she dropped her notes.', label: 'Participial phrase', exp: 'Begins with present participle *running* and modifies *she*.' },
  { sent: 'His goal, **to publish two papers**, motivated him nightly.', label: 'Infinitive phrase (appositive)', exp: 'Begins with *to + base verb* renaming *his goal*.' },
];

const SENT_TYPES: Array<{ sent: string; type: string; exp: string }> = [
  { sent: 'The library opens at eight o’clock every weekday.', type: 'Simple sentence', exp: 'One independent clause only.' },
  { sent: 'The rain began early, and the match was postponed.', type: 'Compound sentence', exp: 'Two independent clauses linked by coordinating conjunction *and*.' },
  { sent: 'She finished her essay before the electricity went off.', type: 'Complex sentence', exp: 'One main clause plus one subordinate adverbial clause (*before...*).' },
  { sent: 'Because the lab flooded, the practical was moved, and students submitted online.', type: 'Compound-complex sentence', exp: 'One subordinate clause (*Because...*) plus two coordinated main clauses.' },
  { sent: 'Submit your lab notebook to the coordinator immediately.', type: 'Imperative sentence', exp: 'Gives a direct command/instruction (understood subject *you*).' },
  { sent: 'Have you verified the citations in your bibliography?', type: 'Interrogative sentence', exp: 'Asks a direct question ending with a question mark.' },
  { sent: 'What a remarkably lucid presentation that was!', type: 'Exclamatory sentence', exp: 'Expresses strong emotion or admiration.' },
  { sent: 'When the bell finally rang in the examination hall.', type: 'Sentence fragment (incomplete)', exp: 'A subordinate clause left standing alone lacks a main clause.' },
  { sent: 'The slides were clear the students took thorough notes.', type: 'Run-on (fused) sentence', exp: 'Two independent clauses joined with no punctuation or conjunction.' },
  { sent: 'He finished the test early, he left the hall quietly.', type: 'Comma splice', exp: 'Two independent clauses incorrectly joined by a comma alone.' },
];

const DANGLING_MODIFIERS: Array<{ bad: string; good: string; exp: string }> = [
  { bad: 'Walking through the campus, the tall trees looked majestic.', good: 'Walking through the campus, I thought the tall trees looked majestic.', exp: 'Trees cannot walk; the subject right after the opening participial phrase must perform the walking.' },
  { bad: 'To improve your grades, essays should be proofread twice.', good: 'To improve your grades, you should proofread essays twice.', exp: '*Essays* cannot have grades; supply the logical agent *you*.' },
  { bad: 'Exhausted after the lab, the bed felt wonderfully soft.', good: 'Exhausted after the lab, she found the bed wonderfully soft.', exp: 'Beds cannot feel exhausted; pair the modifier with *she*.' },
  { bad: 'After reading the instructions, the experiment succeeded smoothly.', good: 'After reading the instructions, the students completed the experiment smoothly.', exp: 'Experiments do not read instructions.' },
  { bad: 'Covered in dust, the librarian cleaned the old manuscripts.', good: 'The librarian cleaned the old manuscripts, which were covered in dust.', exp: 'Place *covered in dust* next to *manuscripts*, not *librarian*.' },
];

export function buildTopic09Clauses(ctx: CourseCtx, target: number): Question[] {
  const leads = ['Identify the bold structure', 'Classify the highlighted unit', 'In grammatical analysis, name the bold part', 'Determine the exact syntactic label', 'Parse this sentence carefully', 'Name the bold constituent'];
  return pushUntil(ctx, target, (k) => {
    const mode = k % 3;
    if (mode === 0) {
      const c = pick(CLAUSE_BANK, k);
      const qIdx = Math.floor(k / CLAUSE_BANK.length);
      const pool = CLAUSE_BANK.map((x) => x.label).filter((l) => l !== c.label);
      return makeCourseMcq(ctx, {
        subtopic: 'Phrases & Subordinate Clauses',
        difficulty: 'advanced',
        stem: `${pick(leads, qIdx)} in: *"${c.sent}"*`,
        options: buildOptions(c.label, [pool[qIdx % pool.length], pool[(qIdx + 3) % pool.length], pool[(qIdx + 6) % pool.length]], ctx.rng),
        correctAnswer: c.label,
        explanation: c.exp,
      });
    }
    if (mode === 1) {
      const s = pick(SENT_TYPES, k);
      const qIdx = Math.floor(k / SENT_TYPES.length);
      const all = SENT_TYPES.map((x) => x.type).filter((t) => t !== s.type);
      const qs = ['Classify this sentence structurally or functionally', 'Which label accurately describes this line', 'Identify the sentence category or fault below', 'In GST 111 syntax, what is the exact classification of', 'Determine the structural/error type of'];
      return makeCourseMcq(ctx, {
        subtopic: 'Sentence Types & Structural Faults',
        difficulty: 'intermediate',
        stem: `${pick(qs, qIdx)}: *"${s.sent}"*`,
        options: buildOptions(s.type, [all[qIdx % all.length], all[(qIdx + 2) % all.length], all[(qIdx + 5) % all.length]], ctx.rng),
        correctAnswer: s.type,
        explanation: s.exp,
      });
    }
    const dm = pick(DANGLING_MODIFIERS, k);
    const qIdx = Math.floor(k / DANGLING_MODIFIERS.length);
    const others = DANGLING_MODIFIERS.filter((x) => x.bad !== dm.bad).map((x) => x.bad);
    const ask = ['Which revision **eliminates the dangling modifier** in', 'Select the **correctly attached** rewrite of', 'Fix the misplaced/dangling modifier in', 'Choose the clearest grammatical correction for', 'Which sentence repairs the modifier error in'];
    return makeCourseMcq(ctx, {
      subtopic: 'Dangling & Misplaced Modifiers',
      difficulty: 'advanced',
      stem: `${pick(ask, qIdx)}: *"${dm.bad}"*`,
      options: buildOptions(dm.good, [dm.bad, others[qIdx % others.length], others[(qIdx + 1) % others.length]], ctx.rng),
      correctAnswer: dm.good,
      explanation: dm.exp,
    });
  });
}

// =========================================================================
// Topic 10: Direct & Reported (Indirect) Speech
// =========================================================================
const SPEECH_SPEAKERS = ['The lecturer', 'Ada', 'The dean', 'Dr. Ogunleye', 'Musa', 'The librarian', 'Prof. Okafor', 'The coordinator'];
const SPEECH_TEMPLATES: Array<{ direct: string; indirect: string; shift: string }> = [
  { direct: '"I **am revising** the syllabus now."', indirect: 'that {S} **was revising** the syllabus then.', shift: 'Present Continuous → Past Continuous; *now* → *then*.' },
  { direct: '"We **submitted** the essay yesterday."', indirect: 'that they **had submitted** the essay the previous day.', shift: 'Simple Past → Past Perfect; *yesterday* → *the previous day*.' },
  { direct: '"I **will publish** the results tomorrow."', indirect: 'that {S} **would publish** the results the following day.', shift: '*will* → *would*; *tomorrow* → *the following day*.' },
  { direct: '"I **have completed** my project here."', indirect: 'that {S} **had completed** {P} project there.', shift: 'Present Perfect → Past Perfect; *here* → *there*.' },
  { direct: '"You **must wear** lab coats today."', indirect: 'that students **had to wear** lab coats that day.', shift: '*must* (obligation) → *had to*; *today* → *that day*.' },
  { direct: '"The sun **rises** in the east."', indirect: 'that the sun **rises** in the east.', shift: 'Universal/scientific truths **do NOT backshift**.' },
  { direct: '"Where **did** you leave the draft?"', indirect: 'where I **had left** the draft.', shift: 'Reported WH-questions drop inversion (*had left*) and end with a full stop.' },
  { direct: '"**Did** you proofread your abstract?"', indirect: '**if/whether** I **had proofread** my abstract.', shift: 'Reported yes/no questions insert *if/whether* and restore statement word order.' },
  { direct: '"**Close** your booklets immediately."', indirect: 'them **to close** their booklets immediately.', shift: 'Reported commands take an infinitive (**to + base verb**).' },
  { direct: '"**Do not plagiarize** online sources."', indirect: 'students **not to plagiarize** online sources.', shift: 'Negative commands become **not to + base verb**.' },
];

export function buildTopic10Speech(ctx: CourseCtx, target: number): Question[] {
  return pushUntil(ctx, target, (k) => {
    const sp = pick(SPEECH_SPEAKERS, k);
    const tpl = pick(SPEECH_TEMPLATES, Math.floor(k / SPEECH_SPEAKERS.length));
    const isFem = sp === 'Ada';
    const subj = isFem ? 'she' : 'he';
    const poss = isFem ? 'her' : 'his';
    const verb = tpl.direct.includes('?') ? 'asked' : tpl.direct.includes('Close') || tpl.direct.includes('Do not') ? 'ordered' : 'said';
    const answer = `${sp} ${verb} ${tpl.indirect.replace('{S}', subj).replace('{P}', poss)}`;

    const w1 = answer.replace('was revising', 'is revising').replace('had submitted', 'submitted').replace('would publish', 'will publish').replace('had completed', 'has completed').replace('had to wear', 'musts wear').replace('rises', 'rose').replace('had left', 'did I leave').replace('had proofread', 'did I proofread').replace('to close', 'close').replace('not to plagiarize', 'to not plagiarized');
    const w2 = `${sp} ${verb} ${tpl.direct.replace(/"/g, '')}`;
    const w3 = answer.replace('the previous day', 'yesterday').replace('the following day', 'tomorrow').replace('that day', 'today').replace('then.', 'now.').replace('there.', 'here.').replace('if/whether', 'did').replace('rises', 'had risen').replace('not to plagiarize', 'do not plagiarize').replace('to close', 'closing').replace('was revising', 'were revising');

    const dist = [w1, w2, w3].map((x) => (x === answer ? `${sp} told ${tpl.direct}` : x));
    const uniqueDist = [...new Set(dist)].filter((x) => x !== answer);
    while (uniqueDist.length < 3) uniqueDist.push(`${sp} stated: ${tpl.direct.replace(/\*\*/g, '')} [${uniqueDist.length === 0 ? 'direct quote' : 'unshifted'}]`.replace(/\s*\[[^\]]+\]/, uniqueDist.length === 0 ? ' (unshifted)' : ' — incorrect'));

    return makeCourseMcq(ctx, {
      subtopic: 'Direct to Indirect Conversion',
      difficulty: 'intermediate',
      stem: `Convert accurately into **reported (indirect) speech**: ${sp} ${verb}, ${tpl.direct}`,
      options: buildOptions(answer, uniqueDist.slice(0, 3), ctx.rng),
      correctAnswer: answer,
      explanation: tpl.shift,
    });
  });
}

// =========================================================================
// Topic 11: Punctuation & Mechanics of Writing
// =========================================================================
const PUNCT_ITEMS: Array<{ sub: string; stem: string; ans: string; dis: string[]; exp: string }> = [
  { sub: 'Semicolon', stem: 'Which punctuation mark correctly joins two closely related **independent clauses** without a coordinating conjunction?', ans: 'Semicolon (;)', dis: ['Comma (,)', 'Colon (:)', 'Hyphen (-)'], exp: 'Joining independent clauses with a comma alone creates a **comma splice**; use a **semicolon**.' },
  { sub: 'Colon', stem: 'Choose the best punctuation: *"The experiment required three items ___ a beaker, a thermometer, and a stopwatch."*', ans: 'colon (:)', dis: ['semicolon (;)', 'comma (,)', 'apostrophe (’)'], exp: 'A complete introductory clause before an itemized list takes a **colon**.' },
  { sub: 'Apostrophe (Plural Possessive)', stem: 'Which possessive form correctly indicates **a lounge shared by all students**?', ans: 'the students’ lounge', dis: ['the student’s lounge', 'the students’s lounge', 'the student lounge’s'], exp: 'Plural nouns ending in *-s* take only a trailing apostrophe (**students’**).' },
  { sub: 'Apostrophe (Irregular Plural)', stem: 'Select the correct possessive form referring to **books belonging to the children**:', ans: 'the children’s books', dis: ['the childrens’ books', 'the childrens books', 'the child’s books'], exp: 'Irregular plurals not ending in *-s* (*children, men, women*) take **’s**.' },
  { sub: 'Hyphen vs Dash', stem: 'Select the properly hyphenated compound modifier before a noun:', ans: 'a well-written literature review', dis: ['a well written literature review', 'a well-written-literature review', 'a literature review that is well-written'], exp: 'Hyphenate compound adjectives **before** the noun (*well-written review*), not usually after (*review is well written*).' },
  { sub: 'Oxford / Serial Comma', stem: 'Which sentence eliminates ambiguity in a three-item dedication?', ans: 'I dedicate this book to my parents, Ada, and Musa.', dis: ['I dedicate this book to my parents, Ada and Musa.', 'I dedicate this book to my parents; Ada and Musa.', 'I dedicate this book to my parents: Ada, and Musa.'], exp: 'Without the serial comma, *Ada and Musa* can look like an appositive naming the parents.' },
  { sub: 'Quotation Marks & Terminal Stop', stem: 'In British academic punctuation, where does a full stop go when quoting a single phrase at the end of a sentence?', ans: 'Outside the closing quotation mark (unless it belongs to the quote)', dis: ['Always doubled inside and outside', 'Always replaced by a semicolon', 'Before the opening quotation mark'], exp: 'Logical (BrE) punctuation places sentence-level stops outside partial quotes.' },
  { sub: 'Parentheses vs Brackets', stem: 'Which mark encloses editorial clarifications or *[sic]* inserted **inside** someone else’s direct quotation?', ans: 'Square brackets ([ ])', dis: ['Round parentheses (( ))', 'Forward slashes (/ /)', 'Ellipsis points (...)'], exp: 'Square brackets distinguish the **editor’s** insertion from the original author’s words.' },
  { sub: 'Ellipsis', stem: 'What do **three spaced dots (...)** signify inside a quoted academic paragraph?', ans: 'Words have been intentionally omitted from the original source', dis: ['The author made a spelling error', 'A new chapter is starting', 'The quotation is fabricated'], exp: 'An ellipsis trims irrelevant text without distorting meaning.' },
  { sub: 'Capitalization', stem: 'Which option follows proper **academic capitalization**?', ans: 'I study English and chemistry at the University of Lagos.', dis: ['I study english and Chemistry at the university of lagos.', 'I Study English And Chemistry At The University of Lagos.', 'I study english and chemistry at the University Of Lagos.'], exp: 'Languages/nationalities (*English*) and full proper institution names take capitals; ordinary school subjects (*chemistry*) stay lowercase.' },
];

export function buildTopic11Punctuation(ctx: CourseCtx, target: number): Question[] {
  const frames = ['In formal academic writing', 'Under standard editing conventions', 'When proofreading a term paper', 'According to GST 111 mechanics', 'In university prose', 'For clear scholarly punctuation', 'In standard BrE style'];
  return pushUntil(ctx, target, (k) => {
    const mode = k % 3;
    if (mode < 2) {
      const p = pick(PUNCT_ITEMS, k);
      const qIdx = Math.floor(k / PUNCT_ITEMS.length);
      return makeCourseMcq(ctx, {
        subtopic: p.sub,
        difficulty: 'intermediate',
        stem: qIdx === 0 ? p.stem : `${pick(frames, qIdx)}: ${p.stem.charAt(0).toLowerCase()}${p.stem.slice(1)}`,
        options: buildOptions(p.ans, p.dis, ctx.rng),
        correctAnswer: p.ans,
        explanation: p.exp,
      });
    }
    const tf: Array<[string, boolean, string]> = [
      ['Writing *"The committee met; however, no vote occurred"* punctuates the conjunctive adverb *however* correctly.', true, 'A semicolon precedes *however* and a comma follows it when linking two main clauses.'],
      ['A comma alone between two complete sentences is called a **comma splice** and is considered an error in formal prose.', true, 'Repair with a full stop, semicolon, or comma + coordinating conjunction.'],
      ['A colon may properly separate a verb from its direct object, as in *"My hobbies are: reading and cycling."*', false, 'Do not place a colon right after a verb (*are*) or preposition (*such as*).'],
      ['The term *[sic]* inside a quotation signals that an error appeared in the original source rather than being introduced by the writer.', true, 'Latin *sic* means *thus/so written*.'],
      ['An em-dash (—) and a hyphen (-) perform identical grammatical jobs in every sentence.', false, 'Hyphens join compound words (*up-to-date*); em-dashes set off parenthetical breaks or emphasis.'],
      ['Possessive pronouns (*hers, yours, ours, theirs, its*) never take apostrophes.', true, 'Apostrophes mark contractions or noun possessives, never standard possessive pronouns.'],
      ['In standard English, exclamation marks should appear frequently throughout scholarly research reports.', false, 'Academic prose reserves exclamation marks for direct quotations, preferring measured tone.'],
      ['Two hyphens joined together often substitute for an em-dash only in plain unformatted typing.', true, 'In typeset academic papers, use a proper en-dash (–) for ranges and em-dash (—) for breaks.'],
      ['An en-dash (–) marks inclusive numeric ranges such as *pages 12–28*.', true, 'It reads naturally as *to* or *through*.'],
      ['Every word inside a sentence needs capitalization whenever it feels important to the writer.', false, 'Over-capitalization violates orthography; capitalize proper nouns and sentence starts only.'],
    ];
    const [stmt, isTrue, exp] = pick(tf, k);
    const qIdx = Math.floor(k / tf.length);
    return makeCourseTF(ctx, {
      subtopic: 'Mechanics & Style',
      difficulty: 'intermediate',
      stem: qIdx === 0 ? stmt : `${pick(frames, qIdx)}: ${stmt.charAt(0).toLowerCase()}${stmt.slice(1)}`,
      isTrue,
      explanation: exp,
    });
  });
}

// =========================================================================
// Topic 12: Vocabulary Development, Word Formation & Registers
// =========================================================================
const AFFIX_BANK: Array<{ word: string; root: string; affix: string; process: string; meaning: string }> = [
  { word: 'unbelievable', root: 'believe', affix: 'un- / -able', process: 'Derivation (prefix + suffix)', meaning: 'not capable of being believed' },
  { word: 'smog', root: 'smoke + fog', affix: 'blend', process: 'Blending (portmanteau)', meaning: 'smoke-laden fog' },
  { word: 'brunch', root: 'breakfast + lunch', affix: 'blend', process: 'Blending (portmanteau)', meaning: 'late-morning combined meal' },
  { word: 'exam', root: 'examination', affix: 'clip', process: 'Clipping', meaning: 'shortened form of *examination*' },
  { word: 'lab', root: 'laboratory', affix: 'clip', process: 'Clipping', meaning: 'shortened form of *laboratory*' },
  { word: 'UNESCO', root: 'United Nations Educational, Scientific and Cultural Organization', affix: 'acronym', process: 'Acronymy (pronounced as a word)', meaning: 'international UN agency' },
  { word: 'PDF', root: 'Portable Document Format', affix: 'initialism', process: 'Initialism (letter by letter)', meaning: 'document file standard' },
  { word: 'edit', root: 'editor', affix: 'back-formation', process: 'Back-formation', meaning: 'verb coined by dropping *-or*' },
  { word: 'blackboard', root: 'black + board', affix: 'compound', process: 'Compounding', meaning: 'dark writing surface' },
  { word: 'Google (verb)', root: 'Google (noun)', affix: 'zero-derivation', process: 'Conversion (functional shift)', meaning: 'noun used directly as a verb without affix' },
  { word: 'anti-inflammatory', root: 'inflame', affix: 'anti-', process: 'Prefixation (against)', meaning: 'acting against inflammation' },
  { word: 'postgraduate', root: 'graduate', affix: 'post-', process: 'Prefixation (after)', meaning: 'study after a first degree' },
  { word: 'misinterpret', root: 'interpret', affix: 'mis-', process: 'Prefixation (wrongly)', meaning: 'to interpret inaccurately' },
  { word: 'malfunction', root: 'function', affix: 'mal-', process: 'Prefixation (badly)', meaning: 'failure to function properly' },
  { word: 'subterranean', root: 'terra', affix: 'sub-', process: 'Prefixation (under)', meaning: 'existing beneath the earth' },
];

const REGISTER_BANK: Array<{ domain: string; terms: string; wrong: string[] }> = [
  { domain: 'Legal (Courtroom)', terms: 'plaintiff, affidavit, subpoena, verdict', wrong: ['photosynthesis, xylem', 'torque, piston', 'ledger, dividend'] },
  { domain: 'Medical / Clinical', terms: 'diagnosis, prognosis, biopsy, triage', wrong: ['stanza, metaphor', 'quorum, adjournment', 'depreciation, tariff'] },
  { domain: 'Journalism / Publishing', terms: 'byline, editorial, masthead, deadline', wrong: ['catalyst, titration', 'litigation, bail', 'syllogism, axiom'] },
  { domain: 'Finance / Banking', terms: 'collateral, dividend, overdraft, amortization', wrong: ['sonnet, hyperbole', 'plaintiff, statute', 'alveoli, synapse'] },
  { domain: 'Parliamentary / Committee', terms: 'quorum, motion, addendum, adjournment', wrong: ['isotope, molarity', 'metaphor, irony', 'suture, pulse'] },
  { domain: 'Engineering / Manufacturing', terms: 'tolerance, fatigue, blueprint, calibration', wrong: ['stanza, rhyme', 'litigant, writ', 'bursary, tuition'] },
  { domain: 'Literary Criticism', terms: 'protagonist, denouement, allegory, motif', wrong: ['dividend, invoice', 'biopsy, dosage', 'tribunal, counsel'] },
  { domain: 'Scientific / Chemistry', terms: 'reagent, titration, precipitate, catalyst', wrong: ['quorum, minutes', 'editorial, scoop', 'bail, appellant'] },
];

export function buildTopic12Vocabulary(ctx: CourseCtx, target: number): Question[] {
  const wfPool = ['Blending (portmanteau)', 'Clipping', 'Acronymy (pronounced as a word)', 'Initialism (letter by letter)', 'Back-formation', 'Compounding', 'Conversion (functional shift)', 'Derivation (prefix + suffix)', 'Prefixation (against)', 'Prefixation (after)', 'Prefixation (wrongly)', 'Prefixation (badly)', 'Prefixation (under)'];
  const leads = ['Identify the **word-formation process** producing', 'How was the word/form', 'In English morphology, classify the formation of', 'Which morphological process explains', 'Classify the lexical origin of'];
  return pushUntil(ctx, target, (k) => {
    const mode = k % 3;
    if (mode === 0) {
      const a = pick(AFFIX_BANK, k);
      const qIdx = Math.floor(k / AFFIX_BANK.length);
      const dis = wfPool.filter((p) => p !== a.process);
      return makeCourseMcq(ctx, {
        subtopic: 'Word Formation Processes',
        difficulty: 'intermediate',
        stem: `${pick(leads, qIdx)}: **${a.word}** (from *${a.root}*)?`,
        options: buildOptions(a.process, [dis[qIdx % dis.length], dis[(qIdx + 3) % dis.length], dis[(qIdx + 6) % dis.length]], ctx.rng),
        correctAnswer: a.process,
        explanation: `*${a.word}* (${a.meaning}) illustrates **${a.process}**.`,
      });
    }
    if (mode === 1) {
      const r = pick(REGISTER_BANK, k);
      const qIdx = Math.floor(k / REGISTER_BANK.length);
      const stems = [
        `Which group of technical terms belongs strictly to the **${r.domain}** register?`,
        `Select the lexical set characteristic of **${r.domain}** discourse.`,
        `In **${r.domain}** English, which four terms belong together?`,
        `Identify the register-consistent vocabulary for **${r.domain}**.`,
      ];
      return makeCourseMcq(ctx, {
        subtopic: 'Registers & Technical Diction',
        difficulty: 'beginner',
        stem: pick(stems, qIdx),
        options: buildOptions(r.terms, r.wrong, ctx.rng),
        correctAnswer: r.terms,
        explanation: `Register refers to specialized vocabulary shaped by field/context; **${r.terms}** belong to **${r.domain}**.`,
      });
    }
    const roots: Array<{ root: string; gloss: string; ex: string }> = [
      { root: 'bene-', gloss: 'good / well', ex: 'beneficial, benevolent' },
      { root: 'mal-', gloss: 'bad / harmful', ex: 'malpractice, malevolent' },
      { root: 'chron-', gloss: 'time', ex: 'chronology, synchronize' },
      { root: 'bio-', gloss: 'life', ex: 'biography, biosphere' },
      { root: 'poly-', gloss: 'many', ex: 'polygon, polyglot' },
      { root: 'mono-', gloss: 'one / single', ex: 'monologue, monopoly' },
      { root: 'auto-', gloss: 'self', ex: 'autonomy, autobiography' },
      { root: 'phob-', gloss: 'fear', ex: 'claustrophobia, xenophobia' },
      { root: 'tele-', gloss: 'distant / far', ex: 'telescope, telemetry' },
      { root: 'cred-', gloss: 'believe / trust', ex: 'credible, incredulous' },
      { root: 'dict-', gloss: 'say / speak', ex: 'contradict, dictate' },
      { root: 'scrib/script-', gloss: 'write', ex: 'manuscript, transcribe' },
    ];
    const rt = pick(roots, k);
    const qIdx = Math.floor(k / roots.length);
    const wrongGloss = roots.filter((x) => x.root !== rt.root).map((x) => x.gloss);
    return makeCourseMcq(ctx, {
      subtopic: 'Greek & Latin Roots',
      difficulty: 'beginner',
      stem: `What is the core meaning of the Greek/Latin root **${rt.root}** (as seen in *${rt.ex}*)?`,
      options: buildOptions(rt.gloss, [wrongGloss[qIdx % wrongGloss.length], wrongGloss[(qIdx + 3) % wrongGloss.length], wrongGloss[(qIdx + 6) % wrongGloss.length]], ctx.rng),
      correctAnswer: rt.gloss,
      explanation: `Knowing the root **${rt.root}** (*${rt.gloss}*) unlocks unfamiliar academic words like *${rt.ex}*.`,
    });
  });
}

// =========================================================================
// Topic 13: Synonyms, Antonyms, Homonyms & Collocations
// =========================================================================
const SYN_ANT: Array<{ word: string; syn: string; ant: string; sent: string }> = [
  { word: 'pragmatic', syn: 'practical', ant: 'idealistic', sent: 'The committee adopted a **pragmatic** schedule.' },
  { word: 'lucid', syn: 'clear', ant: 'obscure', sent: 'Her **lucid** explanation resolved every doubt.' },
  { word: 'ephemeral', syn: 'fleeting', ant: 'permanent', sent: 'Viral fame is often **ephemeral**.' },
  { word: 'mitigate', syn: 'alleviate', ant: 'aggravate', sent: 'Strict drainage helps **mitigate** flooding.' },
  { word: 'candid', syn: 'frank', ant: 'evasive', sent: 'He offered a **candid** review of the draft.' },
  { word: 'ambiguous', syn: 'vague', ant: 'unequivocal', sent: 'Avoid **ambiguous** phrasing in exam instructions.' },
  { word: 'meticulous', syn: 'thorough', ant: 'careless', sent: 'Her **meticulous** notes won top marks.' },
  { word: 'frugal', syn: 'thrifty', ant: 'extravagant', sent: 'A **frugal** budget stretched the grant across two terms.' },
  { word: 'hostile', syn: 'antagonistic', ant: 'amiable', sent: 'The crowd turned **hostile** after the delay.' },
  { word: 'robust', syn: 'resilient', ant: 'fragile', sent: 'The bridge uses a **robust** truss design.' },
  { word: 'concise', syn: 'succinct', ant: 'verbose', sent: 'Summaries must remain **concise**.' },
  { word: 'affluent', syn: 'wealthy', ant: 'impoverished', sent: 'Scholarships support students from less **affluent** homes.' },
  { word: 'dormant', syn: 'inactive', ant: 'active', sent: 'Seeds remain **dormant** during dry seasons.' },
  { word: 'unanimous', syn: 'undivided', ant: 'divided', sent: 'The senate reached a **unanimous** decision.' },
  { word: 'mundane', syn: 'ordinary', ant: 'extraordinary', sent: 'Proofreading can feel **mundane** yet saves marks.' },
];

const CONFUSABLES: Array<{ pair: string; sent: string; ans: string; wrong: string; exp: string }> = [
  { pair: 'affect / effect', sent: 'Heavy rain may ___ the outdoor experiment.', ans: 'affect', wrong: 'effect', exp: '**Affect** (verb) means *influence*; **effect** (noun) means *result*.' },
  { pair: 'principle / principal', sent: 'Honesty is a foundational ___ of research ethics.', ans: 'principle', wrong: 'principal', exp: '**Principle** = rule/value; **principal** = head/main/capital sum.' },
  { pair: 'complement / compliment', sent: 'Clear graphs ___ written statistical analysis.', ans: 'complement', wrong: 'compliment', exp: '**Complement** = complete/enhance; **compliment** = praise.' },
  { pair: 'stationary / stationery', sent: 'Buy ink and foolscap sheets at the ___ shop.', ans: 'stationery', wrong: 'stationary', exp: '**Stationery** (*e* for *envelope*) = writing supplies; **stationary** (*a* for *at rest*) = unmoving.' },
  { pair: 'counsel / council', sent: 'The student ___ met to review hostel welfare.', ans: 'council', wrong: 'counsel', exp: '**Council** = deliberative body; **counsel** = advice or legal advocate.' },
  { pair: 'elicit / illicit', sent: 'Open questions ___ thoughtful answers from students.', ans: 'elicit', wrong: 'illicit', exp: '**Elicit** (verb) = draw out; **illicit** (adj) = unlawful.' },
  { pair: 'disinterested / uninterested', sent: 'An external examiner must act as a ___ judge.', ans: 'disinterested', wrong: 'uninterested', exp: '**Disinterested** = impartial/unbiased; **uninterested** = bored/apathetic.' },
  { pair: 'allusion / illusion', sent: 'The essay opens with a literary ___ to Achebe.', ans: 'allusion', wrong: 'illusion', exp: '**Allusion** = indirect reference; **illusion** = false perception.' },
  { pair: 'cite / site', sent: 'Always ___ every webpage you paraphrase.', ans: 'cite', wrong: 'site', exp: '**Cite** = reference a source; **site** = location/website.' },
  { pair: 'ensure / insure', sent: 'Double-check every reference to ___ zero plagiarism.', ans: 'ensure', wrong: 'insure', exp: '**Ensure** = make certain; **insure** = protect financially via insurance.' },
];

export function buildTopic13Lexis(ctx: CourseCtx, target: number): Question[] {
  return pushUntil(ctx, target, (k) => {
    const mode = k % 3;
    if (mode === 0) {
      const w = pick(SYN_ANT, k);
      const askAnt = Math.floor(k / SYN_ANT.length) % 2 === 0;
      const qIdx = Math.floor(k / (SYN_ANT.length * 2));
      const pool = SYN_ANT.filter((x) => x.word !== w.word);
      const correct = askAnt ? w.ant : w.syn;
      const distractors = [askAnt ? w.syn : w.ant, pool[qIdx % pool.length].syn, pool[(qIdx + 4) % pool.length].ant];
      const stem = askAnt
        ? `Choose the word **most nearly opposite** in meaning to **${w.word}** in: *"${w.sent}"*`
        : `Choose the word **nearest in meaning** to **${w.word}** in: *"${w.sent}"*`;
      const frames = ['', 'In formal context, ', 'Reading closely, ', 'Select accurately: ', 'For precise diction, '];
      return makeCourseMcq(ctx, {
        subtopic: askAnt ? 'Antonyms in Context' : 'Synonyms in Context',
        difficulty: 'intermediate',
        stem: `${pick(frames, qIdx)}${stem}`.trim(),
        options: buildOptions(correct, distractors, ctx.rng),
        correctAnswer: correct,
        explanation: `*${w.word}* means *${w.syn}*; its direct antonym is **${w.ant}**.`,
      });
    }
    if (mode === 1) {
      const c = pick(CONFUSABLES, k);
      const qIdx = Math.floor(k / CONFUSABLES.length);
      const stems = ['Select the right homophone/confusable word', 'Choose the correct academic spelling', 'Complete accurately', 'Avoid the malapropism', 'Pick the standard word choice'];
      return makeCourseMcq(ctx, {
        subtopic: 'Homophones & Confusable Pairs',
        difficulty: 'intermediate',
        stem: `${pick(stems, qIdx)} (${c.pair}): *"${c.sent}"*`,
        options: buildOptions(c.ans, [c.wrong, `${c.ans}s`, `${c.wrong}ed`], ctx.rng),
        correctAnswer: c.ans,
        explanation: c.exp,
      });
    }
    const collocations: Array<{ stem: string; ans: string; dis: string[]; exp: string }> = [
      { stem: 'She intends to ___ **research** into renewable solar microgrids.', ans: 'conduct', dis: ['make', 'create', 'invent'], exp: 'Standard academic collocation: **conduct / carry out research** (not *make research*).' },
      { stem: 'Please ___ a clear **distinction** between facts and opinions.', ans: 'draw', dis: ['paint', 'pull', 'write'], exp: 'Idiomatic collocation: **draw / make a distinction**.' },
      { stem: 'His evidence failed to ___ **scrutiny** during the defence.', ans: 'withstand', dis: ['hold up', 'resist to', 'stand over'], exp: '**Withstand scrutiny** is strong formal academic usage.' },
      { stem: 'The lecturer asked us to ___ **conclusions** strictly from the data.', ans: 'draw', dis: ['take', 'build', 'fetch'], exp: 'Natural academic collocation: **draw conclusions**.' },
      { stem: 'We must ___ **measures** to reduce laboratory waste.', ans: 'take', dis: ['make', 'do', 'create'], exp: 'Standard collocation: **take measures / steps**.' },
      { stem: 'The authors ___ **attention** to a key flaw in earlier models.', ans: 'drew', dis: ['made', 'put', 'pulled'], exp: 'Natural collocation: **draw attention to**.' },
    ];
    const col = pick(collocations, k);
    const qIdx = Math.floor(k / collocations.length);
    const leads = ['Select the natural **academic collocation**', 'Choose the verb that collocates best', 'Complete with idiomatic precision', 'Pick the standard scholarly verb'];
    return makeCourseMcq(ctx, {
      subtopic: 'Academic Collocations',
      difficulty: 'intermediate',
      stem: `${pick(leads, qIdx)}: *"${col.stem}"*`,
      options: buildOptions(col.ans, col.dis, ctx.rng),
      correctAnswer: col.ans,
      explanation: col.exp,
    });
  });
}

// =========================================================================
// Topic 14: Idioms, Phrasal Verbs & Figurative Language
// =========================================================================
const IDIOMS_BANK: Array<{ idiom: string; meaning: string; wrong: string[] }> = [
  { idiom: 'burn the midnight oil', meaning: 'study or work late into the night', wrong: ['waste laboratory fuel', 'start a hostel fire', 'sleep early before exams'] },
  { idiom: 'hit the nail on the head', meaning: 'identify the exact point or cause', wrong: ['carpenter carelessly', 'miss the main topic', 'speak rudely to peers'] },
  { idiom: 'sit on the fence', meaning: 'avoid taking a clear side in a dispute', wrong: ['climb campus walls', 'lead a protest boldly', 'solve a problem quickly'] },
  { idiom: 'cut corners', meaning: 'do something carelessly to save time or cost', wrong: ['fold paper neatly', 'trim edges in geometry', 'improve quality strictly'] },
  { idiom: 'once in a blue moon', meaning: 'very rarely', wrong: ['every single morning', 'during lunar eclipses only', 'twice per semester'] },
  { idiom: 'beat about the bush', meaning: 'avoid addressing the main issue directly', wrong: ['clear weeds on campus', 'speak bluntly and concisely', 'finish an essay early'] },
  { idiom: 'bite the bullet', meaning: 'face an unpleasant task courageously', wrong: ['reject criticism angrily', 'postpone deadlines forever', 'cheat under pressure'] },
  { idiom: 'pull someone’s leg', meaning: 'tease or joke playfully with someone', wrong: ['injure a teammate', 'bribe an official', 'refuse to cooperate'] },
  { idiom: 'let the cat out of the bag', meaning: 'reveal a secret accidentally', wrong: ['adopt a stray pet', 'lock the lab door', 'hide crucial evidence'] },
  { idiom: 'turn over a new leaf', meaning: 'reform one’s habits for the better', wrong: ['skip a textbook chapter', 'tear library pages', 'repeat a previous error'] },
];

const FIGURES_OF_SPEECH: Array<{ line: string; fig: string; exp: string }> = [
  { line: 'Her mind is a **sharp razor** slicing through dense arguments.', fig: 'Metaphor', exp: 'Direct comparison without *like* or *as*.' },
  { line: 'The lecture hall grew **as quiet as a graveyard**.', fig: 'Simile', exp: 'Explicit comparison introduced by *as ... as* (or *like*).' },
  { line: 'The ancient library **whispered** forgotten secrets to the reader.', fig: 'Personification', exp: 'Attributes human action (*whispered*) to an inanimate library.' },
  { line: 'I have revised this single chapter **a million times**!', fig: 'Hyperbole', exp: 'Deliberate exaggeration for emphasis.' },
  { line: 'The **White House** declined to comment on the treaty.', fig: 'Metonymy', exp: 'Substitutes a closely associated attribute (*building*) for the presidency.' },
  { line: 'All **hands** were summoned on deck before the storm.', fig: 'Synecdoche', exp: 'Uses a physical **part** (*hands*) to represent whole sailors.' },
  { line: 'The fire station burned down during the safety lecture.', fig: 'Situational irony', exp: 'Sharp contrast between expectation and actual outcome.' },
  { line: 'A deafening **silence** filled the exam room.', fig: 'Oxymoron', exp: 'Pairs two directly contradictory words side by side.' },
  { line: '**Peter Piper picked** a peck of pickled peppers.', fig: 'Alliteration', exp: 'Repetition of initial consonant sounds (/p/).' },
  { line: 'The grandfather clock **ticked** and the kettle **hissed**.', fig: 'Onomatopoeia', exp: 'Words imitating natural sounds.' },
];

const PHRASAL_VERBS: Array<{ sent: string; pv: string; dis: string[]; exp: string }> = [
  { sent: 'The committee decided to ___ the meeting until Friday.', pv: 'put off', dis: ['put out', 'put up', 'put down'], exp: '**Put off** = postpone.' },
  { sent: 'Firefighters quickly ___ the electrical blaze.', pv: 'put out', dis: ['put off', 'put up with', 'put aside'], exp: '**Put out** = extinguish.' },
  { sent: 'Students must ___ unfamiliar jargon in a reliable dictionary.', pv: 'look up', dis: ['look after', 'look down on', 'look into'], exp: '**Look up** = search for information in a reference source.' },
  { sent: 'The senate will ___ the allegations of exam malpractice.', pv: 'look into', dis: ['look up', 'look over', 'look out'], exp: '**Look into** = investigate formally.' },
  { sent: 'Never ___ the effort required to write a clear thesis.', pv: 'play down', dis: ['take off', 'run out of', 'come across'], exp: '**Play down** = minimize or understate importance.' },
  { sent: 'We ___ reagents midway through the titration.', pv: 'ran out of', dis: ['came up with', 'looked up to', 'turned down'], exp: '**Run out of** = exhaust supply.' },
  { sent: 'The panel politely ___ the unsubstantiated proposal.', pv: 'turned down', dis: ['turned on', 'turned up', 'turned over'], exp: '**Turn down** = reject.' },
  { sent: 'While browsing the archive, she ___ an original 1965 map.', pv: 'came across', dis: ['came down with', 'came out of', 'came into'], exp: '**Come across** = discover by chance.' },
];

export function buildTopic14Idioms(ctx: CourseCtx, target: number): Question[] {
  return pushUntil(ctx, target, (k) => {
    const mode = k % 3;
    if (mode === 0) {
      const id = pick(IDIOMS_BANK, k);
      const qIdx = Math.floor(k / IDIOMS_BANK.length);
      const prompts = [
        `What is the figurative meaning of the idiom **"${id.idiom}"**?`,
        `Choose the accurate interpretation of: *"${id.idiom}"*.`,
        `If a classmate advises you to **${id.idiom}**, they mean:`,
        `In standard English usage, **"${id.idiom}"** signifies:`,
      ];
      return makeCourseMcq(ctx, {
        subtopic: 'Idiomatic Expressions',
        difficulty: 'intermediate',
        stem: pick(prompts, qIdx),
        options: buildOptions(id.meaning, id.wrong, ctx.rng),
        correctAnswer: id.meaning,
        explanation: `The idiom **"${id.idiom}"** means *${id.meaning}*.`,
      });
    }
    if (mode === 1) {
      const f = pick(FIGURES_OF_SPEECH, k);
      const qIdx = Math.floor(k / FIGURES_OF_SPEECH.length);
      const all = FIGURES_OF_SPEECH.map((x) => x.fig).filter((x) => x !== f.fig);
      const qs = ['Identify the **figure of speech** illustrated by', 'Name the dominant literary device in', 'Which figurative device appears in', 'Select the exact rhetorical figure used in'];
      return makeCourseMcq(ctx, {
        subtopic: 'Figures of Speech',
        difficulty: 'intermediate',
        stem: `${pick(qs, qIdx)}: *"${f.line}"*`,
        options: buildOptions(f.fig, [all[qIdx % all.length], all[(qIdx + 3) % all.length], all[(qIdx + 6) % all.length]], ctx.rng),
        correctAnswer: f.fig,
        explanation: f.exp,
      });
    }
    const pv = pick(PHRASAL_VERBS, k);
    const qIdx = Math.floor(k / PHRASAL_VERBS.length);
    const leads = ['Select the right phrasal verb', 'Complete accurately', 'Choose the idiomatic phrasal verb', 'Fill the blank with standard English'];
    return makeCourseMcq(ctx, {
      subtopic: 'Phrasal Verbs',
      difficulty: 'intermediate',
      stem: `${pick(leads, qIdx)}: *"${pv.sent}"*`,
      options: buildOptions(pv.pv, pv.dis, ctx.rng),
      correctAnswer: pv.pv,
      explanation: pv.exp,
    });
  });
}
