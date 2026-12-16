import { DEFAULT_IMAGE_ASSETS, getSlideVisualImages } from '../data/assets';
import type {
  ChartConfig,
  ExecutiveIconKey,
  FreeformBlock,
  ImageAssetKey,
  ProjectSaveState,
  SlideData,
  SlideLayout,
} from '../types/presentation';
import { formatViNumber, parseDeckOverridesJson, mergeSlidesWithOverrides } from './presentation';
import { analyzeMatrixTable } from './smartSlideEngine';

export const PROJECT_STORAGE_KEY = 'fpt_presentation_visual_project_v3';
export const GRID_SNAP_PX = 12;

export interface LayoutPresetOption {
  id: string;
  label: string;
  shortDesc: string;
  layout: SlideLayout;
  imagePosition?: 'left' | 'right';
}

/** 10 Corporate Clean 1-click Layout Switcher presets */
export const LAYOUT_PRESETS: readonly LayoutPresetOption[] = [
  {
    id: 'split-left',
    label: 'Ảnh trái – Chữ phải',
    shortDesc: 'Khung ảnh lớn bên trái, các ý chính bên phải',
    layout: 'split-image',
    imagePosition: 'left',
  },
  {
    id: 'split-right',
    label: 'Chữ trái – Ảnh phải',
    shortDesc: 'Nội dung phân tích bên trái, ảnh FPT bên phải',
    layout: 'split-image',
    imagePosition: 'right',
  },
  {
    id: 'big-kpi',
    label: 'Lưới KPI + Ảnh',
    shortDesc: '4 thẻ số liệu nổi bật kèm dải ảnh FPT',
    layout: 'big-kpi',
  },
  {
    id: 'bento-gallery',
    label: 'Bento Grid đa ảnh',
    shortDesc: 'Bố cục Bento 2–3 ảnh kết hợp thẻ điểm nhấn',
    layout: 'bento-gallery',
  },
  {
    id: 'data-chart',
    label: 'Biểu đồ + 3 KPI',
    shortDesc: 'Biểu đồ động bên trái, 3 nhận định bên phải',
    layout: 'data-chart',
  },
  {
    id: 'comparison-grid',
    label: 'So sánh 2 cột',
    shortDesc: 'Đối chiếu 2 nhóm chỉ số và hàm ý quản trị',
    layout: 'comparison-grid',
  },
  {
    id: 'process-timeline',
    label: 'Timeline ngang',
    shortDesc: '4–5 mốc tiến trình theo trục thời gian',
    layout: 'process-timeline',
  },
  {
    id: 'interactive-tabs',
    label: 'Tab tương tác + Ảnh',
    shortDesc: 'Chuyển đổi nhanh từng nhóm nội dung kèm ảnh',
    layout: 'interactive-tabs',
  },
  {
    id: 'photo-showcase',
    label: 'Bộ sưu tập 4 ảnh',
    shortDesc: '4 khung ảnh chủ đề FPT kèm tóm tắt súc tích',
    layout: 'photo-showcase',
  },
  {
    id: 'quote',
    label: 'Trích dẫn & 3 Trụ cột',
    shortDesc: 'Thông điệp trọng tâm và 3 cột hành động',
    layout: 'quote',
  },
] as const;

export function snapToGrid(value: number, gridSize = GRID_SNAP_PX): number {
  if (gridSize <= 1) return Math.round(value);
  return Math.round(value / gridSize) * gridSize;
}

export function reorderSlides(
  slides: SlideData[],
  fromIndex: number,
  toIndex: number
): SlideData[] {
  if (
    fromIndex === toIndex ||
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= slides.length ||
    toIndex >= slides.length
  ) {
    return slides;
  }
  const next = [...slides];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

export function duplicateSlideAt(slides: SlideData[], index: number): SlideData[] {
  if (index < 0 || index >= slides.length) return slides;
  const source = slides[index];
  const maxId = slides.reduce((max, s) => Math.max(max, s.id), 0);
  const clone: SlideData = JSON.parse(JSON.stringify(source));
  clone.id = maxId + 1;
  clone.title = `${source.title} (Bản sao)`;
  const next = [...slides];
  next.splice(index + 1, 0, clone);
  return next;
}

export function deleteSlideAt(slides: SlideData[], index: number): SlideData[] {
  if (slides.length <= 1 || index < 0 || index >= slides.length) return slides;
  return slides.filter((_, i) => i !== index);
}

export function createNewSlideAfter(slides: SlideData[], index: number): SlideData[] {
  const refSlide = slides[index] ?? slides[0];
  const maxId = slides.reduce((max, s) => Math.max(max, s.id), 0);
  const newSlide: SlideData = {
    id: maxId + 1,
    chapterNumber: refSlide?.chapterNumber ?? 1,
    chapterTitle: refSlide?.chapterTitle ?? 'Nội dung bổ sung',
    layout: 'split-image',
    theme: 'light',
    kicker: `Slide bổ sung · Câu ${refSlide?.chapterNumber ?? 1}`,
    title: 'Tiêu đề Slide mới — Nhấp trực tiếp để chỉnh sửa',
    subtitle: 'Tóm tắt luận điểm chính từ Báo cáo Tài chính Tập đoàn FPT.',
    splitMedia: {
      imageKey: 'campus',
      imageCaption: 'Tổ hợp Văn phòng Công nghệ Tập đoàn FPT — Nhấp ảnh để thay ảnh thực tế',
      imagePosition: 'right',
      imageFit: 'cover',
      bullets: [
        {
          heading: 'Luận điểm trọng tâm 01',
          text: 'Nhấp trực tiếp vào ô này ở Chế độ Chỉnh sửa để nhập số liệu hoặc nhận định của bạn.',
        },
        {
          heading: 'Luận điểm trọng tâm 02',
          text: 'Bạn có thể đổi sang các bố cục mẫu chuẩn FPT, cân bằng bố cục tự động hoặc dán bảng số liệu.',
        },
      ],
      callout: {
        label: 'Thông điệp chính',
        value: 'FPT Corporate Clean',
        accent: 'orange',
      },
    },
    speakerNotes: [
      'Ghi chú diễn giả cho slide mới — bạn có thể cập nhật nội dung trong bảng Số liệu & Ghi chú.',
    ],
  };
  const next = [...slides];
  next.splice(index + 1, 0, newSlide);
  return next;
}

/** Extract generic summary bullets from any existing slide so 1-click layout switching never loses content */
function extractGenericItems(slide: SlideData): { heading: string; value: string; text: string }[] {
  if (slide.splitMedia?.bullets?.length) {
    return slide.splitMedia.bullets.map((b, i) => ({
      heading: b.heading,
      value: `0${i + 1}`,
      text: b.text,
    }));
  }
  if (slide.kpis?.length) {
    return slide.kpis.map((k) => ({
      heading: k.label,
      value: k.value,
      text: k.detail,
    }));
  }
  if (slide.chart?.insights?.length) {
    return slide.chart.insights.map((ins) => ({
      heading: ins.label,
      value: ins.value,
      text: ins.text,
    }));
  }
  if (slide.timeline?.steps?.length) {
    return slide.timeline.steps.map((st) => ({
      heading: st.title,
      value: st.metric ?? st.marker,
      text: st.subtitle,
    }));
  }
  if (slide.comparison?.columns?.length) {
    return slide.comparison.columns.flatMap((c) =>
      c.rows.slice(0, 2).map((r) => ({
        heading: r.label,
        value: r.value,
        text: r.note ?? c.heading,
      }))
    );
  }
  if (slide.tabs?.length) {
    return slide.tabs.map((t) => ({
      heading: t.label,
      value: t.metricValue,
      text: t.summary,
    }));
  }
  if (slide.quote?.pillars?.length) {
    return slide.quote.pillars.map((p, i) => ({
      heading: p.title,
      value: `0${i + 1}`,
      text: p.detail,
    }));
  }
  if (slide.bento?.cards?.length) {
    return slide.bento.cards.map((c, i) => ({
      heading: c.title,
      value: c.metric ?? `0${i + 1}`,
      text: c.text,
    }));
  }
  if (slide.photoShowcase?.highlights?.length) {
    return slide.photoShowcase.highlights.map((h, i) => ({
      heading: h.label,
      value: `0${i + 1}`,
      text: h.text,
    }));
  }
  if (slide.matrix?.summaryPoints?.length) {
    return slide.matrix.summaryPoints.map((pt, i) => ({
      heading: `Điểm nhấn 0${i + 1}`,
      value: `0${i + 1}`,
      text: pt,
    }));
  }
  return [
    {
      heading: 'Tổng quan nội dung',
      value: 'FPT',
      text: slide.subtitle ?? slide.speakerNotes[0] ?? slide.title,
    },
    {
      heading: 'Phân tích chuyên sâu',
      value: '2021–2025',
      text: slide.speakerNotes[1] ?? 'Dữ liệu trích xuất từ Báo cáo Tài chính hợp nhất Tập đoàn FPT.',
    },
    {
      heading: 'Hàm ý quản trị',
      value: 'Trọng tâm',
      text: slide.speakerNotes[2] ?? 'Gắn tăng trưởng quy mô với kỷ luật biên lợi nhuận và dòng tiền.',
    },
  ];
}

export function convertSlideToLayout(
  slide: SlideData,
  targetLayout: SlideLayout,
  imagePosition?: 'left' | 'right',
  hideMediaStrip?: boolean
): SlideData {
  const items = extractGenericItems(slide);
  const existingImages = getSlideVisualImages(slide);
  const primaryImageKey: ImageAssetKey = existingImages[0]?.imageKey ?? 'campus';
  const secondaryImageKey: ImageAssetKey = existingImages[1]?.imageKey ?? 'aiFactory';
  const accents: ('blue' | 'orange' | 'green')[] = ['blue', 'orange', 'green'];

  const next: SlideData = {
    ...slide,
    layout: targetLayout,
    ...(hideMediaStrip !== undefined ? { hideMediaStrip } : {}),
    theme:
      targetLayout === 'cover' || targetLayout === 'section-divider' || targetLayout === 'closing-qa'
        ? 'dark'
        : slide.theme === 'dark'
          ? 'light'
          : slide.theme,
  };

  switch (targetLayout) {
    case 'split-image':
      next.splitMedia = {
        imageKey: slide.splitMedia?.imageKey ?? primaryImageKey,
        customImageUrl: slide.splitMedia?.customImageUrl ?? existingImages[0]?.customUrl,
        imageCaption:
          slide.splitMedia?.imageCaption ??
          existingImages[0]?.caption ??
          DEFAULT_IMAGE_ASSETS[primaryImageKey].title,
        imagePosition: imagePosition ?? slide.splitMedia?.imagePosition ?? 'right',
        imageFit: slide.splitMedia?.imageFit ?? 'cover',
        bullets:
          slide.splitMedia?.bullets?.length
            ? slide.splitMedia.bullets
            : items.slice(0, 3).map((it) => ({ heading: it.heading, text: it.text })),
        callout: slide.splitMedia?.callout ?? {
          label: items[0]?.heading ?? 'Chỉ số trọng tâm',
          value: items[0]?.value ?? 'FPT 2021–2025',
          accent: 'orange',
        },
      };
      break;

    case 'big-kpi':
      if (!next.kpis?.length) {
        const padded = [...items];
        while (padded.length < 4) {
          padded.push({
            heading: `Chỉ số 0${padded.length + 1}`,
            value: 'FPT',
            text: slide.subtitle ?? 'Bổ sung số liệu từ BCTC hợp nhất Tập đoàn FPT.',
          });
        }
        next.kpis = padded.slice(0, 4).map((it, idx) => ({
          label: it.heading,
          value: it.value,
          detail: it.text,
          accent: idx === 3 ? 'navy' : accents[idx % 3],
        }));
      }
      break;

    case 'bento-gallery':
      next.bento = slide.bento ?? {
        cards: items.slice(0, 3).map((it, idx) => ({
          title: it.heading,
          metric: it.value !== `0${idx + 1}` ? it.value : undefined,
          text: it.text,
          accent: accents[idx % 3],
        })),
        images: [
          {
            id: `bento-1-${slide.id}`,
            imageKey: primaryImageKey,
            customUrl: existingImages[0]?.customUrl,
            caption: DEFAULT_IMAGE_ASSETS[primaryImageKey].title,
            fit: 'cover',
          },
          {
            id: `bento-2-${slide.id}`,
            imageKey: secondaryImageKey,
            customUrl: existingImages[1]?.customUrl,
            caption: DEFAULT_IMAGE_ASSETS[secondaryImageKey].title,
            fit: 'cover',
          },
          {
            id: `bento-3-${slide.id}`,
            imageKey: 'globalEngineers',
            caption: DEFAULT_IMAGE_ASSETS.globalEngineers.title,
            fit: 'cover',
          },
        ],
      };
      break;

    case 'photo-showcase':
      next.photoShowcase = slide.photoShowcase ?? {
        images: [
          {
            id: `show-1-${slide.id}`,
            imageKey: primaryImageKey,
            customUrl: existingImages[0]?.customUrl,
            caption: DEFAULT_IMAGE_ASSETS[primaryImageKey].title,
            fit: 'cover',
          },
          {
            id: `show-2-${slide.id}`,
            imageKey: secondaryImageKey,
            customUrl: existingImages[1]?.customUrl,
            caption: DEFAULT_IMAGE_ASSETS[secondaryImageKey].title,
            fit: 'cover',
          },
          {
            id: `show-3-${slide.id}`,
            imageKey: 'digitalTransform',
            caption: DEFAULT_IMAGE_ASSETS.digitalTransform.title,
            fit: 'cover',
          },
          {
            id: `show-4-${slide.id}`,
            imageKey: 'education',
            caption: DEFAULT_IMAGE_ASSETS.education.title,
            fit: 'cover',
          },
        ],
        highlights: items.slice(0, 3).map((it, idx) => ({
          label: it.heading,
          text: it.text,
          accent: accents[idx % 3],
        })),
      };
      break;

    case 'data-chart':
      if (!next.chart) {
        const extractedFromMatrix = slide.matrix?.table
          ? analyzeMatrixTable(slide.matrix.table)
          : { chartConfig: null, analysis: null };

        if (extractedFromMatrix.chartConfig) {
          const generatedInsights = extractedFromMatrix.analysis?.insights ?? [];
          next.chart = {
            config: {
              ...extractedFromMatrix.chartConfig,
              footnote:
                slide.matrix?.table.footnote ??
                'Nguồn: Dữ liệu chuyển đổi trực tiếp từ bảng số liệu BCTC hợp nhất FPT.',
            },
            insights:
              generatedInsights.length > 0
                ? generatedInsights.slice(0, 3).map((g) => ({
                    label: g.label,
                    value: g.value,
                    text: g.text,
                    accent: g.accent,
                  }))
                : items.slice(0, 3).map((it, idx) => ({
                    label: it.heading,
                    value: it.value,
                    text: it.text,
                    accent: accents[idx % 3],
                  })),
          };
        } else {
          const defaultChart: ChartConfig = {
            kind: 'grouped-bar',
            labels: ['2021', '2022', '2023', '2024', '2025'],
            yAxisUnit: 'triệu đồng',
            decimals: 0,
            series: [
              {
                name: 'Doanh thu thuần',
                color: '#0066B3',
                values: [35657263, 44009528, 52617901, 62848794, 70112825],
                unit: 'triệu đồng',
              },
              {
                name: 'Lợi nhuận sau thuế',
                color: '#F37021',
                values: [5349301, 6491343, 7788050, 9427423, 11232339],
                unit: 'triệu đồng',
              },
            ],
            footnote: 'Nguồn: BCTC hợp nhất Tập đoàn FPT giai đoạn 2021–2025.',
          };
          next.chart = {
            config: defaultChart,
            insights: items.slice(0, 3).map((it, idx) => ({
              label: it.heading,
              value: it.value,
              text: it.text,
              accent: accents[idx % 3],
            })),
          };
        }
      }
      break;

    case 'ecosystem-matrix':
      if (!next.matrix) {
        if (slide.chart?.config) {
          const cfg = slide.chart.config;
          const dec = cfg.decimals ?? (cfg.yAxisUnit === 'triệu đồng' ? 0 : 2);
          const headers = [`Chỉ tiêu (${cfg.yAxisUnit || 'đơn vị'})`, ...cfg.labels];
          const rows = cfg.series.map((s) => [
            s.name,
            ...cfg.labels.map((_, idx) => formatViNumber(s.values[idx] ?? 0, dec)),
          ]);
          next.matrix = {
            table: {
              headers,
              rows,
              highlightCol: headers.length - 1,
              numericCols: headers.slice(1).map((_, idx) => idx + 1),
              footnote: cfg.footnote,
            },
            summaryPoints:
              slide.chart.insights.length > 0
                ? slide.chart.insights.slice(0, 3).map((ins) => `${ins.label} (${ins.value}): ${ins.text}`)
                : items.slice(0, 3).map((it) => `${it.heading}: ${it.text}`),
          };
        } else {
          next.matrix = {
            table: {
              headers: ['Hạng mục', 'Chỉ số / Giá trị', 'Nội dung trọng tâm'],
              rows: items.slice(0, 5).map((it) => [it.heading, it.value, it.text]),
              highlightCol: 1,
              numericCols: [1],
            },
            summaryPoints: items.slice(0, 3).map((it) => `${it.heading}: ${it.text}`),
          };
        }
      }
      break;

    case 'comparison-grid':
      if (!next.comparison) {
        const mid = Math.max(1, Math.ceil(items.length / 2));
        next.comparison = {
          columns: [
            {
              heading: 'Nhóm yếu tố 01',
              accent: 'blue',
              rows: items.slice(0, mid).map((it) => ({
                label: it.heading,
                value: it.value,
                note: it.text,
              })),
            },
            {
              heading: 'Nhóm yếu tố 02',
              accent: 'orange',
              rows: (items.slice(mid).length ? items.slice(mid) : items.slice(0, 1)).map((it) => ({
                label: it.heading,
                value: it.value,
                note: it.text,
              })),
            },
          ],
          keyTakeaway: slide.subtitle ?? items[0]?.text ?? 'Tổng hợp hàm ý quản trị từ BCTC FPT.',
        };
      }
      break;

    case 'process-timeline':
      if (!next.timeline) {
        const padded = [...items];
        while (padded.length < 4) {
          padded.push({
            heading: `Bước 0${padded.length + 1}`,
            value: `0${padded.length + 1}`,
            text: 'Chi tiết triển khai theo lộ trình tài chính FPT.',
          });
        }
        next.timeline = {
          steps: padded.slice(0, 4).map((it, idx) => ({
            marker: `0${idx + 1}`,
            title: it.heading,
            subtitle: it.text,
            metric: it.value !== `0${idx + 1}` ? it.value : undefined,
            accent: accents[idx % 3],
          })),
        };
      }
      break;

    case 'interactive-tabs':
      if (!next.tabs?.length) {
        next.tabs = items.slice(0, 3).map((it, idx) => ({
          id: `tab-${idx + 1}`,
          label: it.heading.slice(0, 28),
          metricValue: it.value,
          metricLabel: it.heading,
          summary: it.text,
          bullets: [it.text],
          accent: accents[idx % 3],
          imageKey: idx === 0 ? primaryImageKey : secondaryImageKey,
        }));
      }
      break;

    case 'quote':
      if (!next.quote) {
        next.quote = {
          statement: slide.subtitle || items[0]?.text || slide.title,
          attribution: 'Phân tích Báo cáo Tài chính Tập đoàn FPT · Nhóm 5, Đại học Văn Lang',
          pillars: items.slice(0, 3).map((it, idx) => ({
            title: it.heading,
            detail: it.text,
            accent: accents[idx % 3],
          })),
        };
      }
      break;

    default:
      break;
  }

  return next;
}

export function createIconFreeformBlock(options?: {
  iconKey?: ExecutiveIconKey;
  iconColor?: string;
  iconAnimated?: boolean;
  iconLabel?: string;
}): FreeformBlock {
  const id = `blk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  return {
    id,
    kind: 'icon',
    x: 144,
    y: 120,
    width: 180,
    height: 144,
    iconKey: options?.iconKey ?? 'growth-trend',
    iconColor: options?.iconColor ?? '#0066B3',
    iconAnimated: options?.iconAnimated ?? true,
    iconLabel: options?.iconLabel ?? 'Tăng trưởng FPT',
  };
}

export function createGifFreeformBlock(options: {
  gifUrl: string;
  imageCaption?: string;
}): FreeformBlock {
  const id = `blk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  return {
    id,
    kind: 'gif',
    x: 156,
    y: 120,
    width: 264,
    height: 192,
    gifUrl: options.gifUrl,
    imageCaption: options.imageCaption ?? '',
    imageFit: 'contain',
  };
}

export function createFreeformBlock(
  kind: 'text' | 'image' | 'chart' | 'icon' | 'gif'
): FreeformBlock {
  if (kind === 'icon') {
    return createIconFreeformBlock();
  }
  if (kind === 'gif') {
    return createGifFreeformBlock({ gifUrl: '' });
  }
  const id = `blk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  if (kind === 'text') {
    return {
      id,
      kind: 'text',
      x: 96,
      y: 120,
      width: 340,
      height: 120,
      text: 'Ghi chú nổi bật — Nhấp trực tiếp để gõ nội dung mới',
      textStyle: { fontSize: 'md', bold: true, color: '#061B3A', align: 'left' },
    };
  }
  if (kind === 'image') {
    return {
      id,
      kind: 'image',
      x: 132,
      y: 132,
      width: 360,
      height: 240,
      imageKey: 'boardroom',
      imageCaption: 'Khung ảnh FPT mới — Nhấp để tải ảnh hoặc dán link',
      imageFit: 'cover',
    };
  }
  return {
    id,
    kind: 'chart',
    x: 120,
    y: 120,
    width: 480,
    height: 300,
    chartConfig: {
      kind: 'donut',
      labels: ['Công nghệ', 'Viễn thông', 'Giáo dục & Khác'],
      yAxisUnit: '%',
      decimals: 1,
      series: [
        {
          name: 'Cơ cấu Doanh thu 2025',
          color: '#0066B3',
          values: [63.4, 27.8, 8.8],
          unit: '%',
        },
      ],
    },
  };
}

export function serializeProjectState(state: Omit<ProjectSaveState, 'version' | 'savedAt'>): string {
  const payload: ProjectSaveState = {
    version: 2,
    savedAt: new Date().toISOString(),
    slides: state.slides,
    customLogoUrl: state.customLogoUrl,
    customImages: state.customImages,
  };
  return JSON.stringify(payload, null, 2);
}

export function parseProjectState(
  rawJson: string,
  fallbackBaseSlides: SlideData[]
): Omit<ProjectSaveState, 'version' | 'savedAt'> | null {
  try {
    const parsed = JSON.parse(rawJson);
    if (!parsed || typeof parsed !== 'object') return null;

    // Version 2 full visual project format
    if (Array.isArray((parsed as ProjectSaveState).slides) && (parsed as ProjectSaveState).slides.length > 0) {
      const validSlides = (parsed as ProjectSaveState).slides.filter(
        (s) => s && typeof s === 'object' && typeof s.title === 'string' && typeof s.layout === 'string'
      );
      if (validSlides.length === 0) return null;
      return {
        slides: validSlides,
        customLogoUrl:
          typeof (parsed as ProjectSaveState).customLogoUrl === 'string'
            ? (parsed as ProjectSaveState).customLogoUrl
            : null,
        customImages:
          (parsed as ProjectSaveState).customImages &&
          typeof (parsed as ProjectSaveState).customImages === 'object'
            ? (parsed as ProjectSaveState).customImages
            : {},
      };
    }

    // Legacy v1 overrides map compatibility
    const legacy = parseDeckOverridesJson(rawJson);
    if (legacy) {
      return {
        slides: mergeSlidesWithOverrides(fallbackBaseSlides, legacy),
        customLogoUrl: null,
        customImages: {},
      };
    }

    return null;
  } catch {
    return null;
  }
}

/** Compresses uploaded images client-side so localStorage stays well within quota */
export async function compressImageFileToDataUrl(
  file: File,
  maxWidth = 1280,
  quality = 0.82
): Promise<string> {
  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result);
      else reject(new Error('Không thể đọc file ảnh'));
    };
    reader.onerror = () => reject(new Error('Lỗi đọc file ảnh'));
    reader.readAsDataURL(file);
  });

  // Preserve SVG or small PNGs (< 220 KB) verbatim
  if (file.type === 'image/svg+xml' || rawDataUrl.length < 280_000) {
    return rawDataUrl;
  }

  return await new Promise<string>((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = img.width > maxWidth ? maxWidth / img.width : 1;
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(rawDataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => resolve(rawDataUrl);
    img.src = rawDataUrl;
  });
}
