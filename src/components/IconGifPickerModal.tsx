import React, { useRef, useState } from 'react';
import { Film, Link2, Sparkles, Upload, X } from 'lucide-react';
import type { ExecutiveIconKey, FreeformBlock } from '../types/presentation';
import {
  EXECUTIVE_ICON_CATALOG,
  ExecutiveIcon,
  FPT_ICON_COLORS,
} from './ExecutiveIcons';
import { createGifFreeformBlock, createIconFreeformBlock } from '../utils/editorHelpers';

interface IconGifPickerModalProps {
  isOpen: boolean;
  onInsertBlock: (block: FreeformBlock) => void;
  onClose: () => void;
}

const MAX_GIF_BYTES = 550 * 1024; // 550KB raw (~733KB base64) so Firestore 1MB doc limit is never exceeded

export const IconGifPickerModal: React.FC<IconGifPickerModalProps> = ({
  isOpen,
  onInsertBlock,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'icons' | 'gif'>('icons');
  const [selectedIcon, setSelectedIcon] = useState<ExecutiveIconKey>('growth-trend');
  const [selectedColor, setSelectedColor] = useState<string>('#0066B3');
  const [iconAnimated, setIconAnimated] = useState<boolean>(true);
  const [iconLabel, setIconLabel] = useState<string>('');

  const [gifUrl, setGifUrl] = useState<string>('');
  const [gifCaption, setGifCaption] = useState<string>('');
  const [gifError, setGifError] = useState<string | null>(null);
  const gifInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleInsertIcon = () => {
    const meta = EXECUTIVE_ICON_CATALOG.find((i) => i.key === selectedIcon);
    const block = createIconFreeformBlock({
      iconKey: selectedIcon,
      iconColor: selectedColor,
      iconAnimated,
      iconLabel: iconLabel.trim() || meta?.label || '',
    });
    onInsertBlock(block);
    onClose();
  };

  const handleGifFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setGifError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_GIF_BYTES) {
      setGifError('File GIF/WebP vượt quá 550 KB (giới hạn đồng bộ Cloud). Hãy chọn file gọn hơn hoặc dán link URL GIF.');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setGifUrl(reader.result);
        if (!gifCaption.trim()) {
          setGifCaption(file.name.replace(/\.[^.]+$/, ''));
        }
      }
    };
    reader.onerror = () => setGifError('Không thể đọc file GIF/WebP đã chọn.');
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleInsertGif = () => {
    const trimmed = gifUrl.trim();
    if (!trimmed) {
      setGifError('Vui lòng tải lên file .gif/.webp hoặc dán đường dẫn URL GIF hợp lệ.');
      return;
    }
    if (!/^data:image\//i.test(trimmed) && !/^https?:\/\//i.test(trimmed)) {
      setGifError('Đường dẫn GIF phải bắt đầu bằng https:// hoặc được tải trực tiếp từ máy tính.');
      return;
    }
    const block = createGifFreeformBlock({
      gifUrl: trimmed,
      imageCaption: gifCaption.trim(),
    });
    onInsertBlock(block);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Chèn Icon động & GIF FPT"
      data-testid="icon-gif-picker-modal"
      className="fixed inset-0 z-50 bg-[#061B3A]/75 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-2xl bg-white border border-[#E2E8F0] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-[#061B3A] text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#F37021]/20 border border-[#F37021]/40 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#FF9859]" />
            </div>
            <div>
              <h2 className="font-display font-bold text-base">Chèn Icon động &amp; GIF FPT</h2>
              <p className="text-xs text-white/70">
                Thư viện Icon SVG chuẩn doanh nghiệp &amp; chèn GIF động kéo thả tự do
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ chèn Icon và GIF"
            className="p-2 rounded-lg text-white/75 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2 Tabs */}
        <div className="px-6 pt-4 pb-0 border-b border-slate-200 flex items-center gap-2 bg-[#F4F6F9]">
          <button
            type="button"
            data-testid="tab-executive-icons"
            onClick={() => setActiveTab('icons')}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold border-b-2 transition-colors cursor-pointer ${
              activeTab === 'icons'
                ? 'border-[#0066B3] text-[#0066B3] bg-white rounded-t-xl'
                : 'border-transparent text-slate-600 hover:text-[#061B3A]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Icon Doanh nghiệp FPT (10 mẫu)</span>
          </button>
          <button
            type="button"
            data-testid="tab-gif-upload"
            onClick={() => setActiveTab('gif')}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold border-b-2 transition-colors cursor-pointer ${
              activeTab === 'gif'
                ? 'border-[#F37021] text-[#F37021] bg-white rounded-t-xl'
                : 'border-transparent text-slate-600 hover:text-[#061B3A]'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            <span>Tải lên GIF / WebP hoặc URL</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          {activeTab === 'icons' ? (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {EXECUTIVE_ICON_CATALOG.map((item) => {
                  const isActive = selectedIcon === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      data-testid={`pick-icon-${item.key}`}
                      onClick={() => {
                        setSelectedIcon(item.key);
                        setSelectedColor(item.defaultColor);
                      }}
                      title={item.description}
                      className={`p-3 rounded-xl border text-center flex flex-col items-center gap-2 transition-all cursor-pointer ${
                        isActive
                          ? 'border-[#0066B3] bg-[#0066B3]/8 ring-2 ring-[#0066B3]/20'
                          : 'border-[#E2E8F0] bg-white hover:border-[#0066B3]/50 hover:bg-[#F4F6F9]/60'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#F4F6F9] flex items-center justify-center">
                        <ExecutiveIcon
                          iconKey={item.key}
                          color={isActive ? selectedColor : item.defaultColor}
                          size={26}
                          animated={iconAnimated}
                        />
                      </div>
                      <span className="text-[11px] font-bold text-[#061B3A] leading-tight">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Customization Bar */}
              <div className="rounded-xl bg-[#F4F6F9] border border-[#E2E8F0] p-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-4">
                  <p className="text-[11px] font-bold text-slate-600 mb-2">Màu thương hiệu FPT</p>
                  <div className="flex items-center gap-2">
                    {FPT_ICON_COLORS.map((c) => (
                      <button
                        key={c.hex}
                        type="button"
                        onClick={() => setSelectedColor(c.hex)}
                        title={c.label}
                        className={`w-7 h-7 rounded-full cursor-pointer transition-transform ${
                          selectedColor === c.hex
                            ? 'ring-2 ring-offset-2 ring-[#F37021] scale-110'
                            : 'hover:scale-105'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>

                <div className="sm:col-span-3">
                  <p className="text-[11px] font-bold text-slate-600 mb-2">Hiệu ứng</p>
                  <button
                    type="button"
                    onClick={() => setIconAnimated((v) => !v)}
                    className={`w-full px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                      iconAnimated
                        ? 'bg-[#0DB14B]/12 border-[#0DB14B] text-[#067A33]'
                        : 'bg-white border-slate-300 text-slate-600'
                    }`}
                  >
                    {iconAnimated ? 'Đang bật (Động)' : 'Tĩnh (Static)'}
                  </button>
                </div>

                <div className="sm:col-span-5">
                  <label className="block text-[11px] font-bold text-slate-600 mb-1.5">
                    Nhãn ngắn kèm icon (tùy chọn)
                  </label>
                  <input
                    type="text"
                    value={iconLabel}
                    onChange={(e) => setIconLabel(e.target.value)}
                    placeholder="VD: CAGR +18,4% hoặc AI Factory..."
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-[#061B3A] focus:outline-none focus:border-[#0066B3]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <p className="text-[11px] text-slate-500">
                  Khi xuất PDF/PPTX, Icon động tự động giữ khung hình vector sắc nét không bị mờ.
                </p>
                <button
                  type="button"
                  data-testid="confirm-insert-icon-btn"
                  onClick={handleInsertIcon}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0066B3] hover:bg-[#005291] text-white text-xs font-bold shadow-xs cursor-pointer shrink-0"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Chèn Icon vào Slide</span>
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Upload local GIF / WebP */}
                <div className="rounded-xl border-2 border-dashed border-[#0066B3]/35 bg-[#F4F6F9]/70 p-4 flex flex-col items-center justify-center text-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-center">
                    <Upload className="w-5 h-5 text-[#F37021]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#061B3A]">Tải file .GIF / .WebP từ máy</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Tối đa 2 MB · Tự động đồng bộ Firebase
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => gifInputRef.current?.click()}
                    className="px-3.5 py-1.5 rounded-lg bg-[#0066B3] hover:bg-[#005291] text-white text-xs font-semibold cursor-pointer"
                  >
                    Chọn file GIF / WebP
                  </button>
                  <input
                    ref={gifInputRef}
                    type="file"
                    accept="image/gif,image/webp,image/png"
                    onChange={handleGifFileChange}
                    className="hidden"
                  />
                </div>

                {/* Paste GIF URL */}
                <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 space-y-3">
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-bold text-[#061B3A] mb-1.5">
                      <Link2 className="w-3.5 h-3.5 text-[#0066B3]" />
                      <span>Hoặc dán đường dẫn URL GIF / WebP</span>
                    </label>
                    <input
                      type="url"
                      data-testid="gif-url-input"
                      value={gifUrl.startsWith('data:') ? '' : gifUrl}
                      onChange={(e) => {
                        setGifError(null);
                        setGifUrl(e.target.value);
                      }}
                      placeholder="https://media.giphy.com/.../animation.gif"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-[#061B3A] focus:outline-none focus:border-[#0066B3]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Chú thích nhỏ (tùy chọn)
                    </label>
                    <input
                      type="text"
                      value={gifCaption}
                      onChange={(e) => setGifCaption(e.target.value)}
                      placeholder="VD: Minh họa luồng AI FPT"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs text-[#061B3A] focus:outline-none focus:border-[#0066B3]"
                    />
                  </div>
                </div>
              </div>

              {/* Preview */}
              {gifUrl && (
                <div className="rounded-xl bg-[#F4F6F9] border border-[#E2E8F0] p-3 flex items-center gap-4">
                  <div className="w-24 h-20 rounded-lg bg-white border border-slate-200 overflow-hidden flex items-center justify-center shrink-0">
                    <img
                      src={gifUrl}
                      alt={gifCaption || 'Xem trước GIF'}
                      crossOrigin="anonymous"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-[#061B3A]">Xem trước GIF đã sẵn sàng</p>
                    <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                      {gifUrl.startsWith('data:') ? 'Ảnh GIF/WebP đã tải từ máy tính' : gifUrl}
                    </p>
                  </div>
                </div>
              )}

              {gifError && (
                <div
                  role="alert"
                  className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2 text-xs font-medium text-red-700"
                >
                  {gifError}
                </div>
              )}

              <div className="flex items-center justify-between gap-3 pt-1">
                <p className="text-[11px] text-slate-500">
                  Khi xuất PDF/PPTX, khung hình đại diện của GIF được chụp sắc nét mà không bị khoảng trắng.
                </p>
                <button
                  type="button"
                  data-testid="confirm-insert-gif-btn"
                  onClick={handleInsertGif}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F37021] hover:bg-[#dc6117] text-white text-xs font-bold shadow-xs cursor-pointer shrink-0"
                >
                  <Film className="w-4 h-4" />
                  <span>Chèn GIF vào Slide</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
