import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  Circle,
  Clock,
  Download,
  Eye,
  EyeOff,
  FileText,
  FolderSync,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  Lightbulb,
  Printer,
  Sigma,
  Zap,
} from 'lucide-react';
import type { CurriculumTopic, TopicSlideRef } from '../data/curriculum';
import { getQuestionBankForCourse } from '../data/questionBank';
import {
  cacheDocumentOffline,
  getLocalPosition,
  getOfflineDocIds,
  removeDocumentOffline,
  type ReaderDocument,
} from '../lib/documentOrganizer';
import {
  fetchSlideTranscriptions,
  type TranscriptionMap,
} from '../lib/transcriptions';
import type { Course } from '../types/academic';
import { MathFormula, MathRichNotes, MathText } from './MathText';
import { PdfReader } from './PdfReader';
import {
  PrintableTopicNoteModal,
  curriculumTopicToPrintable,
} from './PrintableTopicNoteModal';
import { TopicQuestionsPanel } from './TopicQuestionsPanel';

interface TopicStudyViewProps {
  course: Course;
  topic: CurriculumTopic;
  allCourseTopics: CurriculumTopic[];
  transcriptions?: TranscriptionMap;
  completed: boolean;
  bookmarked: boolean;
  onBack: () => void;
  onSelectTopic: (topicId: string) => void;
  onToggleComplete: () => void;
  onToggleBookmark: () => void;
  onPractice: () => void;
  onSignInPrompt?: () => void;
}

const COVERAGE_META: Record<
  CurriculumTopic['coverageStatus'],
  { label: string; shortLabel: string; className: string; bannerBg: string }
> = {
  slides_complete: {
    label: 'Slides + Full Note',
    shortLabel: 'Has Slides',
    className:
      'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/70',
    bannerBg:
      'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200/80 dark:border-emerald-800/60 text-emerald-950 dark:text-emerald-100',
  },
  slides_partial_expanded: {
    label: 'Partial Slides · Expanded',
    shortLabel: 'Expanded',
    className:
      'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800/70',
    bannerBg:
      'bg-amber-50/60 dark:bg-amber-950/20 border-amber-200/80 dark:border-amber-800/60 text-amber-950 dark:text-amber-100',
  },
  full_note_generated: {
    label: 'Full Generated Note',
    shortLabel: 'Full Note',
    className:
      'bg-sky-50 dark:bg-sky-950/40 text-sky-800 dark:text-sky-300 border-sky-200 dark:border-sky-800/70',
    bannerBg:
      'bg-sky-50/60 dark:bg-sky-950/20 border-sky-200/80 dark:border-sky-800/60 text-sky-950 dark:text-sky-100',
  },
};

function makePdfDocFromRef(course: Course, topic: CurriculumTopic, ref: TopicSlideRef): ReaderDocument {
  const fileName = ref.filePath.split('/').pop() || `${ref.label}.pdf`;
  return {
    id: `topic-pdf:${ref.filePath}`,
    kind: 'pdf',
    university: course.institution || 'Obafemi Awolowo University',
    department: course.department || course.faculty || 'General',
    courseId: course.id,
    courseCode: course.code,
    courseTitle: course.title,
    topic: topic.title,
    title: ref.label,
    description: ref.summary,
    filePath: ref.filePath,
    originalFileName: decodeURIComponent(fileName),
    mimeType: 'application/pdf',
    fileSizeBytes: 0,
  };
}

export function TopicStudyView({
  course,
  topic,
  allCourseTopics,
  transcriptions: externalTranscriptions,
  completed,
  bookmarked,
  onBack,
  onSelectTopic,
  onToggleComplete,
  onToggleBookmark,
  onPractice,
  onSignInPrompt,
}: TopicStudyViewProps) {
  const [activeTab, setActiveTab] = useState<'note' | 'slides' | 'equations' | 'questions'>('note');
  const [selectedQuestionSubtopic, setSelectedQuestionSubtopic] = useState<string>('all');
  const [localTranscriptions, setLocalTranscriptions] = useState<TranscriptionMap>({});
  const [openPdfDoc, setOpenPdfDoc] = useState<ReaderDocument | null>(null);
  const [offlineIds, setOfflineIds] = useState<string[]>(() => getOfflineDocIds());
  const [shownPhotos, setShownPhotos] = useState<Record<string, boolean>>({});
  const [showPrintPreview, setShowPrintPreview] = useState(false);
  const [autoDownloadPdf, setAutoDownloadPdf] = useState(false);

  // Reset tab & open photo toggles when switching topics
  useEffect(() => {
    setActiveTab('note');
    setSelectedQuestionSubtopic('all');
    setOpenPdfDoc(null);
    setShownPhotos({});
    setShowPrintPreview(false);
    setAutoDownloadPdf(false);
  }, [topic.id]);

  // Fetch transcriptions on demand if parent didn't pass them
  useEffect(() => {
    if (externalTranscriptions && Object.keys(externalTranscriptions).length > 0) return;
    fetchSlideTranscriptions()
      .then((tMap) => setLocalTranscriptions(tMap))
      .catch(() => {});
  }, [externalTranscriptions]);

  const transcriptions =
    externalTranscriptions && Object.keys(externalTranscriptions).length > 0
      ? externalTranscriptions
      : localTranscriptions;

  const currentIdx = useMemo(
    () => allCourseTopics.findIndex((t) => t.id === topic.id),
    [allCourseTopics, topic.id]
  );
  const prevTopic = currentIdx > 0 ? allCourseTopics[currentIdx - 1] : null;
  const nextTopic =
    currentIdx >= 0 && currentIdx < allCourseTopics.length - 1
      ? allCourseTopics[currentIdx + 1]
      : null;

  const pdfRefs = useMemo(
    () => topic.slideRefs.filter((r) => r.kind === 'pdf'),
    [topic.slideRefs]
  );
  const imageRefs = useMemo(
    () => topic.slideRefs.filter((r) => r.kind === 'image_note'),
    [topic.slideRefs]
  );

  const topicQuestions = useMemo(() => {
    const bank = getQuestionBankForCourse(course.id);
    const titleLower = topic.title.toLowerCase().trim();
    return bank.filter(
      (q) => q.topicId === topic.id || (q.topicTitle || '').toLowerCase().trim() === titleLower
    );
  }, [course.id, topic.id, topic.title]);

  const topSubtopics = useMemo(() => {
    const map = new Map<string, number>();
    for (const q of topicQuestions) {
      const st = (q.subtopic || '').trim();
      if (st) map.set(st, (map.get(st) || 0) + 1);
    }
    return [...map.entries()].sort((a, b) => b[1] - a[1]);
  }, [topicQuestions]);

  const meta = COVERAGE_META[topic.coverageStatus];

  const handleToggleOffline = async (doc: ReaderDocument) => {
    if (offlineIds.includes(doc.id)) {
      await removeDocumentOffline(doc);
    } else {
      await cacheDocumentOffline(doc);
    }
    setOfflineIds(getOfflineDocIds());
  };

  // Embedded full PDF.js reader takeover for a topic slide
  if (openPdfDoc) {
    return (
      <PdfReader
        doc={openPdfDoc}
        initialPage={getLocalPosition(openPdfDoc.id)}
        initialAnnotation=""
        isOffline={offlineIds.includes(openPdfDoc.id)}
        onToggleOffline={handleToggleOffline}
        onSaveReaderState={async () => {}}
        onSignInPrompt={onSignInPrompt}
        onBack={() => setOpenPdfDoc(null)}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to {course.code} Topics
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setAutoDownloadPdf(false);
              setShowPrintPreview(true);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            Print
          </button>
          <button
            type="button"
            onClick={() => {
              setAutoDownloadPdf(true);
              setShowPrintPreview(true);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Download PDF
          </button>
          <button
            onClick={onToggleBookmark}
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
            onClick={onToggleComplete}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              completed
                ? 'bg-emerald-700 text-white'
                : 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 hover:opacity-90'
            }`}
          >
            {completed ? (
              <CheckCircle2 className="w-3.5 h-3.5" />
            ) : (
              <Circle className="w-3.5 h-3.5" />
            )}
            {completed ? 'Completed' : 'Mark Complete'}
          </button>
        </div>
      </div>

      {/* Topic Header */}
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-mono font-semibold text-slate-600 dark:text-slate-300">
            {course.code} · Topic {String(topic.orderIndex).padStart(2, '0')} of {allCourseTopics.length}
          </span>
          <span className="text-slate-300 dark:text-slate-700">•</span>
          <span className={`px-2 py-0.5 rounded-md border font-medium ${meta.className}`}>
            {meta.label}
          </span>
          <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 font-mono">
            <Clock className="w-3.5 h-3.5" />~{topic.estimatedMinutes} min
          </span>
          {topic.slideRefs.length > 0 && (
            <span className="text-slate-500 dark:text-slate-400 font-mono">
              {topic.slideRefs.length} mapped slide{topic.slideRefs.length === 1 ? '' : 's'}
            </span>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 leading-tight">
          {topic.title}
        </h1>

        <div className={`rounded-xl border px-4 py-3 text-xs leading-relaxed ${meta.bannerBg}`}>
          <span className="font-semibold">Coverage Note: </span>
          {topic.coverageNote}
          <span className="opacity-75"> · Provisional OAU 100-level outline (not an official syllabus).</span>
        </div>
      </header>

      {/* Mode Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('note')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors ${
            activeTab === 'note'
              ? 'bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          Full Study Note
        </button>

        <button
          onClick={() => setActiveTab('slides')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors ${
            activeTab === 'slides'
              ? 'bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          Topic Slides & Notes ({topic.slideRefs.length})
        </button>

        {topic.keyEquations.length > 0 && (
          <button
            onClick={() => setActiveTab('equations')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors ${
              activeTab === 'equations'
                ? 'bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <Sigma className="w-3.5 h-3.5" />
            Equations Sheet ({topic.keyEquations.length})
          </button>
        )}

        <button
          onClick={() => setActiveTab('questions')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors ${
            activeTab === 'questions'
              ? 'bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <HelpCircle className="w-3.5 h-3.5" />
          Topic Questions ({topicQuestions.length.toLocaleString()})
        </button>
      </div>

      {/* TAB 1: Full Study Note */}
      {activeTab === 'note' && (
        <div className="max-w-4xl space-y-6">
          {topic.objectives.length > 0 && (
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2.5">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Learning Objectives
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                {topic.objectives.map((obj, idx) => (
                  <li key={idx}>
                    <MathText text={obj} richInline />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Quick jump strip to mapped slides when present */}
          {topic.slideRefs.length > 0 && (
            <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold">
                  {topic.slideRefs.length} uploaded slide{topic.slideRefs.length === 1 ? '' : 's'}
                </span>{' '}
                mapped specifically to this topic
                {pdfRefs.length > 0 && imageRefs.length > 0
                  ? ` (${pdfRefs.length} PDF, ${imageRefs.length} digitized handwritten notes).`
                  : pdfRefs.length > 0
                    ? ` (${pdfRefs.length} PDF document${pdfRefs.length === 1 ? '' : 's'}).`
                    : ` (${imageRefs.length} digitized handwritten note${imageRefs.length === 1 ? '' : 's'}).`}
              </div>
              <button
                onClick={() => setActiveTab('slides')}
                className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline whitespace-nowrap"
              >
                Open Topic Slides →
              </button>
            </div>
          )}

          {/* Question Bank Coverage Overview */}
          {topicQuestions.length > 0 && (
            <section className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs text-slate-700 dark:text-slate-300">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {topicQuestions.length.toLocaleString()} practice questions
                  </span>{' '}
                  across {topSubtopics.length} subtopic{topSubtopics.length === 1 ? '' : 's'} are linked directly to this topic.
                </div>
                <button
                  onClick={() => {
                    setSelectedQuestionSubtopic('all');
                    setActiveTab('questions');
                  }}
                  className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline whitespace-nowrap"
                >
                  Browse All {topicQuestions.length} Questions →
                </button>
              </div>
              {topSubtopics.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {topSubtopics.map(([st, cnt]) => (
                    <button
                      key={st}
                      onClick={() => {
                        setSelectedQuestionSubtopic(st);
                        setActiveTab('questions');
                      }}
                      className="px-2 py-0.5 text-[11px] font-medium rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-amber-500 transition-colors"
                    >
                      {st} ({cnt})
                    </button>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Rich Full Textbook Markdown Note */}
          <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            <div className="px-5 sm:px-7 py-3 bg-slate-50/70 dark:bg-slate-950/40 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Full Study Note · {course.code} Topic {String(topic.orderIndex).padStart(2, '0')}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setAutoDownloadPdf(false);
                    setShowPrintPreview(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAutoDownloadPdf(true);
                    setShowPrintPreview(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download PDF
                </button>
              </div>
            </div>
            <div className="p-5 sm:p-7">
              <MathRichNotes text={topic.fullNoteMarkdown} />
            </div>
          </article>

          {/* Key Equations inline summary */}
          {topic.keyEquations.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Key Equations & Relations
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {topic.keyEquations.map((eq, i) => (
                  <div
                    key={i}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 overflow-x-auto"
                  >
                    <div className="text-xs text-slate-500 dark:text-slate-400">{eq.label}</div>
                    <div className="text-base text-slate-900 dark:text-slate-100 mt-1.5 py-0.5">
                      <MathFormula expression={eq.expression} />
                    </div>
                    {eq.note && (
                      <div className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                        <MathText text={eq.note} richInline />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Exam Tips */}
          {topic.examTips.length > 0 && (
            <section className="bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/60 rounded-xl p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-amber-950 dark:text-amber-200">
                <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                Exam Tips & Common Pitfalls
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-amber-950/90 dark:text-amber-100/90">
                {topic.examTips.map((tip, i) => (
                  <li key={i}>
                    <MathText text={tip} richInline />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}

      {/* TAB 2: Topic Slides & Digitized Notes */}
      {activeTab === 'slides' && (
        <div className="max-w-4xl space-y-5">
          {topic.slideRefs.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-3">
              <BookOpen className="w-7 h-7 text-sky-500 mx-auto" />
              <div className="space-y-1">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  No uploaded slide file for this topic
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  A complete university-grade study note with structured tables, equations, and exam tips has been provided under the Full Study Note tab.
                </p>
              </div>
              <button
                onClick={() => setActiveTab('note')}
                className="px-4 py-2 text-xs font-semibold bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90"
              >
                Read Full Study Note
              </button>
            </div>
          ) : (
            <>
              {pdfRefs.length > 0 && (
                <section className="space-y-3">
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                    PDF Lecture Slides ({pdfRefs.length})
                  </h2>
                  <div className="grid grid-cols-1 gap-3">
                    {pdfRefs.map((ref) => (
                      <div
                        key={ref.filePath}
                        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                              {ref.label}
                            </span>
                            {ref.isCrossFiled && (
                              <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md bg-violet-50 dark:bg-violet-950/40 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800/60">
                                <FolderSync className="w-3 h-3" />
                                Filed in {ref.sourceFolder}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                            <MathText text={ref.summary} richInline />
                          </p>
                          <p className="text-[11px] font-mono text-slate-400 truncate">
                            {ref.sourceFolder} / {decodeURIComponent(ref.filePath.split('/').pop() || '')}
                          </p>
                        </div>
                        <button
                          onClick={() => setOpenPdfDoc(makePdfDocFromRef(course, topic, ref))}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 shrink-0 whitespace-nowrap"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          Open PDF Reader
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {imageRefs.length > 0 && (
                <section className="space-y-3">
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    Digitized Handwritten & Image Slides ({imageRefs.length})
                  </h2>
                  <div className="space-y-4">
                    {imageRefs.map((ref) => {
                      const tr = transcriptions[ref.filePath];
                      const showPhoto = Boolean(shownPhotos[ref.filePath]);
                      return (
                        <div
                          key={ref.filePath}
                          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
                        >
                          <div className="px-4 py-3 bg-slate-50/70 dark:bg-slate-950/40 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                            <div className="min-w-0 space-y-0.5">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                                  {tr?.title || ref.label}
                                </span>
                                {ref.isCrossFiled && (
                                  <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md bg-violet-50 dark:bg-violet-950/40 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800/60">
                                    <FolderSync className="w-3 h-3" />
                                    From {ref.sourceFolder}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                <MathText text={ref.summary} richInline />
                              </p>
                            </div>
                            <button
                              onClick={() =>
                                setShownPhotos((prev) => ({
                                  ...prev,
                                  [ref.filePath]: !prev[ref.filePath],
                                }))
                              }
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 shrink-0 whitespace-nowrap"
                            >
                              {showPhoto ? (
                                <>
                                  <EyeOff className="w-3.5 h-3.5" />
                                  Hide Original Photo
                                </>
                              ) : (
                                <>
                                  <Eye className="w-3.5 h-3.5" />
                                  Show Original Photo
                                </>
                              )}
                            </button>
                          </div>

                          <div
                            className={`p-5 ${
                              showPhoto
                                ? 'grid grid-cols-1 lg:grid-cols-2 gap-5 items-start'
                                : ''
                            }`}
                          >
                            {showPhoto && (
                              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 overflow-hidden">
                                <img
                                  src={ref.filePath}
                                  alt={ref.label}
                                  className="w-full h-auto object-contain"
                                />
                              </div>
                            )}

                            <div className="min-w-0">
                              {tr?.markdown ? (
                                <MathRichNotes text={tr.markdown} />
                              ) : (
                                <div className="space-y-3">
                                  <p className="text-xs text-slate-500 dark:text-slate-400">
                                    Typeset text unavailable for this image — showing original photo below.
                                  </p>
                                  {!showPhoto && (
                                    <img
                                      src={ref.filePath}
                                      alt={ref.label}
                                      className="w-full max-w-xl h-auto rounded-lg border border-slate-200 dark:border-slate-800"
                                    />
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      )}

      {/* TAB 3: Dedicated Equations & Tips Sheet */}
      {activeTab === 'equations' && (
        <div className="max-w-4xl space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {topic.keyEquations.map((eq, i) => (
              <div
                key={i}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 overflow-x-auto"
              >
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">{eq.label}</div>
                <div className="text-lg text-slate-900 dark:text-slate-100 mt-2 py-1">
                  <MathFormula expression={eq.expression} />
                </div>
                {eq.note && (
                  <div className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed pt-2 border-t border-slate-100 dark:border-slate-800">
                    <MathText text={eq.note} richInline />
                  </div>
                )}
              </div>
            ))}
          </div>
          {topic.examTips.length > 0 && (
            <section className="bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/60 rounded-xl p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-amber-950 dark:text-amber-200">
                <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                Exam Tips
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-amber-950/90 dark:text-amber-100/90">
                {topic.examTips.map((tip, i) => (
                  <li key={i}>
                    <MathText text={tip} richInline />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}

      {/* TAB 4: Topic Questions Bank */}
      {activeTab === 'questions' && (
        <TopicQuestionsPanel
          courseCode={course.code}
          topicTitle={topic.title}
          questions={topicQuestions}
          initialSubtopic={selectedQuestionSubtopic}
          onPractice={onPractice}
        />
      )}

      {/* Footer Prev / Practice / Next Bar */}
      <footer className="max-w-4xl pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {prevTopic ? (
            <button
              onClick={() => onSelectTopic(prevTopic.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 max-w-[230px]"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {String(prevTopic.orderIndex).padStart(2, '0')}. {prevTopic.title}
              </span>
            </button>
          ) : (
            <span className="text-xs text-slate-400">Start of syllabus</span>
          )}
        </div>

        <button
          onClick={onPractice}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90"
        >
          <Zap className="w-3.5 h-3.5" />
          Practice {course.code}
        </button>

        <div className="flex items-center justify-end gap-2">
          {nextTopic ? (
            <button
              onClick={() => onSelectTopic(nextTopic.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 max-w-[230px]"
            >
              <span className="truncate">
                {String(nextTopic.orderIndex).padStart(2, '0')}. {nextTopic.title}
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          ) : (
            <span className="text-xs text-slate-400">End of syllabus</span>
          )}
        </div>
      </footer>

      {showPrintPreview && (
        <PrintableTopicNoteModal
          course={course}
          note={curriculumTopicToPrintable(topic, allCourseTopics.length)}
          autoDownload={autoDownloadPdf}
          onClose={() => {
            setShowPrintPreview(false);
            setAutoDownloadPdf(false);
          }}
        />
      )}
    </div>
  );
}
