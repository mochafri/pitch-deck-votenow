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
  try {
    const mod = await loadHtmlToImage();
    const css = await mod.getFontEmbedCSS(element);
    return css || undefined;
  } catch {
    return undefined;
  }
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

  // Capture the outer container (including padding/margins) so the PDF
  // respects the website's slide layout rather than just the card inner.
  const outer = element.parentElement ?? element;
  const hadGridBg = outer.classList.contains('slide-grid-bg');
  if (!hadGridBg) outer.classList.add('slide-grid-bg');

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
