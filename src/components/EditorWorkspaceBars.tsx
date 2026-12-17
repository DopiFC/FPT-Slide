import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowRight,
  BarChart3,
  Bold,
  Check,
  Cloud,
  CloudOff,
  Download,
  Eye,
  FileJson,
  FilePlus2,
  ImagePlus,
  Layers,
  LayoutTemplate,
  Loader2,
  Lock,
  LogIn,
  LogOut,
  Move,
  Pencil,
  Redo2,
  RotateCcw,
  Share2,
  SlidersHorizontal,
  Sparkles,
  Table2,
  Type,
  Undo2,
  Unlock,
  Upload,
  Users,
} from 'lucide-react';
import type {
  BoxStyleVariant,
  ChartKind,
  InlineTextStyle,
  SlideData,
  SlideLayout,
} from '../types/presentation';
import type { CollaboratorPresenceRecord, UserRole } from '../firebase/rbac';
import type { AuthUserProfile, CloudSyncState } from '../firebase/useCollaborativeDeck';
import {
  compressImageFileToDataUrl,
  LAYOUT_PRESETS,
} from '../utils/editorHelpers';
import { analyzeSlideComposition } from '../utils/smartSlideEngine';
import { BOX_STYLE_OPTIONS } from './BoxStyleHelpers';
import { FptLogo } from './FptLogo';

interface EditorWorkspaceBarsProps {
  slide: SlideData;
  slides: SlideData[];
  slideIndex: number;
  totalSlides: number;
  role: UserRole;
  canEdit: boolean;
  isAdmin: boolean;
  userProfile: AuthUserProfile | null;
  isSigningIn: boolean;
  authError: string | null;
  syncState: CloudSyncState;
  syncErrorDetail?: string | null;
  isRealtimeConnected?: boolean;
  onRetrySync?: () => void;
  isLocalDemoMode: boolean;
  demoRole: UserRole;
  presenceList: CollaboratorPresenceRecord[];
  otherPeers: CollaboratorPresenceRecord[];
  isEditMode: boolean;
  isEditorDrawerOpen: boolean;
  hasCustomLogo: boolean;
  customLogoUrl: string | null;
  activeStyleKey: string | null;
  statusMessage: string | null;
  onSetEditMode: (edit: boolean) => void;
  onToggleEditorDrawer: () => void;
  onToggleExport: () => void;
  onSignIn: () => void;
  onSignOut: () => void;
  onOpenShareModal: () => void;
  onChangeDemoRole: (role: UserRole) => void;
  onJumpToSlideId: (slideId: number) => void;
  onUploadLogo: (dataUrl: string) => void;
  onResetLogo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onAddBlankSlide: () => void;
  onInsertBlock: (kind: 'text' | 'image' | 'chart') => void;
  onInsertTable: (preset: 'group-roster' | 'blank') => void;
  onInsertChartPreset: (kind: ChartKind) => void;
  onRestoreHiddenElements: () => void;
  onOpenIconGifPicker: () => void;
  onSwitchLayout: (
    layout: SlideLayout,
    imagePosition?: 'left' | 'right',
    hideMediaStrip?: boolean
  ) => void;
  onAutoBalanceSlide: () => void;
  onUpdateSlide: (updated: SlideData) => void;
  onExportProjectJson: () => void;
  onImportProjectJson: (rawJson: string) => void;
  onResetAllProject: () => void;
}

const FPT_TEXT_COLORS = [
  { label: 'Xanh đậm FPT', hex: '#061B3A' },
  { label: 'FPT Blue', hex: '#0066B3' },
  { label: 'FPT Orange', hex: '#F37021' },
  { label: 'FPT Green', hex: '#0DB14B' },
  { label: 'Xám trung tính', hex: '#475569' },
] as const;

export const EditorWorkspaceBars: React.FC<EditorWorkspaceBarsProps> = ({
  slide,
  slides,
  slideIndex,
  totalSlides,
  role,
  canEdit,
  isAdmin,
  userProfile,
  isSigningIn,
  authError,
  syncState,
  syncErrorDetail,
  isRealtimeConnected = false,
  onRetrySync,
  isLocalDemoMode,
  demoRole,
  presenceList,
  otherPeers,
  isEditMode,
  isEditorDrawerOpen,
  hasCustomLogo,
  customLogoUrl,
  activeStyleKey,
  statusMessage,
  onSetEditMode,
  onToggleEditorDrawer,
  onToggleExport,
  onSignIn,
  onSignOut,
  onOpenShareModal,
  onChangeDemoRole,
  onJumpToSlideId,
  onUploadLogo,
  onResetLogo,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onAddBlankSlide,
  onInsertBlock,
  onInsertTable,
  onInsertChartPreset,
  onRestoreHiddenElements,
  onOpenIconGifPicker,
  onSwitchLayout,
  onAutoBalanceSlide,
  onUpdateSlide,
  onExportProjectJson,
  onImportProjectJson,
  onResetAllProject,
}) => {
  const [layoutMenuOpen, setLayoutMenuOpen] = useState(false);
  const [boxStyleMenuOpen, setBoxStyleMenuOpen] = useState(false);
  const [tableMenuOpen, setTableMenuOpen] = useState(false);
  const [chartMenuOpen, setChartMenuOpen] = useState(false);
  const [presenceMenuOpen, setPresenceMenuOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const jsonInputRef = useRef<HTMLInputElement>(null);
  const layoutMenuRef = useRef<HTMLDivElement>(null);
  const boxStyleMenuRef = useRef<HTMLDivElement>(null);
  const tableMenuRef = useRef<HTMLDivElement>(null);
  const chartMenuRef = useRef<HTMLDivElement>(null);
  const presenceMenuRef = useRef<HTMLDivElement>(null);

  const composition = useMemo(() => analyzeSlideComposition(slide), [slide]);

  useEffect(() => {
    if (!layoutMenuOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (layoutMenuRef.current && !layoutMenuRef.current.contains(e.target as Node)) {
        setLayoutMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', onOutside);
    return () => window.removeEventListener('mousedown', onOutside);
  }, [layoutMenuOpen]);

  useEffect(() => {
    if (!boxStyleMenuOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (boxStyleMenuRef.current && !boxStyleMenuRef.current.contains(e.target as Node)) {
        setBoxStyleMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', onOutside);
    return () => window.removeEventListener('mousedown', onOutside);
  }, [boxStyleMenuOpen]);

  useEffect(() => {
    if (!tableMenuOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (tableMenuRef.current && !tableMenuRef.current.contains(e.target as Node)) {
        setTableMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', onOutside);
    return () => window.removeEventListener('mousedown', onOutside);
  }, [tableMenuOpen]);

  useEffect(() => {
    if (!chartMenuOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (chartMenuRef.current && !chartMenuRef.current.contains(e.target as Node)) {
        setChartMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', onOutside);
    return () => window.removeEventListener('mousedown', onOutside);
  }, [chartMenuOpen]);

  useEffect(() => {
    if (!presenceMenuOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (presenceMenuRef.current && !presenceMenuRef.current.contains(e.target as Node)) {
        setPresenceMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', onOutside);
    return () => window.removeEventListener('mousedown', onOutside);
  }, [presenceMenuOpen]);

  useEffect(() => {
    setConfirmReset(false);
    setBoxStyleMenuOpen(false);
    setTableMenuOpen(false);
    setChartMenuOpen(false);
  }, [slide.id, isEditMode]);

  const targetStyleKey = activeStyleKey || 'title';
  const currentStyle: InlineTextStyle = slide.textStyles?.[targetStyleKey] ?? {};
  const isPositionsLocked = Boolean(slide.positionsLocked);
  const hiddenElementsCount = slide.hiddenElements?.length ?? 0;
  const hasBlockTransforms = Boolean(
    slide.blockTransforms && Object.keys(slide.blockTransforms).length > 0
  );

  const patchTextStyle = (patch: Partial<InlineTextStyle>) => {
    onUpdateSlide({
      ...slide,
      textStyles: {
        ...(slide.textStyles ?? {}),
        [targetStyleKey]: {
          ...currentStyle,
          ...patch,
        },
      },
    });
  };

  const handleLogoFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFileToDataUrl(file, 640, 0.85, 220_000);
      onUploadLogo(dataUrl);
    } catch {
      // ignore invalid file
    }
    e.target.value = '';
  };

  const handleJsonFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImportProjectJson(reader.result);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const currentLayoutLabel =
    LAYOUT_PRESETS.find(
      (p) =>
        p.layout === slide.layout &&
        (!p.imagePosition || p.imagePosition === (slide.splitMedia?.imagePosition ?? 'right'))
    )?.label ?? 'Đổi bố cục (11 mẫu)';

  const roleBadgeLabel =
    role === 'admin' ? 'Admin' : role === 'editor' ? 'Cộng tác viên' : 'Chỉ xem';

  return (
    <div className="shrink-0 z-30 bg-white text-slate-900 border-b border-[#E2E8F0]">
      {/* Local Demo Mode Banner — only visible if Firebase config is missing/placeholder */}
      {isLocalDemoMode && (
        <div
          data-testid="local-demo-banner"
          className="px-4 lg:px-6 py-1.5 bg-[#F37021]/10 border-b border-[#F37021]/25 flex flex-wrap items-center justify-between gap-2 text-xs"
        >
          <span className="font-medium text-[#061B3A]">
            Chế độ Demo Nội bộ (chưa cấu hình Firebase Cloud) — Chuyển nhanh vai trò để xem thử:
          </span>
          <div className="flex items-center gap-1">
            {(['viewer', 'editor', 'admin'] as UserRole[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => onChangeDemoRole(r)}
                className={`px-2 py-0.5 rounded-md text-[11px] font-semibold cursor-pointer ${
                  demoRole === r
                    ? 'bg-[#061B3A] text-white'
                    : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {r === 'viewer' ? 'Khách xem' : r === 'editor' ? 'Editor' : 'Admin'}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Primary Single-Row Corporate Clean Workspace Header */}
      <div className="h-12 px-4 lg:px-6 flex items-center justify-between gap-3">
        {/* Left: Brand + Active Slide Breadcrumb + Subtle Cloud Sync Status */}
        <div className="flex items-center gap-3 min-w-0">
          <FptLogo customLogoUrl={customLogoUrl} size="sm" onDark={false} />
          <span className="hidden md:inline-block h-4 w-px bg-[#E2E8F0]" aria-hidden="true" />
          <div className="hidden md:flex items-center gap-2 text-xs text-slate-600 min-w-0">
            <span className="font-mono font-bold text-[#061B3A] tabular-nums whitespace-nowrap">
              Slide {slideIndex + 1}/{totalSlides}
            </span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="truncate font-medium">
              {slide.chapterNumber > 0
                ? `Câu ${slide.chapterNumber}: ${slide.chapterTitle}`
                : slide.chapterTitle}
            </span>
          </div>

          {statusMessage ? (
            <span
              data-testid="workspace-status"
              className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-[#0DB14B] whitespace-nowrap"
            >
              <Check className="w-3.5 h-3.5" />
              {statusMessage}
            </span>
          ) : !canEdit && !isLocalDemoMode && isRealtimeConnected ? (
            <span
              data-testid="viewer-live-sync-indicator"
              title="Tự động cập nhật thời gian thực ngay khi bài trình chiếu được chỉnh sửa"
              className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0DB14B] whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#0DB14B] animate-pulse" />
              <span>Trực tiếp</span>
            </span>
          ) : canEdit && !isLocalDemoMode && syncState === 'syncing' ? (
            <span className="hidden lg:inline-flex items-center gap-1 text-[11px] font-medium text-[#0066B3] whitespace-nowrap">
              <Loader2 className="w-3 h-3 animate-spin" />
              Đang đồng bộ...
            </span>
          ) : canEdit && !isLocalDemoMode && syncState === 'saved' ? (
            <span className="hidden lg:inline-flex items-center gap-1 text-[11px] font-medium text-[#0DB14B] whitespace-nowrap">
              <Cloud className="w-3.5 h-3.5" />
              Đã lưu Cloud
            </span>
          ) : canEdit && syncState === 'error' ? (
            <span
              data-testid="sync-error-indicator"
              title={syncErrorDetail || 'Không thể đồng bộ lên Cloud'}
              className="hidden md:inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#D95B10] whitespace-nowrap"
            >
              <CloudOff className="w-3.5 h-3.5 shrink-0" />
              <span>Lỗi đồng bộ</span>
              {onRetrySync && (
                <button
                  type="button"
                  data-testid="retry-sync-btn"
                  onClick={onRetrySync}
                  className="px-1.5 py-0.5 rounded bg-[#F37021]/12 hover:bg-[#F37021] hover:text-white text-[#C84E0E] text-[10px] font-bold transition-colors cursor-pointer"
                >
                  Thử lại
                </button>
              )}
            </span>
          ) : null}
        </div>

        {/* Center: Present vs Edit Mode Toggle — STRICTLY HIDDEN FOR VIEWERS/GUESTS */}
        {canEdit && (
          <div
            role="group"
            aria-label="Chế độ làm việc"
            className="flex items-center p-1 rounded-xl bg-[#F4F6F9] border border-[#E2E8F0] shrink-0"
          >
            <button
              type="button"
              data-testid="mode-present-btn"
              onClick={() => onSetEditMode(false)}
              aria-pressed={!isEditMode}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                !isEditMode
                  ? 'bg-[#0066B3] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#061B3A]'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Trình chiếu</span>
            </button>
            <button
              type="button"
              data-testid="mode-edit-btn"
              onClick={() => onSetEditMode(true)}
              aria-pressed={isEditMode}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isEditMode
                  ? 'bg-[#F37021] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#061B3A]'
              }`}
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Chỉnh sửa</span>
            </button>
          </div>
        )}

        {/* Right: Presence Avatars + Admin Share + Editor Logo + Export + Auth */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Canva-style Clickable Online Collaborators Stack + Jump-to-Slide Popover (Editors & Admin only) */}
          {canEdit && presenceList.length > 0 && (
            <div ref={presenceMenuRef} className="relative">
              <button
                type="button"
                data-testid="presence-avatars"
                onClick={() => setPresenceMenuOpen((o) => !o)}
                aria-expanded={presenceMenuOpen}
                aria-label="Cộng tác viên đang trực tuyến"
                title="Xem ai đang ở slide nào và đang chỉnh sửa gì"
                className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-lg border transition-colors cursor-pointer ${
                  presenceMenuOpen
                    ? 'border-[#0066B3] bg-[#0066B3]/5'
                    : 'border-[#E2E8F0] bg-white hover:bg-[#F4F6F9]'
                }`}
              >
                <div className="flex items-center -space-x-1.5">
                  {(otherPeers.length > 0 ? otherPeers : presenceList).slice(0, 4).map((peer) => {
                    const initials = (peer.displayName || peer.email || 'U')
                      .trim()
                      .slice(0, 2)
                      .toUpperCase();
                    return (
                      <span
                        key={peer.uid}
                        style={{
                          backgroundColor: peer.accentColor,
                          boxShadow: '0 0 0 2px #FFFFFF',
                        }}
                        className="w-6 h-6 rounded-full text-white text-[10px] font-bold flex items-center justify-center overflow-hidden shrink-0"
                      >
                        {peer.photoURL ? (
                          <img
                            src={peer.photoURL}
                            alt={peer.displayName}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span>{initials}</span>
                        )}
                      </span>
                    );
                  })}
                  {presenceList.length > 4 && (
                    <span className="w-6 h-6 rounded-full border-2 border-white bg-slate-200 text-slate-700 text-[10px] font-bold flex items-center justify-center">
                      +{presenceList.length - 4}
                    </span>
                  )}
                </div>
                <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-[#061B3A] tabular-nums">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      otherPeers.length > 0 ? 'bg-[#0DB14B] animate-pulse' : 'bg-slate-400'
                    }`}
                  />
                  <span>{presenceList.length}</span>
                </span>
              </button>

              {presenceMenuOpen && (
                <div
                  data-testid="presence-popover"
                  className="fixed right-4 lg:right-6 top-[54px] z-50 w-[330px] rounded-2xl bg-white border border-[#E2E8F0] shadow-xl p-3"
                >
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-[#0066B3]" />
                      <p className="text-xs font-bold text-[#061B3A]">
                        Đang cộng tác trực tiếp ({presenceList.length})
                      </p>
                    </div>
                    <span className="text-[10px] font-semibold text-[#0DB14B]">Realtime</span>
                  </div>

                  {otherPeers.length === 0 ? (
                    <p className="text-xs text-slate-500 leading-relaxed py-2">
                      Chưa có cộng tác viên nào khác đang mở bài trình chiếu. Khi có người vào chỉnh sửa, bạn sẽ thấy ngay vị trí slide, con trỏ và mục họ đang sửa tại đây.
                    </p>
                  ) : (
                    <div className="space-y-1.5 max-h-64 overflow-y-auto pr-0.5">
                      {otherPeers.map((peer) => {
                        const peerSlidePos = slides.findIndex((s) => s.id === peer.currentSlideId);
                        const slideDisplayNum =
                          peerSlidePos >= 0 ? peerSlidePos + 1 : peer.currentSlideId;
                        const activity =
                          peer.activeLabel ||
                          (peer.isEditing ? 'Đang chỉnh sửa slide' : 'Đang xem slide');
                        const initials = (peer.displayName || peer.email || 'U')
                          .trim()
                          .slice(0, 2)
                          .toUpperCase();

                        return (
                          <div
                            key={peer.uid}
                            className="flex items-center justify-between gap-2 p-2 rounded-xl border border-slate-100 hover:border-slate-200 bg-[#F8FAFC]"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span
                                style={{ backgroundColor: peer.accentColor }}
                                className="w-7 h-7 rounded-full text-white text-[10px] font-bold flex items-center justify-center overflow-hidden shrink-0"
                              >
                                {peer.photoURL ? (
                                  <img
                                    src={peer.photoURL}
                                    alt={peer.displayName}
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <span>{initials}</span>
                                )}
                              </span>
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-xs font-bold text-[#061B3A] truncate">
                                    {peer.displayName}
                                  </span>
                                  <span className="text-[10px] font-semibold text-slate-500 shrink-0">
                                    {peer.role === 'admin' ? 'Admin' : 'Editor'}
                                  </span>
                                </div>
                                <p
                                  style={{ color: peer.accentColor }}
                                  className="text-[11px] font-medium truncate"
                                >
                                  Slide {slideDisplayNum} · {activity}
                                </p>
                              </div>
                            </div>

                            <button
                              type="button"
                              data-testid={`jump-to-peer-${peer.uid}`}
                              onClick={() => {
                                onJumpToSlideId(peer.currentSlideId);
                                setPresenceMenuOpen(false);
                              }}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#0066B3] hover:bg-[#005291] text-white text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              <span>Đi tới</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {userProfile && (
                    <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                      <span className="truncate">
                        Bạn ({userProfile.displayName}) · Slide {slideIndex + 1}
                      </span>
                      <span className="font-semibold text-[#0066B3] shrink-0">
                        {isEditMode ? 'Đang sửa' : 'Đang xem'}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Admin-only Share & Permissions Button */}
          {isAdmin && (
            <button
              type="button"
              data-testid="open-share-modal-btn"
              onClick={onOpenShareModal}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#F37021] hover:bg-[#dc6117] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Chia sẻ & Phân quyền</span>
            </button>
          )}

          {/* Replace FPT Logo — Editors & Admin ONLY */}
          {canEdit && (
            <button
              type="button"
              data-testid="top-logo-upload-btn"
              onClick={() => logoInputRef.current?.click()}
              className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] bg-white hover:bg-[#F4F6F9] text-xs font-semibold text-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5 text-[#F37021]" />
              <span>Thay Logo FPT</span>
            </button>
          )}

          {canEdit && hasCustomLogo && (
            <button
              type="button"
              onClick={onResetLogo}
              title="Khôi phục Logo FPT chuẩn"
              aria-label="Khôi phục Logo FPT chuẩn"
              className="hidden xl:inline-flex items-center p-1.5 rounded-lg border border-[#E2E8F0] text-slate-500 hover:text-slate-800 hover:bg-[#F4F6F9] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}

          {/* PowerPoint / PDF Download — STRICTLY HIDDEN FOR VIEWERS */}
          {canEdit && (
            <button
              type="button"
              data-testid="top-export-btn"
              onClick={onToggleExport}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0066B3] hover:bg-[#005291] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Tải PPTX / PDF</span>
            </button>
          )}

          {/* Compact Email/Password Auth Control */}
          {userProfile ? (
            <div className="flex items-center gap-1.5 pl-1 border-l border-[#E2E8F0]">
              <div
                title={`${userProfile.displayName} (${userProfile.email}) · ${roleBadgeLabel}`}
                className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[#F4F6F9] border border-[#E2E8F0]"
              >
                <span className="w-5 h-5 rounded-full bg-[#061B3A] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                  {(userProfile.displayName || userProfile.email).slice(0, 1).toUpperCase()}
                </span>
                <span className="hidden md:inline text-[11px] font-semibold text-[#061B3A] max-w-[110px] truncate">
                  {roleBadgeLabel}
                </span>
              </div>
              <button
                type="button"
                data-testid="signout-btn"
                onClick={onSignOut}
                title="Đăng xuất tài khoản"
                aria-label="Đăng xuất tài khoản"
                className="p-1.5 rounded-lg border border-[#E2E8F0] text-slate-600 hover:text-slate-900 hover:bg-[#F4F6F9] cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              data-testid="email-signin-btn"
              disabled={isSigningIn}
              onClick={onSignIn}
              title="Đăng nhập bằng Email & Mật khẩu (Admin / Cộng tác viên)"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] bg-white hover:bg-[#F4F6F9] text-xs font-semibold text-[#061B3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            >
              {isSigningIn ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0066B3]" />
              ) : (
                <LogIn className="w-3.5 h-3.5 text-[#0066B3]" />
              )}
              <span>Đăng nhập</span>
            </button>
          )}

          <input
            ref={logoInputRef}
            type="file"
            accept="image/png,image/svg+xml,image/jpeg,image/webp"
            onChange={handleLogoFileChange}
            className="hidden"
            aria-hidden="true"
          />
          <input
            ref={jsonInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleJsonFileChange}
            className="hidden"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Inline Auth Error */}
      {authError && (
        <div
          role="alert"
          className="px-4 lg:px-6 py-1.5 bg-red-50 border-t border-red-200 text-xs font-medium text-red-700"
        >
          {authError}
        </div>
      )}

      {/* Contextual Visual Editor Toolbar — STRICTLY EDITORS & ADMIN IN EDIT MODE */}
      {canEdit && isEditMode && (
        <div
          data-testid="edit-mode-toolbar"
          className="px-4 lg:px-6 h-10 bg-[#F4F6F9] border-t border-[#E2E8F0] flex items-center justify-between gap-2 overflow-x-auto"
        >
          {/* Group 1: Undo/Redo + Blank Slide + Insert Freeform Blocks + Icon/GIF + Layout + Box Styles */}
          <div className="flex items-center gap-1.5 shrink-0">
            <div className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-white overflow-hidden shrink-0">
              <button
                type="button"
                data-testid="undo-btn"
                disabled={!canUndo}
                onClick={onUndo}
                title="Hoàn tác chỉnh sửa trước đó (Ctrl + Z)"
                aria-label="Hoàn tác (Ctrl+Z)"
                className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold text-[#061B3A] hover:bg-[#F4F6F9] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <Undo2 className="w-3.5 h-3.5 text-[#0066B3]" />
                <span className="hidden xl:inline">Hoàn tác</span>
              </button>
              <span className="h-4 w-px bg-[#E2E8F0]" aria-hidden="true" />
              <button
                type="button"
                data-testid="redo-btn"
                disabled={!canRedo}
                onClick={onRedo}
                title="Làm lại chỉnh sửa vừa hoàn tác (Ctrl + Y)"
                aria-label="Làm lại (Ctrl+Y)"
                className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold text-[#061B3A] hover:bg-[#F4F6F9] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <Redo2 className="w-3.5 h-3.5 text-[#0066B3]" />
              </button>
            </div>

            <button
              type="button"
              data-testid="toolbar-add-blank-slide-btn"
              onClick={onAddBlankSlide}
              title="Tạo ngay 1 slide trắng mới sau slide hiện tại"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-[#F37021]/45 hover:bg-[#F37021] hover:text-white text-[11px] font-semibold text-[#061B3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FilePlus2 className="w-3.5 h-3.5 text-[#F37021]" />
              <span>+ Slide trắng</span>
            </button>

            <span className="h-4 w-px bg-slate-300 mx-0.5" aria-hidden="true" />

            <button
              type="button"
              data-testid="insert-text-btn"
              onClick={() => onInsertBlock('text')}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#0066B3] text-[11px] font-semibold text-[#061B3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Type className="w-3.5 h-3.5 text-[#0066B3]" />
              <span>+ Văn bản</span>
            </button>

            {/* + Bảng Dropdown (Danh sách Nhóm 5 / Bảng trống) */}
            <div ref={tableMenuRef} className="relative">
              <button
                type="button"
                data-testid="insert-table-btn"
                onClick={() => {
                  setChartMenuOpen(false);
                  setLayoutMenuOpen(false);
                  setBoxStyleMenuOpen(false);
                  setTableMenuOpen((o) => !o);
                }}
                aria-expanded={tableMenuOpen}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tableMenuOpen
                    ? 'bg-[#0066B3] text-white border-[#0066B3]'
                    : 'bg-white border-[#E2E8F0] hover:border-[#0066B3] text-[#061B3A]'
                }`}
              >
                <Table2 className="w-3.5 h-3.5" />
                <span>+ Bảng</span>
              </button>

              {tableMenuOpen && (
                <div
                  data-testid="insert-table-menu"
                  className="fixed left-4 sm:left-72 top-[92px] z-50 w-[264px] rounded-2xl bg-white border border-[#E2E8F0] shadow-xl p-2 space-y-1"
                >
                  <button
                    type="button"
                    data-testid="insert-table-group-roster"
                    onClick={() => {
                      onInsertTable('group-roster');
                      setTableMenuOpen(false);
                    }}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-[#0066B3]/8 border border-transparent hover:border-[#0066B3]/30 cursor-pointer"
                  >
                    <p className="text-xs font-bold text-[#061B3A]">Bảng Danh sách Nhóm 5</p>
                    <p className="text-[10.5px] text-slate-500 mt-0.5">
                      Điền sẵn 8 thành viên & MSSV, sửa trực tiếp nhiệm vụ
                    </p>
                  </button>
                  <button
                    type="button"
                    data-testid="insert-table-blank"
                    onClick={() => {
                      onInsertTable('blank');
                      setTableMenuOpen(false);
                    }}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 cursor-pointer"
                  >
                    <p className="text-xs font-bold text-[#061B3A]">Bảng trống tùy chỉnh</p>
                    <p className="text-[10.5px] text-slate-500 mt-0.5">
                      4 cột × 3 hàng, thêm/xóa hàng & cột ngay trên slide
                    </p>
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              data-testid="insert-image-btn"
              onClick={() => onInsertBlock('image')}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#F37021] text-[11px] font-semibold text-[#061B3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ImagePlus className="w-3.5 h-3.5 text-[#F37021]" />
              <span>+ Ảnh</span>
            </button>

            {/* + Biểu đồ Dropdown (5 chart types) */}
            <div ref={chartMenuRef} className="relative">
              <button
                type="button"
                data-testid="insert-chart-btn"
                onClick={() => {
                  setTableMenuOpen(false);
                  setLayoutMenuOpen(false);
                  setBoxStyleMenuOpen(false);
                  setChartMenuOpen((o) => !o);
                }}
                aria-expanded={chartMenuOpen}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  chartMenuOpen
                    ? 'bg-[#0DB14B] text-white border-[#0DB14B]'
                    : 'bg-white border-[#E2E8F0] hover:border-[#0DB14B] text-[#061B3A]'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>+ Biểu đồ</span>
              </button>

              {chartMenuOpen && (
                <div
                  data-testid="insert-chart-menu"
                  className="fixed left-4 sm:left-96 top-[92px] z-50 w-[240px] rounded-2xl bg-white border border-[#E2E8F0] shadow-xl p-2 space-y-1"
                >
                  {(
                    [
                      { kind: 'grouped-bar', label: 'Biểu đồ Cột nhóm', desc: 'So sánh nhiều chuỗi theo năm' },
                      { kind: 'line', label: 'Biểu đồ Đường xu hướng', desc: 'Theo dõi biên LN, tỷ suất' },
                      { kind: 'donut', label: 'Biểu đồ Donut tỷ trọng', desc: 'Cơ cấu phần trăm từng mảng' },
                      { kind: 'horizontal-bar', label: 'Biểu đồ Cột ngang', desc: 'Xếp hạng doanh thu/chỉ tiêu' },
                      { kind: 'waterfall', label: 'Biểu đồ Thác nước', desc: 'Cầu nối biến động LNTT' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.kind}
                      type="button"
                      data-testid={`insert-chart-${item.kind}`}
                      onClick={() => {
                        onInsertChartPreset(item.kind);
                        setChartMenuOpen(false);
                      }}
                      className="w-full text-left px-2.5 py-2 rounded-xl hover:bg-emerald-50/70 border border-transparent hover:border-[#0DB14B]/30 cursor-pointer"
                    >
                      <p className="text-xs font-bold text-[#061B3A]">{item.label}</p>
                      <p className="text-[10px] text-slate-500">{item.desc}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              data-testid="insert-icon-gif-btn"
              onClick={onOpenIconGifPicker}
              title="Chèn Icon động SVG FPT hoặc ảnh động GIF / WebP"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-[#F37021]/45 hover:bg-[#F37021] hover:text-white text-[11px] font-semibold text-[#C84E0E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>+ Icon / GIF</span>
            </button>

            <span className="h-4 w-px bg-slate-300 mx-0.5" aria-hidden="true" />

            {/* 1-Click 10-Layout Switcher Popover */}
            <div ref={layoutMenuRef} className="relative">
              <button
                type="button"
                data-testid="layout-switcher-btn"
                onClick={() => {
                  setBoxStyleMenuOpen(false);
                  setLayoutMenuOpen((o) => !o);
                }}
                aria-expanded={layoutMenuOpen}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  layoutMenuOpen
                    ? 'bg-[#0066B3] text-white border-[#0066B3]'
                    : 'bg-white text-[#061B3A] border-[#E2E8F0] hover:border-[#0066B3]'
                }`}
              >
                <LayoutTemplate className="w-3.5 h-3.5" />
                <span>{currentLayoutLabel}</span>
              </button>

              {layoutMenuOpen && (
                <div
                  data-testid="layout-switcher-menu"
                  className="fixed left-4 sm:left-64 top-[92px] z-50 w-[370px] sm:w-[460px] max-h-[78vh] overflow-y-auto rounded-2xl bg-white border border-[#E2E8F0] shadow-xl p-3 space-y-3"
                >
                  {/* Smart Composition-Based Recommendations */}
                  <div className="rounded-xl bg-[#F4F6F9] border border-[#0066B3]/20 p-2.5">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0066B3]">
                        <Sparkles className="w-3.5 h-3.5 text-[#F37021]" />
                        Đề xuất bố cục cân đối (Mẫu 1)
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-white border border-[#E2E8F0] text-[10px] font-semibold text-[#061B3A]">
                        {composition.profileLabel}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {composition.recommendations.map((rec) => {
                        const isRecActive =
                          rec.layout === slide.layout &&
                          (!rec.imagePosition ||
                            rec.imagePosition === (slide.splitMedia?.imagePosition ?? 'right')) &&
                          (rec.hideMediaStrip === undefined ||
                            Boolean(slide.hideMediaStrip) === rec.hideMediaStrip);
                        return (
                          <button
                            key={rec.id}
                            type="button"
                            data-testid={`smart-layout-${rec.id}`}
                            onClick={() => {
                              onSwitchLayout(rec.layout, rec.imagePosition, rec.hideMediaStrip);
                              setLayoutMenuOpen(false);
                            }}
                            className={`text-left p-2 rounded-lg border transition-colors cursor-pointer ${
                              isRecActive
                                ? 'border-[#0066B3] bg-[#0066B3]/10'
                                : 'border-[#E2E8F0] bg-white hover:border-[#0066B3]/60'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-[11px] font-bold text-[#061B3A] truncate">
                                {rec.label}
                              </span>
                              <span className="px-1.5 py-0.5 rounded bg-[#F37021]/15 text-[#D95B10] text-[9px] font-bold shrink-0">
                                {rec.badge}
                              </span>
                            </div>
                            <p className="text-[10px] text-slate-600 line-clamp-2 mt-0.5 leading-snug">
                              {rec.reason}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Full 11 Corporate Clean Presets */}
                  <div>
                    <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-slate-100">
                      <p className="text-xs font-bold text-[#061B3A]">
                        Tất cả 11 mẫu bố cục Corporate Clean
                      </p>
                      <span className="text-[11px] text-slate-500">Giữ nguyên nội dung</span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {LAYOUT_PRESETS.map((preset) => {
                        const isActive =
                          preset.layout === slide.layout &&
                          (!preset.imagePosition ||
                            preset.imagePosition === (slide.splitMedia?.imagePosition ?? 'right'));
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            data-testid={`layout-preset-${preset.id}`}
                            onClick={() => {
                              onSwitchLayout(preset.layout, preset.imagePosition);
                              setLayoutMenuOpen(false);
                            }}
                            className={`text-left p-2 rounded-xl border transition-colors cursor-pointer ${
                              isActive
                                ? 'border-[#0066B3] bg-[#0066B3]/5'
                                : 'border-[#E2E8F0] hover:border-[#0066B3]/50 hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-xs font-bold text-[#061B3A] truncate">
                                {preset.label}
                              </span>
                              {isActive && <Check className="w-3.5 h-3.5 text-[#0066B3] shrink-0" />}
                            </div>
                            <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                              {preset.shortDesc}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 5 Corporate Box Styles Popover */}
            <div ref={boxStyleMenuRef} className="relative">
              <button
                type="button"
                data-testid="box-style-btn"
                onClick={() => {
                  setLayoutMenuOpen(false);
                  setBoxStyleMenuOpen((o) => !o);
                }}
                aria-expanded={boxStyleMenuOpen}
                title="Đổi 1 trong 5 kiểu Box nội dung chuẩn doanh nghiệp FPT"
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  boxStyleMenuOpen || slide.boxStyle
                    ? 'bg-[#061B3A] text-white border-[#061B3A]'
                    : 'bg-white text-[#061B3A] border-[#E2E8F0] hover:border-[#0066B3]'
                }`}
              >
                <Layers className="w-3.5 h-3.5 text-[#FF9859]" />
                <span>
                  {slide.boxStyle
                    ? BOX_STYLE_OPTIONS.find((b) => b.id === slide.boxStyle)?.label.split(' ')[0] ??
                      'Kiểu Box'
                    : 'Kiểu Box (5)'}
                </span>
              </button>

              {boxStyleMenuOpen && (
                <div
                  data-testid="box-style-menu"
                  className="fixed left-6 sm:left-96 top-[92px] z-50 w-[330px] rounded-2xl bg-white border border-[#E2E8F0] shadow-xl p-3 space-y-2"
                >
                  <div className="flex items-center justify-between pb-1.5 border-b border-slate-100">
                    <p className="text-xs font-bold text-[#061B3A]">
                      5 kiểu Box nội dung doanh nghiệp
                    </p>
                    {slide.boxStyle && (
                      <button
                        type="button"
                        onClick={() => {
                          onUpdateSlide({ ...slide, boxStyle: undefined });
                          setBoxStyleMenuOpen(false);
                        }}
                        className="text-[10px] font-semibold text-[#0066B3] hover:underline cursor-pointer"
                      >
                        Mặc định
                      </button>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    {BOX_STYLE_OPTIONS.map((opt) => {
                      const active = slide.boxStyle === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          data-testid={`box-style-opt-${opt.id}`}
                          onClick={() => {
                            onUpdateSlide({
                              ...slide,
                              boxStyle: opt.id as BoxStyleVariant,
                            });
                            setBoxStyleMenuOpen(false);
                          }}
                          className={`w-full text-left p-2 rounded-xl border transition-colors cursor-pointer ${
                            active
                              ? 'border-[#0066B3] bg-[#0066B3]/8'
                              : 'border-[#E2E8F0] hover:border-[#0066B3]/50 hover:bg-[#F4F6F9]/60'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#061B3A]">
                              <span
                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                style={{ backgroundColor: opt.previewAccent }}
                              />
                              {opt.label}
                            </span>
                            {active && <Check className="w-3.5 h-3.5 text-[#0066B3] shrink-0" />}
                          </div>
                          <p className="text-[10.5px] text-slate-500 mt-0.5 leading-snug">
                            {opt.shortDesc}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* 1-Click Auto-Balance Layout Button */}
            <button
              type="button"
              data-testid="auto-balance-btn"
              onClick={onAutoBalanceSlide}
              title="Tự động căn đều kích thước các ô, chuẩn hóa tỷ lệ ảnh không méo và đồng bộ cỡ chữ Mẫu 1"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0DB14B]/10 border border-[#0DB14B]/40 hover:bg-[#0DB14B] hover:text-white text-[11px] font-semibold text-[#067A33] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Cân bằng bố cục</span>
            </button>
          </div>

          {/* Group 2: Quick Inline Text Formatting (Size, Bold, FPT Color, Align) */}
          <div
            aria-label="Định dạng chữ nhanh"
            className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white border border-[#E2E8F0] shrink-0"
          >
            <div className="flex items-center gap-0.5">
              {(['sm', 'md', 'lg', 'xl'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => patchTextStyle({ fontSize: sz })}
                  title={`Cỡ chữ ${sz.toUpperCase()}`}
                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase cursor-pointer ${
                    currentStyle.fontSize === sz
                      ? 'bg-[#0066B3] text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {sz === 'sm' ? 'S' : sz === 'md' ? 'M' : sz === 'lg' ? 'L' : 'XL'}
                </button>
              ))}
            </div>

            <span className="h-3.5 w-px bg-slate-200" aria-hidden="true" />

            <button
              type="button"
              onClick={() => patchTextStyle({ bold: !currentStyle.bold })}
              aria-pressed={Boolean(currentStyle.bold)}
              title="In đậm"
              className={`p-1 rounded cursor-pointer ${
                currentStyle.bold
                  ? 'bg-[#061B3A] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Bold className="w-3 h-3" />
            </button>

            <span className="h-3.5 w-px bg-slate-200" aria-hidden="true" />

            <div className="flex items-center gap-1">
              {FPT_TEXT_COLORS.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  title={c.label}
                  aria-label={`Đổi màu chữ sang ${c.label}`}
                  onClick={() => patchTextStyle({ color: c.hex })}
                  className={`w-3.5 h-3.5 rounded-full cursor-pointer transition-transform ${
                    currentStyle.color === c.hex
                      ? 'ring-2 ring-offset-1 ring-[#F37021] scale-110'
                      : 'hover:scale-110'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>

            <span className="h-3.5 w-px bg-slate-200" aria-hidden="true" />

            <div className="flex items-center gap-0.5">
              {(
                [
                  { align: 'left', icon: AlignLeft, label: 'Căn trái' },
                  { align: 'center', icon: AlignCenter, label: 'Căn giữa' },
                  { align: 'right', icon: AlignRight, label: 'Căn phải' },
                ] as const
              ).map(({ align, icon: Icon, label }) => (
                <button
                  key={align}
                  type="button"
                  title={label}
                  aria-label={label}
                  onClick={() => patchTextStyle({ align })}
                  className={`p-1 rounded cursor-pointer ${
                    currentStyle.align === align
                      ? 'bg-[#0066B3] text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-3 h-3" />
                </button>
              ))}
            </div>
          </div>

          {/* Group 3: Position Lock / Reset + Deep Form Editor + JSON Project Save/Load */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                onUpdateSlide({ ...slide, positionsLocked: !isPositionsLocked })
              }
              aria-pressed={isPositionsLocked}
              title={isPositionsLocked ? 'Mở khóa kéo thả vị trí' : 'Khóa vị trí các khối'}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isPositionsLocked
                  ? 'bg-[#061B3A] text-white border-[#061B3A]'
                  : 'bg-white text-slate-700 border-[#E2E8F0] hover:bg-slate-50'
              }`}
            >
              {isPositionsLocked ? (
                <Lock className="w-3 h-3 text-[#FF9859]" />
              ) : (
                <Unlock className="w-3 h-3 text-slate-500" />
              )}
              <span>{isPositionsLocked ? 'Đã khóa' : 'Khóa'}</span>
            </button>

            {hiddenElementsCount > 0 && (
              <button
                type="button"
                data-testid="restore-hidden-elements-btn"
                onClick={onRestoreHiddenElements}
                title="Khôi phục tất cả phần tử đã xóa trên slide này"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-orange-50 border border-[#F37021]/40 hover:bg-[#F37021] hover:text-white text-[11px] font-semibold text-[#C84E0E] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Hiện lại ({hiddenElementsCount})</span>
              </button>
            )}

            {hasBlockTransforms && (
              <button
                type="button"
                onClick={() => onUpdateSlide({ ...slide, blockTransforms: {} })}
                title="Đưa tất cả các khối về vị trí lưới chuẩn"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#0066B3] text-[11px] font-semibold text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Move className="w-3 h-3 text-[#0066B3]" />
                <span>Đặt lại</span>
              </button>
            )}

            <button
              type="button"
              data-testid="open-detail-drawer-btn"
              onClick={onToggleEditorDrawer}
              aria-pressed={isEditorDrawerOpen}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isEditorDrawerOpen
                  ? 'bg-[#0066B3] text-white border-[#0066B3]'
                  : 'bg-white text-slate-700 border-[#E2E8F0] hover:border-[#0066B3]'
              }`}
            >
              <SlidersHorizontal className="w-3 h-3" />
              <span>Số liệu & Ghi chú</span>
            </button>

            <button
              type="button"
              data-testid="export-json-btn"
              onClick={onExportProjectJson}
              title="Xuất toàn bộ dự án (slides, bố cục, ảnh, vị trí) ra file JSON"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#0DB14B] text-[11px] font-semibold text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileJson className="w-3 h-3 text-[#0DB14B]" />
              <span>Xuất JSON</span>
            </button>

            <button
              type="button"
              data-testid="import-json-btn"
              onClick={() => jsonInputRef.current?.click()}
              title="Nhập lại file dự án JSON đã lưu"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#0066B3] text-[11px] font-semibold text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Upload className="w-3 h-3 text-[#0066B3]" />
              <span>Nhập</span>
            </button>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                title="Khôi phục toàn bộ slide gốc theo báo cáo FPT - Nhóm 5"
                className="inline-flex items-center gap-1 px-1.5 py-1 rounded-lg border border-transparent hover:border-slate-300 text-[11px] font-medium text-slate-500 hover:text-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Gốc</span>
              </button>
            ) : (
              <div className="inline-flex items-center gap-1 bg-white border border-[#F37021] rounded-lg px-2 py-0.5">
                <span className="text-[11px] font-semibold text-[#F37021]">Gốc?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetAllProject();
                    setConfirmReset(false);
                  }}
                  className="px-1.5 py-0.5 rounded bg-[#F37021] text-white text-[10px] font-bold cursor-pointer"
                >
                  OK
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-semibold cursor-pointer"
                >
                  Hủy
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
