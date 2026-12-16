import type { ImageAssetKey, SlideData, SlideImageSlot } from '../types/presentation';

export interface DefaultImageAsset {
  src: string;
  alt: string;
  title: string;
}

export const DEFAULT_IMAGE_ASSETS: Record<ImageAssetKey, DefaultImageAsset> = {
  campus: {
    src: './images/fpt_tech_campus_1797262092468.jpg',
    alt: 'Khu tổ hợp văn phòng công nghệ hiện đại Tập đoàn FPT',
    title: 'Tổ hợp Văn phòng Công nghệ FPT',
  },
  aiFactory: {
    src: './images/fpt_ai_factory_1797262092783.jpg',
    alt: 'Hạ tầng siêu máy tính và nhà máy trí tuệ nhân tạo FPT AI Factory',
    title: 'Hạ tầng Trí tuệ nhân tạo FPT AI Factory',
  },
  digitalTransform: {
    src: './images/fpt_digital_transform_1797262093661.jpg',
    alt: 'Đội ngũ kỹ sư và chuyên gia chuyển đổi số doanh nghiệp FPT',
    title: 'Chuyển đổi số & Dịch vụ CNTT Toàn cầu',
  },
  telecomDataCenter: {
    src: './images/fpt_telecom_datacenter_1797262096005.jpg',
    alt: 'Hạ tầng cáp quang viễn thông và trung tâm dữ liệu đạt chuẩn Tier 3',
    title: 'Hạ tầng Viễn thông & Trung tâm dữ liệu IDC',
  },
  education: {
    src: './images/fpt_education_campus_1797262093269.jpg',
    alt: 'Không gian đào tạo công nghệ, trí tuệ nhân tạo và bán dẫn FPT Education',
    title: 'Hệ sinh thái Giáo dục & Nguồn nhân lực FPT',
  },
  boardroom: {
    src: './images/fpt_corporate_boardroom_1797344307135.jpg',
    alt: 'Phòng họp điều hành chiến lược tài chính Tập đoàn FPT',
    title: 'Quản trị Điều hành & Chiến lược Tài chính FPT',
  },
  globalEngineers: {
    src: './images/fpt_global_engineers_1797344306836.jpg',
    alt: 'Đội ngũ kỹ sư phần mềm Việt Nam và quốc tế hợp tác dự án chuyển đổi số',
    title: 'Đội ngũ Kỹ sư Phần mềm Toàn cầu FPT',
  },
  semiconductorCloud: {
    src: './images/fpt_semiconductor_cloud_1797344306525.jpg',
    alt: 'Phòng thí nghiệm bán dẫn và hạ tầng điện toán đám mây thế hệ mới FPT',
    title: 'Bán dẫn, Điện toán Đám mây & AI Thế hệ mới',
  },
};

export const ALL_IMAGE_KEYS: ImageAssetKey[] = [
  'campus',
  'boardroom',
  'aiFactory',
  'digitalTransform',
  'globalEngineers',
  'telecomDataCenter',
  'semiconductorCloud',
  'education',
];

/**
 * Deterministically assigns curated FPT editorial photography to >= 85% of slides
 * based on chapter, topic, and layout so the deck looks visually rich immediately.
 */
export function getSlideVisualImages(slide: SlideData): SlideImageSlot[] {
  if (slide.hideMediaStrip) return [];
  if (slide.visualImages && slide.visualImages.length > 0) {
    return slide.visualImages;
  }

  // Layouts that already embed dedicated imagery
  if (slide.layout === 'split-image' && slide.splitMedia) {
    return [
      {
        id: `split-${slide.id}`,
        imageKey: slide.splitMedia.imageKey,
        customUrl: slide.splitMedia.customImageUrl,
        caption: slide.splitMedia.imageCaption,
        fit: slide.splitMedia.imageFit ?? 'cover',
      },
    ];
  }

  if (slide.layout === 'bento-gallery' && slide.bento?.images.length) {
    return slide.bento.images;
  }

  if (slide.layout === 'photo-showcase' && slide.photoShowcase?.images.length) {
    return slide.photoShowcase.images;
  }

  if (slide.layout === 'interactive-tabs' && slide.tabs) {
    const tabImgs = slide.tabs
      .filter((t) => Boolean(t.imageKey))
      .slice(0, 3)
      .map((t, i) => ({
        id: `tab-img-${slide.id}-${i}`,
        imageKey: t.imageKey!,
        caption: t.label,
        fit: 'cover' as const,
      }));
    if (tabImgs.length > 0) return tabImgs;
  }

  // Keep audience quizzes clean and focused on the poll
  if (slide.layout === 'audience-quiz') return [];

  const textHint = `${slide.title} ${slide.kicker} ${slide.subtitle ?? ''}`.toLowerCase();

  // Cover & Chapter Dividers & Closing: atmospheric FPT backdrop
  if (slide.layout === 'cover') {
    return [
      {
        id: `cover-bg-${slide.id}`,
        imageKey: 'campus',
        caption: 'Tổ hợp Văn phòng Công nghệ Tập đoàn FPT',
        fit: 'cover',
      },
    ];
  }

  if (slide.layout === 'section-divider') {
    const chapterBg: Record<number, ImageAssetKey> = {
      1: 'campus',
      2: 'boardroom',
      3: 'telecomDataCenter',
      4: 'aiFactory',
      5: 'semiconductorCloud',
    };
    const key = chapterBg[slide.chapterNumber] ?? 'campus';
    return [
      {
        id: `sec-bg-${slide.id}`,
        imageKey: key,
        caption: DEFAULT_IMAGE_ASSETS[key].title,
        fit: 'cover',
      },
    ];
  }

  if (slide.layout === 'closing-qa') {
    return [
      {
        id: `close-bg-${slide.id}`,
        imageKey: 'boardroom',
        caption: 'Ban Điều hành & Hội thảo Phản biện BCTC FPT',
        fit: 'cover',
      },
    ];
  }

  // Keyword-aware thematic image pairing for Big KPI, Timeline, Comparison, Matrix, Quote, and Data Charts
  const pickPrimaryPair = (): [ImageAssetKey, ImageAssetKey] => {
    if (textHint.includes('ai') || textHint.includes('gpu') || textHint.includes('nvidia')) {
      return ['aiFactory', 'semiconductorCloud'];
    }
    if (textHint.includes('viễn thông') || textHint.includes('telecom') || textHint.includes('idc') || textHint.includes('dữ liệu')) {
      return ['telecomDataCenter', 'semiconductorCloud'];
    }
    if (textHint.includes('giáo dục') || textHint.includes('nhân lực') || textHint.includes('bán dẫn')) {
      return ['education', 'globalEngineers'];
    }
    if (textHint.includes('quốc tế') || textHint.includes('nhật') || textHint.includes('toàn cầu') || textHint.includes('phần mềm')) {
      return ['globalEngineers', 'digitalTransform'];
    }
    if (textHint.includes('rủi ro') || textHint.includes('kiểm soát') || textHint.includes('quản trị') || textHint.includes('tài chính')) {
      return ['boardroom', 'campus'];
    }
    const byChapter: Record<number, [ImageAssetKey, ImageAssetKey]> = {
      0: ['campus', 'boardroom'],
      1: ['campus', 'globalEngineers'],
      2: ['boardroom', 'digitalTransform'],
      3: ['telecomDataCenter', 'boardroom'],
      4: ['aiFactory', 'globalEngineers'],
      5: ['semiconductorCloud', 'boardroom'],
    };
    return byChapter[slide.chapterNumber] ?? ['campus', 'digitalTransform'];
  };

  const [primary, secondary] = pickPrimaryPair();

  if (slide.layout === 'big-kpi') {
    return [
      {
        id: `kpi-img-1-${slide.id}`,
        imageKey: primary,
        caption: DEFAULT_IMAGE_ASSETS[primary].title,
        fit: 'cover',
      },
      {
        id: `kpi-img-2-${slide.id}`,
        imageKey: secondary,
        caption: DEFAULT_IMAGE_ASSETS[secondary].title,
        fit: 'cover',
      },
    ];
  }

  // Keep dense financial tables & comparisons spacious with full table width by default
  if (
    slide.layout === 'ecosystem-matrix' &&
    (slide.matrix?.table.rows.length ?? 0) >= 6
  ) {
    return [];
  }

  if (
    slide.layout === 'comparison-grid' &&
    (slide.comparison?.columns.some((c) => c.rows.length >= 5) ?? false)
  ) {
    return [];
  }

  if (
    slide.layout === 'process-timeline' ||
    slide.layout === 'quote' ||
    slide.layout === 'comparison-grid' ||
    slide.layout === 'ecosystem-matrix'
  ) {
    return [
      {
        id: `strip-img-1-${slide.id}`,
        imageKey: primary,
        caption: DEFAULT_IMAGE_ASSETS[primary].title,
        fit: 'cover',
      },
      {
        id: `strip-img-2-${slide.id}`,
        imageKey: secondary,
        caption: DEFAULT_IMAGE_ASSETS[secondary].title,
        fit: 'cover',
      },
    ];
  }

  // Data chart slides keep the chart dominant and attach 1 compact thematic thumbnail banner above the insights column
  if (slide.layout === 'data-chart') {
    return [
      {
        id: `chart-img-${slide.id}`,
        imageKey: primary,
        caption: DEFAULT_IMAGE_ASSETS[primary].title,
        fit: 'cover',
      },
    ];
  }

  return [];
}
