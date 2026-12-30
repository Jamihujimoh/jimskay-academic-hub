import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.resolve(ROOT_DIR, 'public');
const UPLOADS_DIR = path.resolve(PUBLIC_DIR, 'uploads');
const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const MANIFEST_SRC = path.resolve(DATA_DIR, 'uploads-manifest.json');
const TRANSCRIPTIONS_SRC = path.resolve(DATA_DIR, 'slide-transcriptions.json');
const FILES_MANIFEST_OUT = path.resolve(PUBLIC_DIR, 'files-manifest.json');
const TRANSCRIPTIONS_OUT = path.resolve(PUBLIC_DIR, 'slide-transcriptions.json');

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
  'CEE101',
  'LIB001',
  'BIO101',
  'OTHER',
]);

function normalizeCourseFolder(raw) {
  const cleaned = String(raw || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '')
    .slice(0, 16);
  if (!cleaned) return 'OTHER';
  return cleaned;
}

function encodeRelativeFileUrl(relPath) {
  return `/uploads/${relPath
    .split('/')
    .filter(Boolean)
    .map((seg) => encodeURIComponent(seg))
    .join('/')}`;
}

function inferMimeType(filename) {
  const ext = path.extname(filename).toLowerCase();
  const map = {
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

function formatReadableTitle(filename) {
  const ext = path.extname(filename);
  const base = path.basename(filename, ext);
  return base.replace(/[_]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function readJson(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch {
    return fallback;
  }
}

function scanUploadsRecursively(dir, rootDir, out) {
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

fs.mkdirSync(PUBLIC_DIR, { recursive: true });

// 1. Generate public/files-manifest.json
const manifest = readJson(MANIFEST_SRC, []);
const manifestByRel = new Map();
for (const item of Array.isArray(manifest) ? manifest : []) {
  const rel = String(item?.relativePath || item?.filename || '').replace(/^\/+/, '');
  if (rel) manifestByRel.set(rel, item);
}

const found = [];
scanUploadsRecursively(UPLOADS_DIR, UPLOADS_DIR, found);

const files = found.map(({ relPath, folder, stats }) => {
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

const folderCounts = {};
for (const folder of KNOWN_COURSE_FOLDERS) folderCounts[folder] = 0;
for (const f of files) {
  const code = f.courseCode || 'OTHER';
  folderCounts[code] = (folderCounts[code] || 0) + 1;
}

const existingStaticManifest = readJson(FILES_MANIFEST_OUT, null);
const preserveExisting =
  files.length === 0 &&
  existingStaticManifest &&
  Array.isArray(existingStaticManifest.files) &&
  existingStaticManifest.files.length > 0;

if (!preserveExisting) {
  fs.writeFileSync(
    FILES_MANIFEST_OUT,
    JSON.stringify(
      {
        files,
        folderCounts,
        storageDirectory: 'public/uploads',
        generatedAt: new Date().toISOString(),
      },
      null,
      2
    ),
    'utf-8'
  );
}

// 2. Copy pre-generated slide transcriptions into public/slide-transcriptions.json
const transcriptions = readJson(TRANSCRIPTIONS_SRC, {});
fs.writeFileSync(
  TRANSCRIPTIONS_OUT,
  JSON.stringify(
    {
      count: Object.keys(transcriptions || {}).length,
      transcriptions: transcriptions || {},
    },
    null,
    2
  ),
  'utf-8'
);

console.log(
  `Generated static manifests: ${files.length} files, ${Object.keys(transcriptions || {}).length} transcriptions.`
);
