import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import type { ImageAssetKey, SlideData, SlideImageSlot } from '../../types/presentation';
import { getSlideVisualImages } from '../../data/assets';
import { AnimatedChart } from '../AnimatedChart';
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

const ACCENT_BG_ACTIVE = {
  blue: 'bg-[#0066B3] text-white',
  orange: 'bg-[#F37021] text-white',
  green: 'bg-[#0DB14B] text-white',
};

interface InteractiveMediaProps {
  slide: SlideData;
  customImages: Partial<Record<ImageAssetKey, string>>;
  onReplaceImage: (key: ImageAssetKey, dataUrl: string) => void;
  onResetImage: (key: ImageAssetKey) => void;
}

export const InteractiveTabsLayout: React.FC<InteractiveMediaProps> = ({
  slide,
  customImages,
  onReplaceImage,
  onResetImage,
}) => {
  const ctx = useCanvasEditor();
  const tabs = slide.tabs ?? [];
  const [activeId, setActiveId] = useState<string>(tabs[0]?.id ?? '');
  const activeIdx = Math.max(
    0,
    tabs.findIndex((t) => t.id === activeId)
  );
  const activeTab = tabs[activeIdx] ?? tabs[0];

  if (!activeTab) return null;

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
            className="mt-1.5 text-lg text-slate-600 leading-relaxed"
          />
        )}
      </div>

      {/* Functional Segmented Tab Bar */}
      <div
        role="tablist"
        aria-label={slide.title}
        className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-slate-200/75 w-fit stagger-2"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066B3] ${
                isActive
                  ? `${ACCENT_BG_ACTIVE[tab.accent]} shadow-sm`
                  : 'text-slate-700 hover:text-[#061B3A] hover:bg-white/75'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Active Tab Content Panel */}
      <DraggableResizableBox
        blockId="tabs-panel"
        label="Nội dung Tab"
        className="flex-1 min-h-0 stagger-3"
      >
        <div
          key={activeTab.id}
          role="tabpanel"
          className="h-full rounded-2xl bg-white border border-[#E2E8F0] shadow-xs overflow-hidden grid grid-cols-1 lg:grid-cols-12 anim-fade"
        >
          <div
            className={`${
              activeTab.imageKey ? 'lg:col-span-7' : 'lg:col-span-12'
            } p-6 lg:p-7 flex flex-col justify-between`}
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <p className="text-sm font-medium text-slate-500">{activeTab.metricLabel}</p>
                  <p
                    className={`mt-1 font-display font-extrabold text-3xl lg:text-4xl tabular-nums ${ACCENT_TEXT[activeTab.accent]}`}
                  >
                    <AnimatedNumber value={activeTab.metricValue} durationMs={560} />
                  </p>
                </div>
                <span className="text-sm font-semibold text-slate-700">{activeTab.label}</span>
              </div>

              <EditableText
                as="p"
                styleKey={`tab-sum-${activeTab.id}`}
                value={activeTab.summary}
                onCommit={(summary) => {
                  const nextTabs = tabs.map((t, i) => (i === activeIdx ? { ...t, summary } : t));
                  ctx?.onUpdateSlide({ ...slide, tabs: nextTabs });
                }}
                className="mt-4 text-lg font-medium text-[#061B3A] leading-relaxed"
              />
            </div>

            <ul className="mt-4 space-y-2.5">
              {activeTab.bullets.map((bullet, idx) => (
                <li
                  key={`${activeTab.id}-b-${idx}`}
                  className="flex items-start gap-3 text-[16px] lg:text-[17px] text-slate-700 leading-relaxed tabular-nums"
                >
                  <span className={`font-mono font-bold text-sm mt-1 shrink-0 ${ACCENT_TEXT[activeTab.accent]}`}>
                    0{idx + 1}.
                  </span>
                  <EditableText
                    as="span"
                    styleKey={`tab-b-${activeTab.id}-${idx}`}
                    value={bullet}
                    onCommit={(val) => {
                      const nextTabs = tabs.map((t, i) => {
                        if (i !== activeIdx) return t;
                        const bullets = t.bullets.map((b, j) => (j === idx ? val : b));
                        return { ...t, bullets };
                      });
                      ctx?.onUpdateSlide({ ...slide, tabs: nextTabs });
                    }}
                  />
                </li>
              ))}
            </ul>
          </div>

          {activeTab.imageKey && (
            <div className="lg:col-span-5 p-4 bg-[#F4F6F9] border-t lg:border-t-0 lg:border-l border-[#E2E8F0]">
              <EditableImageFrame
                imageKey={activeTab.imageKey}
                customUrl={customImages[activeTab.imageKey]}
                caption={`Minh họa ${activeTab.label} — Nhấp ảnh để thay ảnh thực tế`}
                onReplaceImage={onReplaceImage}
                onResetImage={onResetImage}
                onChangeAssetKey={(imageKey) => {
                  const nextTabs = tabs.map((t, i) => (i === activeIdx ? { ...t, imageKey } : t));
                  ctx?.onUpdateSlide({ ...slide, tabs: nextTabs });
                }}
              />
            </div>
          )}
        </div>
      </DraggableResizableBox>
    </div>
  );
};

export const DataChartLayout: React.FC<InteractiveMediaProps> = ({
  slide,
  customImages,
  onReplaceImage,
  onResetImage,
}) => {
  const ctx = useCanvasEditor();
  const chartData = slide.chart;
  const slots = getSlideVisualImages(slide);
  if (!chartData) return null;

  const updateVisualSlot = (patch: Partial<SlideImageSlot>) => {
    if (!ctx) return;
    const base = slide.visualImages && slide.visualImages.length > 0 ? slide.visualImages : slots;
    if (!base[0]) return;
    const next = base.map((item, i) => (i === 0 ? { ...item, ...patch } : item));
    ctx.onUpdateSlide({ ...slide, visualImages: next });
  };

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
          className="font-display font-extrabold text-3xl lg:text-[35px] leading-[1.16] text-[#061B3A]"
        />
        {slide.subtitle && (
          <EditableText
            as="p"
            styleKey="subtitle"
            value={slide.subtitle}
            onCommit={(subtitle) => ctx?.onUpdateSlide({ ...slide, subtitle })}
            className="mt-1.5 text-base lg:text-lg text-slate-600 leading-relaxed"
          />
        )}
      </div>

      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Interactive Animated Chart */}
        <DraggableResizableBox
          blockId="chart-main"
          label="Biểu đồ chính"
          className="lg:col-span-8 h-full stagger-2"
        >
          <div className="h-full rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-5 flex flex-col justify-center">
            <AnimatedChart
              config={chartData.config}
              isEditMode={Boolean(ctx?.isEditMode)}
              onUpdateConfig={(config) =>
                ctx?.onUpdateSlide({ ...slide, chart: { ...chartData, config } })
              }
            />
          </div>
        </DraggableResizableBox>

        {/* Right: Compact Thematic Photo + 3 Structured Financial Insights */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-3 stagger-3">
          {slots[0] && (
            <div className="h-[88px] shrink-0 hidden xl:block">
              <EditableImageFrame
                imageKey={slots[0].imageKey}
                customUrl={slots[0].customUrl ?? customImages[slots[0].imageKey]}
                caption=""
                fit={slots[0].fit}
                compact
                onReplaceImage={(k, url) => {
                  onReplaceImage(k, url);
                  updateVisualSlot({ customUrl: url });
                }}
                onResetImage={(k) => {
                  onResetImage(k);
                  updateVisualSlot({ customUrl: undefined });
                }}
                onChangeFit={(fit) => updateVisualSlot({ fit })}
                onChangeAssetKey={(imageKey) =>
                  updateVisualSlot({ imageKey, customUrl: undefined })
                }
                onRemoveSlot={
                  ctx?.isEditMode
                    ? () => ctx.onUpdateSlide({ ...slide, hideMediaStrip: true, visualImages: [] })
                    : undefined
                }
              />
            </div>
          )}

          {chartData.insights.map((insight, idx) => (
            <DraggableResizableBox
              key={`${insight.label}-${idx}`}
              blockId={`chart-insight-${idx}`}
              label={`Thẻ nhận định ${idx + 1}`}
              className="flex-1"
            >
              <div className="h-full rounded-2xl bg-white border border-[#E2E8F0] shadow-xs overflow-hidden flex flex-col justify-center transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
                <div
                  className={`h-1 w-full kpi-bar-fill ${ACCENT_TOP_BAR[insight.accent]}`}
                  style={{ animationDelay: `${idx * 100 + 140}ms` }}
                />
                <div className="p-3.5 lg:p-4">
                  <EditableText
                    as="p"
                    styleKey={`ins-l-${idx}`}
                    value={insight.label}
                    onCommit={(label) => {
                      const insights = chartData.insights.map((ins, i) =>
                        i === idx ? { ...ins, label } : ins
                      );
                      ctx?.onUpdateSlide({ ...slide, chart: { ...chartData, insights } });
                    }}
                    className="text-xs font-semibold text-slate-500"
                  />
                  <div
                    className={`mt-0.5 font-display font-extrabold text-xl lg:text-2xl tabular-nums ${ACCENT_TEXT[insight.accent]}`}
                  >
                    {ctx?.isEditMode ? (
                      <EditableText
                        as="span"
                        styleKey={`ins-v-${idx}`}
                        value={insight.value}
                        onCommit={(value) => {
                          const insights = chartData.insights.map((ins, i) =>
                            i === idx ? { ...ins, value } : ins
                          );
                          ctx?.onUpdateSlide({ ...slide, chart: { ...chartData, insights } });
                        }}
                      />
                    ) : (
                      <AnimatedNumber value={insight.value} delayMs={idx * 100 + 120} />
                    )}
                  </div>
                  <EditableText
                    as="p"
                    styleKey={`ins-t-${idx}`}
                    value={insight.text}
                    onCommit={(text) => {
                      const insights = chartData.insights.map((ins, i) =>
                        i === idx ? { ...ins, text } : ins
                      );
                      ctx?.onUpdateSlide({ ...slide, chart: { ...chartData, insights } });
                    }}
                    className="mt-1 text-[14px] lg:text-[15px] text-slate-600 leading-snug tabular-nums"
                  />
                </div>
              </div>
            </DraggableResizableBox>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ComparisonGridLayout: React.FC<InteractiveMediaProps> = ({
  slide,
  customImages,
  onReplaceImage,
  onResetImage,
}) => {
  const ctx = useCanvasEditor();
  const comp = slide.comparison;
  const slots = getSlideVisualImages(slide);
  if (!comp) return null;

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      <div className="flex items-start justify-between gap-6 stagger-1">
        <div className="min-w-0 flex-1">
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
            className="font-display font-extrabold text-3xl lg:text-[34px] leading-[1.16] text-[#061B3A]"
          />
          {slide.subtitle && (
            <EditableText
              as="p"
              styleKey="subtitle"
              value={slide.subtitle}
              onCommit={(subtitle) => ctx?.onUpdateSlide({ ...slide, subtitle })}
              className="mt-1.5 text-base lg:text-lg text-slate-600 leading-relaxed"
            />
          )}
        </div>
        {slots[0] && (
          <div className="hidden xl:block w-[220px] h-[94px] shrink-0">
            <EditableImageFrame
              imageKey={slots[0].imageKey}
              customUrl={slots[0].customUrl ?? customImages[slots[0].imageKey]}
              caption=""
              fit={slots[0].fit}
              compact
              onReplaceImage={onReplaceImage}
              onResetImage={onResetImage}
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 flex-1 stagger-2">
        {comp.columns.map((col, colIdx) => (
          <DraggableResizableBox
            key={`${col.heading}-${colIdx}`}
            blockId={`comp-col-${colIdx}`}
            label={`Cột so sánh ${colIdx + 1}`}
            className="h-full"
          >
            <div className="h-full rounded-2xl bg-white border border-[#E2E8F0] shadow-xs overflow-hidden flex flex-col">
              <div
                className={`h-1.5 w-full kpi-bar-fill ${ACCENT_TOP_BAR[col.accent]}`}
                style={{ animationDelay: `${colIdx * 110}ms` }}
              />
              <div className="px-6 pt-4 pb-3 border-b border-slate-100">
                <EditableText
                  as="h3"
                  styleKey={`comp-h-${colIdx}`}
                  value={col.heading}
                  onCommit={(heading) => {
                    const columns = comp.columns.map((c, i) =>
                      i === colIdx ? { ...c, heading } : c
                    );
                    ctx?.onUpdateSlide({ ...slide, comparison: { ...comp, columns } });
                  }}
                  className={`font-display font-bold text-xl ${ACCENT_TEXT[col.accent]}`}
                />
                {col.subheading && (
                  <p className="text-sm text-slate-500 mt-0.5">{col.subheading}</p>
                )}
              </div>
              <div className="divide-y divide-slate-100 px-6 flex-1 flex flex-col justify-around">
                {col.rows.map((row, rowIdx) => (
                  <div key={`${row.label}-${rowIdx}`} className="py-2.5 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-semibold text-[15px] lg:text-[16px] text-slate-800 leading-snug">
                        {row.label}
                      </p>
                      {row.note && (
                        <p className="text-sm text-slate-500 mt-0.5 leading-snug tabular-nums">
                          {row.note}
                        </p>
                      )}
                    </div>
                    <span
                      className={`font-mono font-bold text-base lg:text-lg tabular-nums shrink-0 ${ACCENT_TEXT[col.accent]}`}
                    >
                      <AnimatedNumber value={row.value} delayMs={rowIdx * 65 + colIdx * 90} durationMs={560} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </DraggableResizableBox>
        ))}
      </div>

      <div className="rounded-2xl bg-[#061B3A] text-white px-6 py-3.5 text-[16px] leading-relaxed stagger-3">
        <span className="font-semibold text-[#FF9859] mr-2">Hàm ý quản trị:</span>
        <EditableText
          as="span"
          styleKey="comp-takeaway"
          value={comp.keyTakeaway}
          onCommit={(keyTakeaway) =>
            ctx?.onUpdateSlide({ ...slide, comparison: { ...comp, keyTakeaway } })
          }
        />
      </div>
    </div>
  );
};

export const EcosystemMatrixLayout: React.FC<InteractiveMediaProps> = ({
  slide,
  customImages,
  onReplaceImage,
  onResetImage,
}) => {
  const ctx = useCanvasEditor();
  const mat = slide.matrix;
  const slots = getSlideVisualImages(slide);
  if (!mat) return null;

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      <div className="flex items-start justify-between gap-6 stagger-1">
        <div className="min-w-0 flex-1">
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
            className="font-display font-extrabold text-3xl lg:text-[34px] leading-[1.16] text-[#061B3A]"
          />
          {slide.subtitle && (
            <EditableText
              as="p"
              styleKey="subtitle"
              value={slide.subtitle}
              onCommit={(subtitle) => ctx?.onUpdateSlide({ ...slide, subtitle })}
              className="mt-1.5 text-base lg:text-lg text-slate-600 leading-relaxed"
            />
          )}
        </div>
        {slots[0] && (
          <div className="hidden xl:block w-[220px] h-[94px] shrink-0">
            <EditableImageFrame
              imageKey={slots[0].imageKey}
              customUrl={slots[0].customUrl ?? customImages[slots[0].imageKey]}
              caption=""
              fit={slots[0].fit}
              compact
              onReplaceImage={onReplaceImage}
              onResetImage={onResetImage}
            />
          </div>
        )}
      </div>

      {/* Crisp Matrix Table */}
      <DraggableResizableBox blockId="matrix-table" label="Bảng ma trận" className="stagger-2">
        <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#061B3A] text-white">
                {mat.table.headers.map((header) => (
                  <th
                    key={header}
                    className="px-4 py-2.5 text-sm font-semibold tracking-wide whitespace-nowrap"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80 text-[14px] lg:text-[15px]">
              {mat.table.rows.map((row, rowIdx) => (
                <tr
                  key={`${row[0]}-${rowIdx}`}
                  className={rowIdx % 2 === 0 ? 'bg-white' : 'bg-[#F4F6F9]/75'}
                >
                  {row.map((cell, colIdx) => (
                    <td
                      key={`${rowIdx}-${colIdx}`}
                      className={`px-4 py-2 align-top leading-snug tabular-nums ${
                        colIdx === 0
                          ? 'font-bold text-[#0066B3] whitespace-nowrap'
                          : 'text-slate-700'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DraggableResizableBox>

      {/* Strategic Summary Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 stagger-3">
        {mat.summaryPoints.map((point, idx) => (
          <div
            key={`${point}-${idx}`}
            className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs px-4 py-3 text-[14px] lg:text-[15px] text-slate-700 leading-snug tabular-nums"
          >
            <span className="font-mono font-bold text-[#F37021] mr-1.5">0{idx + 1}.</span>
            {point}
          </div>
        ))}
      </div>
    </div>
  );
};

export const AudienceQuizLayout: React.FC<{ slide: SlideData }> = ({ slide }) => {
  const ctx = useCanvasEditor();
  const quiz = slide.quiz;
  const [selectedId, setSelectedId] = useState<string | null>(null);
  if (!quiz) return null;

  const isAnswered = selectedId !== null;
  const selectedOption = quiz.options.find((o) => o.id === selectedId);
  const totalVotes =
    quiz.options.reduce((sum, o) => sum + o.simulatedVotes, 0) + (isAnswered ? 1 : 0);

  return (
    <div className="min-h-full flex flex-col justify-start gap-4 pb-2">
      <div className="flex flex-wrap items-start justify-between gap-4 stagger-1">
        <div className="max-w-4xl">
          <p className="text-sm font-semibold text-[#F37021] mb-1 flex items-center gap-2">
            <HelpCircle className="w-4 h-4" />
            <span>{slide.kicker}</span>
          </p>
          <EditableText
            as="h2"
            styleKey="title"
            value={slide.title}
            onCommit={(title) => ctx?.onUpdateSlide({ ...slide, title })}
            className="font-display font-extrabold text-2xl lg:text-[34px] leading-[1.18] text-[#061B3A]"
          />
        </div>

        {isAnswered && (
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            Làm lại câu hỏi
          </button>
        )}
      </div>

      {/* Question Prompt */}
      <div className="rounded-2xl bg-[#061B3A] text-white px-6 py-5 stagger-2">
        <EditableText
          as="p"
          styleKey="quiz-prompt"
          value={quiz.prompt}
          onCommit={(prompt) => ctx?.onUpdateSlide({ ...slide, quiz: { ...quiz, prompt } })}
          className="font-display font-bold text-lg lg:text-[22px] leading-snug"
        />
        <p className="mt-1.5 text-sm text-white/75">{quiz.context}</p>
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 stagger-3">
        {quiz.options.map((opt) => {
          const isSelected = selectedId === opt.id;
          const votes = opt.simulatedVotes + (isSelected ? 1 : 0);
          const pct = Math.round((votes / totalVotes) * 100);

          let borderClass = 'border-[#E2E8F0] hover:border-[#0066B3] bg-white shadow-xs';
          if (isAnswered) {
            if (opt.isCorrect) {
              borderClass = 'border-[#0DB14B] bg-[#0DB14B]/[0.07]';
            } else if (isSelected && !opt.isCorrect) {
              borderClass = 'border-[#F37021] bg-[#F37021]/[0.07]';
            } else {
              borderClass = 'border-[#E2E8F0] bg-slate-50/70 opacity-75';
            }
          }

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSelectedId(opt.id)}
              aria-pressed={isSelected}
              className={`text-left rounded-2xl border-2 p-4 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066B3] ${borderClass}`}
            >
              <div className="flex items-start justify-between gap-3">
                <p className="font-semibold text-[16px] lg:text-[17px] text-[#061B3A] leading-snug">
                  {opt.label}
                </p>
                {isAnswered && opt.isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-[#0DB14B] shrink-0 mt-0.5" />
                )}
                {isAnswered && isSelected && !opt.isCorrect && (
                  <XCircle className="w-5 h-5 text-[#F37021] shrink-0 mt-0.5" />
                )}
              </div>

              <p className="mt-1 text-sm text-slate-600 leading-snug">{opt.detail}</p>

              {isAnswered && (
                <div className="mt-2.5">
                  <div className="flex items-center justify-between text-xs font-mono font-semibold text-slate-600 tabular-nums mb-1">
                    <span>Tỷ lệ bình chọn tham khảo</span>
                    <span>{pct}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        opt.isCorrect ? 'bg-[#0DB14B]' : 'bg-[#0066B3]/60'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Explanation Banner */}
      {isAnswered && (
        <div
          className={`rounded-2xl border px-5 py-3.5 text-[16px] leading-relaxed tabular-nums ${
            selectedOption?.isCorrect
              ? 'bg-[#0DB14B]/10 border-[#0DB14B]/40 text-[#061B3A]'
              : 'bg-[#F37021]/10 border-[#F37021]/40 text-[#061B3A]'
          }`}
        >
          <span className="font-bold mr-2">
            {selectedOption?.isCorrect ? 'Chính xác!' : 'Góc nhìn chuẩn xác:'}
          </span>
          {quiz.explanation}
        </div>
      )}
    </div>
  );
};
