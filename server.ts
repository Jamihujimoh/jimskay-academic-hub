import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { Readable } from 'stream';
import multer from 'multer';
import dotenv from 'dotenv';
import { z } from 'zod';
import { GoogleGenAI } from '@google/genai';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT_DIR = __dirname;
const PUBLIC_DIR = path.resolve(ROOT_DIR, 'public');
const UPLOADS_DIR = path.resolve(PUBLIC_DIR, 'uploads');
const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const MANIFEST_PATH = path.resolve(DATA_DIR, 'uploads-manifest.json');
const STATIC_FILES_MANIFEST_PATH = path.resolve(PUBLIC_DIR, 'files-manifest.json');
const EXAM_SESSIONS_PATH = path.resolve(DATA_DIR, 'exam-sessions.json');
const TRANSCRIPTIONS_PATH = path.resolve(DATA_DIR, 'slide-transcriptions.json');
const FIREBASE_CONFIG_PATH = path.resolve(ROOT_DIR, 'firebase-applet-config.json');
const EXTERNAL_UPLOADS_BASE_URL = (
  process.env.EXTERNAL_UPLOADS_BASE_URL || 'https://jimskay-academic-hubs.netlify.app'
).replace(/\/+$/, '');

// Ensure project-local upload & persistence directories exist
fs.mkdirSync(UPLOADS_DIR, { recursive: true });
fs.mkdirSync(DATA_DIR, { recursive: true });

interface FirebaseAppletConfig {
  projectId: string;
  apiKey: string;
  firestoreDatabaseId: string;
}

const firebaseConfig: FirebaseAppletConfig = fs.existsSync(FIREBASE_CONFIG_PATH)
  ? JSON.parse(fs.readFileSync(FIREBASE_CONFIG_PATH, 'utf-8'))
  : { projectId: '', apiKey: '', firestoreDatabaseId: '(default)' };

const BOOTSTRAPPED_ADMIN_EMAIL = 'jimohjamihu6@gmail.com';

// Server-side Gemini client (strictly server-only; never exposed to browser)
const geminiApiKey = process.env.GEMINI_API_KEY;
const ai = geminiApiKey
  ? new GoogleGenAI({
      apiKey: geminiApiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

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
}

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

function normalizeCourseFolder(raw?: unknown): string {
  const cleaned = String(raw || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '')
    .slice(0, 16);
  if (!cleaned) return 'OTHER';
  if (KNOWN_COURSE_FOLDERS.has(cleaned)) return cleaned;
  return cleaned;
}

function encodeRelativeFileUrl(relPath: string): string {
  return `/uploads/${relPath
    .split('/')
    .filter(Boolean)
    .map((seg) => encodeURIComponent(seg))
    .join('/')}`;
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
  const base = path.basename(filename, ext);
  return base
    .replace(/[_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function scanUploadsRecursively(dir: string, rootDir: string, out: Array<{ relPath: string; folder: string; stats: fs.Stats }>): void {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanUploadsRecursively(full, rootDir, out);
    } else if (entry.isFile()) {
      const rel = path.relative(rootDir, full).split(path.sep).join('/');
      const firstSeg = rel.includes('/') ? rel.split('/')[0] : 'OTHER';
      out.push({
        relPath: rel,
        folder: normalizeCourseFolder(firstSeg),
        stats: fs.statSync(full),
      });
    }
  }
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

// --- Safe JSON File Helpers ---

function readJsonFile<T>(filePath: string, fallback: T): T {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    return JSON.parse(fs.readFileSync(filePath, 'utf-8')) as T;
  } catch {
    return fallback;
  }
}

function writeJsonFile<T>(filePath: string, data: T): void {
  const tmpPath = `${filePath}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmpPath, filePath);
}

const examSessionsMap = new Map<string, ServerExamSession>();
const savedSessions = readJsonFile<ServerExamSession[]>(EXAM_SESSIONS_PATH, []);
for (const s of savedSessions) {
  examSessionsMap.set(s.sessionId, s);
}

function persistExamSessions(): void {
  const values = Array.from(examSessionsMap.values()).slice(-200);
  writeJsonFile(EXAM_SESSIONS_PATH, values);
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

function getCachedToken(key: string, requireRole: boolean): VerifiedUser | null {
  const entry = verifiedTokenCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    verifiedTokenCache.delete(key);
    return null;
  }
  if (requireRole && !entry.user.role) return null;
  return entry.user;
}

function setCachedToken(key: string, user: VerifiedUser): void {
  if (verifiedTokenCache.size >= TOKEN_CACHE_MAX) {
    const oldestKey = verifiedTokenCache.keys().next().value;
    if (oldestKey) verifiedTokenCache.delete(oldestKey);
  }
  verifiedTokenCache.set(key, { user, expiresAt: Date.now() + TOKEN_CACHE_TTL_MS });
}

async function verifyBearerUser(
  req: Request,
  options?: { skipRoleLookup?: boolean }
): Promise<VerifiedUser | null> {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const idToken = authHeader.slice(7).trim();
  if (!idToken || !firebaseConfig.apiKey) return null;

  const skipRole = Boolean(options?.skipRoleLookup);
  const cacheKey = `${hashToken(idToken)}:${skipRole ? 'auth' : 'role'}`;
  const cached = getCachedToken(cacheKey, !skipRole);
  if (cached) return cached;

  // If a full role-resolved entry is already cached, reuse it for auth-only routes too
  if (skipRole) {
    const cachedFull = getCachedToken(`${hashToken(idToken)}:role`, false);
    if (cachedFull) return cachedFull;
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
    setCachedToken(cacheKey, user);
    return user;
  } catch {
    return null;
  }
}

async function requireAuth(req: Request, res: Response, next: NextFunction): Promise<void> {
  const user = await verifyBearerUser(req, { skipRoleLookup: true });
  if (!user) {
    res.status(401).json({ error: 'Authentication required. Please sign in and retry.' });
    return;
  }
  (req as Request & { authUser?: VerifiedUser }).authUser = user;
  next();
}

async function requireStaff(req: Request, res: Response, next: NextFunction): Promise<void> {
  const user = await verifyBearerUser(req);
  if (!user) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  if (user.role !== 'lecturer' && user.role !== 'admin') {
    res.status(403).json({ error: 'Lecturer or Administrator access required.' });
    return;
  }
  (req as Request & { authUser?: VerifiedUser }).authUser = user;
  next();
}

// --- Safe Local Project-File Upload Setup (NO Firebase Storage!) ---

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

const storage = multer.diskStorage({
  destination: (req, _file, cb) => {
    const folder = normalizeCourseFolder((req.body as { courseCode?: string } | undefined)?.courseCode);
    const targetDir = path.resolve(UPLOADS_DIR, folder);
    if (!targetDir.startsWith(UPLOADS_DIR + path.sep)) {
      cb(new Error('Invalid course folder.'), UPLOADS_DIR);
      return;
    }
    fs.mkdirSync(targetDir, { recursive: true });
    cb(null, targetDir);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const safeExt = ALLOWED_EXTENSIONS.has(ext) ? ext : '.bin';
    const base = path
      .basename(file.originalname, ext)
      .replace(/[^a-zA-Z0-9_\-]+/g, '-')
      .replace(/-+/g, '-')
      .slice(0, 48)
      .replace(/^-|-$/g, '');
    const unique = crypto.randomBytes(6).toString('hex');
    cb(null, `${base || 'material'}-${Date.now()}-${unique}${safeExt}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 }, // 20 MB cap
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      cb(new Error(`File type ${ext || 'unknown'} is not permitted.`));
      return;
    }
    cb(null, true);
  },
});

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
  mode: z.enum(['explain_simple', 'explain_advanced', 'worked_solution', 'summarize', 'study_plan']).default('explain_simple'),
  stream: z.boolean().optional(),
});

const draftQuestionsSchema = z.object({
  courseCode: z.string().min(2).max(24),
  topicTitle: z.string().min(2).max(160),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced', 'expert']).default('intermediate'),
  count: z.number().int().min(1).max(10).default(3),
  syllabusNotes: z.string().max(4000).optional(),
});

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

// --- Express App ---

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16mb' }));

  // Serve uploaded files locally if present, otherwise stream seamlessly from EXTERNAL_UPLOADS_BASE_URL
  // (avoids CORS issues in pdfjs-dist and keeps AI Studio publish size well under the 250 MB limit).
  app.use('/uploads', async (req: Request, res: Response) => {
    let requested = '';
    try {
      requested = decodeURIComponent(req.path || '').replace(/^\/+/, '');
    } catch {
      res.status(400).json({ error: 'Invalid file path.' });
      return;
    }
    if (!requested || requested.includes('\0')) {
      res.status(404).json({ error: 'File not found.' });
      return;
    }
    const resolved = path.resolve(UPLOADS_DIR, requested);
    if (!resolved.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(400).json({ error: 'Invalid file path.' });
      return;
    }

    const ext = path.extname(resolved).toLowerCase();
    const safeDispositionName = path.basename(resolved).replace(/["\r\n]/g, '_');
    const disposition =
      INLINE_SAFE_EXTENSIONS.has(ext) && req.query.download !== '1' ? 'inline' : 'attachment';

    if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Content-Type', inferMimeType(resolved));
      res.setHeader('Content-Disposition', `${disposition}; filename="${safeDispositionName}"`);
      res.sendFile(resolved);
      return;
    }

    if (!EXTERNAL_UPLOADS_BASE_URL) {
      res.status(404).json({ error: 'File not found.' });
      return;
    }

    const remoteUrl = `${EXTERNAL_UPLOADS_BASE_URL}${encodeRelativeFileUrl(requested)}`;
    try {
      const upstreamHeaders: Record<string, string> = {};
      if (typeof req.headers.range === 'string' && req.headers.range) {
        upstreamHeaders.Range = req.headers.range;
      }
      const upstream = await fetch(remoteUrl, {
        method: req.method === 'HEAD' ? 'HEAD' : 'GET',
        headers: upstreamHeaders,
      });
      if (!upstream.ok && upstream.status !== 206) {
        res.status(upstream.status === 404 ? 404 : 502).json({ error: 'File not found.' });
        return;
      }
      res.status(upstream.status);
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Content-Type', upstream.headers.get('content-type') || inferMimeType(resolved));
      res.setHeader('Content-Disposition', `${disposition}; filename="${safeDispositionName}"`);
      res.setHeader('Cache-Control', 'public, max-age=3600');
      const len = upstream.headers.get('content-length');
      if (len) res.setHeader('Content-Length', len);
      const acceptRanges = upstream.headers.get('accept-ranges');
      if (acceptRanges) res.setHeader('Accept-Ranges', acceptRanges);
      const contentRange = upstream.headers.get('content-range');
      if (contentRange) res.setHeader('Content-Range', contentRange);

      if (req.method === 'HEAD' || !upstream.body) {
        res.end();
        return;
      }
      const nodeStream = Readable.fromWeb(upstream.body as unknown as import('stream/web').ReadableStream);
      nodeStream.on('error', () => {
        if (!res.headersSent) res.status(502).end();
        else res.end();
      });
      nodeStream.pipe(res);
    } catch (err) {
      console.error('External uploads proxy error:', remoteUrl, err);
      res.status(502).json({ error: 'Unable to load external course file.' });
    }
  });

  // Health check
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'Jimskay Academic Hub', storage: 'local-project-files' });
  });

  // List all project-stored uploaded files across course subfolders
  app.get('/api/files', (_req: Request, res: Response) => {
    const manifest = readJsonFile<UploadManifestItem[]>(MANIFEST_PATH, []);
    const manifestByRel = new Map<string, UploadManifestItem>();
    for (const item of manifest) {
      const rel = (item.relativePath || item.filename || '').replace(/^\/+/, '');
      if (rel) manifestByRel.set(rel, item);
    }

    const found: Array<{ relPath: string; folder: string; stats: fs.Stats }> = [];
    scanUploadsRecursively(UPLOADS_DIR, UPLOADS_DIR, found);

    const files: UploadManifestItem[] = found.map(({ relPath, folder, stats }) => {
      const meta = manifestByRel.get(relPath);
      const baseName = path.basename(relPath);
      if (meta) {
        return {
          ...meta,
          relativePath: relPath,
          courseCode: meta.courseCode ? normalizeCourseFolder(meta.courseCode) : folder,
          filePath: encodeRelativeFileUrl(relPath),
          fileSizeBytes: stats.size,
          mimeType: meta.mimeType || inferMimeType(baseName),
        };
      }
      const id = crypto.createHash('sha1').update(relPath).digest('hex').slice(0, 16);
      return {
        id,
        filename: baseName,
        relativePath: relPath,
        originalFileName: baseName,
        filePath: encodeRelativeFileUrl(relPath),
        mimeType: inferMimeType(baseName),
        fileSizeBytes: stats.size,
        uploadedBy: 'project-upload',
        uploadedByEmail: '',
        courseCode: folder,
        title: formatReadableTitle(baseName),
        createdAt: stats.mtime.toISOString(),
      };
    });

    const seenRelPaths = new Set<string>(files.map((f) => f.relativePath));
    // Merge externally hosted files preserved in public/files-manifest.json
    const staticManifest = readJsonFile<{ files?: UploadManifestItem[] }>(STATIC_FILES_MANIFEST_PATH, {});
    if (Array.isArray(staticManifest.files)) {
      for (const item of staticManifest.files) {
        const rel = String(item.relativePath || item.filename || '').replace(/^\/+/, '');
        if (!rel || seenRelPaths.has(rel)) continue;
        seenRelPaths.add(rel);
        files.push({
          ...item,
          relativePath: rel,
          filePath: encodeRelativeFileUrl(rel),
          courseCode: item.courseCode ? normalizeCourseFolder(item.courseCode) : 'OTHER',
        });
      }
    }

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

    res.json({
      files,
      folderCounts,
      storageDirectory: EXTERNAL_UPLOADS_BASE_URL ? 'external+local' : 'public/uploads',
      externalBaseUrl: EXTERNAL_UPLOADS_BASE_URL || undefined,
    });
  });

  // --- Computer-Typeset Slide Transcriptions (Handwritten Notes -> Text, LaTeX, Tables) ---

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

  const convertTranscriptionSchema = z.object({
    filePath: z.string().min(1).max(600),
    courseCode: z.string().max(32).optional(),
    titleHint: z.string().max(200).optional(),
    // Optional data URL / base64 snapshot for PDF pages rendered via PDF.js canvas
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

  app.get('/api/transcriptions', (_req: Request, res: Response) => {
    const store = readJsonFile<Record<string, StoredTranscription>>(TRANSCRIPTIONS_PATH, {});
    res.json({
      count: Object.keys(store).length,
      transcriptions: store,
    });
  });

  app.post('/api/transcriptions/convert', requireAuth, async (req: Request, res: Response) => {
    const parsed = convertTranscriptionSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid transcription request.' });
      return;
    }
    const { filePath: requestedKey, courseCode, titleHint, imageBase64, mimeType, force } = parsed.data;
    const store = readJsonFile<Record<string, StoredTranscription>>(TRANSCRIPTIONS_PATH, {});

    if (!force && store[requestedKey]?.markdown) {
      res.json({ cached: true, transcription: store[requestedKey] });
      return;
    }

    if (!ai) {
      res.status(503).json({
        error: 'Slide conversion requires GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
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
      if (!requestedKey.startsWith('/uploads/')) {
        res.status(400).json({ error: 'Provide either a local /uploads/ image path or a page image snapshot.' });
        return;
      }
      let rel = '';
      try {
        rel = decodeURIComponent(requestedKey.slice('/uploads/'.length));
      } catch {
        res.status(400).json({ error: 'Invalid file path encoding.' });
        return;
      }
      const resolved = path.resolve(UPLOADS_DIR, rel);
      if (!rel || !resolved.startsWith(UPLOADS_DIR + path.sep)) {
        res.status(400).json({ error: 'Invalid slide image path.' });
        return;
      }
      const ext = path.extname(resolved).toLowerCase();
      if (ext === '.png') imgMime = 'image/png';
      else if (ext === '.webp') imgMime = 'image/webp';
      else if (ext === '.jpg' || ext === '.jpeg') imgMime = 'image/jpeg';
      else {
        res.status(400).json({ error: 'Unsupported image format for direct conversion.' });
        return;
      }
      originalName = path.basename(resolved);
      if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
        imgData = fs.readFileSync(resolved).toString('base64');
      } else if (EXTERNAL_UPLOADS_BASE_URL) {
        const remoteUrl = `${EXTERNAL_UPLOADS_BASE_URL}${encodeRelativeFileUrl(rel)}`;
        const upstream = await fetch(remoteUrl);
        if (!upstream.ok) {
          res.status(404).json({ error: 'Slide image not found.' });
          return;
        }
        const buf = Buffer.from(await upstream.arrayBuffer());
        imgData = buf.toString('base64');
      } else {
        res.status(404).json({ error: 'Slide image not found.' });
        return;
      }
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

      if (!imgData) {
        res.status(400).json({ error: 'The captured page image was empty. Please wait for the page to render and retry.' });
        return;
      }

      const raw = (interaction.output_text || '').trim();
      const fenceStripped = raw.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '').trim();
      const jsonMatch = fenceStripped.match(/\{[\s\S]*\}/);
      const out = JSON.parse(jsonMatch ? jsonMatch[0] : fenceStripped) as Partial<StoredTranscription>;
      if (!out.markdown || !out.title) {
        res.status(502).json({ error: 'Could not extract structured text from this slide. Please try again.' });
        return;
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

      store[requestedKey] = saved;
      writeJsonFile(TRANSCRIPTIONS_PATH, store);

      res.json({ cached: false, transcription: saved });
    } catch (error) {
      console.error('Transcription conversion error:', error);
      res.status(502).json({
        error: 'Unable to convert this slide right now. Please retry shortly.',
      });
    }
  });

  // Upload a slide, PDF, or downloadable resource directly into its course folder
  app.post('/api/upload', requireStaff, (req: Request, res: Response) => {
    upload.single('file')(req, res, (err: unknown) => {
      if (err) {
        const message = err instanceof Error ? err.message : 'Upload failed.';
        res.status(400).json({ error: message });
        return;
      }
      const file = req.file;
      if (!file) {
        res.status(400).json({ error: 'No file attached.' });
        return;
      }
      const authUser = (req as Request & { authUser?: VerifiedUser }).authUser!;
      const folder = normalizeCourseFolder(req.body?.courseCode);
      const relPath = path.relative(UPLOADS_DIR, file.path).split(path.sep).join('/');
      const item: UploadManifestItem = {
        id: crypto.randomUUID(),
        filename: file.filename,
        relativePath: relPath,
        originalFileName: file.originalname,
        filePath: encodeRelativeFileUrl(relPath),
        mimeType: file.mimetype || inferMimeType(file.originalname),
        fileSizeBytes: file.size,
        uploadedBy: authUser.uid,
        uploadedByEmail: authUser.email,
        courseCode: folder,
        title: typeof req.body?.title === 'string' && req.body.title.trim() ? req.body.title.trim().slice(0, 160) : formatReadableTitle(file.originalname),
        createdAt: new Date().toISOString(),
      };
      const manifest = readJsonFile<UploadManifestItem[]>(MANIFEST_PATH, []);
      manifest.unshift(item);
      writeJsonFile(MANIFEST_PATH, manifest);

      res.status(201).json(item);
    });
  });

  // Delete an uploaded project file (staff only) — supports nested <COURSE_CODE>/<filename>
  app.delete('/api/files/*', requireStaff, (req: Request, res: Response) => {
    const rawParam = String((req.params as Record<string, string>)[0] || '');
    let relPath = '';
    try {
      relPath = decodeURIComponent(rawParam).replace(/^\/+/, '');
    } catch {
      res.status(400).json({ error: 'Invalid filename.' });
      return;
    }
    const target = path.resolve(UPLOADS_DIR, relPath);
    if (!relPath || !target.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(400).json({ error: 'Invalid file path.' });
      return;
    }
    if (fs.existsSync(target) && fs.statSync(target).isFile()) {
      fs.unlinkSync(target);
    }
    const manifest = readJsonFile<UploadManifestItem[]>(MANIFEST_PATH, []);
    const filtered = manifest.filter((m) => (m.relativePath || m.filename) !== relPath && m.filename !== path.basename(relPath));
    writeJsonFile(MANIFEST_PATH, filtered);
    res.json({ ok: true, deleted: relPath });
  });

  // --- Server-Authoritative CBT Examination Engine ---

  app.post('/api/exams/start', requireAuth, (req: Request, res: Response) => {
    const parsed = startExamSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid exam configuration.', details: parsed.error.flatten() });
      return;
    }
    const authUser = (req as Request & { authUser?: VerifiedUser }).authUser!;
    const { courseId, courseCode, mode, durationMinutes, negativeMarking, questions } = parsed.data;

    const sessionId = `exam_${crypto.randomBytes(8).toString('hex')}`;
    const startedAt = Date.now();
    const durationSeconds = durationMinutes * 60;
    const expiresAt = startedAt + durationSeconds * 1000;

    const session: ServerExamSession = {
      sessionId,
      userId: authUser.uid,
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

    examSessionsMap.set(sessionId, session);
    persistExamSessions();

    // Strip answers & explanations before sending exam paper to client
    const sanitizedQuestions = questions.map(({ correctAnswer: _c, explanation: _e, workedSolution: _w, ...rest }) => rest);

    res.status(201).json({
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
    });
  });

  app.post('/api/exams/:sessionId/answer', requireAuth, (req: Request, res: Response) => {
    const authUser = (req as Request & { authUser?: VerifiedUser }).authUser!;
    const session = examSessionsMap.get(String(req.params.sessionId || ''));
    if (!session || session.userId !== authUser.uid) {
      res.status(404).json({ error: 'Examination session not found.' });
      return;
    }
    if (session.status === 'submitted') {
      res.status(409).json({ error: 'This examination has already been submitted.' });
      return;
    }
    if (Date.now() > session.expiresAt + 5000) {
      res.status(409).json({ error: 'Examination time limit has expired.' });
      return;
    }
    const parsed = answerExamSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid answer payload.' });
      return;
    }
    const { questionId, selectedAnswer, flagged } = parsed.data;
    const existsInExam = session.questions.some((q) => q.id === questionId);
    if (!existsInExam) {
      res.status(400).json({ error: 'Question does not belong to this examination.' });
      return;
    }
    session.answers[questionId] = selectedAnswer;
    if (typeof flagged === 'boolean') {
      session.flagged[questionId] = flagged;
    }
    persistExamSessions();
    res.json({ ok: true, serverNow: Date.now(), expiresAt: session.expiresAt });
  });

  app.post('/api/exams/:sessionId/submit', requireAuth, (req: Request, res: Response) => {
    const authUser = (req as Request & { authUser?: VerifiedUser }).authUser!;
    const session = examSessionsMap.get(String(req.params.sessionId || ''));
    if (!session || session.userId !== authUser.uid) {
      res.status(404).json({ error: 'Examination session not found.' });
      return;
    }

    // Idempotent duplicate submission protection
    if (session.status === 'submitted' && session.result) {
      res.json({
        alreadySubmitted: true,
        sessionId: session.sessionId,
        courseId: session.courseId,
        courseCode: session.courseCode,
        mode: session.mode,
        durationSeconds: session.durationSeconds,
        negativeMarking: session.negativeMarking,
        result: session.result,
      });
      return;
    }

    // Merge optional final client answer batch only if within grace window
    const finalAnswers = req.body?.answers;
    if (finalAnswers && typeof finalAnswers === 'object' && Date.now() <= session.expiresAt + 30000) {
      for (const q of session.questions) {
        if (typeof finalAnswers[q.id] === 'string') {
          session.answers[q.id] = finalAnswers[q.id].slice(0, 500);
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

    const topicBreakdown = Array.from(topicMap.entries()).map(([topic, stat]) => ({
      topic,
      correct: stat.correct,
      total: stat.total,
      accuracy: stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0,
    }));

    const difficultyBreakdown = Array.from(diffMap.entries()).map(([difficulty, stat]) => ({
      difficulty,
      correct: stat.correct,
      total: stat.total,
      accuracy: stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0,
    }));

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
      topicBreakdown,
      difficultyBreakdown,
      review,
    };

    persistExamSessions();

    res.json({
      alreadySubmitted: false,
      sessionId: session.sessionId,
      courseId: session.courseId,
      courseCode: session.courseCode,
      mode: session.mode,
      durationSeconds: session.durationSeconds,
      negativeMarking: session.negativeMarking,
      result: session.result,
    });
  });

  // --- Optional Academic Assistant (Server-Side Gemini Interactions API) ---

  app.post('/api/assistant/ask', requireAuth, async (req: Request, res: Response) => {
    if (!ai) {
      res.status(503).json({
        error: 'The Academic Assistant is not configured in this environment. Check Settings > Secrets for GEMINI_API_KEY.',
      });
      return;
    }
    const parsed = assistantAskSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Please enter a valid academic question.' });
      return;
    }
    const { question, courseCode, courseTitle, topicTitle, materialContext, mode, stream: wantStream } = parsed.data;
    const modeGuidance: Record<string, string> = {
      explain_simple: 'Explain clearly for a 100-level university student using intuitive analogies and clean steps.',
      explain_advanced: 'Provide a rigorous university-level derivation or deeper conceptual treatment with proper notation.',
      worked_solution: 'Walk through the solution step by step, clearly labeling formulas, substitutions, units, and final answer.',
      summarize: 'Summarize the core definitions, laws, and revision takeaways concisely in structured bullet points.',
      study_plan: 'Create a practical, realistic revision plan broken into focused study blocks with active recall checkpoints.',
    };

    const thinkingLevel: 'minimal' | 'low' =
      mode === 'worked_solution' || mode === 'explain_advanced' ? 'low' : 'minimal';

    const notice = 'Generated study guidance — verify against official lecturer notes and approved course textbooks.';

    const systemInstruction = `You are the Academic Study Assistant inside Jimskay Academic Hub.
- Be accurate, direct, concise, and honest. Jump straight to the answer without filler preambles.
- Never invent official university past paper questions, examination dates, or citations.
- Use clean LaTeX math ($...$ inline, $$...$$ display) whenever writing formulas.
- ${modeGuidance[mode]}
${courseCode ? `Course context: ${courseCode}${courseTitle ? ` — ${courseTitle}` : ''}.` : ''}
${topicTitle ? `Topic focus: ${topicTitle}.` : ''}
${materialContext ? `Reference excerpt provided by student:\n"""${materialContext.slice(0, 4500)}"""` : 'No uploaded lecture excerpt was attached; state assumptions briefly if needed.'}`;

    const useStreaming = Boolean(wantStream || req.headers.accept?.includes('text/event-stream'));

    if (useStreaming) {
      let clientClosed = false;
      res.on('close', () => {
        if (!res.writableEnded) {
          clientClosed = true;
        }
      });

      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.setHeader('X-Accel-Buffering', 'no');
      res.flushHeaders();

      const writeEvent = (event: string, payload: unknown) => {
        if (clientClosed || res.writableEnded) return;
        res.write(`event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`);
      };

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
          if (clientClosed) break;
          if (event.event_type === 'step.delta' && event.delta.type === 'text' && event.delta.text) {
            hasText = true;
            writeEvent('delta', { text: event.delta.text });
          }
        }

        if (!clientClosed) {
          if (!hasText) {
            writeEvent('delta', { text: 'No response text was returned. Please try rephrasing your question.' });
          }
          writeEvent('done', { notice });
          res.end();
        }
      } catch (error) {
        console.error('Assistant stream error:', error);
        if (!clientClosed) {
          writeEvent('error', {
            error: 'Unable to reach the Academic Assistant right now. Please try again shortly.',
          });
          res.end();
        }
      }
      return;
    }

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: question,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: thinkingLevel },
        store: false,
      });
      res.json({
        answer: interaction.output_text || 'No response text was returned. Please try rephrasing your question.',
        notice,
      });
    } catch (error) {
      console.error('Assistant API error:', error);
      res.status(502).json({
        error: 'Unable to reach the Academic Assistant right now. Please try again shortly.',
      });
    }
  });

  // Draft Original Practice Questions (Lecturer/Admin only, always saved as Draft pending review)
  app.post('/api/assistant/draft-questions', requireStaff, async (req: Request, res: Response) => {
    if (!ai) {
      res.status(503).json({
        error: 'Question drafting assistant requires GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }
    const parsed = draftQuestionsSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid question drafting parameters.' });
      return;
    }
    const { courseCode, topicTitle, difficulty, count, syllabusNotes } = parsed.data;

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: `Author ${count} original university-level ${difficulty} multiple-choice practice questions for ${courseCode} on the topic "${topicTitle}".
${syllabusNotes ? `Focus strictly on these verified syllabus notes:\n${syllabusNotes}` : 'Ensure concepts are foundational, accurate, and unambiguous.'}
Avoid repetitive filler or trivial number swaps. Verify every calculation and provide a clear explanation and worked solution where applicable.`,
        system_instruction: 'You are a university assessment designer. Author original practice questions only. Never claim questions come from past papers.',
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
      res.json({
        questions: Array.isArray(drafted) ? drafted : [],
        status: 'draft',
        sourceClassification: 'original',
        notice: 'Draft questions require human verification before publication.',
      });
    } catch (error) {
      console.error('Draft question API error:', error);
      res.status(502).json({ error: 'Failed to draft questions. Please try again.' });
    }
  });

  // Catch-all for unknown /api routes
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  // Frontend Vite middleware in dev / static dist in production
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Jimskay Academic Hub server running on http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
