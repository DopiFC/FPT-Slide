import React from 'react';
import { Clock, FileText, Keyboard, X } from 'lucide-react';
import type { SlideData } from '../types/presentation';
import { getSlidePacing } from '../utils/presentation';

interface SpeakerNotesDrawerProps {
  isOpen: boolean;
  slides: SlideData[];
  currentIndex: number;
  onClose: () => void;
}

export const SpeakerNotesDrawer: React.FC<SpeakerNotesDrawerProps> = ({
  isOpen,
  slides,
  currentIndex,
  onClose,
}) => {
  if (!isOpen) return null;

  const slide = slides[currentIndex];
  const nextSlide = slides[currentIndex + 1];
  const pacing = getSlidePacing(slides, currentIndex);

  return (
    <aside
      aria-label="Ghi chú diễn giả"
      className="fixed lg:static top-0 right-0 bottom-14 lg:inset-auto z-40 w-full max-w-md lg:w-[370px] lg:shrink-0 bg-[#061B3A] text-white border-l border-white/15 shadow-2xl lg:shadow-none flex flex-col"
    >
      {/* Header */}
      <div className="px-6 py-4 border-b border-white/15 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <FileText className="w-5 h-5 text-[#F37021]" />
          <div>
            <h2 className="font-display font-bold text-base text-white">
              Ghi chú Diễn giả (Phím S)
            </h2>
            <p className="text-xs font-mono text-white/65 tabular-nums">
              Slide {slide.id} / {slides.length} · Phút {pacing.startMinute} → {pacing.endMinute} / 90
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng ghi chú diễn giả"
          className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
        {/* Pacing Card */}
        <div className="rounded-xl bg-white/[0.06] border border-white/15 p-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-[#0DB14B]" />
            <span className="text-sm text-white/80">Gợi ý thời lượng slide này</span>
          </div>
          <span className="font-mono font-bold text-lg text-[#FF9859] tabular-nums">
            {slide.durationMinutes} phút
          </span>
        </div>

        {/* Talking Points */}
        <div>
          <h3 className="text-xs font-semibold tracking-wider text-[#60B4FF] mb-3">
            Ý chính cần trình bày
          </h3>
          <ul className="space-y-3.5">
            {slide.speakerNotes.map((note, i) => (
              <li
                key={note}
                className="flex items-start gap-3 text-[15px] text-white/90 leading-relaxed"
              >
                <span className="font-mono text-xs font-bold text-[#F37021] mt-1 shrink-0 tabular-nums">
                  0{i + 1}.
                </span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Next Slide Preview */}
        {nextSlide && (
          <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
            <p className="text-xs text-white/55 mb-1">Slide kế tiếp · #{nextSlide.id}</p>
            <p className="font-display font-semibold text-sm text-white leading-snug">
              {nextSlide.title}
            </p>
          </div>
        )}

        {/* Shortcut Reference */}
        <div className="pt-4 border-t border-white/10">
          <div className="flex items-center gap-2 text-xs font-semibold text-white/60 mb-2.5">
            <Keyboard className="w-3.5 h-3.5" />
            <span>Phím tắt trình chiếu</span>
          </div>
          <div className="space-y-1.5 text-xs text-white/75 font-mono">
            <div className="flex justify-between gap-2">
              <span className="text-white/95">← / → / Space</span>
              <span>Chuyển slide</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-white/95">G</span>
              <span>Tổng quan 50 slides</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-white/95">S</span>
              <span>Bật / tắt Ghi chú</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-white/95">F</span>
              <span>Toàn màn hình</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
