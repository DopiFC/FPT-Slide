import React, { useEffect, useRef, useState } from 'react';
import {
  Download,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { ChartKind, SlideData, SlideTheme } from '../types/presentation';
import { parseDeckOverridesJson } from '../utils/presentation';

interface SlideEditorDrawerProps {
  isOpen: boolean;
  slide: SlideData;
  slideIndex?: number;
  totalSlides?: number;
  isCustomized: boolean;
  editedCount: number;
  allOverrides: Record<number, SlideData>;
  onUpdateSlide: (updated: SlideData) => void;
  onResetSlide: (slideId: number) => void;
  onResetAll: () => void;
  onImportOverrides: (overrides: Record<number, SlideData>) => void;
  onReportActivity?: (fieldKey: string | null, customLabel?: string) => void;
  onClose: () => void;
}

type EditorTab = 'general' | 'content' | 'notes';

const INPUT_CLASS =
  'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-[#0066B3] focus:outline-none focus:ring-2 focus:ring-[#0066B3]/15';

const LABEL_CLASS = 'block text-xs font-semibold text-slate-600 mb-1';

export const SlideEditorDrawer: React.FC<SlideEditorDrawerProps> = ({
  isOpen,
  slide,
  slideIndex,
  totalSlides = 50,
  isCustomized,
  editedCount,
  allOverrides,
  onUpdateSlide,
  onResetSlide,
  onResetAll,
  onImportOverrides,
  onReportActivity,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<EditorTab>('content');
  const [selectedTabItemIdx, setSelectedTabItemIdx] = useState<number>(0);
  const [confirmResetAll, setConfirmResetAll] = useState<boolean>(false);
  const [importMessage, setImportMessage] = useState<string | null>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setSelectedTabItemIdx(0);
    setConfirmResetAll(false);
    setImportMessage(null);
  }, [slide.id]);

  useEffect(() => {
    if (!onReportActivity) return;
    if (!isOpen) {
      onReportActivity(null);
      return;
    }
    if (activeTab === 'notes') {
      onReportActivity('drawer:notes', 'Đang sửa Ghi chú diễn giả');
    } else if (activeTab === 'general') {
      onReportActivity('drawer:general', 'Đang sửa Tiêu đề & Giao diện');
    } else if (slide.layout === 'data-chart') {
      onReportActivity('drawer:chart', 'Đang chỉnh Biểu đồ & Số liệu');
    } else if (slide.layout === 'ecosystem-matrix' || slide.layout === 'comparison-grid') {
      onReportActivity('drawer:table', 'Đang chỉnh Bảng dữ liệu');
    } else {
      onReportActivity('drawer:content', 'Đang chỉnh Số liệu chi tiết');
    }
  }, [isOpen, activeTab, slide.layout, onReportActivity]);

  if (!isOpen) return null;

  const updateField = <K extends keyof SlideData>(key: K, value: SlideData[K]) => {
    onUpdateSlide({ ...slide, [key]: value });
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(allOverrides, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'fpt-presentation-edits.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const parsed = parseDeckOverridesJson(reader.result);
      if (!parsed) {
        setImportMessage('File JSON không hợp lệ. Vui lòng chọn đúng file đã xuất từ bài trình chiếu.');
        return;
      }
      onImportOverrides(parsed);
      const count = Object.keys(parsed).length;
      setImportMessage(`Đã nhập thành công chỉnh sửa cho ${count} slide.`);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <aside
      aria-label="Trình chỉnh sửa nội dung slide"
      data-testid="slide-editor-drawer"
      className="fixed lg:static inset-y-0 right-0 z-40 w-full max-w-md lg:w-[410px] lg:shrink-0 bg-white text-slate-900 border-l border-slate-200 flex flex-col shadow-2xl lg:shadow-none"
    >
      {/* Header */}
      <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Pencil className="w-4 h-4 text-[#F37021] shrink-0" />
            <h2 className="font-display font-bold text-sm text-[#061B3A] truncate">
              Sửa Slide {slideIndex !== undefined ? slideIndex + 1 : slide.id} / {totalSlides}
            </h2>
            {isCustomized && (
              <span className="text-[11px] font-semibold text-[#0DB14B] whitespace-nowrap">
                · Đã tùy chỉnh
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-0.5 truncate">
            Thay đổi hiển thị trực tiếp và tự lưu trình duyệt
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng trình chỉnh sửa slide"
          className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200/70 hover:text-slate-800 transition-colors cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Editor Sub-tabs */}
      <div className="px-4 py-2 border-b border-slate-200 bg-white flex items-center gap-1">
        {(
          [
            { id: 'content', label: 'Dữ liệu & Nội dung' },
            { id: 'general', label: 'Tiêu đề & Giao diện' },
            { id: 'notes', label: 'Ghi chú & Sao lưu' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[#0066B3] text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Scrollable Editor Body */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        {activeTab === 'general' && (
          <>
            <div>
              <label htmlFor="editor-kicker" className={LABEL_CLASS}>
                Nhãn mục (Kicker)
              </label>
              <input
                id="editor-kicker"
                type="text"
                value={slide.kicker}
                onChange={(e) => updateField('kicker', e.target.value)}
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label htmlFor="editor-title" className={LABEL_CLASS}>
                Tiêu đề chính Slide
              </label>
              <textarea
                id="editor-title"
                rows={3}
                value={slide.title}
                onChange={(e) => updateField('title', e.target.value)}
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label htmlFor="editor-subtitle" className={LABEL_CLASS}>
                Mô tả phụ (Subtitle)
              </label>
              <textarea
                id="editor-subtitle"
                rows={3}
                value={slide.subtitle ?? ''}
                onChange={(e) => updateField('subtitle', e.target.value)}
                className={INPUT_CLASS}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="editor-duration" className={LABEL_CLASS}>
                  Thời lượng (phút)
                </label>
                <input
                  id="editor-duration"
                  type="number"
                  min={0.5}
                  max={15}
                  step={0.5}
                  value={slide.durationMinutes}
                  onChange={(e) => {
                    const parsed = Number.parseFloat(e.target.value);
                    if (Number.isFinite(parsed) && parsed > 0) {
                      updateField('durationMinutes', parsed);
                    }
                  }}
                  className={`${INPUT_CLASS} font-mono tabular-nums`}
                />
              </div>

              <div>
                <label htmlFor="editor-theme" className={LABEL_CLASS}>
                  Nền Slide
                </label>
                <select
                  id="editor-theme"
                  value={slide.theme}
                  onChange={(e) => updateField('theme', e.target.value as SlideTheme)}
                  className={INPUT_CLASS}
                >
                  <option value="light">Trắng (#FFFFFF)</option>
                  <option value="muted">Xám sáng (#F1F2F2)</option>
                  <option value="dark">Xanh đậm (#061B3A)</option>
                </select>
              </div>
            </div>
          </>
        )}

        {activeTab === 'content' && (
          <div className="space-y-4">
            {/* Quick title shortcut at top of content tab */}
            <div>
              <label htmlFor="editor-quick-title" className={LABEL_CLASS}>
                Tiêu đề Slide (sửa nhanh)
              </label>
              <input
                id="editor-quick-title"
                type="text"
                value={slide.title}
                onChange={(e) => updateField('title', e.target.value)}
                className={INPUT_CLASS}
              />
            </div>

            {/* COVER */}
            {slide.layout === 'cover' && slide.coverMeta && (
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <p className="text-xs font-bold text-[#0066B3]">Thông tin Trang bìa</p>
                {(
                  [
                    ['university', 'Trường / Tổ chức'],
                    ['course', 'Môn học / Chủ đề'],
                    ['courseCode', 'Mã lớp / Mã báo cáo'],
                    ['instructor', 'Giảng viên hướng dẫn'],
                    ['group', 'Nhóm thực hiện'],
                    ['date', 'Thời gian'],
                    ['ticker', 'Mã chứng khoán'],
                  ] as const
                ).map(([field, label]) => (
                  <div key={field}>
                    <label className={LABEL_CLASS}>{label}</label>
                    <input
                      type="text"
                      value={slide.coverMeta?.[field] ?? ''}
                      onChange={(e) =>
                        updateField('coverMeta', {
                          ...slide.coverMeta!,
                          [field]: e.target.value,
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* SECTION DIVIDER */}
            {slide.layout === 'section-divider' && slide.sectionMeta && (
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <p className="text-xs font-bold text-[#0066B3]">Nội dung Chương</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={LABEL_CLASS}>Số chương</label>
                    <input
                      type="text"
                      value={slide.sectionMeta.chapterIndex}
                      onChange={(e) =>
                        updateField('sectionMeta', {
                          ...slide.sectionMeta!,
                          chapterIndex: e.target.value,
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Dự kiến (phút)</label>
                    <input
                      type="number"
                      min={1}
                      value={slide.sectionMeta.estimatedMinutes}
                      onChange={(e) => {
                        const v = Number.parseFloat(e.target.value);
                        if (Number.isFinite(v) && v > 0) {
                          updateField('sectionMeta', {
                            ...slide.sectionMeta!,
                            estimatedMinutes: v,
                          });
                        }
                      }}
                      className={`${INPUT_CLASS} font-mono`}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className={LABEL_CLASS}>Các mục chính trong chương</label>
                  {slide.sectionMeta.topics.map((topic, idx) => (
                    <input
                      key={idx}
                      type="text"
                      value={topic}
                      onChange={(e) => {
                        const next = [...slide.sectionMeta!.topics];
                        next[idx] = e.target.value;
                        updateField('sectionMeta', { ...slide.sectionMeta!, topics: next });
                      }}
                      className={INPUT_CLASS}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* BIG KPI */}
            {slide.layout === 'big-kpi' && slide.kpis && (
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <p className="text-xs font-bold text-[#0066B3]">Các thẻ chỉ số KPI</p>
                {slide.kpis.map((kpi, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2"
                  >
                    <p className="text-[11px] font-bold text-slate-500">Thẻ KPI #{idx + 1}</p>
                    <input
                      type="text"
                      aria-label={`Nhãn KPI ${idx + 1}`}
                      value={kpi.label}
                      placeholder="Tên chỉ số"
                      onChange={(e) => {
                        const next = slide.kpis!.map((k, i) =>
                          i === idx ? { ...k, label: e.target.value } : k
                        );
                        updateField('kpis', next);
                      }}
                      className={INPUT_CLASS}
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        aria-label={`Giá trị KPI ${idx + 1}`}
                        value={kpi.value}
                        placeholder="Số liệu chính"
                        onChange={(e) => {
                          const next = slide.kpis!.map((k, i) =>
                            i === idx ? { ...k, value: e.target.value } : k
                          );
                          updateField('kpis', next);
                        }}
                        className={`${INPUT_CLASS} font-mono font-semibold`}
                      />
                      <input
                        type="text"
                        aria-label={`Biến động KPI ${idx + 1}`}
                        value={kpi.delta ?? ''}
                        placeholder="Biến động / YoY"
                        onChange={(e) => {
                          const next = slide.kpis!.map((k, i) =>
                            i === idx ? { ...k, delta: e.target.value } : k
                          );
                          updateField('kpis', next);
                        }}
                        className={`${INPUT_CLASS} font-mono`}
                      />
                    </div>
                    <textarea
                      rows={2}
                      aria-label={`Diễn giải KPI ${idx + 1}`}
                      value={kpi.detail}
                      onChange={(e) => {
                        const next = slide.kpis!.map((k, i) =>
                          i === idx ? { ...k, detail: e.target.value } : k
                        );
                        updateField('kpis', next);
                      }}
                      className={INPUT_CLASS}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* SPLIT IMAGE */}
            {slide.layout === 'split-image' && slide.splitMedia && (
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <p className="text-xs font-bold text-[#0066B3]">Nội dung phân tích & Hình ảnh</p>
                <div>
                  <label className={LABEL_CLASS}>Chú thích ảnh</label>
                  <input
                    type="text"
                    value={slide.splitMedia.imageCaption}
                    onChange={(e) =>
                      updateField('splitMedia', {
                        ...slide.splitMedia!,
                        imageCaption: e.target.value,
                      })
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                {slide.splitMedia.bullets.map((b, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2"
                  >
                    <p className="text-[11px] font-bold text-slate-500">Ý chính 0{idx + 1}</p>
                    <input
                      type="text"
                      value={b.heading}
                      onChange={(e) => {
                        const bullets = slide.splitMedia!.bullets.map((item, i) =>
                          i === idx ? { ...item, heading: e.target.value } : item
                        );
                        updateField('splitMedia', { ...slide.splitMedia!, bullets });
                      }}
                      className={INPUT_CLASS}
                    />
                    <textarea
                      rows={2}
                      value={b.text}
                      onChange={(e) => {
                        const bullets = slide.splitMedia!.bullets.map((item, i) =>
                          i === idx ? { ...item, text: e.target.value } : item
                        );
                        updateField('splitMedia', { ...slide.splitMedia!, bullets });
                      }}
                      className={INPUT_CLASS}
                    />
                  </div>
                ))}
                {slide.splitMedia.callout && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2">
                    <p className="text-[11px] font-bold text-slate-500">Thanh điểm nhấn dưới cùng</p>
                    <input
                      type="text"
                      value={slide.splitMedia.callout.label}
                      onChange={(e) =>
                        updateField('splitMedia', {
                          ...slide.splitMedia!,
                          callout: { ...slide.splitMedia!.callout!, label: e.target.value },
                        })
                      }
                      className={INPUT_CLASS}
                    />
                    <input
                      type="text"
                      value={slide.splitMedia.callout.value}
                      onChange={(e) =>
                        updateField('splitMedia', {
                          ...slide.splitMedia!,
                          callout: { ...slide.splitMedia!.callout!, value: e.target.value },
                        })
                      }
                      className={`${INPUT_CLASS} font-mono font-semibold`}
                    />
                  </div>
                )}
              </div>
            )}

            {/* INTERACTIVE TABS */}
            {slide.layout === 'interactive-tabs' && slide.tabs && slide.tabs.length > 0 && (
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <p className="text-xs font-bold text-[#0066B3]">Chỉnh sửa từng Tab tương tác</p>
                <div className="flex flex-wrap gap-1.5">
                  {slide.tabs.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTabItemIdx(idx)}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                        selectedTabItemIdx === idx
                          ? 'bg-[#F37021] text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
                {(() => {
                  const tab = slide.tabs[selectedTabItemIdx] ?? slide.tabs[0];
                  const tIdx = slide.tabs[selectedTabItemIdx] ? selectedTabItemIdx : 0;
                  const updateTab = (patch: Partial<typeof tab>) => {
                    const nextTabs = slide.tabs!.map((item, i) =>
                      i === tIdx ? { ...item, ...patch } : item
                    );
                    updateField('tabs', nextTabs);
                  };
                  return (
                    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2.5">
                      <div>
                        <label className={LABEL_CLASS}>Tên Tab</label>
                        <input
                          type="text"
                          value={tab.label}
                          onChange={(e) => updateTab({ label: e.target.value })}
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className={LABEL_CLASS}>Nhãn số liệu</label>
                          <input
                            type="text"
                            value={tab.metricLabel}
                            onChange={(e) => updateTab({ metricLabel: e.target.value })}
                            className={INPUT_CLASS}
                          />
                        </div>
                        <div>
                          <label className={LABEL_CLASS}>Số liệu chính</label>
                          <input
                            type="text"
                            value={tab.metricValue}
                            onChange={(e) => updateTab({ metricValue: e.target.value })}
                            className={`${INPUT_CLASS} font-mono font-semibold`}
                          />
                        </div>
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>Tóm tắt</label>
                        <textarea
                          rows={2}
                          value={tab.summary}
                          onChange={(e) => updateTab({ summary: e.target.value })}
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className={LABEL_CLASS}>Các ý chi tiết</label>
                        {tab.bullets.map((bullet, bIdx) => (
                          <textarea
                            key={bIdx}
                            rows={2}
                            value={bullet}
                            onChange={(e) => {
                              const bullets = tab.bullets.map((b, i) =>
                                i === bIdx ? e.target.value : b
                              );
                              updateTab({ bullets });
                            }}
                            className={INPUT_CLASS}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* PROCESS TIMELINE */}
            {slide.layout === 'process-timeline' && slide.timeline && (
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <p className="text-xs font-bold text-[#0066B3]">Các mốc tiến trình</p>
                {slide.timeline.steps.map((step, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2"
                  >
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={step.marker}
                        placeholder="Mốc"
                        onChange={(e) => {
                          const steps = slide.timeline!.steps.map((s, i) =>
                            i === idx ? { ...s, marker: e.target.value } : s
                          );
                          updateField('timeline', { ...slide.timeline!, steps });
                        }}
                        className={`${INPUT_CLASS} font-mono`}
                      />
                      <input
                        type="text"
                        value={step.metric ?? ''}
                        placeholder="Chỉ số phụ"
                        onChange={(e) => {
                          const steps = slide.timeline!.steps.map((s, i) =>
                            i === idx ? { ...s, metric: e.target.value } : s
                          );
                          updateField('timeline', { ...slide.timeline!, steps });
                        }}
                        className={`${INPUT_CLASS} font-mono`}
                      />
                    </div>
                    <input
                      type="text"
                      value={step.title}
                      onChange={(e) => {
                        const steps = slide.timeline!.steps.map((s, i) =>
                          i === idx ? { ...s, title: e.target.value } : s
                        );
                        updateField('timeline', { ...slide.timeline!, steps });
                      }}
                      className={INPUT_CLASS}
                    />
                    <textarea
                      rows={2}
                      value={step.subtitle}
                      onChange={(e) => {
                        const steps = slide.timeline!.steps.map((s, i) =>
                          i === idx ? { ...s, subtitle: e.target.value } : s
                        );
                        updateField('timeline', { ...slide.timeline!, steps });
                      }}
                      className={INPUT_CLASS}
                    />
                  </div>
                ))}
                {slide.timeline.footerNote !== undefined && (
                  <div>
                    <label className={LABEL_CLASS}>Ghi chú tổng kết cuối slide</label>
                    <textarea
                      rows={2}
                      value={slide.timeline.footerNote}
                      onChange={(e) =>
                        updateField('timeline', {
                          ...slide.timeline!,
                          footerNote: e.target.value,
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                )}
              </div>
            )}

            {/* DATA CHART */}
            {slide.layout === 'data-chart' && slide.chart && (
              <div className="space-y-4 pt-2 border-t border-slate-100">
                <p className="text-xs font-bold text-[#0066B3]">
                  Dữ liệu Biểu đồ (cập nhật trực tiếp)
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className={LABEL_CLASS}>Loại biểu đồ</label>
                    <select
                      value={slide.chart.config.kind}
                      onChange={(e) =>
                        updateField('chart', {
                          ...slide.chart!,
                          config: {
                            ...slide.chart!.config,
                            kind: e.target.value as ChartKind,
                          },
                        })
                      }
                      className={INPUT_CLASS}
                    >
                      <option value="grouped-bar">Cột nhóm</option>
                      <option value="stacked-bar">Cột chồng</option>
                      <option value="line">Đường xu hướng</option>
                      <option value="donut">Tròn Donut</option>
                      <option value="horizontal-bar">Cột ngang</option>
                      <option value="waterfall">Thác nước</option>
                    </select>
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Đơn vị trục Y</label>
                    <input
                      type="text"
                      value={slide.chart.config.yAxisUnit}
                      onChange={(e) =>
                        updateField('chart', {
                          ...slide.chart!,
                          config: { ...slide.chart!.config, yAxisUnit: e.target.value },
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                {/* Labels */}
                <div>
                  <label className={LABEL_CLASS}>Nhãn trục X ({slide.chart.config.labels.length} điểm)</label>
                  <div className="grid grid-cols-2 gap-2">
                    {slide.chart.config.labels.map((lbl, idx) => (
                      <input
                        key={idx}
                        type="text"
                        aria-label={`Nhãn cột ${idx + 1}`}
                        value={lbl}
                        onChange={(e) => {
                          const labels = slide.chart!.config.labels.map((l, i) =>
                            i === idx ? e.target.value : l
                          );
                          updateField('chart', {
                            ...slide.chart!,
                            config: { ...slide.chart!.config, labels },
                          });
                        }}
                        className={INPUT_CLASS}
                      />
                    ))}
                  </div>
                </div>

                {/* Numeric Series Values */}
                {slide.chart.config.series.map((s, sIdx) => (
                  <div
                    key={sIdx}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2.5"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-[3px] shrink-0"
                        style={{ backgroundColor: s.color }}
                      />
                      <input
                        type="text"
                        aria-label={`Tên chuỗi ${sIdx + 1}`}
                        value={s.name}
                        onChange={(e) => {
                          const series = slide.chart!.config.series.map((item, i) =>
                            i === sIdx ? { ...item, name: e.target.value } : item
                          );
                          updateField('chart', {
                            ...slide.chart!,
                            config: { ...slide.chart!.config, series },
                          });
                        }}
                        className={`${INPUT_CLASS} font-semibold`}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {s.values.map((val, vIdx) => (
                        <div key={vIdx}>
                          <label className="block text-[11px] text-slate-500 mb-0.5 truncate">
                            {slide.chart!.config.labels[vIdx] ?? `Điểm ${vIdx + 1}`}
                          </label>
                          <input
                            type="number"
                            step="any"
                            aria-label={`${s.name} - ${slide.chart!.config.labels[vIdx] ?? vIdx + 1}`}
                            value={val}
                            onChange={(e) => {
                              const parsed = Number.parseFloat(e.target.value);
                              if (!Number.isFinite(parsed)) return;
                              const series = slide.chart!.config.series.map((item, i) => {
                                if (i !== sIdx) return item;
                                const values = item.values.map((v, j) =>
                                  j === vIdx ? parsed : v
                                );
                                return { ...item, values };
                              });
                              updateField('chart', {
                                ...slide.chart!,
                                config: { ...slide.chart!.config, series },
                              });
                            }}
                            className={`${INPUT_CLASS} font-mono tabular-nums`}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Footnote */}
                <div>
                  <label className={LABEL_CLASS}>Nguồn / Ghi chú chân biểu đồ</label>
                  <textarea
                    rows={2}
                    value={slide.chart.config.footnote ?? ''}
                    onChange={(e) =>
                      updateField('chart', {
                        ...slide.chart!,
                        config: { ...slide.chart!.config, footnote: e.target.value },
                      })
                    }
                    className={INPUT_CLASS}
                  />
                </div>

                {/* Right-side Insights */}
                <div className="space-y-2.5">
                  <p className="text-xs font-bold text-[#0066B3]">3 Thẻ nhận định bên phải</p>
                  {slide.chart.insights.map((ins, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2"
                    >
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={ins.label}
                          onChange={(e) => {
                            const insights = slide.chart!.insights.map((item, i) =>
                              i === idx ? { ...item, label: e.target.value } : item
                            );
                            updateField('chart', { ...slide.chart!, insights });
                          }}
                          className={INPUT_CLASS}
                        />
                        <input
                          type="text"
                          value={ins.value}
                          onChange={(e) => {
                            const insights = slide.chart!.insights.map((item, i) =>
                              i === idx ? { ...item, value: e.target.value } : item
                            );
                            updateField('chart', { ...slide.chart!, insights });
                          }}
                          className={`${INPUT_CLASS} font-mono font-semibold`}
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={ins.text}
                        onChange={(e) => {
                          const insights = slide.chart!.insights.map((item, i) =>
                            i === idx ? { ...item, text: e.target.value } : item
                          );
                          updateField('chart', { ...slide.chart!, insights });
                        }}
                        className={INPUT_CLASS}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* COMPARISON GRID */}
            {slide.layout === 'comparison-grid' && slide.comparison && (
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <p className="text-xs font-bold text-[#0066B3]">Bảng so sánh 2 cột</p>
                {slide.comparison.columns.map((col, cIdx) => (
                  <div
                    key={cIdx}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2"
                  >
                    <input
                      type="text"
                      value={col.heading}
                      onChange={(e) => {
                        const columns = slide.comparison!.columns.map((c, i) =>
                          i === cIdx ? { ...c, heading: e.target.value } : c
                        );
                        updateField('comparison', { ...slide.comparison!, columns });
                      }}
                      className={`${INPUT_CLASS} font-semibold`}
                    />
                    {col.rows.map((row, rIdx) => (
                      <div key={rIdx} className="grid grid-cols-12 gap-1.5 items-center">
                        <input
                          type="text"
                          value={row.label}
                          onChange={(e) => {
                            const columns = slide.comparison!.columns.map((c, i) => {
                              if (i !== cIdx) return c;
                              const rows = c.rows.map((r, j) =>
                                j === rIdx ? { ...r, label: e.target.value } : r
                              );
                              return { ...c, rows };
                            });
                            updateField('comparison', { ...slide.comparison!, columns });
                          }}
                          className={`${INPUT_CLASS} col-span-7`}
                        />
                        <input
                          type="text"
                          value={row.value}
                          onChange={(e) => {
                            const columns = slide.comparison!.columns.map((c, i) => {
                              if (i !== cIdx) return c;
                              const rows = c.rows.map((r, j) =>
                                j === rIdx ? { ...r, value: e.target.value } : r
                              );
                              return { ...c, rows };
                            });
                            updateField('comparison', { ...slide.comparison!, columns });
                          }}
                          className={`${INPUT_CLASS} col-span-5 font-mono`}
                        />
                      </div>
                    ))}
                  </div>
                ))}
                <div>
                  <label className={LABEL_CLASS}>Hàm ý quản trị</label>
                  <textarea
                    rows={2}
                    value={slide.comparison.keyTakeaway}
                    onChange={(e) =>
                      updateField('comparison', {
                        ...slide.comparison!,
                        keyTakeaway: e.target.value,
                      })
                    }
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
            )}

            {/* ECOSYSTEM MATRIX */}
            {slide.layout === 'ecosystem-matrix' && slide.matrix && (
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <p className="text-xs font-bold text-[#0066B3]">Bảng ma trận & Điểm nhấn</p>
                {slide.matrix.table.rows.map((row, rIdx) => (
                  <div
                    key={rIdx}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 space-y-1.5"
                  >
                    <p className="text-[11px] font-bold text-slate-500">Hàng #{rIdx + 1}</p>
                    {row.map((cell, cIdx) => (
                      <div key={cIdx}>
                        <label className="block text-[10px] text-slate-400">
                          {slide.matrix!.table.headers[cIdx]}
                        </label>
                        <input
                          type="text"
                          value={cell}
                          onChange={(e) => {
                            const rows = slide.matrix!.table.rows.map((r, i) =>
                              i === rIdx
                                ? r.map((val, j) => (j === cIdx ? e.target.value : val))
                                : r
                            );
                            updateField('matrix', {
                              ...slide.matrix!,
                              table: { ...slide.matrix!.table, rows },
                            });
                          }}
                          className={INPUT_CLASS}
                        />
                      </div>
                    ))}
                  </div>
                ))}
                <div className="space-y-1.5">
                  <label className={LABEL_CLASS}>3 Nhận định tổng hợp</label>
                  {slide.matrix.summaryPoints.map((pt, idx) => (
                    <textarea
                      key={idx}
                      rows={2}
                      value={pt}
                      onChange={(e) => {
                        const summaryPoints = slide.matrix!.summaryPoints.map((p, i) =>
                          i === idx ? e.target.value : p
                        );
                        updateField('matrix', { ...slide.matrix!, summaryPoints });
                      }}
                      className={INPUT_CLASS}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* AUDIENCE QUIZ */}
            {slide.layout === 'audience-quiz' && slide.quiz && (
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <p className="text-xs font-bold text-[#0066B3]">Câu hỏi tương tác khán giả</p>
                <div>
                  <label className={LABEL_CLASS}>Câu hỏi chính</label>
                  <textarea
                    rows={2}
                    value={slide.quiz.prompt}
                    onChange={(e) =>
                      updateField('quiz', { ...slide.quiz!, prompt: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Gợi ý ngữ cảnh</label>
                  <input
                    type="text"
                    value={slide.quiz.context}
                    onChange={(e) =>
                      updateField('quiz', { ...slide.quiz!, context: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                {slide.quiz.options.map((opt, idx) => (
                  <div
                    key={opt.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-500">Đáp án #{idx + 1}</span>
                      <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={opt.isCorrect}
                          onChange={(e) => {
                            const options = slide.quiz!.options.map((o, i) =>
                              i === idx ? { ...o, isCorrect: e.target.checked } : o
                            );
                            updateField('quiz', { ...slide.quiz!, options });
                          }}
                        />
                        Đáp án đúng
                      </label>
                    </div>
                    <input
                      type="text"
                      value={opt.label}
                      onChange={(e) => {
                        const options = slide.quiz!.options.map((o, i) =>
                          i === idx ? { ...o, label: e.target.value } : o
                        );
                        updateField('quiz', { ...slide.quiz!, options });
                      }}
                      className={INPUT_CLASS}
                    />
                    <input
                      type="text"
                      value={opt.detail}
                      onChange={(e) => {
                        const options = slide.quiz!.options.map((o, i) =>
                          i === idx ? { ...o, detail: e.target.value } : o
                        );
                        updateField('quiz', { ...slide.quiz!, options });
                      }}
                      className={INPUT_CLASS}
                    />
                  </div>
                ))}
                <div>
                  <label className={LABEL_CLASS}>Giải thích đáp án</label>
                  <textarea
                    rows={3}
                    value={slide.quiz.explanation}
                    onChange={(e) =>
                      updateField('quiz', { ...slide.quiz!, explanation: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
            )}

            {/* QUOTE */}
            {slide.layout === 'quote' && slide.quote && (
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <p className="text-xs font-bold text-[#0066B3]">Trích dẫn & 3 Trụ cột</p>
                <div>
                  <label className={LABEL_CLASS}>Câu trích dẫn</label>
                  <textarea
                    rows={3}
                    value={slide.quote.statement}
                    onChange={(e) =>
                      updateField('quote', { ...slide.quote!, statement: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Nguồn trích dẫn</label>
                  <input
                    type="text"
                    value={slide.quote.attribution}
                    onChange={(e) =>
                      updateField('quote', { ...slide.quote!, attribution: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                {slide.quote.pillars.map((p, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2"
                  >
                    <input
                      type="text"
                      value={p.title}
                      onChange={(e) => {
                        const pillars = slide.quote!.pillars.map((item, i) =>
                          i === idx ? { ...item, title: e.target.value } : item
                        );
                        updateField('quote', { ...slide.quote!, pillars });
                      }}
                      className={`${INPUT_CLASS} font-semibold`}
                    />
                    <textarea
                      rows={2}
                      value={p.detail}
                      onChange={(e) => {
                        const pillars = slide.quote!.pillars.map((item, i) =>
                          i === idx ? { ...item, detail: e.target.value } : item
                        );
                        updateField('quote', { ...slide.quote!, pillars });
                      }}
                      className={INPUT_CLASS}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* CLOSING QA */}
            {slide.layout === 'closing-qa' && slide.closing && (
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <p className="text-xs font-bold text-[#0066B3]">Trang kết thúc & Tài liệu</p>
                {slide.closing.actionPillars.map((p, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2"
                  >
                    <input
                      type="text"
                      value={p.title}
                      onChange={(e) => {
                        const actionPillars = slide.closing!.actionPillars.map((item, i) =>
                          i === idx ? { ...item, title: e.target.value } : item
                        );
                        updateField('closing', { ...slide.closing!, actionPillars });
                      }}
                      className={`${INPUT_CLASS} font-semibold`}
                    />
                    <textarea
                      rows={2}
                      value={p.detail}
                      onChange={(e) => {
                        const actionPillars = slide.closing!.actionPillars.map((item, i) =>
                          i === idx ? { ...item, detail: e.target.value } : item
                        );
                        updateField('closing', { ...slide.closing!, actionPillars });
                      }}
                      className={INPUT_CLASS}
                    />
                  </div>
                ))}
                <div>
                  <label className={LABEL_CLASS}>Ghi chú Q&A</label>
                  <textarea
                    rows={2}
                    value={slide.closing.contactNote}
                    onChange={(e) =>
                      updateField('closing', { ...slide.closing!, contactNote: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="space-y-5">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-[#0066B3]">Ghi chú diễn giả Slide {slide.id}</p>
                <button
                  type="button"
                  onClick={() =>
                    updateField('speakerNotes', [
                      ...slide.speakerNotes,
                      'Ý trình bày mới...',
                    ])
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0066B3] hover:text-[#061B3A] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Thêm ý
                </button>
              </div>
              {slide.speakerNotes.map((note, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <textarea
                    rows={2}
                    value={note}
                    onChange={(e) => {
                      const next = slide.speakerNotes.map((n, i) =>
                        i === idx ? e.target.value : n
                      );
                      updateField('speakerNotes', next);
                    }}
                    className={INPUT_CLASS}
                  />
                  {slide.speakerNotes.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        updateField(
                          'speakerNotes',
                          slide.speakerNotes.filter((_, i) => i !== idx)
                        )
                      }
                      aria-label={`Xóa ghi chú ${idx + 1}`}
                      className="p-2 rounded-lg text-slate-400 hover:text-[#F37021] hover:bg-slate-100 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Backup & Reset */}
            <div className="pt-4 border-t border-slate-200 space-y-3">
              <p className="text-xs font-bold text-[#061B3A]">
                Sao lưu & Khôi phục ({editedCount} slide đã chỉnh sửa)
              </p>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleExportJson}
                  disabled={editedCount === 0}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#0066B3] hover:bg-[#005291] disabled:opacity-40 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Xuất JSON
                </button>
                <button
                  type="button"
                  onClick={() => importInputRef.current?.click()}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Nhập JSON
                </button>
                <input
                  ref={importInputRef}
                  type="file"
                  accept="application/json"
                  onChange={handleImportFile}
                  className="hidden"
                />
              </div>

              {importMessage && (
                <p className="text-xs text-[#0066B3] bg-[#0066B3]/10 rounded-lg px-3 py-2">
                  {importMessage}
                </p>
              )}

              {editedCount > 0 && (
                <div>
                  {!confirmResetAll ? (
                    <button
                      type="button"
                      onClick={() => setConfirmResetAll(true)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-[#F37021]/40 text-[#F37021] hover:bg-[#F37021]/10 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Khôi phục toàn bộ 50 slides về bản PDF gốc
                    </button>
                  ) : (
                    <div className="rounded-lg border border-[#F37021] bg-[#F37021]/10 p-3 space-y-2">
                      <p className="text-xs font-semibold text-[#061B3A]">
                        Xác nhận xóa toàn bộ {editedCount} slide đã chỉnh sửa?
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onResetAll();
                            setConfirmResetAll(false);
                          }}
                          className="flex-1 py-1.5 rounded-md bg-[#F37021] text-white text-xs font-semibold cursor-pointer"
                        >
                          Xác nhận khôi phục
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmResetAll(false)}
                          className="flex-1 py-1.5 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                        >
                          Hủy
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-2">
        <span className="text-[11px] text-slate-500">
          {isCustomized ? 'Đã lưu thay đổi cục bộ' : 'Đang dùng dữ liệu PDF gốc'}
        </span>
        {isCustomized && (
          <button
            type="button"
            onClick={() => onResetSlide(slide.id)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-[#F37021] hover:text-[#F37021] text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Khôi phục slide này
          </button>
        )}
      </div>
    </aside>
  );
};
