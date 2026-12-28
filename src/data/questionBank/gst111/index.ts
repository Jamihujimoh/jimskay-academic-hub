import type { Question } from '../../../types/academic';
import { buildCourseBank, type CourseCtx, type TopicSpec } from '../shared';
import {
  buildTopic01Phonetics,
  buildTopic02Stress,
  buildTopic03Listening,
  buildTopic04WordClasses,
  buildTopic05Concord,
  buildTopic06Tense,
  buildTopic07VoiceModals,
} from './part1_speech_grammar';
import {
  buildTopic08Pronouns,
  buildTopic09Clauses,
  buildTopic10Speech,
  buildTopic11Punctuation,
  buildTopic12Vocabulary,
  buildTopic13Lexis,
  buildTopic14Idioms,
} from './part2_syntax_vocab';
import {
  buildTopic15Errors,
  buildTopic16Reading,
  buildTopic17Summary,
  buildTopic18Paragraphs,
  buildTopic19Essay,
  buildTopic20FormalDocs,
} from './part3_writing_comp';
import { topUpGstTopic } from './extra_pools';

export const GST111_TOPICS: TopicSpec[] = [
  { id: 'gst111-t01', title: 'Sound Patterns & Phonetics (Vowels & Consonants)' },
  { id: 'gst111-t02', title: 'Syllable Structure, Word Stress & Intonation' },
  { id: 'gst111-t03', title: 'Listening Skills & Note-Taking' },
  { id: 'gst111-t04', title: 'Parts of Speech & Word Classes' },
  { id: 'gst111-t05', title: 'Subject-Verb Concord (Agreement)' },
  { id: 'gst111-t06', title: 'Tense, Aspect & Sequence of Tenses' },
  { id: 'gst111-t07', title: 'Modals, Mood & Voice (Active/Passive)' },
  { id: 'gst111-t08', title: 'Pronoun Reference, Case & Determiners' },
  { id: 'gst111-t09', title: 'Phrases, Clauses & Sentence Structure' },
  { id: 'gst111-t10', title: 'Direct & Reported (Indirect) Speech' },
  { id: 'gst111-t11', title: 'Punctuation & Mechanics of Writing' },
  { id: 'gst111-t12', title: 'Vocabulary Development, Word Formation & Registers' },
  { id: 'gst111-t13', title: 'Synonyms, Antonyms, Homonyms & Collocations' },
  { id: 'gst111-t14', title: 'Idioms, Phrasal Verbs & Figurative Language' },
  { id: 'gst111-t15', title: 'Common Grammatical Errors & Usage' },
  { id: 'gst111-t16', title: 'Reading Comprehension & Critical Inference' },
  { id: 'gst111-t17', title: 'Summary Writing & Paraphrasing' },
  { id: 'gst111-t18', title: 'Paragraph Structure, Cohesion & Transitions' },
  { id: 'gst111-t19', title: 'Academic Essay Writing & Rhetoric' },
  { id: 'gst111-t20', title: 'Formal Letters, Memos, Reports & Referencing' },
];

const BUILDERS: Array<(ctx: CourseCtx, target: number) => Question[]> = [
  buildTopic01Phonetics,
  buildTopic02Stress,
  buildTopic03Listening,
  buildTopic04WordClasses,
  buildTopic05Concord,
  buildTopic06Tense,
  buildTopic07VoiceModals,
  buildTopic08Pronouns,
  buildTopic09Clauses,
  buildTopic10Speech,
  buildTopic11Punctuation,
  buildTopic12Vocabulary,
  buildTopic13Lexis,
  buildTopic14Idioms,
  buildTopic15Errors,
  buildTopic16Reading,
  buildTopic17Summary,
  buildTopic18Paragraphs,
  buildTopic19Essay,
  buildTopic20FormalDocs,
];

let cached: Question[] | null = null;

/** Returns exactly 5,000 unique, clean academic questions for GST 111 (Communication in English) */
export function getGst111QuestionBank(): Question[] {
  if (!cached) {
    cached = buildCourseBank('gst-111', 'gst111', 2026111, GST111_TOPICS, (ctx, target, idx) =>
      topUpGstTopic(ctx, BUILDERS[idx](ctx, target), target)
    );
  }
  return cached;
}
