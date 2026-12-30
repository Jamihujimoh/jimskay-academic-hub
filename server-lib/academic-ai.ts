import type { GoogleGenAI } from '@google/genai';
import { z } from 'zod';

export const GEMINI_MODEL = 'gemini-helium';

export const ASSISTANT_NOTICE = 'Generated study guidance — verify against official lecturer notes and approved course textbooks.';

export const KNOWN_COURSE_FOLDERS = new Set([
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

export function normalizeCourseFolder(raw?: unknown): string {
  const cleaned = String(raw || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '')
    .slice(0, 16);
  if (!cleaned) return 'OTHER';
  if (KNOWN_COURSE_FOLDERS.has(cleaned)) return cleaned;
  return cleaned;
}

export const assistantAskSchema = z.object({
  question: z.string().min(2).max(2000),
  courseCode: z.string().max(24).optional(),
  courseTitle: z.string().max(160).optional(),
  topicTitle: z.string().max(160).optional(),
  materialContext: z.string().max(6000).optional(),
  mode: z.enum(['explain_simple', 'explain_advanced', 'worked_solution', 'summarize', 'study_plan']).default('explain_simple'),
  stream: z.boolean().optional(),
});

export const draftQuestionsSchema = z.object({
  courseCode: z.string().min(2).max(24),
  topicTitle: z.string().min(2).max(160),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced', 'expert']).default('intermediate'),
  count: z.number().int().min(1).max(10).default(3),
  syllabusNotes: z.string().max(4000).optional(),
});

export function buildAssistantRequest(data: z.infer<typeof assistantAskSchema>) {
  const { question, courseCode, courseTitle, topicTitle, materialContext, mode } = data;
      const modeGuidance: Record<string, string> = {
        explain_simple: 'Explain clearly for a 100-level university student using intuitive analogies and clean steps.',
        explain_advanced: 'Provide a rigorous university-level derivation or deeper conceptual treatment with proper notation.',
        worked_solution: 'Walk through the solution step by step, clearly labeling formulas, substitutions, units, and final answer.',
        summarize: 'Summarize the core definitions, laws, and revision takeaways concisely in structured bullet points.',
        study_plan: 'Create a practical, realistic revision plan broken into focused study blocks with active recall checkpoints.',
      };

      const thinkingLevel: 'minimal' | 'low' =
        mode === 'worked_solution' || mode === 'explain_advanced' ? 'low' : 'minimal';

          const systemInstruction = `You are the Academic Study Assistant inside Jimskay Academic Hub.
- Be accurate, direct, concise, and honest. Jump straight to the answer without filler preambles.
- Never invent official university past paper questions, examination dates, or citations.
- Use clean LaTeX math ($...$ inline, $$...$$ display) whenever writing formulas.
- ${modeGuidance[mode]}
${courseCode ? `Course context: ${courseCode}${courseTitle ? ` — ${courseTitle}` : ''}.` : ''}
${topicTitle ? `Topic focus: ${topicTitle}.` : ''}
${materialContext ? `Reference excerpt provided by student:\n"""${materialContext.slice(0, 4500)}"""` : 'No uploaded lecture excerpt was attached; state assumptions briefly if needed.'}`;

  return {
    model: GEMINI_MODEL,
    input: question,
    system_instruction: systemInstruction,
    generation_config: { thinking_level: thinkingLevel },
    store: false,
  };
}

export async function draftQuestions(
  ai: GoogleGenAI,
  data: z.infer<typeof draftQuestionsSchema>
): Promise<unknown[]> {
  const { courseCode, topicTitle, difficulty, count, syllabusNotes } = data;
        const interaction = await ai.interactions.create({
          model: GEMINI_MODEL,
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
        const raw = interaction.output_text?.trim() || '[]';
        const drafted = JSON.parse(raw);
  return Array.isArray(drafted) ? drafted : [];
}

  export interface StoredTranscription {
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

  export const convertTranscriptionSchema = z.object({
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

/** Returns null when the model did not produce usable structured text. */
export async function transcribeSlide(
  ai: GoogleGenAI,
  slide: {
    filePath: string;
    courseCode?: string;
    titleHint?: string;
    originalFileName: string;
    imageBase64: string;
    mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  }
): Promise<StoredTranscription | null> {
  const { filePath, courseCode, titleHint, originalFileName, imageBase64, mimeType } = slide;
  const interaction = await ai.interactions.create({
    model: GEMINI_MODEL,
    system_instruction: TRANSCRIPTION_SYSTEM_PROMPT,
    input: [
      { type: 'image', mime_type: mimeType, data: imageBase64 },
      {
        type: 'text',
        text: `Course: ${courseCode || 'Academic'}\nSource: ${titleHint || originalFileName}\nConvert this lecture slide image into computer-typeset university textbook Markdown with clean LaTeX equations and Markdown equation/summary tables.`,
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
  const cleaned = raw.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '').trim();
  const out = JSON.parse(cleaned) as Partial<StoredTranscription>;
  if (!out.markdown || !out.title) {
    return null;
  }

  return {
    filePath,
    courseCode: normalizeCourseFolder(courseCode || filePath.split('/')[2] || 'OTHER'),
    originalFileName,
    title: String(out.title).trim().slice(0, 180),
    topic: String(out.topic || courseCode || 'Lecture Notes').trim().slice(0, 100),
    slideType: out.slideType || 'handwritten_note',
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
    model: GEMINI_MODEL,
  };
}
