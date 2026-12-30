const PAGE_BG = '#FDF9F3';

type HtmlToImageModule = typeof import('html-to-image');

let htmlToImagePromise: Promise<HtmlToImageModule> | null = null;

function loadHtmlToImage(): Promise<HtmlToImageModule> {
  if (!htmlToImagePromise) {
    htmlToImagePromise = import('html-to-image');
  }
  return htmlToImagePromise;
}

/** Pre-computes the embedded font CSS once so each slide capture doesn't refetch it. */
export async function getSlideFontEmbedCSS(element: HTMLElement): Promise<string | undefined> {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const mod = await loadHtmlToImage();
      const css = await mod.getFontEmbedCSS(element);
      if (css) return css;
    } catch {
      // retry
    }
    await new Promise<void>((resolve) => setTimeout(resolve, 120));
  }
  return undefined;
}

/**
 * Captures a rendered slide element as a JPEG. The slide background (cream + grid)
 * is applied during capture so the exported page matches the on-screen slide.
 */
export async function captureSlideToJpeg(
  element: HTMLElement,
  fontEmbedCSS?: string
): Promise<{ dataUrl: string; width: number; height: number }> {
  const mod = await loadHtmlToImage();

  // Capture the outer padded container (two levels up) so the PDF keeps the
  // left/right/top/bottom margins and the cream grid background around the slide,
  // exactly as it appears on screen.
  const outer = element.parentElement?.parentElement ?? element.parentElement ?? element;
  const hadGridBg = outer.classList.contains('slide-grid-bg');
  if (!hadGridBg) outer.classList.add('slide-grid-bg');

  // Force a consistent, wide capture width so the slide keeps its desktop layout
  // (and text does not wrap) regardless of the current browser window size.
  const prevWidth = outer.style.width;
  const prevMaxWidth = outer.style.maxWidth;
  const prevMinWidth = outer.style.minWidth;
  outer.style.width = '1560px';
  outer.style.maxWidth = '1560px';
  outer.style.minWidth = '1560px';

  try {
    const dataUrl = await mod.toJpeg(outer, {
      pixelRatio: 2,
      quality: 0.95,
      backgroundColor: PAGE_BG,
      cacheBust: true,
      fontEmbedCSS,
    });

    const rect = outer.getBoundingClientRect();
    return { dataUrl, width: rect.width, height: rect.height };
  } finally {
    outer.style.width = prevWidth;
    outer.style.maxWidth = prevMaxWidth;
    outer.style.minWidth = prevMinWidth;
    if (!hadGridBg) outer.classList.remove('slide-grid-bg');
  }
}

/** Builds a single PDF (one 16:9 landscape page per image) and triggers download. */
export async function buildPdfFromSlideImages(
  pages: Array<{ dataUrl: string; width: number; height: number }>,
  fileName: string
): Promise<void> {
  if (pages.length === 0) return;

  const { jsPDF } = await import('jspdf');
  const pageW = 960; // pt — 16:9 landscape
  const pageH = 540;

  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'pt',
    format: [pageW, pageH],
  });

  pages.forEach((page, index) => {
    if (index > 0) pdf.addPage([pageW, pageH], 'landscape');

    pdf.setFillColor(253, 249, 243); // #FDF9F3
    pdf.rect(0, 0, pageW, pageH, 'F');

    const imgW = page.width || 16;
    const imgH = page.height || 9;
    const scale = Math.min(pageW / imgW, pageH / imgH);
    const drawW = imgW * scale;
    const drawH = imgH * scale;
    const x = (pageW - drawW) / 2;
    const y = (pageH - drawH) / 2;

    pdf.addImage(page.dataUrl, 'JPEG', x, y, drawW, drawH, undefined, 'FAST');
  });

  pdf.save(fileName);
}
