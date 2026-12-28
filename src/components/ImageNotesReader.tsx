import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  HardDriveDownload,
  Image as ImageIcon,
  LayoutGrid,
  Loader2,
  Maximize2,
  Minimize2,
  Moon,
  MoreVertical,
  PanelRightClose,
  PanelRightOpen,
  Printer,
  RefreshCw,
  RotateCcw,
  RotateCw,
  StickyNote,
  Sun,
  Trash2,
  WifiOff,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { formatBytes } from '../lib/platformConfig';
import {
  getLocalNote,
  getLocalPosition,
  getPageBookmarks,
  recordRecentDoc,
  setLocalNote,
  setLocalPosition,
  togglePageBookmark,
  type ReaderDocument,
  type ReaderImageItem,
} from '../lib/documentOrganizer';
import {
  convertSlideToTypeset,
  fetchSlideTranscriptions,
  type SlideTranscription,
  type TranscriptionMap,
} from '../lib/transcriptions';
import { useAuth } from '../context/AuthContext';
import { MathFormula, MathRichNotes, MathText } from './MathText';

type ReaderViewMode = 'typeset' | 'split' | 'photo' | 'book';

interface ImageNotesReaderProps {
  doc: ReaderDocument;
  initialPage?: number;
  initialAnnotation?: string;
  initialViewMode?: ReaderViewMode;
  transcriptions?: TranscriptionMap;
  onTranscriptionUpdated?: (t: SlideTranscription) => void;
  isOffline: boolean;
  onToggleOffline: (doc: ReaderDocument) => Promise<void>;
  onSaveReaderState: (page: number, annotation: string) => Promise<void>;
  onSignInPrompt?: () => void;
  onBack: () => void;
}

export function ImageNotesReader({
  doc,
  initialPage,
  initialAnnotation,
  initialViewMode,
  transcriptions: externalTranscriptions,
  onTranscriptionUpdated,
  isOffline,
  onToggleOffline,
  onSaveReaderState,
  onSignInPrompt,
  onBack,
}: ImageNotesReaderProps) {
  const { user, getIdToken } = useAuth();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; origX: number; origY: number } | null>(null);
  const lastTapRef = useRef<number>(0);

  const items: ReaderImageItem[] = useMemo(() => {
    if (doc.kind === 'image_sequence' && doc.images && doc.images.length > 0) {
      return doc.images;
    }
    return [
      {
        id: doc.id,
        title: doc.title,
        originalFileName: doc.originalFileName,
        filePath: doc.filePath,
        fileSizeBytes: doc.fileSizeBytes,
        mimeType: doc.mimeType,
      },
    ];
  }, [doc]);

  const total = items.length;
  const [index, setIndex] = useState(() => {
    const saved = initialPage || getLocalPosition(doc.id);
    return Math.max(0, Math.min(total - 1, saved - 1));
  });
  const [localTranscriptions, setLocalTranscriptions] = useState<TranscriptionMap>(
    () => externalTranscriptions || {}
  );
  const [viewMode, setViewMode] = useState<ReaderViewMode>(() => {
    if (initialViewMode) return initialViewMode;
    if (typeof window !== 'undefined' && window.innerWidth >= 1024) return 'split';
    return 'typeset';
  });
  const [converting, setConverting] = useState(false);
  const [convertError, setConvertError] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [rotation, setRotation] = useState(0);
  const [fitMode, setFitMode] = useState<'screen' | 'width'>('screen');
  const [nightMode, setNightMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [cssFullscreenFallback, setCssFullscreenFallback] = useState(false);
  const [showStrip, setShowStrip] = useState(total > 1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [offlineBusy, setOfflineBusy] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const [bookmarks, setBookmarks] = useState<number[]>(() => getPageBookmarks(doc.id));
  const [annotation, setAnnotation] = useState(() => initialAnnotation || getLocalNote(doc.id));
  const [notePreview, setNotePreview] = useState(false);
  const [savingNote, setSavingNote] = useState(false);
  const [noteSavedToast, setNoteSavedToast] = useState(false);

  // Sync external transcriptions or fetch once on mount
  useEffect(() => {
    if (externalTranscriptions && Object.keys(externalTranscriptions).length > 0) {
      setLocalTranscriptions(externalTranscriptions);
      return;
    }
    let mounted = true;
    void fetchSlideTranscriptions().then((map) => {
      if (mounted) setLocalTranscriptions(map);
    });
    return () => {
      mounted = false;
    };
  }, [externalTranscriptions]);

  const currentItem = items[index] || items[0];
  const currentPageNum = index + 1;
  const currentBookmarked = bookmarks.includes(currentPageNum);
  const fullViewActive = isFullscreen || cssFullscreenFallback;
  const currentTranscription = localTranscriptions[currentItem.filePath];

  const digitizedCount = useMemo(
    () => items.filter((it) => Boolean(localTranscriptions[it.filePath]?.markdown)).length,
    [items, localTranscriptions]
  );

  const goToIndex = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(total - 1, next));
      setIndex(clamped);
      setZoom(1);
      setPan({ x: 0, y: 0 });
      setRotation(0);
      setConvertError(null);
    },
    [total]
  );

  // Save reading position & recently opened list
  useEffect(() => {
    setLocalPosition(doc.id, currentPageNum);
    recordRecentDoc({
      docId: doc.id,
      title: doc.title,
      courseCode: doc.courseCode,
      topic: doc.topic,
      kind: doc.kind,
      lastPage: currentPageNum,
      totalPages: total,
    });
  }, [doc, currentPageNum, total]);

  // Debounced cloud sync
  useEffect(() => {
    const t = setTimeout(() => {
      void onSaveReaderState(currentPageNum, annotation);
    }, 2000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPageNum]);

  // Auto-scroll thumbnail strip to active item
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const activeEl = strip.querySelector(`[data-thumb-idx="${index}"]`) as HTMLElement | null;
    if (activeEl) {
      activeEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [index]);

  // Fullscreen change listener
  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (viewMode === 'book') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToIndex(index + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToIndex(index - 1);
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        setZoom((z) => Math.min(4, Number((z + 0.25).toFixed(2))));
      } else if (e.key === '-') {
        e.preventDefault();
        setZoom((z) => {
          const nz = Math.max(0.5, Number((z - 0.25).toFixed(2)));
          if (nz <= 1) setPan({ x: 0, y: 0 });
          return nz;
        });
      } else if (e.key.toLowerCase() === 'r') {
        setRotation((r) => (r + 90) % 360);
      } else if (e.key === 'Escape') {
        if (moreOpen) setMoreOpen(false);
        else if (cssFullscreenFallback) setCssFullscreenFallback(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, goToIndex, moreOpen, cssFullscreenFallback, viewMode]);

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        setIsFullscreen(false);
        setCssFullscreenFallback(false);
      } else if (rootRef.current?.requestFullscreen) {
        await rootRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else {
        setCssFullscreenFallback((v) => !v);
      }
    } catch {
      setCssFullscreenFallback((v) => !v);
    }
  };

  const handleConvertSlide = async (force = false) => {
    if (!user) {
      if (onSignInPrompt) onSignInPrompt();
      else setConvertError('Please sign in to convert slides into computer-typeset text.');
      return;
    }
    setConverting(true);
    setConvertError(null);
    try {
      const token = await getIdToken();
      if (!token) throw new Error('Please sign in again to continue.');
      const result = await convertSlideToTypeset({
        filePath: currentItem.filePath,
        courseCode: doc.courseCode,
        titleHint: currentItem.title || currentItem.originalFileName,
        force,
        idToken: token,
      });
      setLocalTranscriptions((prev) => ({ ...prev, [result.filePath]: result }));
      onTranscriptionUpdated?.(result);
    } catch (err) {
      setConvertError(err instanceof Error ? err.message : 'Unable to convert this slide.');
    } finally {
      setConverting(false);
    }
  };

  const handleCopyMarkdown = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  // Mouse pan handlers when zoomed > 1
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY, origX: pan.x, origY: pan.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    setPan({
      x: dragStartRef.current.origX + (e.clientX - dragStartRef.current.x),
      y: dragStartRef.current.origY + (e.clientY - dragStartRef.current.y),
    });
  };

  const onPointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  // Touch swipe left/right between images when not zoomed in + double-tap zoom
  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const now = Date.now();
    if (now - lastTapRef.current < 280) {
      if (zoom > 1) {
        setZoom(1);
        setPan({ x: 0, y: 0 });
      } else {
        setZoom(2);
      }
      lastTapRef.current = 0;
      return;
    }
    lastTapRef.current = now;
    if (zoom <= 1.05) {
      touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  };

  const onTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || zoom > 1.05) {
      touchStartRef.current = null;
      return;
    }
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goToIndex(index + 1);
      else goToIndex(index - 1);
    }
  };

  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.2 : -0.2;
      setZoom((z) => {
        const next = Math.max(0.5, Math.min(4, Number((z + delta).toFixed(2))));
        if (next <= 1) setPan({ x: 0, y: 0 });
        return next;
      });
    }
  };

  const handleBookmark = () => {
    setBookmarks(togglePageBookmark(doc.id, currentPageNum));
  };

  const handleSaveNotes = async () => {
    setSavingNote(true);
    setLocalNote(doc.id, annotation);
    await onSaveReaderState(currentPageNum, annotation);
    setSavingNote(false);
    setNoteSavedToast(true);
    setTimeout(() => setNoteSavedToast(false), 2000);
  };

  const handleToggleOffline = async () => {
    setOfflineBusy(true);
    await onToggleOffline(doc);
    setOfflineBusy(false);
    setMoreOpen(false);
  };

  const progressPct = total > 0 ? Math.round((currentPageNum / total) * 100) : 0;

  // Reusable photo canvas
  const renderPhotoPane = () => (
    <div
      className={`relative select-none bg-[#1a1d24] dark:bg-[#090c12] flex-1 min-w-0 ${
        fitMode === 'width' ? 'overflow-y-auto overflow-x-auto' : 'overflow-hidden flex items-center justify-center'
      } ${zoom > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : ''}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onWheel={onWheel}
      onDoubleClick={() => {
        if (zoom > 1) {
          setZoom(1);
          setPan({ x: 0, y: 0 });
        } else {
          setZoom(2);
        }
      }}
    >
      {total > 1 && index > 0 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            goToIndex(index - 1);
          }}
          className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 items-center justify-center rounded-full bg-slate-900/75 hover:bg-slate-900 text-white shadow-lg transition-colors"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      )}
      {total > 1 && index < total - 1 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            goToIndex(index + 1);
          }}
          className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 items-center justify-center rounded-full bg-slate-900/75 hover:bg-slate-900 text-white shadow-lg transition-colors"
          aria-label="Next image"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      )}

      <div
        className={`w-full flex justify-center ${
          fitMode === 'width' ? 'p-4' : 'h-full items-center p-2 sm:p-4'
        }`}
      >
        <img
          key={currentItem.filePath}
          src={currentItem.filePath}
          alt={`${doc.title} — ${currentPageNum} of ${total}`}
          draggable={false}
          referrerPolicy="no-referrer"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom}) rotate(${rotation}deg)`,
            transformOrigin: 'center center',
          }}
          className={`${
            fitMode === 'width' ? 'w-full max-w-4xl h-auto' : 'max-w-full max-h-full object-contain'
          } rounded-[2px] shadow-2xl transition-transform ${
            isDragging ? 'duration-0' : 'duration-150'
          } ${nightMode ? 'reader-night-paper' : ''}`}
        />
      </div>

      <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded bg-slate-900/70 text-[10px] font-mono text-slate-200 whitespace-nowrap">
        Original · {currentItem.originalFileName} · {formatBytes(currentItem.fileSizeBytes)}
      </div>
    </div>
  );

  // Reusable computer-typeset textbook pane
  const renderTypesetPane = () => (
    <div className="flex-1 min-w-0 overflow-y-auto bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-6 sm:py-8">
        {currentTranscription ? (
          <article className="space-y-6">
            <header className="pb-4 border-b border-slate-200 dark:border-slate-800 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-amber-700 dark:text-amber-400">
                  <span>{doc.courseCode}</span>
                  <span>·</span>
                  <span>Slide {currentPageNum} of {total}</span>
                  <span>·</span>
                  <span>{currentTranscription.topic}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() =>
                      void handleCopyMarkdown(
                        currentItem.filePath,
                        `# ${currentTranscription.title}\n\n${currentTranscription.markdown}`
                      )
                    }
                    className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900"
                    title="Copy clean Markdown & LaTeX"
                  >
                    {copiedKey === currentItem.filePath ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        Copy LaTeX
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => void handleConvertSlide(true)}
                    disabled={converting}
                    className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 disabled:opacity-50"
                    title="Re-transcribe from original image"
                  >
                    <RefreshCw className={`w-3 h-3 ${converting ? 'animate-spin' : ''}`} />
                    Refresh
                  </button>
                </div>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-snug">
                {currentTranscription.title}
              </h1>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Computer-typeset transcript of <span className="font-mono">{currentItem.originalFileName}</span>
                {currentTranscription.isHandwritten ? ' (handwritten note)' : ''}. Switch to Split or Photo to verify diagrams and original ink.
              </p>
            </header>

            {convertError && (
              <div className="p-3 rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 text-xs text-red-700 dark:text-red-300">
                {convertError}
              </div>
            )}

            {/* Main textbook Markdown + KaTeX + Styled Tables */}
            <MathRichNotes text={currentTranscription.markdown} />

            {/* Structured Key Equations Summary Table (when present) */}
            {currentTranscription.keyEquations.length > 0 && (
              <section className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Quick Equation Reference — Slide {currentPageNum}
                </h3>
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                  <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                    <thead className="bg-slate-100/90 dark:bg-slate-800/90">
                      <tr>
                        <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-200">
                          Concept
                        </th>
                        <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-200">
                          Equation
                        </th>
                        <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-200">
                          Meaning / Use
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-950">
                      {currentTranscription.keyEquations.map((eq, ei) => (
                        <tr key={ei} className={ei % 2 === 1 ? 'bg-slate-50/70 dark:bg-slate-900/40' : ''}>
                          <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap">
                            {eq.label}
                          </td>
                          <td className="px-4 py-2.5 text-slate-900 dark:text-slate-100 whitespace-nowrap">
                            <MathFormula expression={eq.expression} />
                          </td>
                          <td className="px-4 py-2.5 text-slate-600 dark:text-slate-400">
                            <MathText text={eq.meaning} richInline />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Next/Prev slide footer */}
            {total > 1 && (
              <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                <button
                  onClick={() => goToIndex(index - 1)}
                  disabled={index <= 0}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous Slide
                </button>
                <span className="text-xs font-mono tabular-nums text-slate-500">
                  {currentPageNum} / {total}
                </span>
                <button
                  onClick={() => goToIndex(index + 1)}
                  disabled={index >= total - 1}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 hover:opacity-90 disabled:opacity-40"
                >
                  Next Slide
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </article>
        ) : (
          <div className="py-12 px-4 text-center space-y-4">
            <FileText className="w-9 h-9 text-amber-600 dark:text-amber-400 mx-auto" />
            <div className="space-y-1.5 max-w-md mx-auto">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Convert this slide into computer-typeset text
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                This image (<span className="font-mono text-xs">{currentItem.originalFileName}</span>) hasn&apos;t been converted yet. Convert it once to save clean LaTeX equations, readable text, and structured summary tables for every student.
              </p>
            </div>
            {convertError && (
              <div className="max-w-md mx-auto p-3 rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 text-xs text-red-700 dark:text-red-300">
                {convertError}
              </div>
            )}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => void handleConvertSlide(false)}
                disabled={converting}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 disabled:opacity-50"
              >
                {converting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Converting slide…
                  </>
                ) : (
                  <>
                    <FileText className="w-4 h-4" />
                    Convert to Typeset Text
                  </>
                )}
              </button>
              <button
                onClick={() => setViewMode('photo')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border border-slate-300 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900"
              >
                <ImageIcon className="w-4 h-4" />
                View Original Photo
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // Full Digitized Deck view (continuous chapter reading across all slides)
  const renderBookPane = () => {
    const digitizedItems = items
      .map((item, idx) => ({ item, idx, tr: localTranscriptions[item.filePath] }))
      .filter((x) => Boolean(x.tr?.markdown));

    const combinedEquations = digitizedItems.flatMap((x) =>
      (x.tr?.keyEquations || []).map((eq) => ({ ...eq, slideNum: x.idx + 1 }))
    );

    const exportAllMarkdown = () =>
      digitizedItems
        .map((x) => `## Slide ${x.idx + 1}: ${x.tr!.title}\n\n${x.tr!.markdown}`)
        .join('\n\n---\n\n');

    return (
      <div className="flex-1 overflow-y-auto bg-white dark:bg-slate-950">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-8 space-y-10">
          <header className="pb-6 border-b border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-amber-700 dark:text-amber-400">
                  {doc.courseCode} · Complete Computer-Typeset Edition
                </p>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 mt-1">
                  {doc.title}
                </h1>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => void handleCopyMarkdown('__all__', exportAllMarkdown())}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900"
                >
                  {copiedKey === '__all__' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      Copied Deck
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Full LaTeX
                    </>
                  )}
                </button>
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print Chapter
                </button>
              </div>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {digitizedItems.length} of {total} slides digitized into clean textbook text with rendered LaTeX equations and structured summary tables.
            </p>
          </header>

          {/* Master Contents Index */}
          {digitizedItems.length > 0 && (
            <nav className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2.5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Table of Contents
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                {digitizedItems.map(({ idx, tr }) => (
                  <a
                    key={idx}
                    href={`#typeset-slide-${idx + 1}`}
                    className="flex items-baseline gap-2 py-1 px-2 rounded hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                  >
                    <span className="font-mono text-amber-700 dark:text-amber-400 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="truncate">{tr!.title}</span>
                  </a>
                ))}
              </div>
            </nav>
          )}

          {/* Master Equation Reference Table for the entire deck */}
          {combinedEquations.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Master Equation Table ({combinedEquations.length} equations)
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                  <thead className="bg-slate-100/90 dark:bg-slate-800/90">
                    <tr>
                      <th className="px-3.5 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-200">
                        Slide
                      </th>
                      <th className="px-3.5 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-200">
                        Name
                      </th>
                      <th className="px-3.5 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-200">
                        Equation
                      </th>
                      <th className="px-3.5 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-200">
                        Description
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-950">
                    {combinedEquations.slice(0, 60).map((eq, k) => (
                      <tr key={k} className={k % 2 === 1 ? 'bg-slate-50/60 dark:bg-slate-900/40' : ''}>
                        <td className="px-3.5 py-2 font-mono text-xs text-amber-700 dark:text-amber-400">
                          <a href={`#typeset-slide-${eq.slideNum}`} className="hover:underline">
                            #{eq.slideNum}
                          </a>
                        </td>
                        <td className="px-3.5 py-2 font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap">
                          {eq.label}
                        </td>
                        <td className="px-3.5 py-2 whitespace-nowrap">
                          <MathFormula expression={eq.expression} />
                        </td>
                        <td className="px-3.5 py-2 text-slate-600 dark:text-slate-400 text-xs">
                          <MathText text={eq.meaning} richInline />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Continuous Chapter Body */}
          <div className="space-y-12">
            {digitizedItems.map(({ item, idx, tr }) => (
              <section
                key={item.id}
                id={`typeset-slide-${idx + 1}`}
                className="scroll-mt-6 pb-10 border-b border-slate-200 dark:border-slate-800 last:border-b-0 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-amber-700 dark:text-amber-400">
                      Slide {idx + 1} of {total} · {tr!.topic}
                    </p>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                      {tr!.title}
                    </h2>
                  </div>
                  <button
                    onClick={() => {
                      goToIndex(idx);
                      setViewMode('split');
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900"
                  >
                    <Columns2 className="w-3.5 h-3.5" />
                    Compare Photo
                  </button>
                </div>
                <MathRichNotes text={tr!.markdown} />
              </section>
            ))}
          </div>

          {digitizedItems.length === 0 && (
            <div className="py-12 text-center text-sm text-slate-500">
              No slides in this deck have been converted yet. Switch to Typeset or Split view to convert individual slides.
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div
      ref={rootRef}
      className={`flex flex-col bg-[#1a1d24] dark:bg-[#090c12] border border-slate-200 dark:border-slate-800 overflow-hidden ${
        fullViewActive
          ? 'fixed inset-0 z-50 rounded-none border-0 h-screen w-screen'
          : 'rounded-xl h-[calc(100vh-112px)] min-h-[580px]'
      }`}
    >
      {/* Upgraded Reader Toolbar with View Switcher */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-2 sm:px-3 h-12 flex items-center justify-between gap-2 shrink-0 relative z-20">
        <div className="flex items-center gap-1.5 min-w-0 flex-1">
          <button
            onClick={() => {
              if (cssFullscreenFallback) setCssFullscreenFallback(false);
              onBack();
            }}
            className="p-1.5 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
            title="Back to documents"
            aria-label="Back to documents"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 truncate leading-tight">
              {currentTranscription?.title || doc.title}
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate hidden sm:block leading-tight">
              {doc.courseCode} · {digitizedCount}/{total} digitized
            </div>
          </div>
        </div>

        {/* Mode Switcher: Typeset | Split | Photo | Book */}
        <div className="flex items-center gap-0.5 p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 shrink-0">
          <button
            onClick={() => setViewMode('typeset')}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium transition-colors ${
              viewMode === 'typeset'
                ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-2xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
            title="Computer-typeset textbook view"
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Typeset</span>
          </button>
          <button
            onClick={() => setViewMode('split')}
            className={`hidden md:inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium transition-colors ${
              viewMode === 'split'
                ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-2xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
            title="Side-by-side original photo and typeset text"
          >
            <Columns2 className="w-3.5 h-3.5" />
            <span>Split</span>
          </button>
          <button
            onClick={() => setViewMode('photo')}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium transition-colors ${
              viewMode === 'photo'
                ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-2xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
            title="Original uploaded photo"
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Photo</span>
          </button>
          {total > 1 && (
            <button
              onClick={() => setViewMode('book')}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium transition-colors ${
                viewMode === 'book'
                  ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
              title="Read complete digitized deck as a chapter"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Chapter</span>
            </button>
          )}
        </div>

        {/* Image X of Y Navigation */}
        {viewMode !== 'book' && (
          <div className="hidden sm:flex items-center gap-0.5 shrink-0">
            {total > 1 && (
              <button
                onClick={() => goToIndex(index - 1)}
                disabled={index <= 0}
                className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35"
                title="Previous slide"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}
            <span className="text-[11px] font-mono tabular-nums text-slate-700 dark:text-slate-200 px-1 whitespace-nowrap">
              {currentPageNum}/{total}
            </span>
            {total > 1 && (
              <button
                onClick={() => goToIndex(index + 1)}
                disabled={index >= total - 1}
                className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35"
                title="Next slide"
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        {/* Right Controls */}
        <div className="flex items-center gap-0.5 shrink-0">
          {(viewMode === 'photo' || viewMode === 'split') && (
            <div className="hidden xl:flex items-center gap-0.5 border-r border-slate-200 dark:border-slate-800 pr-1.5 mr-0.5">
              <button
                onClick={() =>
                  setZoom((z) => {
                    const next = Math.max(0.5, Number((z - 0.25).toFixed(2)));
                    if (next <= 1) setPan({ x: 0, y: 0 });
                    return next;
                  })
                }
                className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
                title="Zoom out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="text-[10px] font-mono tabular-nums text-slate-600 dark:text-slate-300 w-9 text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                onClick={() => setZoom((z) => Math.min(4, Number((z + 0.25).toFixed(2))))}
                className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
                title="Zoom in"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setRotation((r) => (r + 90) % 360)}
                className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
                title="Rotate 90° (R)"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <button
            onClick={handleBookmark}
            className={`p-1.5 rounded-lg transition-colors ${
              currentBookmarked
                ? 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            title={currentBookmarked ? 'Remove bookmark' : `Bookmark slide ${currentPageNum}`}
          >
            {currentBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          </button>

          {total > 1 && viewMode !== 'book' && (
            <button
              onClick={() => setShowStrip((s) => !s)}
              className={`p-1.5 rounded-lg transition-colors hidden sm:inline-flex ${
                showStrip
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title="Toggle thumbnail strip"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={() => setNightMode((n) => !n)}
            className={`p-1.5 rounded-lg transition-colors hidden sm:inline-flex ${
              nightMode
                ? 'bg-slate-800 text-amber-300'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            title="Toggle photo night invert"
          >
            {nightMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => void toggleFullscreen()}
            className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hidden sm:inline-flex"
            title={fullViewActive ? 'Exit full screen' : 'Full screen'}
          >
            {fullViewActive ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setSidebarOpen((o) => !o)}
            className={`p-1.5 rounded-lg transition-colors ${
              sidebarOpen
                ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            title="Toggle notes & bookmarks"
          >
            {sidebarOpen ? <PanelRightClose className="w-4 h-4" /> : <PanelRightOpen className="w-4 h-4" />}
          </button>

          <div className="relative">
            <button
              onClick={() => setMoreOpen((v) => !v)}
              className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              title="More options"
            >
              <MoreVertical className="w-4 h-4" />
            </button>
            {moreOpen && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setMoreOpen(false)} />
                <div className="absolute right-0 mt-1.5 w-52 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg py-1 z-40 text-xs">
                  <button
                    onClick={() => {
                      setFitMode((m) => (m === 'screen' ? 'width' : 'screen'));
                      setZoom(1);
                      setPan({ x: 0, y: 0 });
                      setMoreOpen(false);
                    }}
                    className="w-full px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    {fitMode === 'screen' ? 'Photo: Fit Width' : 'Photo: Fit Screen'}
                  </button>
                  <button
                    onClick={() => {
                      setRotation((r) => (r + 90) % 360);
                      setMoreOpen(false);
                    }}
                    className="w-full px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>Rotate Photo 90°</span>
                  </button>
                  <button
                    onClick={() => {
                      setZoom(1);
                      setPan({ x: 0, y: 0 });
                      setRotation(0);
                      setMoreOpen(false);
                    }}
                    className="w-full px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Zoom & Rotation</span>
                  </button>
                  <div className="my-1 border-t border-slate-100 dark:border-slate-800" />
                  <a
                    href={`${currentItem.filePath}${currentItem.filePath.includes('?') ? '&' : '?'}download=1`}
                    download={currentItem.originalFileName}
                    onClick={() => setMoreOpen(false)}
                    className="w-full px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Original Image</span>
                  </a>
                  <button
                    onClick={() => void handleToggleOffline()}
                    disabled={offlineBusy}
                    className="w-full px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2"
                  >
                    {isOffline ? <WifiOff className="w-3.5 h-3.5" /> : <HardDriveDownload className="w-3.5 h-3.5" />}
                    <span>
                      {offlineBusy
                        ? 'Caching…'
                        : isOffline
                          ? 'Remove Offline Copy'
                          : total > 1
                            ? `Save All ${total} Images Offline`
                            : 'Save Image Offline'}
                    </span>
                  </button>
                  <a
                    href={currentItem.filePath}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setMoreOpen(false)}
                    className="w-full px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Raw Image</span>
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Hairline progress */}
      <div className="h-[2px] w-full bg-slate-200 dark:bg-slate-800 shrink-0">
        <div
          className="h-full bg-amber-600 dark:bg-amber-500 transition-all duration-200"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Main Content Area + Optional Notes Sidebar */}
      <div className="flex flex-1 min-h-0 overflow-hidden relative">
        {viewMode === 'book' && renderBookPane()}
        {viewMode === 'typeset' && renderTypesetPane()}
        {viewMode === 'photo' && renderPhotoPane()}
        {viewMode === 'split' && (
          <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
            <div className="flex-1 min-h-[40%] lg:min-h-0 flex border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 overflow-hidden">
              {renderPhotoPane()}
            </div>
            <div className="flex-1 min-h-[50%] lg:min-h-0 flex overflow-hidden">
              {renderTypesetPane()}
            </div>
          </div>
        )}

        {/* Notes & Bookmarks Sidebar */}
        {sidebarOpen && (
          <aside className="w-full sm:w-80 shrink-0 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col absolute sm:relative inset-y-0 right-0 z-20 shadow-xl sm:shadow-none">
            <div className="px-3 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <StickyNote className="w-3.5 h-3.5 text-amber-600" />
                Notes & Bookmarks
              </span>
              <button onClick={() => setSidebarOpen(false)} className="p-1 text-slate-500">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Study Notes
                  </span>
                  <button
                    onClick={() => setNotePreview((v) => !v)}
                    className="text-[11px] text-amber-700 dark:text-amber-400 hover:underline"
                  >
                    {notePreview ? 'Edit' : 'Preview Math'}
                  </button>
                </div>
                {notePreview ? (
                  <div className="min-h-[120px] p-2.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg leading-relaxed">
                    {annotation.trim() ? <MathRichNotes text={annotation} /> : <span className="text-slate-400">No notes yet.</span>}
                  </div>
                ) : (
                  <textarea
                    value={annotation}
                    onChange={(e) => setAnnotation(e.target.value)}
                    rows={7}
                    placeholder="Personal notes from these slides (supports LaTeX like $\vec{a}\cdot\vec{b}$ and Markdown tables)..."
                    className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg resize-y"
                  />
                )}
                <button
                  onClick={() => void handleSaveNotes()}
                  disabled={savingNote}
                  className="w-full py-1.5 text-xs font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 disabled:opacity-50"
                >
                  {noteSavedToast ? 'Saved!' : savingNote ? 'Saving…' : 'Save Notes & Position'}
                </button>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Bookmarked Slides ({bookmarks.length})
                  </span>
                  <button
                    onClick={handleBookmark}
                    className="text-xs text-amber-700 dark:text-amber-400 hover:underline"
                  >
                    {currentBookmarked ? 'Unmark' : `Mark #${currentPageNum}`}
                  </button>
                </div>
                {bookmarks.length === 0 ? (
                  <p className="text-xs text-slate-500">No bookmarked slides yet.</p>
                ) : (
                  <div className="space-y-1.5">
                    {bookmarks.map((p) => (
                      <div
                        key={p}
                        className="flex items-center justify-between px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-800 text-xs"
                      >
                        <button
                          onClick={() => {
                            goToIndex(p - 1);
                            if (viewMode === 'book') setViewMode('typeset');
                          }}
                          className="font-medium hover:underline truncate text-left"
                        >
                          #{p}: {localTranscriptions[items[p - 1]?.filePath || '']?.title || `Image ${p} of ${total}`}
                        </button>
                        <button
                          onClick={() => setBookmarks(togglePageBookmark(doc.id, p))}
                          className="text-slate-400 hover:text-rose-600 shrink-0 ml-2"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* Collapsible Thumbnail Filmstrip for Multi-Image Lectures */}
      {total > 1 && showStrip && viewMode !== 'book' && (
        <div
          ref={stripRef}
          className="bg-slate-900 border-t border-slate-800 px-3 py-2 flex items-center gap-2 overflow-x-auto shrink-0"
        >
          {items.map((item, idx) => {
            const active = idx === index;
            const marked = bookmarks.includes(idx + 1);
            const hasTypeset = Boolean(localTranscriptions[item.filePath]?.markdown);
            return (
              <button
                key={item.id}
                data-thumb-idx={idx}
                onClick={() => goToIndex(idx)}
                className={`relative shrink-0 w-12 h-14 rounded overflow-hidden border-2 transition-all ${
                  active ? 'border-amber-400 scale-105' : 'border-transparent opacity-65 hover:opacity-100'
                }`}
                title={localTranscriptions[item.filePath]?.title || `Image ${idx + 1} of ${total}`}
              >
                <img
                  src={item.filePath}
                  alt={`Thumbnail ${idx + 1}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-0 inset-x-0 bg-slate-950/80 text-[9px] font-mono tabular-nums text-white text-center leading-tight">
                  {idx + 1}
                </span>
                {hasTypeset && (
                  <span
                    className="absolute top-0.5 left-0.5 w-2 h-2 rounded-full bg-emerald-400"
                    title="Computer-typeset ready"
                  />
                )}
                {marked && (
                  <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-amber-400" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
