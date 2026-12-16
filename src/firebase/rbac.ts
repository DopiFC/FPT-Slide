import type { SlideData } from '../types/presentation';

export const FIXED_ADMIN_EMAIL = 'nhgb2605@gmail.com';
export const PROVISIONED_USER_DOMAIN = 'fpt-deck.app';

export type UserRole = 'admin' | 'editor' | 'viewer';
export type EditorAuthMethod = 'google' | 'password';

export interface MinimalAuthUser {
  uid?: string;
  email?: string | null;
  emailVerified?: boolean;
  providerData?: Array<{ providerId?: string | null }>;
}

export interface CollaboratorPresenceRecord {
  uid: string;
  deckId: string;
  email: string;
  displayName: string;
  photoURL: string;
  role: 'admin' | 'editor';
  currentSlideId: number;
  isEditing: boolean;
  activeField: string;
  activeLabel: string;
  cursorX: number;
  cursorY: number;
  accentColor: string;
  lastActiveMs: number;
}

const COLLABORATOR_PALETTE = [
  '#F37021', // FPT Orange
  '#0DB14B', // FPT Green
  '#7C3AED', // Violet
  '#E11D48', // Rose
  '#0891B2', // Cyan
  '#D97706', // Amber
] as const;

export function pickCollaboratorColor(seed: string, role?: 'admin' | 'editor'): string {
  if (role === 'admin') return '#0066B3'; // FPT Blue for Admin
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return COLLABORATOR_PALETTE[hash % COLLABORATOR_PALETTE.length];
}

export function describeEditingField(fieldKey: string | null | undefined): string {
  const key = (fieldKey ?? '').trim();
  if (!key) return '';
  if (key === 'title') return 'Đang sửa Tiêu đề slide';
  if (key === 'subtitle') return 'Đang sửa Phụ đề';
  if (key === 'kicker') return 'Đang sửa Nhãn đầu mục';
  if (key.startsWith('kpi')) return 'Đang sửa Chỉ số KPI';
  if (key.startsWith('tab')) return 'Đang sửa Nội dung Tab';
  if (key.startsWith('quote')) return 'Đang sửa Trích dẫn';
  if (key.startsWith('timeline')) return 'Đang sửa Mốc thời gian';
  if (key.startsWith('compare') || key.startsWith('col')) return 'Đang sửa Bảng so sánh';
  if (key.startsWith('drag:')) return 'Đang kéo vị trí khối';
  if (key.startsWith('resize:')) return 'Đang đổi kích thước khối';
  if (key.startsWith('free:') || key.startsWith('block')) return 'Đang sửa Khối nội dung';
  if (key === 'drawer:chart') return 'Đang chỉnh Biểu đồ & Số liệu';
  if (key === 'drawer:table') return 'Đang chỉnh Bảng dữ liệu';
  if (key === 'drawer:notes') return 'Đang sửa Ghi chú diễn giả';
  if (key.startsWith('drawer:')) return 'Đang chỉnh Số liệu chi tiết';
  if (key.startsWith('image:')) return 'Đang thay Hình ảnh';
  return 'Đang chỉnh nội dung';
}

export function shouldAcceptRemoteSlideUpdate(
  remoteUpdatedBy: string | undefined,
  localNormalizedEmail: string | null,
  localDirtyUntilMs: number,
  nowMs: number = Date.now()
): boolean {
  const remoteEmail = remoteUpdatedBy ? normalizeEmail(remoteUpdatedBy) : '';
  // Edits from ANOTHER collaborator always apply immediately (never suppressed by local echo guard)
  if (remoteEmail && localNormalizedEmail && remoteEmail !== localNormalizedEmail) {
    return true;
  }
  if (!localNormalizedEmail) {
    return true;
  }
  return nowMs >= localDirtyUntilMs;
}

export interface AllowedEditorRecord {
  email: string;
  username: string;
  displayName: string;
  authMethod: EditorAuthMethod;
  provisionedUid: string;
  addedBy: string;
  addedAtMs: number | null;
}

export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

export function isValidEmailAddress(raw: string): boolean {
  const normalized = normalizeEmail(raw);
  if (normalized.length < 5 || normalized.length > 160) return false;
  return /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(normalized);
}

/**
 * Chấp nhận cả tên đăng nhập ngắn (vd: nhom5_lan) lẫn email đầy đủ (vd: lan@gmail.com).
 * Tên đăng nhập ngắn tự quy đổi thành `<user>@fpt-deck.app` để xác thực an toàn qua Firebase Auth.
 */
export function resolveLoginIdentifierToEmail(
  rawInput: string
): { email: string; username: string } | null {
  const cleaned = rawInput.trim().toLowerCase();
  if (!cleaned) return null;

  if (cleaned.includes('@')) {
    if (!isValidEmailAddress(cleaned)) return null;
    const suffix = `@${PROVISIONED_USER_DOMAIN}`;
    const shortName = cleaned.endsWith(suffix) ? cleaned.slice(0, -suffix.length) : cleaned;
    return { email: cleaned, username: shortName };
  }

  // Short username: 3..40 chars, lowercase letters, digits, dot, underscore, hyphen
  if (!/^[a-z0-9][a-z0-9._-]{1,38}[a-z0-9]$/.test(cleaned) && !/^[a-z0-9]{3,40}$/.test(cleaned)) {
    return null;
  }

  const email = `${cleaned}@${PROVISIONED_USER_DOMAIN}`;
  if (!isValidEmailAddress(email)) return null;
  return { email, username: cleaned };
}

export function validateProvisionedPassword(password: string): {
  ok: boolean;
  message?: string;
} {
  if (password.length < 6) {
    return { ok: false, message: 'Mật khẩu phải có tối thiểu 6 ký tự.' };
  }
  if (password.length > 128) {
    return { ok: false, message: 'Mật khẩu không được vượt quá 128 ký tự.' };
  }
  return { ok: true };
}

export function generateStrongPassword(length = 10): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789@#$%';
  const targetLen = Math.max(8, Math.min(24, length));
  const bytes = new Uint8Array(targetLen);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < targetLen; i += 1) {
      bytes[i] = (i * 37 + 19) % 256;
    }
  }
  let out = '';
  for (let i = 0; i < targetLen; i += 1) {
    out += alphabet[bytes[i] % alphabet.length];
  }
  return out;
}

export function isPasswordAuthProvider(user: MinimalAuthUser | null): boolean {
  if (!user?.providerData || user.providerData.length === 0) return false;
  return user.providerData.some((p) => p.providerId === 'password');
}

/**
 * Xác định vai trò 3 cấp:
 * - Admin cố định: nhgb2605@gmail.com (bắt buộc emailVerified === true từ Google)
 * - Editor (Google): emailVerified === true và có mặt trong allowed_editors
 * - Editor (User/Password do Admin cấp): providerId === 'password' và khớp document + provisionedUid trong allowed_editors
 * - Viewer / Guest: mọi trường hợp còn lại
 */
export function resolveUserRole(
  user: MinimalAuthUser | null,
  isInAllowedEditors: boolean
): UserRole {
  if (!user || !user.email) {
    return 'viewer';
  }
  const email = normalizeEmail(user.email);

  if (user.emailVerified === true) {
    if (email === FIXED_ADMIN_EMAIL) {
      return 'admin';
    }
    if (isInAllowedEditors) {
      return 'editor';
    }
    return 'viewer';
  }

  // Tài khoản User/Password do Admin cấp (không bao giờ được leo thang lên admin)
  if (isPasswordAuthProvider(user) && isInAllowedEditors && email !== FIXED_ADMIN_EMAIL) {
    return 'editor';
  }

  return 'viewer';
}

export function canUserEdit(role: UserRole): boolean {
  return role === 'admin' || role === 'editor';
}

export function canManageEditors(role: UserRole): boolean {
  return role === 'admin';
}

/**
 * Loại bỏ đệ quy mọi thuộc tính undefined để tương thích tuyệt đối với Firestore native Map/List.
 */
export function stripUndefinedDeep<T>(value: T): T {
  if (value === null || typeof value !== 'object') {
    return value;
  }
  if (Array.isArray(value)) {
    return value
      .filter((item) => item !== undefined)
      .map((item) => stripUndefinedDeep(item)) as unknown as T;
  }
  const out: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
    if (val !== undefined) {
      out[key] = stripUndefinedDeep(val);
    }
  }
  return out as T;
}

/**
 * Ghép danh sách slide từ Firestore subcollection với mảng slideOrder của deck metadata.
 */
export function mergeCloudSlidesWithOrder(
  cloudSlidesById: Record<string, SlideData>,
  slideOrder: string[] | null,
  fallbackSlides: SlideData[]
): SlideData[] {
  const cloudEntries = Object.values(cloudSlidesById);
  if (cloudEntries.length === 0 && (!slideOrder || slideOrder.length === 0)) {
    return fallbackSlides;
  }

  const fallbackById = new Map<string, SlideData>(
    fallbackSlides.map((s) => [String(s.id), s])
  );

  const orderedIds =
    slideOrder && slideOrder.length > 0
      ? slideOrder
      : Object.keys(cloudSlidesById).sort((a, b) => Number(a) - Number(b));

  const seen = new Set<string>();
  const result: SlideData[] = [];

  for (const rawId of orderedIds) {
    const id = String(rawId);
    if (seen.has(id)) continue;
    const matched = cloudSlidesById[id] ?? fallbackById.get(id);
    if (matched) {
      seen.add(id);
      result.push(matched);
    }
  }

  for (const [id, slide] of Object.entries(cloudSlidesById)) {
    if (!seen.has(id)) {
      seen.add(id);
      result.push(slide);
    }
  }

  return result.length > 0 ? result : fallbackSlides;
}

/**
 * Tạo liên kết chỉ xem (xóa query param nội bộ không cần thiết, giữ URL sạch).
 */
export function buildViewOnlyShareUrl(currentHref: string): string {
  try {
    const url = new URL(currentHref);
    url.searchParams.delete('demoRole');
    url.searchParams.delete('mode');
    url.hash = '';
    return url.toString();
  } catch {
    return currentHref;
  }
}

export function isPresenceFresh(
  lastActiveMs: number,
  nowMs: number = Date.now(),
  ttlMs: number = 120_000
): boolean {
  if (!Number.isFinite(lastActiveMs) || lastActiveMs <= 0) return true;
  return nowMs - lastActiveMs <= ttlMs;
}
