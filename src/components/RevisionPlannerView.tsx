import { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Circle, Plus, Search, Table2, Trash2 } from 'lucide-react';
import { EQUATION_TABLES, FORMULA_LIBRARY } from '../data/starterCatalogue';
import { MathFormula, MathRichNotes, MathText } from './MathText';
import type { Course, Flashcard, PlannerEvent } from '../types/academic';

interface RevisionPlannerViewProps {
  courses: Course[];
  flashcards: Flashcard[];
  plannerEvents: PlannerEvent[];
  isSignedIn: boolean;
  onCreateFlashcard: (courseId: string, front: string, back: string) => Promise<void>;
  onReviewFlashcard: (card: Flashcard, quality: 'again' | 'good' | 'easy') => Promise<void>;
  onDeleteFlashcard: (cardId: string) => Promise<void>;
  onCreateEvent: (evt: Omit<PlannerEvent, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  onToggleEvent: (evt: PlannerEvent) => Promise<void>;
  onSignInPrompt: () => void;
}

export function RevisionPlannerView({
  courses,
  flashcards,
  plannerEvents,
  isSignedIn,
  onCreateFlashcard,
  onReviewFlashcard,
  onDeleteFlashcard,
  onCreateEvent,
  onToggleEvent,
  onSignInPrompt,
}: RevisionPlannerViewProps) {
  const [tab, setTab] = useState<'flashcards' | 'formulas' | 'tables' | 'planner'>('flashcards');

  // Flashcard state
  const [cardCourse, setCardCourse] = useState('mth-101');
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [flippedId, setFlippedId] = useState<string | null>(null);

  // Formula search
  const [formulaSearch, setFormulaSearch] = useState('');

  // Equation table search & course filter
  const [tableSearch, setTableSearch] = useState('');
  const [tableCourseFilter, setTableCourseFilter] = useState('ALL');

  // Planner event state
  const [evTitle, setEvTitle] = useState('');
  const [evCourse, setEvCourse] = useState('MTH 101');
  const [evDate, setEvDate] = useState(new Date().toISOString().slice(0, 10));
  const [evTime, setEvTime] = useState('16:00');
  const [evType, setEvType] = useState<PlannerEvent['eventType']>('study');

  const filteredFormulas = useMemo(() => {
    const q = formulaSearch.trim().toLowerCase();
    if (!q) return FORMULA_LIBRARY;
    return FORMULA_LIBRARY.filter(
      (f) =>
        f.course.toLowerCase().includes(q) ||
        f.label.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q)
    );
  }, [formulaSearch]);

  const tableCourses = useMemo(
    () => Array.from(new Set(EQUATION_TABLES.map((t) => t.course))),
    []
  );

  const filteredTables = useMemo(() => {
    const q = tableSearch.trim().toLowerCase();
    return EQUATION_TABLES.filter((t) => {
      if (tableCourseFilter !== 'ALL' && t.course !== tableCourseFilter) return false;
      if (!q) return true;
      return (
        t.course.toLowerCase().includes(q) ||
        t.title.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.markdownTable.toLowerCase().includes(q)
      );
    });
  }, [tableSearch, tableCourseFilter]);

  const handleAddCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSignedIn) {
      onSignInPrompt();
      return;
    }
    if (!front.trim() || !back.trim()) return;
    await onCreateFlashcard(cardCourse, front.trim(), back.trim());
    setFront('');
    setBack('');
  };

  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSignedIn) {
      onSignInPrompt();
      return;
    }
    if (!evTitle.trim()) return;
    await onCreateEvent({
      title: evTitle.trim(),
      courseCode: evCourse,
      eventType: evType,
      sourceLabel: 'personal',
      date: evDate,
      time: evTime,
      completed: false,
      notes: '',
    });
    setEvTitle('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
            Revision Centre & Academic Planner
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Spaced-repetition flashcards, quick formula library, and personal schedule separated from official institutional dates.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-900 rounded-lg self-start">
          <button
            onClick={() => setTab('flashcards')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap ${
              tab === 'flashcards' ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Flashcards ({flashcards.length})
          </button>
          <button
            onClick={() => setTab('formulas')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap ${
              tab === 'formulas' ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Formulas
          </button>
          <button
            onClick={() => setTab('tables')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap ${
              tab === 'tables' ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Table2 className="w-3.5 h-3.5" />
            Equation Tables ({EQUATION_TABLES.length})
          </button>
          <button
            onClick={() => setTab('planner')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap ${
              tab === 'planner' ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Planner
          </button>
        </div>
      </div>

      {tab === 'flashcards' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={(e) => void handleAddCard(e)}
            className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4"
          >
            <h2 className="text-sm font-semibold">Create Flashcard</h2>
            <select
              value={cardCourse}
              onChange={(e) => setCardCourse(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.code}
                </option>
              ))}
            </select>
            <textarea
              value={front}
              onChange={(e) => setFront(e.target.value)}
              rows={2}
              placeholder="Front prompt (question or term)..."
              className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
            />
            <textarea
              value={back}
              onChange={(e) => setBack(e.target.value)}
              rows={3}
              placeholder="Back answer or formula..."
              className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
            />
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Flashcard
            </button>
          </form>

          <div className="lg:col-span-8 space-y-3">
            {flashcards.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center text-sm text-slate-500">
                Create your first flashcard to begin spaced-repetition review.
              </div>
            ) : (
              flashcards.map((card) => {
                const flipped = flippedId === card.id;
                const code = courses.find((c) => c.id === card.courseId)?.code || card.courseId.toUpperCase();
                return (
                  <div
                    key={card.id}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3"
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                      <span>{code} · Next review: {card.nextReviewDate} · Interval {card.intervalDays}d</span>
                      <button
                        onClick={() => void onDeleteFlashcard(card.id)}
                        className="text-slate-400 hover:text-red-600"
                        title="Delete flashcard"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <button
                      onClick={() => setFlippedId(flipped ? null : card.id)}
                      className="w-full text-left py-2"
                    >
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                        <MathText text={flipped ? card.back : card.front} />
                      </p>
                      <span className="text-xs text-amber-700 dark:text-amber-400 mt-1.5 inline-block">
                        {flipped ? 'Showing answer — click to flip back' : 'Click to reveal answer'}
                      </span>
                    </button>
                    {flipped && (
                      <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                        <span className="text-xs text-slate-500 mr-auto">Rate recall:</span>
                        <button
                          onClick={() => {
                            void onReviewFlashcard(card, 'again');
                            setFlippedId(null);
                          }}
                          className="px-3 py-1 text-xs font-medium border border-red-200 dark:border-red-900 text-red-600 rounded-lg"
                        >
                          Again (1d)
                        </button>
                        <button
                          onClick={() => {
                            void onReviewFlashcard(card, 'good');
                            setFlippedId(null);
                          }}
                          className="px-3 py-1 text-xs font-medium border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-400 rounded-lg"
                        >
                          Good
                        </button>
                        <button
                          onClick={() => {
                            void onReviewFlashcard(card, 'easy');
                            setFlippedId(null);
                          }}
                          className="px-3 py-1 text-xs font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg"
                        >
                          Easy
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {tab === 'formulas' && (
        <div className="space-y-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={formulaSearch}
              onChange={(e) => setFormulaSearch(e.target.value)}
              placeholder="Filter formulas by course or concept..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredFormulas.map((f) => (
              <div
                key={`${f.course}-${f.label}`}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5"
              >
                <div className="text-xs font-mono text-slate-500">
                  {f.course} · {f.category}
                </div>
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-1">
                  {f.label}
                </div>
                <div className="text-base text-amber-800 dark:text-amber-300 my-2.5 overflow-x-auto py-0.5">
                  <MathFormula expression={f.expression} />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  <MathText text={f.note} />
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'tables' && (
        <div className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={tableSearch}
                onChange={(e) => setTableSearch(e.target.value)}
                placeholder="Search equation tables, laws, or symbols..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg"
              />
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {['ALL', ...tableCourses].map((courseCode) => (
                <button
                  key={courseCode}
                  onClick={() => setTableCourseFilter(courseCode)}
                  className={`px-2.5 py-1.5 text-xs font-mono rounded-lg border transition-colors ${
                    tableCourseFilter === courseCode
                      ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-slate-900 dark:border-amber-500'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {courseCode === 'ALL' ? 'All Courses' : courseCode}
                </button>
              ))}
            </div>
          </div>

          {filteredTables.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center text-sm text-slate-500">
              No equation tables match your current search or course filter.
            </div>
          ) : (
            <div className="space-y-5">
              {filteredTables.map((table) => (
                <section
                  key={table.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-amber-700 dark:text-amber-400">
                        {table.course} · {table.category}
                      </div>
                      <h2 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                        {table.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                        <MathText text={table.summary} richInline />
                      </p>
                    </div>
                  </div>

                  <MathRichNotes text={table.markdownTable} />

                  {table.keyTakeaway && (
                    <div className="rounded-lg bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/60 px-4 py-3 text-xs sm:text-sm text-amber-950 dark:text-amber-100 leading-relaxed">
                      <span className="font-semibold">Key Exam Tip: </span>
                      <MathText text={table.keyTakeaway} richInline />
                    </div>
                  )}
                </section>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'planner' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={(e) => void handleAddEvent(e)}
            className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3"
          >
            <h2 className="text-sm font-semibold">Add Personal Study Event</h2>
            <input
              value={evTitle}
              onChange={(e) => setEvTitle(e.target.value)}
              placeholder="e.g. Revise Kinematics SUVAT problems"
              className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={evCourse}
                onChange={(e) => setEvCourse(e.target.value)}
                className="px-2.5 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.code}>
                    {c.code}
                  </option>
                ))}
              </select>
              <select
                value={evType}
                onChange={(e) => setEvType(e.target.value as PlannerEvent['eventType'])}
                className="px-2.5 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              >
                <option value="study">Study</option>
                <option value="revision">Revision</option>
                <option value="assignment">Assignment</option>
                <option value="lecture">Lecture</option>
                <option value="exam">Exam Prep</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="date"
                value={evDate}
                onChange={(e) => setEvDate(e.target.value)}
                className="px-2.5 py-2 text-xs font-mono bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              />
              <input
                type="time"
                value={evTime}
                onChange={(e) => setEvTime(e.target.value)}
                className="px-2.5 py-2 text-xs font-mono bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              />
            </div>
            <button
              type="submit"
              className="w-full px-4 py-2 text-xs font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg"
            >
              Add to Planner
            </button>
          </form>

          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
            {plannerEvents.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-500">
                <Calendar className="w-6 h-6 mx-auto mb-2 text-slate-400" />
                No scheduled events yet.
              </div>
            ) : (
              plannerEvents.map((ev) => (
                <div key={ev.id} className="p-4 flex items-start justify-between gap-4">
                  <button
                    onClick={() => ev.sourceLabel === 'personal' && isSignedIn && void onToggleEvent(ev)}
                    className="flex items-start gap-3 text-left min-w-0"
                  >
                    {ev.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0">
                      <div className={`text-sm font-medium ${ev.completed ? 'line-through text-slate-400' : 'text-slate-900 dark:text-slate-100'}`}>
                        {ev.title}
                      </div>
                      <div className="text-xs font-mono text-slate-500 mt-0.5 tabular-nums">
                        {ev.date} {ev.time ? `· ${ev.time}` : ''} · {ev.courseCode || 'ALL'} · {ev.sourceLabel === 'institutional' ? 'Institutional date' : 'Personal event'}
                      </div>
                    </div>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
