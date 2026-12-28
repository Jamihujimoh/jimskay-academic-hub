import type { Difficulty, Question } from '../../../types/academic';

/** Deterministic mulberry32 PRNG so IDs and generated bank stay stable across reloads */
export function createRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(arr: T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pick<T>(arr: T[], index: number): T {
  return arr[((index % arr.length) + arr.length) % arr.length];
}

export function fmt(n: number, decimals = 2): string {
  if (!Number.isFinite(n)) return '0';
  const fixed = n.toFixed(decimals);
  return fixed === '-0' || fixed === '-0.00' || fixed === '-0.0' ? fixed.slice(1) : fixed;
}

export function fmtSci(n: number, sig = 2): string {
  if (n === 0) return '0';
  const exp = Math.floor(Math.log10(Math.abs(n)));
  const mant = n / Math.pow(10, exp);
  return `${mant.toFixed(sig)} \\times 10^{${exp}}`;
}

/** Build 4 strictly distinct MCQ options containing `correct` and shuffled deterministically */
export function buildOptions(
  correct: string,
  candidates: string[],
  rng: () => number,
  fallbackFn?: (n: number) => string
): string[] {
  const seen = new Set<string>([correct.trim()]);
  const distractors: string[] = [];
  for (const c of candidates) {
    const clean = c.trim();
    if (!clean || seen.has(clean)) continue;
    seen.add(clean);
    distractors.push(clean);
    if (distractors.length === 3) break;
  }
  let attempt = 1;
  while (distractors.length < 3) {
    const alt = fallbackFn ? fallbackFn(attempt) : `${correct} (alt ${attempt})`;
    if (!seen.has(alt.trim())) {
      seen.add(alt.trim());
      distractors.push(alt.trim());
    }
    attempt++;
  }
  return shuffle([correct.trim(), ...distractors], rng);
}

/** Ensure numeric distractors stay cleanly formatted and distinct from `correctNum` */
export function buildNumericOptions(
  correctNum: number,
  rawDistractors: number[],
  decimals: number,
  unit: string,
  rng: () => number,
  allowNegative = false
): { options: string[]; correctAnswer: string } {
  const unitSuffix = unit ? ` ${unit}` : '';
  const correctStr = `${fmt(correctNum, decimals)}${unitSuffix}`;
  const seen = new Set<string>([correctStr]);
  const extras: string[] = [];
  for (const d of rawDistractors) {
    if (!Number.isFinite(d)) continue;
    if (!allowNegative && d <= 0) continue;
    const s = `${fmt(d, decimals)}${unitSuffix}`;
    if (!seen.has(s)) {
      seen.add(s);
      extras.push(s);
      if (extras.length === 3) break;
    }
  }
  const factors = [1.18, 0.82, 1.37, 0.67, 1.54, 0.52, 2.0, 0.5];
  let idx = 0;
  while (extras.length < 3 && idx < factors.length) {
    const cand = correctNum === 0 ? idx + 1 : correctNum * factors[idx];
    const v = allowNegative ? cand : Math.abs(cand);
    const s = `${fmt(v, decimals)}${unitSuffix}`;
    if (!seen.has(s)) {
      seen.add(s);
      extras.push(s);
    }
    idx++;
  }
  let bump = 1;
  while (extras.length < 3) {
    const s = `${fmt(correctNum + bump * Math.pow(10, -decimals) * 7, decimals)}${unitSuffix}`;
    if (!seen.has(s)) {
      seen.add(s);
      extras.push(s);
    }
    bump++;
  }
  return {
    options: shuffle([correctStr, ...extras], rng),
    correctAnswer: correctStr,
  };
}

export interface QuestionBuilderCtx {
  topicId: string;
  topicTitle: string;
  rng: () => number;
  nextId: () => string;
  seenStems: Set<string>;
}

export function makeMcq(
  ctx: QuestionBuilderCtx,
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
    courseId: 'chm-101',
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
    authorId: 'chm101-qb-engine',
    status: 'published',
    tags: params.tags ?? [ctx.topicId, params.difficulty],
    version: 1,
  };
}

export function makeNumerical(
  ctx: QuestionBuilderCtx,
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
    courseId: 'chm-101',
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
    authorId: 'chm101-qb-engine',
    status: 'published',
    tags: params.tags ?? [ctx.topicId, 'numerical', params.difficulty],
    version: 1,
  };
}

export function makeTrueFalse(
  ctx: QuestionBuilderCtx,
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
  const correctAnswer = params.isTrue ? 'True' : 'False';
  return {
    id: ctx.nextId(),
    courseId: 'chm-101',
    topicId: ctx.topicId,
    topicTitle: ctx.topicTitle,
    subtopic: params.subtopic,
    difficulty: params.difficulty,
    questionType: 'true_false',
    stem: params.stem,
    options: ['True', 'False'],
    correctAnswer,
    explanation: params.explanation,
    workedSolution: params.explanation,
    formula: params.formula,
    marks: 1,
    estimatedSeconds: 60,
    sourceClassification: 'original',
    authorId: 'chm101-qb-engine',
    status: 'published',
    tags: params.tags ?? [ctx.topicId, 'reasoning', params.difficulty],
    version: 1,
  };
}
