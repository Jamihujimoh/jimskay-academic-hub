import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import multer from 'multer';
import dotenv from 'dotenv';
import { z } from 'zod';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { fileURLToPath } from 'url';
import { verifyBearerUser, type VerifiedUser } from './server-lib/auth.ts';
import {
  ASSISTANT_NOTICE,
  KNOWN_COURSE_FOLDERS,
  assistantAskSchema,
  buildAssistantRequest,
  convertTranscriptionSchema,
  draftQuestions,
  draftQuestionsSchema,
  normalizeCourseFolder,
  transcribeSlide,
  type StoredTranscription,
} from './server-lib/academic-ai.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT_DIR = __dirname;
const PUBLIC_DIR = path.resolve(ROOT_DIR, 'public');
const UPLOADS_DIR = path.resolve(PUBLIC_DIR, 'uploads');
const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const MANIFEST_PATH = path.resolve(DATA_DIR, 'uploads-manifest.json');
const EXAM_SESSIONS_PATH = path.resolve(DATA_DIR, 'exam-sessions.json');
const TRANSCRIPTIONS_PATH = path.resolve(DATA_DIR, 'slide-transcriptions.json');

// Ensure project-local upload & persistence directories exist
fs.mkdirSync(UPLOADS_DIR, { recursive: true });
fs.mkdirSync(DATA_DIR, { recursive: true });

// Server-side Gemini client (strictly server-only; never exposed to browser)
const geminiApiKey = process.env.GEMINI_API_KEY;
const ai = geminiApiKey
  ? new GoogleGenAI({
      apiKey: geminiApiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

// --- Types ---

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

async function requireAuth(req: Request, res: Response, next: NextFunction): Promise<void> {
  const user = await verifyBearerUser(req.headers.authorization, { skipRoleLookup: true });
  if (!user) {
    res.status(401).json({ error: 'Authentication required. Please sign in and retry.' });
    return;
  }
  (req as Request & { authUser?: VerifiedUser }).authUser = user;
  next();
}

async function requireStaff(req: Request, res: Response, next: NextFunction): Promise<void> {
  const user = await verifyBearerUser(req.headers.authorization);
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
  app.use(express.json({ limit: '4mb' }));

  // Serve project-stored uploaded files safely with path traversal prevention
  app.use('/uploads', (req: Request, res: Response) => {
    let requested = '';
    try {
      requested = decodeURIComponent(req.path || '').replace(/^\/+/, '');
    } catch {
      res.status(400).json({ error: 'Invalid file path.' });
      return;
    }
    const resolved = path.resolve(UPLOADS_DIR, requested);
    if (
      !requested ||
      !resolved.startsWith(UPLOADS_DIR + path.sep) ||
      !fs.existsSync(resolved) ||
      !fs.statSync(resolved).isFile()
    ) {
      res.status(404).json({ error: 'File not found.' });
      return;
    }
    const ext = path.extname(resolved).toLowerCase();
    const safeDispositionName = path.basename(resolved).replace(/["\r\n]/g, '_');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Type', inferMimeType(resolved));
    if (INLINE_SAFE_EXTENSIONS.has(ext) && req.query.download !== '1') {
      res.setHeader('Content-Disposition', `inline; filename="${safeDispositionName}"`);
    } else {
      res.setHeader('Content-Disposition', `attachment; filename="${safeDispositionName}"`);
    }
    res.sendFile(resolved);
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
      storageDirectory: 'public/uploads',
    });
  });

  // --- Computer-Typeset Slide Transcriptions (Handwritten Notes -> Text, LaTeX, Tables) ---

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
      if (!rel || !resolved.startsWith(UPLOADS_DIR + path.sep) || !fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
        res.status(404).json({ error: 'Slide image not found.' });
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
      imgData = fs.readFileSync(resolved).toString('base64');
      originalName = path.basename(resolved);
    }

    try {
      const saved = await transcribeSlide(ai, {
        filePath: requestedKey,
        courseCode,
        titleHint,
        originalFileName: originalName,
        imageBase64: imgData,
        mimeType: imgMime,
      });
      if (!saved) {
        res.status(502).json({ error: 'Could not extract structured text from this slide. Please try again.' });
        return;
      }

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
    const wantStream = parsed.data.stream;
    const request = buildAssistantRequest(parsed.data);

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
        const stream = await ai.interactions.create({ ...request, stream: true });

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
          writeEvent('done', { notice: ASSISTANT_NOTICE });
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
      const interaction = await ai.interactions.create(request);
      res.json({
        answer: interaction.output_text || 'No response text was returned. Please try rephrasing your question.',
        notice: ASSISTANT_NOTICE,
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
    try {
      const questions = await draftQuestions(ai, parsed.data);
      res.json({
        questions,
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
