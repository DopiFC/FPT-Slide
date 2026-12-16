import React from 'react';
import { Quote as QuoteIcon } from 'lucide-react';
import type { ImageAssetKey, SlideData, SlideImageSlot } from '../../types/presentation';
import { getSlideVisualImages } from '../../data/assets';
import { AnimatedNumber } from '../AnimatedNumber';
import { DraggableResizableBox, EditableText, useCanvasEditor } from '../CanvasEditorContext';
import { EditableImageFrame } from '../EditableImageFrame';

const ACCENT_TOP_BAR = {
  blue: 'bg-[#0066B3]',
  orange: 'bg-[#F37021]',
  green: 'bg-[#0DB14B]',
  navy: 'bg-[#061B3A]',
};

const ACCENT_TEXT = {
  blue: 'text-[#0066B3]',
  orange: 'text-[#F37021]',
  green: 'text-[#0DB14B]',
  navy: 'text-[#061B3A]',
};

interface MediaCapableProps {
  slide: SlideData;
  customImages: Partial<Record<ImageAssetKey, string>>;
  onReplaceImage: (key: ImageAssetKey, dataUrl: string) => void;
  onResetImage: (key: ImageAssetKey) => void;
}

function useVisualStripUpdater(slide: SlideData) {
  const ctx = useCanvasEditor();
  const slots = getSlideVisualImages(slide);

  const updateSlot = (idx: number, patch: Partial<SlideImageSlot>) => {
    if (!ctx) return;
    const base = slide.visualImages && slide.visualImages.length > 0 ? slide.visualImages : slots;
    const next = base.map((item, i) => (i === idx ? { ...item, ...patch } : item));
    ctx.onUpdateSlide({ ...slide, visualImages: next });
  };

  const removeSlot = (idx: number) => {
    if (!ctx) return;
    const base = slide.visualImages && slide.visualImages.length > 0 ? slide.visualImages : slots;
    const next = base.filter((_, i) => i !== idx);
    ctx.onUpdateSlide({
      ...slide,
      visualImages: next,
      hideMediaStrip: next.length === 0 ? true : slide.hideMediaStrip,
    });
  };

  return { slots, updateSlot, removeSlot };
}

export const BigKpiLayout: React.FC<MediaCapableProps> = ({
  slide,
  customImages,
  onReplaceImage,
  onResetImage,
}) => {
  const ctx = useCanvasEditor();
  const kpis = slide.kpis ?? [];
  const { slots, updateSlot, removeSlot } = useVisualStripUpdater(slide);

  return (
    <div className="h-full flex flex-col gap-3.5 min-h-0">
      <div className="stagger-1 shrink-0">
        <EditableText
          as="p"
          styleKey="kicker"
          value={slide.kicker}
          onCommit={(kicker) => ctx?.onUpdateSlide({ ...slide, kicker })}
          className="text-sm font-semibold text-[#0066B3] mb-1"
        />
        <EditableText
          as="h2"
          styleKey="title"
          value={slide.title}
          onCommit={(title) => ctx?.onUpdateSlide({ ...slide, title })}
          className="font-display font-extrabold text-3xl lg:text-[34px] leading-[1.14] text-[#061B3A]"
        />
        {slide.subtitle && (
          <EditableText
            as="p"
            styleKey="subtitle"
            value={slide.subtitle}
            onCommit={(subtitle) => ctx?.onUpdateSlide({ ...slide, subtitle })}
            className="mt-1 text-base text-slate-600 max-w-4xl leading-snug"
          />
        )}
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5 flex-1 min-h-0 stagger-2">
        {kpis.map((kpi, idx) => (
          <DraggableResizableBox
            key={`${kpi.label}-${idx}`}
            blockId={`kpi-${idx}`}
            label={`Thẻ KPI ${idx + 1}`}
            className="h-full min-h-0"
          >
            <div className="h-full rounded-2xl bg-white border border-[#E2E8F0] shadow-xs overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
              <div
                className={`h-1.5 w-full kpi-bar-fill ${ACCENT_TOP_BAR[kpi.accent]}`}
                style={{ animationDelay: `${idx * 90}ms` }}
              />
              <div className="p-4 flex flex-col flex-1 justify-between min-h-0">
                <div>
                  <EditableText
                    as="p"
                    styleKey={`kpi-label-${idx}`}
                    value={kpi.label}
                    onCommit={(label) => {
                      const nextKpis = kpis.map((k, i) => (i === idx ? { ...k, label } : k));
                      ctx?.onUpdateSlide({ ...slide, kpis: nextKpis });
                    }}
                    className="text-xs font-semibold text-slate-500"
                  />
                  <div
                    className={`mt-2 font-display font-extrabold text-2xl xl:text-[28px] leading-tight tracking-tight tabular-nums ${ACCENT_TEXT[kpi.accent]}`}
                  >
                    {ctx?.isEditMode ? (
                      <EditableText
                        as="span"
                        styleKey={`kpi-val-${idx}`}
                        value={kpi.value}
                        onCommit={(value) => {
                          const nextKpis = kpis.map((k, i) => (i === idx ? { ...k, value } : k));
                          ctx?.onUpdateSlide({ ...slide, kpis: nextKpis });
                        }}
                      />
                    ) : (
                      <AnimatedNumber value={kpi.value} delayMs={idx * 90} />
                    )}
                  </div>
                  {kpi.delta && (
                    <div className="mt-1.5 text-xs font-mono font-semibold text-slate-700 tabular-nums">
                      {ctx?.isEditMode ? (
                        <EditableText
                          as="span"
                          styleKey={`kpi-delta-${idx}`}
                          value={kpi.delta}
                          onCommit={(delta) => {
                            const nextKpis = kpis.map((k, i) => (i === idx ? { ...k, delta } : k));
                            ctx?.onUpdateSlide({ ...slide, kpis: nextKpis });
                          }}
                        />
                      ) : (
                        <AnimatedNumber value={kpi.delta} delayMs={idx * 90 + 120} durationMs={520} />
                      )}
                    </div>
                  )}
                </div>
                <EditableText
                  as="p"
                  styleKey={`kpi-detail-${idx}`}
                  value={kpi.detail}
                  onCommit={(detail) => {
                    const nextKpis = kpis.map((k, i) => (i === idx ? { ...k, detail } : k));
                    ctx?.onUpdateSlide({ ...slide, kpis: nextKpis });
                  }}
                  className="mt-4 pt-3 border-t border-slate-100 text-[15px] text-slate-600 leading-relaxed"
                />
              </div>
            </div>
          </DraggableResizableBox>
        ))}
      </div>

      {/* Curated FPT Visual Photo Strip (2 editorial photos for Corporate Clean visual impact) */}
      {slots.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 h-[144px] lg:h-[168px] shrink-0 stagger-3">
          {slots.slice(0, 2).map((slot, idx) => (
            <DraggableResizableBox
              key={slot.id}
              blockId={`kpi-media-${idx}`}
              label={`Ảnh minh họa ${idx + 1}`}
              className="h-full min-h-0"
            >
              <EditableImageFrame
                imageKey={slot.imageKey}
                customUrl={slot.customUrl ?? customImages[slot.imageKey]}
                caption={slot.caption}
                fit={slot.fit}
                compact
                onReplaceImage={(k, url) => {
                  onReplaceImage(k, url);
                  updateSlot(idx, { customUrl: url });
                }}
                onResetImage={(k) => {
                  onResetImage(k);
                  updateSlot(idx, { customUrl: undefined });
                }}
                onChangeFit={(fit) => updateSlot(idx, { fit })}
                onChangeAssetKey={(imageKey) =>
                  updateSlot(idx, { imageKey, customUrl: undefined })
                }
                onRemoveSlot={ctx?.isEditMode ? () => removeSlot(idx) : undefined}
              />
            </DraggableResizableBox>
          ))}
        </div>
      )}
    </div>
  );
};

export const SplitImageLayout: React.FC<MediaCapableProps> = ({
  slide,
  customImages,
  onReplaceImage,
  onResetImage,
}) => {
  const ctx = useCanvasEditor();
  const media = slide.splitMedia;
  if (!media) return null;

  const isImageLeft = media.imagePosition === 'left';

  const imageBlock = (
    <DraggableResizableBox
      blockId="split-image-box"
      label="Khung hình ảnh"
      className="lg:col-span-5 h-full stagger-2"
    >
      <EditableImageFrame
        imageKey={media.imageKey}
        customUrl={media.customImageUrl ?? customImages[media.imageKey]}
        caption={media.imageCaption}
        fit={media.imageFit ?? 'cover'}
        onReplaceImage={(k, url) => {
          onReplaceImage(k, url);
          ctx?.onUpdateSlide({
            ...slide,
            splitMedia: { ...media, customImageUrl: url },
          });
        }}
        onResetImage={(k) => {
          onResetImage(k);
          ctx?.onUpdateSlide({
            ...slide,
            splitMedia: { ...media, customImageUrl: undefined },
          });
        }}
        onChangeFit={(imageFit) =>
          ctx?.onUpdateSlide({ ...slide, splitMedia: { ...media, imageFit } })
        }
        onChangeAssetKey={(imageKey) =>
          ctx?.onUpdateSlide({
            ...slide,
            splitMedia: { ...media, imageKey, customImageUrl: undefined },
          })
        }
      />
    </DraggableResizableBox>
  );

  const textBlock = (
    <div className="lg:col-span-7 flex flex-col justify-between gap-4 stagger-1">
      <div>
        <EditableText
          as="p"
          styleKey="kicker"
          value={slide.kicker}
          onCommit={(kicker) => ctx?.onUpdateSlide({ ...slide, kicker })}
          className="text-sm font-semibold text-[#0066B3] mb-1.5"
        />
        <EditableText
          as="h2"
          styleKey="title"
          value={slide.title}
          onCommit={(title) => ctx?.onUpdateSlide({ ...slide, title })}
          className="font-display font-extrabold text-3xl lg:text-[36px] leading-[1.16] text-[#061B3A]"
        />
        {slide.subtitle && (
          <EditableText
            as="p"
            styleKey="subtitle"
            value={slide.subtitle}
            onCommit={(subtitle) => ctx?.onUpdateSlide({ ...slide, subtitle })}
            className="mt-2 text-lg text-slate-600 leading-relaxed"
          />
        )}
      </div>

      <div className="space-y-3.5 my-auto">
        {media.bullets.map((item, idx) => (
          <DraggableResizableBox
            key={`${item.heading}-${idx}`}
            blockId={`split-bullet-${idx}`}
            label={`Thẻ ý chính 0${idx + 1}`}
          >
            <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-4 lg:p-5 transition-colors hover:border-[#0066B3]/40">
              <h3 className="font-display font-bold text-lg text-[#061B3A] flex items-baseline gap-2.5">
                <span className="font-mono text-sm font-bold text-[#F37021] tabular-nums shrink-0">
                  0{idx + 1}.
                </span>
                <EditableText
                  as="span"
                  styleKey={`bullet-h-${idx}`}
                  value={item.heading}
                  onCommit={(heading) => {
                    const bullets = media.bullets.map((b, i) =>
                      i === idx ? { ...b, heading } : b
                    );
                    ctx?.onUpdateSlide({ ...slide, splitMedia: { ...media, bullets } });
                  }}
                />
              </h3>
              <EditableText
                as="p"
                styleKey={`bullet-t-${idx}`}
                value={item.text}
                onCommit={(text) => {
                  const bullets = media.bullets.map((b, i) => (i === idx ? { ...b, text } : b));
                  ctx?.onUpdateSlide({ ...slide, splitMedia: { ...media, bullets } });
                }}
                className="mt-1.5 text-[16px] lg:text-[17px] text-slate-600 leading-relaxed tabular-nums"
              />
            </div>
          </DraggableResizableBox>
        ))}
      </div>

      {media.callout && (
        <DraggableResizableBox blockId="split-callout" label="Thanh điểm nhấn">
          <div className="rounded-2xl bg-[#061B3A] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-xs">
            <EditableText
              as="span"
              styleKey="callout-label"
              value={media.callout.label}
              onCommit={(label) =>
                ctx?.onUpdateSlide({
                  ...slide,
                  splitMedia: { ...media, callout: { ...media.callout!, label } },
                })
              }
              className="text-sm font-medium text-white/80"
            />
            <span className="font-mono font-bold text-lg lg:text-xl text-[#FF9859] tabular-nums">
              {ctx?.isEditMode ? (
                <EditableText
                  as="span"
                  styleKey="callout-value"
                  value={media.callout.value}
                  onCommit={(value) =>
                    ctx?.onUpdateSlide({
                      ...slide,
                      splitMedia: { ...media, callout: { ...media.callout!, value } },
                    })
                  }
                />
              ) : (
                <AnimatedNumber value={media.callout.value} delayMs={150} />
              )}
            </span>
          </div>
        </DraggableResizableBox>
      )}
    </div>
  );

  return (
    <div className="h-full grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
      {isImageLeft ? (
        <>
          {imageBlock}
          {textBlock}
        </>
      ) : (
        <>
          {textBlock}
          {imageBlock}
        </>
      )}
    </div>
  );
};

export const ProcessTimelineLayout: React.FC<MediaCapableProps> = ({
  slide,
  customImages,
  onReplaceImage,
  onResetImage,
}) => {
  const ctx = useCanvasEditor();
  const tl = slide.timeline;
  const { slots, updateSlot, removeSlot } = useVisualStripUpdater(slide);
  if (!tl) return null;

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      <div className="stagger-1">
        <EditableText
          as="p"
          styleKey="kicker"
          value={slide.kicker}
          onCommit={(kicker) => ctx?.onUpdateSlide({ ...slide, kicker })}
          className="text-sm font-semibold text-[#0066B3] mb-1"
        />
        <EditableText
          as="h2"
          styleKey="title"
          value={slide.title}
          onCommit={(title) => ctx?.onUpdateSlide({ ...slide, title })}
          className="font-display font-extrabold text-3xl lg:text-[36px] leading-[1.16] text-[#061B3A]"
        />
        {slide.subtitle && (
          <EditableText
            as="p"
            styleKey="subtitle"
            value={slide.subtitle}
            onCommit={(subtitle) => ctx?.onUpdateSlide({ ...slide, subtitle })}
            className="mt-1.5 text-base lg:text-lg text-slate-600 max-w-4xl leading-relaxed"
          />
        )}
      </div>

      {/* Horizontal Process Steps */}
      <div
        className={`grid grid-cols-1 gap-4 stagger-2 ${
          tl.steps.length === 5 ? 'md:grid-cols-5' : 'md:grid-cols-4'
        }`}
      >
        {tl.steps.map((step, idx) => (
          <DraggableResizableBox
            key={`${step.marker}-${idx}`}
            blockId={`timeline-${idx}`}
            label={`Mốc tiến trình ${idx + 1}`}
            className="h-full"
          >
            <div className="h-full rounded-2xl bg-white border border-[#E2E8F0] shadow-xs overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
              <div
                className={`h-1.5 w-full kpi-bar-fill ${ACCENT_TOP_BAR[step.accent]}`}
                style={{ animationDelay: `${idx * 85}ms` }}
              />
              <div className="p-4 lg:p-5 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className={`font-mono font-bold text-sm tabular-nums ${ACCENT_TEXT[step.accent]}`}>
                      {step.marker}
                    </span>
                    {step.metric && (
                      <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                        <AnimatedNumber value={step.metric} delayMs={idx * 85 + 100} durationMs={540} />
                      </span>
                    )}
                  </div>
                  <EditableText
                    as="h3"
                    styleKey={`tl-title-${idx}`}
                    value={step.title}
                    onCommit={(title) => {
                      const steps = tl.steps.map((s, i) => (i === idx ? { ...s, title } : s));
                      ctx?.onUpdateSlide({ ...slide, timeline: { ...tl, steps } });
                    }}
                    className="font-display font-bold text-base lg:text-lg text-[#061B3A] leading-snug"
                  />
                  <EditableText
                    as="p"
                    styleKey={`tl-sub-${idx}`}
                    value={step.subtitle}
                    onCommit={(subtitle) => {
                      const steps = tl.steps.map((s, i) => (i === idx ? { ...s, subtitle } : s));
                      ctx?.onUpdateSlide({ ...slide, timeline: { ...tl, steps } });
                    }}
                    className="mt-2 text-[15px] text-slate-600 leading-relaxed tabular-nums"
                  />
                </div>
              </div>
            </div>
          </DraggableResizableBox>
        ))}
      </div>

      {/* Team Roster OR Compact FPT Visual Strip + Footer Note */}
      {tl.teamList ? (
        <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs px-5 py-3.5 stagger-3">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <p className="text-xs font-bold text-[#0066B3]">
              Danh sách {tl.teamList.length} thành viên Nhóm 5 · Trường Đại học Văn Lang
            </p>
            <p className="text-[11px] text-slate-500">
              Nhóm trưởng (C): Đặng Anh Thư — Lên kế hoạch, triển khai nhiệm vụ nhóm
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-2 text-sm">
            {tl.teamList.map((member, i) => (
              <div
                key={member.mssv}
                className="flex items-center justify-between gap-2 rounded-lg bg-[#F4F6F9]/80 px-2.5 py-1.5"
              >
                <span className="font-medium text-slate-800 truncate text-[13px]">
                  {i + 1}. {member.name}
                </span>
                <span className="font-mono text-[11px] text-slate-500 tabular-nums shrink-0">
                  {member.mssv}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch stagger-3">
          {slots.length > 0 && (
            <div
              className={`${
                tl.footerNote ? 'lg:col-span-5' : 'lg:col-span-12'
              } grid grid-cols-2 gap-3 h-[116px]`}
            >
              {slots.slice(0, 2).map((slot, idx) => (
                <EditableImageFrame
                  key={slot.id}
                  imageKey={slot.imageKey}
                  customUrl={slot.customUrl ?? customImages[slot.imageKey]}
                  caption={slot.caption}
                  fit={slot.fit}
                  compact
                  onReplaceImage={(k, url) => {
                    onReplaceImage(k, url);
                    updateSlot(idx, { customUrl: url });
                  }}
                  onResetImage={(k) => {
                    onResetImage(k);
                    updateSlot(idx, { customUrl: undefined });
                  }}
                  onChangeFit={(fit) => updateSlot(idx, { fit })}
                  onChangeAssetKey={(imageKey) =>
                    updateSlot(idx, { imageKey, customUrl: undefined })
                  }
                  onRemoveSlot={ctx?.isEditMode ? () => removeSlot(idx) : undefined}
                />
              ))}
            </div>
          )}
          {tl.footerNote && (
            <div
              className={`${
                slots.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'
              } rounded-2xl bg-white border border-[#E2E8F0] shadow-xs px-5 py-3.5 text-[15px] lg:text-[16px] text-slate-700 leading-relaxed tabular-nums flex items-center`}
            >
              <div>
                <span className="font-semibold text-[#0066B3] mr-2">Điểm nhấn phân tích:</span>
                <EditableText
                  as="span"
                  styleKey="tl-footer"
                  value={tl.footerNote}
                  onCommit={(footerNote) =>
                    ctx?.onUpdateSlide({ ...slide, timeline: { ...tl, footerNote } })
                  }
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export const QuoteLayout: React.FC<MediaCapableProps> = ({
  slide,
  customImages,
  onReplaceImage,
  onResetImage,
}) => {
  const ctx = useCanvasEditor();
  const q = slide.quote;
  const { slots, updateSlot, removeSlot } = useVisualStripUpdater(slide);
  if (!q) return null;

  return (
    <div className="h-full flex flex-col justify-between gap-5">
      <div className="stagger-1">
        <EditableText
          as="p"
          styleKey="kicker"
          value={slide.kicker}
          onCommit={(kicker) => ctx?.onUpdateSlide({ ...slide, kicker })}
          className="text-sm font-semibold text-[#0066B3] mb-1"
        />
        <EditableText
          as="h2"
          styleKey="title"
          value={slide.title}
          onCommit={(title) => ctx?.onUpdateSlide({ ...slide, title })}
          className="font-display font-extrabold text-3xl lg:text-[36px] leading-[1.16] text-[#061B3A]"
        />
      </div>

      {/* Editorial Pull Quote + 2-Photo FPT Visual Accent */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-auto stagger-2">
        <DraggableResizableBox
          blockId="quote-statement"
          label="Khối trích dẫn"
          className={slots.length > 0 ? 'lg:col-span-8' : 'lg:col-span-12'}
        >
          <blockquote className="py-6 border-y border-slate-300/80">
            <div className="flex items-start gap-4">
              <QuoteIcon className="w-8 h-8 text-[#F37021] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <EditableText
                  as="p"
                  styleKey="quote-body"
                  value={q.statement}
                  onCommit={(statement) =>
                    ctx?.onUpdateSlide({ ...slide, quote: { ...q, statement } })
                  }
                  className="font-display font-bold text-xl lg:text-[26px] leading-[1.35] text-[#061B3A]"
                />
                <footer className="mt-3 text-sm font-medium text-slate-500">
                  — {q.attribution}
                </footer>
              </div>
            </div>
          </blockquote>
        </DraggableResizableBox>

        {slots.length > 0 && (
          <div className="lg:col-span-4 grid grid-cols-1 gap-3 h-[210px]">
            <EditableImageFrame
              imageKey={slots[0].imageKey}
              customUrl={slots[0].customUrl ?? customImages[slots[0].imageKey]}
              caption={slots[0].caption}
              fit={slots[0].fit}
              compact
              onReplaceImage={(k, url) => {
                onReplaceImage(k, url);
                updateSlot(0, { customUrl: url });
              }}
              onResetImage={(k) => {
                onResetImage(k);
                updateSlot(0, { customUrl: undefined });
              }}
              onChangeFit={(fit) => updateSlot(0, { fit })}
              onChangeAssetKey={(imageKey) =>
                updateSlot(0, { imageKey, customUrl: undefined })
              }
              onRemoveSlot={ctx?.isEditMode ? () => removeSlot(0) : undefined}
            />
          </div>
        )}
      </div>

      {/* 3 Strategic Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 stagger-3">
        {q.pillars.map((pillar, idx) => (
          <DraggableResizableBox
            key={`${pillar.title}-${idx}`}
            blockId={`quote-pillar-${idx}`}
            label={`Trụ cột ${idx + 1}`}
          >
            <div className="h-full rounded-2xl bg-white border border-[#E2E8F0] shadow-xs overflow-hidden">
              <div className={`h-1.5 w-full ${ACCENT_TOP_BAR[pillar.accent]}`} />
              <div className="p-5">
                <EditableText
                  as="h3"
                  styleKey={`qp-t-${idx}`}
                  value={pillar.title}
                  onCommit={(title) => {
                    const pillars = q.pillars.map((p, i) => (i === idx ? { ...p, title } : p));
                    ctx?.onUpdateSlide({ ...slide, quote: { ...q, pillars } });
                  }}
                  className={`font-display font-bold text-lg ${ACCENT_TEXT[pillar.accent]}`}
                />
                <EditableText
                  as="p"
                  styleKey={`qp-d-${idx}`}
                  value={pillar.detail}
                  onCommit={(detail) => {
                    const pillars = q.pillars.map((p, i) => (i === idx ? { ...p, detail } : p));
                    ctx?.onUpdateSlide({ ...slide, quote: { ...q, pillars } });
                  }}
                  className="mt-2 text-[15px] lg:text-[16px] text-slate-600 leading-relaxed tabular-nums"
                />
              </div>
            </div>
          </DraggableResizableBox>
        ))}
      </div>
    </div>
  );
};
