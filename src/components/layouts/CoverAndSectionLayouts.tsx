import React from 'react';
import { BookOpen, Clock, Users } from 'lucide-react';
import type { ImageAssetKey, SlideData } from '../../types/presentation';
import { DEFAULT_IMAGE_ASSETS, getSlideVisualImages } from '../../data/assets';
import { FptLogo } from '../FptLogo';
import { DraggableResizableBox, EditableText, useCanvasEditor } from '../CanvasEditorContext';

interface LayoutBaseProps {
  slide: SlideData;
  customLogoUrl?: string | null;
  customImages?: Partial<Record<ImageAssetKey, string>>;
}

const ACCENT_TOP_BORDER = {
  blue: 'bg-[#0066B3]',
  orange: 'bg-[#F37021]',
  green: 'bg-[#0DB14B]',
  navy: 'bg-[#061B3A]',
};

const ACCENT_TEXT_ON_DARK = {
  blue: 'text-[#60B4FF]',
  orange: 'text-[#FF9859]',
  green: 'text-[#4ADE80]',
  navy: 'text-white',
};

function resolveBackdropUrl(
  slide: SlideData,
  customImages?: Partial<Record<ImageAssetKey, string>>
): string | null {
  const slots = getSlideVisualImages(slide);
  const first = slots[0];
  if (!first) return null;
  return first.customUrl || customImages?.[first.imageKey] || DEFAULT_IMAGE_ASSETS[first.imageKey]?.src || null;
}

export const CoverLayout: React.FC<LayoutBaseProps> = ({ slide, customLogoUrl, customImages }) => {
  const ctx = useCanvasEditor();
  const meta = slide.coverMeta;
  const backdropUrl = resolveBackdropUrl(slide, customImages);

  return (
    <div className="relative h-full w-full flex flex-col justify-between p-10 lg:p-14 text-white overflow-hidden">
      {/* Subtle architectural FPT backdrop photography with measured high-contrast navy scrim */}
      {backdropUrl && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <img
            src={backdropUrl}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-25 scale-105"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(110deg, rgba(6,27,58,0.96) 0%, rgba(6,27,58,0.88) 54%, rgba(0,102,179,0.58) 100%)',
            }}
          />
        </div>
      )}

      {/* Top row: Large FPT Vector Logo & Institutional Kicker */}
      <div className="relative z-10 flex items-start justify-between gap-6 stagger-1">
        <FptLogo customLogoUrl={customLogoUrl} size="lg" onDark />
        <div className="text-right text-sm text-white/80 leading-relaxed">
          <p className="font-semibold text-white tracking-wide">{meta?.university}</p>
          <p className="font-mono tabular-nums text-white/75">{meta?.ticker} · 2021–2025</p>
        </div>
      </div>

      {/* Main Title Block */}
      <DraggableResizableBox
        blockId="cover-hero"
        label="Tiêu đề trang bìa"
        className="relative z-10 max-w-4xl my-auto py-6 stagger-2"
      >
        <EditableText
          as="p"
          styleKey="kicker"
          value={slide.kicker}
          onCommit={(kicker) => ctx?.onUpdateSlide({ ...slide, kicker })}
          className="text-sm font-medium text-[#FF9859] tracking-wide mb-4"
        />
        <EditableText
          as="h1"
          styleKey="title"
          value={slide.title}
          onCommit={(title) => ctx?.onUpdateSlide({ ...slide, title })}
          className="font-display font-extrabold text-4xl lg:text-[52px] leading-[1.12] tracking-tight text-white"
        />
        {slide.subtitle && (
          <EditableText
            as="p"
            styleKey="subtitle"
            value={slide.subtitle}
            onCommit={(subtitle) => ctx?.onUpdateSlide({ ...slide, subtitle })}
            className="mt-5 text-xl lg:text-2xl text-white/85 font-normal leading-relaxed max-w-3xl"
          />
        )}

        {/* FPT Tri-Color Brand Bar */}
        <div className="mt-8 flex items-center gap-2 max-w-md" aria-hidden="true">
          <span className="h-1.5 flex-1 rounded-full bg-[#0066B3]" />
          <span className="h-1.5 flex-1 rounded-full bg-[#F37021]" />
          <span className="h-1.5 flex-1 rounded-full bg-[#0DB14B]" />
        </div>
      </DraggableResizableBox>

      {/* Bottom Academic & Presenter Metadata Grid */}
      {meta && (
        <div className="relative z-10 pt-6 border-t border-white/15 grid grid-cols-2 lg:grid-cols-12 gap-6 text-sm stagger-3">
          <div className="lg:col-span-4">
            <p className="text-white/60 text-xs mb-1">Học phần</p>
            <p className="font-medium text-white text-base leading-snug">{meta.course}</p>
          </div>
          <div className="lg:col-span-3">
            <p className="text-white/60 text-xs mb-1">Giảng viên hướng dẫn</p>
            <p className="font-medium text-white text-base">{meta.instructor}</p>
          </div>
          <div className="lg:col-span-2">
            <p className="text-white/60 text-xs mb-1">Đơn vị thực hiện</p>
            <p className="font-medium text-white text-base">{meta.group}</p>
          </div>
          <div className="lg:col-span-3">
            <p className="text-white/60 text-xs mb-1">Thời lượng &amp; Ngày trình bày</p>
            <p className="font-medium text-white text-base tabular-nums">90 phút · {meta.date}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export const SectionDividerLayout: React.FC<LayoutBaseProps> = ({ slide, customImages }) => {
  const ctx = useCanvasEditor();
  const meta = slide.sectionMeta;
  const backdropUrl = resolveBackdropUrl(slide, customImages);

  return (
    <div className="relative h-full w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-white">
      {/* Subtle atmospheric FPT image backdrop for chapter divider */}
      {backdropUrl && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed lg:absolute -inset-12 z-0 overflow-hidden"
        >
          <img
            src={backdropUrl}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-20"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(95deg, rgba(6,27,58,0.96) 0%, rgba(6,27,58,0.88) 55%, rgba(6,27,58,0.72) 100%)',
            }}
          />
        </div>
      )}

      {/* Left: Chapter Number & Title */}
      <DraggableResizableBox
        blockId="section-left"
        label="Tiêu đề chương"
        className="relative z-10 lg:col-span-7 flex flex-col justify-center stagger-1"
      >
        <div className="flex items-center gap-4 mb-5">
          <span className="font-mono font-bold text-6xl lg:text-7xl text-[#F37021] tabular-nums leading-none">
            {meta?.chapterIndex}
          </span>
          <div className="h-12 w-px bg-white/20" aria-hidden="true" />
          <div className="text-sm text-white/80 space-y-1">
            <EditableText
              as="p"
              styleKey="kicker"
              value={slide.kicker}
              onCommit={(kicker) => ctx?.onUpdateSlide({ ...slide, kicker })}
              className="font-medium text-white"
            />
            {meta && (
              <p className="inline-flex items-center gap-1.5 font-mono text-white/75 tabular-nums">
                <Clock className="w-3.5 h-3.5 text-[#0DB14B]" />
                Thời lượng dự kiến: {meta.estimatedMinutes} phút
              </p>
            )}
          </div>
        </div>

        <EditableText
          as="h2"
          styleKey="title"
          value={slide.title}
          onCommit={(title) => ctx?.onUpdateSlide({ ...slide, title })}
          className="font-display font-extrabold text-3xl lg:text-[44px] leading-[1.15] tracking-tight text-white"
        />
        {slide.subtitle && (
          <EditableText
            as="p"
            styleKey="subtitle"
            value={slide.subtitle}
            onCommit={(subtitle) => ctx?.onUpdateSlide({ ...slide, subtitle })}
            className="mt-5 text-lg lg:text-xl text-white/85 leading-relaxed max-w-2xl"
          />
        )}

        <div className="mt-8 flex items-center gap-2 max-w-xs" aria-hidden="true">
          <span className="h-1 flex-1 bg-[#0066B3]" />
          <span className="h-1 flex-1 bg-[#F37021]" />
          <span className="h-1 flex-1 bg-[#0DB14B]" />
        </div>
      </DraggableResizableBox>

      {/* Right: Chapter Roadmap */}
      {meta && (
        <DraggableResizableBox
          blockId="section-roadmap"
          label="Lộ trình chương"
          className="relative z-10 lg:col-span-5 stagger-2"
        >
          <div className="rounded-2xl bg-[#0B254A]/85 backdrop-blur-sm border border-white/15 p-7 lg:p-8">
            <p className="text-xs font-semibold tracking-wider text-[#60B4FF] mb-5">
              Nội dung trọng tâm của chương
            </p>
            <ol className="space-y-4">
              {meta.topics.map((topic, idx) => (
                <li
                  key={`${topic}-${idx}`}
                  className="flex items-start gap-3.5 text-base lg:text-[18px] text-white/95 leading-snug"
                >
                  <span className="font-mono text-sm font-bold text-[#F37021] tabular-nums mt-0.5 shrink-0">
                    0{idx + 1}.
                  </span>
                  <EditableText
                    as="span"
                    styleKey={`sec-topic-${idx}`}
                    value={topic}
                    onCommit={(val) => {
                      const topics = meta.topics.map((t, i) => (i === idx ? val : t));
                      ctx?.onUpdateSlide({ ...slide, sectionMeta: { ...meta, topics } });
                    }}
                  />
                </li>
              ))}
            </ol>
          </div>
        </DraggableResizableBox>
      )}
    </div>
  );
};

export const ClosingQaLayout: React.FC<LayoutBaseProps> = ({ slide, customLogoUrl, customImages }) => {
  const ctx = useCanvasEditor();
  const closing = slide.closing;
  const backdropUrl = resolveBackdropUrl(slide, customImages);

  return (
    <div className="relative h-full w-full flex flex-col justify-between text-white">
      {backdropUrl && (
        <div aria-hidden="true" className="pointer-events-none absolute -inset-10 z-0 overflow-hidden">
          <img
            src={backdropUrl}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-15"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,27,58,0.92) 0%, rgba(6,27,58,0.96) 100%)',
            }}
          />
        </div>
      )}

      {/* Top Banner */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 stagger-1">
        <div className="max-w-3xl">
          <EditableText
            as="p"
            styleKey="kicker"
            value={slide.kicker}
            onCommit={(kicker) => ctx?.onUpdateSlide({ ...slide, kicker })}
            className="text-sm font-medium text-[#FF9859] mb-2"
          />
          <EditableText
            as="h2"
            styleKey="title"
            value={slide.title}
            onCommit={(title) => ctx?.onUpdateSlide({ ...slide, title })}
            className="font-display font-extrabold text-3xl lg:text-[42px] leading-[1.15] tracking-tight text-white"
          />
          {slide.subtitle && (
            <EditableText
              as="p"
              styleKey="subtitle"
              value={slide.subtitle}
              onCommit={(subtitle) => ctx?.onUpdateSlide({ ...slide, subtitle })}
              className="mt-3 text-lg text-white/85 leading-relaxed"
            />
          )}
        </div>
        <FptLogo customLogoUrl={customLogoUrl} size="md" onDark />
      </div>

      {/* 3 Action Pillars */}
      {closing && (
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5 my-5 stagger-2">
          {closing.actionPillars.map((pillar, idx) => (
            <DraggableResizableBox
              key={`${pillar.title}-${idx}`}
              blockId={`closing-pillar-${idx}`}
              label={`Trụ cột kết luận ${idx + 1}`}
            >
              <div className="h-full rounded-2xl bg-white/[0.07] border border-white/15 overflow-hidden flex flex-col">
                <div className={`h-1 w-full ${ACCENT_TOP_BORDER[pillar.accent]}`} />
                <div className="p-5">
                  <EditableText
                    as="h3"
                    styleKey={`closing-title-${idx}`}
                    value={pillar.title}
                    onCommit={(title) => {
                      const actionPillars = closing.actionPillars.map((p, i) =>
                        i === idx ? { ...p, title } : p
                      );
                      ctx?.onUpdateSlide({ ...slide, closing: { ...closing, actionPillars } });
                    }}
                    className={`font-display font-bold text-lg ${ACCENT_TEXT_ON_DARK[pillar.accent]}`}
                  />
                  <EditableText
                    as="p"
                    styleKey={`closing-detail-${idx}`}
                    value={pillar.detail}
                    onCommit={(detail) => {
                      const actionPillars = closing.actionPillars.map((p, i) =>
                        i === idx ? { ...p, detail } : p
                      );
                      ctx?.onUpdateSlide({ ...slide, closing: { ...closing, actionPillars } });
                    }}
                    className="mt-2 text-base text-white/85 leading-relaxed tabular-nums"
                  />
                </div>
              </div>
            </DraggableResizableBox>
          ))}
        </div>
      )}

      {/* Bottom: References & Team */}
      {closing && (
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 border-t border-white/15 stagger-3">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold text-white/70 mb-2">
              <BookOpen className="w-3.5 h-3.5 text-[#60B4FF]" />
              <span>Tài liệu tham khảo chính</span>
            </div>
            <ul className="space-y-1 text-sm text-white/80 leading-snug">
              {closing.references.map((ref) => (
                <li key={ref}>· {ref}</li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-white/70 mb-2">
                <Users className="w-3.5 h-3.5 text-[#0DB14B]" />
                <span>Thành viên Nhóm 5</span>
              </div>
              <p className="text-sm text-white/90 leading-relaxed">
                {closing.teamMembers.join(' · ')}
              </p>
            </div>
            <p className="mt-3 text-xs text-white/60 font-mono">{closing.contactNote}</p>
          </div>
        </div>
      )}
    </div>
  );
};
