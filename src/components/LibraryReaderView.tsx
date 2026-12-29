import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Bookmark,
  ChevronDown,
  ChevronRight,
  Clock,
  Download,
  FileText,
  FolderOpen,
  FolderSync,
  HardDrive,
  HardDriveDownload,
  Image as ImageIcon,
  Images,
  Layers,
  Search,
  WifiOff,
} from 'lucide-react';
import {
  ALL_CURRICULA,
  getCurriculumForCourse,
  getCurriculumStats,
  type CurriculumTopic,
  type TopicSlideRef,
} from '../data/curriculum';
import { fetchProjectFiles } from '../lib/files';
import { formatBytes } from '../lib/platformConfig';
import {
  buildDocumentHierarchy,
  cacheDocumentOffline,
  getLocalPosition,
  getOfflineDocIds,
  getPageBookmarks,
  getRecentDocs,
  removeDocumentOffline,
  toMaterialStub,
  type LocalUploadedFile,
  type ReaderDocument,
  type RecentDocEntry,
} from '../lib/documentOrganizer';
import {
  fetchSlideTranscriptions,
  type SlideTranscription,
  type TranscriptionMap,
} from '../lib/transcriptions';
import type { Course, Material, UserProgress } from '../types/academic';
import { PdfReader } from './PdfReader';
import { ImageNotesReader } from './ImageNotesReader';
import { TopicStudyView } from './TopicStudyView';

interface LibraryReaderViewProps {
  courses: Course[];
  materials: Material[];
  progress: UserProgress[];
  initialCourseId?: string;
  onSignInPrompt?: () => void;
  onNavigate?: (section: 'practice', courseId?: string) => void;
  onSaveReaderState: (material: Material, lastPage: number, annotation: string) => Promise<void>;
  onToggleBookmark: (material: Material) => Promise<void>;
}

export function LibraryReaderView({
  courses,
  materials,
  progress,
  initialCourseId,
  onSignInPrompt,
  onNavigate,
  onSaveReaderState,
  onToggleBookmark,
}: LibraryReaderViewProps) {
  const [courseFilter, setCourseFilter] = useState(initialCourseId || 'all');
  const [searchTerm, setSearchTerm] = useState('');
  const [offlineOnly, setOfflineOnly] = useState(false);
  const [digitizedOnly, setDigitizedOnly] = useState(false);
  const [localFiles, setLocalFiles] = useState<LocalUploadedFile[]>([]);
  const [transcriptions, setTranscriptions] = useState<TranscriptionMap>({});
  const [loadingFiles, setLoadingFiles] = useState(true);
  const [browseMode, setBrowseMode] = useState<'topic' | 'folder'>('topic');
  const [activeTopicState, setActiveTopicState] = useState<{
    courseId: string;
    topicId: string;
  } | null>(null);
  const [activeDoc, setActiveDoc] = useState<ReaderDocument | null>(null);
  const [activeViewMode, setActiveViewMode] = useState<'typeset' | 'split' | 'photo' | 'book' | undefined>(undefined);
  const [offlineIds, setOfflineIds] = useState<string[]>(() => getOfflineDocIds());
  const [recents, setRecents] = useState<RecentDocEntry[]>(() => getRecentDocs());
  const [expandedCourses, setExpandedCourses] = useState<Record<string, boolean>>({});
  const [busyOfflineId, setBusyOfflineId] = useState<string | null>(null);

  useEffect(() => {
    if (initialCourseId) {
      setCourseFilter(initialCourseId);
      setExpandedCourses((prev) => ({ ...prev, [initialCourseId]: true }));
    }
  }, [initialCourseId]);

  useEffect(() => {
    setLoadingFiles(true);
    Promise.all([
      fetchProjectFiles()
        .then((data) => (Array.isArray(data.files) ? (data.files as LocalUploadedFile[]) : []))
        .catch(() => [] as LocalUploadedFile[]),
      fetchSlideTranscriptions(),
    ])
      .then(([files, tMap]) => {
        setLocalFiles(files);
        setTranscriptions(tMap);
      })
      .finally(() => setLoadingFiles(false));
  }, []);

  const handleTranscriptionUpdated = useCallback((t: SlideTranscription) => {
    setTranscriptions((prev) => ({ ...prev, [t.filePath]: t }));
  }, []);

  const allowedCourseIds = useMemo(() => new Set(courses.map((c) => c.id)), [courses]);
  const allowedCourseCodes = useMemo(
    () => new Set(courses.map((c) => c.code.replace(/\s+/g, '').toUpperCase())),
    [courses]
  );

  const registeredCurricula = useMemo(
    () =>
      ALL_CURRICULA.filter(
        (cur) =>
          allowedCourseIds.has(cur.courseId) ||
          allowedCourseCodes.has(cur.courseCode.replace(/\s+/g, '').toUpperCase())
      ),
    [allowedCourseIds, allowedCourseCodes]
  );

  // Reset courseFilter if currently selected course is no longer registered
  useEffect(() => {
    if (courseFilter !== 'all' && !allowedCourseIds.has(courseFilter)) {
      setCourseFilter('all');
    }
  }, [courseFilter, allowedCourseIds]);

  const { allDocs, courseGroups } = useMemo(() => {
    const raw = buildDocumentHierarchy(courses, materials, localFiles);
    const matchesAllowed = (courseId: string, courseCode: string) =>
      allowedCourseIds.has(courseId) ||
      allowedCourseCodes.has(courseCode.replace(/\s+/g, '').toUpperCase());
    return {
      allDocs: raw.allDocs.filter((d) => matchesAllowed(d.courseId, d.courseCode)),
      courseGroups: raw.courseGroups.filter((g) => matchesAllowed(g.courseId, g.courseCode)),
    };
  }, [courses, materials, localFiles, allowedCourseIds, allowedCourseCodes]);

  // Count how many images inside a doc already have computer-typeset text
  const getDigitizedInfo = useCallback(
    (doc: ReaderDocument): { digitized: number; total: number } => {
      if (doc.kind === 'image_sequence' && doc.images && doc.images.length > 0) {
        const digitized = doc.images.filter((im) => Boolean(transcriptions[im.filePath]?.markdown)).length;
        return { digitized, total: doc.images.length };
      }
      if (doc.kind === 'image') {
        return { digitized: transcriptions[doc.filePath]?.markdown ? 1 : 0, total: 1 };
      }
      return { digitized: 0, total: 0 };
    },
    [transcriptions]
  );

  const digitizedDocCount = useMemo(
    () => allDocs.filter((d) => getDigitizedInfo(d).digitized > 0).length,
    [allDocs, getDigitizedInfo]
  );

  const totalDigitizedSlides = useMemo(
    () => Object.keys(transcriptions).filter((k) => !k.includes('#page=')).length,
    [transcriptions]
  );

  // Locate primary MTH103 digitized handwritten deck for one-click launch banner
  const mth103Deck = useMemo(
    () =>
      allDocs.find(
        (d) =>
          d.courseCode.replace(/\s+/g, '').toUpperCase() === 'MTH103' &&
          d.kind === 'image_sequence' &&
          getDigitizedInfo(d).digitized > 0
      ) || null,
    [allDocs, getDigitizedInfo]
  );

  const filteredGroups = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    const offlineSet = new Set(offlineIds);

    return courseGroups
      .filter((g) => courseFilter === 'all' || g.courseId === courseFilter)
      .map((g) => {
        const topics = g.topics
          .map((t) => ({
            ...t,
            documents: t.documents.filter((d) => {
              if (offlineOnly && !offlineSet.has(d.id)) return false;
              if (digitizedOnly && getDigitizedInfo(d).digitized === 0) return false;
              if (!term) return true;
              const trMatch =
                (d.kind === 'image' && (transcriptions[d.filePath]?.title || '').toLowerCase().includes(term)) ||
                (d.kind === 'image_sequence' &&
                  (d.images || []).some((im) =>
                    (transcriptions[im.filePath]?.title || '').toLowerCase().includes(term)
                  ));
              return (
                trMatch ||
                d.title.toLowerCase().includes(term) ||
                d.originalFileName.toLowerCase().includes(term) ||
                d.topic.toLowerCase().includes(term) ||
                d.courseCode.toLowerCase().includes(term) ||
                d.courseTitle.toLowerCase().includes(term) ||
                d.department.toLowerCase().includes(term)
              );
            }),
          }))
          .filter((t) => t.documents.length > 0);
        return {
          ...g,
          topics,
          visibleCount: topics.reduce((sum, t) => sum + t.documents.length, 0),
        };
      })
      .filter((g) => g.visibleCount > 0);
  }, [courseGroups, courseFilter, searchTerm, offlineOnly, digitizedOnly, offlineIds, getDigitizedInfo, transcriptions]);

  const totalVisibleDocs = useMemo(
    () => filteredGroups.reduce((sum, g) => sum + g.visibleCount, 0),
    [filteredGroups]
  );

  const toggleCourse = (courseId: string) => {
    setExpandedCourses((prev) => ({ ...prev, [courseId]: !prev[courseId] }));
  };

  const handleToggleOffline = useCallback(
    async (doc: ReaderDocument) => {
      setBusyOfflineId(doc.id);
      const currentlyOffline = offlineIds.includes(doc.id);
      if (currentlyOffline) {
        await removeDocumentOffline(doc);
        setOfflineIds(getOfflineDocIds());
      } else {
        await cacheDocumentOffline(doc);
        setOfflineIds(getOfflineDocIds());
      }
      setBusyOfflineId(null);
    },
    [offlineIds]
  );

  const handleOpenDoc = (doc: ReaderDocument, mode?: 'typeset' | 'split' | 'photo' | 'book') => {
    setActiveViewMode(mode);
    setActiveDoc(doc);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleCloseReader = () => {
    setActiveDoc(null);
    setActiveViewMode(undefined);
    setRecents(getRecentDocs());
  };

  const isDocBookmarked = (doc: ReaderDocument) => {
    const stubId = doc.firestoreMaterialId || doc.id;
    return (
      progress.some((p) => p.itemType === 'material' && p.itemId === stubId && p.bookmarked) ||
      getPageBookmarks(doc.id).length > 0
    );
  };

  const getSavedState = (doc: ReaderDocument) => {
    const stubId = doc.firestoreMaterialId || doc.id;
    const saved = progress.find((p) => p.itemType === 'material' && p.itemId === stubId);
    return {
      page: saved?.lastPage || getLocalPosition(doc.id),
      annotation: saved?.annotation || '',
    };
  };

  const handleOpenSlideRef = useCallback(
    (course: Course, topic: CurriculumTopic, ref: TopicSlideRef) => {
      // Reuse existing ReaderDocument if it matches by exact filePath (keeps recents/bookmarks/offline synced)
      const matched = allDocs.find((d) => {
        if (d.filePath === ref.filePath) return true;
        if (d.images && d.images.some((im) => im.filePath === ref.filePath)) return true;
        return false;
      });
      if (matched && ref.kind === 'pdf') {
        handleOpenDoc(matched);
        return;
      }
      if (ref.kind === 'image_note') {
        const fileName = ref.filePath.split('/').pop() || `${ref.label}.jpg`;
        const singleImgDoc: ReaderDocument = {
          id: `topic-img:${ref.filePath}`,
          kind: 'image',
          university: course.institution || 'Obafemi Awolowo University',
          department: course.department || course.faculty || 'General',
          courseId: course.id,
          courseCode: course.code,
          courseTitle: course.title,
          topic: topic.title,
          title: transcriptions[ref.filePath]?.title || ref.label,
          description: ref.summary,
          filePath: ref.filePath,
          originalFileName: decodeURIComponent(fileName),
          mimeType: 'image/jpeg',
          fileSizeBytes: 0,
        };
        handleOpenDoc(singleImgDoc, 'typeset');
        return;
      }
      const fileName = ref.filePath.split('/').pop() || `${ref.label}.pdf`;
      handleOpenDoc({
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
      });
    },
    [allDocs, transcriptions]
  );

  // Full Topic-by-Topic Note + Mapped Slides View launched from library
  if (activeTopicState) {
    const cur = getCurriculumForCourse(activeTopicState.courseId);
    const topic = cur?.topics.find((t) => t.id === activeTopicState.topicId) || null;
    const course =
      courses.find((c) => c.id === activeTopicState.courseId) ||
      ({
        id: activeTopicState.courseId,
        code: cur?.courseCode || '',
        title: cur?.title || '',
        institution: 'Obafemi Awolowo University',
      } as Course);

    if (cur && topic) {
      return (
        <TopicStudyView
          course={course}
          topic={topic}
          allCourseTopics={cur.topics}
          transcriptions={transcriptions}
          completed={progress.some(
            (p) => p.itemType === 'topic' && p.itemId === topic.id && p.completed
          )}
          bookmarked={progress.some(
            (p) => p.itemType === 'topic' && p.itemId === topic.id && p.bookmarked
          )}
          onBack={() => setActiveTopicState(null)}
          onSelectTopic={(topicId) => {
            setActiveTopicState({ courseId: cur.courseId, topicId });
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
          onToggleComplete={() => {}}
          onToggleBookmark={() => {}}
          onPractice={() => {
            if (onNavigate) {
              onNavigate('practice', course.id);
            } else {
              setActiveTopicState(null);
            }
          }}
          onSignInPrompt={onSignInPrompt}
        />
      );
    }
  }

  // Active reader takeover
  if (activeDoc) {
    const saved = getSavedState(activeDoc);
    const isOffline = offlineIds.includes(activeDoc.id);
    const stub = toMaterialStub(activeDoc);

    if (activeDoc.kind === 'pdf') {
      return (
        <PdfReader
          doc={activeDoc}
          initialPage={saved.page}
          initialAnnotation={saved.annotation}
          isOffline={isOffline}
          onToggleOffline={handleToggleOffline}
          onSaveReaderState={(page, annotation) => onSaveReaderState(stub, page, annotation)}
          onSignInPrompt={onSignInPrompt}
          onBack={handleCloseReader}
        />
      );
    }

    if (activeDoc.kind === 'image' || activeDoc.kind === 'image_sequence') {
      return (
        <ImageNotesReader
          doc={activeDoc}
          initialPage={saved.page}
          initialAnnotation={saved.annotation}
          initialViewMode={activeViewMode}
          transcriptions={transcriptions}
          onTranscriptionUpdated={handleTranscriptionUpdated}
          isOffline={isOffline}
          onToggleOffline={handleToggleOffline}
          onSaveReaderState={(page, annotation) => onSaveReaderState(stub, page, annotation)}
          onSignInPrompt={onSignInPrompt}
          onBack={handleCloseReader}
        />
      );
    }

    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-4">
        <FileText className="w-10 h-10 text-slate-400 mx-auto" />
        <div className="space-y-1">
          <div className="text-base font-semibold text-slate-900 dark:text-slate-100">{activeDoc.title}</div>
          <div className="text-xs text-slate-500">
            {activeDoc.courseCode} · {activeDoc.topic} · {formatBytes(activeDoc.fileSizeBytes)}
          </div>
        </div>
        <p className="text-xs text-slate-500 max-w-md mx-auto">
          This document format is best opened with a desktop or mobile office viewer after download.
        </p>
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={handleCloseReader}
            className="px-4 py-2 text-xs font-medium border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            Back to Library
          </button>
          <a
            href={`${activeDoc.filePath}?download=1`}
            download={activeDoc.originalFileName}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg"
          >
            <Download className="w-3.5 h-3.5" />
            Download File
          </a>
        </div>
      </div>
    );
  }

  const recentMatches = recents
    .map((entry) => ({
      entry,
      doc: allDocs.find((d) => d.id === entry.docId),
    }))
    .filter((x): x is { entry: RecentDocEntry; doc: ReaderDocument } => Boolean(x.doc))
    .slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
            Academic Document Library
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Browse every uploaded PDF and digitized handwritten note topic-by-topic with full study notes, or switch to the raw folder view.
          </p>
        </div>
        <div className="flex flex-col sm:items-end gap-2 shrink-0">
          <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-900 rounded-lg">
            <button
              onClick={() => setBrowseMode('topic')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                browseMode === 'topic'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              By Topic
            </button>
            <button
              onClick={() => setBrowseMode('folder')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                browseMode === 'folder'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <FolderOpen className="w-3.5 h-3.5" />
              By Folder
            </button>
          </div>
          <div className="text-xs font-mono text-slate-500 tabular-nums whitespace-nowrap">
            {registeredCurricula.reduce((sum, c) => sum + c.topics.length, 0)} topics · {totalVisibleDocs} files · {totalDigitizedSlides} digitized
          </div>
        </div>
      </div>

      {/* Highlight Card for Digitized Handwritten Vector Notes */}
      {mth103Deck && (
        <section className="rounded-xl border border-amber-300/70 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-950/20 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="text-[11px] font-mono uppercase tracking-wider text-amber-800 dark:text-amber-400">
              Handwritten Notes Converted to Computer-Typeset Text
            </div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              MTH 103 — {mth103Deck.title}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {getDigitizedInfo(mth103Deck).digitized} of {getDigitizedInfo(mth103Deck).total} handwritten pages ready with rendered LaTeX vector equations, summary equation tables, and side-by-side photo comparison.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => handleOpenDoc(mth103Deck, 'book')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Read Full Chapter
            </button>
            <button
              onClick={() => handleOpenDoc(mth103Deck, 'split')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              Split Compare
            </button>
          </div>
        </section>
      )}

      {/* Recently Opened Strip */}
      {recentMatches.length > 0 && (
        <section className="space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            <span>Continue Reading</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {recentMatches.map(({ entry, doc }) => (
              <button
                key={doc.id}
                onClick={() => handleOpenDoc(doc)}
                className="text-left p-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-amber-500/70 transition-colors space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
                  <span>{doc.courseCode}</span>
                  <span className="tabular-nums">
                    {doc.kind === 'image_sequence'
                      ? `Slide ${entry.lastPage}${entry.totalPages ? `/${entry.totalPages}` : ''}`
                      : `p.${entry.lastPage}${entry.totalPages ? `/${entry.totalPages}` : ''}`}
                  </span>
                </div>
                <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                  {doc.title}
                </div>
                <div className="text-[11px] text-slate-500 truncate">{doc.topic}</div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Search, Course Filter, Digitized Toggle & Offline Filter */}
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative flex-1 min-w-[220px] max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search courses, topics, PDFs, or digitized slides…"
            className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
          />
        </div>
        <select
          value={courseFilter}
          onChange={(e) => {
            setCourseFilter(e.target.value);
            if (e.target.value !== 'all') {
              setExpandedCourses((prev) => ({ ...prev, [e.target.value]: true }));
            }
          }}
          className="px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg"
        >
          <option value="all">All courses ({allDocs.length})</option>
          {courseGroups.map((g) => (
            <option key={g.courseId} value={g.courseId}>
              {g.courseCode} — {g.totalDocs} item{g.totalDocs === 1 ? '' : 's'}
            </option>
          ))}
        </select>
        <button
          onClick={() => setDigitizedOnly((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors ${
            digitizedOnly
              ? 'bg-emerald-700 text-white border-emerald-700'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Typeset ({digitizedDocCount})</span>
        </button>
        <button
          onClick={() => setOfflineOnly((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors ${
            offlineOnly
              ? 'bg-slate-900 text-white border-slate-900 dark:bg-amber-500 dark:text-slate-950 dark:border-amber-500'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <HardDriveDownload className="w-3.5 h-3.5" />
          <span>Offline ({offlineIds.length})</span>
        </button>
      </div>

      {/* Quick Course Tabs */}
      {courseGroups.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setCourseFilter('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
              courseFilter === 'all'
                ? 'bg-slate-900 text-white border-slate-900 dark:bg-amber-500 dark:text-slate-950 dark:border-amber-500'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            All <span className="font-mono opacity-75 ml-1">{allDocs.length}</span>
          </button>
          {courseGroups.map((g) => (
            <button
              key={g.courseId}
              onClick={() => {
                setCourseFilter(g.courseId);
                setExpandedCourses((prev) => ({ ...prev, [g.courseId]: true }));
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                courseFilter === g.courseId
                  ? 'bg-slate-900 text-white border-slate-900 dark:bg-amber-500 dark:text-slate-950 dark:border-amber-500'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {g.courseCode} <span className="font-mono opacity-75 ml-1">{g.totalDocs}</span>
            </button>
          ))}
        </div>
      )}

      {loadingFiles && allDocs.length === 0 && (
        <div className="text-sm text-slate-500 py-8 text-center">Scanning uploaded course folders…</div>
      )}

      {/* BY TOPIC BROWSE MODE: Course -> Topic -> Mapped Slides + Full Note */}
      {browseMode === 'topic' ? (() => {
        const term = searchTerm.trim().toLowerCase();
        const visibleCurricula = registeredCurricula.filter(
          (c) => courseFilter === 'all' || c.courseId === courseFilter
        )
          .map((cur) => {
            const topics = cur.topics.filter((t) => {
              if (digitizedOnly && !t.slideRefs.some((r) => r.kind === 'image_note')) return false;
              if (!term) return true;
              return (
                cur.courseCode.toLowerCase().includes(term) ||
                cur.title.toLowerCase().includes(term) ||
                t.title.toLowerCase().includes(term) ||
                t.slideRefs.some((r) => r.label.toLowerCase().includes(term))
              );
            });
            return { cur, topics };
          })
          .filter((x) => x.topics.length > 0);

        if (visibleCurricula.length === 0) {
          return (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-2">
              <Layers className="w-7 h-7 text-slate-400 mx-auto" />
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                No matching topics
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Try clearing your search or switching courses.
              </p>
            </div>
          );
        }

        return (
          <div className="space-y-4">
            {visibleCurricula.map(({ cur, topics }) => {
              const stats = getCurriculumStats(cur);
              const course =
                courses.find((c) => c.id === cur.courseId) ||
                ({
                  id: cur.courseId,
                  code: cur.courseCode,
                  title: cur.title,
                  institution: 'Obafemi Awolowo University',
                } as Course);
              const isExpanded =
                Boolean(term) ||
                courseFilter !== 'all' ||
                digitizedOnly ||
                Boolean(expandedCourses[cur.courseId]);

              return (
                <section
                  key={cur.courseId}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => toggleCourse(cur.courseId)}
                    className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          Provisional OAU 100-Level Curriculum
                        </div>
                        <div className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {cur.courseCode} — {cur.title}
                        </div>
                      </div>
                    </div>
                    <div className="text-xs font-mono tabular-nums text-slate-500 shrink-0 whitespace-nowrap">
                      {topics.length} topic{topics.length === 1 ? '' : 's'} · {stats.mappedSlideRefs} slides
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="border-t border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800/80">
                      {topics.map((topic) => (
                        <div key={topic.id} className="px-4 sm:px-5 py-3.5 space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="text-xs font-mono text-slate-400 w-6 shrink-0 tabular-nums">
                                {String(topic.orderIndex).padStart(2, '0')}
                              </span>
                              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                                {topic.title}
                              </span>
                              <span
                                className={`text-[10px] font-medium px-1.5 py-0.5 rounded border shrink-0 ${
                                  topic.coverageStatus === 'slides_complete'
                                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/70'
                                    : topic.coverageStatus === 'slides_partial_expanded'
                                      ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800/70'
                                      : 'bg-sky-50 dark:bg-sky-950/40 text-sky-800 dark:text-sky-300 border-sky-200 dark:border-sky-800/70'
                                }`}
                              >
                                {topic.coverageStatus === 'slides_complete'
                                  ? 'Has Slides'
                                  : topic.coverageStatus === 'slides_partial_expanded'
                                    ? 'Expanded'
                                    : 'Full Note'}
                              </span>
                            </div>

                            <button
                              onClick={() => {
                                setActiveTopicState({ courseId: cur.courseId, topicId: topic.id });
                                window.scrollTo({ top: 0, behavior: 'auto' });
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 shrink-0 whitespace-nowrap"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              Full Note
                            </button>
                          </div>

                          {topic.slideRefs.length > 0 && (
                            <div className="pl-0 sm:pl-8 divide-y divide-slate-100 dark:divide-slate-800/60 border border-slate-100 dark:border-slate-800/80 rounded-lg overflow-hidden bg-slate-50/40 dark:bg-slate-950/30">
                              {topic.slideRefs.map((ref) => (
                                <button
                                  key={ref.filePath}
                                  onClick={() => handleOpenSlideRef(course, topic, ref)}
                                  className="w-full px-3.5 py-2 flex items-center justify-between gap-3 text-left hover:bg-white dark:hover:bg-slate-900/70 transition-colors"
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    {ref.kind === 'pdf' ? (
                                      <FileText className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 shrink-0" />
                                    ) : (
                                      <ImageIcon className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                                    )}
                                    <div className="min-w-0 flex flex-wrap items-center gap-x-2">
                                      <span className="text-xs font-medium text-slate-900 dark:text-slate-100 truncate">
                                        {ref.label}
                                      </span>
                                      {ref.isCrossFiled && (
                                        <span className="inline-flex items-center gap-1 text-[10px] text-violet-700 dark:text-violet-300 font-medium">
                                          <FolderSync className="w-3 h-3" />
                                          From {ref.sourceFolder}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                  <span className="text-[11px] font-medium text-amber-700 dark:text-amber-400 shrink-0 whitespace-nowrap">
                                    {ref.kind === 'image_note' ? 'Open Typeset →' : 'Open PDF →'}
                                  </span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        );
      })() : (
      /* University -> Department -> Course -> Topic -> Document Hierarchy */
      !loadingFiles && filteredGroups.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-2">
          <HardDrive className="w-7 h-7 text-slate-400 mx-auto" />
          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
            {offlineOnly ? 'No offline documents saved yet' : 'No matching lecture documents'}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            {offlineOnly
              ? 'Open any PDF or image lecture sequence and save it offline for study without connectivity.'
              : 'Try clearing your search filter or selecting another course folder.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredGroups.map((group) => {
            const isExpanded =
              Boolean(searchTerm.trim()) ||
              courseFilter !== 'all' ||
              digitizedOnly ||
              Boolean(expandedCourses[group.courseId]);

            return (
              <section
                key={group.courseId}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => toggleCourse(group.courseId)}
                  className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                    <div className="min-w-0">
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {group.university} · {group.department}
                      </div>
                      <div className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {group.courseCode} — {group.courseTitle}
                      </div>
                    </div>
                  </div>
                  <div className="text-xs font-mono tabular-nums text-slate-500 shrink-0 whitespace-nowrap">
                    {group.topics.length} topic{group.topics.length === 1 ? '' : 's'} · {group.visibleCount} item
                    {group.visibleCount === 1 ? '' : 's'}
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800/80">
                    {group.topics.map((topicGroup) => (
                      <div key={topicGroup.topic} className="px-4 sm:px-5 py-3.5 space-y-2.5">
                        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                          <FolderOpen className="w-3.5 h-3.5 text-amber-600 dark:text-amber-500 shrink-0" />
                          <span>{topicGroup.topic}</span>
                          <span className="font-mono text-[11px] font-normal text-slate-400 tabular-nums">
                            ({topicGroup.documents.length})
                          </span>
                        </div>

                        <div className="pl-0 sm:pl-5 divide-y divide-slate-100 dark:divide-slate-800/60 border border-slate-100 dark:border-slate-800/80 rounded-lg overflow-hidden bg-slate-50/40 dark:bg-slate-950/30">
                          {topicGroup.documents.map((doc) => {
                            const savedOffline = offlineIds.includes(doc.id);
                            const bookmarked = isDocBookmarked(doc);
                            const lastPos = getLocalPosition(doc.id);
                            const busy = busyOfflineId === doc.id;
                            const digInfo = getDigitizedInfo(doc);
                            const Icon =
                              doc.kind === 'image_sequence'
                                ? Images
                                : doc.kind === 'image'
                                  ? ImageIcon
                                  : FileText;

                            return (
                              <div
                                key={doc.id}
                                className="px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white dark:hover:bg-slate-900/70 transition-colors"
                              >
                                <button
                                  onClick={() => handleOpenDoc(doc)}
                                  className="flex items-center gap-3 min-w-0 text-left flex-1"
                                >
                                  <Icon
                                    className={`w-4 h-4 shrink-0 ${
                                      doc.kind === 'pdf'
                                        ? 'text-rose-600 dark:text-rose-400'
                                        : doc.kind === 'image_sequence'
                                          ? 'text-amber-600 dark:text-amber-400'
                                          : 'text-sky-600 dark:text-sky-400'
                                    }`}
                                  />
                                  <div className="min-w-0 flex-1">
                                    <div className="text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                                      {doc.title}
                                    </div>
                                    <div className="text-[11px] text-slate-500 font-mono flex flex-wrap items-center gap-x-2">
                                      <span>
                                        {doc.kind === 'image_sequence'
                                          ? `IMAGE DECK (${doc.images?.length || 0})`
                                          : doc.kind.toUpperCase()}
                                      </span>
                                      <span>· {formatBytes(doc.fileSizeBytes)}</span>
                                      {digInfo.digitized > 0 && (
                                        <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                                          · Typeset {digInfo.total > 1 ? `${digInfo.digitized}/${digInfo.total}` : 'ready'}
                                        </span>
                                      )}
                                      {lastPos > 1 && (
                                        <span className="text-amber-700 dark:text-amber-400">
                                          · Resume {doc.kind === 'image_sequence' ? `slide ${lastPos}` : `p.${lastPos}`}
                                        </span>
                                      )}
                                      {savedOffline && (
                                        <span className="text-emerald-700 dark:text-emerald-400">· Offline</span>
                                      )}
                                    </div>
                                  </div>
                                </button>

                                <div className="flex items-center gap-1.5 shrink-0">
                                  {doc.kind === 'image_sequence' && digInfo.digitized > 0 && (
                                    <button
                                      onClick={() => handleOpenDoc(doc, 'book')}
                                      className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                                      title="Read complete digitized deck as a chapter"
                                    >
                                      Chapter
                                    </button>
                                  )}
                                  <button
                                    onClick={() => void onToggleBookmark(toMaterialStub(doc))}
                                    className={`p-1.5 rounded-lg border transition-colors ${
                                      bookmarked
                                        ? 'border-amber-500/70 text-amber-600 dark:text-amber-400 bg-amber-50/70 dark:bg-amber-500/10'
                                        : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                                    }`}
                                    title="Bookmark document"
                                  >
                                    <Bookmark className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() => void handleToggleOffline(doc)}
                                    disabled={busy}
                                    className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
                                    title={savedOffline ? 'Remove offline copy' : 'Save for offline reading'}
                                  >
                                    {savedOffline ? (
                                      <WifiOff className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                                    ) : (
                                      <HardDriveDownload className="w-3.5 h-3.5" />
                                    )}
                                  </button>
                                  <button
                                    onClick={() => handleOpenDoc(doc)}
                                    className="px-3 py-1.5 text-xs font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90"
                                  >
                                    Read
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      ))}
    </div>
  );
}
