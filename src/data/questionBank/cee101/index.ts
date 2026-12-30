import type { Question } from '../../../types/academic';
import {
  buildCourseBank,
  fillConceptualTopic,
  type CourseCtx,
  type TopicSpec,
} from '../shared';
import { CEE101_CONCEPTS_A, CEE101_TF_A } from './concepts_a';
import { CEE101_CONCEPTS_B, CEE101_TF_B } from './concepts_b';
import { buildCee101Numeric } from './numerics';

const TOPICS: TopicSpec[] = [
  { id: 'cee101-t01', title: 'Introduction to Civil Engineering' },
  { id: 'cee101-t02', title: 'Major Branches of Civil Engineering' },
  { id: 'cee101-t03', title: 'Engineering Materials' },
  { id: 'cee101-t04', title: 'Building Construction' },
  { id: 'cee101-t05', title: 'Surveying and Measurement' },
  { id: 'cee101-t06', title: 'Structural Engineering Fundamentals' },
  { id: 'cee101-t07', title: 'Soil and Foundation Engineering' },
  { id: 'cee101-t08', title: 'Water Resources and Environmental Engineering' },
  { id: 'cee101-t09', title: 'Transportation Engineering' },
  { id: 'cee101-t10', title: 'Construction Management' },
  { id: 'cee101-t11', title: 'Professional Practice' },
];

const ALL_CONCEPTS = { ...CEE101_CONCEPTS_A, ...CEE101_CONCEPTS_B };
const ALL_TF = { ...CEE101_TF_A, ...CEE101_TF_B };

function buildTopic(ctx: CourseCtx, target: number): Question[] {
  const concepts = ALL_CONCEPTS[ctx.topicId] ?? [];
  const tfItems = ALL_TF[ctx.topicId] ?? [];
  return fillConceptualTopic(ctx, target, concepts, tfItems, (c, k) =>
    buildCee101Numeric(c, c.topicId, k)
  );
}

let cached: Question[] | null = null;

/** Generates exactly 5,000 structured, advanced, unique questions for CEE 101 */
export function getCee101QuestionBank(): Question[] {
  if (!cached) {
    cached = buildCourseBank('cee-101', 'cee101', 20261301, TOPICS, buildTopic);
  }
  return cached;
}
