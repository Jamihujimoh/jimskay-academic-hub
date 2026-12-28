import dotenv from 'dotenv';
import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const ROOT_DIR = process.cwd();
const UPLOADS_DIR = path.resolve(ROOT_DIR, 'public', 'uploads');
const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const OUTPUT_PATH = path.resolve(DATA_DIR, 'slide-transcriptions.json');

fs.mkdirSync(DATA_DIR, { recursive: true });

export interface KeyEquation {
  label: string;
  expression: string;
  meaning: string;
}

export interface SlideTranscription {
  filePath: string;
  courseCode: string;
  originalFileName: string;
  title: string;
  topic: string;
  slideType: 'handwritten_note' | 'typed_slide' | 'timetable' | 'diagram' | 'portal_screenshot';
  isHandwritten: boolean;
  markdown: string;
  keyEquations: KeyEquation[];
  updatedAt: string;
  model: string;
}

type TranscriptionStore = Record<string, SlideTranscription>;

function loadStore(): TranscriptionStore {
  try {
    if (!fs.existsSync(OUTPUT_PATH)) return {};
    return JSON.parse(fs.readFileSync(OUTPUT_PATH, 'utf-8')) as TranscriptionStore;
  } catch {
    return {};
  }
}

function saveStore(store: TranscriptionStore): void {
  const tmp = `${OUTPUT_PATH}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(store, null, 2), 'utf-8');
  fs.renameSync(tmp, OUTPUT_PATH);
}

function inferMimeType(filename: string): string {
  const ext = path.extname(filename).toLowerCase();
  if (ext === '.png') return 'image/png';
  if (ext === '.webp') return 'image/webp';
  return 'image/jpeg';
}

function encodeFilePath(courseCode: string, filename: string): string {
  return `/uploads/${encodeURIComponent(courseCode)}/${encodeURIComponent(filename)}`;
}

function collectImages(): Array<{ courseCode: string; filename: string; fullPath: string; filePath: string }> {
  const items: Array<{ courseCode: string; filename: string; fullPath: string; filePath: string }> = [];
  if (!fs.existsSync(UPLOADS_DIR)) return items;
  for (const entry of fs.readdirSync(UPLOADS_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const courseCode = entry.name;
    const dir = path.join(UPLOADS_DIR, courseCode);
    for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!f.isFile()) continue;
      if (!/\.(jpe?g|png|webp)$/i.test(f.name)) continue;
      items.push({
        courseCode,
        filename: f.name,
        fullPath: path.join(dir, f.name),
        filePath: encodeFilePath(courseCode, f.name),
      });
    }
  }
  items.sort((a, b) => a.courseCode.localeCompare(b.courseCode) || a.filename.localeCompare(b.filename));
  return items;
}

const SYSTEM_INSTRUCTION = `You are an expert university textbook typesetter and STEM academic editor for Obafemi Awolowo University (OAU) 100-level courses.
Convert handwritten or image lecture slides into crisp, accurate, computer-typeset Markdown with standard LaTeX math ($...$ inline, $$...$$ block) and chemistry (\\ce{...} when needed).

Rules:
1. Transcribe every legible definition, derivation, question, worked solution, diagram description, timetable row, and note faithfully. Never invent missing text or fake numbers; mark truly unreadable ink as [unclear].
2. Normalize handwritten vector notation strictly to standard LaTeX: $\\vec{a}$, $\\vec{AB}$, $\\hat{i}$, $\\hat{j}$, $\\hat{k}$, $\\hat{u}$, $|\\vec{a}|$, $\\cdot$, $\\times$.
3. Use clean headings (##, ###), bold labels, numbered steps, and **Markdown tables** (| Column | Column |) whenever a slide contains a timetable, comparison, component breakdown, law list, or set of key equations.
4. Always append a concise **## Summary Equation Table** if the slide contains formulas/equations (or a clean **Key Takeaway Table** for conceptual slides).
5. If a handwritten page shows two columns (left & right), read the left column top-to-bottom first, then the right column top-to-bottom, and keep worked solutions clearly structured with **Problem**, **Given**, **Formula**, **Solution**, and **Final Answer**.
6. If a slide contains a hand-drawn diagram (e.g., triangle, vector arrows, axes, particles), include a crisp **> Diagram Note:** blockquote describing the labeled vertices, directions, and relationships accurately.
7. Output strictly valid JSON matching the requested schema.`;

const RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    title: { type: 'string', description: 'Clean descriptive title of the lecture slide.' },
    topic: { type: 'string', description: 'Short topic heading (e.g., Vectors, Linear Independence, States of Matter, Timetable).' },
    slideType: {
      type: 'string',
      enum: ['handwritten_note', 'typed_slide', 'timetable', 'diagram', 'portal_screenshot'],
    },
    isHandwritten: { type: 'boolean' },
    markdown: { type: 'string', description: 'Complete computer-typeset Markdown with LaTeX equations and Markdown tables.' },
    keyEquations: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          label: { type: 'string' },
          expression: { type: 'string', description: 'Pure LaTeX expression without surrounding $ delimiters.' },
          meaning: { type: 'string' },
        },
        required: ['label', 'expression', 'meaning'],
      },
    },
  },
  required: ['title', 'topic', 'slideType', 'isHandwritten', 'markdown', 'keyEquations'],
};

async function transcribeOne(
  ai: GoogleGenAI,
  item: { courseCode: string; filename: string; fullPath: string; filePath: string },
  attempt = 1
): Promise<SlideTranscription> {
  const buf = fs.readFileSync(item.fullPath);
  const mime = inferMimeType(item.filename);

  try {
    const res = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: SYSTEM_INSTRUCTION,
      input: [
        { type: 'image', mime_type: mime, data: buf.toString('base64') },
        {
          type: 'text',
          text: `Course: ${item.courseCode}\nFilename: ${item.filename}\nTranscribe this lecture image completely into computer-typeset university textbook text with clean LaTeX equations and Markdown equation/summary tables.`,
        },
      ],
      generation_config: { thinking_level: 'minimal' },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: RESPONSE_SCHEMA,
      },
      store: false,
    });

    const raw = (res.output_text || '').trim();
    const cleaned = raw.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '').trim();
    const parsed = JSON.parse(cleaned) as Partial<SlideTranscription>;
    if (!parsed.markdown || !parsed.title) {
      throw new Error('Incomplete JSON returned by model');
    }

    return {
      filePath: item.filePath,
      courseCode: item.courseCode,
      originalFileName: item.filename,
      title: String(parsed.title).trim(),
      topic: String(parsed.topic || item.courseCode).trim(),
      slideType: (parsed.slideType as SlideTranscription['slideType']) || 'handwritten_note',
      isHandwritten: Boolean(parsed.isHandwritten),
      markdown: String(parsed.markdown).trim(),
      keyEquations: Array.isArray(parsed.keyEquations)
        ? parsed.keyEquations.slice(0, 12).map((eq) => ({
            label: String(eq.label || '').trim(),
            expression: String(eq.expression || '').replace(/^\$+|\$+$/g, '').trim(),
            meaning: String(eq.meaning || '').trim(),
          }))
        : [],
      updatedAt: new Date().toISOString(),
      model: 'gemini-helium',
    };
  } catch (err) {
    if (attempt < 3) {
      const delay = 1500 * attempt;
      await new Promise((r) => setTimeout(r, delay));
      return transcribeOne(ai, item, attempt + 1);
    }
    throw err;
  }
}

async function main() {
  if (!process.env.GEMINI_API_KEY) {
    console.error('Missing GEMINI_API_KEY');
    process.exit(1);
  }
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  const store = loadStore();
  const images = collectImages();
  const forceAll = process.argv.includes('--force');
  const pending = images.filter((it) => forceAll || !store[it.filePath]?.markdown);

  console.log(`Found ${images.length} image slides total (${pending.length} pending, ${images.length - pending.length} already converted).`);
  if (pending.length === 0) return;

  const CONCURRENCY = 6;
  let completed = 0;
  let failed = 0;
  let cursor = 0;

  async function worker() {
    while (cursor < pending.length) {
      const idx = cursor++;
      const item = pending[idx];
      const t0 = Date.now();
      try {
        const result = await transcribeOne(ai, item);
        store[item.filePath] = result;
        saveStore(store);
        completed += 1;
        console.log(`[${completed + failed}/${pending.length}] OK ${item.courseCode}/${item.filename} (${Date.now() - t0}ms) -> ${result.title}`);
      } catch (err) {
        failed += 1;
        console.error(`[${completed + failed}/${pending.length}] FAIL ${item.courseCode}/${item.filename}:`, err instanceof Error ? err.message : err);
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, pending.length) }, () => worker()));
  console.log(`Done! Converted: ${completed}, Failed: ${failed}, Total saved: ${Object.keys(store).length}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
