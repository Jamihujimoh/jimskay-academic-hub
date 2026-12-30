import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Download, Loader2, Printer, X } from 'lucide-react';
import type { CurriculumTopic } from '../data/curriculum';
import { downloadElementAsPdf } from '../lib/exportPdf';
import type { Course, Topic } from '../types/academic';
import { MathFormula, MathRichNotes, MathText } from './MathText';

export interface PrintableFormula {
  label: string;
  expression: string;
  note?: string;
}

export interface PrintableWorkedExample {
  problem: string;
  solution: string;
}

export interface PrintableSlideRef {
  label: string;
  sourceFolder?: string;
  kind: 'pdf' | 'image_note';
}

export interface PrintableTopicNote {
  orderIndex: number;
  totalTopics?: number;
  title: string;
  subtopic?: string;
  estimatedMinutes?: number;
  coverageLabel?: string;
  verificationNote?: string;
  introduction?: string;
  objectives: string[];
  prerequisites?: string;
  markdownBody?: string;
  keyDefinitions: string[];
  formulas: PrintableFormula[];
  workedExamples: PrintableWorkedExample[];
  applications?: string;
  examTips: string[];
  examTipsTitle?: string;
  summary?: string;
  quickRevision?: string;
  slideRefs: PrintableSlideRef[];
}

export function curriculumTopicToPrintable(
  topic: CurriculumTopic,
  totalTopics?: number
): PrintableTopicNote {
  const coverageLabel =
    topic.coverageStatus === 'slides_complete'
      ? 'Slides + Full Study Note'
      : topic.coverageStatus === 'slides_partial_expanded'
        ? 'Partial Slides · Expanded Note'
        : 'Full Generated Study Note';

  return {
    orderIndex: topic.orderIndex,
    totalTopics,
    title: topic.title,
    estimatedMinutes: topic.estimatedMinutes,
    coverageLabel,
    verificationNote: topic.coverageNote,
    objectives: topic.objectives || [],
    markdownBody: topic.fullNoteMarkdown || '',
    keyDefinitions: [],
    formulas: (topic.keyEquations || []).map((eq) => ({
      label: eq.label,
      expression: eq.expression,
      note: eq.note,
    })),
    workedExamples: [],
    examTips: topic.examTips || [],
    examTipsTitle: 'Exam Tips & Common Pitfalls',
    slideRefs: (topic.slideRefs || []).map((r) => ({
      label: r.label,
      sourceFolder: r.sourceFolder,
      kind: r.kind,
    })),
  };
}

export function lessonTopicToPrintable(
  topic: Topic,
  totalTopics?: number
): PrintableTopicNote {
  return {
    orderIndex: topic.orderIndex,
    totalTopics,
    title: topic.title,
    subtopic: topic.subtopic,
    estimatedMinutes: topic.estimatedMinutes,
    verificationNote: topic.verificationNote,
    introduction: topic.introduction,
    objectives: topic.objectives || [],
    prerequisites: topic.prerequisites,
    markdownBody: topic.notes || '',
    keyDefinitions: topic.keyDefinitions || [],
    formulas: (topic.formulas || []).map((f) => ({
      label: f.label,
      expression: f.expression,
      note: f.meaning,
    })),
    workedExamples: topic.workedExamples || [],
    applications: topic.applications,
    examTips: topic.commonMistakes || [],
    examTipsTitle: 'Common Mistakes & Misconceptions',
    summary: topic.summary,
    quickRevision: topic.quickRevision,
    slideRefs: [],
  };
}

interface PrintableTopicNoteModalProps {
  course: Course;
  /** Single topic note mode */
  note?: PrintableTopicNote;
  /** Full course handbook mode (all topics combined into one PDF) */
  notes?: PrintableTopicNote[];
  /** Optional subtitle/disclaimer shown on full-course cover page */
  provisionalNote?: string;
  /** If true, immediately starts generating and downloading the PDF when opened */
  autoDownload?: boolean;
  onClose: () => void;
}

function sanitizeFileName(raw: string): string {
  return raw
    .replace(/[\\/:*?"<>|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 120);
}

interface TopicSectionBodyProps {
  course: Course;
  note: PrintableTopicNote;
  isCompact: boolean;
  showObjectives: boolean;
  showEquations: boolean;
  showExamples: boolean;
  showTips: boolean;
  showSummary: boolean;
  isMultiTopic: boolean;
  printedDate: string;
}

function TopicSectionBody({
  course,
  note,
  isCompact,
  showObjectives,
  showEquations,
  showExamples,
  showTips,
  showSummary,
  isMultiTopic,
  printedDate,
}: TopicSectionBodyProps) {
  const hasObjectives = note.objectives.length > 0;
  const hasEquations = note.formulas.length > 0;
  const hasExamples = note.workedExamples.length > 0;
  const hasTips = note.examTips.length > 0;
  const hasSummary = Boolean(note.summary || note.quickRevision);

  let sectionNum = 0;
  const nextSection = () => ++sectionNum;

  return (
    <div className="print-chapter">
      {/* Topic Title Header */}
      <header
        className={`print-avoid-break ${isCompact ? 'mb-5 pb-4' : 'mb-6 pb-4'} border-b border-slate-200`}
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono uppercase tracking-wider text-slate-600">
          <span>{course.code}</span>
          <span>·</span>
          <span>
            Topic {String(note.orderIndex).padStart(2, '0')}
            {note.totalTopics ? ` of ${note.totalTopics}` : ''}
          </span>
          {note.estimatedMinutes ? (
            <>
              <span>·</span>
              <span>~{note.estimatedMinutes} min read</span>
            </>
          ) : null}
          {note.coverageLabel && (
            <>
              <span>·</span>
              <span>{note.coverageLabel}</span>
            </>
          )}
        </div>

        <h1
          className={`font-bold text-slate-950 tracking-tight leading-tight mt-2 ${
            isCompact ? 'text-2xl' : 'text-[26px] sm:text-[28px]'
          }`}
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {note.title}
        </h1>

        <p className="text-xs font-medium text-slate-600 mt-1.5">
          {course.title}
          {note.subtopic ? ` — ${note.subtopic}` : ''}
        </p>

        {note.verificationNote && (
          <p className="text-[11px] italic text-slate-500 mt-2 leading-relaxed">
            Note: {note.verificationNote}
          </p>
        )}
      </header>

      {/* Body Content */}
      <div className={isCompact ? 'space-y-5' : 'space-y-6'}>
        {/* Introduction */}
        {note.introduction && (
          <section className="space-y-2">
            <h2 className="print-section-heading">
              {nextSection()}. Introduction
            </h2>
            <p className="leading-relaxed text-slate-800">
              <MathText text={note.introduction} richInline />
            </p>
          </section>
        )}

        {/* Learning Objectives */}
        {showObjectives && hasObjectives && (
          <section className="print-avoid-break rounded-lg border border-slate-300 bg-slate-50 px-5 py-4 space-y-2.5">
            <h2 className="text-xs font-bold uppercase tracking-[0.08em] text-slate-900">
              {nextSection()}. Learning Objectives
            </h2>
            <ol className="list-decimal pl-5 space-y-1.5 text-slate-800 leading-relaxed">
              {note.objectives.map((obj, idx) => (
                <li key={idx}>
                  <MathText text={obj} richInline />
                </li>
              ))}
            </ol>
            {note.prerequisites && (
              <p className="text-[11px] text-slate-600 pt-2 border-t border-slate-200">
                <span className="font-semibold text-slate-800">Prerequisites: </span>
                <MathText text={note.prerequisites} richInline />
              </p>
            )}
          </section>
        )}

        {/* Main Rich Note Body */}
        {note.markdownBody && note.markdownBody.trim().length > 0 && (
          <section className="space-y-3">
            <h2 className="print-section-heading">
              {nextSection()}. Detailed Study Notes
            </h2>
            <div className="print-rich-notes">
              <MathRichNotes text={note.markdownBody} />
            </div>
          </section>
        )}

        {/* Key Definitions */}
        {note.keyDefinitions.length > 0 && (
          <section className="space-y-2.5">
            <h2 className="print-section-heading">
              {nextSection()}. Definitions & Key Concepts
            </h2>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {note.keyDefinitions.map((def, i) => (
                <p key={i} className="print-avoid-break py-2.5 text-slate-800 leading-relaxed">
                  <MathText text={def} richInline />
                </p>
              ))}
            </div>
          </section>
        )}

        {/* Key Equations & Formulas */}
        {showEquations && hasEquations && (
          <section className="space-y-3">
            <h2 className="print-section-heading">
              {nextSection()}. Key Equations & Formula Reference
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {note.formulas.map((f, i) => (
                <div
                  key={i}
                  className="print-avoid-break rounded-lg border border-slate-300 bg-slate-50/70 p-3.5"
                >
                  <div className="text-[11px] font-mono font-semibold text-slate-600 uppercase tracking-wide">
                    {f.label}
                  </div>
                  <div className="text-[15px] text-slate-950 mt-1.5 py-0.5">
                    <MathFormula expression={f.expression} />
                  </div>
                  {f.note && (
                    <div className="text-[11px] text-slate-600 mt-1.5 pt-1.5 border-t border-slate-200 leading-relaxed">
                      <MathText text={f.note} richInline />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Worked Examples */}
        {showExamples && hasExamples && (
          <section className="space-y-3">
            <h2 className="print-section-heading">
              {nextSection()}. Step-by-Step Worked Examples
            </h2>
            <div className="space-y-3.5">
              {note.workedExamples.map((ex, i) => (
                <div
                  key={i}
                  className="print-avoid-break rounded-lg border border-slate-300 overflow-hidden"
                >
                  <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 leading-relaxed text-slate-900">
                    <span className="font-bold">Example {i + 1}: </span>
                    <MathText text={ex.problem} richInline />
                  </div>
                  <div className="px-4 py-3 bg-white leading-relaxed text-slate-800">
                    <span className="font-semibold text-slate-950">Solution: </span>
                    <MathText text={ex.solution} richInline />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Practical Applications */}
        {note.applications && (
          <section className="print-avoid-break space-y-2">
            <h2 className="print-section-heading">
              {nextSection()}. Practical Applications
            </h2>
            <p className="leading-relaxed text-slate-800">
              <MathText text={note.applications} richInline />
            </p>
          </section>
        )}

        {/* Exam Tips & Common Pitfalls */}
        {showTips && hasTips && (
          <section className="print-avoid-break rounded-lg border border-amber-300 bg-amber-50/80 px-5 py-4 space-y-2.5">
            <h2 className="text-xs font-bold uppercase tracking-[0.08em] text-amber-950">
              {nextSection()}. {note.examTipsTitle || 'Exam Tips & Common Pitfalls'}
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-800 leading-relaxed">
              {note.examTips.map((tip, i) => (
                <li key={i}>
                  <MathText text={tip} richInline />
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Summary & Quick Revision */}
        {showSummary && hasSummary && (
          <section className="print-avoid-break rounded-lg border border-slate-300 bg-slate-50 px-5 py-4 space-y-2.5">
            <h2 className="text-xs font-bold uppercase tracking-[0.08em] text-slate-900">
              {nextSection()}. Summary & Quick Revision
            </h2>
            {note.summary && (
              <p className="text-slate-800 leading-relaxed">
                <MathText text={note.summary} richInline />
              </p>
            )}
            {note.quickRevision && (
              <div className="text-xs text-slate-700 pt-2 border-t border-slate-200 leading-relaxed">
                <span className="font-semibold text-slate-900">Quick Revision: </span>
                <MathText text={note.quickRevision} richInline />
              </div>
            )}
          </section>
        )}

        {/* Reference Slides List */}
        {note.slideRefs.length > 0 && (
          <section className="print-avoid-break pt-3 border-t border-slate-200 space-y-1.5">
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
              Mapped Lecture Reference Files ({note.slideRefs.length})
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-[11px] text-slate-600">
              {note.slideRefs.map((ref, idx) => (
                <li key={idx} className="truncate">
                  • {ref.label}
                  {ref.kind === 'image_note' ? ' (handwritten note)' : ''}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* Topic Footer */}
      <footer className="print-avoid-break mt-8 pt-2.5 border-t border-slate-300 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-slate-500">
        <span>
          Jimskay Academic Hub · {course.code} — Topic {String(note.orderIndex).padStart(2, '0')}
          {note.totalTopics ? ` of ${note.totalTopics}` : ''}
        </span>
        <span>
          {isMultiTopic
            ? `Complete Course Handbook · ${printedDate}`
            : `Printed ${printedDate} · Verify against official lecturer notes`}
        </span>
      </footer>
    </div>
  );
}

export function PrintableTopicNoteModal({
  course,
  note,
  notes,
  provisionalNote,
  autoDownload = false,
  onClose,
}: PrintableTopicNoteModalProps) {
  const allNotes = useMemo(() => {
    if (notes && notes.length > 0) return notes;
    if (note) return [note];
    return [];
  }, [note, notes]);

  const isMultiTopic = allNotes.length > 1;

  const [showHeader, setShowHeader] = useState(true);
  const [showCoverToc, setShowCoverToc] = useState(true);
  const [pageBreakPerTopic, setPageBreakPerTopic] = useState(true);
  const [showObjectives, setShowObjectives] = useState(true);
  const [showEquations, setShowEquations] = useState(true);
  const [showExamples, setShowExamples] = useState(true);
  const [showTips, setShowTips] = useState(true);
  const [showSummary, setShowSummary] = useState(true);
  const [density, setDensity] = useState<'compact' | 'standard'>(
    isMultiTopic ? 'compact' : 'standard'
  );
  const [logoFailed, setLogoFailed] = useState(false);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [pdfProgress, setPdfProgress] = useState<{ label: string; percent: number } | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const sheetRef = useRef<HTMLElement | null>(null);
  const autoDownloadedRef = useRef(false);

  const printedDate = useMemo(
    () =>
      new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    []
  );

  const totalEstimatedMinutes = useMemo(
    () => allNotes.reduce((sum, n) => sum + (n.estimatedMinutes || 0), 0),
    [allNotes]
  );

  const hasObjectives = useMemo(() => allNotes.some((n) => n.objectives.length > 0), [allNotes]);
  const hasEquations = useMemo(() => allNotes.some((n) => n.formulas.length > 0), [allNotes]);
  const hasExamples = useMemo(() => allNotes.some((n) => n.workedExamples.length > 0), [allNotes]);
  const hasTips = useMemo(() => allNotes.some((n) => n.examTips.length > 0), [allNotes]);
  const hasSummary = useMemo(
    () => allNotes.some((n) => Boolean(n.summary || n.quickRevision)),
    [allNotes]
  );

  // Close on Escape and lock background body scroll while modal is open
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.classList.remove('printing-topic-note');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const handlePrint = () => {
    const previousTitle = document.title;
    const targetName = isMultiTopic
      ? `${course.code} - Complete Course Notes (${allNotes.length} Topics)`
      : `${course.code} - Topic ${String(allNotes[0]?.orderIndex ?? 1).padStart(2, '0')} - ${allNotes[0]?.title ?? 'Note'}`;

    document.title = sanitizeFileName(targetName);
    document.body.classList.add('printing-topic-note');

    let cleaned = false;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      document.body.classList.remove('printing-topic-note');
      document.title = previousTitle;
      window.removeEventListener('afterprint', cleanup);
    };

    window.addEventListener('afterprint', cleanup);

    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        window.print();
        window.setTimeout(cleanup, 1200);
      }, isMultiTopic ? 120 : 60);
    });
  };

  const handleDownloadPdf = async () => {
    const targetEl = sheetRef.current;
    if (!targetEl || isDownloadingPdf) return;
    setPdfError(null);
    setIsDownloadingPdf(true);
    setPdfProgress({ label: 'Preparing PDF…', percent: 3 });

    const baseName = isMultiTopic
      ? `${course.code} - Complete Course Notes (${allNotes.length} Topics)`
      : `${course.code} - Topic ${String(allNotes[0]?.orderIndex ?? 1).padStart(2, '0')} - ${allNotes[0]?.title ?? 'Note'}`;

    try {
      await downloadElementAsPdf({
        element: targetEl,
        fileName: `${sanitizeFileName(baseName)}.pdf`,
        headerLeft: `${course.code} · ${course.title}`,
        footerLeft: isMultiTopic
          ? `${course.code} Complete Course Handbook (${allNotes.length} Topics)`
          : `${course.code} · Topic ${String(allNotes[0]?.orderIndex ?? 1).padStart(2, '0')}: ${allNotes[0]?.title ?? ''}`,
        hasCoverPage: isMultiTopic && showCoverToc,
        pageBreakPerTopic: isMultiTopic ? pageBreakPerTopic : true,
        onProgress: (label, percent) => setPdfProgress({ label, percent }),
      });
      window.setTimeout(() => setPdfProgress(null), 1200);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to generate PDF.';
      setPdfError(`PDF download failed (${msg}). You can still click Print and choose "Save as PDF".`);
      setPdfProgress(null);
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  // Automatically start PDF download when opened via a direct "Download PDF" button
  useEffect(() => {
    if (!autoDownload || autoDownloadedRef.current || allNotes.length === 0) return;
    autoDownloadedRef.current = true;
    const timer = window.setTimeout(() => {
      void handleDownloadPdf();
    }, 180);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoDownload, allNotes.length]);

  if (allNotes.length === 0) return null;

  const isCompact = density === 'compact';
  const totalHoursLabel =
    totalEstimatedMinutes >= 60
      ? `${Math.floor(totalEstimatedMinutes / 60)} hr ${totalEstimatedMinutes % 60 ? `${totalEstimatedMinutes % 60} min` : ''}`.trim()
      : `${totalEstimatedMinutes} min`;

  const ToggleChip = ({
    active,
    label,
    onClick,
  }: {
    active: boolean;
    label: string;
    onClick: () => void;
  }) => (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded-md border transition-colors whitespace-nowrap ${
        active
          ? 'bg-slate-900 text-white border-slate-900 dark:bg-amber-500 dark:text-slate-950 dark:border-amber-500'
          : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
      }`}
    >
      {active && <Check className="w-3 h-3" />}
      {label}
    </button>
  );

  const modalContent = (
    <div
      className="print-topic-portal fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={
        isMultiTopic
          ? `Print preview for all ${allNotes.length} topics in ${course.code}`
          : `Print preview for ${course.code} ${allNotes[0].title}`
      }
    >
      {/* Screen-only toolbar */}
      <div className="no-print shrink-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 py-3">
        <div className="max-w-5xl mx-auto flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {isMultiTopic
                  ? `Print Preview · Complete Course Handbook (${allNotes.length} Topics)`
                  : 'Print Preview · A4 PDF Handout'}
              </div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                {isMultiTopic
                  ? `${course.code} — ${course.title} (All ${allNotes.length} Topics)`
                  : `${course.code} — Topic ${String(allNotes[0].orderIndex).padStart(2, '0')}: ${allNotes[0].title}`}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrint}
                disabled={isDownloadingPdf}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap disabled:opacity-50"
              >
                <Printer className="w-3.5 h-3.5" />
                Print
              </button>
              <button
                type="button"
                onClick={() => void handleDownloadPdf()}
                disabled={isDownloadingPdf}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap disabled:opacity-70"
              >
                {isDownloadingPdf ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    {pdfProgress?.percent ? `Generating ${pdfProgress.percent}%` : 'Generating…'}
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" />
                    {isMultiTopic ? 'Download All PDF' : 'Download PDF'}
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close print preview"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] text-slate-500 dark:text-slate-400 mr-1">Include:</span>
              {isMultiTopic ? (
                <>
                  <ToggleChip
                    active={showCoverToc}
                    label="Cover & TOC"
                    onClick={() => setShowCoverToc((v) => !v)}
                  />
                  <ToggleChip
                    active={pageBreakPerTopic}
                    label="New Page / Topic"
                    onClick={() => setPageBreakPerTopic((v) => !v)}
                  />
                </>
              ) : (
                <ToggleChip
                  active={showHeader}
                  label="OAU Header"
                  onClick={() => setShowHeader((v) => !v)}
                />
              )}
              {hasObjectives && (
                <ToggleChip
                  active={showObjectives}
                  label="Objectives"
                  onClick={() => setShowObjectives((v) => !v)}
                />
              )}
              {hasEquations && (
                <ToggleChip
                  active={showEquations}
                  label="Key Equations"
                  onClick={() => setShowEquations((v) => !v)}
                />
              )}
              {hasExamples && (
                <ToggleChip
                  active={showExamples}
                  label="Worked Examples"
                  onClick={() => setShowExamples((v) => !v)}
                />
              )}
              {hasTips && (
                <ToggleChip
                  active={showTips}
                  label="Tips & Pitfalls"
                  onClick={() => setShowTips((v) => !v)}
                />
              )}
              {hasSummary && (
                <ToggleChip
                  active={showSummary}
                  label="Summary"
                  onClick={() => setShowSummary((v) => !v)}
                />
              )}
            </div>

            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-md">
              <button
                type="button"
                onClick={() => setDensity('compact')}
                className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors ${
                  isCompact
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                Compact
              </button>
              <button
                type="button"
                onClick={() => setDensity('standard')}
                className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors ${
                  !isCompact
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                Standard
              </button>
            </div>
          </div>

          {pdfProgress && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-300">
                <span>{pdfProgress.label}</span>
                <span className="font-mono tabular-nums">{pdfProgress.percent}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-slate-900 dark:bg-amber-500 transition-all duration-200"
                  style={{ width: `${pdfProgress.percent}%` }}
                />
              </div>
            </div>
          )}

          {pdfError && (
            <p className="text-[11px] text-rose-700 dark:text-rose-400">
              {pdfError}
            </p>
          )}

          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Click <strong className="text-slate-700 dark:text-slate-300">Download PDF</strong> to save the file directly to your device, or{' '}
            <strong className="text-slate-700 dark:text-slate-300">Print</strong> to send it to a printer or use your browser's vector Save as PDF.
          </p>
        </div>
      </div>

      {/* Scrollable A4 preview canvas */}
      <div className="print-topic-scroll flex-1 overflow-y-auto px-3 sm:px-6 py-6 sm:py-8">
        <article
          ref={sheetRef}
          className={`print-topic-sheet bg-white text-slate-900 mx-auto max-w-[210mm] min-h-[297mm] shadow-2xl border border-slate-300/80 px-7 py-9 sm:px-14 sm:py-12 ${
            isCompact ? 'print-density-compact text-[13px]' : 'text-[14px]'
          }`}
        >
          {/* FULL COURSE COVER PAGE + TABLE OF CONTENTS */}
          {isMultiTopic && showCoverToc && (
            <section className="print-cover-page pb-8 mb-8 border-b-2 border-slate-900">
              <div className="flex items-start justify-between gap-4 pb-5 border-b-2 border-slate-900">
                <div className="flex items-center gap-3.5 min-w-0">
                  {!logoFailed && (
                    <img
                      src="/oau-logo.png"
                      alt="Institution emblem"
                      onError={() => setLogoFailed(true)}
                      className="w-14 h-14 object-contain shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="text-xs font-bold uppercase tracking-[0.14em] text-slate-900">
                      {course.institution || 'Obafemi Awolowo University'}
                    </div>
                    <div className="text-xs font-medium text-slate-600 mt-0.5">
                      Jimskay Academic Hub · Complete Course Study Handbook
                    </div>
                    {(course.faculty || course.department) && (
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {[course.faculty, course.department].filter(Boolean).join(' · ')}
                      </div>
                    )}
                  </div>
                </div>
                <div className="text-right font-mono text-[11px] text-slate-600 shrink-0">
                  <div>{course.level}</div>
                  {course.semester && <div>{course.semester} Semester</div>}
                  {course.units ? <div>{course.units} Credit Units</div> : null}
                </div>
              </div>
              <div className="h-[2px] border-b border-slate-400 mb-8" />

              <div className="space-y-3 mb-8">
                <div className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-slate-600">
                  {course.code} · Complete Full-Note Compilation
                </div>
                <h1
                  className="text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight leading-tight"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {course.title}
                </h1>
                {course.description && (
                  <p className="text-sm text-slate-700 leading-relaxed max-w-2xl">
                    {course.description}
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 text-xs font-mono text-slate-600">
                  <span>{allNotes.length} Topics Included</span>
                  {totalEstimatedMinutes > 0 && (
                    <>
                      <span>·</span>
                      <span>~{totalHoursLabel} Estimated Reading</span>
                    </>
                  )}
                  <span>·</span>
                  <span>Compiled {printedDate}</span>
                </div>
              </div>

              {/* Table of Contents */}
              <div className="rounded-lg border border-slate-300 bg-slate-50/70 p-5 space-y-3">
                <div className="text-xs font-bold uppercase tracking-[0.1em] text-slate-900 pb-2 border-b border-slate-300">
                  Table of Contents
                </div>
                <ol className="divide-y divide-slate-200/80 text-xs">
                  {allNotes.map((item) => (
                    <li
                      key={`${item.orderIndex}-${item.title}`}
                      className="py-2 flex items-baseline justify-between gap-4"
                    >
                      <div className="flex items-baseline gap-2.5 min-w-0">
                        <span className="font-mono font-semibold text-slate-500 w-6 shrink-0">
                          {String(item.orderIndex).padStart(2, '0')}
                        </span>
                        <span className="font-medium text-slate-900 leading-snug">
                          {item.title}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-slate-500 shrink-0 whitespace-nowrap">
                        {item.estimatedMinutes ? `~${item.estimatedMinutes} min` : 'Full Note'}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <p className="text-[11px] italic text-slate-500 mt-6 leading-relaxed">
                {provisionalNote ||
                  'This compiled study handbook is intended for revision and exam preparation. Always verify definitions, formulas, and scope against your official lecturer notes and departmental handbook.'}
              </p>
            </section>
          )}

          {/* SINGLE TOPIC MASTHEAD */}
          {!isMultiTopic && showHeader && (
            <div className="print-avoid-break mb-6">
              <div className="flex items-start justify-between gap-4 pb-4 border-b-2 border-slate-900">
                <div className="flex items-center gap-3.5 min-w-0">
                  {!logoFailed && (
                    <img
                      src="/oau-logo.png"
                      alt="Institution emblem"
                      onError={() => setLogoFailed(true)}
                      className="w-12 h-12 object-contain shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="text-xs font-bold uppercase tracking-[0.12em] text-slate-900">
                      {course.institution || 'Obafemi Awolowo University'}
                    </div>
                    <div className="text-[11px] font-medium text-slate-600 mt-0.5">
                      Jimskay Academic Hub · Official Revision Handout
                    </div>
                    {(course.faculty || course.department) && (
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {[course.faculty, course.department].filter(Boolean).join(' · ')}
                      </div>
                    )}
                  </div>
                </div>

                <div className="text-right shrink-0 font-mono text-[11px] text-slate-700 leading-snug">
                  <div className="text-sm font-bold text-slate-900">{course.code}</div>
                  <div>
                    {course.level}
                    {course.semester ? ` · ${course.semester}` : ''}
                  </div>
                  {course.units ? <div>{course.units} Credit Units</div> : null}
                </div>
              </div>
              <div className="h-[2px] border-b border-slate-400" />
            </div>
          )}

          {/* TOPICS CONTENT */}
          <div className={isMultiTopic ? 'space-y-12' : ''}>
            {allNotes.map((topicNote, idx) => (
              <div
                key={`${topicNote.orderIndex}-${topicNote.title}`}
                className={
                  isMultiTopic && pageBreakPerTopic && (idx > 0 || showCoverToc)
                    ? 'print-page-break-before pt-8 border-t-2 border-dashed border-slate-300'
                    : isMultiTopic && idx > 0
                      ? 'pt-10 border-t-2 border-slate-300'
                      : ''
                }
              >
                <TopicSectionBody
                  course={course}
                  note={topicNote}
                  isCompact={isCompact}
                  showObjectives={showObjectives}
                  showEquations={showEquations}
                  showExamples={showExamples}
                  showTips={showTips}
                  showSummary={showSummary}
                  isMultiTopic={isMultiTopic}
                  printedDate={printedDate}
                />
              </div>
            ))}
          </div>
        </article>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
