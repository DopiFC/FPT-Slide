import React, { useEffect, useRef, useState } from 'react';
import { GripVertical, Maximize2, Trash2 } from 'lucide-react';
import type { FreeformBlock, ImageAssetKey, SlideData } from '../types/presentation';
import type { CollaboratorPresenceRecord } from '../firebase/rbac';
import { snapToGrid } from '../utils/editorHelpers';
import { AnimatedChart } from './AnimatedChart';
import { EditableImageFrame } from './EditableImageFrame';
import { ExecutiveIcon } from './ExecutiveIcons';

interface FreeformBlocksLayerProps {
  slide: SlideData;
  isEditMode: boolean;
  isLocked: boolean;
  canEdit?: boolean;
  activeSlidePeers?: CollaboratorPresenceRecord[];
  customImages: Partial<Record<ImageAssetKey, string>>;
  onUpdateSlide: (updated: SlideData) => void;
  onReplaceImage: (key: ImageAssetKey, dataUrl: string) => void;
  onResetImage: (key: ImageAssetKey) => void;
  onDraggingChange?: (dragging: boolean) => void;
  onReportActivity?: (fieldKey: string | null, customLabel?: string) => void;
}

export const FreeformBlocksLayer: React.FC<FreeformBlocksLayerProps> = ({
  slide,
  isEditMode,
  isLocked,
  canEdit = false,
  activeSlidePeers = [],
  customImages,
  onUpdateSlide,
  onResetImage,
  onDraggingChange,
  onReportActivity,
}) => {
  const blocks = slide.freeBlocks ?? [];
  const [liveBlock, setLiveBlock] = useState<FreeformBlock | null>(null);
  const textTimersRef = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    const timers = textTimersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
    };
  }, []);

  if (blocks.length === 0) return null;

  const updateBlock = (nextBlock: FreeformBlock) => {
    const nextBlocks = blocks.map((b) => (b.id === nextBlock.id ? nextBlock : b));
    onUpdateSlide({ ...slide, freeBlocks: nextBlocks });
  };

  const removeBlock = (id: string) => {
    const nextBlocks = blocks.filter((b) => b.id !== id);
    onUpdateSlide({ ...slide, freeBlocks: nextBlocks });
  };

  const startDrag = (block: FreeformBlock, e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isEditMode || isLocked) return;
    e.preventDefault();
    e.stopPropagation();
    const startX = e.clientX;
    const startY = e.clientY;
    onDraggingChange?.(true);
    onReportActivity?.(`drag:free:${block.id}`, 'Đang kéo khối tự do');
    let latest = { ...block };

    const onMove = (ev: PointerEvent) => {
      latest = {
        ...block,
        x: Math.max(0, snapToGrid(block.x + (ev.clientX - startX))),
        y: Math.max(0, snapToGrid(block.y + (ev.clientY - startY))),
      };
      setLiveBlock(latest);
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      onDraggingChange?.(false);
      onReportActivity?.(null);
      setLiveBlock(null);
      updateBlock(latest);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const startResize = (block: FreeformBlock, e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isEditMode || isLocked) return;
    e.preventDefault();
    e.stopPropagation();
    const startX = e.clientX;
    const startY = e.clientY;
    onDraggingChange?.(true);
    onReportActivity?.(`resize:free:${block.id}`, 'Đang đổi kích thước khối tự do');
    let latest = { ...block };
    const minW = block.kind === 'icon' || block.kind === 'gif' ? 108 : 180;
    const minH = block.kind === 'icon' || block.kind === 'gif' ? 96 : 84;

    const onMove = (ev: PointerEvent) => {
      latest = {
        ...block,
        width: Math.max(minW, Math.min(920, snapToGrid(block.width + (ev.clientX - startX)))),
        height: Math.max(minH, Math.min(540, snapToGrid(block.height + (ev.clientY - startY)))),
      };
      setLiveBlock(latest);
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      onDraggingChange?.(false);
      onReportActivity?.(null);
      setLiveBlock(null);
      updateBlock(latest);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-visible">
      {blocks.map((rawBlock) => {
        const block = liveBlock?.id === rawBlock.id ? liveBlock : rawBlock;
        const editingPeer = canEdit
          ? activeSlidePeers.find(
              (p) =>
                p.activeField === `free:${block.id}` ||
                p.activeField === `drag:free:${block.id}` ||
                p.activeField === `resize:free:${block.id}`
            )
          : undefined;

        const kindLabel =
          block.kind === 'text'
            ? 'Ô văn bản'
            : block.kind === 'image'
              ? 'Khung ảnh'
              : block.kind === 'icon'
                ? 'Icon FPT'
                : block.kind === 'gif'
                  ? 'Ảnh GIF động'
                  : 'Biểu đồ';

        return (
          <div
            key={block.id}
            data-testid={`free-block-${block.kind}`}
            data-export-freeblock={block.id}
            onContextMenu={(e) => {
              if (!canEdit) e.preventDefault();
            }}
            style={{
              left: block.x,
              top: block.y,
              width: block.width,
              height: block.height,
              ...(editingPeer ? { boxShadow: `0 0 0 2px ${editingPeer.accentColor}` } : {}),
            }}
            className={`pointer-events-auto absolute rounded-2xl bg-white/95 backdrop-blur-xs border shadow-md flex flex-col ${
              isEditMode
                ? 'border-[#0066B3]/60 ring-2 ring-[#0066B3]/15'
                : 'border-[#E2E8F0]'
            }`}
          >
            {editingPeer && (
              <span
                style={{ backgroundColor: editingPeer.accentColor }}
                className="pointer-events-none select-none absolute -top-5 left-2 z-30 inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold text-white shadow-sm whitespace-nowrap"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                <span>
                  {editingPeer.displayName} · {editingPeer.activeLabel || 'đang sửa'}
                </span>
              </span>
            )}

            {isEditMode && (
              <div className="flex items-center justify-between gap-2 px-2.5 py-1 bg-[#061B3A] text-white rounded-t-2xl text-[11px]">
                <button
                  type="button"
                  disabled={isLocked}
                  onPointerDown={(e) => startDrag(block, e)}
                  aria-label="Kéo khối tự do"
                  className="inline-flex items-center gap-1 font-semibold cursor-grab active:cursor-grabbing disabled:opacity-50"
                >
                  <GripVertical className="w-3.5 h-3.5 text-[#FF9859]" />
                  <span>{kindLabel}</span>
                </button>
                <button
                  type="button"
                  onClick={() => removeBlock(block.id)}
                  aria-label="Xóa khối này"
                  className="p-0.5 rounded hover:bg-white/15 text-white/80 hover:text-white cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <div className="flex-1 min-h-0 p-3 overflow-auto flex flex-col">
              {block.kind === 'text' && (
                <div
                  contentEditable={isEditMode}
                  suppressContentEditableWarning
                  spellCheck={false}
                  onFocus={() => onReportActivity?.(`free:${block.id}`, 'Đang gõ ô văn bản tự do')}
                  onInput={(e) => {
                    const txt = (e.currentTarget.textContent ?? '').trim();
                    if (!txt) return;
                    const prev = textTimersRef.current.get(block.id);
                    if (prev !== undefined) window.clearTimeout(prev);
                    const tId = window.setTimeout(() => {
                      textTimersRef.current.delete(block.id);
                      if (txt !== block.text) {
                        updateBlock({ ...block, text: txt });
                      }
                    }, 320);
                    textTimersRef.current.set(block.id, tId);
                  }}
                  onBlur={(e) => {
                    const prev = textTimersRef.current.get(block.id);
                    if (prev !== undefined) {
                      window.clearTimeout(prev);
                      textTimersRef.current.delete(block.id);
                    }
                    const txt = (e.currentTarget.textContent ?? '').trim();
                    if (txt && txt !== block.text) {
                      updateBlock({ ...block, text: txt });
                    }
                    onReportActivity?.(null);
                  }}
                  style={{
                    color: block.textStyle?.color ?? '#061B3A',
                    fontWeight: block.textStyle?.bold ? 700 : 500,
                    textAlign: block.textStyle?.align ?? 'left',
                  }}
                  className={`w-full h-full text-base leading-relaxed outline-none ${
                    isEditMode ? 'cursor-text' : ''
                  }`}
                >
                  {block.text}
                </div>
              )}

              {block.kind === 'image' && (
                <EditableImageFrame
                  imageKey={block.imageKey ?? 'boardroom'}
                  customUrl={
                    block.customImageUrl ??
                    (block.imageKey ? customImages[block.imageKey] : undefined)
                  }
                  caption={block.imageCaption ?? ''}
                  fit={block.imageFit ?? 'cover'}
                  compact
                  onReplaceImage={(_, dataUrl) =>
                    updateBlock({ ...block, customImageUrl: dataUrl })
                  }
                  onResetImage={() => {
                    onResetImage(block.imageKey ?? 'boardroom');
                    updateBlock({ ...block, customImageUrl: undefined });
                  }}
                  onChangeFit={(fit) => updateBlock({ ...block, imageFit: fit })}
                  onChangeAssetKey={(imageKey) =>
                    updateBlock({ ...block, imageKey, customImageUrl: undefined })
                  }
                  onRemoveSlot={isEditMode ? () => removeBlock(block.id) : undefined}
                />
              )}

              {block.kind === 'chart' && block.chartConfig && (
                <AnimatedChart
                  config={block.chartConfig}
                  isEditMode={isEditMode}
                  onUpdateConfig={(chartConfig) => updateBlock({ ...block, chartConfig })}
                />
              )}

              {block.kind === 'icon' && (
                <div className="flex-1 flex flex-col items-center justify-center gap-2 text-center">
                  <div
                    className="rounded-2xl p-3 flex items-center justify-center"
                    style={{
                      backgroundColor: `${block.iconColor ?? '#0066B3'}14`,
                      border: `1px solid ${block.iconColor ?? '#0066B3'}30`,
                    }}
                  >
                    <ExecutiveIcon
                      iconKey={block.iconKey ?? 'growth-trend'}
                      color={block.iconColor ?? '#0066B3'}
                      size={Math.max(32, Math.min(72, Math.round(Math.min(block.width, block.height) * 0.4)))}
                      animated={block.iconAnimated ?? true}
                    />
                  </div>
                  {(block.iconLabel || isEditMode) && (
                    <div
                      contentEditable={isEditMode}
                      suppressContentEditableWarning
                      spellCheck={false}
                      onBlur={(e) => {
                        const txt = (e.currentTarget.textContent ?? '').trim();
                        if (txt !== (block.iconLabel ?? '')) {
                          updateBlock({ ...block, iconLabel: txt });
                        }
                      }}
                      className="text-xs font-bold text-[#061B3A] leading-tight outline-none px-1"
                    >
                      {block.iconLabel || 'Nhãn Icon'}
                    </div>
                  )}
                </div>
              )}

              {block.kind === 'gif' && (
                <div className="flex-1 min-h-0 flex flex-col items-center justify-center gap-1.5">
                  {block.gifUrl ? (
                    <img
                      src={block.gifUrl}
                      alt={block.imageCaption || 'GIF minh họa FPT'}
                      crossOrigin="anonymous"
                      draggable={false}
                      onContextMenu={(e) => {
                        if (!canEdit) e.preventDefault();
                      }}
                      className="w-full flex-1 min-h-0 object-contain rounded-xl select-none"
                    />
                  ) : (
                    <div className="w-full flex-1 rounded-xl bg-[#F4F6F9] border border-dashed border-slate-300 flex items-center justify-center text-xs text-slate-500">
                      Chưa có URL GIF
                    </div>
                  )}
                  {block.imageCaption && (
                    <p className="text-[11px] font-medium text-slate-600 text-center truncate w-full">
                      {block.imageCaption}
                    </p>
                  )}
                </div>
              )}
            </div>

            {isEditMode && !isLocked && (
              <button
                type="button"
                onPointerDown={(e) => startResize(block, e)}
                aria-label="Kéo thay đổi kích thước khối"
                className="absolute -bottom-2 -right-2 w-5 h-5 rounded-md bg-[#F37021] text-white flex items-center justify-center shadow-sm cursor-nwse-resize"
              >
                <Maximize2 className="w-3 h-3" />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};
