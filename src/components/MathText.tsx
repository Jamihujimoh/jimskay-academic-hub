import { useMemo } from 'react';
import katex from 'katex';
import 'katex/contrib/mhchem';

interface Segment {
  type: 'text' | 'inline' | 'display';
  value: string;
}

// Safely tokenizes $...$, $$...$$, \(...\), \[...\], and standalone \ce{...}
const MATH_TOKEN_REGEX =
  /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$(?!\s)(?:\\.|[^$\\])+\$|\\ce\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\})/g;

// Safely tokenizes **bold**, *italic*, and `code` inside plain text segments
const INLINE_MD_REGEX = /(\*\*[^*]+\*\*|`[^`]+`|\*(?!\s)[^*\n]+(?<!\s)\*)/g;

function tokenizeMath(input: string): Segment[] {
  const segments: Segment[] = [];
  let lastIndex = 0;

  for (const match of input.matchAll(MATH_TOKEN_REGEX)) {
    const start = match.index ?? 0;
    if (start > lastIndex) {
      segments.push({ type: 'text', value: input.slice(lastIndex, start) });
    }
    const raw = match[0];
    if (raw.startsWith('$$') && raw.endsWith('$$')) {
      segments.push({ type: 'display', value: raw.slice(2, -2).trim() });
    } else if (raw.startsWith('\\[') && raw.endsWith('\\]')) {
      segments.push({ type: 'display', value: raw.slice(2, -2).trim() });
    } else if (raw.startsWith('\\(') && raw.endsWith('\\)')) {
      segments.push({ type: 'inline', value: raw.slice(2, -2).trim() });
    } else if (raw.startsWith('$') && raw.endsWith('$')) {
      segments.push({ type: 'inline', value: raw.slice(1, -1).trim() });
    } else {
      segments.push({ type: 'inline', value: raw });
    }
    lastIndex = start + raw.length;
  }

  if (lastIndex < input.length) {
    segments.push({ type: 'text', value: input.slice(lastIndex) });
  }
  return segments;
}

function normalizeLatexForDisplay(expr: string): string {
  let out = expr;
  // Use single crisp AMS glyphs instead of overlaid slash lines (\not<, \not>, \not=)
  out = out.replace(/\\not\s*</g, '\\nless');
  out = out.replace(/\\not\s*>/g, '\\ngtr');
  out = out.replace(/\\not\s*=/g, '\\neq');
  // Separate adjacent outer/inner absolute value bars like ||x| - |y|| using
  // native font delimiters (\left|/\right|) instead of SVG vertical bars.
  out = out.replace(/\|\|([^|]+)\|\s*-\s*\|([^|]+)\|\|/g, '\\left|\\,|$1| - |$2|\\,\\right|');
  // Replace \bigl|...\bigr| with \left|...\right| so outer absolute-value bars render
  // as crisp native KaTeX glyphs (0 SVG bars) rather than absolute-positioned SVG strokes.
  out = out.replace(/\\bigl\|/g, '\\left|').replace(/\\bigr\|/g, '\\right|');
  // Separate touching unescaped bars such as |a||b| so they do not fuse into a thick double bar.
  out = out.replace(/(?<!\\)\|\|(?=[a-zA-Z0-9\\(])/g, '|\\,|');
  // Add thin breathing space around every |...| inside superscripts/subscripts (e.g. 2^{|A|}, a^{|x|+|y|})
  // so tight script-size bars never collide visually with the enclosed letter.
  out = out.replace(/([\^_]\{)([^{}]+)(\})/g, (_, open: string, inner: string, close: string) => {
    if (!inner.includes('|')) return `${open}${inner}${close}`;
    const spaced = inner.replace(/(?<!\\)\|([^|\\]+)(?<!\\)\|/g, '|\\,$1\\,|');
    return `${open}${spaced}${close}`;
  });
  return out;
}

function renderLatex(expr: string, displayMode: boolean): string {
  try {
    return katex.renderToString(normalizeLatexForDisplay(expr), {
      displayMode,
      throwOnError: false,
      strict: 'ignore',
      trust: false, // Security: disallow \href, \htmlId, etc.
      output: 'html',
    });
  } catch {
    return '';
  }
}

function renderMathSegments(input: string, keyPrefix: string) {
  const parts = tokenizeMath(input);
  if (parts.length === 1 && parts[0].type === 'text') {
    return input;
  }
  return parts.map((part, idx) => {
    if (part.type === 'text') {
      return <span key={`${keyPrefix}-tx-${idx}`}>{part.value}</span>;
    }
    const html = renderLatex(part.value, part.type === 'display');
    if (!html) return <span key={`${keyPrefix}-fb-${idx}`}>{part.value}</span>;
    if (part.type === 'display') {
      return (
        <span
          key={`${keyPrefix}-dm-${idx}`}
          role="math"
          aria-label={part.value}
          className="block my-2 overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }
    return (
      <span
        key={`${keyPrefix}-im-${idx}`}
        role="math"
        aria-label={part.value}
        className="inline-block align-baseline mx-[1px]"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  });
}

function renderInlineRichWithMath(text: string, keyPrefix: string) {
  const parts: Array<string | React.ReactElement | Array<string | React.ReactElement>> = [];
  let lastIndex = 0;
  let k = 0;

  // Match **bold** (allowing nested $...$ math like **$A$ only**), `code`,
  // standalone $...$ math (protecting asterisks like $x^*$), standalone \ce{...},
  // or *italic*.
  const RICH_WITH_MATH_REGEX =
    /(\*\*(?:\$(?!\s)(?:\\.|[^$\\])+\$|[^*\n])+?\*\*|`[^`\n]+?`|\$(?!\s)(?:\\.|[^$\\])+\$|\\ce\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}|\*(?!\s)(?:\$(?!\s)(?:\\.|[^$\\])+\$|[^*\n])+?(?<!\s)\*)/g;

  for (const match of text.matchAll(RICH_WITH_MATH_REGEX)) {
    const start = match.index ?? 0;
    if (start > lastIndex) {
      parts.push(renderMathSegments(text.slice(lastIndex, start), `${keyPrefix}-pre-${k}`));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={`${keyPrefix}-b-${k++}`} className="font-semibold text-slate-900 dark:text-slate-100">
          {renderMathSegments(token.slice(2, -2), `${keyPrefix}-bm-${k}`)}
        </strong>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={`${keyPrefix}-c-${k++}`}
          className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[0.85em] font-mono text-amber-800 dark:text-amber-300"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if ((token.startsWith('$') && token.endsWith('$')) || token.startsWith('\\ce{')) {
      parts.push(renderMathSegments(token, `${keyPrefix}-m-${k++}`));
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <em key={`${keyPrefix}-i-${k++}`} className="italic">
          {renderMathSegments(token.slice(1, -1), `${keyPrefix}-im-${k}`)}
        </em>
      );
    } else {
      parts.push(token);
    }
    lastIndex = start + token.length;
  }

  if (lastIndex < text.length) {
    parts.push(renderMathSegments(text.slice(lastIndex), `${keyPrefix}-tail`));
  }
  return parts;
}

function renderInlinePlain(text: string, keyPrefix: string) {
  const parts: Array<string | React.ReactElement> = [];
  let lastIndex = 0;
  let k = 0;
  for (const match of text.matchAll(INLINE_MD_REGEX)) {
    const start = match.index ?? 0;
    if (start > lastIndex) {
      parts.push(text.slice(lastIndex, start));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={`${keyPrefix}-b-${k++}`} className="font-semibold text-slate-900 dark:text-slate-100">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={`${keyPrefix}-c-${k++}`}
          className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[0.85em] font-mono text-amber-800 dark:text-amber-300"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <em key={`${keyPrefix}-i-${k++}`} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    } else {
      parts.push(token);
    }
    lastIndex = start + token.length;
  }
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

interface MathTextProps {
  text?: string | null;
  className?: string;
  forceDisplay?: boolean;
  richInline?: boolean;
}

/**
 * Renders inline and display LaTeX math, physics, and chemistry (\ce{...}) expressions
 * cleanly via KaTeX with optional safe inline Markdown (**bold**, *italic*, `code`).
 */
export function MathText({ text, className = '', forceDisplay = false, richInline = false }: MathTextProps) {
  const rendered = useMemo(() => {
    if (!text) return null;
    if (forceDisplay) {
      const stripped = text
        .trim()
        .replace(/^\$\$|\$\$$/g, '')
        .replace(/^\\\[|\\\]$/g, '')
        .replace(/^\$|\$$/g, '');
      const html = renderLatex(stripped, true);
      if (!html) return <span className={className}>{text}</span>;
      return (
        <span
          role="math"
          aria-label={stripped}
          className={className}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }

    if (richInline && !text.includes('$$') && !text.includes('\\[')) {
      return <span className={className}>{renderInlineRichWithMath(text, 'rm')}</span>;
    }

    const parts = tokenizeMath(text);
    if (parts.length === 1 && parts[0].type === 'text') {
      if (!richInline) return <span className={className}>{text}</span>;
      return <span className={className}>{renderInlinePlain(text, 't0')}</span>;
    }
    return (
      <span className={className}>
        {parts.map((part, idx) => {
          if (part.type === 'text') {
            return richInline ? (
              <span key={idx}>{renderInlinePlain(part.value, `t${idx}`)}</span>
            ) : (
              <span key={idx}>{part.value}</span>
            );
          }
          const html = renderLatex(part.value, part.type === 'display');
          if (!html) return <span key={idx}>{part.value}</span>;
          if (part.type === 'display') {
            return (
              <span
                key={idx}
                role="math"
                aria-label={part.value}
                className="block my-2 overflow-x-auto"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            );
          }
          return (
            <span
              key={idx}
              role="math"
              aria-label={part.value}
              className="inline-block align-baseline mx-[1px]"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        })}
      </span>
    );
  }, [text, className, forceDisplay, richInline]);

  return rendered;
}

interface MathFormulaProps {
  expression: string;
  className?: string;
}

/**
 * Renders a standalone mathematical, chemistry, or physics formula expression
 * (auto-detecting whether it contains LaTeX commands).
 */
export function MathFormula({ expression, className = '' }: MathFormulaProps) {
  const trimmed = (expression || '').trim();
  const hasMathSyntax =
    /[\\^_{}=|±×÷√∫∑∏αβγδεθλμπρστωφψΔΣΩ∞≤≥≠≈∈∉⊆⊂∪∩∅→⇌·]/.test(trimmed) || trimmed.includes('$');

  if (!trimmed) return null;
  if (!hasMathSyntax) {
    return <span className={`font-mono ${className}`}>{trimmed}</span>;
  }

  if (trimmed.includes('$') || trimmed.includes('\\(') || trimmed.includes('\\[')) {
    return <MathText text={trimmed} className={className} />;
  }

  const shouldRenderKatex =
    trimmed.includes('\\') ||
    /[\^_{}|]/.test(trimmed) ||
    (!/\b[a-z]{4,}\s+[a-z]{4,}\b/i.test(trimmed) && /[=+\-*/()]/.test(trimmed));

  if (shouldRenderKatex) {
    const html = renderLatex(trimmed, false);
    if (html) {
      return (
        <span
          role="math"
          aria-label={trimmed}
          className={className}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }
  }

  return <span className={`font-mono ${className}`}>{trimmed}</span>;
}

// --- Full Academic Markdown + Table + Equation Block Parser ---

type RichBlock =
  | { kind: 'h1'; content: string }
  | { kind: 'h2'; content: string }
  | { kind: 'h3'; content: string }
  | { kind: 'h4'; content: string }
  | { kind: 'hr' }
  | { kind: 'equation'; content: string }
  | { kind: 'blockquote'; lines: string[] }
  | { kind: 'table'; headers: string[]; aligns: Array<'left' | 'center' | 'right'>; rows: string[][] }
  | { kind: 'ul'; items: string[] }
  | { kind: 'ol'; items: string[] }
  | { kind: 'paragraph'; content: string };

function splitTableRow(line: string): string[] {
  let clean = line.trim();
  if (clean.startsWith('|')) clean = clean.slice(1);
  if (clean.endsWith('|')) clean = clean.slice(0, -1);

  // Split on '|' outside $...$, $$...$$, \(...\), and \[...\] math delimiters
  const cells: string[] = [];
  let cur = '';
  let mathMode: null | '$' | '$$' | '\\(' | '\\[' = null;
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];

    if (mathMode === '$$' && ch === '$' && next === '$') {
      mathMode = null;
      cur += '$$';
      i++;
      continue;
    }
    if (mathMode === '\\(' && ch === '\\' && next === ')') {
      mathMode = null;
      cur += '\\)';
      i++;
      continue;
    }
    if (mathMode === '\\[' && ch === '\\' && next === ']') {
      mathMode = null;
      cur += '\\]';
      i++;
      continue;
    }
    if (ch === '\\' && i + 1 < clean.length) {
      if (!mathMode && next === '(') {
        mathMode = '\\(';
      } else if (!mathMode && next === '[') {
        mathMode = '\\[';
      }
      cur += ch + next;
      i++;
      continue;
    }
    if (ch === '$') {
      if (!mathMode && next === '$') {
        mathMode = '$$';
        cur += '$$';
        i++;
        continue;
      }
      if (mathMode === '$') {
        mathMode = null;
      } else if (!mathMode) {
        mathMode = '$';
      }
      cur += ch;
      continue;
    }
    if (ch === '|' && !mathMode) {
      cells.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  cells.push(cur.trim());
  return cells;
}

function isTableSeparator(line: string): boolean {
  const t = line.trim();
  if (!t.includes('-')) return false;
  return /^\|?(\s*:?-{2,}:?\s*\|)+\s*:?-{2,}:?\s*\|?$/.test(t);
}

function parseTableAligns(line: string): Array<'left' | 'center' | 'right'> {
  return splitTableRow(line).map((cell) => {
    const c = cell.trim();
    if (c.startsWith(':') && c.endsWith(':')) return 'center';
    if (c.endsWith(':')) return 'right';
    return 'left';
  });
}

function parseRichMarkdown(text: string): RichBlock[] {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const blocks: RichBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const trimmed = raw.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push({ kind: 'hr' });
      i++;
      continue;
    }

    // Multi-line or single-line display equation $$...$$ or \[...\]
    if (trimmed.startsWith('$$')) {
      if (trimmed.endsWith('$$') && trimmed.length > 4) {
        blocks.push({ kind: 'equation', content: trimmed });
        i++;
        continue;
      }
      const eqLines: string[] = [raw];
      i++;
      while (i < lines.length) {
        eqLines.push(lines[i]);
        if (lines[i].trim().endsWith('$$')) {
          i++;
          break;
        }
        i++;
      }
      blocks.push({ kind: 'equation', content: eqLines.join('\n') });
      continue;
    }

    if (trimmed.startsWith('\\[')) {
      if (trimmed.endsWith('\\]') && trimmed.length > 4) {
        blocks.push({ kind: 'equation', content: trimmed });
        i++;
        continue;
      }
      const eqLines: string[] = [raw];
      i++;
      while (i < lines.length) {
        eqLines.push(lines[i]);
        if (lines[i].trim().endsWith('\\]')) {
          i++;
          break;
        }
        i++;
      }
      blocks.push({ kind: 'equation', content: eqLines.join('\n') });
      continue;
    }

    // Headings
    if (trimmed.startsWith('#### ')) {
      blocks.push({ kind: 'h4', content: trimmed.slice(5).trim() });
      i++;
      continue;
    }
    if (trimmed.startsWith('### ')) {
      blocks.push({ kind: 'h3', content: trimmed.slice(4).trim() });
      i++;
      continue;
    }
    if (trimmed.startsWith('## ')) {
      blocks.push({ kind: 'h2', content: trimmed.slice(3).trim() });
      i++;
      continue;
    }
    if (trimmed.startsWith('# ')) {
      blocks.push({ kind: 'h1', content: trimmed.slice(2).trim() });
      i++;
      continue;
    }

    // Markdown Table (header row + separator row + 0+ body rows)
    if (
      trimmed.includes('|') &&
      i + 1 < lines.length &&
      isTableSeparator(lines[i + 1])
    ) {
      const headers = splitTableRow(trimmed);
      const aligns = parseTableAligns(lines[i + 1]);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length) {
        const rowTrim = lines[i].trim();
        if (!rowTrim || !rowTrim.includes('|')) break;
        rows.push(splitTableRow(rowTrim));
        i++;
      }
      blocks.push({ kind: 'table', headers, aligns, rows });
      continue;
    }

    // Blockquote / Diagram Note callout
    if (trimmed.startsWith('>')) {
      const qLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push({ kind: 'blockquote', lines: qLines });
      continue;
    }

    // Unordered list
    if (/^[•\-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[•\-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[•\-*]\s+/, ''));
        i++;
      }
      blocks.push({ kind: 'ul', items });
      continue;
    }

    // Ordered list
    if (/^\d+[.)]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+[.)]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+[.)]\s+/, ''));
        i++;
      }
      blocks.push({ kind: 'ol', items });
      continue;
    }

    // Standalone short heading ending with ":" (preserve existing starter-notes convention)
    if (trimmed.length < 90 && trimmed.endsWith(':') && !trimmed.includes('$$')) {
      blocks.push({ kind: 'h4', content: trimmed.slice(0, -1) });
      i++;
      continue;
    }

    // Regular paragraph — gather consecutive non-special lines
    const pLines: string[] = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      if (
        !cur ||
        cur.startsWith('#') ||
        cur.startsWith('$$') ||
        cur.startsWith('\\[') ||
        cur.startsWith('>') ||
        /^[•\-*]\s+/.test(cur) ||
        /^\d+[.)]\s+/.test(cur) ||
        /^(-{3,}|\*{3,}|_{3,})$/.test(cur) ||
        (cur.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
      ) {
        break;
      }
      pLines.push(lines[i].trim());
      i++;
    }
    if (pLines.length > 0) {
      blocks.push({ kind: 'paragraph', content: pLines.join('\n') });
    }
  }

  return blocks;
}

/**
 * Renders rich academic textbook notes with headings, styled Markdown equation tables,
 * diagram callout blockquotes, ordered/unordered lists, display equations, inline math,
 * and chemical equations (\ce{...}).
 */
export function MathRichNotes({ text, className = '' }: { text: string; className?: string }) {
  const blocks = useMemo(() => parseRichMarkdown(text || ''), [text]);

  return (
    <div className={`space-y-4 ${className}`}>
      {blocks.map((b, i) => {
        if (b.kind === 'hr') {
          return <hr key={i} className="border-slate-200 dark:border-slate-800 my-4" />;
        }
        if (b.kind === 'h1') {
          return (
            <h2
              key={i}
              className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 pb-2 border-b border-slate-200 dark:border-slate-800"
            >
              <MathText text={b.content} richInline />
            </h2>
          );
        }
        if (b.kind === 'h2') {
          return (
            <h3
              key={i}
              className="text-lg font-semibold text-slate-900 dark:text-slate-100 pt-2"
            >
              <MathText text={b.content} richInline />
            </h3>
          );
        }
        if (b.kind === 'h3') {
          return (
            <h4
              key={i}
              className="text-base font-semibold text-slate-900 dark:text-slate-100 pt-1.5"
            >
              <MathText text={b.content} richInline />
            </h4>
          );
        }
        if (b.kind === 'h4') {
          return (
            <h5
              key={i}
              className="text-sm font-semibold text-slate-900 dark:text-slate-100 pt-1"
            >
              <MathText text={b.content} richInline />
            </h5>
          );
        }
        if (b.kind === 'equation') {
          return (
            <div
              key={i}
              className="my-3 px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 overflow-x-auto text-center shadow-2xs"
            >
              <MathText text={b.content} forceDisplay />
            </div>
          );
        }
        if (b.kind === 'blockquote') {
          return (
            <blockquote
              key={i}
              className="my-3 px-4 py-3 rounded-lg border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/25 text-sm text-slate-700 dark:text-slate-300 space-y-1.5 leading-relaxed"
            >
              {b.lines.map((line, j) => (
                <p key={j}>
                  <MathText text={line} richInline />
                </p>
              ))}
            </blockquote>
          );
        }
        if (b.kind === 'table') {
          return (
            <div
              key={i}
              className="my-4 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs"
            >
              <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                <thead className="bg-slate-100/90 dark:bg-slate-800/90">
                  <tr>
                    {b.headers.map((h, ci) => (
                      <th
                        key={ci}
                        className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-200 whitespace-nowrap ${
                          b.aligns[ci] === 'center'
                            ? 'text-center'
                            : b.aligns[ci] === 'right'
                              ? 'text-right'
                              : 'text-left'
                        }`}
                      >
                        <MathText text={h} richInline />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-950">
                  {b.rows.map((row, ri) => (
                    <tr
                      key={ri}
                      className={
                        ri % 2 === 1
                          ? 'bg-slate-50/70 dark:bg-slate-900/40'
                          : 'bg-white dark:bg-slate-950'
                      }
                    >
                      {b.headers.map((_, ci) => (
                        <td
                          key={ci}
                          className={`px-4 py-2.5 text-slate-700 dark:text-slate-300 align-top leading-relaxed ${
                            b.aligns[ci] === 'center'
                              ? 'text-center'
                              : b.aligns[ci] === 'right'
                                ? 'text-right'
                                : 'text-left'
                          }`}
                        >
                          <MathText text={row[ci] ?? ''} richInline />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        if (b.kind === 'ul') {
          return (
            <ul
              key={i}
              className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
            >
              {b.items.map((item, j) => (
                <li key={j}>
                  <MathText text={item} richInline />
                </li>
              ))}
            </ul>
          );
        }
        if (b.kind === 'ol') {
          return (
            <ol
              key={i}
              className="list-decimal pl-5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
            >
              {b.items.map((item, j) => (
                <li key={j}>
                  <MathText text={item} richInline />
                </li>
              ))}
            </ol>
          );
        }
        return (
          <p
            key={i}
            className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line"
          >
            <MathText text={b.content} richInline />
          </p>
        );
      })}
    </div>
  );
}
