import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Download,
  ExternalLink,
  FileText,
  FolderSync,
  Layers,
  Printer,
  Search,
  Table2,
  Zap,
} from 'lucide-react';
import {
  getCurriculumForCourse,
  getCurriculumStats,
  type CurriculumCoverageStatus,
} from '../data/curriculum';
import { EQUATION_TABLES } from '../data/starterCatalogue';
import { fetchProjectFiles } from '../lib/files';
import { formatBytes } from '../lib/platformConfig';
import { fetchSlideTranscriptions, type TranscriptionMap } from '../lib/transcriptions';
import { MathFormula, MathRichNotes, MathText } from './MathText';
import {
  PrintableTopicNoteModal,
  curriculumTopicToPrintable,
  lessonTopicToPrintable,
  type PrintableTopicNote,
} from './PrintableTopicNoteModal';
import { TopicStudyView } from './TopicStudyView';
import type {
  Course,
  Material,
  NavSection,
  PastPaper,
  Question,
  Topic,
  UserProgress,
} from '../types/academic';

interface CoursesViewProps {
  courses: Course[];
  topics: Topic[];
  materials: Material[];
  questions: Question[];
  pastPapers: PastPaper[];
  progress: UserProgress[];
  registeredCourseIds: string[];
  initialCourseId?: string;
  onToggleRegister: (courseId: string) => Promise<void>;
  onToggleTopicComplete: (topic: Topic) => Promise<void>;
  onToggleBookmark: (itemType: UserProgress['itemType'], itemId: string, courseId: string) => Promise<void>;
  onSignInPrompt?: () => void;
  onNavigate: (section: NavSection, courseId?: string) => void;
}

export function CoursesView({
  courses,
  topics,
  materials,
  questions,
  pastPapers,
  progress,
  registeredCourseIds,
  initialCourseId,
  onToggleRegister,
  onToggleTopicComplete,
  onToggleBookmark,
  onSignInPrompt,
  onNavigate,
}: CoursesViewProps) {
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(initialCourseId || null);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [selectedCurriculumTopicId, setSelectedCurriculumTopicId] = useState<string | null>(null);
  const [coverageFilter, setCoverageFilter] = useState<'all' | CurriculumCoverageStatus>('all');
  const [topicSearch, setTopicSearch] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [facultyFilter, setFacultyFilter] = useState<string>('all');
  const [filterMode, setFilterMode] = useState<'all' | 'registered'>('all');
  const [registerBusyId, setRegisterBusyId] = useState<string | null>(null);
  const [regNotice, setRegNotice] = useState<string | null>(null);
  const [showPrintLesson, setShowPrintLesson] = useState(false);
  const [autoDownloadLesson, setAutoDownloadLesson] = useState(false);
  const [printCourseBundle, setPrintCourseBundle] = useState<{
    course: Course;
    notes: PrintableTopicNote[];
    provisionalNote?: string;
    autoDownload?: boolean;
  } | null>(null);
  const [transcriptions, setTranscriptions] = useState<TranscriptionMap>({});
  const [localSlides, setLocalSlides] = useState<Array<{
    id: string;
    originalFileName: string;
    filePath: string;
    fileSizeBytes: number;
    courseCode?: string;
    title?: string;
  }>>([]);

  useEffect(() => {
    fetchProjectFiles()
      .then((data) => setLocalSlides(Array.isArray(data.files) ? data.files : []))
      .catch(() => setLocalSlides([]));
    fetchSlideTranscriptions()
      .then((tMap) => setTranscriptions(tMap))
      .catch(() => {});
  }, []);

  // Reset topic filters whenever course changes
  useEffect(() => {
    setSelectedCurriculumTopicId(null);
    setSelectedTopicId(null);
    setShowPrintLesson(false);
    setCoverageFilter('all');
    setTopicSearch('');
  }, [selectedCourseId]);

  const slidesForCourse = (course: Course) => {
    const codeNorm = course.code.replace(/\s+/g, '').toUpperCase();
    return localSlides.filter((f) => (f.courseCode || '').replace(/\s+/g, '').toUpperCase() === codeNorm);
  };

  const availableFaculties = useMemo(
    () => Array.from(new Set(courses.map((c) => c.faculty).filter(Boolean))).sort(),
    [courses]
  );

  const filteredCourses = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return courses.filter((c) => {
      if (filterMode === 'registered' && !registeredCourseIds.includes(c.id)) return false;
      if (facultyFilter !== 'all' && c.faculty !== facultyFilter) return false;
      if (!term) return true;
      return (
        c.code.toLowerCase().includes(term) ||
        c.title.toLowerCase().includes(term) ||
        (c.faculty || '').toLowerCase().includes(term) ||
        (c.department || '').toLowerCase().includes(term)
      );
    });
  }, [courses, facultyFilter, filterMode, registeredCourseIds, searchTerm]);

  const activeCourse = useMemo(
    () => courses.find((c) => c.id === selectedCourseId) || null,
    [courses, selectedCourseId]
  );

  const courseTopics = useMemo(
    () => (activeCourse ? topics.filter((t) => t.courseId === activeCourse.id) : []),
    [activeCourse, topics]
  );

  const activeTopic = useMemo(
    () => courseTopics.find((t) => t.id === selectedTopicId) || null,
    [courseTopics, selectedTopicId]
  );

  const activeCurriculum = useMemo(
    () => (activeCourse ? getCurriculumForCourse(activeCourse.id) || getCurriculumForCourse(activeCourse.code) : null),
    [activeCourse]
  );

  const activeCurriculumTopic = useMemo(
    () =>
      activeCurriculum?.topics.find((t) => t.id === selectedCurriculumTopicId) || null,
    [activeCurriculum, selectedCurriculumTopicId]
  );

  const isTopicCompleted = (topicId: string) =>
    progress.some((p) => p.itemType === 'topic' && p.itemId === topicId && p.completed);

  const isBookmarked = (itemType: UserProgress['itemType'], itemId: string) =>
    progress.some((p) => p.itemType === itemType && p.itemId === itemId && p.bookmarked);

  const openPrintAllForCourse = (course: Course, autoDownload = false) => {
    const cur = getCurriculumForCourse(course.id) || getCurriculumForCourse(course.code);
    if (cur && cur.topics.length > 0) {
      const sorted = [...cur.topics].sort((a, b) => a.orderIndex - b.orderIndex);
      setPrintCourseBundle({
        course,
        notes: sorted.map((t) => curriculumTopicToPrintable(t, sorted.length)),
        provisionalNote: cur.provisionalNote,
        autoDownload,
      });
      return;
    }
    const courseLessonTopics = topics
      .filter((t) => t.courseId === course.id)
      .sort((a, b) => a.orderIndex - b.orderIndex);
    if (courseLessonTopics.length > 0) {
      setPrintCourseBundle({
        course,
        notes: courseLessonTopics.map((t) => lessonTopicToPrintable(t, courseLessonTopics.length)),
        autoDownload,
      });
    }
  };

  // Full Topic-by-Topic Curriculum Study View (Notes + Mapped Slides + Equations)
  if (activeCourse && activeCurriculum && activeCurriculumTopic) {
    const stubTopic = {
      id: activeCurriculumTopic.id,
      courseId: activeCourse.id,
      title: activeCurriculumTopic.title,
      orderIndex: activeCurriculumTopic.orderIndex,
    } as Topic;

    return (
      <TopicStudyView
        course={activeCourse}
        topic={activeCurriculumTopic}
        allCourseTopics={activeCurriculum.topics}
        transcriptions={transcriptions}
        completed={isTopicCompleted(activeCurriculumTopic.id)}
        bookmarked={isBookmarked('topic', activeCurriculumTopic.id)}
        onBack={() => setSelectedCurriculumTopicId(null)}
        onSelectTopic={(id) => {
          setSelectedCurriculumTopicId(id);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
        onToggleComplete={() => void onToggleTopicComplete(stubTopic)}
        onToggleBookmark={() =>
          void onToggleBookmark('topic', activeCurriculumTopic.id, activeCourse.id)
        }
        onPractice={() => onNavigate('practice', activeCourse.id)}
        onSignInPrompt={onSignInPrompt}
      />
    );
  }

  // Detailed Topic Learning Page
  if (activeCourse && activeTopic) {
    const done = isTopicCompleted(activeTopic.id);
    const bookmarked = isBookmarked('topic', activeTopic.id);
    const relatedMaterials = materials.filter(
      (m) => m.courseId === activeCourse.id && (!m.topicId || m.topicId === activeTopic.id)
    );
    const relatedQuestions = questions.filter((q) => q.courseId === activeCourse.id);

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setSelectedTopicId(null)}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to {activeCourse.code}
          </button>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setAutoDownloadLesson(false);
                setShowPrintLesson(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </button>
            <button
              type="button"
              onClick={() => {
                setAutoDownloadLesson(true);
                setShowPrintLesson(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 hover:opacity-90 transition-opacity"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF
            </button>
            <button
              onClick={() => void onToggleBookmark('topic', activeTopic.id, activeCourse.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                bookmarked
                  ? 'border-amber-600 text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10'
                  : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              {bookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>
            <button
              onClick={() => void onToggleTopicComplete(activeTopic)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                done
                  ? 'bg-emerald-700 text-white'
                  : 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 hover:opacity-90'
              }`}
            >
              {done ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
              {done ? 'Completed' : 'Mark Topic Complete'}
            </button>
          </div>
        </div>

        <article className="max-w-4xl space-y-8">
          <header>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
              {activeCourse.code} · Topic {activeTopic.orderIndex} · ~{activeTopic.estimatedMinutes || 30} min read
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 mt-1">
              {activeTopic.title}
            </h1>
            {activeTopic.subtopic && (
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{activeTopic.subtopic}</p>
            )}
            {activeTopic.verificationNote && (
              <p className="text-xs text-amber-700 dark:text-amber-400 mt-2">
                {activeTopic.verificationNote}
              </p>
            )}
          </header>

          {activeTopic.introduction && (
            <section className="space-y-2">
              <h2 className="text-base font-semibold">1. Introduction</h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-prose">
                <MathText text={activeTopic.introduction} />
              </p>
            </section>
          )}

          {activeTopic.objectives && activeTopic.objectives.length > 0 && (
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2.5">
              <h2 className="text-base font-semibold">2. Learning Objectives</h2>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                {activeTopic.objectives.map((obj, idx) => (
                  <li key={idx}>
                    <MathText text={obj} />
                  </li>
                ))}
              </ul>
              {activeTopic.prerequisites && (
                <p className="text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                  Prerequisites: <MathText text={activeTopic.prerequisites} />
                </p>
              )}
            </section>
          )}

          {activeTopic.notes && (
            <section className="space-y-2">
              <h2 className="text-base font-semibold">3. Detailed Lesson Notes</h2>
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 max-w-prose">
                <MathRichNotes text={activeTopic.notes} />
              </div>
            </section>
          )}

          {activeTopic.keyDefinitions && activeTopic.keyDefinitions.length > 0 && (
            <section className="space-y-2">
              <h2 className="text-base font-semibold">4. Definitions & Key Concepts</h2>
              <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
                {activeTopic.keyDefinitions.map((def, i) => (
                  <p key={i} className="py-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    <MathText text={def} />
                  </p>
                ))}
              </div>
            </section>
          )}

          {activeTopic.formulas && activeTopic.formulas.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-base font-semibold">5. Formulas & Symbol Reference</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeTopic.formulas.map((f, i) => (
                  <div
                    key={i}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 overflow-x-auto"
                  >
                    <div className="text-xs text-slate-500 dark:text-slate-400">{f.label}</div>
                    <div className="text-base text-slate-900 dark:text-slate-100 mt-1.5 py-0.5">
                      <MathFormula expression={f.expression} />
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                      <MathText text={f.meaning} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeTopic.workedExamples && activeTopic.workedExamples.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-base font-semibold">6. Step-by-Step Worked Examples</h2>
              <div className="space-y-4">
                {activeTopic.workedExamples.map((ex, i) => (
                  <div
                    key={i}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3"
                  >
                    <div className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                      Example {i + 1}: <MathText text={ex.problem} />
                    </div>
                    <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-100 dark:border-slate-800">
                      <span className="font-semibold text-slate-900 dark:text-slate-100">Solution: </span>
                      <MathText text={ex.solution} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeTopic.applications && (
            <section className="space-y-2">
              <h2 className="text-base font-semibold">7. Practical Applications</h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <MathText text={activeTopic.applications} />
              </p>
            </section>
          )}

          {activeTopic.commonMistakes && activeTopic.commonMistakes.length > 0 && (
            <section className="space-y-2">
              <h2 className="text-base font-semibold">8. Common Mistakes & Misconceptions</h2>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                {activeTopic.commonMistakes.map((m, i) => (
                  <li key={i}>
                    <MathText text={m} />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {(activeTopic.summary || activeTopic.quickRevision) && (
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
              <h2 className="text-base font-semibold">9. Summary & Quick Revision</h2>
              {activeTopic.summary && (
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <MathText text={activeTopic.summary} />
                </p>
              )}
              {activeTopic.quickRevision && (
                <div className="text-xs text-amber-800 dark:text-amber-300 pt-2 border-t border-slate-100 dark:border-slate-800 leading-relaxed">
                  <MathText text={activeTopic.quickRevision} />
                </div>
              )}
            </section>
          )}

          <section className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {relatedMaterials.length} attached slide/material files · {relatedQuestions.length} published practice questions in {activeCourse.code}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setAutoDownloadLesson(false);
                  setShowPrintLesson(true);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <Printer className="w-4 h-4" />
                Print
              </button>
              <button
                type="button"
                onClick={() => {
                  setAutoDownloadLesson(true);
                  setShowPrintLesson(true);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download PDF
              </button>
              <button
                onClick={() => onNavigate('practice', activeCourse.id)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 transition-opacity"
              >
                <Zap className="w-4 h-4" />
                Practice This Course
              </button>
            </div>
          </section>
        </article>

        {showPrintLesson && (
          <PrintableTopicNoteModal
            course={activeCourse}
            note={lessonTopicToPrintable(activeTopic, courseTopics.length)}
            autoDownload={autoDownloadLesson}
            onClose={() => {
              setShowPrintLesson(false);
              setAutoDownloadLesson(false);
            }}
          />
        )}
      </div>
    );
  }

  // Course Workspace View
  if (activeCourse) {
    const isReg = registeredCourseIds.includes(activeCourse.id);
    const courseSlides = slidesForCourse(activeCourse);
    const courseMaterialsCount = Math.max(
      materials.filter((m) => m.courseId === activeCourse.id).length,
      courseSlides.length
    );
    const courseQuestions = questions.filter((q) => q.courseId === activeCourse.id);
    const coursePapers = pastPapers.filter((p) => p.courseId === activeCourse.id);
    const codeNorm = activeCourse.code.replace(/\s+/g, '').toUpperCase();
    const courseEquationTables = EQUATION_TABLES.filter(
      (t) => t.course.replace(/\s+/g, '').toUpperCase() === codeNorm
    );

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setSelectedCourseId(null)}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
          >
            <ArrowLeft className="w-4 h-4" />
            All Courses
          </button>
          <div className="flex flex-wrap items-center gap-2">
            {(activeCurriculum ? activeCurriculum.topics.length : courseTopics.length) > 0 && (
              <>
                <button
                  type="button"
                  onClick={() => openPrintAllForCourse(activeCourse, false)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print All
                </button>
                <button
                  type="button"
                  onClick={() => openPrintAllForCourse(activeCourse, true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download All PDF
                </button>
              </>
            )}
            <button
              onClick={() => void onToggleRegister(activeCourse.id)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                isReg
                  ? 'border-emerald-700 text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30'
                  : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {isReg ? 'Registered' : 'Register Course'}
            </button>
            <button
              onClick={() => onNavigate('practice', activeCourse.id)}
              className="px-3.5 py-1.5 text-xs font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90"
            >
              Open Practice Bank
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {activeCourse.code} · {activeCourse.units ?? 0} credit units · {activeCourse.level} · {activeCourse.semester} · {activeCourse.verificationStatus || 'proposed'}
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 mt-1">
                {activeCourse.title}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-3">
                {activeCourse.description}
              </p>
            </div>

            {activeCurriculum ? (() => {
              const stats = getCurriculumStats(activeCurriculum);
              const q = topicSearch.trim().toLowerCase();
              const visibleTopics = activeCurriculum.topics.filter((ct) => {
                if (coverageFilter !== 'all' && ct.coverageStatus !== coverageFilter) return false;
                if (!q) return true;
                return (
                  ct.title.toLowerCase().includes(q) ||
                  ct.coverageNote.toLowerCase().includes(q) ||
                  ct.slideRefs.some((s) => s.label.toLowerCase().includes(q))
                );
              });
              const badgeFor = (status: CurriculumCoverageStatus) => {
                if (status === 'slides_complete') {
                  return {
                    label: 'Has Slides',
                    cls: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/70',
                  };
                }
                if (status === 'slides_partial_expanded') {
                  return {
                    label: 'Expanded',
                    cls: 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800/70',
                  };
                }
                return {
                  label: 'Full Note',
                  cls: 'bg-sky-50 dark:bg-sky-950/40 text-sky-800 dark:text-sky-300 border-sky-200 dark:border-sky-800/70',
                };
              };

              return (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <Layers className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                          Topic-by-Topic Curriculum ({stats.total} Topics)
                        </h2>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                        {activeCurriculum.provisionalNote}
                      </p>
                    </div>
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0 tabular-nums">
                      {stats.mappedSlideRefs} mapped slides
                    </div>
                  </div>

                  {/* Coverage Summary Strip */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                    <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-3">
                      <div className="text-slate-500 dark:text-slate-400">Total Topics</div>
                      <div className="text-lg font-mono font-semibold text-slate-900 dark:text-slate-100 mt-0.5 tabular-nums">
                        {stats.total}
                      </div>
                    </div>
                    <div className="rounded-lg border border-emerald-200/70 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 p-3">
                      <div className="text-emerald-800 dark:text-emerald-300">Slides + Notes</div>
                      <div className="text-lg font-mono font-semibold text-emerald-900 dark:text-emerald-200 mt-0.5 tabular-nums">
                        {stats.withSlidesComplete}
                      </div>
                    </div>
                    <div className="rounded-lg border border-amber-200/70 dark:border-amber-900/60 bg-amber-50/50 dark:bg-amber-950/20 p-3">
                      <div className="text-amber-800 dark:text-amber-300">Partial · Expanded</div>
                      <div className="text-lg font-mono font-semibold text-amber-900 dark:text-amber-200 mt-0.5 tabular-nums">
                        {stats.withSlidesExpanded}
                      </div>
                    </div>
                    <div className="rounded-lg border border-sky-200/70 dark:border-sky-900/60 bg-sky-50/50 dark:bg-sky-950/20 p-3">
                      <div className="text-sky-800 dark:text-sky-300">Full Generated Notes</div>
                      <div className="text-lg font-mono font-semibold text-sky-900 dark:text-sky-200 mt-0.5 tabular-nums">
                        {stats.fullNotesGenerated}
                      </div>
                    </div>
                  </div>

                  {/* Filters & Topic Search */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                    <div className="relative flex-1 min-w-[200px]">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        value={topicSearch}
                        onChange={(e) => setTopicSearch(e.target.value)}
                        placeholder={`Filter ${activeCourse.code} topics or slide titles…`}
                        className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-1">
                      {(
                        [
                          { id: 'all', label: `All (${stats.total})` },
                          { id: 'slides_complete', label: `Has Slides (${stats.withSlidesComplete})` },
                          { id: 'slides_partial_expanded', label: `Expanded (${stats.withSlidesExpanded})` },
                          { id: 'full_note_generated', label: `Full Notes (${stats.fullNotesGenerated})` },
                        ] as const
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => setCoverageFilter(tab.id)}
                          className={`px-2.5 py-1.5 text-[11px] font-medium rounded-lg border transition-colors whitespace-nowrap ${
                            coverageFilter === tab.id
                              ? 'bg-slate-900 text-white border-slate-900 dark:bg-amber-500 dark:text-slate-950 dark:border-amber-500'
                              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Topic Cards List */}
                  {visibleTopics.length === 0 ? (
                    <div className="py-8 text-center text-xs text-slate-500 dark:text-slate-400">
                      No topics match your current filter.
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                      {visibleTopics.map((ct) => {
                        const badge = badgeFor(ct.coverageStatus);
                        const done = isTopicCompleted(ct.id);
                        const hasCrossFiled = ct.slideRefs.some((r) => r.isCrossFiled);
                        return (
                          <button
                            key={ct.id}
                            onClick={() => {
                              setSelectedCurriculumTopicId(ct.id);
                              window.scrollTo({ top: 0, behavior: 'auto' });
                            }}
                            className="w-full text-left px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          >
                            <div className="flex items-start gap-3 min-w-0">
                              <span className="text-xs font-mono text-slate-400 w-6 shrink-0 pt-0.5 tabular-nums">
                                {String(ct.orderIndex).padStart(2, '0')}
                              </span>
                              <div className="min-w-0 space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                                    {ct.title}
                                  </span>
                                  {done && (
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                                  )}
                                </div>
                                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
                                  <span className={`px-1.5 py-0.5 rounded border font-medium ${badge.cls}`}>
                                    {badge.label}
                                  </span>
                                  <span className="font-mono tabular-nums">
                                    {ct.slideRefs.length > 0
                                      ? `${ct.slideRefs.length} slide${ct.slideRefs.length === 1 ? '' : 's'}`
                                      : 'No slide uploaded'}
                                  </span>
                                  <span className="inline-flex items-center gap-1 font-mono">
                                    <Clock className="w-3 h-3" />~{ct.estimatedMinutes}m
                                  </span>
                                  {hasCrossFiled && (
                                    <span className="inline-flex items-center gap-1 text-violet-700 dark:text-violet-300 font-medium">
                                      <FolderSync className="w-3 h-3" />
                                      Includes cross-filed slides
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                            <span className="text-xs font-semibold text-amber-700 dark:text-amber-400 shrink-0 whitespace-nowrap sm:pl-2">
                              {done ? 'Review →' : 'Study Topic →'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })() : (
              activeCourse.outlineTopics && activeCourse.outlineTopics.length > 0 && (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
                  <h2 className="text-base font-semibold mb-3">Proposed Course Outline</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                    Verify against official {activeCourse.institution} departmental handbook before formal exam prep.
                  </p>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {activeCourse.outlineTopics.map((outlineTitle, idx) => {
                      const matchedTopic = courseTopics.find(
                        (t) => t.title.toLowerCase() === outlineTitle.toLowerCase()
                      );
                      const done = matchedTopic ? isTopicCompleted(matchedTopic.id) : false;
                      return (
                        <div
                          key={outlineTitle}
                          className="py-3 flex items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="text-xs font-mono text-slate-400 w-5 shrink-0 tabular-nums">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="text-sm text-slate-900 dark:text-slate-100 truncate">
                              {outlineTitle}
                            </span>
                          </div>
                          {matchedTopic ? (
                            <button
                              onClick={() => setSelectedTopicId(matchedTopic.id)}
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400 hover:underline whitespace-nowrap shrink-0"
                            >
                              {done ? 'Review (Done)' : 'Open Lesson'}
                            </button>
                          ) : (
                            <span className="text-xs text-slate-400 whitespace-nowrap shrink-0">
                              Outline slot
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )
            )}

            {courseSlides.length > 0 && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <h2 className="text-base font-semibold">
                    Course Lecture Slides ({courseSlides.length})
                  </h2>
                  <button
                    onClick={() => onNavigate('library', activeCourse.id)}
                    className="text-xs font-medium text-amber-700 dark:text-amber-400 hover:underline whitespace-nowrap"
                  >
                    Open Slide Reader
                  </button>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-96 overflow-y-auto pr-1">
                  {courseSlides.map((slide) => (
                    <div key={slide.id} className="py-2.5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <FileText className="w-4 h-4 text-slate-400 shrink-0" />
                        <div className="min-w-0">
                          <div className="text-xs font-medium text-slate-900 dark:text-slate-100 truncate">
                            {slide.title || slide.originalFileName}
                          </div>
                          <div className="text-[11px] font-mono text-slate-500">
                            {formatBytes(slide.fileSizeBytes)}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => onNavigate('library', activeCourse.id)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 dark:text-amber-400 hover:underline whitespace-nowrap shrink-0"
                      >
                        Read
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {courseEquationTables.length > 0 && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Table2 className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <h2 className="text-base font-semibold">
                      Equation & Reference Tables ({courseEquationTables.length})
                    </h2>
                  </div>
                  <button
                    onClick={() => onNavigate('revision', activeCourse.id)}
                    className="text-xs font-medium text-amber-700 dark:text-amber-400 hover:underline whitespace-nowrap"
                  >
                    View All Tables
                  </button>
                </div>
                <div className="space-y-6">
                  {courseEquationTables.map((table) => (
                    <div
                      key={table.id}
                      className="space-y-3 pt-4 first:pt-0 border-t first:border-t-0 border-slate-100 dark:border-slate-800"
                    >
                      <div>
                        <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {table.category}
                        </div>
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                          {table.title}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                          <MathText text={table.summary} richInline />
                        </p>
                      </div>
                      <MathRichNotes text={table.markdownTable} />
                      {table.keyTakeaway && (
                        <div className="rounded-lg bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/60 px-3.5 py-2.5 text-xs text-amber-950 dark:text-amber-100 leading-relaxed">
                          <span className="font-semibold">Tip: </span>
                          <MathText text={table.keyTakeaway} richInline />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeCourse.learningObjectives && activeCourse.learningObjectives.length > 0 && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
                <h2 className="text-base font-semibold mb-3">Learning Objectives</h2>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                  {activeCourse.learningObjectives.map((obj, i) => (
                    <li key={i}>{obj}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
              {activeCourse.coverImage && (
                <img
                  src={activeCourse.coverImage}
                  alt={activeCourse.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-36 object-cover"
                />
              )}
              <div className="p-5 space-y-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Starter Lessons</span>
                  <span className="font-mono font-semibold tabular-nums">{courseTopics.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Lecture Materials</span>
                  <span className="font-mono font-semibold tabular-nums">{courseMaterialsCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Published Questions</span>
                  <span className="font-mono font-semibold tabular-nums">{courseQuestions.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Target Question Bank</span>
                  <span className="font-mono font-semibold tabular-nums">
                    {(activeCourse.targetQuestionCount ?? 0) > 0
                      ? (activeCourse.targetQuestionCount ?? 0).toLocaleString()
                      : 'Notes ready'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Past Papers Archive</span>
                  <span className="font-mono font-semibold tabular-nums">{coursePapers.length}</span>
                </div>
                {courseEquationTables.length > 0 && (
                  <div className="flex justify-between">
                    <span className="text-slate-500">Equation Tables</span>
                    <span className="font-mono font-semibold tabular-nums">{courseEquationTables.length}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button
                onClick={() => onNavigate('exams', activeCourse.id)}
                className="w-full px-4 py-2.5 text-sm font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90"
              >
                Start CBT Mock Exam
              </button>
              <button
                onClick={() => onNavigate('library', activeCourse.id)}
                className="w-full px-4 py-2.5 text-sm font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/60"
              >
                Open Lecture Materials
              </button>
              <button
                onClick={() => onNavigate('past-papers', activeCourse.id)}
                className="w-full px-4 py-2.5 text-sm font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/60"
              >
                Past-Question Archive
              </button>
            </div>
          </aside>
        </div>

        {printCourseBundle && (
          <PrintableTopicNoteModal
            course={printCourseBundle.course}
            notes={printCourseBundle.notes}
            provisionalNote={printCourseBundle.provisionalNote}
            autoDownload={printCourseBundle.autoDownload}
            onClose={() => setPrintCourseBundle(null)}
          />
        )}
      </div>
    );
  }

  // Catalogue List
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
            Courses & Catalogue
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Browse OAU 100-level starter courses or switch to your registered study list.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-900 rounded-lg self-start">
          <button
            onClick={() => setFilterMode('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              filterMode === 'all'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            All ({courses.length})
          </button>
          <button
            onClick={() => setFilterMode('registered')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              filterMode === 'registered'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            My Courses ({registeredCourseIds.length})
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search course code, title, faculty, or department..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-amber-600 dark:focus:border-amber-400"
          />
        </div>
        <select
          value={facultyFilter}
          onChange={(e) => setFacultyFilter(e.target.value)}
          aria-label="Filter courses by faculty"
          className="px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-200 focus:outline-none focus:border-amber-600 dark:focus:border-amber-400"
        >
          <option value="all">All Faculties ({availableFaculties.length})</option>
          {availableFaculties.map((fac) => (
            <option key={fac} value={fac}>
              {fac}
            </option>
          ))}
        </select>
      </div>

      {regNotice && (
        <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{regNotice}</span>
        </div>
      )}

      {filteredCourses.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-2">
          <BookOpen className="w-6 h-6 text-slate-400 mx-auto" />
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {filterMode === 'registered'
              ? 'You have not registered any courses matching this filter yet.'
              : 'No courses match your current filter.'}
          </p>
          {filterMode === 'registered' && (
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className="mt-1 px-3.5 py-1.5 text-xs font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg"
            >
              Browse All Courses
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCourses.map((course) => {
            const isReg = registeredCourseIds.includes(course.id);
            const cur = getCurriculumForCourse(course.id) || getCurriculumForCourse(course.code);
            const curStats = cur ? getCurriculumStats(cur) : null;
            const tCount = curStats ? curStats.total : topics.filter((t) => t.courseId === course.id).length;
            const sCount = curStats ? curStats.mappedSlideRefs : slidesForCourse(course).length;
            const qCount = questions.filter((q) => q.courseId === course.id).length;
            const isBusy = registerBusyId === course.id;
            return (
              <div
                key={course.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {course.coverImage && (
                    <div className="h-32 bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <img
                        src={course.coverImage}
                        alt={course.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                      <span>
                        {course.code} · {course.units ?? 0}u
                      </span>
                      <span className={isReg ? 'text-emerald-700 dark:text-emerald-400 font-medium' : ''}>
                        {isReg ? 'Registered' : course.verificationStatus || 'Proposed'}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mt-1.5 leading-snug">
                      {course.title}
                    </h3>
                    {course.faculty && (
                      <p className="text-[11px] font-medium text-amber-700/90 dark:text-amber-400/90 mt-1 truncate">
                        {course.faculty}
                      </p>
                    )}
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                      {course.description}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono tabular-nums mt-3">
                      {tCount} topics · {sCount} slides · {qCount} Qs
                    </p>
                  </div>
                </div>
                <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={async () => {
                        setRegisterBusyId(course.id);
                        setRegNotice(null);
                        try {
                          await onToggleRegister(course.id);
                          setRegNotice(
                            isReg
                              ? `Removed ${course.code} from your registered courses.`
                              : `Registered ${course.code} — now visible on your dashboard, practice, and exams.`
                          );
                          setTimeout(() => setRegNotice(null), 4000);
                        } finally {
                          setRegisterBusyId(null);
                        }
                      }}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 disabled:opacity-50 ${
                        isReg
                          ? 'border-emerald-200 dark:border-emerald-800/80 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-950/70'
                          : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {isReg ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          {isBusy ? 'Updating…' : 'Registered'}
                        </>
                      ) : (
                        <>
                          <Circle className="w-3.5 h-3.5 shrink-0" />
                          {isBusy ? 'Saving…' : 'Register'}
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedCourseId(course.id)}
                      className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline whitespace-nowrap shrink-0"
                    >
                      Open →
                    </button>
                  </div>

                  {tCount > 0 && (
                    <div className="flex items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                      <button
                        type="button"
                        title={`Open print preview for all ${tCount} topics in ${course.code}`}
                        onClick={() => openPrintAllForCourse(course, false)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                      >
                        <Printer className="w-3.5 h-3.5 shrink-0" />
                        Print
                      </button>
                      <button
                        type="button"
                        title={`Download PDF of all ${tCount} full notes in ${course.code}`}
                        onClick={() => openPrintAllForCourse(course, true)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 hover:opacity-90 transition-opacity whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5 shrink-0" />
                        Download PDF
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {printCourseBundle && (
        <PrintableTopicNoteModal
          course={printCourseBundle.course}
          notes={printCourseBundle.notes}
          provisionalNote={printCourseBundle.provisionalNote}
          autoDownload={printCourseBundle.autoDownload}
          onClose={() => setPrintCourseBundle(null)}
        />
      )}
    </div>
  );
}
