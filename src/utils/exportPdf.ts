import { jsPDF } from 'jspdf';
import { getFontEmbedCSS, toJpeg } from 'html-to-image';
import type { SlideData } from '../types/presentation';
import { triggerBlobDownload } from './exportPptx';

export interface PdfExportOptions {
  slides: SlideData[];
  /** Mounts the requested slide inside the 1280x720 off-screen export stage and returns the capture root element */
  prepareSlideNode: (slide: SlideData) => Promise<HTMLElement | null>;
  fileName?: string;
  onProgress?: (current: number, total: number) => void;
  shouldCancel?: () => boolean;
}

const SLIDE_WIDTH_PX = 1440;
const SLIDE_HEIGHT_PX = 810;

async function waitForVisualReady(node: HTMLElement): Promise<void> {
  const images = Array.from(node.querySelectorAll('img'));
  await Promise.all(
    images.map(async (img) => {
      if (img.complete && img.naturalWidth > 0) return;
      try {
        if (typeof img.decode === 'function') {
          await img.decode();
          return;
        }
      } catch {
        // Fallback to load/error listener
      }
      await new Promise<void>((resolve) => {
        const done = () => resolve();
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
        window.setTimeout(done, 1500);
      });
    })
  );

  // Allow two animation frames for layout & SVG paint settlement
  await new Promise<void>((resolve) =>
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => resolve()))
  );
}

export async function exportSlidesToPdf({
  slides,
  prepareSlideNode,
  fileName,
  onProgress,
  shouldCancel,
}: PdfExportOptions): Promise<Blob | null> {
  if (slides.length === 0) return null;

  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'px',
    format: [SLIDE_WIDTH_PX, SLIDE_HEIGHT_PX],
    hotfixes: ['px_scaling'],
    compress: true,
  });

  // Pre-compute embedded font CSS once so capturing all slides is fast and CORS-resilient
  let cachedFontCss: string | null = null;
  let useSkipFonts = false;

  for (let i = 0; i < slides.length; i++) {
    if (shouldCancel?.()) {
      return null;
    }

    const slide = slides[i];
    const node = await prepareSlideNode(slide);
    if (!node) {
      throw new Error(`Không thể dựng khung hình cho Slide ${slide.id}`);
    }

    await waitForVisualReady(node);

    if (i === 0) {
      try {
        cachedFontCss = await Promise.race([
          getFontEmbedCSS(node),
          new Promise<string>((_, reject) =>
            window.setTimeout(() => reject(new Error('font timeout')), 3000)
          ),
        ]);
      } catch {
        useSkipFonts = true;
      }
    }

    let dataUrl: string;
    const baseOptions = {
      width: SLIDE_WIDTH_PX,
      height: SLIDE_HEIGHT_PX,
      pixelRatio: 1.5,
      quality: 0.9,
      cacheBust: false,
      backgroundColor:
        slide.theme === 'dark'
          ? '#061B3A'
          : slide.theme === 'muted'
            ? '#F1F2F2'
            : '#FFFFFF',
    };

    try {
      dataUrl = await toJpeg(
        node,
        useSkipFonts
          ? { ...baseOptions, skipFonts: true }
          : { ...baseOptions, fontEmbedCSS: cachedFontCss ?? undefined }
      );
    } catch {
      useSkipFonts = true;
      dataUrl = await toJpeg(node, { ...baseOptions, skipFonts: true });
    }

    if (i > 0) {
      pdf.addPage([SLIDE_WIDTH_PX, SLIDE_HEIGHT_PX], 'landscape');
    }

    pdf.addImage(
      dataUrl,
      'JPEG',
      0,
      0,
      SLIDE_WIDTH_PX,
      SLIDE_HEIGHT_PX,
      undefined,
      'FAST'
    );

    onProgress?.(i + 1, slides.length);
  }

  if (shouldCancel?.()) {
    return null;
  }

  const blob = pdf.output('blob');
  const resolvedName =
    fileName ??
    (slides.length === 1
      ? `FPT-Slide-${String(slides[0].id).padStart(2, '0')}.pdf`
      : `FPT-Phan-tich-BCTC-${slides.length}-Slides.pdf`);

  triggerBlobDownload(blob, resolvedName);
  return blob;
}
