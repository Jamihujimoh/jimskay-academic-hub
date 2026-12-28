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
// Topic 15: Common Grammatical Errors & Usage
// =========================================================================
const ERROR_CORRECTIONS: Array<{ err: string; right: string; exp: string }> = [
  { err: 'She gave me many **advices** before the interview.', right: 'She gave me much **advice** before the interview.', exp: '*Advice* is uncountable — never add *-s*; use *pieces of advice* for countability.' },
  { err: 'The meeting was held to **discuss about** campus transport.', right: 'The meeting was held to **discuss** campus transport.', exp: '*Discuss* is transitive and takes no preposition *about*.' },
  { err: 'He **returned back** the borrowed dictionary.', right: 'He **returned** the borrowed dictionary.', exp: '*Return back* is a **tautology** (*return* already implies *back*).' },
  { err: 'Please **comprise of** four members per lab group.', right: 'Please **comprise** four members per lab group.', exp: 'In active voice, write *comprise* (no *of*); reserve *of* for *consist of* or *be composed of*.' },
  { err: 'The hall is too noisy, **isn’t it**?', right: 'The hall is too noisy, **aren’t there**? → no: The hall is too noisy, **isn’t it**? (Check!)', exp: 'Valid tag! Keep genuine error instead.' },
  { err: 'I prefer tea **than** coffee in the morning.', right: 'I prefer tea **to** coffee in the morning.', exp: 'Standard idiom: **prefer X to Y** (not *than*).' },
  { err: 'He is **senior than** my elder brother.', right: 'He is **senior to** my elder brother.', exp: 'Latin comparatives (*senior, junior, superior, inferior, prior*) take **to**, never *than*.' },
  { err: 'One should always keep **his** promises.', right: 'One should always keep **one’s** promises.', exp: 'Formal British English maintains consistency: *one ... one’s*.' },
  { err: 'Despite **of** the rain, lectures held as scheduled.', right: 'Despite the rain, lectures held as scheduled.', exp: 'Never write *despite of*; use **despite** or **in spite of**.' },
  { err: 'The equipment **were** damaged during transit.', right: 'The equipment **was** damaged during transit.', exp: '*Equipment, furniture, luggage,* and *information* are singular uncountable nouns.' },
  { err: 'It is high time we **go** home.', right: 'It is high time we **went** home.', exp: '*It is high time + subject* takes the **past tense** form.' },
  { err: 'He **lacks of** discipline during revision week.', right: 'He **lacks** discipline during revision week.', exp: 'Verb *lack* takes a direct object without *of* (noun *lack of* uses *of*).' },
  { err: 'She is good **in** mathematics.', right: 'She is good **at** mathematics.', exp: 'Use **good at** for subjects, skills, and activities.' },
  { err: 'Hardly had we arrived **than** the storm broke.', right: 'Hardly had we arrived **when** the storm broke.', exp: '**Hardly / scarcely ... when** (contrast **no sooner ... than**).' },
  { err: 'No sooner had he spoken **when** the lights went out.', right: 'No sooner had he spoken **than** the lights went out.', exp: '**No sooner** always pairs with **than**.' },
  { err: 'We must **reverse back** to the earlier version.', right: 'We must **revert** to the earlier version.', exp: 'Avoid pleonasm (*reverse back*); use **revert to**.' },
].filter((x) => !x.err.includes('isn’t it'));

const PREPOSITION_TRAPS: Array<{ stem: string; ans: string; dis: string[]; exp: string }> = [
  { stem: 'She congratulated him ___ winning the national essay prize.', ans: 'on', dis: ['for', 'about', 'at'], exp: 'Standard collocation: **congratulate someone on** (not *for*).' },
  { stem: 'The lecturer accused the writer ___ plagiarizing a blog post.', ans: 'of', dis: ['for', 'with', 'about'], exp: 'Use **accuse someone of**.' },
  { stem: 'The laboratory complies ___ strict chemical safety codes.', ans: 'with', dis: ['to', 'by', 'for'], exp: '**Comply with**, but *adhere **to*** and *abide **by***.' },
  { stem: 'Every candidate must abide ___ the examination regulations.', ans: 'by', dis: ['with', 'to', 'on'], exp: 'Standard preposition: **abide by**.' },
  { stem: 'This methodology differs sharply ___ the earlier study.', ans: 'from', dis: ['than', 'to', 'against'], exp: 'In formal writing, **differ from** expresses contrast (*different from*).' },
  { stem: 'She is allergic ___ penicillin and related antibiotics.', ans: 'to', dis: ['with', 'for', 'against'], exp: 'Standard idiom: **allergic to**.' },
  { stem: 'The committee consists ___ twelve elected representatives.', ans: 'of', dis: ['with', 'by', 'in'], exp: '**Consist of** (never *comprise of*).' },
  { stem: 'We are looking forward ___ welcoming the visiting scholar.', ans: 'to', dis: ['for', 'at', 'towards'], exp: 'Note the gerund after preposition *to*: **look forward to + V-ing**.' },
  { stem: 'The report focuses ___ sustainable urban drainage.', ans: 'on', dis: ['in', 'about', 'at'], exp: 'Standard pairing: **focus on**.' },
  { stem: 'He succeeded ___ resolving the citation conflict.', ans: 'in', dis: ['at', 'to', 'with'], exp: '**Succeed in + V-ing**.' },
];

export function buildTopic15Errors(ctx: CourseCtx, target: number): Question[] {
  return pushUntil(ctx, target, (k) => {
    const mode = k % 2;
    if (mode === 0) {
      const e = pick(ERROR_CORRECTIONS, k);
      const qIdx = Math.floor(k / ERROR_CORRECTIONS.length);
      const others = ERROR_CORRECTIONS.filter((x) => x.err !== e.err).map((x) => x.err);
      const leads = ['Select the **grammatically corrected** version of', 'Identify the accurate standard-English rewrite of', 'Correct the usage error in', 'Choose the error-free revision for', 'In formal editing, which sentence properly repairs'];
      return makeCourseMcq(ctx, {
        subtopic: 'Error Correction & Tautology',
        difficulty: 'intermediate',
        stem: `${pick(leads, qIdx)}: *"${e.err}"*`,
        options: buildOptions(e.right, [e.err, others[qIdx % others.length], others[(qIdx + 2) % others.length]], ctx.rng),
        correctAnswer: e.right,
        explanation: e.exp,
      });
    }
    const p = pick(PREPOSITION_TRAPS, k);
    const qIdx = Math.floor(k / PREPOSITION_TRAPS.length);
    const leads = ['Select the accurate preposition', 'Complete with standard academic usage', 'Choose the exact idiomatic preposition', 'Fix the prepositional pairing', 'Fill the blank accurately'];
    return makeCourseMcq(ctx, {
      subtopic: 'Dependent Prepositions',
      difficulty: 'intermediate',
      stem: `${pick(leads, qIdx)}: *"${p.stem}"*`,
      options: buildOptions(p.ans, p.dis, ctx.rng),
      correctAnswer: p.ans,
      explanation: p.exp,
    });
  });
}

// =========================================================================
// Topic 16: Reading Comprehension & Critical Inference
// =========================================================================
const PASSAGES: Array<{
  title: string;
  text: string;
  qs: Array<{ q: string; a: string; d: string[]; exp: string; diff: Difficulty }>;
}> = [
  {
    title: 'Solar Mini-Grids',
    text: 'Although national grids often struggle to reach remote farming communities, decentralized solar mini-grids have lowered installation lead times and cut diesel expenditure. Yet engineers caution that hardware alone cannot sustain access; local cooperatives must receive maintenance training and fair tariff policies to prevent system abandonment within three years.',
    qs: [
      { q: 'What is the **central idea** of the passage?', a: 'Solar mini-grids succeed long-term only when paired with local maintenance training and fair tariffs.', d: ['Diesel generators are permanently superior to solar power.', 'National grids reach every rural farm effortlessly.', 'Hardware costs zero money in remote villages.'], exp: 'The writer contrasts mini-grid promise (*Yet...*) with operational sustainability requirements.', diff: 'intermediate' },
      { q: 'What can be **inferred** about past abandoned energy projects?', a: 'They likely failed due to weak local maintenance capacity or unsustainable pricing.', d: ['They lacked sunlight in West Africa.', 'They were dismantled by farmers immediately.', 'They had excessive trained engineers.'], exp: 'Warning that hardware alone fails implies neglect of training and tariffs caused abandonment.', diff: 'advanced' },
      { q: 'Which word best describes the author’s **tone**?', a: 'Balanced and pragmatic', d: ['Mocking and dismissive', 'Overly euphoric', 'Hostile toward technology'], exp: 'The author acknowledges benefits while adding realistic cautions.', diff: 'intermediate' },
    ],
  },
  {
    title: 'Academic Speed-Reading',
    text: 'Skimming and scanning are often mischaracterized as lazy shortcuts. In truth, strategic readers survey headings, topic sentences, and abstracts first to build a mental map before committing deep focus to dense proofs or primary data. Uncritical word-by-word reading of irrelevant chapters consumes precious revision hours without improving exam mastery.',
    qs: [
      { q: 'Why does the author defend skimming and scanning?', a: 'They help readers locate high-value sections before applying deep intensive reading.', d: ['They eliminate the need to ever read thoroughly.', 'They memorize entire textbooks in ten seconds.', 'They replace lecture attendance entirely.'], exp: 'Strategic surveying allocates focus to key chapters.', diff: 'intermediate' },
      { q: 'According to the passage, what happens when students read irrelevant chapters word for word?', a: 'They waste study time with little gain in mastery.', d: ['They automatically score distinctions.', 'They invent stronger abstracts.', 'They finish faster than skimmers.'], exp: 'Stated directly in the closing sentence.', diff: 'beginner' },
      { q: 'The word **"survey"** as used here most nearly means:', a: 'inspect systematically for structure', d: ['draw a boundary map on paper', 'ignore headings completely', 'interview passers-by'], exp: 'Context defines *survey* as previewing headings, topic sentences, and abstracts.', diff: 'intermediate' },
    ],
  },
  {
    title: 'Urban Wetlands',
    text: 'Reclaiming coastal wetlands for hurried housing estates may look profitable on municipal balance sheets, yet cities routinely pay a steep hidden bill afterward. Without marshland sponges to absorb monsoon downpours, concrete streets channel runoff straight into residential districts, multiplying flood repairs and displacing thousands of citizens.',
    qs: [
      { q: 'What rhetorical contrast structures the passage?', a: 'Short-term real-estate profit versus long-term flood-damage costs', d: ['Rural farming versus university tuition', 'Wetland tourism versus air travel', 'Historical wars versus modern treaties'], exp: 'The *yet* clause exposes hidden economic and human costs of wetland loss.', diff: 'intermediate' },
      { q: 'What does **"marshland sponges"** exemplify?', a: 'A metaphor comparing wetlands to water-absorbing sponges', d: ['A simile using *as*', 'Purely literal plumbing gear', 'An oxymoron'], exp: 'Direct figurative identification without *like* or *as*.', diff: 'intermediate' },
      { q: 'Which policy aligns best with the author’s warning?', a: 'Protecting urban wetlands as natural flood-mitigation infrastructure', d: ['Paving every river basin immediately', 'Banning all environmental studies', 'Ignoring drainage during city planning'], exp: 'Preserving wetlands prevents expensive recurring flood damage.', diff: 'intermediate' },
    ],
  },
  {
    title: 'Peer Review',
    text: 'Scientific peer review is neither infallible nor instantaneous. Reviewers occasionally miss subtle statistical flaws, and promising studies can wait months in editorial queues. Still, no alternative mechanism yet matches independent scrutiny by fellow specialists for filtering unsupported claims before they enter university textbooks.',
    qs: [
      { q: 'Which statement best captures the author’s verdict on peer review?', a: 'Despite real flaws, it remains the most reliable safeguard against unsupported claims.', d: ['It is completely error-free and instant.', 'It should be abolished immediately in favour of blogs.', 'Textbooks forbid citing peer-reviewed papers.'], exp: 'The *Still...* concession defends peer review as the best available filter.', diff: 'intermediate' },
      { q: 'What two weaknesses of peer review are explicitly cited?', a: 'Missed statistical flaws and slow editorial queues', d: ['High printing ink prices and tiny fonts', 'Plagiarism bans and short abstracts', 'Excess laboratory space and free tuition'], exp: 'Both weaknesses appear directly in sentence two.', diff: 'beginner' },
      { q: 'What attitude does the author show toward peer review?', a: 'Cautiously supportive', d: ['Blindly worshipping', 'Bitterly cynical', 'Completely indifferent'], exp: 'Acknowledging limitations while affirming overall value.', diff: 'intermediate' },
    ],
  },
  {
    title: 'Digital Archives',
    text: 'While digitizing fragile twentieth-century newspapers protects fading ink from constant handling, archivists warn that digital formats carry their own fragility. Proprietary file standards grow obsolete within decades, turning unreadable hard drives into modern silent ruins unless libraries schedule routine data migration.',
    qs: [
      { q: 'What is the **ironic paradox** highlighted in the passage?', a: 'Digital copies created to preserve fragile print can themselves become unreadable through obsolescence.', d: ['Paper never ages or tears.', 'Libraries refuse to buy computers.', 'Newspapers contain no historical value.'], exp: 'Digitization solves physical wear yet introduces format obsolescence.', diff: 'advanced' },
      { q: 'What solution does the author advocate?', a: 'Routine migration of files to current readable formats', d: ['Throwing away all original print copies immediately', 'Locking hard drives in damp cellars', 'Printing only blank pages'], exp: 'Explicitly recommended at the end of the passage.', diff: 'beginner' },
    ],
  },
];

export function buildTopic16Reading(ctx: CourseCtx, target: number): Question[] {
  const flat = PASSAGES.flatMap((p) => p.qs.map((q) => ({ title: p.title, text: p.text, ...q })));
  return pushUntil(ctx, target, (k) => {
    const mode = k % 3;
    if (mode < 2) {
      const item = pick(flat, k);
      const qIdx = Math.floor(k / flat.length);
      const intros = ['Read carefully and answer:', 'Passage comprehension:', 'Analyze the excerpt below:', 'Critical reading item:', 'Evaluate this short text:'];
      return makeCourseMcq(ctx, {
        subtopic: item.title,
        difficulty: item.diff,
        stem: `${pick(intros, qIdx)} *"${item.text}"* — ${item.q}`,
        options: buildOptions(item.a, item.d, ctx.rng),
        correctAnswer: item.a,
        explanation: item.exp,
      });
    }
    const strat: Array<{ strat: string; def: string; dis: string[] }> = [
      { strat: 'Skimming', def: 'Reading rapidly for the **general gist** and overall structure of a text', dis: ['Checking every footnote for typos', 'Hunting solely for one specific phone number', 'Memorizing a poem verbatim'] },
      { strat: 'Scanning', def: 'Sweeping eyes quickly to locate a **specific fact, date, name, or figure**', dis: ['Reading slowly for aesthetic pleasure', 'Evaluating author ideology deeply', 'Writing an original essay draft'] },
      { strat: 'Intensive (close) reading', def: 'Careful, analytical reading of dense texts to master **exact arguments and details**', dis: ['Glancing at headlines on a bus', 'Counting total pages without reading', 'Skipping definitions and equations'] },
      { strat: 'Extensive reading', def: 'Reading broad volumes (novels, articles) for **fluency, vocabulary, and enjoyment**', dis: ['Analyzing a single comma for an hour', 'Checking ISBN digits only', 'Decoding phonetic transcriptions exclusively'] },
      { strat: 'Inference', def: 'Drawing a **logical conclusion** implied by evidence though not stated verbatim', dis: ['Guessing randomly without clues', 'Copying a sentence word for word', 'Ignoring the author’s tone'] },
      { strat: 'SQ3R Method', def: 'Survey, Question, Read, Recite, Review', dis: ['Skip, Quote, Repeat, Rest, Rewrite', 'Skim, Quiz, Record, Erase, Relax', 'Search, Query, Read, Revise, Reject'] },
    ];
    const s = pick(strat, k);
    const qIdx = Math.floor(k / strat.length);
    const frames = ['In academic reading theory', 'For GST 111 study skills', 'When tackling dense textbooks', 'During examination preparation', 'For effective comprehension'];
    return makeCourseMcq(ctx, {
      subtopic: 'Reading Strategies',
      difficulty: 'beginner',
      stem: `${pick(frames, qIdx)}, **${s.strat}** refers to:`,
      options: buildOptions(s.def, s.dis, ctx.rng),
      correctAnswer: s.def,
      explanation: `**${s.strat}**: ${s.def}.`,
    });
  });
}

// =========================================================================
// Topic 17: Summary Writing & Paraphrasing
// =========================================================================
const WORDY_TO_CONCISE: Array<{ wordy: string; concise: string; exp: string }> = [
  { wordy: 'Due to the fact that the power went out, the test was delayed.', concise: 'Because the power went out, the test was delayed.', exp: 'Replace wordy *due to the fact that* with **because** (saves 4 words).' },
  { wordy: 'At this point in time, we are currently reviewing the data.', concise: 'We are now reviewing the data.', exp: 'Cut redundant *at this point in time* and *currently*.' },
  { wordy: 'In the event that it rains, lectures move indoors.', concise: 'If it rains, lectures move indoors.', exp: '*In the event that* simplifies cleanly to **if**.' },
  { wordy: 'She has the ability to translate technical texts accurately.', concise: 'She can translate technical texts accurately.', exp: '*Has the ability to* condenses to **can**.' },
  { wordy: 'He spoke in a very loud and audible voice to the whole hall.', concise: 'He spoke loudly to the whole hall.', exp: 'Eliminate pleonasm (*loud and audible*) and prepositional padding.' },
  { wordy: 'We made a decision to carry out an investigation of the leak.', concise: 'We decided to investigate the leak.', exp: 'Replace nominalizations (*made a decision*, *carry out an investigation*) with strong verbs.' },
  { wordy: 'For the purpose of reducing errors, verify each equation twice.', concise: 'To reduce errors, verify each equation twice.', exp: '*For the purpose of + V-ing* tightens to **to + verb**.' },
  { wordy: 'The consensus of opinion among all members was unanimous.', concise: 'The members agreed unanimously.', exp: '*Consensus of opinion* and *unanimous* double-state agreement.' },
  { wordy: 'In spite of the fact that funds were limited, the lab expanded.', concise: 'Although funds were limited, the lab expanded.', exp: '*In spite of the fact that* shrinks to **although**.' },
  { wordy: 'Each and every single student must sign the register.', concise: 'Every student must sign the register.', exp: 'Cut stacked synonyms (*each and every single*).' },
];

const SUMMARY_RULES: Array<[string, boolean, string]> = [
  ['A strong academic summary introduces brand-new personal opinions and criticisms not present in the source text.', false, 'Summaries remain **objective and faithful** to the author’s points without personal commentary.'],
  ['Effective summaries omit lengthy examples, anecdotes, statistics, and repeated illustrations to preserve core main ideas.', true, 'Retain essential claims while trimming illustrative padding.'],
  ['Patchwriting — changing only two or three synonyms while keeping the original sentence skeleton — is acceptable paraphrasing.', false, 'Patchwriting is a form of **plagiarism**; rewrite structure and phrasing genuinely in your own words.'],
  ['A summary should almost always be substantially **shorter** than the original passage (often 1/3 or less).', true, 'Conciseness is a defining feature of summary writing.'],
  ['Good paraphrasing preserves the exact meaning of the original source **and** still requires a proper citation.', true, 'Ideas belong to the original author even when worded afresh.'],
  ['Summary answers in exams are clearest when written as complete, grammatical sentences rather than disconnected sentence fragments.', true, 'Unless bullets are requested, write concise complete sentences.'],
  ['Quoting whole paragraphs verbatim satisfies a summary-writing instruction.', false, 'Verbatim copying demonstrates neither comprehension nor synthesis.'],
  ['Identifying the topic sentence of each paragraph accelerates accurate summary drafting.', true, 'Topic sentences normally house the central claim.'],
  ['Changing the author’s key claim from *might cause* to *always causes* preserves faithful summary meaning.', false, 'Preserve the author’s **epistemic hedging** and exact degree of certainty.'],
  ['Reading the entire passage twice before drafting prevents over-focusing on minor details.', true, 'Global comprehension ensures balanced weight across sections.'],
];

export function buildTopic17Summary(ctx: CourseCtx, target: number): Question[] {
  return pushUntil(ctx, target, (k) => {
    const mode = k % 2;
    if (mode === 0) {
      const w = pick(WORDY_TO_CONCISE, k);
      const qIdx = Math.floor(k / WORDY_TO_CONCISE.length);
      const others = WORDY_TO_CONCISE.filter((x) => x.wordy !== w.wordy).map((x) => x.wordy);
      const leads = ['Select the **most concise paraphrase** of', 'Tighten this wordy sentence for a summary:', 'Eliminate verbosity in', 'Choose the crisper academic revision of', 'Condense accurately without losing meaning:'];
      return makeCourseMcq(ctx, {
        subtopic: 'Conciseness & Tightening',
        difficulty: 'intermediate',
        stem: `${pick(leads, qIdx)} *"${w.wordy}"*`,
        options: buildOptions(w.concise, [w.wordy, others[qIdx % others.length], others[(qIdx + 2) % others.length]], ctx.rng),
        correctAnswer: w.concise,
        explanation: w.exp,
      });
    }
    const [stmt, isTrue, exp] = pick(SUMMARY_RULES, k);
    const qIdx = Math.floor(k / SUMMARY_RULES.length);
    const tags = ['Summary standard', 'Paraphrasing rule', 'Academic integrity check', 'Synthesis principle', 'Exam summary tip', 'Writing guideline', 'Revision rule', 'Style check'];
    return makeCourseTF(ctx, {
      subtopic: 'Summary & Paraphrasing Ethics',
      difficulty: 'beginner',
      stem: qIdx === 0 ? stmt : `${pick(tags, qIdx)}: ${stmt.charAt(0).toLowerCase()}${stmt.slice(1)}`,
      isTrue,
      explanation: exp,
    });
  });
}

// =========================================================================
// Topic 18: Paragraph Structure, Cohesion & Transitions
// =========================================================================
const TRANSITION_ITEMS: Array<{ sent: string; ans: string; dis: string[]; rel: string }> = [
  { sent: 'The battery passed heat tests; ___, it degraded rapidly under vibration.', ans: 'however', dis: ['therefore', 'moreover', 'similarly'], rel: 'Contrast' },
  { sent: 'Sample size fell below ten; ___, the statistical power was insufficient.', ans: 'consequently', dis: ['nevertheless', 'conversely', 'for instance'], rel: 'Cause/Effect' },
  { sent: 'Solar panels cut bills. ___, they reduce diesel noise near hostels.', ans: 'Furthermore', dis: ['However', 'Otherwise', 'Instead'], rel: 'Addition' },
  { sent: 'Several metals resist corrosion — ___, titanium and stainless steel.', ans: 'for instance', dis: ['nonetheless', 'subsequently', 'meanwhile'], rel: 'Exemplification' },
  { sent: 'The data looked promising; ___, a peer audit exposed calibration bias.', ans: 'nonetheless', dis: ['similarly', 'hence', 'namely'], rel: 'Concession' },
  { sent: 'First inspect the wiring. ___, power on the bench supply.', ans: 'Subsequently', dis: ['Conversely', 'Likewise', 'Indeed'], rel: 'Chronological sequence' },
  { sent: 'Dry cells store chemical energy; ___, solar cells convert light directly.', ans: 'by contrast', dis: ['in addition', 'therefore', 'specifically'], rel: 'Contrast' },
  { sent: 'Poor sleep hurts recall. ___, chronic stress impairs executive focus.', ans: 'Similarly', dis: ['Yet', 'Rather', 'Instead'], rel: 'Comparison' },
  { sent: 'Submit the draft on Friday; ___, late penalties apply automatically.', ans: 'otherwise', dis: ['moreover', 'namely', 'similarly'], rel: 'Alternative/Condition' },
  { sent: 'Only one variable changed — ___, the incubation temperature.', ans: 'namely', dis: ['however', 'subsequently', 'meanwhile'], rel: 'Clarification' },
];

const PARAGRAPH_CONCEPTS = [
  { sub: 'Unity', stem: 'A paragraph achieves **unity** chiefly when:', ans: 'Every supporting sentence clearly develops one single controlling idea expressed in the topic sentence.', dis: ['It switches between three unrelated stories for variety.', 'It exceeds two full pages in length.', 'It uses zero punctuation inside sentences.'], exp: 'Unity eliminates off-topic tangents.' },
  { sub: 'Coherence', stem: 'A paragraph achieves **coherence** when sentences:', ans: 'Connect logically through smooth transitions, pronoun ties, repeated key terms, and clear order.', dis: ['Contain only rare Latin vocabulary.', 'Repeat the exact same word ten times consecutively.', 'Appear in random shuffled order.'], exp: 'Coherence lets readers follow reasoning effortlessly.' },
  { sub: 'Topic Sentence', stem: 'What is the primary role of a **topic sentence** in an academic paragraph?', ans: 'To state the paragraph’s controlling claim and guide what evidence follows.', dis: ['To list every bibliography entry in full.', 'To apologize for missing data.', 'To copy the essay title word for word.'], exp: 'Topic sentences anchor paragraph unity.' },
  { sub: 'Deductive Order', stem: 'Placing the **topic sentence first** and moving to specific supporting examples illustrates:', ans: 'Deductive paragraph organization (general → specific)', dis: ['Inductive organization (specific → general)', 'Random brainstorming', 'Chronological flashback'], exp: 'Most scholarly prose favors deductive clarity.' },
  { sub: 'Inductive Order', stem: 'Presenting observations and evidence first before revealing the **topic sentence at the end** illustrates:', ans: 'Inductive paragraph organization (specific → general)', dis: ['Deductive outline', 'Spatial ordering', 'Comma splicing'], exp: 'Useful for building suspense or persuasive conclusions.' },
  { sub: 'Anaphoric Reference', stem: 'In *"The polymer melted early. **This** halted extrusion."*, **This** illustrates:', ans: 'Anaphoric (backward-pointing) cohesive reference', dis: ['Cataphoric reference', 'Verbal irony', 'Dangling participle'], exp: '*Anaphoric* ties point backward to earlier text; *cataphoric* ties point forward.' },
  { sub: 'Spatial Order', stem: 'Describing a laboratory layout from left bench to right fume hood uses:', ans: 'Spatial organization', dis: ['Chronological order', 'Order of importance', 'Circular repetition'], exp: 'Spatial sequencing arranges details by physical position.' },
  { sub: 'Emphatic Order', stem: 'Arranging arguments from least compelling to strongest concluding reason uses:', ans: 'Order of importance (climactic / emphatic order)', dis: ['Alphabetical order', 'Random listing', 'Temporal flashback'], exp: 'Climactic order maximizes persuasive impact.' },
];

export function buildTopic18Paragraphs(ctx: CourseCtx, target: number): Question[] {
  return pushUntil(ctx, target, (k) => {
    const mode = k % 2;
    if (mode === 0) {
      const t = pick(TRANSITION_ITEMS, k);
      const qIdx = Math.floor(k / TRANSITION_ITEMS.length);
      const leads = ['Select the **most logical transition**', 'Choose the cohesive device conveying', 'Pick the best connector for', 'Bridge the clauses accurately with', 'Complete the paragraph link using'];
      return makeCourseMcq(ctx, {
        subtopic: `Transitions (${t.rel})`,
        difficulty: 'intermediate',
        stem: `${pick(leads, qIdx)}${qIdx % 5 === 0 ? '' : ` (${t.rel.toLowerCase()})`}: *"${t.sent}"*`,
        options: buildOptions(t.ans, t.dis, ctx.rng),
        correctAnswer: t.ans,
        explanation: `**${t.ans}** properly signals **${t.rel.toLowerCase()}** between the two ideas.`,
      });
    }
    const c = pick(PARAGRAPH_CONCEPTS, k);
    const qIdx = Math.floor(k / PARAGRAPH_CONCEPTS.length);
    const frames = ['In paragraph craft', 'In university writing', 'During essay editing', 'For GST 111 composition', 'When revising a draft', 'In academic prose'];
    return makeCourseMcq(ctx, {
      subtopic: c.sub,
      difficulty: 'intermediate',
      stem: qIdx === 0 ? c.stem : `${pick(frames, qIdx)}: ${c.stem.charAt(0).toLowerCase()}${c.stem.slice(1)}`,
      options: buildOptions(c.ans, c.dis, ctx.rng),
      correctAnswer: c.ans,
      explanation: c.exp,
    });
  });
}

// =========================================================================
// Topic 19: Academic Essay Writing & Rhetoric
// =========================================================================
const ESSAY_CONCEPTS = [
  { sub: 'Thesis Statement', stem: 'Which property makes a **thesis statement** strong in an argumentative essay?', ans: 'It takes a clear, specific, debatable stance previewing the essay’s line of reasoning.', dis: ['It merely announces the topic (*"This essay discusses water."*).', 'It states an indisputable fact (*"Nigeria is in Africa."*).', 'It asks three unrelated rhetorical questions.'], exp: 'A strong thesis is arguable, narrow, and defensible.' },
  { sub: 'Expository Essay', stem: 'An essay designed chiefly to **explain a process, concept, or mechanism** neutrally with facts is:', ans: 'Expository essay', dis: ['Narrative fable', 'Satirical monologue', 'Lyrical ballad'], exp: 'Expository writing clarifies and informs objectively.' },
  { sub: 'Argumentative Essay', stem: 'An essay defending a controversial claim using evidence while **refuting counter-arguments** is:', ans: 'Argumentative (persuasive) essay', dis: ['Descriptive travelogue', 'Personal diary entry', 'Inventory list'], exp: 'Addressing counter-arguments strengthens ethos and logos.' },
  { sub: 'Descriptive Essay', stem: 'Which essay relies heavily on vivid **sensory details** (sight, sound, texture, smell) to recreate a place or scene?', ans: 'Descriptive essay', dis: ['Statistical lab abstract', 'Legal affidavit', 'Formal memo'], exp: 'Descriptive essays paint concrete mental images.' },
  { sub: 'Narrative Essay', stem: 'Telling a coherent sequence of events with plot, setting, conflict, and resolution characterizes a:', ans: 'Narrative essay', dis: ['Expository definition', 'Technical blueprint', 'Budget spreadsheet'], exp: 'Narratives trace events through time to illustrate a point.' },
  { sub: 'Ethos, Pathos, Logos', stem: 'In classical rhetoric, appealing to the audience through **data, statistics, and sound deductive logic** is:', ans: 'Logos', dis: ['Ethos', 'Pathos', 'Irony'], exp: '*Ethos* = credibility; *Pathos* = emotion; *Logos* = reason/evidence.' },
  { sub: 'Ethos', stem: 'Citing peer-reviewed experts fairly and acknowledging limitations builds the writer’s:', ans: 'Ethos (credibility and trustworthiness)', dis: ['Pathos (anger)', 'Ad hominem bias', 'Hyperbole'], exp: 'Fair, accurate scholarship establishes authority.' },
  { sub: 'Essay Conclusion', stem: 'What should a polished **academic essay conclusion** accomplish?', ans: 'Synthesize the main insights, restate the thesis in fresh words, and highlight broader significance.', dis: ['Introduce brand-new unrelated evidence.', 'Copy the introduction word for word.', 'End abruptly with *"That’s all I know."*'], exp: 'Conclusions deliver closure and takeaway value.' },
];

const FALLACIES: Array<{ name: string; ex: string; exp: string }> = [
  { name: 'Ad hominem', ex: 'Rejecting a solar policy solely because its author dresses shabbily.', exp: 'Attacks the **person** instead of the argument.' },
  { name: 'Straw man', ex: 'Claiming *"Students wanting shorter queues obviously oppose all examinations."*', exp: 'Distorts the opponent’s view into an easier caricature to knock down.' },
  { name: 'False dilemma (either/or)', ex: '*"Either we ban all smartphones on campus or literacy dies completely."*', exp: 'Ignores reasonable middle-ground options.' },
  { name: 'Slippery slope', ex: '*"If we allow one extension, soon nobody will submit any work forever."*', exp: 'Asserts an extreme chain reaction without causal evidence.' },
  { name: 'Hasty generalization', ex: 'Meeting two rude passengers and concluding *"Every citizen of that city is hostile."*', exp: 'Draws a broad rule from an unrepresentative sample.' },
  { name: 'Post hoc ergo propter hoc', ex: '*"I wore my blue shirt and passed; therefore the shirt caused my A."*', exp: 'Assumes mere sequence in time implies causation.' },
  { name: 'Appeal to popularity (bandwagon)', ex: '*"Millions share this rumour online, so it must be scientifically true."*', exp: 'Popularity does not establish truth.' },
  { name: 'Circular reasoning (begging the question)', ex: '*"This textbook is authoritative because it was written with complete authority."*', exp: 'Restates the conclusion as its own premise.' },
];

export function buildTopic19Essay(ctx: CourseCtx, target: number): Question[] {
  return pushUntil(ctx, target, (k) => {
    const mode = k % 2;
    if (mode === 0) {
      const e = pick(ESSAY_CONCEPTS, k);
      const qIdx = Math.floor(k / ESSAY_CONCEPTS.length);
      const frames = ['In essay composition', 'In GST 111 rhetoric', 'When planning an academic paper', 'During peer review', 'For undergraduate essays', 'In scholarly argument'];
      return makeCourseMcq(ctx, {
        subtopic: e.sub,
        difficulty: 'intermediate',
        stem: qIdx === 0 ? e.stem : `${pick(frames, qIdx)}: ${e.stem.charAt(0).toLowerCase()}${e.stem.slice(1)}`,
        options: buildOptions(e.ans, e.dis, ctx.rng),
        correctAnswer: e.ans,
        explanation: e.exp,
      });
    }
    const f = pick(FALLACIES, k);
    const qIdx = Math.floor(k / FALLACIES.length);
    const pool = FALLACIES.map((x) => x.name).filter((n) => n !== f.name);
    const qs = ['Identify the **logical fallacy** in this statement', 'Which reasoning error appears here', 'Classify the flaw in this argument', 'In critical writing, this claim illustrates'];
    return makeCourseMcq(ctx, {
      subtopic: 'Logical Fallacies',
      difficulty: 'advanced',
      stem: `${pick(qs, qIdx)}: *${f.ex}*`,
      options: buildOptions(f.name, [pool[qIdx % pool.length], pool[(qIdx + 2) % pool.length], pool[(qIdx + 5) % pool.length]], ctx.rng),
      correctAnswer: f.name,
      explanation: f.exp,
    });
  });
}

// =========================================================================
// Topic 20: Formal Letters, Memos, Reports & Referencing
// =========================================================================
const FORMAL_DOCS = [
  { sub: 'Salutation & Subscription', stem: 'In British formal letter convention, if you open with **"Dear Sir/Madam,"**, which complimentary close is accurate?', ans: 'Yours faithfully,', dis: ['Yours sincerely,', 'Warm regards always,', 'Best wishes buddy,'], exp: 'Unnamed recipient (*Sir/Madam*) → **Yours faithfully**; named (*Dear Dr. Bello*) → **Yours sincerely**.' },
  { sub: 'Named Formal Close', stem: 'If a formal application opens with **"Dear Professor Okafor,"**, which complimentary close follows BrE rules?', ans: 'Yours sincerely,', dis: ['Yours faithfully,', 'Bye for now,', 'Affectionately yours,'], exp: 'Named salutation pairs with **Yours sincerely**.' },
  { sub: 'Formal Letter Layout', stem: 'In a formal letter addressed to the Registrar, where does the **writer’s own address** normally appear?', ans: 'At the top right corner (or left in full-block modern layout), above the date', dis: ['Below the final signature', 'Inside the subject heading', 'On the envelope flap only'], exp: 'Sender’s address + date precede the recipient’s inside address.' },
  { sub: 'Internal Memo', stem: 'Which four-line header typically opens a concise **internal office memorandum**?', ans: 'TO / FROM / DATE / SUBJECT', dis: ['DEAR / BODY / LOVE / P.S.', 'ABSTRACT / METHODS / BIBLIOGRAPHY / INDEX', 'CHAPTER / STANZA / VERSE / RHYME'], exp: 'Memos omit *Dear...* and *Yours faithfully*, emphasizing speed and clarity.' },
  { sub: 'Committee Minutes', stem: 'What is the proper role of **official minutes** of a university meeting?', ans: 'An objective, past-tense record of attendance, motions, decisions, and action items', dis: ['A dramatic verbatim novel including jokes', 'Personal gossip about late members', 'A preview of next year’s advertisements'], exp: 'Minutes record *decisions made* objectively in reported past tense.' },
  { sub: 'Report Executive Summary', stem: 'In a formal engineering/business report, what does the **Executive Summary** provide?', ans: 'A self-contained overview of purpose, key findings, conclusions, and recommendations for busy readers', dis: ['A complete raw data appendix', 'Author childhood biographies', 'Only blank graph paper'], exp: 'Decision-makers read the Executive Summary first.' },
  { sub: 'APA 7th Edition', stem: 'Which **APA 7th** in-text citation correctly attributes a direct quote from **Adeyemi (2024, page 18)**?', ans: '(Adeyemi, 2024, p. 18)', dis: ['(Adeyemi 18)', '[Adeyemi: 2024 pg 18]', '(2024, p. 18, Adeyemi)'], exp: 'APA author-date format includes comma-separated author, year, and *p.* for single page (*pp.* for range).' },
  { sub: 'APA Multiple Authors', stem: 'In **APA 7th**, how do you cite a source with **three or more authors** (e.g. Bello, Eze, & Musa, 2023) in text from the very first mention?', ans: '(Bello et al., 2023)', dis: ['(Bello, Eze, and Musa, 2023)', '(Bello et. al, 2023)', '(Eze & others 2023)'], exp: 'APA 7th uses *et al.* (period after *al.*, none after *et*) immediately for 3+ authors.' },
  { sub: 'MLA 9th Edition', stem: 'Which **MLA 9th** parenthetical citation properly references page **42** of a book by **Okoro**?', ans: '(Okoro 42)', dis: ['(Okoro, 2021, p. 42)', '(Okoro: p.42)', '(p. 42, Okoro)'], exp: 'MLA uses author surname + page number with **no comma** and no *p.*.' },
  { sub: 'References vs Bibliography', stem: 'How does an APA **References** list differ from a **Bibliography**?', ans: '*References* lists only sources explicitly cited in the text; a *Bibliography* may include background works read.', dis: ['*References* includes only movies', '*Bibliography* forbids listing books', 'Both exclude author surnames'], exp: 'Every in-text citation must match an entry in *References*.' },
];

export function buildTopic20FormalDocs(ctx: CourseCtx, target: number): Question[] {
  const frames = ['In professional correspondence', 'Under university conventions', 'When drafting formal documents', 'In GST 111 business writing', 'For official submissions', 'In scholarly documentation'];
  return pushUntil(ctx, target, (k) => {
    const mode = k % 2;
    if (mode === 0) {
      const d = pick(FORMAL_DOCS, k);
      const qIdx = Math.floor(k / FORMAL_DOCS.length);
      return makeCourseMcq(ctx, {
        subtopic: d.sub,
        difficulty: 'intermediate',
        stem: qIdx === 0 ? d.stem : `${pick(frames, qIdx)}: ${d.stem.charAt(0).toLowerCase()}${d.stem.slice(1)}`,
        options: buildOptions(d.ans, d.dis, ctx.rng),
        correctAnswer: d.ans,
        explanation: d.exp,
      });
    }
    const tf: Array<[string, boolean, string]> = [
      ['Formal letters permit slang abbreviations like *u*, *btw*, and *gonna* whenever space is tight.', false, 'Always use complete standard spellings and formal register.'],
      ['A formal letter’s **signature block** should include the handwritten signature above the typed full name (and title/role if applicable).', true, 'Clear identification ensures accountability.'],
      ['In APA 7th, entries on the *References* page are arranged **alphabetically by first author’s surname** with hanging indents.', true, 'Never number APA references unless instructed otherwise.'],
      ['Placing a comma between *et* and *al.* (*et, al.*) is proper Latin citation style.', false, 'Correct punctuation is **et al.** (space, no comma, period after *al.*).'],
      ['A formal report’s **Recommendations** should flow directly from the **Findings** and **Conclusions**.', true, 'Evidence → deduction → actionable recommendation maintains logical integrity.'],
      ['Using two exclamation marks after the subject heading of an application letter conveys confidence.', false, 'Exclamation marks undermine formal tone.'],
      ['Minutes of a meeting are formally checked and approved as accurate at the **next** meeting.', true, 'Adoption of previous minutes is a standard agenda item.'],
      ['Every direct quotation inside an academic essay requires quotation marks (or block format), author, year, and page number.', true, 'Omitting page/location or quotes constitutes improper attribution.'],
      ['Formal emails to lecturers benefit from a descriptive **Subject line**, polite salutation, concise body, and course code.', true, 'Clear context speeds helpful responses.'],
      ['*Ibid.* means *"in the same place"* (referring to the immediately preceding source).', true, 'Common in footnote styles (Chicago/OSCOLA), though not used in APA.'],
    ];
    const [stmt, isTrue, exp] = pick(tf, k);
    const qIdx = Math.floor(k / tf.length);
    return makeCourseTF(ctx, {
      subtopic: 'Correspondence & Citation Norms',
      difficulty: 'beginner',
      stem: qIdx === 0 ? stmt : `${pick(frames, qIdx)}: ${stmt.charAt(0).toLowerCase()}${stmt.slice(1)}`,
      isTrue,
      explanation: exp,
    });
  });
}
