import React, { useState } from 'react';
import type { ImageAssetKey, SlideData, TransitionMode } from '../types/presentation';
import type { CollaboratorPresenceRecord } from '../firebase/rbac';
import { CanvasEditorContext } from './CanvasEditorContext';
import { FptLogo } from './FptLogo';
import { FreeformBlocksLayer } from './FreeformBlocksLayer';
import {
  ClosingQaLayout,
  CoverLayout,
  SectionDividerLayout,
} from './layouts/CoverAndSectionLayouts';
import {
  BigKpiLayout,
  ProcessTimelineLayout,
  QuoteLayout,
  SplitImageLayout,
} from './layouts/NarrativeLayouts';
import {
  AudienceQuizLayout,
  ComparisonGridLayout,
  DataChartLayout,
  EcosystemMatrixLayout,
  InteractiveTabsLayout,
} from './layouts/InteractiveLayouts';
import { BentoGalleryLayout, PhotoShowcaseLayout } from './layouts/VisualGalleryLayouts';

interface SlideRendererProps {
  slide: SlideData;
  slideIndex?: number;
  totalSlides: number;
  direction: 'next' | 'prev';
  transitionMode: TransitionMode;
  customLogoUrl?: string | null;
  customImages: Partial<Record<ImageAssetKey, string>>;
  onReplaceImage: (key: ImageAssetKey, dataUrl: string) => void;
  onResetImage: (key: ImageAssetKey) => void;
  canEdit?: boolean;
  isEditMode?: boolean;
  isLocked?: boolean;
  activeStyleKey?: string | null;
  activeSlidePeers?: CollaboratorPresenceRecord[];
  onSelectStyleKey?: (key: string | null) => void;
  onUpdateSlide?: (updated: SlideData) => void;
}

export const SlideRenderer: React.FC<SlideRendererProps> = ({
  slide,
  slideIndex,
  totalSlides,
  direction,
  transitionMode,
  customLogoUrl,
  customImages,
  onReplaceImage,
  onResetImage,
  canEdit = false,
  isEditMode = false,
  isLocked = false,
  activeStyleKey = null,
  activeSlidePeers = [],
  onSelectStyleKey,
  onUpdateSlide,
}) => {
  const [isDraggingBlock, setIsDraggingBlock] = useState(false);

  const effectiveEditMode = canEdit && isEditMode;
  const isDark = slide.theme === 'dark';
  const isCover = slide.layout === 'cover';
  const displayNumber = slideIndex !== undefined ? slideIndex + 1 : slide.id;

  const bgClass =
    slide.theme === 'dark'
      ? 'bg-[#061B3A] text-white'
      : slide.theme === 'muted'
        ? 'bg-[#F4F6F9] text-slate-900'
        : 'bg-white text-slate-900';

  const animClass = effectiveEditMode
    ? ''
    : transitionMode === 'fade'
      ? 'anim-fade'
      : transitionMode === 'zoom'
        ? 'anim-zoom'
        : direction === 'next'
          ? 'anim-slide-next'
          : 'anim-slide-prev';

  const renderBody = () => {
    switch (slide.layout) {
      case 'cover':
        return (
          <CoverLayout
            slide={slide}
            customLogoUrl={customLogoUrl}
            customImages={customImages}
          />
        );
      case 'section-divider':
        return (
          <SectionDividerLayout
            slide={slide}
            customLogoUrl={customLogoUrl}
            customImages={customImages}
          />
        );
      case 'big-kpi':
        return (
          <BigKpiLayout
            slide={slide}
            customImages={customImages}
            onReplaceImage={onReplaceImage}
            onResetImage={onResetImage}
          />
        );
      case 'split-image':
        return (
          <SplitImageLayout
            slide={slide}
            customImages={customImages}
            onReplaceImage={onReplaceImage}
            onResetImage={onResetImage}
          />
        );
      case 'interactive-tabs':
        return (
          <InteractiveTabsLayout
            slide={slide}
            customImages={customImages}
            onReplaceImage={onReplaceImage}
            onResetImage={onResetImage}
          />
        );
      case 'process-timeline':
        return (
          <ProcessTimelineLayout
            slide={slide}
            customImages={customImages}
            onReplaceImage={onReplaceImage}
            onResetImage={onResetImage}
          />
        );
      case 'data-chart':
        return (
          <DataChartLayout
            slide={slide}
            customImages={customImages}
            onReplaceImage={onReplaceImage}
            onResetImage={onResetImage}
          />
        );
      case 'comparison-grid':
        return (
          <ComparisonGridLayout
            slide={slide}
            customImages={customImages}
            onReplaceImage={onReplaceImage}
            onResetImage={onResetImage}
          />
        );
      case 'ecosystem-matrix':
        return (
          <EcosystemMatrixLayout
            slide={slide}
            customImages={customImages}
            onReplaceImage={onReplaceImage}
            onResetImage={onResetImage}
          />
        );
      case 'audience-quiz':
        return <AudienceQuizLayout slide={slide} />;
      case 'quote':
        return (
          <QuoteLayout
            slide={slide}
            customImages={customImages}
            onReplaceImage={onReplaceImage}
            onResetImage={onResetImage}
          />
        );
      case 'bento-gallery':
        return (
          <BentoGalleryLayout
            slide={slide}
            customImages={customImages}
            onReplaceImage={onReplaceImage}
            onResetImage={onResetImage}
          />
        );
      case 'photo-showcase':
        return (
          <PhotoShowcaseLayout
            slide={slide}
            customImages={customImages}
            onReplaceImage={onReplaceImage}
            onResetImage={onResetImage}
          />
        );
      case 'closing-qa':
        return (
          <ClosingQaLayout
            slide={slide}
            customLogoUrl={customLogoUrl}
            customImages={customImages}
          />
        );
    }
  };

  return (
    <CanvasEditorContext.Provider
      value={{
        canEdit,
        isEditMode: effectiveEditMode,
        isLocked: !canEdit || isLocked,
        slide,
        activeStyleKey,
        setActiveStyleKey: (k) => {
          if (canEdit) onSelectStyleKey?.(k);
        },
        onUpdateSlide: (updated) => {
          if (canEdit) onUpdateSlide?.(updated);
        },
        onDraggingChange: setIsDraggingBlock,
      }}
    >
      <article
        key={slide.id}
        data-testid="active-slide"
        data-slide-id={slide.id}
        data-layout={slide.layout}
        className={`relative w-full h-full flex flex-col overflow-hidden ${bgClass} ${animClass} ${
          effectiveEditMode && isDraggingBlock ? 'edit-snap-grid' : ''
        }`}
      >
        {/* Persistent Corporate Clean FPT Brand Header on all inner slides */}
        {!isCover && (
          <header
            className={`relative z-10 flex items-center justify-between gap-6 px-8 lg:px-10 pt-4 pb-3 shrink-0 border-b ${
              isDark ? 'border-white/10' : 'border-[#E2E8F0]'
            }`}
          >
            <FptLogo customLogoUrl={customLogoUrl} size="sm" onDark={isDark} />

            <div
              className={`hidden sm:flex items-center gap-2 text-xs font-medium truncate ${
                isDark ? 'text-white/70' : 'text-slate-500'
              }`}
            >
              <span>
                {slide.chapterNumber > 0
                  ? `Chương ${slide.chapterNumber} · ${slide.chapterTitle}`
                  : slide.chapterTitle}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{slide.durationMinutes} phút</span>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {canEdit && activeSlidePeers.length > 0 && (
                <div
                  data-testid="slide-presence-indicator"
                  className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-semibold border ${
                    isDark
                      ? 'bg-white/10 border-white/15 text-white'
                      : 'bg-[#F37021]/10 border-[#F37021]/25 text-[#c75610]'
                  }`}
                >
                  <span>
                    {activeSlidePeers[0].displayName}
                    {activeSlidePeers.length > 1 ? ` +${activeSlidePeers.length - 1}` : ''}{' '}
                    {activeSlidePeers[0].isEditing ? 'đang chỉnh sửa slide này' : 'đang xem slide này'}
                  </span>
                </div>
              )}

              <div
                className={`font-mono text-xs font-semibold tabular-nums shrink-0 ${
                  isDark ? 'text-white/80' : 'text-slate-600'
                }`}
              >
                {String(displayNumber).padStart(2, '0')} / {totalSlides}
              </div>
            </div>
          </header>
        )}

        {/* Main Slide Content Canvas + User Freeform Draggable/Resizable Blocks */}
        <div
          className={`relative flex-1 min-h-0 overflow-y-auto ${
            isCover ? '' : 'px-8 lg:px-10 py-5 lg:py-6'
          }`}
        >
          <div className="relative h-full max-w-[1340px] mx-auto">
            {renderBody()}
            {onUpdateSlide && (
              <FreeformBlocksLayer
                slide={slide}
                isEditMode={effectiveEditMode}
                isLocked={!canEdit || isLocked || Boolean(slide.positionsLocked)}
                customImages={customImages}
                onUpdateSlide={onUpdateSlide}
                onReplaceImage={onReplaceImage}
                onResetImage={onResetImage}
                onDraggingChange={setIsDraggingBlock}
              />
            )}
          </div>
        </div>
      </article>
    </CanvasEditorContext.Provider>
  );
};
