import React, { useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Pause,
  Pencil,
  Play,
  RotateCcw,
  Upload,
} from 'lucide-react';
import type { TransitionMode } from '../types/presentation';
import { formatCountdown } from '../utils/presentation';

interface PresenterToolbarProps {
  currentIndex: number;
  totalSlides: number;
  remainingSeconds: number;
  isTimerRunning: boolean;
  transitionMode: TransitionMode;
  isNotesOpen: boolean;
  isEditorOpen: boolean;
  canEdit: boolean;
  editedCount: number;
  isGridOpen: boolean;
  isExportOpen: boolean;
  isFullscreen: boolean;
  hasCustomLogo: boolean;
  onPrev: () => void;
  onNext: () => void;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  onChangeTransition: (mode: TransitionMode) => void;
  onToggleNotes: () => void;
  onToggleEditor: () => void;
  onToggleGrid: () => void;
  onToggleExport: () => void;
  onToggleFullscreen: () => void;
  onUploadLogo: (dataUrl: string) => void;
  onResetLogo: () => void;
}

export const PresenterToolbar: React.FC<PresenterToolbarProps> = ({
  currentIndex,
  totalSlides,
  remainingSeconds,
  isTimerRunning,
  transitionMode,
  isNotesOpen,
  isEditorOpen,
  canEdit,
  editedCount,
  isGridOpen,
  isExportOpen,
  isFullscreen,
  hasCustomLogo,
  onPrev,
  onNext,
  onToggleTimer,
  onResetTimer,
  onChangeTransition,
  onToggleNotes,
  onToggleEditor,
  onToggleGrid,
  onToggleExport,
  onToggleFullscreen,
  onUploadLogo,
  onResetLogo,
}) => {
  const logoInputRef = useRef<HTMLInputElement>(null);
  const progressPercent = ((currentIndex + 1) / totalSlides) * 100;

  const handleLogoFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadLogo(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <footer className="relative z-30 shrink-0 bg-[#061B3A] text-white border-t border-white/10">
      {/* Main Control Row */}
      <div className="px-4 lg:px-8 h-14 flex items-center justify-between gap-3">
        {/* Left: Navigation & Slide Counter */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onPrev}
            disabled={currentIndex === 0}
            aria-label="Slide trước"
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span
            data-testid="slide-counter"
            className="px-2.5 font-mono text-sm font-semibold tabular-nums text-white whitespace-nowrap"
          >
            Slide {currentIndex + 1} / {totalSlides}
          </span>

          <button
            type="button"
            onClick={onNext}
            disabled={currentIndex === totalSlides - 1}
            aria-label="Slide tiếp theo"
            className="p-2 rounded-lg bg-[#F37021] hover:bg-[#dc6117] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Center: 90:00 Presenter Timer & Transition Selector */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          {/* 90-Minute Countdown */}
          <div className="flex items-center gap-1.5 rounded-lg bg-white/[0.08] px-2.5 py-1">
            <span
              data-testid="presenter-timer"
              className={`font-mono text-sm font-bold tabular-nums px-1 ${
                remainingSeconds <= 300 ? 'text-[#F37021]' : 'text-white'
              }`}
            >
              {formatCountdown(remainingSeconds)}
            </span>
            <button
              type="button"
              onClick={onToggleTimer}
              aria-label={isTimerRunning ? 'Tạm dừng đồng hồ 90 phút' : 'Bắt đầu đồng hồ 90 phút'}
              className="p-1.5 rounded-md hover:bg-white/15 text-white/85 hover:text-white transition-colors cursor-pointer"
            >
              {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={onResetTimer}
              aria-label="Đặt lại đồng hồ về 90:00"
              className="p-1.5 rounded-md hover:bg-white/15 text-white/75 hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Transition Mode Segmented Control */}
          <div
            role="group"
            aria-label="Kiểu hiệu ứng chuyển slide"
            className="hidden xl:flex items-center gap-1 p-1 rounded-lg bg-white/[0.08]"
          >
            {(['slide', 'fade', 'zoom'] as TransitionMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => onChangeTransition(mode)}
                aria-pressed={transitionMode === mode}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  transitionMode === mode
                    ? 'bg-[#0066B3] text-white'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {mode === 'slide' ? 'Trượt' : mode === 'fade' ? 'Mờ dần' : 'Thu phóng'}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Presenter Tools (Edit/Logo hidden for Viewers) */}
        <div className="flex items-center gap-1.5 shrink-0">
          {canEdit && (
            <button
              type="button"
              data-testid="bottom-edit-btn"
              onClick={onToggleEditor}
              aria-pressed={isEditorOpen}
              aria-label="Sửa nội dung slide hiện tại (phím E)"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isEditorOpen
                  ? 'bg-[#F37021] text-white'
                  : 'bg-white/10 text-white/85 hover:bg-white/20 hover:text-white'
              }`}
            >
              <Pencil className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {editedCount > 0 ? `Sửa (E) · ${editedCount}` : 'Sửa (E)'}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleNotes}
            aria-pressed={isNotesOpen}
            aria-label="Mở hoặc đóng ghi chú diễn giả (phím S)"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isNotesOpen
                ? 'bg-[#0DB14B] text-white'
                : 'bg-white/10 text-white/85 hover:bg-white/20 hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Ghi chú (S)</span>
          </button>

          <button
            type="button"
            onClick={onToggleGrid}
            aria-pressed={isGridOpen}
            aria-label="Mở tổng quan 50 slides (phím G)"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isGridOpen
                ? 'bg-[#0066B3] text-white'
                : 'bg-white/10 text-white/85 hover:bg-white/20 hover:text-white'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">50 Slides (G)</span>
          </button>

          <button
            type="button"
            data-testid="open-export-btn"
            onClick={onToggleExport}
            aria-pressed={isExportOpen}
            aria-label="Tải bài trình chiếu PowerPoint hoặc PDF (phím D)"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isExportOpen
                ? 'bg-[#0DB14B] text-white'
                : 'bg-[#0066B3] text-white hover:bg-[#005599]'
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Tải về (D)</span>
          </button>

          {canEdit && (
            <button
              type="button"
              data-testid="bottom-logo-btn"
              onClick={() => logoInputRef.current?.click()}
              aria-label="Upload Logo FPT tùy chỉnh (.png hoặc .svg)"
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/85 hover:text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5 text-[#FF9859]" />
              <span>Logo FPT</span>
            </button>
          )}

          {canEdit && hasCustomLogo && (
            <button
              type="button"
              onClick={onResetLogo}
              aria-label="Khôi phục Logo FPT mặc định"
              className="hidden lg:inline-flex items-center px-2 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-white/75 hover:text-white cursor-pointer"
              title="Khôi phục Logo FPT vector mặc định"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Thoát toàn màn hình (phím F)' : 'Toàn màn hình (phím F)'}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white/85 hover:text-white transition-colors cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>

          <input
            ref={logoInputRef}
            type="file"
            accept="image/png,image/svg+xml,image/jpeg,image/webp"
            onChange={handleLogoFile}
            className="hidden"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* FPT Tri-Color Gradient Progress Bar (Blue -> Orange -> Green) */}
      <div
        className="w-full h-1.5 bg-white/10 overflow-hidden"
        role="progressbar"
        aria-label="Tiến độ bài thuyết trình"
        aria-valuenow={currentIndex + 1}
        aria-valuemin={1}
        aria-valuemax={totalSlides}
      >
        <div
          className="h-full transition-all duration-300 ease-out"
          style={{
            width: `${progressPercent}%`,
            background: 'linear-gradient(90deg, #0066B3 0%, #F37021 52%, #0DB14B 100%)',
          }}
        />
      </div>
    </footer>
  );
};
