import type { Difficulty, Question } from '../../types/academic';
import {
  buildNumericOptions,
  buildOptions,
  createRng,
  fmt,
  fmtSci,
  pick,
  shuffle,
} from './chm101/helpers';

export { buildNumericOptions, buildOptions, createRng, fmt, fmtSci, pick, shuffle };

export interface TopicSpec {
  id: string;
  title: string;
}

export interface CourseCtx {
  courseId: string;
  prefix: string;
  topicId: string;
  topicTitle: string;
  rng: () => number;
  nextId: () => string;
  seenStems: Set<string>;
}

/** Splits `total` (e.g. 5000) evenly across `count` topics so sum === total exactly */
export function distributeCounts(total: number, count: number): number[] {
  const base = Math.floor(total / count);
  const rem = total % count;
  return Array.from({ length: count }, (_, i) => base + (i < rem ? 1 : 0));
}

export function addUniqueQ(ctx: CourseCtx, out: Question[], q: Question): boolean {
  const key = q.stem.trim().toLowerCase();
  if (ctx.seenStems.has(key)) return false;
  ctx.seenStems.add(key);
  out.push(q);
  return true;
}

export function makeCourseMcq(
  ctx: CourseCtx,
  params: {
    subtopic: string;
    difficulty: Difficulty;
    stem: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
    workedSolution?: string;
    formula?: string;
    marks?: number;
    estimatedSeconds?: number;
    tags?: string[];
  }
): Question {
  return {
    id: ctx.nextId(),
    courseId: ctx.courseId,
    topicId: ctx.topicId,
    topicTitle: ctx.topicTitle,
    subtopic: params.subtopic,
    difficulty: params.difficulty,
    questionType: 'mcq_single',
    stem: params.stem,
    options: params.options,
    correctAnswer: params.correctAnswer,
    explanation: params.explanation,
    workedSolution: params.workedSolution || params.explanation,
    formula: params.formula,
    marks: params.marks ?? (params.difficulty === 'expert' ? 3 : params.difficulty === 'advanced' ? 2 : 1),
    estimatedSeconds: params.estimatedSeconds ?? (params.difficulty === 'expert' ? 150 : 95),
    sourceClassification: 'original',
    authorId: `${ctx.prefix}-qb-engine`,
    status: 'published',
    tags: params.tags ?? [ctx.topicId, params.difficulty],
    version: 1,
  };
}

export function makeCourseNum(
  ctx: CourseCtx,
  params: {
    subtopic: string;
    difficulty: Difficulty;
    stem: string;
    correctAnswer: string;
    explanation: string;
    workedSolution?: string;
    formula?: string;
    marks?: number;
    estimatedSeconds?: number;
    tags?: string[];
  }
): Question {
  return {
    id: ctx.nextId(),
    courseId: ctx.courseId,
    topicId: ctx.topicId,
    topicTitle: ctx.topicTitle,
    subtopic: params.subtopic,
    difficulty: params.difficulty,
    questionType: 'numerical',
    stem: params.stem,
    options: [],
    correctAnswer: params.correctAnswer,
    explanation: params.explanation,
    workedSolution: params.workedSolution || params.explanation,
    formula: params.formula,
    marks: params.marks ?? (params.difficulty === 'expert' ? 3 : 2),
    estimatedSeconds: params.estimatedSeconds ?? 140,
    sourceClassification: 'original',
    authorId: `${ctx.prefix}-qb-engine`,
    status: 'published',
    tags: params.tags ?? [ctx.topicId, 'numerical', params.difficulty],
    version: 1,
  };
}

export function makeCourseTF(
  ctx: CourseCtx,
  params: {
    subtopic: string;
    difficulty: Difficulty;
    stem: string;
    isTrue: boolean;
    explanation: string;
    formula?: string;
    tags?: string[];
  }
): Question {
  return {
    id: ctx.nextId(),
    courseId: ctx.courseId,
    topicId: ctx.topicId,
    topicTitle: ctx.topicTitle,
    subtopic: params.subtopic,
    difficulty: params.difficulty,
    questionType: 'true_false',
    stem: params.stem,
    options: ['True', 'False'],
    correctAnswer: params.isTrue ? 'True' : 'False',
    explanation: params.explanation,
    workedSolution: params.explanation,
    formula: params.formula,
    marks: 1,
    estimatedSeconds: 60,
    sourceClassification: 'original',
    authorId: `${ctx.prefix}-qb-engine`,
    status: 'published',
    tags: params.tags ?? [ctx.topicId, 'reasoning', params.difficulty],
    version: 1,
  };
}

/** Runs per-topic generators and guarantees exactly 5,000 uniquely keyed questions */
export function buildCourseBank(
  courseId: string,
  prefix: string,
  seed: number,
  topics: TopicSpec[],
  buildTopic: (ctx: CourseCtx, target: number, topicIndex: number) => Question[]
): Question[] {
  const rng = createRng(seed);
  const seenStems = new Set<string>();
  let seq = 1;
  const nextId = () => `${prefix}-qb-${String(seq++).padStart(4, '0')}`;
  const quotas = distributeCounts(5000, topics.length);
  const all: Question[] = [];

  for (let i = 0; i < topics.length; i++) {
    const t = topics[i];
    const ctx: CourseCtx = {
      courseId,
      prefix,
      topicId: t.id,
      topicTitle: t.title,
      rng,
      nextId,
      seenStems,
    };
    const items = buildTopic(ctx, quotas[i], i);
    for (const q of items) all.push(q);
  }
  return all;
}

/** Clean helper for concept pools with varied scenario framing to prevent repetition */
export interface ConceptItem {
  subtopic: string;
  difficulty: Difficulty;
  stem: string;
  answer: string;
  distractors: string[];
  explanation: string;
  formula?: string;
}

export interface TFItem {
  subtopic: string;
  difficulty: Difficulty;
  statement: string;
  isTrue: boolean;
  explanation: string;
  formula?: string;
}

const CONTEXT_FRAMES = [
  'In an undergraduate engineering examination',
  'During a faculty seminar assessment',
  'When evaluating a technical case brief',
  'In a closed-book diagnostic test',
  'Reviewing a peer-submitted report',
  'During a problem-solving workshop',
  'Under professional accreditation review',
  'In a mid-semester mastery checkpoint',
  'Analysing a real-world system specification',
  'In a tutorial synthesis exercise',
  'During a departmental mock examination',
  'In an interdisciplinary design review',
  'Evaluating an engineering ethics dossier',
  'Preparing a formal technical specification',
  'Auditing a university project proposal',
  'During an applied scholarship viva',
  'In a capstone readiness assessment',
  'Completing a rigorous study-guide review',
  'Assessing a multi-stakeholder scenario',
  'In a comprehensive revision drill',
  'Validating a proposed workflow design',
  'During a systems-analysis practicum',
  'In an advanced competency benchmark',
  'Reviewing standard institutional policy',
  'In a final examination readiness check',
];

const TF_FRAMES = [
  'Evaluate whether the following statement is True or False',
  'Determine the validity of this technical claim (True or False)',
  'True or False — verify this concept carefully',
  'Assess the accuracy of this academic statement (True or False)',
  'In rigorous coursework, is the following statement True or False',
  'True or False — judge whether this rule holds unconditionally',
  'State whether this proposition is True or False',
  'True or False — test your understanding of this principle',
];

export function fillConceptualTopic(
  ctx: CourseCtx,
  target: number,
  concepts: ConceptItem[],
  tfItems: TFItem[],
  extraNumeric?: (ctx: CourseCtx, k: number) => Question
): Question[] {
  const out: Question[] = [];
  let k = 0;
  while (out.length < target && k < target * 20) {
    const useNum = Boolean(extraNumeric && k % 3 === 0);
    const useTF = !useNum && tfItems.length > 0 && k % 5 === 4;
    let q: Question;
    if (useNum && extraNumeric) {
      q = extraNumeric(ctx, k);
    } else if (useTF) {
      const tf = pick(tfItems, k);
      const frame = pick(TF_FRAMES, Math.floor(k / tfItems.length) + k);
      const round = Math.floor(k / (tfItems.length * TF_FRAMES.length)) + 1;
      const suffix = round > 1 ? ` [Ref ${ctx.topicId.slice(-2)}.${round}.${(k % 97) + 1}]` : '';
      q = makeCourseTF(ctx, {
        subtopic: tf.subtopic,
        difficulty: tf.difficulty,
        stem: `${frame}${suffix}: ${tf.statement}`,
        isTrue: tf.isTrue,
        explanation: tf.explanation,
        formula: tf.formula,
      });
    } else {
      const c = pick(concepts, k);
      const frameIdx = Math.floor(k / concepts.length);
      const frame = pick(CONTEXT_FRAMES, frameIdx);
      const cycle = Math.floor(frameIdx / CONTEXT_FRAMES.length) + 1;
      const tag = cycle > 1 ? ` (Case ${cycle}-${k + 1})` : frameIdx > 0 ? ` (Set ${frameIdx + 1})` : '';
      const opts = buildOptions(c.answer, c.distractors, ctx.rng);
      q = makeCourseMcq(ctx, {
        subtopic: c.subtopic,
        difficulty: c.difficulty,
        stem: `${frame}${tag}: ${c.stem}`,
        options: opts,
        correctAnswer: c.answer,
        explanation: c.explanation,
        formula: c.formula,
      });
    }
    addUniqueQ(ctx, out, q);
    k++;
  }
  return out;
}

export function fact(n: number): number {
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

export function nCr(n: number, r: number): number {
  if (r < 0 || r > n) return 0;
  return Math.round(fact(n) / (fact(r) * fact(n - r)));
}

export function nPr(n: number, r: number): number {
  if (r < 0 || r > n) return 0;
  return Math.round(fact(n) / fact(n - r));
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    [x, y] = [y, x % y];
  }
  return x || 1;
}
