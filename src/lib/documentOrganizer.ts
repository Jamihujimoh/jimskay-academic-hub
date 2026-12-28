import type { Course, Material } from '../types/academic';

export interface LocalUploadedFile {
  id: string;
  filename: string;
  relativePath?: string;
  originalFileName: string;
  filePath: string;
  mimeType: string;
  fileSizeBytes: number;
  courseCode?: string;
  title?: string;
  createdAt: string;
}

export interface ReaderImageItem {
  id: string;
  title: string;
  originalFileName: string;
  filePath: string;
  fileSizeBytes: number;
  mimeType: string;
}

export interface ReaderDocument {
  id: string;
  kind: 'pdf' | 'image' | 'image_sequence' | 'other';
  university: string;
  department: string;
  courseId: string;
  courseCode: string;
  courseTitle: string;
  topic: string;
  title: string;
  description: string;
  filePath: string;
  originalFileName: string;
  mimeType: string;
  fileSizeBytes: number;
  images?: ReaderImageItem[];
  createdAt?: string;
  firestoreMaterialId?: string;
}

export interface TopicGroup {
  topic: string;
  documents: ReaderDocument[];
}

export interface CourseDocGroup {
  courseId: string;
  courseCode: string;
  courseTitle: string;
  university: string;
  department: string;
  totalDocs: number;
  topics: TopicGroup[];
}

export interface RecentDocEntry {
  docId: string;
  title: string;
  courseCode: string;
  topic: string;
  kind: ReaderDocument['kind'];
  lastPage: number;
  totalPages?: number;
  openedAt: string;
}

export interface ReaderHighlight {
  id: string;
  docId: string;
  page: number;
  text: string;
  note?: string;
  color: 'amber' | 'emerald' | 'sky';
  createdAt: string;
}

export function normalizeCode(raw?: string): string {
  return (raw || '').replace(/\s+/g, '').toUpperCase();
}

export function classifyDocumentTopic(courseCode: string, filename: string, title?: string): string {
  const code = normalizeCode(courseCode);
  const s = `${filename} ${title || ''}`.toLowerCase();

  if (code === 'MTH101') {
    if (s.includes('set theory') || s.includes('venn') || s.includes('cartesian') || s.includes('functions')) {
      return 'Set Theory & Functions';
    }
    if (s.includes('complex')) return 'Complex Numbers';
    if (s.includes('quadratic')) return 'Quadratic Equations';
    if (s.includes('polynomial') || s.includes('reminder and factor') || s.includes('factor theorem') || s.includes('equations in two variables')) {
      return 'Polynomials & Factor Theorem';
    }
    if (s.includes('sequences') || s.includes('series')) return 'Sequences & Series';
    if (s.includes('matric') || s.includes('determinant') || s.includes('linear dependence') || s.includes('system of linear')) {
      return 'Matrices, Determinants & Linear Systems';
    }
    if (s.includes('surd') || s.includes('indices') || s.includes('logarithm') || s.includes('real numbers')) {
      return 'Real Numbers, Surds & Logarithms';
    }
    if (s.includes('inequalit')) return 'Inequalities';
    if (s.includes('partial fraction')) return 'Partial Fractions';
    if (s.includes('permutation') || s.includes('combination') || s.includes('binomial') || s.includes('induction')) {
      return 'Permutations, Binomial & Induction';
    }
    return 'General Lecture Notes';
  }

  if (code === 'MTH103') {
    if (/\.(jpe?g|png|webp)$/i.test(filename)) return 'Vector Algebra Handwritten Notes';
    return 'Course Notes & Vectors';
  }

  if (code === 'CHM101') {
    if (s.includes('equilibri')) return 'Chemical Equilibria';
    if (s.includes('atomic theory') || s.includes('radioactiv')) return 'Atomic Theory & Radioactivity';
    if (s.includes('kinetic')) return 'Chemical Kinetics';
    if (s.includes('electrochem')) return 'Electrochemistry';
    if (s.includes('stoichiometr') || s.includes('matter and chemical')) return 'Stoichiometry & Matter';
    if (s.includes('thermo') || s.includes('enthalpy') || s.includes('entropy') || s.includes('born haber')) {
      return 'Thermochemistry & Energetics';
    }
    if (/\.(jpe?g|png|webp)$/i.test(filename)) return 'States of Matter & Course Timetable';
    return 'General Chemistry Notes';
  }

  if (code === 'PHY101') {
    if (s.includes('force and motion')) return 'Force & Motion';
    if (s.includes('momentum') || s.includes('potential energy') || s.includes('conservation')) {
      return 'Energy & Linear Momentum';
    }
    if (s.includes('rotation')) return 'Rotational Dynamics';
    if (s.includes('gravitation')) return 'Gravitation';
    if (s.includes('fluid')) return 'Fluid Mechanics';
    if (s.includes('oscillation') || s.includes('chapter15')) return 'Oscillations';
    if (s.includes('thermo') || s.includes('entropy') || s.includes('kinetic theory') || s.includes('ch18') || s.includes('ch 19')) {
      return 'Heat, Kinetic Theory & Thermodynamics';
    }
    return 'General Physics Notes';
  }

  if (code === 'PHY103') return 'Thermal Physics & Waves Slides';
  if (code === 'PHY107') return 'Measurement & Error Analysis';
  if (code === 'BIO101') {
    if (s.includes('ecology')) return 'Concepts of Ecology';
    return 'General Biology Lectures';
  }
  return 'General Uploaded Documents';
}

function getFileKind(filename: string, mimeType?: string): ReaderDocument['kind'] {
  const ext = filename.split('.').pop()?.toLowerCase() || '';
  if (ext === 'pdf' || mimeType === 'application/pdf') return 'pdf';
  if (['jpg', 'jpeg', 'png', 'webp'].includes(ext) || (mimeType || '').startsWith('image/')) return 'image';
  return 'other';
}

/**
 * Transforms real uploaded files from /api/files and Firestore materials into
 * University -> Department -> Course -> Topic -> Document hierarchy,
 * automatically bundling multi-image lecture notes into ordered swipeable sequences.
 */
export function buildDocumentHierarchy(
  courses: Course[],
  materials: Material[],
  localFiles: LocalUploadedFile[]
): { allDocs: ReaderDocument[]; courseGroups: CourseDocGroup[] } {
  const seenPaths = new Set<string>();
  const rawDocs: ReaderDocument[] = [];

  // Firestore materials first (so custom titles/descriptions take precedence)
  for (const m of materials) {
    if (!m.filePath) continue;
    seenPaths.add(m.filePath);
    const course = courses.find((c) => c.id === m.courseId);
    const code = normalizeCode(course?.code || m.courseId);
    const filename = m.originalFileName || m.title;
    rawDocs.push({
      id: `mat-${m.id}`,
      firestoreMaterialId: m.id,
      kind: getFileKind(filename, m.mimeType),
      university: course?.institution || 'Obafemi Awolowo University (OAU)',
      department: course?.department || 'General Studies',
      courseId: course?.id || m.courseId,
      courseCode: course?.code || m.courseId.toUpperCase(),
      courseTitle: course?.title || m.courseId.toUpperCase(),
      topic: classifyDocumentTopic(code, filename, m.title),
      title: m.title || filename,
      description: m.description || `Stored in ${code || 'library'} folder`,
      filePath: m.filePath,
      originalFileName: filename,
      mimeType: m.mimeType || 'application/octet-stream',
      fileSizeBytes: m.fileSizeBytes || 0,
      createdAt:
        typeof m.createdAt === 'string'
          ? m.createdAt
          : m.createdAt && typeof m.createdAt === 'object' && 'toDate' in m.createdAt
            ? m.createdAt.toDate().toISOString()
            : undefined,
    });
  }

  // Real files discovered from public/uploads/<COURSE>/
  for (const f of localFiles) {
    if (seenPaths.has(f.filePath)) continue;
    seenPaths.add(f.filePath);
    const folderNorm = normalizeCode(f.courseCode || 'OTHER');
    const course = courses.find((c) => normalizeCode(c.code) === folderNorm);
    const isOther = folderNorm === 'OTHER' || !folderNorm;
    const courseId = course?.id || (isOther ? 'other' : folderNorm.toLowerCase());
    const courseCode = course?.code || (isOther ? 'OTHER' : folderNorm);
    const courseTitle = course?.title || (isOther ? 'General / Unsorted Uploads' : folderNorm);
    const department = course?.department || (isOther ? 'General Repository' : 'Academic Department');
    const university = course?.institution || 'Obafemi Awolowo University (OAU)';

    rawDocs.push({
      id: `file-${f.id}`,
      kind: getFileKind(f.originalFileName, f.mimeType),
      university,
      department,
      courseId,
      courseCode,
      courseTitle,
      topic: classifyDocumentTopic(courseCode, f.originalFileName, f.title),
      title: f.title || f.originalFileName,
      description: `public/uploads/${folderNorm}/`,
      filePath: f.filePath,
      originalFileName: f.originalFileName,
      mimeType: f.mimeType || 'application/octet-stream',
      fileSizeBytes: f.fileSizeBytes || 0,
      createdAt: f.createdAt,
    });
  }

  // Bundle multiple images belonging to the same Course + Topic into one ordered sequence deck
  const groupedByCourse = new Map<string, CourseDocGroup>();
  const topicBuckets = new Map<string, Map<string, ReaderDocument[]>>();

  for (const doc of rawDocs) {
    if (!groupedByCourse.has(doc.courseId)) {
      groupedByCourse.set(doc.courseId, {
        courseId: doc.courseId,
        courseCode: doc.courseCode,
        courseTitle: doc.courseTitle,
        university: doc.university,
        department: doc.department,
        totalDocs: 0,
        topics: [],
      });
      topicBuckets.set(doc.courseId, new Map());
    }
    const tMap = topicBuckets.get(doc.courseId)!;
    if (!tMap.has(doc.topic)) tMap.set(doc.topic, []);
    tMap.get(doc.topic)!.push(doc);
  }

  const allDocs: ReaderDocument[] = [];
  const courseGroups: CourseDocGroup[] = [];

  for (const [courseId, group] of groupedByCourse.entries()) {
    const tMap = topicBuckets.get(courseId)!;
    const topicNames = Array.from(tMap.keys()).sort((a, b) => a.localeCompare(b));

    for (const topic of topicNames) {
      const items = tMap.get(topic)!;
      const nonImages = items.filter((i) => i.kind !== 'image');
      const images = items
        .filter((i) => i.kind === 'image')
        .sort((a, b) => a.originalFileName.localeCompare(b.originalFileName, undefined, { numeric: true }));

      const topicDocs: ReaderDocument[] = [...nonImages.sort((a, b) => a.title.localeCompare(b.title, undefined, { numeric: true }))];

      if (images.length > 1) {
        const totalSize = images.reduce((acc, im) => acc + (im.fileSizeBytes || 0), 0);
        const seqId = `seq-${courseId}-${topic.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
        topicDocs.push({
          id: seqId,
          kind: 'image_sequence',
          university: group.university,
          department: group.department,
          courseId: group.courseId,
          courseCode: group.courseCode,
          courseTitle: group.courseTitle,
          topic,
          title: `${topic} (${images.length} images)`,
          description: `Ordered image lecture sequence · ${images.length} pages`,
          filePath: images[0].filePath,
          originalFileName: images[0].originalFileName,
          mimeType: images[0].mimeType,
          fileSizeBytes: totalSize,
          images: images.map((im) => ({
            id: im.id,
            title: im.title,
            originalFileName: im.originalFileName,
            filePath: im.filePath,
            fileSizeBytes: im.fileSizeBytes,
            mimeType: im.mimeType,
          })),
          createdAt: images[0].createdAt,
        });
      } else if (images.length === 1) {
        topicDocs.push(images[0]);
      }

      group.topics.push({ topic, documents: topicDocs });
      group.totalDocs += topicDocs.length;
      allDocs.push(...topicDocs);
    }

    courseGroups.push(group);
  }

  // Sort courses cleanly (MTH 101, MTH 103, CHM 101, PHY 101, ..., OTHER last)
  courseGroups.sort((a, b) => {
    if (a.courseId === 'other') return 1;
    if (b.courseId === 'other') return -1;
    return a.courseCode.localeCompare(b.courseCode);
  });

  return { allDocs, courseGroups };
}

// --- Offline Caching (Browser Cache API) ---

const OFFLINE_CACHE_NAME = 'jimskay-reader-offline-v1';
const OFFLINE_META_KEY = 'jimskay_offline_materials';

export function getOfflineDocIds(): string[] {
  try {
    const raw = JSON.parse(localStorage.getItem(OFFLINE_META_KEY) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export async function cacheDocumentOffline(doc: ReaderDocument): Promise<boolean> {
  try {
    if ('caches' in window) {
      const cache = await caches.open(OFFLINE_CACHE_NAME);
      const urls =
        doc.kind === 'image_sequence' && doc.images
          ? doc.images.map((im) => im.filePath)
          : [doc.filePath];
      for (const u of urls) {
        const res = await fetch(u);
        if (res.ok) await cache.put(u, res.clone());
      }
    }
    const existing = new Set(getOfflineDocIds());
    existing.add(doc.id);
    localStorage.setItem(OFFLINE_META_KEY, JSON.stringify(Array.from(existing)));
    return true;
  } catch {
    return false;
  }
}

export async function removeDocumentOffline(doc: ReaderDocument): Promise<void> {
  try {
    if ('caches' in window) {
      const cache = await caches.open(OFFLINE_CACHE_NAME);
      const urls =
        doc.kind === 'image_sequence' && doc.images
          ? doc.images.map((im) => im.filePath)
          : [doc.filePath];
      for (const u of urls) await cache.delete(u);
    }
  } catch {
    // ignore cache errors
  }
  const next = getOfflineDocIds().filter((id) => id !== doc.id);
  try {
    localStorage.setItem(OFFLINE_META_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
}

// --- Recently Opened, Last Page & Page Bookmarks / Highlights (localStorage Instant Sync) ---

const RECENTS_KEY = 'jimskay_recent_docs_v1';
const BOOKMARKS_KEY = 'jimskay_page_bookmarks_v1';
const HIGHLIGHTS_KEY = 'jimskay_doc_highlights_v1';
const NOTES_KEY = 'jimskay_doc_notes_v1';
const POS_KEY = 'jimskay_doc_positions_v1';

export function getRecentDocs(): RecentDocEntry[] {
  try {
    const raw = JSON.parse(localStorage.getItem(RECENTS_KEY) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function recordRecentDoc(entry: Omit<RecentDocEntry, 'openedAt'>): void {
  const existing = getRecentDocs().filter((r) => r.docId !== entry.docId);
  const next = [{ ...entry, openedAt: new Date().toISOString() }, ...existing].slice(0, 10);
  try {
    localStorage.setItem(RECENTS_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
}

export function getLocalPosition(docId: string): number {
  try {
    const map = JSON.parse(localStorage.getItem(POS_KEY) || '{}') as Record<string, number>;
    return Math.max(1, Number(map[docId]) || 1);
  } catch {
    return 1;
  }
}

export function setLocalPosition(docId: string, page: number): void {
  try {
    const map = JSON.parse(localStorage.getItem(POS_KEY) || '{}') as Record<string, number>;
    map[docId] = Math.max(1, page);
    localStorage.setItem(POS_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

export function getLocalNote(docId: string): string {
  try {
    const map = JSON.parse(localStorage.getItem(NOTES_KEY) || '{}') as Record<string, string>;
    return map[docId] || '';
  } catch {
    return '';
  }
}

export function setLocalNote(docId: string, text: string): void {
  try {
    const map = JSON.parse(localStorage.getItem(NOTES_KEY) || '{}') as Record<string, string>;
    map[docId] = text;
    localStorage.setItem(NOTES_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

export function getPageBookmarks(docId: string): number[] {
  try {
    const map = JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || '{}') as Record<string, number[]>;
    return Array.isArray(map[docId]) ? map[docId].sort((a, b) => a - b) : [];
  } catch {
    return [];
  }
}

export function togglePageBookmark(docId: string, page: number): number[] {
  const current = getPageBookmarks(docId);
  const next = current.includes(page)
    ? current.filter((p) => p !== page)
    : [...current, page].sort((a, b) => a - b);
  try {
    const map = JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || '{}') as Record<string, number[]>;
    map[docId] = next;
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
  return next;
}

export function getHighlights(docId: string): ReaderHighlight[] {
  try {
    const map = JSON.parse(localStorage.getItem(HIGHLIGHTS_KEY) || '{}') as Record<string, ReaderHighlight[]>;
    return Array.isArray(map[docId]) ? map[docId] : [];
  } catch {
    return [];
  }
}

export function addHighlight(h: Omit<ReaderHighlight, 'id' | 'createdAt'>): ReaderHighlight[] {
  const existing = getHighlights(h.docId);
  const next: ReaderHighlight[] = [
    { ...h, id: `hl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, createdAt: new Date().toISOString() },
    ...existing,
  ];
  try {
    const map = JSON.parse(localStorage.getItem(HIGHLIGHTS_KEY) || '{}') as Record<string, ReaderHighlight[]>;
    map[h.docId] = next;
    localStorage.setItem(HIGHLIGHTS_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
  return next;
}

export function removeHighlight(docId: string, id: string): ReaderHighlight[] {
  const next = getHighlights(docId).filter((h) => h.id !== id);
  try {
    const map = JSON.parse(localStorage.getItem(HIGHLIGHTS_KEY) || '{}') as Record<string, ReaderHighlight[]>;
    map[docId] = next;
    localStorage.setItem(HIGHLIGHTS_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
  return next;
}

export function toMaterialStub(doc: ReaderDocument): Material {
  return {
    id: doc.firestoreMaterialId || doc.id,
    courseId: doc.courseId,
    title: doc.title,
    description: doc.description,
    materialType: doc.kind === 'pdf' ? 'pdf' : doc.kind === 'other' ? 'notes' : 'image',
    filePath: doc.filePath,
    originalFileName: doc.originalFileName,
    mimeType: doc.mimeType,
    fileSizeBytes: doc.fileSizeBytes,
    downloadable: true,
    offlineEligible: true,
    verificationStatus: 'verified',
    uploadedBy: 'project-storage',
    uploadedByName: doc.courseCode,
    createdAt: doc.createdAt,
  };
}
