const TRACKING_TAG_LABELS = [
  'note Case',
  'Concept Check',
  'Lab Protocol',
  'Safety Scenario',
  'Lab Check',
  'Lab Tube',
  'Drill set',
  'MO Item',
  'Case',
  'Set',
  'Run',
  'Check',
  'Trial',
  'Item',
  'Audit',
  'Verify',
  'Mode',
  'Scenario',
  'Line',
  'Sample',
  'Pair',
  'Batch',
  'Project',
  'Experiment',
  'Dataset',
  'Drill',
  'Assessment',
  'Problem',
  'Reaction',
  'Cell',
  'Variant',
  'Analysis',
  'Template',
  'Question',
  'Profile',
  'Comparison',
  'Structure',
  'Mix',
  'Evaluation',
  'Statement',
  'Concept',
  'Reading',
  'Design',
  'Index',
  'Query',
  'Ref',
];

const TAG_LABEL_PATTERN = TRACKING_TAG_LABELS.map((s) => s.replace(/\s+/g, '\\s+')).join('|');

// Verbose scenario prefixes prepended to conceptual question stems
const VERBOSE_CONTEXT_PREFIXES = [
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

// Verbose True/False lead-in phrases
const VERBOSE_TF_PREFIXES = [
  'Evaluate whether the following statement is True or False',
  'Determine the validity of this technical claim \\(True or False\\)',
  'True or False\\s*[—–-]\\s*verify this concept carefully',
  'Assess the accuracy of this academic statement \\(True or False\\)',
  'In rigorous coursework, is the following statement True or False',
  'True or False\\s*[—–-]\\s*judge whether this rule holds unconditionally',
  'State whether this proposition is True or False',
  'True or False\\s*[—–-]\\s*test your understanding of this principle',
  'True or False',
];

const LEADING_FRAME_REGEX = new RegExp(
  `^(?:${[...VERBOSE_CONTEXT_PREFIXES, ...VERBOSE_TF_PREFIXES].join('|')})` +
    `(?:\\s*\\([^)]{1,40}\\)|\\s*\\[[^\\]]{1,40}\\])*\\s*[:—–-]\\s*`,
  'i'
);

// Standalone leading tag like "(Safety Scenario #1) "
const LEADING_TAG_REGEX = new RegExp(
  `^(?:\\(\\s*(?:${TAG_LABEL_PATTERN})\\s*(?:#\\d+[\\w.\\-]*|\\d+(?:-\\d+)?)\\s*\\)|\\[\\s*(?:${TAG_LABEL_PATTERN})\\s*(?:#?[\\w.\\-]+)\\s*\\])\\s*`,
  'i'
);

// Inline/trailing standalone tracking tag like "(Case #1)", "(Set 6)", "[Ref 03.2.15]"
const INLINE_TAG_REGEX = new RegExp(
  `\\s*(?:\\(\\s*(?:${TAG_LABEL_PATTERN})\\s*(?:#\\d+[\\w.\\-]*|\\d+(?:-\\d+)?)\\s*\\)|\\[\\s*(?:Ref|Set|Case)\\s*#?[\\d.\\-]+\\s*\\])`,
  'gi'
);

// Comma-separated tracking tag inside real data parens, e.g. "($Z = 24$, Problem #101)"
const COMMA_TAG_REGEX = new RegExp(
  `,\\s*(?:${TAG_LABEL_PATTERN})\\s*#\\d+[\\w.\\-]*\\s*(?=\\))`,
  'gi'
);

/**
 * Strips useless framing prefixes and internal tracking tags (e.g. "(Case 4-158)",
 * "[Ref 03.2.15]", "True or False — verify this concept carefully:") from question stems
 * so students see clean, exam-ready prompts.
 */
export function cleanQuestionStem(rawStem?: string | null): string {
  if (!rawStem) return '';
  let s = rawStem.trim();

  // Repeatedly strip leading framing clauses or leading pure tag blocks
  for (let i = 0; i < 3; i++) {
    const next = s.replace(LEADING_FRAME_REGEX, '').replace(LEADING_TAG_REGEX, '').trim();
    if (next === s) break;
    s = next;
  }

  // Strip comma-embedded tags inside parentheses first (preserves real parenthetical data)
  s = s.replace(COMMA_TAG_REGEX, '');

  // Strip standalone inline/trailing tracking tags
  s = s.replace(INLINE_TAG_REGEX, '');

  // Tidy whitespace and stray punctuation left behind by tag removal
  s = s
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\s+([?.!,;:])/g, '$1')
    .replace(/\bd\.p\.\./g, 'd.p.')
    .replace(/\(\s*\)/g, '')
    .replace(/\[\s*\]/g, '')
    .replace(/^[:—–-]\s*/, '')
    .trim();

  // Capitalize first letter if stripping a prefix exposed a lowercase sentence start
  if (/^[a-z]/.test(s) && !/^(?:pH|pOH|pKa|pKb|pKw|mRNA|tRNA|rRNA|dNTP|e\.g\.|i\.e\.)\b/.test(s)) {
    s = s.charAt(0).toUpperCase() + s.slice(1);
  }

  return s || rawStem.trim();
}

export function formatQuestionTypeLabel(qType?: string): string {
  switch (qType) {
    case 'mcq_single':
      return 'Single Choice';
    case 'mcq_multi':
      return 'Multi-Select';
    case 'true_false':
      return 'True / False';
    case 'numerical':
      return 'Numerical';
    case 'short_answer':
      return 'Short Answer';
    case 'structured':
      return 'Structured';
    default:
      return 'Question';
  }
}

export function formatDifficultyLabel(difficulty?: string): string {
  if (!difficulty) return 'Standard';
  return difficulty.charAt(0).toUpperCase() + difficulty.slice(1).toLowerCase();
}

export function difficultyAccentClass(difficulty?: string): string {
  switch ((difficulty || '').toLowerCase()) {
    case 'beginner':
      return 'text-emerald-700 dark:text-emerald-400';
    case 'intermediate':
      return 'text-sky-700 dark:text-sky-400';
    case 'advanced':
      return 'text-amber-700 dark:text-amber-400';
    case 'expert':
      return 'text-rose-700 dark:text-rose-400';
    default:
      return 'text-slate-600 dark:text-slate-400';
  }
}

/**
 * Prevents printing the exact same text twice when a question's workedSolution
 * simply mirrors its explanation.
 */
export function shouldShowWorkedSolution(explanation?: string | null, workedSolution?: string | null): boolean {
  const w = (workedSolution || '').trim();
  if (!w) return false;
  const e = (explanation || '').trim();
  if (!e) return true;
  const norm = (str: string) => str.toLowerCase().replace(/\s+/g, ' ').trim();
  return norm(w) !== norm(e);
}

/** Unbiased Fisher–Yates shuffle (returns a new array). */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}

/** Normalized exact cleaned question stem for duplicate detection. */
export function getQuestionExactKey(stem?: string | null): string {
  return cleanQuestionStem(stem)
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Normalized question template key (collapses parametric clones that share the
 * same wording with only changed numbers or labels).
 */
export function getQuestionTemplateKey(stem?: string | null): string {
  return getQuestionExactKey(stem)
    .replace(/\d+(?:\.\d+)?/g, '#')
    .replace(/#(?:\s*,\s*#)+/g, '#')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface DiversePickCandidate {
  id: string;
  stem: string;
  topicTitle: string;
  subtopic?: string;
  difficulty?: string;
}

export interface SelectDiverseOptions {
  /** Shuffle topics and candidates using Fisher–Yates (default: true). */
  shuffle?: boolean;
  /** Question IDs seen recently; deprioritized so back-to-back sessions stay fresh. */
  recentIds?: ReadonlySet<string>;
  /** Prefer genuine university-level rigor (expert -> advanced -> intermediate -> beginner). */
  prioritizeRigor?: boolean;
}

const RIGOR_RANK: Record<string, number> = {
  expert: 3,
  advanced: 2,
  intermediate: 1,
  beginner: 0,
};

/**
 * Selects up to `count` questions with maximum diversity:
 * 1. Pass 1: at most 1 question per unique template, spread round-robin across topics.
 * 2. Pass 2 (only if unique templates < count): distinct exact cleaned stems, fewest-used template first.
 * 3. Pass 3 (only if unique stems < count): remaining unique question IDs.
 */
export function selectDiverseQuestions<T extends DiversePickCandidate>(
  pool: readonly T[],
  count: number,
  options: SelectDiverseOptions = {}
): T[] {
  const { shuffle = true, recentIds, prioritizeRigor = false } = options;
  const target = Math.min(Math.max(0, count), pool.length);
  if (target === 0) return [];

  // Prefer higher university rigor (when enabled) and fresh IDs not seen recently
  const orderBucket = (items: T[]): T[] => {
    const fresh: T[] = [];
    const seen: T[] = [];
    for (const q of items) {
      if (recentIds && recentIds.has(q.id)) seen.push(q);
      else fresh.push(q);
    }
    return shuffle ? [...shuffleArray(fresh), ...shuffleArray(seen)] : [...fresh, ...seen];
  };

  const ordered = (() => {
    if (!prioritizeRigor) return orderBucket([...pool]);
    const tiers: T[][] = [[], [], [], []]; // [expert, advanced, intermediate, beginner]
    for (const q of pool) {
      const rank = RIGOR_RANK[(q.difficulty || '').toLowerCase()] ?? 1;
      tiers[3 - rank].push(q);
    }
    return tiers.flatMap((tier) => orderBucket(tier));
  })();

  // Pre-compute keys once per item
  const meta = new Map<T, { exact: string; tpl: string }>();
  const byTopic = new Map<string, T[]>();
  for (const q of ordered) {
    meta.set(q, { exact: getQuestionExactKey(q.stem), tpl: getQuestionTemplateKey(q.stem) });
    const topic = q.topicTitle || 'General';
    let list = byTopic.get(topic);
    if (!list) {
      list = [];
      byTopic.set(topic, list);
    }
    list.push(q);
  }

  // Ensure each topic's list maintains strict rigor tier ordering (fresh before seen within each tier)
  if (prioritizeRigor) {
    for (const [topic, list] of byTopic.entries()) {
      const tiers: T[][] = [[], [], [], []];
      for (const q of list) {
        const rank = RIGOR_RANK[(q.difficulty || '').toLowerCase()] ?? 1;
        tiers[3 - rank].push(q);
      }
      byTopic.set(topic, tiers.flat());
    }
  }

  const topicNames = shuffle ? shuffleArray(Array.from(byTopic.keys())) : Array.from(byTopic.keys()).sort();
  const topicCursors = new Map<string, number>();
  for (const t of topicNames) topicCursors.set(t, 0);

  const selected: T[] = [];
  const usedIds = new Set<string>();
  const usedExact = new Set<string>();
  const tplCounts = new Map<string, number>();

  const pick = (q: T) => {
    const m = meta.get(q)!;
    selected.push(q);
    usedIds.add(q.id);
    usedExact.add(m.exact);
    tplCounts.set(m.tpl, (tplCounts.get(m.tpl) || 0) + 1);
  };

  // Pass 1: Strictly 1 per unique template, round-robin across topics
  let progressed = true;
  while (selected.length < target && progressed) {
    progressed = false;
    for (const t of topicNames) {
      if (selected.length >= target) break;
      const list = byTopic.get(t)!;
      let cursor = topicCursors.get(t)!;
      while (cursor < list.length) {
        const cand = list[cursor++];
        const m = meta.get(cand)!;
        if (usedIds.has(cand.id) || usedExact.has(m.exact) || (tplCounts.get(m.tpl) || 0) > 0) {
          continue;
        }
        pick(cand);
        progressed = true;
        break;
      }
      topicCursors.set(t, cursor);
    }
  }

  // Pass 2: Distinct exact cleaned stems (allow extra variants from least-used templates), round-robin across topics
  if (selected.length < target) {
    for (const t of topicNames) topicCursors.set(t, 0);
    // Track how many variants of each template we allow per wave (1, 2, 3, ...)
    let maxPerTpl = 1;
    while (selected.length < target && maxPerTpl <= target) {
      let waveAdded = false;
      for (const t of topicNames) {
        if (selected.length >= target) break;
        const list = byTopic.get(t)!;
        let cursor = topicCursors.get(t)!;
        while (cursor < list.length) {
          const cand = list[cursor++];
          const m = meta.get(cand)!;
          if (usedIds.has(cand.id) || usedExact.has(m.exact)) continue;
          if ((tplCounts.get(m.tpl) || 0) > maxPerTpl) continue;
          pick(cand);
          waveAdded = true;
          break;
        }
        topicCursors.set(t, cursor);
      }
      if (!waveAdded) {
        maxPerTpl += 1;
        for (const t of topicNames) topicCursors.set(t, 0);
      }
      // Safety exit if no unused exact stem exists anywhere
      if (maxPerTpl > 5 && !waveAdded) {
        const remainingDistinct = ordered.some((q) => !usedIds.has(q.id) && !usedExact.has(meta.get(q)!.exact));
        if (!remainingDistinct) break;
      }
    }
  }

  // Pass 3: Last-resort fill with remaining unique question IDs if pool has fewer unique stems than count
  if (selected.length < target) {
    for (const q of ordered) {
      if (selected.length >= target) break;
      if (usedIds.has(q.id)) continue;
      pick(q);
    }
  }

  return shuffle ? shuffleArray(selected) : selected;
}
