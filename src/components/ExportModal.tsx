import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileSpreadsheet,
  FileText,
  Loader2,
  Presentation,
  X,
} from 'lucide-react';
import type { ImageAssetKey, SlideData } from '../types/presentation';
import { ExportStaticContext } from './AnimatedNumber';
import { SlideRenderer } from './SlideRenderer';
import { exportSlidesToPptx } from '../utils/exportPptx';
import { exportSlidesToPdf } from '../utils/exportPdf';

interface ExportModalProps {
  isOpen: boolean;
  slides: SlideData[];
  currentIndex: number;
  editedCount: number;
  customLogoUrl?: string | null;
  customImages: Partial<Record<ImageAssetKey, string>>;
  onClose: () => void;
}

type ExportScope = 'all' | 'current';
type ExportFormat = 'pptx' | 'pdf';

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  slides,
  currentIndex,
  editedCount,
  customLogoUrl,
  customImages,
  onClose,
}) => {
  const [scope, setScope] = useState<ExportScope>('all');
  const [activeFormat, setActiveFormat] = useState<ExportFormat | null>(null);
  const [progress, setProgress] = useState<{ current: number; total: number }>({
    current: 0,
    total: 0,
  });
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Off-screen static slide stage for pixel-accurate PDF capture
  const [captureSlide, setCaptureSlide] = useState<SlideData | null>(null);
  const captureStageRef = useRef<HTMLDivElement>(null);
  const pendingCaptureResolveRef = useRef<((node: HTMLElement | null) => void) | null>(null);
  const cancelFlagRef = useRef<boolean>(false);

  // Resolve prepareSlideNode once React commits the requested captureSlide to the hidden stage
  useEffect(() => {
    if (!captureSlide || !pendingCaptureResolveRef.current) return;
    const resolve = pendingCaptureResolveRef.current;
    pendingCaptureResolveRef.current = null;
    const rafId = window.requestAnimationFrame(() => {
      resolve(captureStageRef.current);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [captureSlide]);

  // Reset transient feedback when modal re-opens
  useEffect(() => {
    if (isOpen) {
      setStatusMessage(null);
      setErrorMessage(null);
      cancelFlagRef.current = false;
    }
  }, [isOpen]);

  const prepareSlideNode = useCallback((slide: SlideData): Promise<HTMLElement | null> => {
    return new Promise((resolve) => {
      pendingCaptureResolveRef.current = resolve;
      setCaptureSlide(slide);
    });
  }, []);

  const targetSlides = scope === 'all' ? slides : [slides[currentIndex]];
  const isExporting = activeFormat !== null;

  const handleExportPptx = async () => {
    if (isExporting) return;
    setErrorMessage(null);
    setStatusMessage(null);
    setActiveFormat('pptx');
    setProgress({ current: 0, total: targetSlides.length });

    try {
      await exportSlidesToPptx(targetSlides, {
        customLogoUrl,
        customImages,
        onProgress: (current, total) => setProgress({ current, total }),
      });
      setStatusMessage(
        `Đã tải xong file PowerPoint (.pptx) gồm ${targetSlides.length} slide kèm biểu đồ và ghi chú diễn giả.`
      );
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Không thể xuất file PowerPoint. Vui lòng thử lại.'
      );
    } finally {
      setActiveFormat(null);
    }
  };

  const handleExportPdf = async () => {
    if (isExporting) return;
    setErrorMessage(null);
    setStatusMessage(null);
    cancelFlagRef.current = false;
    setActiveFormat('pdf');
    setProgress({ current: 0, total: targetSlides.length });

    try {
      const result = await exportSlidesToPdf({
        slides: targetSlides,
        prepareSlideNode,
        onProgress: (current, total) => setProgress({ current, total }),
        shouldCancel: () => cancelFlagRef.current,
      });

      if (result) {
        setStatusMessage(
          `Đã tải xong file PDF (.pdf) chuẩn 16:9 gồm ${targetSlides.length} slide.`
        );
      } else if (cancelFlagRef.current) {
        setStatusMessage('Đã hủy quá trình xuất file PDF.');
      }
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Không thể xuất file PDF. Vui lòng thử lại.'
      );
    } finally {
      setCaptureSlide(null);
      setActiveFormat(null);
    }
  };

  const handleCancel = () => {
    cancelFlagRef.current = true;
  };

  if (!isOpen) return null;

  const progressPct =
    progress.total > 0 ? Math.round((progress.current / progress.total) * 100) : 0;

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="export-modal-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#061B3A]/75 backdrop-blur-sm"
      >
        <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
          {/* Header */}
          <div className="bg-[#061B3A] px-6 py-5 flex items-start justify-between gap-4 text-white">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#FF9859]">
                <Download className="w-3.5 h-3.5" />
                <span>Xuất bài trình chiếu FPT</span>
              </div>
              <h2
                id="export-modal-title"
                className="mt-1 font-display text-xl font-extrabold tracking-tight"
              >
                Tải file PowerPoint (.pptx) &amp; PDF (.pdf)
              </h2>
              <p className="mt-1 text-xs text-white/75">
                Tự động đồng bộ toàn bộ nội dung chi tiết, biểu đồ, hình ảnh tùy chỉnh
                {editedCount > 0 ? ` và ${editedCount} slide bạn đã chỉnh sửa` : ''}.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              disabled={isExporting}
              aria-label="Đóng hộp thoại tải file"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-5">
            {/* Scope Selector */}
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Phạm vi tải xuống
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={isExporting}
                  onClick={() => setScope('all')}
                  aria-pressed={scope === 'all'}
                  data-testid="export-scope-all"
                  className={`text-left px-4 py-3 rounded-xl border transition-all cursor-pointer ${
                    scope === 'all'
                      ? 'border-[#0066B3] bg-[#0066B3]/5 ring-2 ring-[#0066B3]/20'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="text-sm font-bold text-[#061B3A]">
                    Toàn bộ {slides.length} slides (Khuyên dùng)
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Đầy đủ 5 câu phân tích, bảng số liệu, biểu đồ và ghi chú diễn giả
                  </div>
                </button>

                <button
                  type="button"
                  disabled={isExporting}
                  onClick={() => setScope('current')}
                  aria-pressed={scope === 'current'}
                  data-testid="export-scope-current"
                  className={`text-left px-4 py-3 rounded-xl border transition-all cursor-pointer ${
                    scope === 'current'
                      ? 'border-[#0066B3] bg-[#0066B3]/5 ring-2 ring-[#0066B3]/20'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="text-sm font-bold text-[#061B3A]">
                    Chỉ Slide hiện tại (Slide {slides[currentIndex]?.id})
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5 truncate">
                    {slides[currentIndex]?.title}
                  </div>
                </button>
              </div>
            </div>

            {/* Two Format Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* PowerPoint Card */}
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-[#F37021] text-white flex items-center justify-center shrink-0">
                      <Presentation className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-extrabold text-[#061B3A]">
                        PowerPoint (.pptx)
                      </h3>
                      <p className="text-xs text-slate-500">Chỉnh sửa trực tiếp trên Office</p>
                    </div>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                    <li className="flex items-start gap-1.5">
                      <FileSpreadsheet className="w-3.5 h-3.5 text-[#0066B3] shrink-0 mt-0.5" />
                      <span>Biểu đồ &amp; bảng số liệu gốc có thể sửa số trực tiếp</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0DB14B] shrink-0 mt-0.5" />
                      <span>Kèm đầy đủ Speaker Notes và mở toàn bộ nội dung Tab</span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  data-testid="export-pptx-btn"
                  disabled={isExporting}
                  onClick={handleExportPptx}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F37021] hover:bg-[#dc6117] disabled:opacity-50 text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  {activeFormat === 'pptx' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Đang tạo PowerPoint...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>Tải PowerPoint (.pptx)</span>
                    </>
                  )}
                </button>
              </div>

              {/* PDF Card */}
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-[#0066B3] text-white flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-extrabold text-[#061B3A]">
                        Tài liệu PDF (.pdf)
                      </h3>
                      <p className="text-xs text-slate-500">Chuẩn 16:9 sắc nét để in ấn</p>
                    </div>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                    <li className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0DB14B] shrink-0 mt-0.5" />
                      <span>Giữ nguyên 100% bố cục đồ họa, màu sắc &amp; font FPT</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0DB14B] shrink-0 mt-0.5" />
                      <span>Nộp bài, gửi giảng viên hoặc trình chiếu không lo lệch font</span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  data-testid="export-pdf-btn"
                  disabled={isExporting}
                  onClick={handleExportPdf}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0066B3] hover:bg-[#005291] disabled:opacity-50 text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  {activeFormat === 'pdf' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Đang xuất PDF...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>Tải PDF (.pdf)</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Live Progress Bar */}
            {isExporting && (
              <div
                data-testid="export-progress"
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2"
              >
                <div className="flex items-center justify-between text-xs font-semibold text-[#061B3A]">
                  <span>
                    {activeFormat === 'pdf'
                      ? `Đang dựng và chụp trang PDF: ${progress.current} / ${progress.total}`
                      : `Đang đóng gói PowerPoint: ${progress.current} / ${progress.total}`}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="font-mono tabular-nums text-[#0066B3]">{progressPct}%</span>
                    {activeFormat === 'pdf' && (
                      <button
                        type="button"
                        onClick={handleCancel}
                        className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                      >
                        Hủy
                      </button>
                    )}
                  </div>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full transition-all duration-150"
                    style={{
                      width: `${progressPct}%`,
                      background: 'linear-gradient(90deg, #0066B3 0%, #F37021 55%, #0DB14B 100%)',
                    }}
                  />
                </div>
              </div>
            )}

            {/* Status / Error Feedback */}
            {statusMessage && (
              <div
                data-testid="export-success"
                role="status"
                className="flex items-center gap-2.5 rounded-xl border border-[#0DB14B]/30 bg-[#0DB14B]/10 px-4 py-3 text-xs font-semibold text-[#065F46]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#0DB14B] shrink-0" />
                <span>{statusMessage}</span>
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700"
              >
                {errorMessage}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Hidden fixed 1440x810 (exact 16:9) off-screen render stage used exclusively during PDF generation */}
      {captureSlide && (
        <div
          aria-hidden="true"
          className="fixed -left-[10000px] top-0 w-[1440px] h-[810px] overflow-hidden pointer-events-none select-none"
        >
          <ExportStaticContext.Provider value={true}>
            <div
              ref={captureStageRef}
              className="export-static-mode w-[1440px] h-[810px] overflow-hidden"
            >
              <SlideRenderer
                slide={captureSlide}
                totalSlides={slides.length}
                direction="next"
                transitionMode="fade"
                customLogoUrl={customLogoUrl}
                customImages={customImages}
                onReplaceImage={() => {}}
                onResetImage={() => {}}
              />
            </div>
          </ExportStaticContext.Provider>
        </div>
      )}
    </>
  );
};
