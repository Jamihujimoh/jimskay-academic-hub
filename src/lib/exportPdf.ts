export interface PdfExportOptions {
  /** The rendered white A4 preview root element (`.print-topic-sheet`) */
  element: HTMLElement;
  /** Output file name (without or with `.pdf` extension) */
  fileName: string;
  /** Header text on each content page */
  headerLeft: string;
  /** Footer left label on each content page */
  footerLeft: string;
  /** Whether the first `.print-cover-page` section should be skipped for running header/footer */
  hasCoverPage?: boolean;
  /** Whether each `.print-chapter` should start on a new page */
  pageBreakPerTopic?: boolean;
  /** Optional progress callback for live UI feedback */
  onProgress?: (label: string, percent: number) => void;
}

interface AtomicBand {
  top: number;
  bottom: number;
}

// A4 dimensions in millimetres
const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;
const MARGIN_X_MM = 12;
const MARGIN_TOP_MM = 13;
const MARGIN_BOTTOM_MM = 15;
const CONTENT_WIDTH_MM = A4_WIDTH_MM - MARGIN_X_MM * 2;
const CONTENT_HEIGHT_MM = A4_HEIGHT_MM - MARGIN_TOP_MM - MARGIN_BOTTOM_MM;

// Target desktop A4 CSS width in px so mobile devices produce crisp desktop-grade A4 PDFs
const RENDER_WIDTH_PX = 794;
const MAX_CANVAS_HEIGHT_PX = 14000;

function normalizePdfFileName(raw: string): string {
  const clean = raw
    .replace(/[\\/:*?"<>|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 120);
  return clean.toLowerCase().endsWith('.pdf') ? clean : `${clean || 'course-notes'}.pdf`;
}

/**
 * Measures non-splittable vertical bands (headings, paragraphs, table rows, equations, callouts)
 * relative to a root container element so page breaks never slice through text or formulas.
 */
function collectAtomicBands(root: HTMLElement, rootTop: number): AtomicBand[] {
  const selector = [
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'p',
    'li',
    'tr',
    'blockquote',
    'header',
    'footer',
    '.print-avoid-break',
    '.katex-display',
  ].join(', ');

  const bands: AtomicBand[] = [];
  const elements = root.querySelectorAll<HTMLElement>(selector);

  elements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.height <= 0 || rect.width <= 0) return;
    // Skip gigantic wrapper containers (> 92% of a page) so inner lines can paginate normally
    const maxAtomicPx = (CONTENT_HEIGHT_MM / CONTENT_WIDTH_MM) * root.offsetWidth * 0.88;
    if (rect.height > maxAtomicPx) return;
    bands.push({
      top: rect.top - rootTop,
      bottom: rect.bottom - rootTop,
    });
  });

  // Sort top-to-bottom for deterministic scanline break snapping
  bands.sort((a, b) => a.top - b.top);
  return bands;
}

/**
 * Checks whether a horizontal pixel row in a canvas is visually blank (near-white),
 * helping avoid slicing directly through ink when falling back outside atomic bands.
 */
function findCleanWhiteBreakRow(
  ctx: CanvasRenderingContext2D,
  width: number,
  targetY: number,
  minY: number,
  searchWindowPx: number
): number {
  const startY = Math.max(minY, Math.floor(targetY) - searchWindowPx);
  const endY = Math.floor(targetY);
  if (endY <= startY) return Math.floor(targetY);

  const sampleHeight = endY - startY;
  // Sample sparsely across width for speed
  const imgData = ctx.getImageData(0, startY, width, sampleHeight).data;
  const stepX = Math.max(1, Math.floor(width / 220));

  for (let row = sampleHeight - 1; row >= 0; row--) {
    let darkPixels = 0;
    const rowOffset = row * width * 4;
    for (let x = 0; x < width; x += stepX) {
      const idx = rowOffset + x * 4;
      const r = imgData[idx];
      const g = imgData[idx + 1];
      const b = imgData[idx + 2];
      if (r < 245 || g < 245 || b < 245) {
        darkPixels++;
        if (darkPixels > 2) break;
      }
    }
    if (darkPixels <= 2) {
      return startY + row;
    }
  }
  return Math.floor(targetY);
}

/**
 * Generates and directly downloads a crisp multi-page A4 PDF from the rendered
 * `.print-topic-sheet` element (supporting both single-topic handouts and multi-chapter handbooks).
 */
export async function downloadElementAsPdf({
  element,
  fileName,
  headerLeft,
  footerLeft,
  hasCoverPage = false,
  pageBreakPerTopic = true,
  onProgress,
}: PdfExportOptions): Promise<void> {
  onProgress?.('Preparing PDF engine…', 5);

  const [{ jsPDF }, { default: html2canvas }] = await Promise.all([
    import('jspdf'),
    import('html2canvas-pro'),
  ]);

  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  // Build ordered list of sections to capture individually (prevents browser canvas height limits)
  const coverEl = element.querySelector<HTMLElement>('.print-cover-page');
  const chapterEls = Array.from(element.querySelectorAll<HTMLElement>('.print-chapter'));

  const sections: Array<{ el: HTMLElement; isCover: boolean; label: string }> = [];
  if (coverEl) {
    sections.push({ el: coverEl, isCover: true, label: 'Cover Page & Table of Contents' });
  }
  if (chapterEls.length > 0) {
    chapterEls.forEach((el, idx) => {
      sections.push({
        el,
        isCover: false,
        label:
          chapterEls.length > 1
            ? `Topic ${idx + 1} of ${chapterEls.length}`
            : 'Study Note',
      });
    });
  } else if (sections.length === 0) {
    sections.push({ el: element, isCover: false, label: 'Study Note' });
  }

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  // Track which page numbers are cover pages so we omit running headers/footers on them
  const coverPageNumbers = new Set<number>();
  let currentPageIndex = 0;

  // Create a hidden offscreen staging container with fixed desktop A4 width
  const stage = document.createElement('div');
  stage.setAttribute('aria-hidden', 'true');
  stage.style.cssText = [
    'position:fixed',
    'left:-10000px',
    'top:0',
    `width:${RENDER_WIDTH_PX}px`,
    'background:#ffffff',
    'color:#0f172a',
    'z-index:-1',
    'pointer-events:none',
    'overflow:visible',
    'color-scheme:light',
  ].join(';');
  document.body.appendChild(stage);

  try {
    // Also prepare a temporary slice canvas reused across pages
    const sliceCanvas = document.createElement('canvas');
    const sliceCtx = sliceCanvas.getContext('2d');
    if (!sliceCtx) {
      throw new Error('Could not initialize canvas context for PDF export.');
    }

    // Track continuous vertical offset when pageBreakPerTopic is false
    let cursorMmOnCurrentPage = 0;

    for (let sIdx = 0; sIdx < sections.length; sIdx++) {
      const section = sections[sIdx];
      const basePct = 10 + Math.round((sIdx / sections.length) * 78);
      onProgress?.(`Rendering ${section.label}…`, basePct);

      // Clone the section into the fixed-width light-mode stage
      stage.innerHTML = '';
      const sheetWrapper = document.createElement('div');
      sheetWrapper.className = element.className
        .replace(/\bmax-w-\[210mm\]\b/g, '')
        .replace(/\bmin-h-\[297mm\]\b/g, '')
        .replace(/\bshadow-2xl\b/g, '')
        .replace(/\bborder\b/g, '')
        .replace(/\bborder-slate-300\/80\b/g, '')
        .replace(/\bmx-auto\b/g, '');
      sheetWrapper.style.cssText = [
        `width:${RENDER_WIDTH_PX}px`,
        'min-height:0',
        'margin:0',
        'padding:4px 8px 12px 8px',
        'background:#ffffff',
        'color:#0f172a',
        'box-sizing:border-box',
        'overflow:visible',
        'border:none',
        'box-shadow:none',
      ].join(';');

      const clone = section.el.cloneNode(true) as HTMLElement;
      clone.style.border = 'none';
      clone.style.margin = '0';
      clone.style.padding = '0';
      clone.style.overflow = 'visible';

      // Ensure overflow-x containers (equations/tables) never clip horizontally inside PDF
      clone.querySelectorAll<HTMLElement>('.overflow-x-auto, .katex-display').forEach((el) => {
        el.style.overflow = 'visible';
      });
      clone.querySelectorAll<HTMLElement>('.no-print').forEach((el) => {
        el.style.display = 'none';
      });

      sheetWrapper.appendChild(clone);
      stage.appendChild(sheetWrapper);

      // Give the browser a frame to lay out the cloned DOM
      await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));

      // Ensure any images (like OAU logo) finish decoding inside the clone
      const imgs = Array.from(clone.querySelectorAll('img'));
      await Promise.all(
        imgs.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise<void>((resolve) => {
                img.addEventListener('load', () => resolve(), { once: true });
                img.addEventListener('error', () => resolve(), { once: true });
              })
        )
      );

      // Measure safe atomic break bands before capture
      const wrapperRect = sheetWrapper.getBoundingClientRect();
      const rawHeightCss = Math.max(1, Math.ceil(wrapperRect.height));
      const bandsCss = collectAtomicBands(sheetWrapper, wrapperRect.top);

      // Dynamic scale keeps crisp 2× resolution while staying safely under browser max canvas height
      const idealScale = 2;
      const maxAllowedScale = MAX_CANVAS_HEIGHT_PX / rawHeightCss;
      const renderScale = Math.max(1, Math.min(idealScale, maxAllowedScale));

      const fullCanvas = await html2canvas(sheetWrapper, {
        scale: renderScale,
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#ffffff',
        logging: false,
        width: RENDER_WIDTH_PX,
        windowWidth: RENDER_WIDTH_PX,
        onclone: (clonedDoc) => {
          clonedDoc.documentElement.classList.remove('dark');
          clonedDoc.documentElement.style.colorScheme = 'light';
          clonedDoc.body.style.background = '#ffffff';
        },
      });

      const fullCtx = fullCanvas.getContext('2d');
      const pxPerMm = fullCanvas.width / CONTENT_WIDTH_MM;
      const scaleFactor = fullCanvas.height / rawHeightCss;

      // Decide whether to force a new page before this section
      const mustStartNewPage =
        currentPageIndex === 0 ||
        section.isCover ||
        (sIdx > 0 && (sections[sIdx - 1].isCover || pageBreakPerTopic));

      if (currentPageIndex === 0) {
        currentPageIndex = 1;
        cursorMmOnCurrentPage = 0;
      } else if (mustStartNewPage) {
        pdf.addPage();
        currentPageIndex++;
        cursorMmOnCurrentPage = 0;
      } else if (cursorMmOnCurrentPage > 0) {
        // Add subtle breathing gap between consecutive topics when flowing continuously
        cursorMmOnCurrentPage += 8;
        if (cursorMmOnCurrentPage >= CONTENT_HEIGHT_MM - 22) {
          pdf.addPage();
          currentPageIndex++;
          cursorMmOnCurrentPage = 0;
        }
      }

      if (section.isCover && hasCoverPage) {
        coverPageNumbers.add(currentPageIndex);
      }

      let cursorCanvasY = 0;

      while (cursorCanvasY < fullCanvas.height - 2) {
        const remainingMmOnPage = CONTENT_HEIGHT_MM - cursorMmOnCurrentPage;
        const maxSliceHeightPx = Math.max(1, Math.floor(remainingMmOnPage * pxPerMm));
        let sliceEndY = Math.min(fullCanvas.height, cursorCanvasY + maxSliceHeightPx);

        // Snap break cleanly so headings, text lines, table rows, and equations are never cut in half
        if (sliceEndY < fullCanvas.height) {
          const minAcceptableEndY = cursorCanvasY + Math.floor(maxSliceHeightPx * 0.22);
          const candidateCssY = sliceEndY / scaleFactor;
          const cursorCssY = cursorCanvasY / scaleFactor;

          // First try snapping above any atomic element straddling the bottom boundary
          let snappedY = sliceEndY;
          for (const band of bandsCss) {
            if (band.top > cursorCssY + 8 && band.top < candidateCssY && band.bottom > candidateCssY) {
              const bandTopCanvas = Math.floor(band.top * scaleFactor) - Math.floor(3 * scaleFactor);
              if (bandTopCanvas > minAcceptableEndY) {
                snappedY = bandTopCanvas;
                break;
              }
            }
          }

          // Refine slightly against pure white scanlines to guarantee crisp margins
          if (fullCtx && snappedY === sliceEndY) {
            snappedY = findCleanWhiteBreakRow(
              fullCtx,
              fullCanvas.width,
              sliceEndY,
              minAcceptableEndY,
              Math.floor(42 * scaleFactor)
            );
          } else if (fullCtx && snappedY > minAcceptableEndY + 8) {
            snappedY = findCleanWhiteBreakRow(
              fullCtx,
              fullCanvas.width,
              snappedY,
              Math.max(minAcceptableEndY, snappedY - Math.floor(14 * scaleFactor)),
              Math.floor(14 * scaleFactor)
            );
          }

          sliceEndY = Math.max(minAcceptableEndY, Math.min(fullCanvas.height, snappedY));
        }

        const sliceHeightPx = Math.max(1, Math.ceil(sliceEndY - cursorCanvasY));
        const sliceHeightMm = sliceHeightPx / pxPerMm;

        sliceCanvas.width = fullCanvas.width;
        sliceCanvas.height = sliceHeightPx;
        sliceCtx.fillStyle = '#ffffff';
        sliceCtx.fillRect(0, 0, sliceCanvas.width, sliceCanvas.height);
        sliceCtx.drawImage(
          fullCanvas,
          0,
          cursorCanvasY,
          fullCanvas.width,
          sliceHeightPx,
          0,
          0,
          fullCanvas.width,
          sliceHeightPx
        );

        const imgData = sliceCanvas.toDataURL('image/jpeg', 0.92);
        pdf.addImage(
          imgData,
          'JPEG',
          MARGIN_X_MM,
          MARGIN_TOP_MM + cursorMmOnCurrentPage,
          CONTENT_WIDTH_MM,
          sliceHeightMm,
          undefined,
          'FAST'
        );

        cursorCanvasY += sliceHeightPx;
        cursorMmOnCurrentPage += sliceHeightMm;

        if (cursorCanvasY < fullCanvas.height - 2) {
          pdf.addPage();
          currentPageIndex++;
          cursorMmOnCurrentPage = 0;
        }
      }

      // Yield briefly to keep UI spinner responsive during long multi-topic compilations
      await new Promise<void>((resolve) => window.setTimeout(resolve, 10));
    }

    onProgress?.('Adding page numbers & saving…', 94);

    // Stamp crisp vector headers & footers across all non-cover pages
    const totalPages = pdf.getNumberOfPages();
    for (let p = 1; p <= totalPages; p++) {
      if (coverPageNumbers.has(p)) continue;
      pdf.setPage(p);

      // Quiet top header rule & label
      pdf.setDrawColor(203, 213, 225); // slate-300
      pdf.setLineWidth(0.2);
      pdf.line(MARGIN_X_MM, 9.2, A4_WIDTH_MM - MARGIN_X_MM, 9.2);

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(7.5);
      pdf.setTextColor(100, 116, 139); // slate-500
      pdf.text(headerLeft.slice(0, 80), MARGIN_X_MM, 7.6);
      pdf.text('Jimskay Academic Hub', A4_WIDTH_MM - MARGIN_X_MM, 7.6, { align: 'right' });

      // Quiet bottom footer rule & page number
      pdf.line(MARGIN_X_MM, A4_HEIGHT_MM - 10.5, A4_WIDTH_MM - MARGIN_X_MM, A4_HEIGHT_MM - 10.5);
      pdf.text(footerLeft.slice(0, 80), MARGIN_X_MM, A4_HEIGHT_MM - 6.8);
      pdf.text(`Page ${p} of ${totalPages}`, A4_WIDTH_MM - MARGIN_X_MM, A4_HEIGHT_MM - 6.8, {
        align: 'right',
      });
    }

    pdf.save(normalizePdfFileName(fileName));
    onProgress?.('PDF downloaded!', 100);
  } finally {
    if (stage.parentNode) {
      stage.parentNode.removeChild(stage);
    }
  }
}
