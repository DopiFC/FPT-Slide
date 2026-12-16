import React from 'react';
import type { BoxStyleVariant } from '../types/presentation';

export interface BoxStyleOption {
  id: BoxStyleVariant;
  label: string;
  shortDesc: string;
  previewAccent: string;
}

export const BOX_STYLE_OPTIONS: readonly BoxStyleOption[] = [
  {
    id: 'kpi-highlight',
    label: 'KPI Highlight Box',
    shortDesc: 'Thanh nhấn màu phía trên, số nổi bật kèm badge tăng/giảm ▲▼',
    previewAccent: '#0066B3',
  },
  {
    id: 'insight-callout',
    label: 'Insight / Callout Box',
    shortDesc: 'Nền pha màu nhẹ FPT, viền trái 4px nổi bật kèm icon nhận định',
    previewAccent: '#0DB14B',
  },
  {
    id: 'structured-card',
    label: 'Structured Content Card',
    shortDesc: 'Bo góc 16px, bóng đổ đa tầng, tiêu đề chuyển sắc nhẹ đồng đều',
    previewAccent: '#061B3A',
  },
  {
    id: 'comparison-risk',
    label: 'Comparison / Risk Card',
    shortDesc: 'Tương phản rõ Cơ hội vs Rủi ro, Điểm mạnh vs Điểm cần lưu ý',
    previewAccent: '#F37021',
  },
  {
    id: 'financial-table',
    label: 'Financial Table Box',
    shortDesc: 'Header xanh #0066B3 chữ trắng, sọc zebra, tabular-nums thẳng cột',
    previewAccent: '#0066B3',
  },
] as const;

export type BoxAccent = 'blue' | 'orange' | 'green' | 'navy';

export const ACCENT_HEX: Record<BoxAccent, string> = {
  blue: '#0066B3',
  orange: '#F37021',
  green: '#0DB14B',
  navy: '#061B3A',
};

const TINT_BG: Record<BoxAccent, string> = {
  blue: 'bg-blue-50/75',
  orange: 'bg-orange-50/80',
  green: 'bg-emerald-50/75',
  navy: 'bg-slate-100/85',
};

const LEFT_BORDER: Record<BoxAccent, string> = {
  blue: 'border-l-4 border-l-[#0066B3]',
  orange: 'border-l-4 border-l-[#F37021]',
  green: 'border-l-4 border-l-[#0DB14B]',
  navy: 'border-l-4 border-l-[#061B3A]',
};

const HEADER_GRADIENT: Record<BoxAccent, string> = {
  blue: 'bg-gradient-to-r from-[#0066B3]/10 via-[#0066B3]/4 to-transparent',
  orange: 'bg-gradient-to-r from-[#F37021]/12 via-[#F37021]/4 to-transparent',
  green: 'bg-gradient-to-r from-[#0DB14B]/12 via-[#0DB14B]/4 to-transparent',
  navy: 'bg-gradient-to-r from-[#061B3A]/10 via-[#061B3A]/4 to-transparent',
};

const ICON_BADGE_BG: Record<BoxAccent, string> = {
  blue: 'bg-[#0066B3]/10 border border-[#0066B3]/20',
  orange: 'bg-[#F37021]/10 border border-[#F37021]/20',
  green: 'bg-[#0DB14B]/10 border border-[#0DB14B]/20',
  navy: 'bg-[#061B3A]/8 border border-[#061B3A]/15',
};

export interface ExecutiveBoxChrome {
  containerClass: string;
  showTopBar: boolean;
  headerBgClass: string;
  iconBadgeClass: string;
}

/**
 * Returns Tailwind classes implementing the 5 Corporate Clean executive Box styles
 * so users can switch card treatments seamlessly in Edit Mode.
 */
export function getExecutiveBoxChrome(
  boxStyle: BoxStyleVariant | undefined,
  accent: BoxAccent,
  defaultVariant: BoxStyleVariant = 'structured-card'
): ExecutiveBoxChrome {
  const effective = boxStyle ?? defaultVariant;

  switch (effective) {
    case 'kpi-highlight':
      return {
        containerClass:
          'rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_2px_8px_rgba(6,27,58,0.05),0_1px_2px_rgba(6,27,58,0.04)] hover:shadow-[0_8px_20px_rgba(6,27,58,0.09)]',
        showTopBar: true,
        headerBgClass: '',
        iconBadgeClass: ICON_BADGE_BG[accent],
      };

    case 'insight-callout':
      return {
        containerClass: `rounded-2xl ${TINT_BG[accent]} border border-[#E2E8F0] ${LEFT_BORDER[accent]} shadow-xs`,
        showTopBar: false,
        headerBgClass: '',
        iconBadgeClass: 'bg-white shadow-xs border border-slate-200/80',
      };

    case 'comparison-risk':
      return {
        containerClass:
          accent === 'orange'
            ? 'rounded-2xl bg-gradient-to-b from-orange-50/65 to-white border border-[#F37021]/30 shadow-[0_3px_10px_rgba(243,112,33,0.07)]'
            : accent === 'green'
              ? 'rounded-2xl bg-gradient-to-b from-emerald-50/65 to-white border border-[#0DB14B]/30 shadow-[0_3px_10px_rgba(13,177,75,0.07)]'
              : 'rounded-2xl bg-gradient-to-b from-blue-50/60 to-white border border-[#0066B3]/25 shadow-[0_3px_10px_rgba(0,102,179,0.07)]',
        showTopBar: true,
        headerBgClass: HEADER_GRADIENT[accent],
        iconBadgeClass: 'bg-white border border-slate-200/80 shadow-xs',
      };

    case 'financial-table':
      return {
        containerClass:
          'rounded-2xl bg-white border border-[#0066B3]/25 shadow-[0_4px_14px_rgba(6,27,58,0.06)]',
        showTopBar: true,
        headerBgClass: HEADER_GRADIENT[accent],
        iconBadgeClass: ICON_BADGE_BG[accent],
      };

    case 'structured-card':
    default:
      return {
        containerClass:
          'rounded-[16px] bg-white border border-[#E2E8F0] shadow-[0_1px_2px_rgba(6,27,58,0.04),0_6px_16px_rgba(6,27,58,0.045)] hover:shadow-[0_10px_24px_rgba(6,27,58,0.08)]',
        showTopBar: true,
        headerBgClass: HEADER_GRADIENT[accent],
        iconBadgeClass: ICON_BADGE_BG[accent],
      };
  }
}

export function classifyTrendDirection(rawText: string): 'up' | 'down' | 'neutral' {
  const t = rawText.trim();
  if (!t) return 'neutral';
  if (/^[▲↑+]|\s\+\d|tăng\s*\+?\d|cagr\s*\+/i.test(t)) return 'up';
  if (/^[▼↓\-−]|\s[\-−]\d|giảm\s*[\-−]?\d|âm\s|co hẹp/i.test(t)) return 'down';
  return 'neutral';
}

interface TrendDeltaBadgeProps {
  text: string;
  children?: React.ReactNode;
}

export const TrendDeltaBadge: React.FC<TrendDeltaBadgeProps> = ({ text, children }) => {
  const dir = classifyTrendDirection(text);
  const alreadyHasArrow = /^[▲▼↑↓]/.test(text.trim());

  if (dir === 'up') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-[#0DB14B]/30 text-[#067A33] text-[11px] font-mono font-bold tabular-nums">
        {!alreadyHasArrow && <span aria-hidden="true">▲</span>}
        <span>{children ?? text}</span>
      </span>
    );
  }

  if (dir === 'down') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 border border-[#F37021]/35 text-[#C84E0E] text-[11px] font-mono font-bold tabular-nums">
        {!alreadyHasArrow && <span aria-hidden="true">▼</span>}
        <span>{children ?? text}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-mono font-semibold tabular-nums">
      <span>{children ?? text}</span>
    </span>
  );
};
