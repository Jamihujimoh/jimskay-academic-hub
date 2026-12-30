import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { getStore } from '@netlify/blobs';
import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';
import firebaseConfigJson from '../../firebase-applet-config.json';

export const config = {
  path: '/api/*',
};

// --- Config & Constants ---

interface FirebaseAppletConfig {
  projectId: string;
  apiKey: string;
  firestoreDatabaseId: string;
}

const firebaseConfig: FirebaseAppletConfig = {
  projectId: firebaseConfigJson.projectId || '',
  apiKey: firebaseConfigJson.apiKey || '',
  firestoreDatabaseId: firebaseConfigJson.firestoreDatabaseId || '(default)',
};

const BOOTSTRAPPED_ADMIN_EMAIL = 'jimohjamihu6@gmail.com';
const MAX_NETLIFY_UPLOAD_BYTES = Math.floor(4.5 * 1024 * 1024); // Stay safely under Netlify's 6 MB payload cap

const UPLOADS_STORE_NAME = 'jimskay-uploads';
const EXAMS_STORE_NAME = 'jimskay-exams';
const TRANSCRIPTIONS_STORE_NAME = 'jimskay-transcriptions';

const UPLOAD_MANIFEST_KEY = '__meta/uploaded-manifest.json';
const DELETED_STATIC_KEY = '__meta/deleted-static.json';
const UPLOAD_BLOB_PREFIX = 'files/';

const KNOWN_COURSE_FOLDERS = new Set([
  'MTH101',
  'MTH103',
  'CHM101',
  'CHM107',
  'PHY101',
  'PHY103',
  'PHY107',
  'GET101',
  'GST111',
  'MEE101',
  'LIB001',
  'BIO101',
  'CEE101',
  'OTHER',
]);

const ALLOWED_EXTENSIONS = new Set([
  '.pdf',
  '.pptx',
  '.ppt',
  '.docx',
  '.doc',
  '.txt',
  '.md',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.csv',
]);

const INLINE_SAFE_EXTENSIONS = new Set(['.pdf', '.png', '.jpg', '.jpeg', '.webp', '.txt', '.md']);

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function formatAssistantError(error: unknown): { message: string; status: number } {
  const raw = error instanceof Error ? `${error.name}: ${error.message}` : String(error || '');
  const lower = raw.toLowerCase();

  if (lower.includes('api_key_invalid') || lower.includes('api key not valid') || lower.includes('invalid api key')) {
    return {
      status: 502,
      message:
        'Your GEMINI_API_KEY in Netlify appears invalid. Check Site configuration → Environment variables, update it, and redeploy.',
    };
  }
  if (lower.includes('permission_denied') || lower.includes('403')) {
    return {
      status: 502,
      message:
        'Your GEMINI_API_KEY was denied permission (403). Verify key restrictions and API access, then redeploy.',
    };
  }
  if (lower.includes('resource_exhausted') || lower.includes('quota') || lower.includes('429')) {
    return {
      status: 429,
      message:
        'Gemini API quota or rate limit reached (429). Wait a moment or check your API key billing/quota limits.',
    };
  }
  if (lower.includes('not_found') || lower.includes('404') || lower.includes('model')) {
    return {
      status: 502,
      message:
        'The Gemini model returned NOT_FOUND (404) for this API key. Check that your GEMINI_API_KEY has access to the Interactions API and gemini-helium.',
    };
  }
  if (lower.includes('timeout') || lower.includes('aborted') || lower.includes('etimedout')) {
    return {
      status: 504,
      message:
        'The request timed out before the Study Assistant finished responding. Try a shorter question.',
    };
  }
  return {
    status: 502,
    message: 'Unable to reach the Academic Assistant right now. Check Netlify Function logs for details.',
  };
}

// --- Types ---

interface VerifiedUser {
  uid: string;
  email: string;
  emailVerified: boolean;
  idToken: string;
  role: 'student' | 'lecturer' | 'admin';
}

interface UploadManifestItem {
  id: string;
  filename: string;
  relativePath: string;
  originalFileName: string;
  filePath: string;
  mimeType: string;
  fileSizeBytes: number;
  uploadedBy: string;
  uploadedByEmail: string;
  courseCode?: string;
  title?: string;
  createdAt: string;
  source?: 'static' | 'blob';
}

interface ServerQuestionSnapshot {
  id: string;
  topicTitle: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  questionType: 'mcq_single' | 'mcq_multi' | 'numerical' | 'true_false' | 'short_answer';
  stem: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  workedSolution?: string;
  formula?: string;
  marks: number;
  sourceClassification: string;
}

interface ServerExamSession {
  sessionId: string;
  userId: string;
  courseId: string;
  courseCode: string;
  mode: 'mock_exam' | 'custom_test' | 'topic_test';
  negativeMarking: boolean;
  durationSeconds: number;
  startedAt: number;
  expiresAt: number;
  status: 'active' | 'submitted';
  submittedAt?: number;
  questions: ServerQuestionSnapshot[];
  answers: Record<string, string>;
  flagged: Record<string, boolean>;
  result?: {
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

interface StoredTranscription {
  filePath: string;
  courseCode: string;
  originalFileName: string;
  title: string;
  topic: string;
  slideType: 'handwritten_note' | 'typed_slide' | 'timetable' | 'diagram' | 'portal_screenshot';
  isHandwritten: boolean;
  markdown: string;
  keyEquations: Array<{ label: string; expression: string; meaning: string }>;
  updatedAt: string;
  model: string;
}

// --- Helpers ---

function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

function normalizeCourseFolder(raw?: unknown): string {
  const cleaned = String(raw || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '')
    .slice(0, 16);
  return cleaned || 'OTHER';
}

function inferMimeType(filename: string): string {
  const ext = path.extname(filename).toLowerCase();
  const map: Record<string, string> = {
    '.pdf': 'application/pdf',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.ppt': 'application/vnd.ms-powerpoint',
    '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    '.doc': 'application/msword',
    '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    '.txt': 'text/plain',
    '.md': 'text/markdown',
    '.csv': 'text/csv',
  };
  return map[ext] || 'application/octet-stream';
}

function formatReadableTitle(filename: string): string {
  const ext = path.extname(filename);
  return path.basename(filename, ext).replace(/[_]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function encodeRelativeBlobUrl(relPath: string): string {
  return `/api/blobs/${relPath
    .split('/')
    .filter(Boolean)
    .map((seg) => encodeURIComponent(seg))
    .join('/')}`;
}

function isSafeRelativePath(relPath: string): boolean {
  if (!relPath || relPath.includes('\0') || relPath.includes('\\')) return false;
  if (relPath.startsWith('/')) return false;
  const segments = relPath.split('/');
  return segments.every((seg) => seg.length > 0 && seg !== '.' && seg !== '..');
}

function getSafeOrigin(req: Request): string {
  return new URL(req.url).origin;
}

function tryReadLocalJson<T>(relativePaths: string[], fallback: T): T {
  for (const rel of relativePaths) {
    try {
      const resolved = path.resolve(process.cwd(), rel);
      if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
        return JSON.parse(fs.readFileSync(resolved, 'utf-8')) as T;
      }
    } catch {
      // ignore and continue fallback chain
    }
  }
  return fallback;
}

async function loadStaticFilesManifest(origin: string): Promise<UploadManifestItem[]> {
  const local = tryReadLocalJson<{ files?: UploadManifestItem[] } | UploadManifestItem[]>(
    ['dist/files-manifest.json', 'public/files-manifest.json'],
    { files: [] }
  );
  if (Array.isArray(local) && local.length > 0) return local;
  if (!Array.isArray(local) && Array.isArray(local.files) && local.files.length > 0) {
    return local.files;
  }

  try {
    const resp = await fetch(`${origin}/files-manifest.json`, {
      headers: { Accept: 'application/json' },
    });
    if (resp.ok) {
      const data = (await resp.json()) as { files?: UploadManifestItem[] };
      if (Array.isArray(data.files)) return data.files;
    }
  } catch {
    // ignore fetch error
  }
  return [];
}

async function loadStaticTranscriptions(origin: string): Promise<Record<string, StoredTranscription>> {
  const local = tryReadLocalJson<
    { transcriptions?: Record<string, StoredTranscription> } | Record<string, StoredTranscription>
  >(['data/slide-transcriptions.json', 'dist/slide-transcriptions.json', 'public/slide-transcriptions.json'], {});

  if (local && typeof local === 'object') {
    const wrapped = (local as { transcriptions?: Record<string, StoredTranscription> }).transcriptions;
    if (wrapped && typeof wrapped === 'object' && !('filePath' in wrapped)) {
      if (Object.keys(wrapped).length > 0) {
        return wrapped;
      }
    } else if (Object.keys(local).length > 0) {
      return local as Record<string, StoredTranscription>;
    }
  }

  try {
    const resp = await fetch(`${origin}/slide-transcriptions.json`, {
      headers: { Accept: 'application/json' },
    });
    if (resp.ok) {
      const data = (await resp.json()) as { transcriptions?: Record<string, StoredTranscription> };
      if (data.transcriptions && typeof data.transcriptions === 'object') {
        return data.transcriptions;
      }
    }
  } catch {
    // ignore fetch error
  }
  return {};
}

// --- Safe Blob Store Wrappers ---

function safeGetStore(name: string) {
  try {
    return getStore(name);
  } catch {
    return null;
  }
}

async function getDeletedStaticPaths(): Promise<Set<string>> {
  const store = safeGetStore(UPLOADS_STORE_NAME);
  if (!store) return new Set();
  try {
    const list = (await store.get(DELETED_STATIC_KEY, { type: 'json', consistency: 'strong' })) as
      | string[]
      | null;
    return new Set(Array.isArray(list) ? list : []);
  } catch {
    return new Set();
  }
}

async function getUploadedManifest(): Promise<UploadManifestItem[]> {
  const store = safeGetStore(UPLOADS_STORE_NAME);
  if (!store) return [];
  try {
    const list = (await store.get(UPLOAD_MANIFEST_KEY, { type: 'json', consistency: 'strong' })) as
      | UploadManifestItem[]
      | null;
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

async function saveUploadedManifest(items: UploadManifestItem[]): Promise<void> {
  const store = safeGetStore(UPLOADS_STORE_NAME);
  if (!store) {
    throw new Error('Netlify Blobs storage is unavailable in this runtime.');
  }
  await store.setJSON(UPLOAD_MANIFEST_KEY, items);
}

async function getBlobTranscriptions(): Promise<Record<string, StoredTranscription>> {
  const store = safeGetStore(TRANSCRIPTIONS_STORE_NAME);
  if (!store) return {};
  try {
    const { blobs } = await store.list();
    const entries = await Promise.all(
      blobs.map(async (b) => {
        try {
          const val = (await store.get(b.key, { type: 'json' })) as StoredTranscription | null;
          return val && val.filePath ? val : null;
        } catch {
          return null;
        }
      })
    );
    const out: Record<string, StoredTranscription> = {};
    for (const item of entries) {
      if (item) out[item.filePath] = item;
    }
    return out;
  } catch {
    return {};
  }
}

function transcriptionBlobKey(filePath: string): string {
  return `tx_${crypto.createHash('sha256').update(filePath).digest('hex')}`;
}

// --- Auth Verification via Firebase Identity Toolkit & Firestore REST ---

async function firestoreDocExists(collection: string, docId: string, idToken: string): Promise<boolean> {
  if (!firebaseConfig.projectId || !firebaseConfig.firestoreDatabaseId) return false;
  const safeId = encodeURIComponent(docId);
  const url = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/${firebaseConfig.firestoreDatabaseId}/documents/${collection}/${safeId}`;
  try {
    const resp = await fetch(url, {
      headers: { Authorization: `Bearer ${idToken}` },
    });
    return resp.ok;
  } catch {
    return false;
  }
}

const TOKEN_CACHE_TTL_MS = 60_000;
const TOKEN_CACHE_MAX = 200;
const verifiedTokenCache = new Map<string, { user: VerifiedUser; expiresAt: number }>();

function hashToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

async function verifyBearerUser(
  req: Request,
  options?: { skipRoleLookup?: boolean }
): Promise<VerifiedUser | null> {
  const authHeader = req.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const idToken = authHeader.slice(7).trim();
  if (!idToken || !firebaseConfig.apiKey) return null;

  const skipRole = Boolean(options?.skipRoleLookup);
  const cacheKey = `${hashToken(idToken)}:${skipRole ? 'auth' : 'role'}`;
  const cached = verifiedTokenCache.get(cacheKey);
  if (cached && Date.now() <= cached.expiresAt) return cached.user;

  if (skipRole) {
    const cachedFull = verifiedTokenCache.get(`${hashToken(idToken)}:role`);
    if (cachedFull && Date.now() <= cachedFull.expiresAt) return cachedFull.user;
  }

  try {
    const resp = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseConfig.apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      }
    );
    if (!resp.ok) return null;
    const data = (await resp.json()) as {
      users?: Array<{ localId: string; email?: string; emailVerified?: boolean }>;
    };
    const u = data.users?.[0];
    if (!u || !u.localId) return null;

    const email = (u.email || '').toLowerCase();
    const emailVerified = Boolean(u.emailVerified);
    let role: 'student' | 'lecturer' | 'admin' = 'student';

    if (emailVerified && email === BOOTSTRAPPED_ADMIN_EMAIL) {
      role = 'admin';
    } else if (!skipRole) {
      const [isAdmin, isLecturer] = await Promise.all([
        firestoreDocExists('admins', u.localId, idToken),
        firestoreDocExists('lecturers', u.localId, idToken),
      ]);
      if (isAdmin) role = 'admin';
      else if (isLecturer) role = 'lecturer';
    }

    const user: VerifiedUser = { uid: u.localId, email, emailVerified, idToken, role };
    if (verifiedTokenCache.size >= TOKEN_CACHE_MAX) {
      const oldest = verifiedTokenCache.keys().next().value;
      if (oldest) verifiedTokenCache.delete(oldest);
    }
    verifiedTokenCache.set(cacheKey, { user, expiresAt: Date.now() + TOKEN_CACHE_TTL_MS });
    return user;
  } catch {
    return null;
  }
}

// --- Validation Schemas ---

const startExamSchema = z.object({
  courseId: z.string().min(1).max(128).regex(/^[a-zA-Z0-9_\-]+$/),
  courseCode: z.string().min(1).max(24),
  mode: z.enum(['mock_exam', 'custom_test', 'topic_test']).default('mock_exam'),
  durationMinutes: z.number().int().min(1).max(240).default(30),
  negativeMarking: z.boolean().default(false),
  questions: z
    .array(
      z.object({
        id: z.string().min(1).max(128),
        topicTitle: z.string().min(1).max(160),
        difficulty: z.enum(['beginner', 'intermediate', 'advanced', 'expert']),
        questionType: z.enum(['mcq_single', 'mcq_multi', 'numerical', 'true_false', 'short_answer']),
        stem: z.string().min(1).max(2000),
        options: z.array(z.string().max(500)).max(10).default([]),
        correctAnswer: z.string().min(1).max(500),
        explanation: z.string().min(1).max(3000),
        workedSolution: z.string().max(4000).optional(),
        formula: z.string().max(400).optional(),
        marks: z.number().int().min(1).max(50).default(1),
        sourceClassification: z.string().max(60).default('original'),
      })
    )
    .min(1)
    .max(120),
});

const answerExamSchema = z.object({
  questionId: z.string().min(1).max(128),
  selectedAnswer: z.string().max(500),
  flagged: z.boolean().optional(),
});

const assistantAskSchema = z.object({
  question: z.string().min(2).max(2000),
  courseCode: z.string().max(24).optional(),
  courseTitle: z.string().max(160).optional(),
  topicTitle: z.string().max(160).optional(),
  materialContext: z.string().max(6000).optional(),
  mode: z
    .enum(['explain_simple', 'explain_advanced', 'worked_solution', 'summarize', 'study_plan'])
    .default('explain_simple'),
  stream: z.boolean().optional(),
});

const draftQuestionsSchema = z.object({
  courseCode: z.string().min(2).max(24),
  topicTitle: z.string().min(2).max(160),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced', 'expert']).default('intermediate'),
  count: z.number().int().min(1).max(10).default(3),
  syllabusNotes: z.string().max(4000).optional(),
});

const convertTranscriptionSchema = z.object({
  filePath: z.string().min(1).max(600),
  courseCode: z.string().max(32).optional(),
  titleHint: z.string().max(200).optional(),
  imageBase64: z.string().max(12 * 1024 * 1024).optional(),
  mimeType: z.enum(['image/jpeg', 'image/png', 'image/webp']).optional(),
  force: z.boolean().optional(),
});

const TRANSCRIPTION_SYSTEM_PROMPT = `You are an expert university textbook typesetter and STEM academic editor for Obafemi Awolowo University (OAU) 100-level courses.
Convert handwritten or image lecture slides into crisp, accurate, computer-typeset Markdown with standard LaTeX math ($...$ inline, $$...$$ block) and chemistry (\\ce{...} when needed).
Rules:
1. Transcribe every legible definition, derivation, question, worked solution, diagram description, timetable row, and note faithfully. Never invent missing text or fake numbers; mark truly unreadable ink as [unclear].
2. Normalize vector notation strictly to standard LaTeX: $\\vec{a}$, $\\vec{AB}$, $\\hat{i}$, $\\hat{j}$, $\\hat{k}$, $\\hat{u}$, $|\\vec{a}|$, $\\cdot$, $\\times$.
3. Use clean headings (##, ###), bold labels, numbered steps, and **Markdown tables** (| Column | Column |) whenever a slide contains a timetable, comparison, component breakdown, law list, or set of key equations.
4. Always append a concise **## Summary Equation Table** if the slide contains formulas/equations (or a clean **Key Takeaway Table** for conceptual slides).
5. For two-column handwritten pages, read the left column top-to-bottom first, then the right column top-to-bottom.
6. For hand-drawn diagrams, include a crisp **> Diagram Note:** blockquote describing labeled vertices, arrows, and relationships.
7. Output strictly valid JSON matching the schema.`;

const TRANSCRIPTION_SCHEMA = {
  type: 'object',
  properties: {
    title: { type: 'string' },
    topic: { type: 'string' },
    slideType: {
      type: 'string',
      enum: ['handwritten_note', 'typed_slide', 'timetable', 'diagram', 'portal_screenshot'],
    },
    isHandwritten: { type: 'boolean' },
    markdown: { type: 'string' },
    keyEquations: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          label: { type: 'string' },
          expression: { type: 'string' },
          meaning: { type: 'string' },
        },
        required: ['label', 'expression', 'meaning'],
      },
    },
  },
  required: ['title', 'topic', 'slideType', 'isHandwritten', 'markdown', 'keyEquations'],
};

function normalizeAnswer(val: string): string {
  return val.trim().toLowerCase().replace(/\s+/g, ' ');
}

function isAnswerCorrect(q: ServerQuestionSnapshot, selected: string): boolean {
  if (!selected || !selected.trim()) return false;
  if (q.questionType === 'numerical') {
    const a = Number(selected.trim());
    const b = Number(q.correctAnswer.trim());
    if (Number.isFinite(a) && Number.isFinite(b)) {
      return Math.abs(a - b) <= 0.01;
    }
  }
  return normalizeAnswer(selected) === normalizeAnswer(q.correctAnswer);
}

// --- Route Handlers ---

async function handleGetFiles(req: Request): Promise<Response> {
  const origin = getSafeOrigin(req);
  const [staticFiles, deletedStatic, uploadedFiles] = await Promise.all([
    loadStaticFilesManifest(origin),
    getDeletedStaticPaths(),
    getUploadedManifest(),
  ]);

  const activeStatic = staticFiles
    .filter((f) => !deletedStatic.has(f.relativePath || f.filename))
    .map((f) => ({ ...f, source: 'static' as const }));

  const activeUploaded = uploadedFiles.map((f) => ({ ...f, source: 'blob' as const }));
  const files = [...activeUploaded, ...activeStatic];

  files.sort((a, b) => {
    const ca = (a.courseCode || 'OTHER').localeCompare(b.courseCode || 'OTHER');
    if (ca !== 0) return ca;
    return (a.title || a.originalFileName).localeCompare(b.title || b.originalFileName);
  });

  const folderCounts: Record<string, number> = {};
  for (const folder of KNOWN_COURSE_FOLDERS) folderCounts[folder] = 0;
  for (const f of files) {
    const code = f.courseCode || 'OTHER';
    folderCounts[code] = (folderCounts[code] || 0) + 1;
  }

  return jsonResponse({
    files,
    folderCounts,
    storageDirectory: 'public/uploads + netlify-blobs',
  });
}

async function handleGetBlob(req: Request, rawSubpath: string): Promise<Response> {
  let relPath = '';
  try {
    relPath = decodeURIComponent(rawSubpath);
  } catch {
    return jsonResponse({ error: 'Invalid file path.' }, 400);
  }
  if (!isSafeRelativePath(relPath)) {
    return jsonResponse({ error: 'Invalid file path.' }, 400);
  }

  const store = safeGetStore(UPLOADS_STORE_NAME);
  if (!store) {
    return jsonResponse({ error: 'File storage unavailable.' }, 503);
  }

  const key = `${UPLOAD_BLOB_PREFIX}${relPath}`;
  const data = await store.get(key, { type: 'arrayBuffer', consistency: 'strong' });
  if (!data) {
    return jsonResponse({ error: 'File not found.' }, 404);
  }

  const ext = path.extname(relPath).toLowerCase();
  const safeName = path.basename(relPath).replace(/["\r\n]/g, '_');
  const url = new URL(req.url);
  const disposition =
    INLINE_SAFE_EXTENSIONS.has(ext) && url.searchParams.get('download') !== '1'
      ? `inline; filename="${safeName}"`
      : `attachment; filename="${safeName}"`;

  return new Response(data, {
    status: 200,
    headers: {
      'Content-Type': inferMimeType(relPath),
      'Content-Disposition': disposition,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}

async function handleUpload(req: Request): Promise<Response> {
  const user = await verifyBearerUser(req);
  if (!user) return jsonResponse({ error: 'Authentication required.' }, 401);
  if (user.role !== 'lecturer' && user.role !== 'admin') {
    return jsonResponse({ error: 'Lecturer or Administrator access required.' }, 403);
  }

  const store = safeGetStore(UPLOADS_STORE_NAME);
  if (!store) {
    return jsonResponse({ error: 'File storage is not configured in this environment.' }, 503);
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return jsonResponse({ error: 'Expected multipart form-data upload.' }, 400);
  }

  const fileEntry = formData.get('file');
  if (!fileEntry || typeof fileEntry === 'string') {
    return jsonResponse({ error: 'No file attached.' }, 400);
  }

  const originalName = fileEntry.name || 'material.pdf';
  const ext = path.extname(originalName).toLowerCase();
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    return jsonResponse({ error: `File type ${ext || 'unknown'} is not permitted.` }, 400);
  }

  if (fileEntry.size > MAX_NETLIFY_UPLOAD_BYTES) {
    return jsonResponse(
      { error: 'Files uploaded on Netlify must be 4.5 MB or smaller. Please compress the file and retry.' },
      400
    );
  }

  const folder = normalizeCourseFolder(formData.get('courseCode'));
  const base = path
    .basename(originalName, ext)
    .replace(/[^a-zA-Z0-9_\-]+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 48)
    .replace(/^-|-$/g, '');
  const unique = crypto.randomBytes(6).toString('hex');
  const filename = `${base || 'material'}-${Date.now()}-${unique}${ext}`;
  const relPath = `${folder}/${filename}`;

  const buffer = await fileEntry.arrayBuffer();
  await store.set(`${UPLOAD_BLOB_PREFIX}${relPath}`, buffer, {
    metadata: {
      mimeType: fileEntry.type || inferMimeType(originalName),
      originalFileName: originalName,
    },
  });

  const rawTitle = formData.get('title');
  const item: UploadManifestItem = {
    id: crypto.randomUUID(),
    filename,
    relativePath: relPath,
    originalFileName: originalName,
    filePath: encodeRelativeBlobUrl(relPath),
    mimeType: fileEntry.type || inferMimeType(originalName),
    fileSizeBytes: fileEntry.size,
    uploadedBy: user.uid,
    uploadedByEmail: user.email,
    courseCode: folder,
    title:
      typeof rawTitle === 'string' && rawTitle.trim()
        ? rawTitle.trim().slice(0, 160)
        : formatReadableTitle(originalName),
    createdAt: new Date().toISOString(),
    source: 'blob',
  };

  const manifest = await getUploadedManifest();
  manifest.unshift(item);
  await saveUploadedManifest(manifest);

  return jsonResponse(item, 201);
}

async function handleDeleteFile(req: Request, rawSubpath: string): Promise<Response> {
  const user = await verifyBearerUser(req);
  if (!user) return jsonResponse({ error: 'Authentication required.' }, 401);
  if (user.role !== 'lecturer' && user.role !== 'admin') {
    return jsonResponse({ error: 'Lecturer or Administrator access required.' }, 403);
  }

  let relPath = '';
  try {
    relPath = decodeURIComponent(rawSubpath).replace(/^\/+/, '');
  } catch {
    return jsonResponse({ error: 'Invalid filename.' }, 400);
  }
  if (!isSafeRelativePath(relPath)) {
    return jsonResponse({ error: 'Invalid file path.' }, 400);
  }

  const store = safeGetStore(UPLOADS_STORE_NAME);
  if (!store) {
    return jsonResponse({ error: 'File storage is not configured in this environment.' }, 503);
  }

  // Delete blob if this was a Netlify Blobs upload
  const manifest = await getUploadedManifest();
  const isBlobUpload = manifest.some((m) => (m.relativePath || m.filename) === relPath);
  if (isBlobUpload) {
    await store.delete(`${UPLOAD_BLOB_PREFIX}${relPath}`);
    const filtered = manifest.filter((m) => (m.relativePath || m.filename) !== relPath);
    await saveUploadedManifest(filtered);
  } else {
    // Tombstone static CDN file so it is hidden from /api/files listings
    const deleted = await getDeletedStaticPaths();
    deleted.add(relPath);
    await store.setJSON(DELETED_STATIC_KEY, Array.from(deleted));
  }

  return jsonResponse({ ok: true, deleted: relPath });
}

async function handleGetTranscriptions(req: Request): Promise<Response> {
  const origin = getSafeOrigin(req);
  const [staticTx, blobTx] = await Promise.all([
    loadStaticTranscriptions(origin),
    getBlobTranscriptions(),
  ]);
  const merged = { ...staticTx, ...blobTx };
  return jsonResponse({
    count: Object.keys(merged).length,
    transcriptions: merged,
  });
}

async function handleConvertTranscription(req: Request): Promise<Response> {
  const user = await verifyBearerUser(req, { skipRoleLookup: true });
  if (!user) {
    return jsonResponse({ error: 'Authentication required. Please sign in and retry.' }, 401);
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
  }

  const parsed = convertTranscriptionSchema.safeParse(body);
  if (!parsed.success) {
    return jsonResponse({ error: 'Invalid transcription request.' }, 400);
  }

  const { filePath: requestedKey, courseCode, titleHint, imageBase64, mimeType, force } = parsed.data;
  const origin = getSafeOrigin(req);

  const txStore = safeGetStore(TRANSCRIPTIONS_STORE_NAME);
  if (!force) {
    if (txStore) {
      try {
        const cachedBlob = (await txStore.get(transcriptionBlobKey(requestedKey), {
          type: 'json',
        })) as StoredTranscription | null;
        if (cachedBlob?.markdown) {
          return jsonResponse({ cached: true, transcription: cachedBlob });
        }
      } catch {
        // continue
      }
    }
    const staticTx = await loadStaticTranscriptions(origin);
    if (staticTx[requestedKey]?.markdown) {
      return jsonResponse({ cached: true, transcription: staticTx[requestedKey] });
    }
  }

  const ai = getGeminiClient();
  if (!ai) {
    return jsonResponse(
      { error: 'Slide conversion requires GEMINI_API_KEY in Netlify Environment Variables.' },
      503
    );
  }

  let imgData = '';
  let imgMime: 'image/jpeg' | 'image/png' | 'image/webp' = mimeType || 'image/jpeg';
  let originalName = path.basename(requestedKey.split('#')[0] || 'slide.jpg');
  try {
    originalName = decodeURIComponent(originalName);
  } catch {
    // keep raw
  }

  if (imageBase64) {
    imgData = imageBase64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '');
  } else {
    if (!requestedKey.startsWith('/uploads/') && !requestedKey.startsWith('/api/blobs/')) {
      return jsonResponse(
        { error: 'Provide either a local /uploads/ image path or a page image snapshot.' },
        400
      );
    }

    const prefix = requestedKey.startsWith('/uploads/') ? '/uploads/' : '/api/blobs/';
    let rel = '';
    try {
      rel = decodeURIComponent(requestedKey.slice(prefix.length));
    } catch {
      return jsonResponse({ error: 'Invalid file path encoding.' }, 400);
    }
    if (!isSafeRelativePath(rel)) {
      return jsonResponse({ error: 'Invalid file path.' }, 400);
    }

    const ext = path.extname(rel).toLowerCase();
    if (ext === '.png') imgMime = 'image/png';
    else if (ext === '.webp') imgMime = 'image/webp';
    else if (ext === '.jpg' || ext === '.jpeg') imgMime = 'image/jpeg';
    else {
      return jsonResponse({ error: 'Unsupported image format for direct conversion.' }, 400);
    }

    // Strict same-origin fetch only (no arbitrary host SSRF)
    const encoded = rel
      .split('/')
      .map((s) => encodeURIComponent(s))
      .join('/');
    const imgResp = await fetch(`${origin}${prefix}${encoded}`);
    if (!imgResp.ok) {
      return jsonResponse({ error: 'Slide image not found.' }, 404);
    }
    const buf = Buffer.from(await imgResp.arrayBuffer());
    imgData = buf.toString('base64');
    originalName = path.basename(rel);
  }

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: TRANSCRIPTION_SYSTEM_PROMPT,
      input: [
        { type: 'image', mime_type: imgMime, data: imgData },
        {
          type: 'text',
          text: `Course: ${courseCode || 'Academic'}\nSource: ${titleHint || originalName}\nConvert this lecture slide image into computer-typeset university textbook Markdown with clean LaTeX equations and Markdown equation/summary tables.`,
        },
      ],
      generation_config: { thinking_level: 'minimal' },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: TRANSCRIPTION_SCHEMA,
      },
      store: false,
    });

    const raw = (interaction.output_text || '').trim();
    const fenceStripped = raw.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '').trim();
    const jsonMatch = fenceStripped.match(/\{[\s\S]*\}/);
    const out = JSON.parse(jsonMatch ? jsonMatch[0] : fenceStripped) as Partial<StoredTranscription>;
    if (!out.markdown || !out.title) {
      return jsonResponse(
        { error: 'Could not extract structured text from this slide. Please try again.' },
        502
      );
    }

    const allowedSlideTypes = new Set<StoredTranscription['slideType']>([
      'handwritten_note',
      'typed_slide',
      'timetable',
      'diagram',
      'portal_screenshot',
    ]);
    const safeSlideType: StoredTranscription['slideType'] =
      out.slideType && allowedSlideTypes.has(out.slideType) ? out.slideType : 'handwritten_note';

    const saved: StoredTranscription = {
      filePath: requestedKey,
      courseCode: normalizeCourseFolder(courseCode || requestedKey.split('/')[2] || 'OTHER'),
      originalFileName: originalName,
      title: String(out.title).trim().slice(0, 180),
      topic: String(out.topic || courseCode || 'Lecture Notes').trim().slice(0, 100),
      slideType: safeSlideType,
      isHandwritten: Boolean(out.isHandwritten),
      markdown: String(out.markdown).trim(),
      keyEquations: Array.isArray(out.keyEquations)
        ? out.keyEquations.slice(0, 12).map((eq) => ({
            label: String(eq.label || '').trim(),
            expression: String(eq.expression || '').replace(/^\$+|\$+$/g, '').trim(),
            meaning: String(eq.meaning || '').trim(),
          }))
        : [],
      updatedAt: new Date().toISOString(),
      model: 'gemini-helium',
    };

    if (txStore) {
      await txStore.setJSON(transcriptionBlobKey(requestedKey), saved).catch(() => undefined);
    }

    return jsonResponse({ cached: false, transcription: saved });
  } catch (error) {
    console.error('Transcription conversion error:', error);
    return jsonResponse(
      { error: 'Unable to convert this slide right now. Please retry shortly.' },
      502
    );
  }
}

async function handleExamStart(req: Request): Promise<Response> {
  const user = await verifyBearerUser(req, { skipRoleLookup: true });
  if (!user) {
    return jsonResponse({ error: 'Authentication required. Please sign in and retry.' }, 401);
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
  }

  const parsed = startExamSchema.safeParse(body);
  if (!parsed.success) {
    return jsonResponse({ error: 'Invalid exam configuration.', details: parsed.error.flatten() }, 400);
  }

  const examsStore = safeGetStore(EXAMS_STORE_NAME);
  if (!examsStore) {
    return jsonResponse({ error: 'Exam session storage is unavailable.' }, 503);
  }

  const { courseId, courseCode, mode, durationMinutes, negativeMarking, questions } = parsed.data;
  const sessionId = `exam_${crypto.randomBytes(8).toString('hex')}`;
  const startedAt = Date.now();
  const durationSeconds = durationMinutes * 60;
  const expiresAt = startedAt + durationSeconds * 1000;

  const session: ServerExamSession = {
    sessionId,
    userId: user.uid,
    courseId,
    courseCode,
    mode,
    negativeMarking,
    durationSeconds,
    startedAt,
    expiresAt,
    status: 'active',
    questions,
    answers: {},
    flagged: {},
  };

  await examsStore.setJSON(sessionId, session);

  const sanitizedQuestions = questions.map(
    ({ correctAnswer: _c, explanation: _e, workedSolution: _w, ...rest }) => rest
  );

  return jsonResponse(
    {
      sessionId,
      courseId,
      courseCode,
      mode,
      durationSeconds,
      negativeMarking,
      startedAt,
      expiresAt,
      serverNow: Date.now(),
      questions: sanitizedQuestions,
    },
    201
  );
}

async function handleExamAnswer(req: Request, sessionId: string): Promise<Response> {
  const user = await verifyBearerUser(req, { skipRoleLookup: true });
  if (!user) {
    return jsonResponse({ error: 'Authentication required. Please sign in and retry.' }, 401);
  }

  if (!/^exam_[a-f0-9]{16}$/.test(sessionId)) {
    return jsonResponse({ error: 'Examination session not found.' }, 404);
  }

  const examsStore = safeGetStore(EXAMS_STORE_NAME);
  if (!examsStore) {
    return jsonResponse({ error: 'Exam session storage is unavailable.' }, 503);
  }

  const session = (await examsStore.get(sessionId, {
    type: 'json',
    consistency: 'strong',
  })) as ServerExamSession | null;

  if (!session || session.userId !== user.uid) {
    return jsonResponse({ error: 'Examination session not found.' }, 404);
  }
  if (session.status === 'submitted') {
    return jsonResponse({ error: 'This examination has already been submitted.' }, 409);
  }
  if (Date.now() > session.expiresAt + 5000) {
    return jsonResponse({ error: 'Examination time limit has expired.' }, 409);
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return jsonResponse({ error: 'Invalid answer payload.' }, 400);
  }

  const parsed = answerExamSchema.safeParse(body);
  if (!parsed.success) {
    return jsonResponse({ error: 'Invalid answer payload.' }, 400);
  }

  const { questionId, selectedAnswer, flagged } = parsed.data;
  if (!session.questions.some((q) => q.id === questionId)) {
    return jsonResponse({ error: 'Question does not belong to this examination.' }, 400);
  }

  session.answers[questionId] = selectedAnswer;
  if (typeof flagged === 'boolean') {
    session.flagged[questionId] = flagged;
  }

  await examsStore.setJSON(sessionId, session);
  return jsonResponse({ ok: true, serverNow: Date.now(), expiresAt: session.expiresAt });
}

async function handleExamSubmit(req: Request, sessionId: string): Promise<Response> {
  const user = await verifyBearerUser(req, { skipRoleLookup: true });
  if (!user) {
    return jsonResponse({ error: 'Authentication required. Please sign in and retry.' }, 401);
  }

  if (!/^exam_[a-f0-9]{16}$/.test(sessionId)) {
    return jsonResponse({ error: 'Examination session not found.' }, 404);
  }

  const examsStore = safeGetStore(EXAMS_STORE_NAME);
  if (!examsStore) {
    return jsonResponse({ error: 'Exam session storage is unavailable.' }, 503);
  }

  const session = (await examsStore.get(sessionId, {
    type: 'json',
    consistency: 'strong',
  })) as ServerExamSession | null;

  if (!session || session.userId !== user.uid) {
    return jsonResponse({ error: 'Examination session not found.' }, 404);
  }

  if (session.status === 'submitted' && session.result) {
    return jsonResponse({
      alreadySubmitted: true,
      sessionId: session.sessionId,
      courseId: session.courseId,
      courseCode: session.courseCode,
      mode: session.mode,
      durationSeconds: session.durationSeconds,
      negativeMarking: session.negativeMarking,
      result: session.result,
    });
  }

  let body: { answers?: Record<string, unknown> } = {};
  try {
    body = (await req.json()) as { answers?: Record<string, unknown> };
  } catch {
    body = {};
  }

  const finalAnswers = body?.answers;
  if (finalAnswers && typeof finalAnswers === 'object' && Date.now() <= session.expiresAt + 30000) {
    for (const q of session.questions) {
      const val = finalAnswers[q.id];
      if (typeof val === 'string') {
        session.answers[q.id] = val.slice(0, 500);
      }
    }
  }

  const submittedAt = Date.now();
  const timeUsedSeconds = Math.min(
    session.durationSeconds,
    Math.max(1, Math.round((submittedAt - session.startedAt) / 1000))
  );

  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;
  let score = 0;
  let maxScore = 0;

  const topicMap = new Map<string, { correct: number; total: number }>();
  const diffMap = new Map<string, { correct: number; total: number }>();

  const review = session.questions.map((q) => {
    const selected = (session.answers[q.id] || '').trim();
    maxScore += q.marks;
    const tStat = topicMap.get(q.topicTitle) || { correct: 0, total: 0 };
    tStat.total += 1;
    const dStat = diffMap.get(q.difficulty) || { correct: 0, total: 0 };
    dStat.total += 1;

    let isCorrect = false;
    let marksAwarded = 0;

    if (!selected) {
      unansweredCount += 1;
    } else if (isAnswerCorrect(q, selected)) {
      isCorrect = true;
      correctCount += 1;
      marksAwarded = q.marks;
      score += q.marks;
      tStat.correct += 1;
      dStat.correct += 1;
    } else {
      incorrectCount += 1;
      if (session.negativeMarking) {
        marksAwarded = -Number((q.marks * 0.25).toFixed(2));
        score += marksAwarded;
      }
    }

    topicMap.set(q.topicTitle, tStat);
    diffMap.set(q.difficulty, dStat);

    return {
      id: q.id,
      stem: q.stem,
      topicTitle: q.topicTitle,
      difficulty: q.difficulty,
      options: q.options,
      selectedAnswer: selected,
      correctAnswer: q.correctAnswer,
      isCorrect,
      explanation: q.explanation,
      workedSolution: q.workedSolution,
      formula: q.formula,
      marksAwarded,
    };
  });

  const boundedScore = Math.max(0, Number(score.toFixed(2)));
  const percentage = maxScore > 0 ? Number(((boundedScore / maxScore) * 100).toFixed(1)) : 0;

  session.status = 'submitted';
  session.submittedAt = submittedAt;
  session.result = {
    totalQuestions: session.questions.length,
    answeredCount: correctCount + incorrectCount,
    correctCount,
    incorrectCount,
    unansweredCount,
    score: boundedScore,
    maxScore,
    percentage,
    timeUsedSeconds,
    topicBreakdown: Array.from(topicMap.entries()).map(([topic, stat]) => ({
      topic,
      correct: stat.correct,
      total: stat.total,
      accuracy: stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0,
    })),
    difficultyBreakdown: Array.from(diffMap.entries()).map(([difficulty, stat]) => ({
      difficulty,
      correct: stat.correct,
      total: stat.total,
      accuracy: stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0,
    })),
    review,
  };

  await examsStore.setJSON(sessionId, session);

  return jsonResponse({
    alreadySubmitted: false,
    sessionId: session.sessionId,
    courseId: session.courseId,
    courseCode: session.courseCode,
    mode: session.mode,
    durationSeconds: session.durationSeconds,
    negativeMarking: session.negativeMarking,
    result: session.result,
  });
}

async function handleAssistantAsk(req: Request): Promise<Response> {
  const user = await verifyBearerUser(req, { skipRoleLookup: true });
  if (!user) {
    return jsonResponse({ error: 'Authentication required. Please sign in and retry.' }, 401);
  }

  const ai = getGeminiClient();
  if (!ai) {
    return jsonResponse(
      {
        error:
          'GEMINI_API_KEY is missing in Netlify. Add it under Site configuration → Environment variables, then trigger a new deploy.',
      },
      503
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
  }

  const parsed = assistantAskSchema.safeParse(body);
  if (!parsed.success) {
    return jsonResponse({ error: 'Please enter a valid academic question.' }, 400);
  }

  const { question, courseCode, courseTitle, topicTitle, materialContext, mode, stream: wantStream } =
    parsed.data;

  const modeGuidance: Record<string, string> = {
    explain_simple:
      'Explain clearly for a 100-level university student using intuitive analogies and clean steps.',
    explain_advanced:
      'Provide a rigorous university-level derivation or deeper conceptual treatment with proper notation.',
    worked_solution:
      'Walk through the solution step by step, clearly labeling formulas, substitutions, units, and final answer.',
    summarize:
      'Summarize the core definitions, laws, and revision takeaways concisely in structured bullet points.',
    study_plan:
      'Create a practical, realistic revision plan broken into focused study blocks with active recall checkpoints.',
  };

  const thinkingLevel: 'minimal' | 'low' =
    mode === 'worked_solution' || mode === 'explain_advanced' ? 'low' : 'minimal';
  const notice =
    'Generated study guidance — verify against official lecturer notes and approved course textbooks.';

  const systemInstruction = `You are the Academic Study Assistant inside Jimskay Academic Hub.
- Be accurate, direct, concise, and honest. Jump straight to the answer without filler preambles.
- Never invent official university past paper questions, examination dates, or citations.
- Use clean LaTeX math ($...$ inline, $$...$$ display) whenever writing formulas.
- ${modeGuidance[mode]}
${courseCode ? `Course context: ${courseCode}${courseTitle ? ` — ${courseTitle}` : ''}.` : ''}
${topicTitle ? `Topic focus: ${topicTitle}.` : ''}
${materialContext ? `Reference excerpt provided by student:\n"""${materialContext.slice(0, 4500)}"""` : 'No uploaded lecture excerpt was attached; state assumptions briefly if needed.'}`;

  const useStreaming = Boolean(wantStream || req.headers.get('accept')?.includes('text/event-stream'));

  if (useStreaming) {
    const encoder = new TextEncoder();
    const sseStream = new ReadableStream({
      async start(controller) {
        const writeEvent = (event: string, payload: unknown) => {
          controller.enqueue(encoder.encode(`event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`));
        };

        let closed = false;
        const onAbort = () => {
          closed = true;
        };
        req.signal.addEventListener('abort', onAbort, { once: true });

        try {
          const stream = await ai.interactions.create({
            model: 'gemini-helium',
            input: question,
            system_instruction: systemInstruction,
            generation_config: { thinking_level: thinkingLevel },
            stream: true,
            store: false,
          });

          let hasText = false;
          for await (const event of stream) {
            if (closed) break;
            if (event.event_type === 'step.delta' && event.delta?.type === 'text' && event.delta.text) {
              hasText = true;
              writeEvent('delta', { text: event.delta.text });
            }
          }

          if (!closed) {
            if (!hasText) {
              writeEvent('delta', {
                text: 'No response text was returned. Please try rephrasing your question.',
              });
            }
            writeEvent('done', { notice });
          }
        } catch (error) {
          console.error('Assistant stream error:', error);
          if (!closed) {
            const mapped = formatAssistantError(error);
            writeEvent('error', { error: mapped.message });
          }
        } finally {
          req.signal.removeEventListener('abort', onAbort);
          try {
            controller.close();
          } catch {
            // already closed
          }
        }
      },
    });

    return new Response(sseStream, {
      status: 200,
      headers: {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
        'X-Accel-Buffering': 'no',
      },
    });
  }

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: question,
      system_instruction: systemInstruction,
      generation_config: { thinking_level: thinkingLevel },
      store: false,
    });
    return jsonResponse({
      answer:
        interaction.output_text || 'No response text was returned. Please try rephrasing your question.',
      notice,
    });
  } catch (error) {
    console.error('Assistant API error:', error);
    const mapped = formatAssistantError(error);
    return jsonResponse({ error: mapped.message }, mapped.status);
  }
}

async function handleDraftQuestions(req: Request): Promise<Response> {
  const user = await verifyBearerUser(req);
  if (!user) return jsonResponse({ error: 'Authentication required.' }, 401);
  if (user.role !== 'lecturer' && user.role !== 'admin') {
    return jsonResponse({ error: 'Lecturer or Administrator access required.' }, 403);
  }

  const ai = getGeminiClient();
  if (!ai) {
    return jsonResponse(
      { error: 'Question drafting assistant requires GEMINI_API_KEY in Netlify Environment Variables.' },
      503
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
  }

  const parsed = draftQuestionsSchema.safeParse(body);
  if (!parsed.success) {
    return jsonResponse({ error: 'Invalid question drafting parameters.' }, 400);
  }

  const { courseCode, topicTitle, difficulty, count, syllabusNotes } = parsed.data;

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: `Author ${count} original university-level ${difficulty} multiple-choice practice questions for ${courseCode} on the topic "${topicTitle}".
${syllabusNotes ? `Focus strictly on these verified syllabus notes:\n${syllabusNotes}` : 'Ensure concepts are foundational, accurate, and unambiguous.'}
Avoid repetitive filler or trivial number swaps. Verify every calculation and provide a clear explanation and worked solution where applicable.`,
      system_instruction:
        'You are a university assessment designer. Author original practice questions only. Never claim questions come from past papers.',
      generation_config: { thinking_level: 'low' },
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              stem: { type: 'string' },
              options: { type: 'array', items: { type: 'string' } },
              correctAnswer: { type: 'string' },
              explanation: { type: 'string' },
              workedSolution: { type: 'string' },
              formula: { type: 'string' },
            },
            required: ['stem', 'options', 'correctAnswer', 'explanation'],
          },
        },
      },
    });
    const raw = (interaction.output_text || '[]')
      .trim()
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/```\s*$/i, '')
      .trim();
    const drafted = JSON.parse(raw);
    return jsonResponse({
      questions: Array.isArray(drafted) ? drafted : [],
      status: 'draft',
      sourceClassification: 'original',
      notice: 'Draft questions require human verification before publication.',
    });
  } catch (error) {
    console.error('Draft question API error:', error);
    return jsonResponse({ error: 'Failed to draft questions. Please try again.' }, 502);
  }
}

// --- Main Netlify Functions v2 Router ---

export default async function handler(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const pathname = url.pathname.replace(/\/+$/, '') || '/';
  const method = req.method.toUpperCase();

  if (pathname === '/api/health' && method === 'GET') {
    return jsonResponse({
      ok: true,
      service: 'Jimskay Academic Hub',
      storage: 'netlify-blobs+cdn',
      geminiConfigured: Boolean((process.env.GEMINI_API_KEY || '').trim()),
    });
  }

  if (pathname === '/api/files' && method === 'GET') {
    return handleGetFiles(req);
  }

  if (pathname.startsWith('/api/blobs/') && method === 'GET') {
    return handleGetBlob(req, pathname.slice('/api/blobs/'.length));
  }

  if (pathname === '/api/upload' && method === 'POST') {
    return handleUpload(req);
  }

  if (pathname.startsWith('/api/files/') && method === 'DELETE') {
    return handleDeleteFile(req, pathname.slice('/api/files/'.length));
  }

  if (pathname === '/api/transcriptions' && method === 'GET') {
    return handleGetTranscriptions(req);
  }

  if (pathname === '/api/transcriptions/convert' && method === 'POST') {
    return handleConvertTranscription(req);
  }

  if (pathname === '/api/exams/start' && method === 'POST') {
    return handleExamStart(req);
  }

  const examAnswerMatch = pathname.match(/^\/api\/exams\/([^/]+)\/answer$/);
  if (examAnswerMatch && method === 'POST') {
    return handleExamAnswer(req, decodeURIComponent(examAnswerMatch[1]));
  }

  const examSubmitMatch = pathname.match(/^\/api\/exams\/([^/]+)\/submit$/);
  if (examSubmitMatch && method === 'POST') {
    return handleExamSubmit(req, decodeURIComponent(examSubmitMatch[1]));
  }

  if (pathname === '/api/assistant/ask' && method === 'POST') {
    return handleAssistantAsk(req);
  }

  if (pathname === '/api/assistant/draft-questions' && method === 'POST') {
    return handleDraftQuestions(req);
  }

  return jsonResponse({ error: 'API endpoint not found.' }, 404);
}
