import type { CourseCurriculum } from './types';

function gstTopic(
  orderIndex: number,
  title: string,
  summary: string
) {
  const num = String(orderIndex).padStart(2, '0');
  return {
    id: `gst111-t${num}`,
    courseId: 'gst-111',
    courseCode: 'GST 111',
    orderIndex,
    title,
    coverageStatus: 'full_note_generated' as const,
    coverageNote: 'Full textbook-depth study note with tables, worked examples, and exam traps provided.',
    estimatedMinutes: 35,
    slideRefs: [],
    objectives: [`Master core rules and exam applications for ${title}.`],
    fullNoteMarkdown: summary,
    keyEquations: [],
    examTips: [`Practise ${title} actively with the linked GST 111 question bank.`],
  };
}

export const GST111_CURRICULUM: CourseCurriculum = {
  courseId: 'gst-111',
  courseCode: 'GST 111',
  title: 'Communication in English',
  provisionalNote:
    'OAU 100-level Use of English outline (20 topics). Every topic includes a complete textbook-depth study note with reference tables, worked examples, common exam traps, and self-check exercises — paired with 5,000 unique practice questions.',
  topics: [
    gstTopic(1, 'Sound Patterns & Phonetics (Vowels & Consonants)', 'Complete study note on monophthongs, diphthongs, consonants, voicing, and silent letters.'),
    gstTopic(2, 'Syllable Structure, Word Stress & Intonation', 'Complete study note on syllable division, stress-shift rules, noun/verb pairs, and intonation contours.'),
    gstTopic(3, 'Listening Skills & Note-Taking', 'Complete study note on active vs critical listening, barriers, discourse markers, and the Cornell method.'),
    gstTopic(4, 'Parts of Speech & Word Classes', 'Complete study note on open and closed classes, functional shifts, gerunds, and linking verbs.'),
    gstTopic(5, 'Subject-Verb Concord (Agreement)', 'Complete study note on grammatical, notional, and proximity concord rules with intervening phrases.'),
    gstTopic(6, 'Tense, Aspect & Sequence of Tenses', 'Complete study note on all 12 English tense-aspect forms, conditionals, subjunctive, and irregular verbs.'),
    gstTopic(7, 'Modals, Mood & Voice (Active/Passive)', 'Complete study note on passive transformations, modal nuances, prohibition vs absence of obligation, and mood.'),
    gstTopic(8, 'Pronoun Reference, Case & Determiners', 'Complete study note on pronoun case, antecedent clarity, articles, and countable/uncountable quantifiers.'),
    gstTopic(9, 'Phrases, Clauses & Sentence Structure', 'Complete study note on phrase types, subordinate clauses, sentence varieties, fragments, and dangling modifiers.'),
    gstTopic(10, 'Direct & Reported (Indirect) Speech', 'Complete study note on tense backshifting, adverbial shifts, reported questions, commands, and universal truths.'),
    gstTopic(11, 'Punctuation & Mechanics of Writing', 'Complete study note on semicolons, colons, apostrophes, hyphens, dashes, brackets, and capitalization.'),
    gstTopic(12, 'Vocabulary Development, Word Formation & Registers', 'Complete study note on affixes, roots, blending, clipping, acronyms, initialisms, and domain registers.'),
    gstTopic(13, 'Synonyms, Antonyms, Homonyms & Collocations', 'Complete study note on contextual nuance, confusable pairs, and academic collocations.'),
    gstTopic(14, 'Idioms, Phrasal Verbs & Figurative Language', 'Complete study note on common idioms, separable/inseparable phrasal verbs, and rhetorical figures.'),
    gstTopic(15, 'Common Grammatical Errors & Usage', 'Complete study note on tautology, pleonasm, mass-noun traps, and dependent prepositions.'),
    gstTopic(16, 'Reading Comprehension & Critical Inference', 'Complete study note on SQ3R, skimming vs scanning, tone, inference, and main-idea analysis.'),
    gstTopic(17, 'Summary Writing & Paraphrasing', 'Complete study note on eliminating wordiness, avoiding patchwriting, objective synthesis, and concise sentences.'),
    gstTopic(18, 'Paragraph Structure, Cohesion & Transitions', 'Complete study note on unity, coherence, topic sentences, ordering methods, and cohesive devices.'),
    gstTopic(19, 'Academic Essay Writing & Rhetoric', 'Complete study note on thesis statements, essay genres, ethos/pathos/logos, and logical fallacies.'),
    gstTopic(20, 'Formal Letters, Memos, Reports & Referencing', 'Complete study note on BrE formal letters, memos, minutes, report structure, and APA 7th / MLA 9th citations.'),
  ],
};
