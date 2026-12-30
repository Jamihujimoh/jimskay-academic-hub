import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Highlighter,
  Info,
  List,
  Loader2,
  Maximize2,
  Minimize2,
  Moon,
  MoreVertical,
  PanelRightClose,
  PanelRightOpen,
  Printer,
  RotateCcw,
  Search,
  StickyNote,
  Sun,
  Trash2,
  WifiOff,
  X,
  ZoomIn,
  ZoomOut,
  Check,
  HardDriveDownload,
} from 'lucide-react';
import { formatBytes } from '../lib/platformConfig';
import {
  addHighlight,
  getHighlights,
  getLocalNote,
  getLocalPosition,
  getPageBookmarks,
  recordRecentDoc,
  removeHighlight,
  setLocalNote,
  setLocalPosition,
  togglePageBookmark,
  type ReaderDocument,
  type ReaderHighlight,
} from '../lib/documentOrganizer';
import { MathFormula, MathRichNotes, MathText } from './MathText';
import {
  convertSlideToTypeset,
  fetchSlideTranscriptions,
  type SlideTranscription,
} from '../lib/transcriptions';
import { useAuth } from '../context/AuthContext';

// Use self-hosted worker from /public so dev & production builds work reliably
pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

interface OutlineItem {
  title: string;
  pageNumber: number | null;
  level: number;
  children: OutlineItem[];
}

interface SearchMatch {
  pageNumber: number;
  snippet: string;
  matchIndexInPage: number;
}

type FitMode = 'width' | 'page' | 'manual';
type SidebarTab = 'contents' | 'typeset' | 'bookmarks' | 'notes' | 'info';

interface PdfReaderProps {
  doc: ReaderDocument;
  initialPage?: number;
  initialAnnotation?: string;
  isOffline: boolean;
  onToggleOffline: (doc: ReaderDocument) => Promise<void>;
  onSaveReaderState: (page: number, annotation: string) => Promise<void>;
  onSignInPrompt?: () => void;
  onBack: () => void;
}

const HIGHLIGHT_STYLES: Record<ReaderHighlight['color'], string> = {
  amber: 'bg-amber-100/80 dark:bg-amber-500/20 border-amber-300 dark:border-amber-500/40 text-amber-950 dark:text-amber-100',
  emerald: 'bg-emerald-100/80 dark:bg-emerald-500/20 border-emerald-300 dark:border-emerald-500/40 text-emerald-950 dark:text-emerald-100',
  sky: 'bg-sky-100/80 dark:bg-sky-500/20 border-sky-300 dark:border-sky-500/40 text-sky-950 dark:text-sky-100',
};

interface PdfPageCanvasProps {
  pdf: PDFDocumentProxy;
  pageNumber: number;
  targetWidth: number;
  defaultAspectRatio: number;
  nightMode: boolean;
  isSearchMatch: boolean;
  isCurrentSearchPage: boolean;
  isBookmarked: boolean;
  farUnload: boolean;
  onVisible?: (pageNumber: number) => void;
  registerRef: (pageNumber: number, el: HTMLDivElement | null) => void;
}

function PdfPageCanvas({
  pdf,
  pageNumber,
  targetWidth,
  defaultAspectRatio,
  nightMode,
  isSearchMatch,
  isCurrentSearchPage,
  isBookmarked,
  farUnload,
  registerRef,
}: PdfPageCanvasProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const renderTaskRef = useRef<RenderTask | null>(null);
  const [inView, setInView] = useState(pageNumber <= 3);
  const [aspectRatio, setAspectRatio] = useState(defaultAspectRatio);
  const [rendering, setRendering] = useState(false);
  const [renderedWidth, setRenderedWidth] = useState(0);

  const setRefs = useCallback(
    (el: HTMLDivElement | null) => {
      wrapperRef.current = el;
      registerRef(pageNumber, el);
    },
    [pageNumber, registerRef]
  );

  // Lazy visibility detection
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: '700px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Render page to canvas when visible or width changes
  useEffect(() => {
    if (!inView || farUnload) {
      if (farUnload && canvasRef.current && renderedWidth > 0) {
        const ctx = canvasRef.current.getContext('2d');
        ctx?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
        canvasRef.current.width = 0;
        canvasRef.current.height = 0;
        setRenderedWidth(0);
      }
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas || targetWidth <= 0) return;

    // Skip if already rendered at nearly identical width
    if (Math.abs(renderedWidth - targetWidth) < 4) return;

    let cancelled = false;
    setRendering(true);

    (async () => {
      try {
        if (renderTaskRef.current) {
          try {
            renderTaskRef.current.cancel();
          } catch {
            // ignore
          }
          renderTaskRef.current = null;
        }

        const page = await pdf.getPage(pageNumber);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const ratio = baseViewport.height / baseViewport.width;
        if (Math.abs(ratio - aspectRatio) > 0.01) {
          setAspectRatio(ratio);
        }

        const scale = targetWidth / baseViewport.width;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const cssViewport = page.getViewport({ scale });
        const renderViewport = page.getViewport({ scale: scale * dpr });

        canvas.width = Math.floor(renderViewport.width);
        canvas.height = Math.floor(renderViewport.height);
        canvas.style.width = `${Math.floor(cssViewport.width)}px`;
        canvas.style.height = `${Math.floor(cssViewport.height)}px`;

        const task = page.render({
          canvas,
          viewport: renderViewport,
        });
        renderTaskRef.current = task;
        await task.promise;
        if (!cancelled) {
          setRenderedWidth(targetWidth);
          setRendering(false);
        }
      } catch (err) {
        if ((err as { name?: string })?.name !== 'RenderingCancelledException') {
          if (!cancelled) setRendering(false);
        }
      }
    })();

    return () => {
      cancelled = true;
      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch {
          // ignore
        }
        renderTaskRef.current = null;
      }
    };
  }, [pdf, pageNumber, targetWidth, inView, farUnload, aspectRatio, renderedWidth]);

  const placeholderHeight = Math.max(180, Math.round(targetWidth * aspectRatio));

  return (
    <div
      ref={setRefs}
      data-page-number={pageNumber}
      style={{ width: `${Math.floor(targetWidth)}px`, minHeight: `${placeholderHeight}px` }}
      className={`relative mx-auto bg-white shadow-[0_2px_16px_rgba(15,23,42,0.12)] transition-shadow rounded-[2px] overflow-hidden ${
        isCurrentSearchPage
          ? 'ring-2 ring-amber-500'
          : isSearchMatch
            ? 'ring-2 ring-amber-300/80'
            : ''
      }`}
    >
      <canvas
        ref={canvasRef}
        className={`block w-full h-auto ${nightMode ? 'reader-night-paper' : ''}`}
      />
      {(rendering || renderedWidth === 0) && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/70 pointer-events-none">
          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            <span>Page {pageNumber}</span>
          </div>
        </div>
      )}
      <div className="absolute bottom-2 right-2 flex items-center gap-1.5 pointer-events-none">
        {isBookmarked && (
          <span className="px-1.5 py-0.5 text-[10px] font-medium bg-amber-500 text-slate-950 rounded-sm shadow-sm">
            Bookmarked
          </span>
        )}
        <span className="px-1.5 py-0.5 text-[10px] font-mono tabular-nums bg-slate-900/65 text-white rounded-sm">
          {pageNumber}
        </span>
      </div>
    </div>
  );
}

export function PdfReader({
  doc,
  initialPage,
  initialAnnotation,
  isOffline,
  onToggleOffline,
  onSaveReaderState,
  onSignInPrompt,
  onBack,
}: PdfReaderProps) {
  const { user, getIdToken } = useAuth();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const pageRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const textCacheRef = useRef<Map<number, string>>(new Map());
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const hasRestoredPosition = useRef(false);

  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(() => initialPage || getLocalPosition(doc.id));
  const [pageInput, setPageInput] = useState(() => String(initialPage || getLocalPosition(doc.id)));
  const [basePageSize, setBasePageSize] = useState({ width: 595, height: 842 });
  const [containerSize, setContainerSize] = useState({ width: 820, height: 640 });

  const [fitMode, setFitMode] = useState<FitMode>('width');
  const [zoomPercent, setZoomPercent] = useState(100);
  const [nightMode, setNightMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [cssFullscreenFallback, setCssFullscreenFallback] = useState(false);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarTab, setSidebarTab] = useState<SidebarTab>('contents');
  const [outline, setOutline] = useState<OutlineItem[]>([]);
  const [moreOpen, setMoreOpen] = useState(false);
  const [offlineBusy, setOfflineBusy] = useState(false);

  // Search state
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchProgress, setSearchProgress] = useState(0);
  const [searchMatches, setSearchMatches] = useState<SearchMatch[]>([]);
  const [activeMatchIdx, setActiveMatchIdx] = useState(0);

  // Bookmarks, notes & highlights
  const [pageBookmarks, setPageBookmarks] = useState<number[]>(() => getPageBookmarks(doc.id));
  const [annotation, setAnnotation] = useState(() => initialAnnotation || getLocalNote(doc.id));
  const [notePreview, setNotePreview] = useState(false);
  const [savingNote, setSavingNote] = useState(false);
  const [noteSavedToast, setNoteSavedToast] = useState(false);
  const [highlights, setHighlights] = useState<ReaderHighlight[]>(() => getHighlights(doc.id));
  const [newHighlightText, setNewHighlightText] = useState('');
  const [newHighlightColor, setNewHighlightColor] = useState<ReaderHighlight['color']>('amber');

  const [retryCount, setRetryCount] = useState(0);

  // On-demand PDF page typesetting (scanned/handwritten PDF -> LaTeX + tables)
  const [pageTypesets, setPageTypesets] = useState<Record<string, SlideTranscription>>({});
  const [typesetting, setTypesetting] = useState(false);
  const [typesetError, setTypesetError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    void fetchSlideTranscriptions().then((map) => {
      if (mounted) setPageTypesets(map);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const currentTypesetKey = `${doc.filePath}#page=${currentPage}`;
  const currentTypeset = pageTypesets[currentTypesetKey];

  const handleTypesetCurrentPage = async (force = false) => {
    setSidebarOpen(true);
    setSidebarTab('typeset');
    if (!force && currentTypeset?.markdown) return;
    if (!user) {
      if (onSignInPrompt) onSignInPrompt();
      else setTypesetError('Please sign in to convert PDF pages to computer-typeset text.');
      return;
    }
    const wrapper = pageRefs.current.get(currentPage);
    const canvas = wrapper?.querySelector('canvas') as HTMLCanvasElement | null;
    if (!canvas || canvas.width === 0 || canvas.height === 0) {
      setTypesetError('Wait for this page to finish rendering, then click Convert again.');
      return;
    }
    setTypesetting(true);
    setTypesetError(null);
    try {
      const token = await getIdToken();
      if (!token) throw new Error('Please sign in again to continue.');

      // Downscale onto a white-backed offscreen canvas so Retina/zoomed PDF pages
      // stay crisp for OCR while staying well under Express & Netlify body limits.
      const MAX_DIM = 1400;
      const scale = Math.min(1, MAX_DIM / Math.max(canvas.width, canvas.height));
      const snapW = Math.max(1, Math.round(canvas.width * scale));
      const snapH = Math.max(1, Math.round(canvas.height * scale));
      const snapCanvas = document.createElement('canvas');
      snapCanvas.width = snapW;
      snapCanvas.height = snapH;
      const snapCtx = snapCanvas.getContext('2d');
      if (!snapCtx) {
        throw new Error('Could not capture this PDF page image.');
      }
      snapCtx.fillStyle = '#ffffff';
      snapCtx.fillRect(0, 0, snapW, snapH);
      snapCtx.drawImage(canvas, 0, 0, snapW, snapH);
      const dataUrl = snapCanvas.toDataURL('image/jpeg', 0.78);

      const res = await convertSlideToTypeset({
        filePath: currentTypesetKey,
        courseCode: doc.courseCode,
        titleHint: `${doc.title} — Page ${currentPage}`,
        imageBase64: dataUrl,
        mimeType: 'image/jpeg',
        force,
        idToken: token,
      });
      setPageTypesets((prev) => ({ ...prev, [currentTypesetKey]: res }));
    } catch (err) {
      setTypesetError(err instanceof Error ? err.message : 'Unable to convert this page.');
    } finally {
      setTypesetting(false);
    }
  };

  // Load PDF document via Mozilla PDF.js
  useEffect(() => {
    let cancelled = false;
    let loadingTask: pdfjsLib.PDFDocumentLoadingTask | null = null;
    let loadedDoc: PDFDocumentProxy | null = null;
    textCacheRef.current.clear();
    hasRestoredPosition.current = false;
    setLoading(true);
    setLoadError(null);
    setOutline([]);
    setSearchMatches([]);

    const load = async () => {
      try {
        loadingTask = pdfjsLib.getDocument({
          url: doc.filePath,
          withCredentials: false,
        });
        loadedDoc = await loadingTask.promise;
        if (cancelled) {
          await loadingTask.destroy();
          return;
        }
        setPdf(loadedDoc);
        setNumPages(loadedDoc.numPages);

        // Determine natural page 1 dimensions for aspect ratio & Fit Width / Fit Page
        const firstPage = await loadedDoc.getPage(1);
        const vp = firstPage.getViewport({ scale: 1 });
        if (!cancelled) {
          setBasePageSize({ width: vp.width || 595, height: vp.height || 842 });
          setLoading(false);
        }

        // Resolve PDF table of contents outline if embedded
        const rawOutline = await loadedDoc.getOutline();
        if (!cancelled && rawOutline && rawOutline.length > 0) {
          const resolveItems = async (
            items: typeof rawOutline,
            level: number
          ): Promise<OutlineItem[]> => {
            const out: OutlineItem[] = [];
            for (const item of items) {
              let pageNumber: number | null = null;
              try {
                let dest = item.dest;
                if (typeof dest === 'string') {
                  dest = await loadedDoc!.getDestination(dest);
                }
                if (Array.isArray(dest) && dest[0]) {
                  const idx = await loadedDoc!.getPageIndex(dest[0] as never);
                  pageNumber = idx + 1;
                }
              } catch {
                pageNumber = null;
              }
              const children =
                item.items && item.items.length > 0
                  ? await resolveItems(item.items, level + 1)
                  : [];
              out.push({ title: item.title || 'Untitled section', pageNumber, level, children });
            }
            return out;
          };
          const resolved = await resolveItems(rawOutline, 0);
          if (!cancelled) setOutline(resolved);
        }
      } catch (err) {
        if (!cancelled) {
          setLoadError(
            err instanceof Error
              ? err.message
              : 'Could not render this PDF right now. You can retry or download the original file.'
          );
          setLoading(false);
        }
      }
    };

    void load();

    return () => {
      cancelled = true;
      if (loadingTask) {
        void loadingTask.destroy();
      }
    };
  }, [doc.filePath, retryCount]);

  // Track container dimensions for Fit Width / Fit Page
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const update = () => {
      setContainerSize({
        width: el.clientWidth || 820,
        height: el.clientHeight || 640,
      });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [sidebarOpen, isFullscreen, cssFullscreenFallback]);

  // Listen to native fullscreen exit
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const defaultAspectRatio = basePageSize.height / basePageSize.width;

  const targetPageWidth = useMemo(() => {
    const padX = containerSize.width < 640 ? 20 : 56;
    const padY = 48;
    const availW = Math.max(240, containerSize.width - padX);
    const availH = Math.max(240, containerSize.height - padY);

    if (fitMode === 'width') {
      return Math.min(1150, availW);
    }
    if (fitMode === 'page') {
      const widthByHeight = availH / defaultAspectRatio;
      return Math.max(240, Math.min(availW, widthByHeight));
    }
    // Manual zoom relative to base 780px comfortable textbook page width
    const baseDisplay = Math.min(900, availW);
    return Math.max(240, Math.min(2000, Math.round(baseDisplay * (zoomPercent / 100))));
  }, [containerSize, fitMode, defaultAspectRatio, zoomPercent]);

  const effectiveZoomLabel = useMemo(() => {
    const baseDisplay = Math.max(240, Math.min(900, containerSize.width - 56));
    return Math.round((targetPageWidth / baseDisplay) * 100);
  }, [targetPageWidth, containerSize.width]);

  const registerPageRef = useCallback((pageNumber: number, el: HTMLDivElement | null) => {
    if (el) pageRefs.current.set(pageNumber, el);
    else pageRefs.current.delete(pageNumber);
  }, []);

  const scrollToPage = useCallback(
    (pageNumber: number, behavior: ScrollBehavior = 'smooth') => {
      const clamped = Math.max(1, Math.min(numPages || 1, pageNumber));
      setCurrentPage(clamped);
      setPageInput(String(clamped));
      const el = pageRefs.current.get(clamped);
      if (el && scrollContainerRef.current) {
        const containerTop = scrollContainerRef.current.getBoundingClientRect().top;
        const elTop = el.getBoundingClientRect().top;
        const offset = scrollContainerRef.current.scrollTop + (elTop - containerTop) - 18;
        scrollContainerRef.current.scrollTo({ top: Math.max(0, offset), behavior });
      }
    },
    [numPages]
  );

  // Restore last reading position once PDF is loaded
  useEffect(() => {
    if (!pdf || numPages === 0 || hasRestoredPosition.current) return;
    hasRestoredPosition.current = true;
    const saved = Math.max(1, Math.min(numPages, initialPage || getLocalPosition(doc.id)));
    if (saved > 1) {
      setTimeout(() => scrollToPage(saved, 'auto'), 120);
    }
    recordRecentDoc({
      docId: doc.id,
      title: doc.title,
      courseCode: doc.courseCode,
      topic: doc.topic,
      kind: doc.kind,
      lastPage: saved,
      totalPages: numPages,
    });
  }, [pdf, numPages, doc, initialPage, scrollToPage]);

  // Track visible page on scroll
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || numPages === 0) return;

    let rafId = 0;
    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = container.getBoundingClientRect();
        const midY = rect.top + Math.min(220, rect.height * 0.35);
        let bestPage = currentPage;
        let bestDist = Infinity;
        for (const [pNum, el] of pageRefs.current.entries()) {
          const r = el.getBoundingClientRect();
          const dist = Math.abs(r.top - midY);
          if (r.top <= midY + 40 && r.bottom >= midY - 40) {
            bestPage = pNum;
            break;
          }
          if (dist < bestDist) {
            bestDist = dist;
            bestPage = pNum;
          }
        }
        if (bestPage !== currentPage) {
          setCurrentPage(bestPage);
          setPageInput(String(bestPage));
        }
      });
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      container.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [numPages, currentPage]);

  // Persist reading position locally + recent list whenever currentPage changes
  useEffect(() => {
    if (!numPages) return;
    setLocalPosition(doc.id, currentPage);
    recordRecentDoc({
      docId: doc.id,
      title: doc.title,
      courseCode: doc.courseCode,
      topic: doc.topic,
      kind: doc.kind,
      lastPage: currentPage,
      totalPages: numPages,
    });
  }, [currentPage, numPages, doc]);

  // Debounced cloud sync of lastPage
  useEffect(() => {
    if (!numPages || !hasRestoredPosition.current) return;
    const t = setTimeout(() => {
      void onSaveReaderState(currentPage, annotation);
    }, 2500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput =
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        setSearchOpen(true);
        setTimeout(() => searchInputRef.current?.focus(), 40);
        return;
      }
      if (e.key === 'Escape') {
        if (moreOpen) setMoreOpen(false);
        else if (searchOpen) setSearchOpen(false);
        else if (cssFullscreenFallback) setCssFullscreenFallback(false);
        return;
      }
      if (inInput) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        scrollToPage(currentPage + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        scrollToPage(currentPage - 1);
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        setFitMode('manual');
        setZoomPercent((z) => Math.min(240, z + 15));
      } else if (e.key === '-') {
        e.preventDefault();
        setFitMode('manual');
        setZoomPercent((z) => Math.max(55, z - 15));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentPage, scrollToPage, moreOpen, searchOpen, cssFullscreenFallback]);

  // Full-text search across all pages using PDF.js text layer extraction
  const runSearch = useCallback(
    async (query: string) => {
      const q = query.trim().toLowerCase();
      if (!pdf || !q) {
        setSearchMatches([]);
        setActiveMatchIdx(0);
        setSearching(false);
        return;
      }

      setSearching(true);
      setSearchProgress(0);
      const matches: SearchMatch[] = [];

      for (let p = 1; p <= pdf.numPages; p++) {
        let pageText = textCacheRef.current.get(p);
        if (pageText === undefined) {
          try {
            const page = await pdf.getPage(p);
            const tc = await page.getTextContent();
            pageText = tc.items
              .map((it) => ('str' in it ? it.str : ''))
              .join(' ')
              .replace(/\s+/g, ' ');
            textCacheRef.current.set(p, pageText);
          } catch {
            pageText = '';
          }
        }
        const lower = pageText.toLowerCase();
        let idx = lower.indexOf(q);
        let inPage = 0;
        while (idx !== -1 && matches.length < 150) {
          const start = Math.max(0, idx - 32);
          const end = Math.min(pageText.length, idx + q.length + 44);
          const snippet = `${start > 0 ? '…' : ''}${pageText.slice(start, end)}${end < pageText.length ? '…' : ''}`;
          matches.push({ pageNumber: p, snippet, matchIndexInPage: inPage });
          inPage++;
          idx = lower.indexOf(q, idx + q.length);
        }
        setSearchProgress(Math.round((p / pdf.numPages) * 100));
      }

      setSearchMatches(matches);
      setActiveMatchIdx(0);
      setSearching(false);
      if (matches.length > 0) {
        scrollToPage(matches[0].pageNumber);
      }
    },
    [pdf, scrollToPage]
  );

  const jumpSearchMatch = (delta: number) => {
    if (searchMatches.length === 0) return;
    const next = (activeMatchIdx + delta + searchMatches.length) % searchMatches.length;
    setActiveMatchIdx(next);
    scrollToPage(searchMatches[next].pageNumber);
  };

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
      // Sandboxed iFrame fallback
      setCssFullscreenFallback((v) => !v);
    }
  };

  const handleBookmarkPage = () => {
    const next = togglePageBookmark(doc.id, currentPage);
    setPageBookmarks(next);
  };

  const handleSaveNotes = async () => {
    setSavingNote(true);
    setLocalNote(doc.id, annotation);
    await onSaveReaderState(currentPage, annotation);
    setSavingNote(false);
    setNoteSavedToast(true);
    setTimeout(() => setNoteSavedToast(false), 2000);
  };

  const handleAddHighlight = () => {
    const text = newHighlightText.trim();
    if (!text) return;
    const next = addHighlight({
      docId: doc.id,
      page: currentPage,
      text,
      color: newHighlightColor,
    });
    setHighlights(next);
    setNewHighlightText('');
  };

  const handleToggleOffline = async () => {
    setOfflineBusy(true);
    await onToggleOffline(doc);
    setOfflineBusy(false);
    setMoreOpen(false);
  };

  const matchingPages = useMemo(
    () => new Set(searchMatches.map((m) => m.pageNumber)),
    [searchMatches]
  );
  const activeSearchPage = searchMatches[activeMatchIdx]?.pageNumber ?? null;
  const currentBookmarked = pageBookmarks.includes(currentPage);
  const progressPct = numPages > 0 ? Math.min(100, Math.round((currentPage / numPages) * 100)) : 0;
  const fullViewActive = isFullscreen || cssFullscreenFallback;

  const pageNumbers = useMemo(
    () => Array.from({ length: numPages }, (_, i) => i + 1),
    [numPages]
  );

  const renderOutlineItems = (items: OutlineItem[]) => (
    <ul className="space-y-0.5">
      {items.map((item, idx) => (
        <li key={`${item.title}-${idx}`}>
          <button
            onClick={() => {
              if (item.pageNumber) scrollToPage(item.pageNumber);
            }}
            disabled={!item.pageNumber}
            style={{ paddingLeft: `${8 + item.level * 12}px` }}
            className={`w-full text-left pr-2 py-1.5 rounded text-xs flex items-center justify-between gap-2 transition-colors ${
              item.pageNumber === currentPage
                ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-300 font-medium'
                : item.pageNumber
                  ? 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  : 'text-slate-400 cursor-default'
            }`}
          >
            <span className="truncate">{item.title}</span>
            {item.pageNumber && (
              <span className="text-[10px] font-mono tabular-nums opacity-70 shrink-0">
                {item.pageNumber}
              </span>
            )}
          </button>
          {item.children.length > 0 && renderOutlineItems(item.children)}
        </li>
      ))}
    </ul>
  );

  return (
    <div
      ref={rootRef}
      className={`flex flex-col bg-[#ecebe6] dark:bg-[#0b0f17] border border-slate-200 dark:border-slate-800 overflow-hidden ${
        fullViewActive
          ? 'fixed inset-0 z-50 rounded-none border-0 h-screen w-screen'
          : 'rounded-xl h-[calc(100vh-112px)] min-h-[580px]'
      }`}
    >
      {/* Clean Textbook Reading Toolbar */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-2 sm:px-3 h-12 flex items-center justify-between gap-2 shrink-0 relative z-20">
        {/* Left: Back + Title */}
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
              {doc.title}
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate hidden sm:block leading-tight">
              {doc.courseCode} · {doc.topic}
            </div>
          </div>
        </div>

        {/* Center: Page navigation */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => scrollToPage(currentPage - 1)}
            disabled={currentPage <= 1 || loading}
            className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35"
            title="Previous page"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const parsed = parseInt(pageInput, 10);
              if (!Number.isNaN(parsed)) scrollToPage(parsed);
            }}
            className="flex items-center gap-1"
          >
            <input
              type="text"
              inputMode="numeric"
              value={pageInput}
              onChange={(e) => setPageInput(e.target.value.replace(/[^0-9]/g, ''))}
              onBlur={() => {
                const parsed = parseInt(pageInput, 10);
                if (!Number.isNaN(parsed)) scrollToPage(parsed);
                else setPageInput(String(currentPage));
              }}
              className="w-10 h-7 text-center text-xs font-mono tabular-nums bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded focus:outline-none focus:ring-1 focus:ring-amber-500"
              aria-label="Current page"
            />
            <span className="text-xs font-mono tabular-nums text-slate-500 whitespace-nowrap">
              / {numPages || '—'}
            </span>
          </form>
          <button
            onClick={() => scrollToPage(currentPage + 1)}
            disabled={numPages === 0 || currentPage >= numPages || loading}
            className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35"
            title="Next page"
            aria-label="Next page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Right: Zoom, Search, Bookmark, Night Mode, Fullscreen, Sidebar, More */}
        <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
          <div className="hidden md:flex items-center gap-0.5 border-r border-slate-200 dark:border-slate-800 pr-1.5 mr-0.5">
            <button
              onClick={() => {
                setFitMode('manual');
                setZoomPercent((z) => Math.max(55, z - 15));
              }}
              className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
              title="Zoom out"
              aria-label="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11px] font-mono tabular-nums text-slate-600 dark:text-slate-300 w-9 text-center">
              {effectiveZoomLabel}%
            </span>
            <button
              onClick={() => {
                setFitMode('manual');
                setZoomPercent((z) => Math.min(240, z + 15));
              }}
              className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
              title="Zoom in"
              aria-label="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setFitMode((m) => (m === 'width' ? 'page' : 'width'))}
              className={`px-1.5 py-1 text-[10px] font-medium rounded border transition-colors ${
                fitMode !== 'manual'
                  ? 'border-amber-500/60 text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-500/10'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title={fitMode === 'width' ? 'Switch to Fit Page' : 'Switch to Fit Width'}
            >
              {fitMode === 'page' ? 'Fit Page' : 'Fit Width'}
            </button>
          </div>

          <button
            onClick={() => void handleTypesetCurrentPage(false)}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium transition-colors ${
              sidebarOpen && sidebarTab === 'typeset'
                ? 'bg-emerald-700 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700'
            }`}
            title="Convert current PDF page into computer-typeset text, LaTeX equations & tables"
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Typeset</span>
          </button>

          <button
            onClick={() => {
              setSearchOpen((v) => !v);
              setTimeout(() => searchInputRef.current?.focus(), 40);
            }}
            className={`p-1.5 rounded-lg transition-colors ${
              searchOpen
                ? 'bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            title="Search inside PDF (Ctrl+F)"
            aria-label="Search inside PDF"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            onClick={handleBookmarkPage}
            className={`p-1.5 rounded-lg transition-colors ${
              currentBookmarked
                ? 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            title={currentBookmarked ? `Remove bookmark on page ${currentPage}` : `Bookmark page ${currentPage}`}
            aria-label="Bookmark current page"
          >
            {currentBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setNightMode((n) => !n)}
            className={`p-1.5 rounded-lg transition-colors hidden sm:inline-flex ${
              nightMode
                ? 'bg-slate-800 text-amber-300'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            title={nightMode ? 'Disable reading night mode' : 'Enable reading night mode'}
            aria-label="Toggle reading night mode"
          >
            {nightMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => void toggleFullscreen()}
            className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hidden sm:inline-flex"
            title={fullViewActive ? 'Exit full screen' : 'Full screen reading'}
            aria-label="Toggle full screen"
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
            title="Toggle contents, bookmarks & notes"
            aria-label="Toggle reader sidebar"
          >
            {sidebarOpen ? <PanelRightClose className="w-4 h-4" /> : <PanelRightOpen className="w-4 h-4" />}
          </button>

          {/* More Menu */}
          <div className="relative">
            <button
              onClick={() => setMoreOpen((v) => !v)}
              className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              title="More options"
              aria-label="More options"
            >
              <MoreVertical className="w-4 h-4" />
            </button>
            {moreOpen && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setMoreOpen(false)} />
                <div className="absolute right-0 mt-1.5 w-52 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg py-1 z-40 text-xs">
                  {/* Mobile zoom controls */}
                  <div className="md:hidden px-3 py-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                    <span className="text-slate-500">Zoom ({effectiveZoomLabel}%)</span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          setFitMode('manual');
                          setZoomPercent((z) => Math.max(55, z - 15));
                        }}
                        className="p-1 rounded border border-slate-200 dark:border-slate-700"
                      >
                        <ZoomOut className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          setFitMode('manual');
                          setZoomPercent((z) => Math.min(240, z + 15));
                        }}
                        className="p-1 rounded border border-slate-200 dark:border-slate-700"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setFitMode('width');
                      setMoreOpen(false);
                    }}
                    className="w-full px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between"
                  >
                    <span>Fit to Width</span>
                    {fitMode === 'width' && <Check className="w-3.5 h-3.5 text-amber-600" />}
                  </button>
                  <button
                    onClick={() => {
                      setFitMode('page');
                      setMoreOpen(false);
                    }}
                    className="w-full px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between"
                  >
                    <span>Fit to Page</span>
                    {fitMode === 'page' && <Check className="w-3.5 h-3.5 text-amber-600" />}
                  </button>
                  <button
                    onClick={() => {
                      setNightMode((n) => !n);
                      setMoreOpen(false);
                    }}
                    className="w-full sm:hidden px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2"
                  >
                    {nightMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                    <span>{nightMode ? 'Light Paper' : 'Night Mode'}</span>
                  </button>
                  <button
                    onClick={() => {
                      void toggleFullscreen();
                      setMoreOpen(false);
                    }}
                    className="w-full sm:hidden px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2"
                  >
                    {fullViewActive ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                    <span>{fullViewActive ? 'Exit Fullscreen' : 'Fullscreen'}</span>
                  </button>
                  <div className="my-1 border-t border-slate-100 dark:border-slate-800" />
                  <a
                    href={`${doc.filePath}${doc.filePath.includes('?') ? '&' : '?'}download=1`}
                    download={doc.originalFileName}
                    onClick={() => setMoreOpen(false)}
                    className="w-full px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Original PDF</span>
                  </a>
                  <button
                    onClick={() => void handleToggleOffline()}
                    disabled={offlineBusy}
                    className="w-full px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2"
                  >
                    {isOffline ? <WifiOff className="w-3.5 h-3.5" /> : <HardDriveDownload className="w-3.5 h-3.5" />}
                    <span>{offlineBusy ? 'Updating cache…' : isOffline ? 'Remove Offline Copy' : 'Save for Offline Reading'}</span>
                  </button>
                  <a
                    href={doc.filePath}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setMoreOpen(false)}
                    className="w-full px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Raw File</span>
                  </a>
                  <button
                    onClick={() => {
                      setMoreOpen(false);
                      window.print();
                    }}
                    className="w-full px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print</span>
                  </button>
                  <button
                    onClick={() => {
                      scrollToPage(1);
                      setMoreOpen(false);
                    }}
                    className="w-full px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Jump to Page 1</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Subtle Reading Progress Hairline */}
      <div className="h-[2px] w-full bg-slate-200 dark:bg-slate-800 shrink-0">
        <div
          className="h-full bg-amber-600 dark:bg-amber-500 transition-all duration-200"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Search Bar */}
      {searchOpen && (
        <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-3 py-2 shrink-0 space-y-2">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void runSearch(searchQuery);
            }}
            className="flex items-center gap-2 flex-wrap"
          >
            <div className="relative flex-1 min-w-[180px]">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                ref={searchInputRef}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search terms, theorems, or equations across all pages…"
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
            <button
              type="submit"
              disabled={searching || !searchQuery.trim()}
              className="px-3 py-1.5 text-xs font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg disabled:opacity-40"
            >
              {searching ? `${searchProgress}%` : 'Find'}
            </button>
            {searchMatches.length > 0 && (
              <div className="flex items-center gap-1 text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
                <span>
                  {activeMatchIdx + 1} / {searchMatches.length}
                </span>
                <button
                  type="button"
                  onClick={() => jumpSearchMatch(-1)}
                  className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
                  title="Previous match"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpSearchMatch(1)}
                  className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
                  title="Next match"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
              aria-label="Close search"
            >
              <X className="w-4 h-4" />
            </button>
          </form>
          {searchMatches.length > 0 && (
            <div className="flex gap-1.5 overflow-x-auto pb-0.5">
              {searchMatches.slice(0, 14).map((m, idx) => (
                <button
                  key={`${m.pageNumber}-${m.matchIndexInPage}-${idx}`}
                  onClick={() => {
                    setActiveMatchIdx(idx);
                    scrollToPage(m.pageNumber);
                  }}
                  className={`shrink-0 max-w-[220px] px-2 py-1 rounded border text-left text-[11px] truncate transition-colors ${
                    idx === activeMatchIdx
                      ? 'border-amber-500 bg-amber-50 dark:bg-amber-500/15 text-slate-900 dark:text-amber-100'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="font-mono font-semibold mr-1">p.{m.pageNumber}</span>
                  <span>{m.snippet}</span>
                </button>
              ))}
            </div>
          )}
          {!searching && searchQuery.trim() && searchMatches.length === 0 && textCacheRef.current.size > 0 && (
            <div className="text-[11px] text-slate-500">
              No text matches found. Scanned image-only PDFs may not contain searchable text.
            </div>
          )}
        </div>
      )}

      {/* Main Split Reading Body */}
      <div className="flex flex-1 min-h-0 overflow-hidden relative">
        {/* Paper Viewport */}
        <div
          ref={scrollContainerRef}
          className={`flex-1 overflow-y-auto overflow-x-auto px-3 sm:px-6 py-5 ${
            nightMode ? 'bg-[#090c12]' : 'bg-[#ecebe6] dark:bg-[#0b0f17]'
          }`}
        >
          {loading ? (
            <div className="h-full flex flex-col items-center justify-center gap-3 text-slate-600 dark:text-slate-400">
              <Loader2 className="w-7 h-7 animate-spin text-amber-600" />
              <div className="text-sm font-medium">Rendering textbook PDF…</div>
              <div className="text-xs text-slate-500 max-w-xs text-center truncate">
                {doc.originalFileName}
              </div>
            </div>
          ) : loadError ? (
            <div className="h-full flex items-center justify-center p-6">
              <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 text-center space-y-3">
                <FileText className="w-9 h-9 text-slate-400 mx-auto" />
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Unable to display PDF inline
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{loadError}</p>
                <div className="flex items-center justify-center gap-2 pt-2">
                  <button
                    onClick={() => setRetryCount((c) => c + 1)}
                    className="px-3.5 py-1.5 text-xs font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg"
                  >
                    Retry
                  </button>
                  <a
                    href={`${doc.filePath}${doc.filePath.includes('?') ? '&' : '?'}download=1`}
                    download={doc.originalFileName}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download PDF
                  </a>
                </div>
              </div>
            </div>
          ) : pdf ? (
            <div className="space-y-5 pb-10">
              {pageNumbers.map((pNum) => (
                <PdfPageCanvas
                  key={`${pNum}-${nightMode ? 'n' : 'd'}`}
                  pdf={pdf}
                  pageNumber={pNum}
                  targetWidth={targetPageWidth}
                  defaultAspectRatio={defaultAspectRatio}
                  nightMode={nightMode}
                  isSearchMatch={matchingPages.has(pNum)}
                  isCurrentSearchPage={activeSearchPage === pNum}
                  isBookmarked={pageBookmarks.includes(pNum)}
                  farUnload={numPages > 60 && Math.abs(pNum - currentPage) > 10}
                  registerRef={registerPageRef}
                />
              ))}
            </div>
          ) : null}
        </div>

        {/* Collapsible Reader Sidebar (Contents / Bookmarks / Notes & Highlights / Info) */}
        {sidebarOpen && (
          <aside className="w-full sm:w-80 shrink-0 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col absolute sm:relative inset-y-0 right-0 z-20 shadow-xl sm:shadow-none">
            <div className="grid grid-cols-5 border-b border-slate-200 dark:border-slate-800 text-[10px] shrink-0">
              {(
                [
                  { id: 'contents', label: 'Index', icon: List },
                  { id: 'typeset', label: 'Typeset', icon: FileText },
                  { id: 'bookmarks', label: 'Marks', icon: Bookmark },
                  { id: 'notes', label: 'Notes', icon: StickyNote },
                  { id: 'info', label: 'Info', icon: Info },
                ] as const
              ).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setSidebarTab(id)}
                  className={`py-2.5 flex flex-col items-center gap-0.5 border-b-2 transition-colors ${
                    sidebarTab === id
                      ? 'border-amber-600 text-slate-900 dark:text-amber-400 font-medium'
                      : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-4">
              {sidebarTab === 'contents' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      {outline.length > 0 ? 'Table of Contents' : 'Jump to Page'}
                    </span>
                    <button
                      onClick={() => setSidebarOpen(false)}
                      className="sm:hidden p-1 text-slate-500"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  {outline.length > 0 ? (
                    renderOutlineItems(outline)
                  ) : (
                    <div className="space-y-3">
                      <p className="text-xs text-slate-500 leading-relaxed">
                        This PDF has no embedded outline. Jump quickly to any page below.
                      </p>
                      <div className="grid grid-cols-5 gap-1.5">
                        {pageNumbers.map((p) => (
                          <button
                            key={p}
                            onClick={() => scrollToPage(p)}
                            className={`py-1.5 text-xs font-mono tabular-nums rounded border transition-colors ${
                              p === currentPage
                                ? 'bg-slate-900 text-white border-slate-900 dark:bg-amber-500 dark:text-slate-950 dark:border-amber-500'
                                : pageBookmarks.includes(p)
                                  ? 'border-amber-500/70 bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300'
                                  : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {sidebarTab === 'typeset' && (
                <div className="space-y-3 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      Page {currentPage} — Typeset Text
                    </span>
                    <button
                      onClick={() => void handleTypesetCurrentPage(Boolean(currentTypeset))}
                      disabled={typesetting}
                      className="text-[11px] font-medium text-amber-700 dark:text-amber-400 hover:underline disabled:opacity-50"
                    >
                      {typesetting ? 'Converting…' : currentTypeset ? 'Re-convert' : 'Convert'}
                    </button>
                  </div>
                  {typesetError && (
                    <div className="p-2.5 rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300 leading-relaxed">
                      {typesetError}
                    </div>
                  )}
                  {typesetting && (
                    <div className="py-8 flex flex-col items-center gap-2 text-slate-500">
                      <Loader2 className="w-5 h-5 animate-spin text-amber-600" />
                      <span>Converting page {currentPage} into clean text, LaTeX & tables…</span>
                    </div>
                  )}
                  {!typesetting && currentTypeset ? (
                    <div className="space-y-4">
                      <div className="pb-2 border-b border-slate-200 dark:border-slate-800">
                        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {currentTypeset.title}
                        </div>
                        <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                          {currentTypeset.topic} · saved for class
                        </div>
                      </div>
                      <MathRichNotes text={currentTypeset.markdown} />
                      {currentTypeset.keyEquations.length > 0 && (
                        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
                          <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                            Key Equations
                          </div>
                          {currentTypeset.keyEquations.map((eq, k) => (
                            <div
                              key={k}
                              className="p-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1"
                            >
                              <div className="font-semibold text-slate-800 dark:text-slate-200 text-[11px]">
                                {eq.label}
                              </div>
                              <div className="overflow-x-auto">
                                <MathFormula expression={eq.expression} />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : !typesetting ? (
                    <div className="py-6 text-center space-y-3">
                      <p className="text-slate-500 leading-relaxed">
                        Convert scanned or handwritten slides on page {currentPage} into clean computer-typeset text with LaTeX equations and summary tables.
                      </p>
                      <button
                        onClick={() => void handleTypesetCurrentPage(false)}
                        className="w-full py-2 px-3 rounded-lg bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 font-medium hover:opacity-90"
                      >
                        Convert Page {currentPage}
                      </button>
                    </div>
                  ) : null}
                </div>
              )}

              {sidebarTab === 'bookmarks' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      Saved Pages ({pageBookmarks.length})
                    </span>
                    <button
                      onClick={handleBookmarkPage}
                      className="text-xs font-medium text-amber-700 dark:text-amber-400 hover:underline"
                    >
                      {currentBookmarked ? `Unmark p.${currentPage}` : `Mark p.${currentPage}`}
                    </button>
                  </div>
                  {pageBookmarks.length === 0 ? (
                    <p className="text-xs text-slate-500 py-4 text-center">
                      Click the bookmark icon in the toolbar to save important pages for quick revision.
                    </p>
                  ) : (
                    <div className="space-y-1.5">
                      {pageBookmarks.map((p) => (
                        <div
                          key={p}
                          className="flex items-center justify-between px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40"
                        >
                          <button
                            onClick={() => scrollToPage(p)}
                            className="text-xs font-medium text-slate-800 dark:text-slate-200 flex items-center gap-2"
                          >
                            <BookmarkCheck className="w-3.5 h-3.5 text-amber-600" />
                            <span>Page {p}</span>
                          </button>
                          <button
                            onClick={() => setPageBookmarks(togglePageBookmark(doc.id, p))}
                            className="text-slate-400 hover:text-rose-600"
                            title="Remove bookmark"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {sidebarTab === 'notes' && (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                        Personal Notes
                      </span>
                      <button
                        onClick={() => setNotePreview((v) => !v)}
                        className="text-[11px] text-amber-700 dark:text-amber-400 hover:underline"
                      >
                        {notePreview ? 'Edit' : 'Preview Math'}
                      </button>
                    </div>
                    {notePreview ? (
                      <div className="min-h-[140px] p-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg leading-relaxed whitespace-pre-line">
                        {annotation.trim() ? (
                          <MathText text={annotation} />
                        ) : (
                          <span className="text-slate-400">No notes written yet.</span>
                        )}
                      </div>
                    ) : (
                      <textarea
                        value={annotation}
                        onChange={(e) => setAnnotation(e.target.value)}
                        rows={7}
                        placeholder="Record key takeaways, page references, or LaTeX formulas (e.g. $E = mc^2$ or \ce{H2SO4})..."
                        className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg resize-y focus:outline-none focus:ring-1 focus:ring-amber-500"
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

                  {/* Page Highlights / Excerpts */}
                  <div className="space-y-2.5 pt-3 border-t border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      <Highlighter className="w-3.5 h-3.5" />
                      <span>Highlights on Page {currentPage}</span>
                    </div>
                    <textarea
                      value={newHighlightText}
                      onChange={(e) => setNewHighlightText(e.target.value)}
                      rows={2}
                      placeholder="Paste or type an excerpt/formula from this page to highlight…"
                      className="w-full p-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg resize-none"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        {(['amber', 'emerald', 'sky'] as const).map((color) => (
                          <button
                            key={color}
                            onClick={() => setNewHighlightColor(color)}
                            className={`w-5 h-5 rounded-full border-2 ${
                              color === 'amber'
                                ? 'bg-amber-300'
                                : color === 'emerald'
                                  ? 'bg-emerald-300'
                                  : 'bg-sky-300'
                            } ${newHighlightColor === color ? 'border-slate-900 dark:border-white' : 'border-transparent'}`}
                            title={`${color} highlight`}
                          />
                        ))}
                      </div>
                      <button
                        onClick={handleAddHighlight}
                        disabled={!newHighlightText.trim()}
                        className="px-2.5 py-1 text-xs font-medium border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
                      >
                        Add Highlight
                      </button>
                    </div>
                    {highlights.length > 0 && (
                      <div className="space-y-2 pt-1">
                        {highlights.map((h) => (
                          <div
                            key={h.id}
                            className={`p-2.5 rounded-lg border text-xs space-y-1 ${HIGHLIGHT_STYLES[h.color]}`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <button
                                onClick={() => scrollToPage(h.page)}
                                className="font-mono text-[10px] font-semibold underline"
                              >
                                Page {h.page}
                              </button>
                              <button
                                onClick={() => setHighlights(removeHighlight(doc.id, h.id))}
                                className="opacity-60 hover:opacity-100"
                                title="Delete highlight"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                            <div className="leading-relaxed">
                              <MathText text={h.text} />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {sidebarTab === 'info' && (
                <div className="space-y-3 text-xs">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Document Hierarchy
                  </div>
                  <dl className="space-y-2.5 divide-y divide-slate-100 dark:divide-slate-800">
                    <div className="pt-1">
                      <dt className="text-slate-400">University</dt>
                      <dd className="font-medium text-slate-800 dark:text-slate-200">{doc.university}</dd>
                    </div>
                    <div className="pt-2">
                      <dt className="text-slate-400">Department</dt>
                      <dd className="font-medium text-slate-800 dark:text-slate-200">{doc.department}</dd>
                    </div>
                    <div className="pt-2">
                      <dt className="text-slate-400">Course</dt>
                      <dd className="font-medium text-slate-800 dark:text-slate-200">
                        {doc.courseCode} — {doc.courseTitle}
                      </dd>
                    </div>
                    <div className="pt-2">
                      <dt className="text-slate-400">Topic</dt>
                      <dd className="font-medium text-slate-800 dark:text-slate-200">{doc.topic}</dd>
                    </div>
                    <div className="pt-2">
                      <dt className="text-slate-400">Original File</dt>
                      <dd className="font-mono text-[11px] break-all text-slate-700 dark:text-slate-300">
                        {doc.originalFileName}
                      </dd>
                    </div>
                    <div className="pt-2 flex justify-between">
                      <div>
                        <dt className="text-slate-400">Size</dt>
                        <dd className="font-mono tabular-nums">{formatBytes(doc.fileSizeBytes)}</dd>
                      </div>
                      <div>
                        <dt className="text-slate-400">Pages</dt>
                        <dd className="font-mono tabular-nums">{numPages || '—'}</dd>
                      </div>
                      <div>
                        <dt className="text-slate-400">Offline</dt>
                        <dd className={isOffline ? 'text-emerald-600 dark:text-emerald-400 font-medium' : 'text-slate-500'}>
                          {isOffline ? 'Cached' : 'Online'}
                        </dd>
                      </div>
                    </div>
                  </dl>
                  <div className="pt-2">
                    <button
                      onClick={() => void handleToggleOffline()}
                      disabled={offlineBusy}
                      className="w-full py-2 px-3 rounded-lg border border-slate-200 dark:border-slate-700 font-medium hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      {offlineBusy ? 'Saving…' : isOffline ? 'Remove Offline Copy' : 'Cache for Offline Reading'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
