import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from 'recharts';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Calculator,
  CheckCircle2,
  Clock,
  Flag,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { MiniCalculator, ScoreRing, getGradeBand } from './AssessmentWidgets';
import { formatDuration } from '../lib/platformConfig';
import { MathFormula, MathText } from './MathText';
import {
  cleanQuestionStem,
  difficultyAccentClass,
  formatDifficultyLabel,
  formatQuestionTypeLabel,
  selectDiverseQuestions,
  shouldShowWorkedSolution,
} from '../lib/questionFormat';
import type {
  Course,
  Difficulty,
  PracticeRecord,
  Question,
  QuestionReport,
  QuestionType,
} from '../types/academic';

interface PracticeCenterViewProps {
  courses: Course[];
  questions: Question[];
  practiceRecords: PracticeRecord[];
  initialCourseId?: string;
  isSignedIn: boolean;
  onRecordPractice: (
    q: Question,
    selectedAnswer: string,
    isCorrect: boolean,
    bookmarked: boolean
  ) => Promise<void>;
  onReportQuestion: (
    questionId: string,
    courseId: string,
    reason: QuestionReport['reason'],
    details: string
  ) => Promise<void>;
  onSignInPrompt: () => void;
}

const FIXED_PRACTICE_QUESTIONS = 25;

type PracticeMode = 'standard' | 'weak' | 'sprint';

interface SessionAnswerState {
  selectedAnswer: string;
  revealed: boolean;
  isCorrect: boolean;
}

function checkCorrect(q: Question, selected: string): boolean {
  const s = selected.trim().toLowerCase().replace(/\s+/g, ' ');
  const c = q.correctAnswer.trim().toLowerCase().replace(/\s+/g, ' ');
  if (!s) return false;
  if (q.questionType === 'numerical') {
    const a = Number(s);
    const b = Number(c);
    if (Number.isFinite(a) && Number.isFinite(b)) return Math.abs(a - b) <= 0.01;
  }
  return s === c;
}

export function PracticeCenterView({
  courses,
  questions,
  practiceRecords,
  initialCourseId,
  isSignedIn,
  onRecordPractice,
  onReportQuestion,
  onSignInPrompt,
}: PracticeCenterViewProps) {
  const [tab, setTab] = useState<'builder' | 'mistakes' | 'history'>('builder');
  const [courseFilter, setCourseFilter] = useState(
    initialCourseId && courses.some((c) => c.id === initialCourseId) ? initialCourseId : 'all'
  );
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'all'>('intermediate');
  const [typeFilter, setTypeFilter] = useState<QuestionType | 'all'>('all');
  const [topicFilter, setTopicFilter] = useState('all');
  const [practiceMode, setPracticeMode] = useState<PracticeMode>('standard');
  const [shuffle, setShuffle] = useState(true);

  // Active session state
  const [sessionQuestions, setSessionQuestions] = useState<Question[] | null>(null);
  const [sessionModeLabel, setSessionModeLabel] = useState<string>('Standard Drill');
  const [sessionComplete, setSessionComplete] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answerMap, setAnswerMap] = useState<Record<string, SessionAnswerState>>({});
  const [draftAnswer, setDraftAnswer] = useState('');
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [calcOpen, setCalcOpen] = useState(false);

  // Report state
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState<QuestionReport['reason']>('wrong_answer');
  const [reportDetails, setReportDetails] = useState('');
  const [reportMessage, setReportMessage] = useState<string | null>(null);

  // Mistakes & History filters
  const [mistakeSearch, setMistakeSearch] = useState('');
  const [mistakeCourseFilter, setMistakeCourseFilter] = useState('all');
  const [historyCourseFilter, setHistoryCourseFilter] = useState('all');
  const [historyOutcomeFilter, setHistoryOutcomeFilter] = useState<'all' | 'correct' | 'incorrect'>('all');

  // Keep elapsed stopwatch ticking during active practice
  useEffect(() => {
    if (!sessionQuestions || sessionComplete) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [sessionQuestions, sessionComplete]);

  const availableTopics = useMemo(() => {
    const pool = courseFilter === 'all' ? questions : questions.filter((q) => q.courseId === courseFilter);
    return Array.from(new Set(pool.map((q) => q.topicTitle))).sort();
  }, [questions, courseFilter]);

  const matchingPool = useMemo(() => {
    return questions.filter((q) => {
      if (courseFilter !== 'all' && q.courseId !== courseFilter) return false;
      if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter) return false;
      if (typeFilter !== 'all' && q.questionType !== typeFilter) return false;
      if (topicFilter !== 'all' && q.topicTitle !== topicFilter) return false;
      return true;
    });
  }, [questions, courseFilter, difficultyFilter, typeFilter, topicFilter]);

  const difficultyCounts = useMemo(() => {
    const counts = { beginner: 0, intermediate: 0, advanced: 0, expert: 0 };
    for (const q of matchingPool) {
      counts[q.difficulty] = (counts[q.difficulty] || 0) + 1;
    }
    return counts;
  }, [matchingPool]);

  const overallStats = useMemo(() => {
    const total = practiceRecords.length;
    const correct = practiceRecords.filter((r) => r.isCorrect).length;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : null;
    const uniqueMissed = new Set(practiceRecords.filter((r) => !r.isCorrect).map((r) => r.questionId)).size;
    return { total, correct, accuracy, uniqueMissed };
  }, [practiceRecords]);

  // Deduplicated mistakes grouped by questionId with miss count
  const uniqueMistakes = useMemo(() => {
    const map = new Map<string, { record: PracticeRecord; missCount: number }>();
    for (const r of practiceRecords) {
      if (r.isCorrect) continue;
      const prev = map.get(r.questionId);
      if (prev) {
        prev.missCount += 1;
      } else {
        map.set(r.questionId, { record: r, missCount: 1 });
      }
    }
    return Array.from(map.values());
  }, [practiceRecords]);

  const filteredMistakes = useMemo(() => {
    const needle = mistakeSearch.trim().toLowerCase();
    return uniqueMistakes.filter(({ record }) => {
      if (mistakeCourseFilter !== 'all' && record.courseId !== mistakeCourseFilter) return false;
      if (!needle) return true;
      const q = questions.find((item) => item.id === record.questionId);
      const hay = `${record.topicTitle} ${q?.stem || ''}`.toLowerCase();
      return hay.includes(needle);
    });
  }, [uniqueMistakes, mistakeCourseFilter, mistakeSearch, questions]);

  const filteredHistory = useMemo(() => {
    return practiceRecords.filter((r) => {
      if (historyCourseFilter !== 'all' && r.courseId !== historyCourseFilter) return false;
      if (historyOutcomeFilter === 'correct' && !r.isCorrect) return false;
      if (historyOutcomeFilter === 'incorrect' && r.isCorrect) return false;
      return true;
    });
  }, [practiceRecords, historyCourseFilter, historyOutcomeFilter]);

  const historyTopicChart = useMemo(() => {
    const byTopic = new Map<string, { correct: number; total: number }>();
    for (const r of filteredHistory) {
      const prev = byTopic.get(r.topicTitle) || { correct: 0, total: 0 };
      prev.total += 1;
      if (r.isCorrect) prev.correct += 1;
      byTopic.set(r.topicTitle, prev);
    }
    return Array.from(byTopic.entries())
      .map(([topic, s]) => ({
        topic,
        accuracy: Math.round((s.correct / s.total) * 100),
        total: s.total,
      }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 6);
  }, [filteredHistory]);

  const startSession = useCallback(
    (presetPool?: Question[], modeLabel?: string) => {
      let source = presetPool ?? matchingPool;
      let label = modeLabel || (practiceMode === 'weak' ? 'Weak Areas Focus' : practiceMode === 'sprint' ? 'Timed Sprint' : 'Standard Drill');

      const recentIds = new Set(practiceRecords.slice(0, 60).map((r) => r.questionId));
      let selected: Question[];

      const useRigor = difficultyFilter === 'all';
      if (!presetPool && practiceMode === 'weak') {
        const missedIds = new Set(practiceRecords.filter((r) => !r.isCorrect).map((r) => r.questionId));
        const missedTopics = new Set(practiceRecords.filter((r) => !r.isCorrect).map((r) => r.topicTitle));
        const missedExact = selectDiverseQuestions(
          source.filter((q) => missedIds.has(q.id)),
          FIXED_PRACTICE_QUESTIONS,
          { shuffle: true, prioritizeRigor: useRigor }
        );
        const usedIds = new Set(missedExact.map((q) => q.id));
        const weakTopicPool = source.filter((q) => !usedIds.has(q.id) && missedTopics.has(q.topicTitle));
        const rest = source.filter((q) => !usedIds.has(q.id) && !missedTopics.has(q.topicTitle));
        const prioritized = [...missedExact, ...weakTopicPool, ...rest];
        selected = selectDiverseQuestions(prioritized, FIXED_PRACTICE_QUESTIONS, {
          shuffle: false,
          recentIds,
          prioritizeRigor: useRigor,
        });
      } else if (!presetPool) {
        selected = selectDiverseQuestions(source, FIXED_PRACTICE_QUESTIONS, {
          shuffle,
          recentIds,
          prioritizeRigor: useRigor,
        });
      } else {
        selected = selectDiverseQuestions(source, FIXED_PRACTICE_QUESTIONS, {
          shuffle: true,
          prioritizeRigor: useRigor,
        });
      }

      if (selected.length === 0) return;
      setSessionQuestions(selected);
      setSessionModeLabel(label);
      setSessionComplete(false);
      setCurrentIndex(0);
      setAnswerMap({});
      setDraftAnswer('');
      setElapsedSeconds(0);
      setCalcOpen(false);
      setReportOpen(false);
      setReportMessage(null);
    },
    [matchingPool, practiceMode, practiceRecords, shuffle, difficultyFilter]
  );

  const jumpToQuestion = useCallback(
    (nextIdx: number) => {
      if (!sessionQuestions || nextIdx < 0 || nextIdx >= sessionQuestions.length) return;
      setCurrentIndex(nextIdx);
      const q = sessionQuestions[nextIdx];
      setDraftAnswer(answerMap[q.id]?.selectedAnswer || '');
      setReportOpen(false);
      setReportMessage(null);
    },
    [sessionQuestions, answerMap]
  );

  const handleSubmitAnswer = useCallback(
    async (overrideAnswer?: string) => {
      if (!sessionQuestions || sessionComplete) return;
      const q = sessionQuestions[currentIndex];
      const existing = answerMap[q.id];
      if (existing?.revealed) return;
      const chosen = (overrideAnswer ?? draftAnswer).trim();
      if (!chosen) return;
      const ok = checkCorrect(q, chosen);
      setAnswerMap((prev) => ({
        ...prev,
        [q.id]: { selectedAnswer: chosen, revealed: true, isCorrect: ok },
      }));
      setDraftAnswer(chosen);
      if (isSignedIn) {
        await onRecordPractice(q, chosen, ok, bookmarkedIds.includes(q.id));
      }
    },
    [sessionQuestions, sessionComplete, currentIndex, answerMap, draftAnswer, isSignedIn, onRecordPractice, bookmarkedIds]
  );

  // Active session keyboard shortcuts (A-D, T, Enter, S, ArrowLeft/Right)
  useEffect(() => {
    if (!sessionQuestions || sessionComplete || reportOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      const q = sessionQuestions[currentIndex];
      if (!q) return;
      const state = answerMap[q.id];
      const revealed = Boolean(state?.revealed);

      if (e.key === 'ArrowRight' && revealed) {
        e.preventDefault();
        if (currentIndex < sessionQuestions.length - 1) jumpToQuestion(currentIndex + 1);
        else setSessionComplete(true);
        return;
      }
      if (e.key === 'ArrowLeft' && currentIndex > 0) {
        e.preventDefault();
        jumpToQuestion(currentIndex - 1);
        return;
      }
      if (isInput) return;

      const lower = e.key.toLowerCase();
      if (lower === 's') {
        e.preventDefault();
        setBookmarkedIds((prev) =>
          prev.includes(q.id) ? prev.filter((id) => id !== q.id) : [...prev, q.id]
        );
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        if (!revealed && draftAnswer.trim()) {
          void handleSubmitAnswer();
        } else if (revealed) {
          if (currentIndex < sessionQuestions.length - 1) jumpToQuestion(currentIndex + 1);
          else setSessionComplete(true);
        }
        return;
      }
      if (!revealed && q.questionType !== 'numerical' && q.questionType !== 'short_answer') {
        const opts = q.options || [];
        let idx = -1;
        if (q.questionType === 'true_false') {
          if (lower === 't') idx = opts.findIndex((o) => o.toLowerCase() === 'true');
          else if (lower === 'f') idx = opts.findIndex((o) => o.toLowerCase() === 'false');
        } else {
          idx = ['a', 'b', 'c', 'd'].indexOf(lower);
        }
        if (idx >= 0 && opts[idx]) {
          setDraftAnswer(opts[idx]);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sessionQuestions, sessionComplete, reportOpen, currentIndex, answerMap, draftAnswer, jumpToQuestion, handleSubmitAnswer]);

  const handleSendReport = async () => {
    if (!sessionQuestions) return;
    if (!isSignedIn) {
      onSignInPrompt();
      return;
    }
    const q = sessionQuestions[currentIndex];
    await onReportQuestion(q.id, q.courseId, reportReason, reportDetails);
    setReportMessage('Issue flagged for content review. Thank you.');
    setReportDetails('');
    setReportOpen(false);
  };

  // Compute live session aggregates
  const sessionStats = useMemo(() => {
    if (!sessionQuestions) return { correct: 0, incorrect: 0, answered: 0 };
    let correct = 0;
    let incorrect = 0;
    for (const q of sessionQuestions) {
      const a = answerMap[q.id];
      if (!a?.revealed) continue;
      if (a.isCorrect) correct += 1;
      else incorrect += 1;
    }
    return { correct, incorrect, answered: correct + incorrect };
  }, [sessionQuestions, answerMap]);

  // ── SESSION SUMMARY VIEW ────────────────────────────────────────────────────
  if (sessionQuestions && sessionComplete) {
    const total = sessionQuestions.length;
    const pct = total > 0 ? Math.round((sessionStats.correct / total) * 100) : 0;
    const band = getGradeBand(pct);
    const avgPace = total > 0 ? Math.round(elapsedSeconds / total) : 0;
    const missedQuestions = sessionQuestions.filter((q) => {
      const a = answerMap[q.id];
      return !a?.revealed || !a.isCorrect;
    });

    const byTopicMap = new Map<string, { correct: number; total: number }>();
    for (const q of sessionQuestions) {
      const prev = byTopicMap.get(q.topicTitle) || { correct: 0, total: 0 };
      prev.total += 1;
      if (answerMap[q.id]?.isCorrect) prev.correct += 1;
      byTopicMap.set(q.topicTitle, prev);
    }
    const topicBreakdown = Array.from(byTopicMap.entries())
      .map(([topic, s]) => ({
        topic,
        correct: s.correct,
        total: s.total,
        accuracy: Math.round((s.correct / s.total) * 100),
      }))
      .sort((a, b) => a.accuracy - b.accuracy);

    return (
      <div className="max-w-5xl mx-auto space-y-7">
        <header className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-1">
            <div className="text-xs font-mono text-amber-700 dark:text-amber-400">
              {sessionModeLabel} · {total} Questions Completed
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Practice Session Summary
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {missedQuestions.length > 0 && (
              <button
                type="button"
                onClick={() => startSession(missedQuestions, 'Retry Missed Questions')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/30"
              >
                <RotateCcw className="w-4 h-4" />
                Retry Missed ({missedQuestions.length})
              </button>
            )}
            <button
              type="button"
              onClick={() => startSession()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90"
            >
              <Play className="w-4 h-4" />
              New {Math.min(FIXED_PRACTICE_QUESTIONS, matchingPool.length)}-Q Drill
            </button>
            <button
              type="button"
              onClick={() => {
                setSessionQuestions(null);
                setSessionComplete(false);
              }}
              className="px-4 py-2.5 text-sm font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Back to Hub
            </button>
          </div>
        </header>

        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
          <div className="flex items-center gap-5 shrink-0">
            <ScoreRing percentage={pct} />
            <div>
              <div className={`text-sm font-semibold ${band.tone}`}>{band.remark}</div>
              <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-50">
                {sessionStats.correct} / {total}
              </div>
              <div className="text-xs text-slate-500">Questions answered correctly</div>
            </div>
          </div>
          <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-5 md:pl-8 md:border-l border-slate-100 dark:border-slate-800">
            <div>
              <div className="text-xs text-slate-500">Correct</div>
              <div className="text-2xl font-bold font-mono tabular-nums text-emerald-700 dark:text-emerald-400 mt-1">
                {sessionStats.correct}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Incorrect</div>
              <div className="text-2xl font-bold font-mono tabular-nums text-rose-600 dark:text-rose-400 mt-1">
                {sessionStats.incorrect}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Time Taken</div>
              <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-1">
                {formatDuration(elapsedSeconds)}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Avg Pace</div>
              <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-1">
                {avgPace}s
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Accuracy by Topic
          </h2>
          <div className="space-y-3">
            {topicBreakdown.map((t) => (
              <div key={t.topic} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs gap-2">
                  <span className="text-slate-800 dark:text-slate-200 font-medium truncate">{t.topic}</span>
                  <span className="font-mono tabular-nums text-slate-500 shrink-0">
                    {t.correct}/{t.total} ({t.accuracy}%)
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      t.accuracy >= 70 ? 'bg-emerald-600' : t.accuracy >= 45 ? 'bg-amber-500' : 'bg-rose-500'
                    }`}
                    style={{ width: `${Math.max(4, t.accuracy)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // ── ACTIVE PRACTICE SESSION UI ──────────────────────────────────────────────
  if (sessionQuestions) {
    const q = sessionQuestions[currentIndex];
    const qState = answerMap[q.id];
    const revealed = Boolean(qState?.revealed);
    const isCorrect = Boolean(qState?.isCorrect);
    const selectedAnswer = revealed ? qState.selectedAnswer : draftAnswer;
    const isLast = currentIndex === sessionQuestions.length - 1;
    const isBookmarked = bookmarkedIds.includes(q.id);
    const courseCode = courses.find((c) => c.id === q.courseId)?.code || q.courseId.toUpperCase();
    const cleanedStem = cleanQuestionStem(q.stem);
    const progressPct = (sessionStats.answered / sessionQuestions.length) * 100;
    const showWorked = shouldShowWorkedSolution(q.explanation, q.workedSolution);
    const isTF = q.questionType === 'true_false';

    return (
      <div className="max-w-5xl mx-auto space-y-5">
        {/* Sticky Session Header */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-mono text-xs font-bold tracking-wide text-slate-900 dark:text-slate-100 uppercase">
                {courseCode}
              </span>
              <span className="text-slate-300 dark:text-slate-700">|</span>
              <span className="text-xs font-mono text-slate-600 dark:text-slate-400 tabular-nums">
                Q <strong className="text-slate-900 dark:text-slate-100">{currentIndex + 1}</strong> / {sessionQuestions.length}
              </span>
              <span className="hidden sm:inline text-slate-300 dark:text-slate-700">·</span>
              <span className="hidden sm:inline-flex items-center gap-1 text-xs font-mono tabular-nums text-slate-500">
                <Clock className="w-3.5 h-3.5" />
                {formatDuration(elapsedSeconds)}
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono tabular-nums">
              <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {sessionStats.correct}
              </span>
              <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400 font-semibold">
                <XCircle className="w-3.5 h-3.5" />
                {sessionStats.incorrect}
              </span>
              <button
                type="button"
                onClick={() => setCalcOpen((o) => !o)}
                className={`font-sans inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                  calcOpen
                    ? 'border-amber-500 bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Calculator className="w-3.5 h-3.5" />
                Calc
              </button>
              <button
                type="button"
                onClick={() => {
                  if (sessionStats.answered > 0) setSessionComplete(true);
                  else setSessionQuestions(null);
                }}
                className="font-sans text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
              >
                {sessionStats.answered > 0 ? 'End & Summary' : 'Exit'}
              </button>
            </div>
          </div>

          <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-amber-600 dark:bg-amber-500 transition-all duration-300"
              style={{ width: `${Math.max(4, progressPct)}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Question Card */}
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            <div className="px-6 py-4 bg-slate-50/80 dark:bg-slate-950/50 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0 space-y-0.5">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    {formatQuestionTypeLabel(q.questionType)}
                  </span>
                  <span className="text-slate-300 dark:text-slate-700">·</span>
                  <span className={`font-medium ${difficultyAccentClass(q.difficulty)}`}>
                    {formatDifficultyLabel(q.difficulty)}
                  </span>
                  <span className="text-slate-300 dark:text-slate-700">·</span>
                  <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    {q.marks || 1} mark{(q.marks || 1) > 1 ? 's' : ''}
                  </span>
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {q.topicTitle}
                  {q.subtopic && q.subtopic !== q.topicTitle ? ` — ${q.subtopic}` : ''}
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setBookmarkedIds((prev) =>
                      prev.includes(q.id) ? prev.filter((id) => id !== q.id) : [...prev, q.id]
                    )
                  }
                  className={`p-2 rounded-lg border transition-colors ${
                    isBookmarked
                      ? 'border-amber-500/70 bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400'
                      : 'border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                  }`}
                  title="Bookmark question (S)"
                  aria-label="Bookmark question"
                >
                  <Bookmark className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setReportOpen((o) => !o)}
                  className={`p-2 rounded-lg border transition-colors ${
                    reportOpen
                      ? 'border-rose-400 bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400'
                      : 'border-slate-200 dark:border-slate-800 text-slate-400 hover:text-rose-600'
                  }`}
                  title="Report question issue"
                  aria-label="Report question issue"
                >
                  <Flag className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-6">
              {isTF && (
                <p className="text-xs font-medium tracking-wide uppercase text-amber-700 dark:text-amber-400 -mb-3">
                  State whether the following statement is true or false
                </p>
              )}

              <h2 className="text-[1.05rem] sm:text-[1.15rem] font-medium text-slate-900 dark:text-slate-50 leading-[1.75]">
                <MathText text={cleanedStem} richInline />
              </h2>

              {q.questionType === 'numerical' || q.questionType === 'short_answer' ? (
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                    {q.questionType === 'numerical' ? 'Enter numerical value' : 'Enter your answer'}
                  </label>
                  <input
                    value={selectedAnswer}
                    onChange={(e) => setDraftAnswer(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && draftAnswer.trim() && !revealed) {
                        void handleSubmitAnswer();
                      }
                    }}
                    disabled={revealed}
                    placeholder={q.questionType === 'numerical' ? 'e.g. 24.50' : 'Type short answer...'}
                    className="w-full max-w-sm px-4 py-3 text-base font-mono tabular-nums text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/40 disabled:opacity-70"
                  />
                </div>
              ) : (
                <div className={isTF ? 'grid grid-cols-1 sm:grid-cols-2 gap-3' : 'space-y-2.5'}>
                  {(q.options || []).map((opt, idx) => {
                    const chosen = selectedAnswer === opt;
                    const isRightOption = opt === q.correctAnswer;
                    const letter = isTF ? (opt.toLowerCase() === 'true' ? 'T' : 'F') : String.fromCharCode(65 + idx);

                    let cardCls =
                      'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-400 dark:hover:border-slate-600 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 text-slate-800 dark:text-slate-200';
                    let badgeCls =
                      'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700';

                    if (revealed && isRightOption) {
                      cardCls =
                        'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30 text-slate-900 dark:text-slate-50';
                      badgeCls = 'bg-emerald-600 text-white border-emerald-600';
                    } else if (revealed && chosen && !isRightOption) {
                      cardCls =
                        'border-rose-500 bg-rose-50/70 dark:bg-rose-950/30 text-slate-900 dark:text-slate-50';
                      badgeCls = 'bg-rose-600 text-white border-rose-600';
                    } else if (chosen) {
                      cardCls =
                        'border-slate-900 dark:border-amber-500 bg-slate-50 dark:bg-amber-500/10 text-slate-900 dark:text-slate-50';
                      badgeCls =
                        'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-slate-900 dark:border-amber-500';
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={revealed}
                        onClick={() => setDraftAnswer(opt)}
                        className={`w-full min-h-[52px] text-left px-4 py-3 rounded-xl border transition-all flex items-start justify-between gap-3 disabled:cursor-default ${cardCls}`}
                      >
                        <span className="flex items-start gap-3.5 min-w-0">
                          <span
                            className={`w-7 h-7 rounded-lg border font-mono text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 ${badgeCls}`}
                          >
                            {letter}
                          </span>
                          <span className="text-sm sm:text-[0.95rem] leading-relaxed pt-0.5">
                            <MathText text={opt} richInline />
                          </span>
                        </span>
                        {revealed && isRightOption && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                        )}
                        {revealed && chosen && !isRightOption && (
                          <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-1" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {revealed && (
                <div
                  className={`rounded-xl border p-5 space-y-3 ${
                    isCorrect
                      ? 'border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/15'
                      : 'border-rose-200 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/15'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div
                      className={`inline-flex items-center gap-2 text-sm font-semibold ${
                        isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          Correct Answer
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" />
                          Incorrect
                        </>
                      )}
                    </div>
                    {!isCorrect && (
                      <span className="text-xs text-slate-600 dark:text-slate-300">
                        Correct:{' '}
                        <strong className="font-semibold text-emerald-700 dark:text-emerald-400">
                          <MathText text={q.correctAnswer} richInline />
                        </strong>
                      </span>
                    )}
                  </div>

                  {q.explanation && (
                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-[1.7] whitespace-pre-line">
                      <MathText text={q.explanation} richInline />
                    </p>
                  )}

                  {showWorked && (
                    <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 space-y-1">
                      <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                        Worked Solution
                      </div>
                      <div className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line leading-[1.7]">
                        <MathText text={q.workedSolution} richInline />
                      </div>
                    </div>
                  )}

                  {q.formula && (
                    <div className="pt-1">
                      <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-2 rounded-lg bg-white dark:bg-slate-900 border border-amber-200/80 dark:border-amber-900/50 text-sm text-slate-900 dark:text-slate-100">
                        <span className="text-[11px] font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-400">
                          Key Formula
                        </span>
                        <MathFormula expression={q.formula} />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {reportOpen && (
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3 bg-slate-50 dark:bg-slate-950">
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    Flag Issue With This Question
                  </div>
                  <select
                    value={reportReason}
                    onChange={(e) => setReportReason(e.target.value as QuestionReport['reason'])}
                    className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg"
                  >
                    <option value="wrong_answer">Incorrect answer or key</option>
                    <option value="typo">Typography or formatting error</option>
                    <option value="ambiguous">Ambiguous wording</option>
                    <option value="missing_info">Missing units or data</option>
                    <option value="duplicate">Duplicate question</option>
                    <option value="other">Other issue</option>
                  </select>
                  <textarea
                    value={reportDetails}
                    onChange={(e) => setReportDetails(e.target.value)}
                    rows={2}
                    placeholder="Briefly describe the issue..."
                    className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setReportOpen(false)}
                      className="px-3 py-1.5 text-xs text-slate-600 dark:text-slate-400"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleSendReport()}
                      className="px-3 py-1.5 text-xs font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg"
                    >
                      Submit Report
                    </button>
                  </div>
                </div>
              )}

              {reportMessage && (
                <p className="text-xs text-emerald-700 dark:text-emerald-400">{reportMessage}</p>
              )}
            </div>

            <div className="px-6 py-4 bg-slate-50/70 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => jumpToQuestion(currentIndex - 1)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-35"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Previous
              </button>

              {!revealed ? (
                <button
                  type="button"
                  disabled={!draftAnswer.trim()}
                  onClick={() => void handleSubmitAnswer()}
                  className="px-6 py-2.5 text-sm font-semibold bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 disabled:opacity-40 transition-opacity"
                >
                  Check Answer
                </button>
              ) : !isLast ? (
                <button
                  type="button"
                  onClick={() => jumpToQuestion(currentIndex + 1)}
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 text-sm font-semibold bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90"
                >
                  Next Question
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setSessionComplete(true)}
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 text-sm font-semibold bg-emerald-700 text-white rounded-lg hover:bg-emerald-800"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  View Summary
                </button>
              )}
            </div>
          </div>

          {/* Right Sidebar: Session Progress Strip + Calculator */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <h3 className="font-semibold text-slate-900 dark:text-slate-100">Session Progress</h3>
                <span className="font-mono tabular-nums text-slate-500">
                  {sessionStats.answered}/{sessionQuestions.length}
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {sessionQuestions.map((sq, idx) => {
                  const st = answerMap[sq.id];
                  const active = idx === currentIndex;
                  let cls =
                    'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400';
                  if (st?.revealed) {
                    cls = st.isCorrect
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'bg-rose-600 border-rose-600 text-white';
                  }
                  if (active) {
                    cls += ' ring-2 ring-amber-500 ring-offset-1 dark:ring-offset-slate-900';
                  }
                  return (
                    <button
                      key={sq.id}
                      type="button"
                      onClick={() => jumpToQuestion(idx)}
                      className={`h-9 rounded-lg border font-mono text-xs font-semibold tabular-nums transition-colors ${cls}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                Shortcuts: <span className="font-mono">A–D</span> pick option, <span className="font-mono">Enter</span> check/next, <span className="font-mono">S</span> bookmark.
              </p>
            </div>

            {calcOpen && <MiniCalculator onClose={() => setCalcOpen(false)} title="Scratch Calculator" />}
          </aside>
        </div>
      </div>
    );
  }

  // ── PRACTICE CENTRE HUB (FIXED 25 QUESTIONS) ────────────────────────────────
  const effectiveSessionSize = Math.min(FIXED_PRACTICE_QUESTIONS, matchingPool.length);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Practice Centre & Question Bank
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
            Standardized 25-question drill sets with instant explanations, worked solutions, key formulas, and automatic mistake tracking.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-900 rounded-lg self-start">
          {(
            [
              { id: 'builder', label: 'Practice Builder' },
              { id: 'mistakes', label: `Mistakes (${uniqueMistakes.length})` },
              { id: 'history', label: `History (${practiceRecords.length})` },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors ${
                tab === item.id
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* Live 4-KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">Fixed Set Size</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-50 mt-1">
            {FIXED_PRACTICE_QUESTIONS} Qs
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">Matching Pool</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-50 mt-1">
            {matchingPool.length.toLocaleString()}
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">Overall Accuracy</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-emerald-700 dark:text-emerald-400 mt-1">
            {overallStats.accuracy === null ? '—' : `${overallStats.accuracy}%`}
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">Unique Mistakes</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-rose-600 dark:text-rose-400 mt-1">
            {overallStats.uniqueMissed}
          </div>
        </div>
      </section>

      {tab === 'builder' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                  Configure 25-Question Drill
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Select your practice mode, course, topic, and difficulty. Every set delivers {FIXED_PRACTICE_QUESTIONS} questions.
                </p>
              </div>

              {/* Drill Mode Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(
                  [
                    { id: 'standard', title: 'Standard Drill', sub: '25 balanced shuffled questions' },
                    { id: 'weak', title: 'Weak Areas', sub: 'Prioritizes your missed topics' },
                    { id: 'sprint', title: 'Timed Sprint', sub: '25 questions with pace tracker' },
                  ] as const
                ).map((m) => {
                  const active = practiceMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPracticeMode(m.id)}
                      className={`text-left p-3.5 rounded-xl border transition-colors ${
                        active
                          ? 'bg-slate-900 dark:bg-amber-500/15 border-slate-900 dark:border-amber-500 text-white dark:text-amber-300'
                          : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-600'
                      }`}
                    >
                      <div className="text-xs font-semibold flex items-center gap-1.5">
                        {m.id === 'weak' && <Sparkles className="w-3.5 h-3.5" />}
                        {m.title}
                      </div>
                      <div
                        className={`text-[11px] mt-1 ${
                          active ? 'text-slate-300 dark:text-amber-200/80' : 'text-slate-500'
                        }`}
                      >
                        {m.sub}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Course
                  </label>
                  <select
                    value={courseFilter}
                    onChange={(e) => {
                      setCourseFilter(e.target.value);
                      setTopicFilter('all');
                    }}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
                  >
                    <option value="all">All Registered Courses ({courses.length})</option>
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.code} — {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Topic
                  </label>
                  <select
                    value={topicFilter}
                    onChange={(e) => setTopicFilter(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
                  >
                    <option value="all">All Topics ({availableTopics.length})</option>
                    {availableTopics.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Difficulty
                  </label>
                  <select
                    value={difficultyFilter}
                    onChange={(e) => setDifficultyFilter(e.target.value as Difficulty | 'all')}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
                  >
                    <option value="all">All Difficulties</option>
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                    <option value="expert">Expert</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Question Type
                  </label>
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value as QuestionType | 'all')}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
                  >
                    <option value="all">All Types</option>
                    <option value="mcq_single">Single-Answer MCQ</option>
                    <option value="numerical">Numerical Calculation</option>
                    <option value="true_false">True / False</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-5 text-xs text-slate-600 dark:text-slate-400">
                <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                  {effectiveSessionSize} questions / set
                </span>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={shuffle}
                    onChange={(e) => setShuffle(e.target.checked)}
                    className="accent-amber-600"
                  />
                  Shuffle order
                </label>
              </div>

              <button
                type="button"
                disabled={matchingPool.length === 0}
                onClick={() => startSession()}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 disabled:opacity-40"
              >
                <Play className="w-4 h-4" />
                Start Practice ({effectiveSessionSize} Qs)
              </button>
            </div>
          </div>

          {/* Pool Coverage & Distribution */}
          <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">Bank Coverage</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Showing questions for your {courses.length} registered course{courses.length === 1 ? '' : 's'} ({questions.length.toLocaleString()} total available).
              </p>
            </div>

            <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
              {(
                [
                  { key: 'beginner', label: 'Beginner', color: 'bg-emerald-600' },
                  { key: 'intermediate', label: 'Intermediate', color: 'bg-sky-600' },
                  { key: 'advanced', label: 'Advanced', color: 'bg-amber-500' },
                  { key: 'expert', label: 'Expert', color: 'bg-rose-500' },
                ] as const
              ).map((tier) => {
                const count = difficultyCounts[tier.key];
                const pct = matchingPool.length > 0 ? Math.round((count / matchingPool.length) * 100) : 0;
                return (
                  <div key={tier.key} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-600 dark:text-slate-400">{tier.label}</span>
                      <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
                        {count.toLocaleString()} ({pct}%)
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div className={`h-full rounded-full ${tier.color}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      )}

      {tab === 'mistakes' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[240px]">
              <div className="relative flex-1 max-w-sm">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={mistakeSearch}
                  onChange={(e) => setMistakeSearch(e.target.value)}
                  placeholder="Search missed topics or stems..."
                  className="w-full pl-8 pr-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
                />
              </div>
              <select
                value={mistakeCourseFilter}
                onChange={(e) => setMistakeCourseFilter(e.target.value)}
                className="px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
              >
                <option value="all">All Courses</option>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code}
                  </option>
                ))}
              </select>
            </div>
            {filteredMistakes.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  const qs = filteredMistakes
                    .map(({ record }) => questions.find((q) => q.id === record.questionId))
                    .filter((q): q is Question => Boolean(q));
                  if (qs.length > 0) startSession(qs, 'Mistakes Review');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg"
              >
                <Play className="w-3.5 h-3.5" />
                Drill Mistakes ({Math.min(FIXED_PRACTICE_QUESTIONS, filteredMistakes.length)})
              </button>
            )}
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
            {filteredMistakes.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-500">
                No incorrect answers match this filter. Any missed question during practice appears here for targeted review.
              </div>
            ) : (
              filteredMistakes.map(({ record, missCount }) => {
                const q = questions.find((item) => item.id === record.questionId);
                const courseCode = courses.find((c) => c.id === record.courseId)?.code || record.courseId.toUpperCase();
                return (
                  <div
                    key={record.questionId}
                    className="p-4 sm:p-5 flex items-start justify-between gap-4 hover:bg-slate-50/60 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">{courseCode}</span>
                        <span className="text-slate-300 dark:text-slate-700">·</span>
                        <span className="font-medium text-slate-700 dark:text-slate-300">{record.topicTitle}</span>
                        <span className="text-slate-300 dark:text-slate-700">·</span>
                        <span className={difficultyAccentClass(record.difficulty)}>
                          {formatDifficultyLabel(record.difficulty)}
                        </span>
                        {missCount > 1 && (
                          <span className="font-mono text-rose-600 dark:text-rose-400">
                            · Missed {missCount}×
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-slate-900 dark:text-slate-100 leading-relaxed line-clamp-2">
                        <MathText text={q ? cleanQuestionStem(q.stem) : record.questionId} richInline />
                      </div>
                    </div>
                    {q && (
                      <button
                        type="button"
                        onClick={() => startSession([q], 'Single Question Retry')}
                        className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline whitespace-nowrap shrink-0 mt-1"
                      >
                        Retry
                      </button>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {tab === 'history' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={historyCourseFilter}
              onChange={(e) => setHistoryCourseFilter(e.target.value)}
              className="px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
            >
              <option value="all">All Courses</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.code}
                </option>
              ))}
            </select>
            <div className="flex items-center gap-1 p-0.5 bg-slate-200/70 dark:bg-slate-900 rounded-lg">
              {(['all', 'correct', 'incorrect'] as const).map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => setHistoryOutcomeFilter(o)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize ${
                    historyOutcomeFilter === o
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>

          {historyTopicChart.length >= 2 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Accuracy by Most-Practiced Topics
              </h3>
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={historyTopicChart} margin={{ top: 4, right: 8, left: -24, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-15" />
                    <XAxis
                      dataKey="topic"
                      tick={{ fontSize: 10, fill: '#64748b' }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v: string) => (v.length > 14 ? `${v.slice(0, 14)}…` : v)}
                    />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        border: '1px solid #334155',
                        borderRadius: '8px',
                        color: '#f8fafc',
                        fontSize: '11px',
                      }}
                      formatter={(val) => [`${val ?? 0}%`, 'Accuracy']}
                    />
                    <Bar dataKey="accuracy" radius={[5, 5, 0, 0]} maxBarSize={42}>
                      {historyTopicChart.map((entry, idx) => (
                        <Cell
                          key={idx}
                          fill={entry.accuracy >= 70 ? '#059669' : entry.accuracy >= 45 ? '#d97706' : '#e11d48'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500">
                <tr>
                  <th className="py-3 px-4 font-medium">Course</th>
                  <th className="py-3 px-4 font-medium">Topic</th>
                  <th className="py-3 px-4 font-medium">Difficulty</th>
                  <th className="py-3 px-4 font-medium">Answer</th>
                  <th className="py-3 px-4 font-medium text-right">Outcome</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredHistory.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 px-4 text-center text-xs text-slate-500">
                      No practice attempts match this filter.
                    </td>
                  </tr>
                ) : (
                  filteredHistory.slice(0, 50).map((r) => {
                    const courseCode = courses.find((c) => c.id === r.courseId)?.code || r.courseId.toUpperCase();
                    return (
                      <tr key={r.id}>
                        <td className="py-2.5 px-4 text-xs font-mono font-semibold text-slate-800 dark:text-slate-200">
                          {courseCode}
                        </td>
                        <td className="py-2.5 px-4 text-xs text-slate-900 dark:text-slate-100">{r.topicTitle}</td>
                        <td className={`py-2.5 px-4 text-xs font-medium ${difficultyAccentClass(r.difficulty)}`}>
                          {formatDifficultyLabel(r.difficulty)}
                        </td>
                        <td className="py-2.5 px-4 text-xs text-slate-600 dark:text-slate-400 max-w-[200px] truncate">
                          <MathText text={r.selectedAnswer || '—'} richInline />
                        </td>
                        <td className="py-2.5 px-4 text-xs font-semibold text-right">
                          <span className={r.isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>
                            {r.isCorrect ? 'Correct' : 'Incorrect'}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
