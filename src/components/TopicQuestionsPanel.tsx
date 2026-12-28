import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Search,
  Sparkles,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  cleanQuestionStem,
  difficultyAccentClass,
  formatDifficultyLabel,
  formatQuestionTypeLabel,
  shouldShowWorkedSolution,
} from '../lib/questionFormat';
import type { Question } from '../types/academic';
import { MathFormula, MathText } from './MathText';

interface TopicQuestionsPanelProps {
  courseCode: string;
  topicTitle: string;
  questions: Question[];
  initialSubtopic?: string;
  onPractice: () => void;
}

const PAGE_SIZE = 20;

function checkNumericalAnswer(q: Question, input: string): boolean {
  const s = input.trim().toLowerCase().replace(/\s+/g, ' ');
  const c = q.correctAnswer.trim().toLowerCase().replace(/\s+/g, ' ');
  if (!s) return false;
  const a = Number(s);
  const b = Number(c);
  if (Number.isFinite(a) && Number.isFinite(b)) return Math.abs(a - b) <= 0.01;
  return s === c;
}

export function TopicQuestionsPanel({
  courseCode,
  topicTitle,
  questions,
  initialSubtopic,
  onPractice,
}: TopicQuestionsPanelProps) {
  const [subtopicFilter, setSubtopicFilter] = useState<string>(initialSubtopic || 'all');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);

  const [selectedMap, setSelectedMap] = useState<Record<string, string>>({});
  const [numericalDrafts, setNumericalDrafts] = useState<Record<string, string>>({});
  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setSubtopicFilter(initialSubtopic || 'all');
    setPage(1);
  }, [initialSubtopic, topicTitle]);

  useEffect(() => {
    setPage(1);
  }, [subtopicFilter, difficultyFilter, typeFilter, searchTerm]);

  // Distinct subtopics sorted by question count descending
  const subtopicCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const q of questions) {
      const st = (q.subtopic || 'Core Concepts').trim();
      map.set(st, (map.get(st) || 0) + 1);
    }
    return [...map.entries()].sort((a, b) => b[1] - a[1]);
  }, [questions]);

  const filtered = useMemo(() => {
    const needle = searchTerm.trim().toLowerCase();
    return questions.filter((q) => {
      const st = (q.subtopic || 'Core Concepts').trim();
      if (subtopicFilter !== 'all' && st !== subtopicFilter) return false;
      if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter) return false;
      if (typeFilter !== 'all' && q.questionType !== typeFilter) return false;
      if (needle) {
        const hay = `${q.stem} ${q.subtopic || ''} ${q.explanation || ''} ${q.formula || ''}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [questions, subtopicFilter, difficultyFilter, typeFilter, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage]);

  const allPageRevealed =
    pageItems.length > 0 && pageItems.every((q) => Boolean(revealedMap[q.id]));

  const toggleRevealPage = () => {
    setRevealedMap((prev) => {
      const next = { ...prev };
      const target = !allPageRevealed;
      for (const q of pageItems) next[q.id] = target;
      return next;
    });
  };

  if (questions.length === 0) {
    return (
      <div className="max-w-4xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-3">
        <Sparkles className="w-7 h-7 text-slate-400 mx-auto" />
        <div className="space-y-1">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            No topic-linked questions found yet
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Try launching a course-wide practice session to drill questions across all {courseCode} topics.
          </p>
        </div>
        <button
          onClick={onPractice}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90"
        >
          <Zap className="w-3.5 h-3.5" />
          Practice {courseCode}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-5">
      {/* Summary & Action Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {questions.length.toLocaleString()} Questions Included in This Topic
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Covering {subtopicCounts.length} subtopic{subtopicCounts.length === 1 ? '' : 's'} — tap any option to self-test or reveal full solutions.
          </p>
        </div>
        <button
          onClick={onPractice}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 shrink-0"
        >
          <Zap className="w-3.5 h-3.5" />
          Timed Practice ({courseCode})
        </button>
      </div>

      {/* Subtopic Filter Chips */}
      {subtopicCounts.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setSubtopicFilter('all')}
            className={`px-2.5 py-1 text-xs font-medium rounded-lg border transition-colors ${
              subtopicFilter === 'all'
                ? 'bg-slate-900 text-white border-slate-900 dark:bg-amber-500 dark:text-slate-950 dark:border-amber-500'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            All Subtopics ({questions.length})
          </button>
          {subtopicCounts.map(([st, cnt]) => (
            <button
              key={st}
              onClick={() => setSubtopicFilter(st)}
              className={`px-2.5 py-1 text-xs font-medium rounded-lg border transition-colors ${
                subtopicFilter === st
                  ? 'bg-slate-900 text-white border-slate-900 dark:bg-amber-500 dark:text-slate-950 dark:border-amber-500'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {st} <span className="opacity-70">({cnt})</span>
            </button>
          ))}
        </div>
      )}

      {/* Search & Controls */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search questions, formulas, or explanations..."
            className="w-full pl-8 pr-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
          />
        </div>
        <select
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value)}
          className="px-2.5 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-700 dark:text-slate-300"
        >
          <option value="all">All Levels</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
          <option value="expert">Expert</option>
        </select>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-2.5 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-700 dark:text-slate-300"
        >
          <option value="all">All Types</option>
          <option value="mcq_single">Single Choice</option>
          <option value="true_false">True / False</option>
          <option value="numerical">Numerical</option>
        </select>
        <button
          onClick={toggleRevealPage}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 shrink-0"
        >
          {allPageRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          {allPageRevealed ? 'Hide Page Answers' : 'Reveal Page Answers'}
        </button>
      </div>

      {/* Results Count + Top Pagination */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>
          Showing {filtered.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}–
          {Math.min(safePage * PAGE_SIZE, filtered.length)} of {filtered.length.toLocaleString()} matching questions
        </span>
        {totalPages > 1 && (
          <div className="flex items-center gap-1.5">
            <button
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="p-1.5 rounded-md border border-slate-200 dark:border-slate-800 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono px-1">
              {safePage} / {totalPages}
            </span>
            <button
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="p-1.5 rounded-md border border-slate-200 dark:border-slate-800 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800"
              aria-label="Next page"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Question Study Cards */}
      {pageItems.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center text-xs text-slate-500 dark:text-slate-400">
          No questions match the current filters. Try clearing your search or selecting "All Subtopics".
        </div>
      ) : (
        <div className="space-y-4">
          {pageItems.map((q, idx) => {
            const globalNumber = (safePage - 1) * PAGE_SIZE + idx + 1;
            const selected = selectedMap[q.id] || '';
            const revealed = Boolean(revealedMap[q.id]);
            const isCorrect = selected
              ? q.questionType === 'numerical'
                ? checkNumericalAnswer(q, selected)
                : selected.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase()
              : false;
            const showWorked = shouldShowWorkedSolution(q.explanation, q.workedSolution);

            const optionsList =
              q.questionType === 'true_false'
                ? ['True', 'False']
                : Array.isArray(q.options)
                  ? q.options
                  : [];

            return (
              <article
                key={q.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4"
              >
                {/* Meta row */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-semibold text-slate-700 dark:text-slate-200">
                      Q{globalNumber}
                    </span>
                    <span className="text-slate-300 dark:text-slate-700">•</span>
                    <span className={`font-medium ${difficultyAccentClass(q.difficulty)}`}>
                      {formatDifficultyLabel(q.difficulty)}
                    </span>
                    <span className="text-slate-300 dark:text-slate-700">•</span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {formatQuestionTypeLabel(q.questionType)}
                    </span>
                    {q.subtopic && (
                      <>
                        <span className="text-slate-300 dark:text-slate-700">•</span>
                        <span className="text-slate-600 dark:text-slate-300 font-medium">
                          {q.subtopic}
                        </span>
                      </>
                    )}
                  </div>
                  <button
                    onClick={() =>
                      setRevealedMap((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                    }
                    className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 dark:text-amber-400 hover:underline"
                  >
                    {revealed ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        Hide Solution
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        Show Solution
                      </>
                    )}
                  </button>
                </div>

                {/* Stem */}
                <div className="text-[15px] leading-relaxed text-slate-900 dark:text-slate-100 font-medium">
                  <MathText text={cleanQuestionStem(q.stem)} richInline />
                </div>

                {/* Options */}
                {optionsList.length > 0 && (
                  <div className="grid grid-cols-1 gap-2">
                    {optionsList.map((opt, optIdx) => {
                      const badge =
                        q.questionType === 'true_false'
                          ? opt === 'True'
                            ? 'T'
                            : 'F'
                          : String.fromCharCode(65 + optIdx);
                      const isPicked = selected === opt;
                      const isAnswer =
                        opt.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();

                      let cardClass =
                        'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-800 dark:text-slate-200';
                      let badgeClass =
                        'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300';

                      if (revealed) {
                        if (isAnswer) {
                          cardClass =
                            'border-emerald-400 dark:border-emerald-700 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-950 dark:text-emerald-100';
                          badgeClass = 'bg-emerald-600 text-white';
                        } else if (isPicked) {
                          cardClass =
                            'border-rose-400 dark:border-rose-700 bg-rose-50/70 dark:bg-rose-950/30 text-rose-950 dark:text-rose-100';
                          badgeClass = 'bg-rose-600 text-white';
                        }
                      } else if (isPicked) {
                        cardClass =
                          'border-amber-500 bg-amber-50/60 dark:bg-amber-950/20 text-slate-900 dark:text-slate-100';
                        badgeClass = 'bg-amber-500 text-slate-950';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => {
                            setSelectedMap((prev) => ({ ...prev, [q.id]: opt }));
                            setRevealedMap((prev) => ({ ...prev, [q.id]: true }));
                          }}
                          className={`w-full flex items-start gap-3 px-3.5 py-2.5 rounded-lg border text-left text-sm transition-colors ${cardClass}`}
                        >
                          <span
                            className={`w-6 h-6 rounded-md font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${badgeClass}`}
                          >
                            {badge}
                          </span>
                          <span className="flex-1 leading-relaxed">
                            <MathText text={opt} richInline />
                          </span>
                          {revealed && isAnswer && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                          )}
                          {revealed && isPicked && !isAnswer && (
                            <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-1" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Numerical input */}
                {q.questionType === 'numerical' && (
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={numericalDrafts[q.id] ?? selected}
                      onChange={(e) =>
                        setNumericalDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      placeholder="Enter numerical answer..."
                      className="flex-1 min-w-[180px] px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const val = numericalDrafts[q.id] ?? '';
                        setSelectedMap((prev) => ({ ...prev, [q.id]: val }));
                        setRevealedMap((prev) => ({ ...prev, [q.id]: true }));
                      }}
                      className="px-3.5 py-2 text-xs font-semibold bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90"
                    >
                      Check
                    </button>
                  </div>
                )}

                {/* Solution box */}
                {revealed && (
                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 p-4 space-y-2 text-sm">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                      <span
                        className={
                          selected
                            ? isCorrect
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-rose-700 dark:text-rose-400'
                            : 'text-slate-700 dark:text-slate-300'
                        }
                      >
                        {selected
                          ? isCorrect
                            ? 'Correct!'
                            : 'Review Answer:'
                          : 'Correct Answer:'}
                      </span>
                      <span className="text-slate-900 dark:text-slate-100 font-medium">
                        <MathText text={q.correctAnswer} richInline />
                      </span>
                    </div>

                    {q.explanation && (
                      <div className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        <MathText text={q.explanation} richInline />
                      </div>
                    )}

                    {showWorked && q.workedSolution && (
                      <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300 leading-relaxed">
                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-1">
                          Worked Solution
                        </span>
                        <MathText text={q.workedSolution} richInline />
                      </div>
                    )}

                    {q.formula && (
                      <div className="pt-1.5 text-xs text-amber-800 dark:text-amber-300">
                        <span className="font-semibold">Key Rule / Formula: </span>
                        <MathFormula expression={q.formula} />
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Bottom Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2">
          <button
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Previous
          </button>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400 px-2">
            Page {safePage} of {totalPages}
          </span>
          <button
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            Next
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
