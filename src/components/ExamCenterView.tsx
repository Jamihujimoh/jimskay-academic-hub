import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calculator,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Flag,
  HelpCircle,
  Maximize2,
  Minimize2,
  MinusCircle,
  NotebookPen,
  Play,
  Printer,
  RotateCcw,
  Search,
  ShieldCheck,
  Strikethrough,
  Target,
  X,
  XCircle,
} from 'lucide-react';
import { ScoreRing, getGradeBand } from './AssessmentWidgets';
import {
  ExamCalculatorModal,
  ExamScratchpadModal,
  ExamShortcutsModal,
} from './ExamToolsModal';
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
import type { Course, Difficulty, ExamAttempt, Question } from '../types/academic';

interface SanitizedExamQuestion {
  id: string;
  topicTitle: string;
  difficulty: string;
  questionType: string;
  stem: string;
  options: string[];
  marks: number;
}

interface ActiveExamState {
  sessionId: string;
  courseId: string;
  courseCode: string;
  expiresAt: number;
  durationSeconds: number;
  negativeMarking: boolean;
  questions: SanitizedExamQuestion[];
}

interface ExamResultPayload {
  alreadySubmitted: boolean;
  sessionId: string;
  courseId: string;
  courseCode: string;
  mode: 'mock_exam' | 'custom_test' | 'topic_test';
  durationSeconds: number;
  negativeMarking: boolean;
  result: {
    totalQuestions: number;
    answeredCount: number;
    correctCount: number;
    incorrectCount: number;
    unansweredCount: number;
    score: number;
    maxScore: number;
    percentage: number;
    timeUsedSeconds: number;
    topicBreakdown: Array<{ topic: string; correct: number; total: number; accuracy: number }>;
    difficultyBreakdown: Array<{ difficulty: string; correct: number; total: number; accuracy: number }>;
    review: Array<{
      id: string;
      stem: string;
      topicTitle: string;
      difficulty: string;
      options: string[];
      selectedAnswer: string;
      correctAnswer: string;
      isCorrect: boolean;
      explanation: string;
      workedSolution?: string;
      formula?: string;
      marksAwarded: number;
    }>;
  };
}

interface ExamCenterViewProps {
  courses: Course[];
  questions: Question[];
  examAttempts: ExamAttempt[];
  initialCourseId?: string;
  isSignedIn: boolean;
  getIdToken: () => Promise<string | null>;
  onSaveAttempt: (attempt: Omit<ExamAttempt, 'id' | 'userId' | 'createdAt'>) => Promise<void>;
  onSignInPrompt: () => void;
}

const EXAM_PRESETS = [
  { id: 'quick', label: 'Quick Drill', questions: 20, minutes: 15, desc: 'Fast revision check' },
  { id: 'standard', label: 'Standard Mock', questions: 40, minutes: 30, desc: 'Official CBT format' },
  { id: 'intensive', label: 'Full Intensive', questions: 60, minutes: 45, desc: 'Deep stamina run' },
] as const;

type ExamPresetId = (typeof EXAM_PRESETS)[number]['id'];

const DIFFICULTY_OPTIONS: Array<{ id: Difficulty | 'all'; label: string }> = [
  { id: 'all', label: 'All Levels' },
  { id: 'beginner', label: 'Beginner' },
  { id: 'intermediate', label: 'Intermediate' },
  { id: 'advanced', label: 'Advanced' },
  { id: 'expert', label: 'Expert' },
];



export function ExamCenterView({
  courses,
  questions,
  examAttempts,
  initialCourseId,
  isSignedIn,
  getIdToken,
  onSaveAttempt,
  onSignInPrompt,
}: ExamCenterViewProps) {
  const resolveDefaultCourse = () => {
    if (initialCourseId && courses.some((c) => c.id === initialCourseId)) return initialCourseId;
    return courses[0]?.id || '';
  };

  const [courseId, setCourseId] = useState<string>(resolveDefaultCourse);
  const [courseSearch, setCourseSearch] = useState('');
  const [presetId, setPresetId] = useState<ExamPresetId>('standard');
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'all'>('intermediate');
  const [negativeMarking, setNegativeMarking] = useState(false);
  const [historyScope, setHistoryScope] = useState<'course' | 'all'>('course');

  const [starting, setStarting] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [activeExam, setActiveExam] = useState<ActiveExamState | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [eliminated, setEliminated] = useState<Record<string, string[]>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [paletteFilter, setPaletteFilter] = useState<'all' | 'unanswered' | 'flagged'>('all');
  const [calcOpen, setCalcOpen] = useState(false);
  const [scratchOpen, setScratchOpen] = useState(false);
  const [scratchNotes, setScratchNotes] = useState('');
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [fontScale, setFontScale] = useState<'sm' | 'md' | 'lg'>('md');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [dismissedWarning, setDismissedWarning] = useState<'none' | '5m' | '2m'>('none');
  const [copiedSummary, setCopiedSummary] = useState(false);

  const [resultData, setResultData] = useState<ExamResultPayload | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'unanswered' | 'correct'>('all');
  const [reviewTopicFilter, setReviewTopicFilter] = useState<string>('all');
  const recentExamIdsRef = useRef<Record<string, string[]>>({});
  const examRootRef = useRef<HTMLDivElement | null>(null);

  const activePreset = useMemo(
    () => EXAM_PRESETS.find((p) => p.id === presetId) || EXAM_PRESETS[1],
    [presetId]
  );

  const filteredCourses = useMemo(() => {
    const q = courseSearch.trim().toLowerCase();
    if (!q) return courses;
    return courses.filter(
      (c) =>
        c.code.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        (c.faculty || '').toLowerCase().includes(q)
    );
  }, [courses, courseSearch]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => undefined);
    } else if (examRootRef.current?.requestFullscreen) {
      void examRootRef.current.requestFullscreen().catch(() => undefined);
    }
  }, []);

  // Keep courseId strictly anchored to a registered course
  useEffect(() => {
    if (courses.length === 0) {
      if (courseId !== '') setCourseId('');
      return;
    }
    if (!courses.some((c) => c.id === courseId)) {
      setCourseId(initialCourseId && courses.some((c) => c.id === initialCourseId) ? initialCourseId : courses[0].id);
      setTopicFilter('all');
    }
  }, [courses, courseId, initialCourseId]);

  const selectedCourse = useMemo(
    () => courses.find((c) => c.id === courseId) || null,
    [courses, courseId]
  );

  const courseQuestions = useMemo(
    () => (courseId ? questions.filter((q) => q.courseId === courseId) : []),
    [questions, courseId]
  );

  const availableTopics = useMemo(
    () => Array.from(new Set(courseQuestions.map((q) => q.topicTitle))).sort(),
    [courseQuestions]
  );

  const candidatePool = useMemo(() => {
    return courseQuestions.filter((q) => {
      if (topicFilter !== 'all' && q.topicTitle !== topicFilter) return false;
      if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [courseQuestions, topicFilter, difficultyFilter]);

  const courseStatsMap = useMemo(() => {
    const map = new Map<string, { attempts: number; best: number | null; last: number | null }>();
    for (const att of examAttempts) {
      const prev = map.get(att.courseId) || { attempts: 0, best: null, last: null };
      const pct = Math.round(att.percentage || 0);
      map.set(att.courseId, {
        attempts: prev.attempts + 1,
        best: prev.best === null ? pct : Math.max(prev.best, pct),
        last: prev.last === null ? pct : prev.last,
      });
    }
    return map;
  }, [examAttempts]);

  const scopedAttempts = useMemo(
    () => (historyScope === 'course' && courseId ? examAttempts.filter((a) => a.courseId === courseId) : examAttempts),
    [examAttempts, historyScope, courseId]
  );

  const historyStats = useMemo(() => {
    if (scopedAttempts.length === 0) {
      return { avg: null as number | null, best: null as number | null, total: 0 };
    }
    const sum = scopedAttempts.reduce((acc, a) => acc + (a.percentage || 0), 0);
    const best = scopedAttempts.reduce((acc, a) => Math.max(acc, a.percentage || 0), 0);
    return {
      avg: Math.round(sum / scopedAttempts.length),
      best: Math.round(best),
      total: scopedAttempts.length,
    };
  }, [scopedAttempts]);

  const recentTrend = useMemo(
    () =>
      [...scopedAttempts]
        .slice(0, 6)
        .reverse()
        .map((a, idx) => ({
          label: historyScope === 'course' ? `Run #${idx + 1}` : `${a.courseCode.split(' ')[0]} #${idx + 1}`,
          percentage: Math.round(a.percentage || 0),
        })),
    [scopedAttempts, historyScope]
  );

  // Authoritative server-anchored countdown timer
  useEffect(() => {
    if (!activeExam) return;
    const tick = () => {
      const rem = Math.max(0, Math.round((activeExam.expiresAt - Date.now()) / 1000));
      setSecondsLeft(rem);
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [activeExam]);

  const autosaveAnswer = useCallback(
    async (questionId: string, selectedAnswer: string, isFlag?: boolean) => {
      if (!activeExam) return;
      const token = await getIdToken();
      if (!token) return;
      void fetch(`/api/exams/${encodeURIComponent(activeExam.sessionId)}/answer`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          questionId,
          selectedAnswer,
          ...(typeof isFlag === 'boolean' ? { flagged: isFlag } : {}),
        }),
      }).catch(() => undefined);
    },
    [activeExam, getIdToken]
  );

  // Keyboard shortcuts during active exam (ArrowLeft/Right, A-D, F, Alt+C, Alt+N)
  useEffect(() => {
    if (!activeExam || confirmSubmit) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.key.toLowerCase() === 'c') {
        e.preventDefault();
        setCalcOpen((v) => !v);
        return;
      }
      if (e.altKey && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setScratchOpen((v) => !v);
        return;
      }
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }
      if (calcOpen || scratchOpen || shortcutsOpen) return;
      const q = activeExam.questions[currentIdx];
      if (!q) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentIdx((i) => Math.min(activeExam.questions.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIdx((i) => Math.max(0, i - 1));
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        const nextFlag = !flagged[q.id];
        setFlagged((p) => ({ ...p, [q.id]: nextFlag }));
        void autosaveAnswer(q.id, answers[q.id] || '', nextFlag);
      } else if (q.questionType !== 'numerical' && q.questionType !== 'short_answer') {
        const lower = e.key.toLowerCase();
        const idx = lower === 't' && q.questionType === 'true_false'
          ? q.options.findIndex((o) => o.toLowerCase() === 'true')
          : lower === 'f' && q.questionType === 'true_false'
            ? -1
            : ['a', 'b', 'c', 'd'].indexOf(lower);
        if (idx >= 0 && q.options[idx]) {
          const opt = q.options[idx];
          setAnswers((prev) => ({ ...prev, [q.id]: opt }));
          setEliminated((prev) => {
            const list = prev[q.id];
            if (!list?.includes(opt)) return prev;
            return { ...prev, [q.id]: list.filter((x) => x !== opt) };
          });
          void autosaveAnswer(q.id, opt);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeExam, confirmSubmit, calcOpen, scratchOpen, shortcutsOpen, currentIdx, answers, flagged, autosaveAnswer]);

  const handleStartExam = async (
    overrideCourseId?: string,
    overrideOptions?: { questionIds?: string[]; durationMinutes?: number; mode?: 'mock_exam' | 'custom_test' | 'topic_test' }
  ) => {
    setError(null);
    if (!isSignedIn) {
      onSignInPrompt();
      return;
    }
    const targetCourseId = overrideCourseId || courseId;
    const courseObj = courses.find((c) => c.id === targetCourseId);
    if (!courseObj) {
      setError('Select a registered course before starting an examination.');
      return;
    }

    const rawCoursePool = overrideCourseId
      ? questions.filter((q) => q.courseId === targetCourseId)
      : candidatePool;

    let poolForStart: Question[];
    let targetCount: number = activePreset.questions;
    let targetMinutes: number = overrideOptions?.durationMinutes || activePreset.minutes;

    if (overrideOptions?.questionIds && overrideOptions.questionIds.length > 0) {
      const idSet = new Set(overrideOptions.questionIds);
      const exactMissed = rawCoursePool.filter((q) => idSet.has(q.id));
      poolForStart = exactMissed.length > 0 ? exactMissed : rawCoursePool;
      targetCount = poolForStart.length;
      targetMinutes = Math.max(5, Math.ceil((poolForStart.length * 45) / 60));
    } else {
      const filteredOverridePool =
        overrideCourseId && difficultyFilter !== 'all'
          ? rawCoursePool.filter((q) => q.difficulty === difficultyFilter)
          : rawCoursePool;
      poolForStart = filteredOverridePool.length > 0 ? filteredOverridePool : rawCoursePool;
    }

    if (poolForStart.length === 0) {
      setError('No published questions available for this course selection yet.');
      return;
    }
    const token = await getIdToken();
    if (!token) {
      setError('Unable to verify your session. Please sign in again.');
      return;
    }

    setStarting(true);
    try {
      const recentIds = overrideOptions?.questionIds?.length
        ? new Set<string>()
        : new Set<string>(recentExamIdsRef.current[targetCourseId] || []);
      const picked = selectDiverseQuestions(poolForStart, targetCount, {
        shuffle: true,
        recentIds,
        prioritizeRigor: difficultyFilter === 'all',
      });
      if (!overrideOptions?.questionIds?.length) {
        recentExamIdsRef.current[targetCourseId] = [
          ...picked.map((q) => q.id),
          ...(recentExamIdsRef.current[targetCourseId] || []),
        ].slice(0, 120);
      }
      const selected = picked
        .map((q) => ({
          id: q.id,
          topicTitle: q.topicTitle,
          difficulty: q.difficulty,
          questionType: q.questionType,
          stem: q.stem,
          options: q.options || [],
          correctAnswer: q.correctAnswer,
          explanation: q.explanation,
          workedSolution: q.workedSolution,
          formula: q.formula,
          marks: q.marks || 1,
          sourceClassification: q.sourceClassification,
        }));

      const examMode =
        overrideOptions?.mode ||
        (!overrideCourseId && topicFilter !== 'all'
          ? 'topic_test'
          : activePreset.id === 'standard'
            ? 'mock_exam'
            : 'custom_test');

      const resp = await fetch('/api/exams/start', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          courseId: courseObj.id,
          courseCode: courseObj.code,
          mode: examMode,
          durationMinutes: targetMinutes,
          negativeMarking,
          questions: selected,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setError(data.error || 'Could not start exam session.');
        return;
      }
      setActiveExam({
        sessionId: data.sessionId,
        courseId: data.courseId,
        courseCode: data.courseCode,
        expiresAt: data.expiresAt,
        durationSeconds: data.durationSeconds,
        negativeMarking: data.negativeMarking,
        questions: data.questions,
      });
      setAnswers({});
      setFlagged({});
      setEliminated({});
      setScratchNotes('');
      setCurrentIdx(0);
      setPaletteFilter('all');
      setCalcOpen(false);
      setScratchOpen(false);
      setShortcutsOpen(false);
      setDismissedWarning('none');
      setResultData(null);
      setReviewFilter('all');
      setReviewTopicFilter('all');
      setConfirmSubmit(false);
    } catch {
      setError('Network error while starting server-timed exam.');
    } finally {
      setStarting(false);
    }
  };

  const handleSubmitExam = async () => {
    if (!activeExam || submitting) return;
    const token = await getIdToken();
    if (!token) return;
    setSubmitting(true);
    setError(null);
    try {
      const resp = await fetch(`/api/exams/${encodeURIComponent(activeExam.sessionId)}/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ answers }),
      });
      const data = (await resp.json()) as ExamResultPayload & { error?: string };
      if (!resp.ok) {
        setError(data.error || 'Submission failed.');
        return;
      }
      setResultData(data);
      setActiveExam(null);
      setCalcOpen(false);
      setScratchOpen(false);
      setShortcutsOpen(false);
      setConfirmSubmit(false);
      if (document.fullscreenElement) {
        void document.exitFullscreen().catch(() => undefined);
      }
      if (!data.alreadySubmitted) {
        await onSaveAttempt({
          sessionId: data.sessionId,
          courseId: data.courseId,
          courseCode: data.courseCode,
          mode: data.mode,
          totalQuestions: data.result.totalQuestions,
          answeredCount: data.result.answeredCount,
          correctCount: data.result.correctCount,
          incorrectCount: data.result.incorrectCount,
          unansweredCount: data.result.unansweredCount,
          score: data.result.score,
          maxScore: data.result.maxScore,
          percentage: data.result.percentage,
          durationSeconds: data.durationSeconds,
          timeUsedSeconds: data.result.timeUsedSeconds,
          negativeMarking: data.negativeMarking,
          topicBreakdown: data.result.topicBreakdown,
          difficultyBreakdown: data.result.difficultyBreakdown,
          status: 'submitted',
        });
      }
    } catch {
      setError('Network error during exam submission. Your saved answers remain safe.');
    } finally {
      setSubmitting(false);
    }
  };

  // Auto-submit when timer expires
  useEffect(() => {
    if (activeExam && secondsLeft === 0 && !submitting) {
      const elapsed = Date.now() - (activeExam.expiresAt - activeExam.durationSeconds * 1000);
      if (elapsed >= activeExam.durationSeconds * 1000 - 1500) {
        void handleSubmitExam();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft]);

  // ── RESULT VIEW ─────────────────────────────────────────────────────────────
  if (resultData) {
    const r = resultData.result;
    const grade = getGradeBand(r.percentage);
    const avgPace = r.totalQuestions > 0 ? Math.round(r.timeUsedSeconds / r.totalQuestions) : 0;

    const filteredReview = r.review.filter((item) => {
      const unanswered = !item.selectedAnswer;
      if (reviewFilter === 'correct' && !item.isCorrect) return false;
      if (reviewFilter === 'incorrect' && (item.isCorrect || unanswered)) return false;
      if (reviewFilter === 'unanswered' && !unanswered) return false;
      if (reviewTopicFilter !== 'all' && item.topicTitle !== reviewTopicFilter) return false;
      return true;
    });

    return (
      <div className="space-y-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">
                {resultData.courseCode}
              </span>
              <span aria-hidden="true">·</span>
              <span>Official Server-Scored Result</span>
              {resultData.negativeMarking && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Negative marking applied</span>
                </>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Examination Summary
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0 print:hidden">
            {r.review.some((item) => !item.isCorrect) && (
              <button
                type="button"
                disabled={starting}
                onClick={() => {
                  const missedIds = r.review.filter((item) => !item.isCorrect).map((item) => item.id);
                  void handleStartExam(resultData.courseId, {
                    questionIds: missedIds,
                    mode: 'custom_test',
                  });
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 rounded-lg hover:bg-amber-100 dark:hover:bg-amber-950/50 disabled:opacity-50 whitespace-nowrap"
              >
                <Target className="w-4 h-4" />
                Drill Missed ({r.review.filter((x) => !x.isCorrect).length})
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                const summary = [
                  `${resultData.courseCode} Examination Summary`,
                  `Score: ${r.score}/${r.maxScore} (${r.percentage}% — Grade ${grade.letter}, ${grade.remark})`,
                  `Correct: ${r.correctCount} · Incorrect: ${r.incorrectCount} · Skipped: ${r.unansweredCount}`,
                  `Time used: ${formatDuration(r.timeUsedSeconds)} (${avgPace}s/q)`,
                ].join('\n');
                navigator.clipboard?.writeText(summary).then(() => {
                  setCopiedSummary(true);
                  window.setTimeout(() => setCopiedSummary(false), 1800);
                }).catch(() => undefined);
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 text-sm font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              {copiedSummary ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              {copiedSummary ? 'Copied' : 'Copy'}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 text-sm font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              Print
            </button>
            <button
              type="button"
              onClick={() => void handleStartExam(resultData.courseId)}
              disabled={starting}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              Retake {resultData.courseCode}
            </button>
            <button
              type="button"
              onClick={() => setResultData(null)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Choose Course
            </button>
          </div>
        </div>

        {/* Hero Score Card */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
          <div className="flex items-center gap-5 shrink-0">
            <ScoreRing percentage={r.percentage} />
            <div className="space-y-1">
              <div className={`text-sm font-semibold ${grade.tone}`}>{grade.remark}</div>
              <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-50">
                {r.score} / {r.maxScore}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Total marks awarded</div>
            </div>
          </div>

          <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-6 md:pl-8 md:border-l border-slate-100 dark:border-slate-800">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Correct</div>
              <div className="text-2xl font-bold font-mono tabular-nums text-emerald-700 dark:text-emerald-400 mt-1">
                {r.correctCount}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Incorrect</div>
              <div className="text-2xl font-bold font-mono tabular-nums text-rose-600 dark:text-rose-400 mt-1">
                {r.incorrectCount}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Unanswered</div>
              <div className="text-2xl font-bold font-mono tabular-nums text-slate-700 dark:text-slate-300 mt-1">
                {r.unansweredCount}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Time Used</div>
              <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-1">
                {formatDuration(r.timeUsedSeconds)}
              </div>
              <div className="text-[11px] font-mono tabular-nums text-slate-400 mt-0.5">
                {avgPace}s / question
              </div>
            </div>
          </div>
        </section>

        {/* Analytics Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Topic Performance Breakdown
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Accuracy by topic (%)
              </span>
            </div>
            <div className="h-60 w-full flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={r.topicBreakdown} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" vertical={false} />
                  <XAxis
                    dataKey="topic"
                    tick={{ fontSize: 11, fill: '#64748b' }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: string) => (v.length > 14 ? `${v.slice(0, 14)}…` : v)}
                  />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      border: '1px solid #334155',
                      borderRadius: '8px',
                      color: '#f8fafc',
                      fontSize: '12px',
                    }}
                    formatter={(val) => [`${val ?? 0}%`, 'Accuracy']}
                  />
                  <Bar dataKey="accuracy" name="Accuracy (%)" radius={[6, 6, 0, 0]} maxBarSize={44}>
                    {r.topicBreakdown.map((entry, idx) => (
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

          <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Difficulty Mastery
            </h2>
            {r.difficultyBreakdown.length === 0 ? (
              <p className="text-xs text-slate-500">No difficulty data recorded.</p>
            ) : (
              <div className="space-y-4 pt-1">
                {r.difficultyBreakdown.map((d) => (
                  <div key={d.difficulty} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-700 dark:text-slate-300">
                        {formatDifficultyLabel(d.difficulty)}
                      </span>
                      <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        {d.correct}/{d.total} · {d.accuracy}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          d.accuracy >= 70
                            ? 'bg-emerald-600'
                            : d.accuracy >= 45
                              ? 'bg-amber-500'
                              : 'bg-rose-500'
                        }`}
                        style={{ width: `${d.accuracy}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Detailed Answer Review */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Detailed Answer Review ({filteredReview.length})
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg">
                {(
                  [
                    { id: 'all', label: `All (${r.review.length})` },
                    { id: 'incorrect', label: `Incorrect (${r.incorrectCount})` },
                    { id: 'unanswered', label: `Skipped (${r.unansweredCount})` },
                    { id: 'correct', label: `Correct (${r.correctCount})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setReviewFilter(tab.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      reviewFilter === tab.id
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {r.topicBreakdown.length > 1 && (
                <select
                  value={reviewTopicFilter}
                  onChange={(e) => setReviewTopicFilter(e.target.value)}
                  className="px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-700 dark:text-slate-300"
                >
                  <option value="all">All Topics</option>
                  {r.topicBreakdown.map((t) => (
                    <option key={t.topic} value={t.topic}>
                      {t.topic} ({t.correct}/{t.total})
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>

          {filteredReview.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center text-sm text-slate-500 dark:text-slate-400">
              No questions match this review filter.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredReview.map((item) => {
                const origIdx = r.review.findIndex((x) => x.id === item.id);
                const showWorked = shouldShowWorkedSolution(item.explanation, item.workedSolution);
                const unanswered = !item.selectedAnswer;

                return (
                  <article
                    key={item.id}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                          Question {origIdx + 1}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.topicTitle}</span>
                        <span aria-hidden="true">·</span>
                        <span className={`font-medium ${difficultyAccentClass(item.difficulty)}`}>
                          {formatDifficultyLabel(item.difficulty)}
                        </span>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold tabular-nums ${
                          item.isCorrect
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : unanswered
                              ? 'text-slate-500 dark:text-slate-400'
                              : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {item.isCorrect ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Correct (+{item.marksAwarded})
                          </>
                        ) : unanswered ? (
                          <>
                            <MinusCircle className="w-3.5 h-3.5" />
                            Unanswered (0)
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5" />
                            Incorrect ({item.marksAwarded})
                          </>
                        )}
                      </span>
                    </div>

                    <p className="text-[0.98rem] sm:text-base font-medium text-slate-900 dark:text-slate-50 leading-[1.7]">
                      <MathText text={cleanQuestionStem(item.stem)} richInline />
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <div className="space-y-1">
                        <div className="text-xs text-slate-500 dark:text-slate-400">Your Answer</div>
                        <div
                          className={`font-medium px-3.5 py-2.5 rounded-lg border ${
                            item.isCorrect
                              ? 'border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-300'
                              : unanswered
                                ? 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 text-slate-500'
                                : 'border-rose-200 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-300'
                          }`}
                        >
                          <MathText text={item.selectedAnswer || 'No response submitted'} richInline />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="text-xs text-emerald-700 dark:text-emerald-400">Correct Answer</div>
                        <div className="font-medium px-3.5 py-2.5 rounded-lg border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/15 text-emerald-800 dark:text-emerald-300">
                          <MathText text={item.correctAnswer} richInline />
                        </div>
                      </div>
                    </div>

                    {(item.explanation || showWorked || item.formula) && (
                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5 text-sm">
                        {item.explanation && (
                          <div className="text-slate-700 dark:text-slate-300 leading-[1.7] whitespace-pre-line">
                            <span className="font-semibold text-slate-900 dark:text-slate-100">Explanation: </span>
                            <MathText text={item.explanation} richInline />
                          </div>
                        )}
                        {showWorked && (
                          <div className="text-slate-700 dark:text-slate-300 leading-[1.7] whitespace-pre-line">
                            <span className="font-semibold text-slate-900 dark:text-slate-100">Worked Solution: </span>
                            <MathText text={item.workedSolution} richInline />
                          </div>
                        )}
                        {item.formula && (
                          <div className="pt-1 overflow-x-auto">
                            <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm">
                              <span className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                                Key Formula
                              </span>
                              <MathFormula expression={item.formula} />
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    );
  }

  // ── ACTIVE CBT INTERFACE ────────────────────────────────────────────────────
  if (activeExam) {
    const q = activeExam.questions[currentIdx];
    const currentAns = answers[q.id] || '';
    const answeredCount = activeExam.questions.filter((item) => (answers[item.id] || '').trim()).length;
    const flaggedCount = activeExam.questions.filter((item) => flagged[item.id]).length;
    const unansweredCount = activeExam.questions.length - answeredCount;
    const isUrgent = secondsLeft < 120;
    const isWarning = secondsLeft >= 120 && secondsLeft < 300;
    const progressPct = (answeredCount / activeExam.questions.length) * 100;
    const isTF = q.questionType === 'true_false';

    const paletteItems = activeExam.questions
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => {
        const isAns = Boolean((answers[item.id] || '').trim());
        const isFlag = Boolean(flagged[item.id]);
        if (paletteFilter === 'unanswered') return !isAns;
        if (paletteFilter === 'flagged') return isFlag;
        return true;
      });

    const firstUnansweredIdx = activeExam.questions.findIndex(
      (item) => !(answers[item.id] || '').trim()
    );

    const elapsedSeconds = Math.max(0, activeExam.durationSeconds - secondsLeft);
    const targetPerQuestion = activeExam.durationSeconds / Math.max(1, activeExam.questions.length);
    const expectedAnswered = Math.min(
      activeExam.questions.length,
      Math.floor(elapsedSeconds / Math.max(1, targetPerQuestion))
    );
    const paceDiff = answeredCount - expectedAnswered;
    const showTimeBanner =
      (isUrgent && dismissedWarning !== '2m') ||
      (isWarning && dismissedWarning === 'none');
    const stemSizeClass =
      fontScale === 'sm'
        ? 'text-[0.98rem] sm:text-[1.04rem]'
        : fontScale === 'lg'
          ? 'text-[1.22rem] sm:text-[1.35rem]'
          : 'text-[1.08rem] sm:text-[1.18rem]';
    const currentEliminated = eliminated[q.id] || [];

    return (
      <div
        ref={examRootRef}
        className={`space-y-5 max-w-6xl mx-auto ${isFullscreen ? 'bg-slate-50 dark:bg-slate-950 p-4 sm:p-6 overflow-y-auto h-screen max-w-none' : ''}`}
      >
        {/* Sticky Exam Control Bar */}
        <header className="sticky top-0 z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                <span>{activeExam.courseCode}</span>
                <span className="text-slate-300 dark:text-slate-700 font-normal" aria-hidden="true">·</span>
                <span
                  className={`text-xs font-medium tabular-nums ${
                    paceDiff >= 0
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : paceDiff >= -3
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {paceDiff >= 0 ? 'On pace' : `${Math.abs(paceDiff)} behind pace`}
                </span>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {answeredCount} of {activeExam.questions.length} answered
                {flaggedCount > 0 ? ` · ${flaggedCount} flagged` : ''}
                {activeExam.negativeMarking ? ' · −25% negative marking' : ''}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {/* Font size stepper */}
              <div className="hidden md:inline-flex items-center border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden bg-white dark:bg-slate-950">
                <button
                  type="button"
                  onClick={() => setFontScale((s) => (s === 'lg' ? 'md' : 'sm'))}
                  disabled={fontScale === 'sm'}
                  className="px-2 py-1.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35"
                  aria-label="Decrease question text size"
                  title="Smaller text"
                >
                  A−
                </button>
                <button
                  type="button"
                  onClick={() => setFontScale((s) => (s === 'sm' ? 'md' : 'lg'))}
                  disabled={fontScale === 'lg'}
                  className="px-2 py-1.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border-l border-slate-200 dark:border-slate-700 disabled:opacity-35"
                  aria-label="Increase question text size"
                  title="Larger text"
                >
                  A+
                </button>
              </div>

              <button
                type="button"
                onClick={() => setCalcOpen((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  calcOpen
                    ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-slate-900 dark:border-amber-500'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
                aria-label="Open scientific calculator pop-up"
                title="Scientific Calculator (Alt+C)"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Calculator</span>
              </button>

              <button
                type="button"
                onClick={() => setScratchOpen((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  scratchOpen
                    ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-slate-900 dark:border-amber-500'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
                aria-label="Open rough work scratchpad"
                title="Rough Work Pad (Alt+N)"
              >
                <NotebookPen className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Scratchpad</span>
              </button>

              <button
                type="button"
                onClick={() => setShortcutsOpen((v) => !v)}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors hidden sm:inline-flex"
                aria-label="View keyboard shortcuts"
                title="Keyboard Shortcuts"
              >
                <HelpCircle className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors hidden sm:inline-flex"
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen mode'}
                title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen focus mode'}
              >
                {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>

              <div
                className={`inline-flex items-center gap-1.5 font-mono text-base font-bold tabular-nums px-3 py-1.5 rounded-lg border ${
                  isUrgent
                    ? 'border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400'
                    : isWarning
                      ? 'border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100'
                }`}
              >
                <Clock className="w-4 h-4 shrink-0" />
                {formatDuration(secondsLeft)}
              </div>

              <button
                type="button"
                onClick={() => setConfirmSubmit(true)}
                className="px-4 py-2 text-xs font-semibold bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0"
              >
                Submit Exam
              </button>
            </div>
          </div>
          <div className="h-1 w-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full bg-emerald-600 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </header>

        {/* Non-blocking Time Alert Banner */}
        {showTimeBanner && (
          <div
            role="status"
            className={`flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl border text-xs font-medium ${
              isUrgent
                ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300'
                : 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-300'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              {isUrgent
                ? `Less than 2 minutes remaining. ${unansweredCount} question${unansweredCount === 1 ? '' : 's'} still unanswered.`
                : `5-minute check: ${unansweredCount} unanswered and ${flaggedCount} flagged question${flaggedCount === 1 ? '' : 's'} left.`}
            </span>
            <button
              type="button"
              onClick={() => setDismissedWarning(isUrgent ? '2m' : '5m')}
              className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/10"
              aria-label="Dismiss time reminder"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Two-Zone Exam Desk */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Question Stage */}
          <section className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            <div className="px-6 sm:px-8 py-4 bg-slate-50/70 dark:bg-slate-950/40 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0 space-y-0.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                    Question {currentIdx + 1} of {activeExam.questions.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{formatQuestionTypeLabel(q.questionType)}</span>
                  <span aria-hidden="true">·</span>
                  <span className={`font-medium ${difficultyAccentClass(q.difficulty)}`}>
                    {formatDifficultyLabel(q.difficulty)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {q.marks} mark{q.marks > 1 ? 's' : ''}
                  </span>
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {q.topicTitle}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const nextFlag = !flagged[q.id];
                  setFlagged((p) => ({ ...p, [q.id]: nextFlag }));
                  void autosaveAnswer(q.id, currentAns, nextFlag);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors shrink-0 whitespace-nowrap ${
                  flagged[q.id]
                    ? 'border-amber-400 bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-white dark:hover:bg-slate-800'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                {flagged[q.id] ? 'Flagged' : 'Flag for Review'}
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-7">
              {isTF && (
                <p className="text-xs font-medium text-amber-700 dark:text-amber-400 -mb-4">
                  Select whether the statement below is true or false.
                </p>
              )}

              <h2 className={`${stemSizeClass} font-medium text-slate-900 dark:text-slate-50 leading-[1.75]`}>
                <MathText text={cleanQuestionStem(q.stem)} richInline />
              </h2>

              {q.questionType === 'numerical' || q.questionType === 'short_answer' ? (
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                    {q.questionType === 'numerical' ? 'Enter numerical value' : 'Type your answer'}
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      value={currentAns}
                      onChange={(e) => {
                        const val = e.target.value;
                        setAnswers((prev) => ({ ...prev, [q.id]: val }));
                      }}
                      onBlur={() => void autosaveAnswer(q.id, currentAns)}
                      placeholder={q.questionType === 'numerical' ? 'e.g. 24.50' : 'Type your answer...'}
                      className="w-full max-w-sm px-4 py-3 text-base font-mono tabular-nums text-slate-900 dark:text-slate-100 placeholder:text-slate-400 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-600"
                    />
                    {q.questionType === 'numerical' && (
                      <button
                        type="button"
                        onClick={() => setCalcOpen(true)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-3 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                      >
                        <Calculator className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                        Compute & Insert
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className={isTF ? 'grid grid-cols-1 sm:grid-cols-2 gap-3' : 'space-y-3'}>
                  {q.options.map((opt, idx) => {
                    const chosen = currentAns === opt;
                    const isRuledOut = !chosen && currentEliminated.includes(opt);
                    const letter = isTF
                      ? opt.toLowerCase() === 'true'
                        ? 'T'
                        : 'F'
                      : String.fromCharCode(65 + idx);
                    return (
                      <div key={idx} className="flex items-stretch gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setAnswers((prev) => ({ ...prev, [q.id]: opt }));
                            setEliminated((prev) => {
                              const list = prev[q.id];
                              if (!list?.includes(opt)) return prev;
                              return { ...prev, [q.id]: list.filter((x) => x !== opt) };
                            });
                            void autosaveAnswer(q.id, opt);
                          }}
                          className={`flex-1 min-h-[52px] text-left px-4 py-3.5 rounded-xl border transition-colors flex items-start gap-3.5 ${
                            chosen
                              ? 'border-slate-900 dark:border-amber-500 bg-slate-50 dark:bg-amber-500/10 text-slate-900 dark:text-slate-50'
                              : isRuledOut
                                ? 'border-slate-200/70 dark:border-slate-800/70 bg-slate-50/70 dark:bg-slate-950/40 text-slate-400 dark:text-slate-600 line-through'
                                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-400 dark:hover:border-slate-600 hover:bg-slate-50/70 dark:hover:bg-slate-800/50 text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          <span
                            className={`w-7 h-7 rounded-lg border font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 transition-colors no-underline ${
                              chosen
                                ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-slate-900 dark:border-amber-500'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                            }`}
                          >
                            {letter}
                          </span>
                          <span className="text-sm sm:text-[0.95rem] leading-relaxed pt-0.5 flex-1">
                            <MathText text={opt} richInline />
                          </span>
                        </button>
                        {!isTF && (
                          <button
                            type="button"
                            onClick={() => {
                              setEliminated((prev) => {
                                const list = prev[q.id] || [];
                                const next = list.includes(opt)
                                  ? list.filter((x) => x !== opt)
                                  : [...list, opt];
                                return { ...prev, [q.id]: next };
                              });
                            }}
                            title={isRuledOut ? 'Restore option' : 'Cross out option'}
                            aria-label={isRuledOut ? `Restore option ${letter}` : `Eliminate option ${letter}`}
                            className={`px-2.5 rounded-xl border transition-colors shrink-0 ${
                              isRuledOut
                                ? 'border-slate-400 dark:border-slate-600 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                            }`}
                          >
                            <Strikethrough className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="px-6 sm:px-8 py-4 bg-slate-50/70 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={!currentAns}
                onClick={() => {
                  setAnswers((prev) => ({ ...prev, [q.id]: '' }));
                  void autosaveAnswer(q.id, '');
                }}
                className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 disabled:opacity-40 transition-colors"
              >
                Clear Answer
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Previous
                </button>
                {currentIdx === activeExam.questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setConfirmSubmit(true)}
                    className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 whitespace-nowrap"
                  >
                    Review & Submit
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentIdx((i) => Math.min(activeExam.questions.length - 1, i + 1))
                    }
                    className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 whitespace-nowrap"
                  >
                    Next Question
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* Question Palette Sidebar */}
          <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Question Palette
              </h3>
              <span className="text-xs font-mono tabular-nums text-slate-500">
                {answeredCount}/{activeExam.questions.length}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-lg border border-slate-200/80 dark:border-slate-800">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'unanswered', label: `Open (${unansweredCount})` },
                  { id: 'flagged', label: `Flag (${flaggedCount})` },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setPaletteFilter(f.id)}
                  className={`py-1.5 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap ${
                    paletteFilter === f.id
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {paletteItems.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-4">
                No questions in this filter.
              </p>
            ) : (
              <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2 max-h-72 overflow-y-auto pr-0.5">
                {paletteItems.map(({ item, idx }) => {
                  const isAns = Boolean((answers[item.id] || '').trim());
                  const isFlag = Boolean(flagged[item.id]);
                  const isCur = idx === currentIdx;
                  let cls =
                    'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800';
                  if (isFlag) {
                    cls =
                      'border-amber-400 bg-amber-50 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300';
                  } else if (isAns) {
                    cls =
                      'border-emerald-500/70 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300';
                  }
                  if (isCur) cls += ' ring-2 ring-slate-900 dark:ring-amber-400 ring-offset-1 dark:ring-offset-slate-900';
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      className={`h-9 rounded-lg border text-xs font-mono font-semibold tabular-nums transition-colors relative ${cls}`}
                      aria-label={`Question ${idx + 1}${isFlag ? ', flagged' : isAns ? ', answered' : ', unanswered'}`}
                    >
                      {idx + 1}
                      {isFlag && (
                        <Flag className="w-2.5 h-2.5 absolute top-0.5 right-0.5 text-amber-600 dark:text-amber-400" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <span>Answered</span>
                <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                  {answeredCount}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Flagged for review</span>
                <span className="font-mono font-semibold text-amber-700 dark:text-amber-400 tabular-nums">
                  {flaggedCount}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Unanswered</span>
                <span className="font-mono font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
                  {unansweredCount}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
              {firstUnansweredIdx >= 0 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx(firstUnansweredIdx)}
                  className="font-medium text-amber-700 dark:text-amber-400 hover:underline"
                >
                  Jump to next unanswered (Q{firstUnansweredIdx + 1})
                </button>
              ) : (
                <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                  All questions answered
                </span>
              )}
              <button
                type="button"
                onClick={() => setShortcutsOpen(true)}
                className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 underline underline-offset-2"
              >
                Shortcuts
              </button>
            </div>
          </aside>
        </div>

        {/* Viewport-level draggable pop-ups (never trapped below the page) */}
        {calcOpen && (
          <ExamCalculatorModal
            onClose={() => setCalcOpen(false)}
            canInsertAnswer={q.questionType === 'numerical'}
            onInsertAnswer={(val) => {
              setAnswers((prev) => ({ ...prev, [q.id]: val }));
              void autosaveAnswer(q.id, val);
            }}
          />
        )}

        {scratchOpen && (
          <ExamScratchpadModal
            courseCode={activeExam.courseCode}
            value={scratchNotes}
            onChange={setScratchNotes}
            onClose={() => setScratchOpen(false)}
          />
        )}

        {shortcutsOpen && <ExamShortcutsModal onClose={() => setShortcutsOpen(false)} />}

        {confirmSubmit && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl max-w-md w-full p-6 space-y-5 shadow-2xl">
              <div className="space-y-1">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                  Submit Examination?
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Official grading runs immediately on the server and cannot be changed afterward.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center py-3 border-y border-slate-100 dark:border-slate-800">
                <div>
                  <div className="text-xl font-bold font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                    {answeredCount}
                  </div>
                  <div className="text-[11px] text-slate-500">Answered</div>
                </div>
                <div>
                  <div className="text-xl font-bold font-mono tabular-nums text-amber-700 dark:text-amber-400">
                    {flaggedCount}
                  </div>
                  <div className="text-[11px] text-slate-500">Flagged</div>
                </div>
                <div>
                  <div className="text-xl font-bold font-mono tabular-nums text-slate-700 dark:text-slate-300">
                    {unansweredCount}
                  </div>
                  <div className="text-[11px] text-slate-500">Unanswered</div>
                </div>
              </div>

              {(unansweredCount > 0 || flaggedCount > 0) && (
                <div className="flex items-start gap-2.5 text-xs text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 rounded-lg p-3">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    You still have {unansweredCount} unanswered and {flaggedCount} flagged question
                    {flaggedCount === 1 ? '' : 's'}.
                  </span>
                </div>
              )}

              {error && <p className="text-xs text-rose-600 dark:text-rose-400">{error}</p>}

              <div className="flex flex-wrap items-center justify-end gap-2">
                {firstUnansweredIdx >= 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentIdx(firstUnansweredIdx);
                      setConfirmSubmit(false);
                    }}
                    className="px-3.5 py-2 text-xs font-medium border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    Jump to Q{firstUnansweredIdx + 1}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setConfirmSubmit(false)}
                  className="px-4 py-2 text-xs font-medium border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Return
                </button>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => void handleSubmitExam()}
                  className="px-4 py-2 text-xs font-semibold bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 disabled:opacity-50"
                >
                  {submitting ? 'Scoring...' : 'Confirm Submission'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ── CONFIGURATION & HISTORY DASHBOARD ─────────────────────────────────────────
  const effectiveCount = Math.min(activePreset.questions, candidatePool.length);
  const paceSeconds = effectiveCount > 0 ? Math.round((activePreset.minutes * 60) / effectiveCount) : 0;

  return (
    <div className="space-y-7 max-w-6xl mx-auto">
      {/* Header */}
      <header className="space-y-1.5 pb-5 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          CBT Examination Centre
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
          Take timed course-by-course mock examinations with autosave, pop-up scientific calculator, rough work scratchpad, option eliminator, and detailed topic analytics.
        </p>
      </header>

      {/* Summary Metrics Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">Selected Format</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-50 mt-1">
            {activePreset.questions} Qs · {activePreset.minutes}m
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {selectedCourse ? `${selectedCourse.code} Pool` : 'Course Pool'}
          </div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-50 mt-1">
            {candidatePool.length.toLocaleString()}
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">Average Score</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-50 mt-1">
            {historyStats.avg === null ? '—' : `${historyStats.avg}%`}
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">Personal Best</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-emerald-700 dark:text-emerald-400 mt-1">
            {historyStats.best === null ? '—' : `${historyStats.best}%`}
          </div>
        </div>
      </section>

      {/* Course-by-Course Selector Grid */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Select a Course
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Exams are taken one course at a time ({courses.length} registered course{courses.length === 1 ? '' : 's'}).
            </p>
          </div>
          {courses.length > 4 && (
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={courseSearch}
                onChange={(e) => setCourseSearch(e.target.value)}
                placeholder="Search course code or title…"
                className="w-full pl-8 pr-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
              />
            </div>
          )}
        </div>

        {courses.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center text-sm text-slate-500">
            No registered courses found. Register your courses first to sit mock exams.
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center text-sm text-slate-500">
            No registered courses match &ldquo;{courseSearch}&rdquo;.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredCourses.map((c) => {
              const active = courseId === c.id;
              const qCount = questions.filter((q) => q.courseId === c.id).length;
              const stat = courseStatsMap.get(c.id);
              const band = stat?.best !== null && stat?.best !== undefined ? getGradeBand(stat.best) : null;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setCourseId(c.id);
                    setTopicFilter('all');
                    setError(null);
                  }}
                  className={`text-left p-4 rounded-xl border transition-all flex flex-col justify-between gap-3 ${
                    active
                      ? 'bg-slate-900 dark:bg-amber-500/10 border-slate-900 dark:border-amber-500 text-white dark:text-slate-50'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 hover:border-slate-400 dark:hover:border-slate-600'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-bold tracking-wide ${
                          active ? 'text-amber-400 dark:text-amber-400' : 'text-amber-700 dark:text-amber-400'
                        }`}
                      >
                        {c.code}
                      </span>
                      <span
                        className={`text-[11px] font-mono tabular-nums ${
                          active ? 'text-slate-300 dark:text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        {activePreset.questions} Qs · {activePreset.minutes}m
                      </span>
                    </div>
                    <div className="text-sm font-medium leading-snug line-clamp-2">{c.title}</div>
                  </div>
                  <div
                    className={`flex items-center justify-between text-xs pt-2.5 border-t tabular-nums ${
                      active
                        ? 'border-slate-700 dark:border-amber-500/30 text-slate-300 dark:text-slate-300'
                        : 'border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    <span>{qCount.toLocaleString()} questions</span>
                    {stat ? (
                      <span className="font-mono font-semibold">
                        Best {stat.best}% {band ? `(${band.letter})` : ''}
                      </span>
                    ) : (
                      <span>Not attempted</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Main Two-Zone Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Exam Specification & Launch */}
        <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {selectedCourse ? `${selectedCourse.code} Examination Setup` : 'Examination Setup'}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {selectedCourse ? selectedCourse.title : 'Choose a course above to configure your paper.'}
                </p>
              </div>
            </div>

            {/* Exam Format Preset Selector */}
            <div className="space-y-2">
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Examination Format
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {EXAM_PRESETS.map((p) => {
                  const selected = presetId === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPresetId(p.id)}
                      className={`text-left p-3 rounded-xl border transition-colors ${
                        selected
                          ? 'bg-slate-900 dark:bg-amber-500/15 border-slate-900 dark:border-amber-500 text-white dark:text-slate-50'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-600'
                      }`}
                    >
                      <div className="text-xs font-semibold">{p.label}</div>
                      <div
                        className={`text-[11px] font-mono tabular-nums mt-0.5 ${
                          selected ? 'text-amber-400' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {p.questions} Qs · {p.minutes} min
                      </div>
                      <div
                        className={`text-[11px] mt-0.5 ${
                          selected ? 'text-slate-300 dark:text-slate-400' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {p.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Exam Spec Summary */}
            <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800">
              <div>
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Questions</div>
                <div className="text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-0.5">
                  {effectiveCount}
                  {effectiveCount < activePreset.questions && (
                    <span className="text-xs font-normal text-amber-700 dark:text-amber-400"> / {activePreset.questions}</span>
                  )}
                </div>
              </div>
              <div className="border-x border-slate-200 dark:border-slate-800 px-3">
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Duration</div>
                <div className="text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-0.5">
                  {activePreset.minutes}:00
                </div>
              </div>
              <div className="pl-1">
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Target Pace</div>
                <div className="text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-0.5">
                  {effectiveCount > 0 ? formatDuration(paceSeconds) : '—'}
                </div>
              </div>
            </div>

            {/* Topic Scope */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Syllabus Scope
              </label>
              <select
                value={topicFilter}
                onChange={(e) => setTopicFilter(e.target.value)}
                disabled={!selectedCourse}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40 disabled:opacity-50"
              >
                <option value="all">Full Course Syllabus ({courseQuestions.length.toLocaleString()} questions)</option>
                {availableTopics.map((t) => {
                  const tCount = courseQuestions.filter((q) => q.topicTitle === t).length;
                  return (
                    <option key={t} value={t}>
                      {t} ({tCount.toLocaleString()} questions)
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Difficulty Filter */}
            <div className="space-y-2">
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Difficulty Tier
              </span>
              <div className="flex flex-wrap gap-1.5">
                {DIFFICULTY_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDifficultyFilter(opt.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                      difficultyFilter === opt.id
                        ? 'bg-slate-900 text-white border-slate-900 dark:bg-amber-500 dark:text-slate-950 dark:border-amber-500'
                        : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Negative Marking Switch */}
            <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
              <div>
                <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  Negative Marking
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Deduct 25% of a question&apos;s mark for each incorrect response
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={negativeMarking}
                onClick={() => setNegativeMarking((v) => !v)}
                className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${
                  negativeMarking ? 'bg-amber-600' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    negativeMarking ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="font-semibold text-slate-700 dark:text-slate-300">Keyboard Shortcuts</div>
              <p>
                Use <kbd className="px-1.5 py-0.5 font-mono text-[11px] bg-slate-100 dark:bg-slate-800 rounded">←</kbd>{' '}
                <kbd className="px-1.5 py-0.5 font-mono text-[11px] bg-slate-100 dark:bg-slate-800 rounded">→</kbd> navigate,{' '}
                <kbd className="px-1.5 py-0.5 font-mono text-[11px] bg-slate-100 dark:bg-slate-800 rounded">A–D</kbd> answer,{' '}
                <kbd className="px-1.5 py-0.5 font-mono text-[11px] bg-slate-100 dark:bg-slate-800 rounded">F</kbd> flag,{' '}
                <kbd className="px-1.5 py-0.5 font-mono text-[11px] bg-slate-100 dark:bg-slate-800 rounded">Alt+C</kbd> calculator,{' '}
                <kbd className="px-1.5 py-0.5 font-mono text-[11px] bg-slate-100 dark:bg-slate-800 rounded">Alt+N</kbd> scratchpad.
              </p>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 text-xs text-rose-700 dark:text-rose-300">
                {error}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              Answers sealed until submission
            </span>
            <button
              type="button"
              disabled={starting || !selectedCourse || candidatePool.length === 0}
              onClick={() => void handleStartExam()}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 disabled:opacity-40 transition-opacity whitespace-nowrap"
            >
              <Play className="w-4 h-4" />
              {starting
                ? 'Preparing Exam...'
                : isSignedIn && selectedCourse
                  ? `Start ${selectedCourse.code} (${effectiveCount} Qs · ${activePreset.minutes} min)`
                  : 'Sign In to Begin Exam'}
            </button>
          </div>
        </section>

        {/* Right: History & Score Trend */}
        <section className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-7 flex flex-col gap-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Examination History
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {historyScope === 'course' && selectedCourse
                  ? `Past attempts for ${selectedCourse.code}.`
                  : 'Past attempts across all registered courses.'}
              </p>
            </div>
            <div className="flex items-center gap-1 p-0.5 bg-slate-100 dark:bg-slate-950 rounded-lg border border-slate-200/80 dark:border-slate-800 shrink-0">
              <button
                type="button"
                onClick={() => setHistoryScope('course')}
                className={`px-2.5 py-1 text-[11px] font-medium rounded-md whitespace-nowrap ${
                  historyScope === 'course'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-500'
                }`}
              >
                {selectedCourse ? selectedCourse.code : 'Course'}
              </button>
              <button
                type="button"
                onClick={() => setHistoryScope('all')}
                className={`px-2.5 py-1 text-[11px] font-medium rounded-md whitespace-nowrap ${
                  historyScope === 'all'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-500'
                }`}
              >
                All
              </button>
            </div>
          </div>

          {recentTrend.length >= 2 && (
            <div className="h-36 w-full pb-2 border-b border-slate-100 dark:border-slate-800">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={recentTrend} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
                  <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      border: '1px solid #334155',
                      borderRadius: '8px',
                      color: '#f8fafc',
                      fontSize: '11px',
                    }}
                    formatter={(val) => [`${val ?? 0}%`, 'Score']}
                  />
                  <Bar dataKey="percentage" radius={[4, 4, 0, 0]} maxBarSize={32}>
                    {recentTrend.map((entry, idx) => (
                      <Cell
                        key={idx}
                        fill={entry.percentage >= 70 ? '#059669' : entry.percentage >= 45 ? '#d97706' : '#e11d48'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {scopedAttempts.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-10 space-y-2">
              <Clock className="w-7 h-7 text-slate-300 dark:text-slate-700" />
              <div className="text-sm font-medium text-slate-700 dark:text-slate-300">
                No completed exams yet
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs leading-relaxed">
                {historyScope === 'course' && selectedCourse
                  ? `Sit your first ${activePreset.questions}-question ${selectedCourse.code} exam to start tracking progress.`
                  : 'Start your first timed mock examination to track scores, pacing, and topic accuracy over time.'}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800 flex-1 overflow-y-auto max-h-96 pr-1">
              {scopedAttempts.slice(0, 12).map((att) => {
                const band = getGradeBand(att.percentage || 0);
                return (
                  <div key={att.id} className="py-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                          {att.courseCode}
                        </span>
                        <span className="text-slate-300 dark:text-slate-700">·</span>
                        <span className={`font-semibold ${band.tone}`}>Grade {band.letter}</span>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                        {att.correctCount}/{att.totalQuestions} correct · {formatDuration(att.timeUsedSeconds || 0)}
                        {att.negativeMarking ? ' · −25% penalty' : ''}
                      </div>
                    </div>
                    <div className={`font-mono text-base font-bold tabular-nums shrink-0 ${band.tone}`}>
                      {att.percentage}%
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
