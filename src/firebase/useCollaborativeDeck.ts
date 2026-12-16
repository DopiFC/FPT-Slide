import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import type { ImageAssetKey, SlideData } from '../types/presentation';
import {
  ADMIN_EMAIL,
  auth,
  db,
  DECK_ID,
  DEFAULT_DECK_TITLE,
  getProvisionerAuth,
  googleProvider,
  isFirebaseConfigured,
  testFirestoreConnection,
} from './config';
import { logFirestoreError, OperationType } from './errorHandler';
import {
  canManageEditors,
  canUserEdit,
  isPasswordAuthProvider,
  isPresenceFresh,
  isValidEmailAddress,
  mergeCloudSlidesWithOrder,
  normalizeEmail,
  resolveLoginIdentifierToEmail,
  resolveUserRole,
  stripUndefinedDeep,
  validateProvisionedPassword,
  type AllowedEditorRecord,
  type CollaboratorPresenceRecord,
  type UserRole,
} from './rbac';

export type CloudSyncState = 'idle' | 'syncing' | 'saved' | 'offline' | 'error';

export interface AuthUserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
}

export interface ProvisionedCredentialsSummary {
  username: string;
  email: string;
  password: string;
  displayName: string;
}

interface UseCollaborativeDeckOptions {
  defaultSlides: SlideData[];
  currentSlideId: number;
  isEditMode: boolean;
  onCloudStateApplied: (payload: {
    slides: SlideData[];
    customLogoUrl: string | null;
    customImages: Partial<Record<ImageAssetKey, string>>;
  }) => void;
  onStatusFlash: (msg: string) => void;
}

const SLIDE_DEBOUNCE_MS = 550;
const PRESENCE_HEARTBEAT_MS = 35_000;

export function useCollaborativeDeck({
  defaultSlides,
  currentSlideId,
  isEditMode,
  onCloudStateApplied,
  onStatusFlash,
}: UseCollaborativeDeckOptions) {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(!isFirebaseConfigured);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSigningIn, setIsSigningIn] = useState<boolean>(false);

  // Chế độ Demo Nội bộ chỉ kích hoạt khi chưa cấu hình Firebase
  const [isLocalDemoMode, setIsLocalDemoMode] = useState<boolean>(!isFirebaseConfigured);
  const [demoRole, setDemoRole] = useState<UserRole>('viewer');
  const [demoEditors, setDemoEditors] = useState<AllowedEditorRecord[]>([
    {
      email: 'nhom5_editor@fpt-deck.app',
      username: 'nhom5_editor',
      displayName: 'Cộng tác viên Nhóm 5',
      authMethod: 'password',
      provisionedUid: 'demo-uid-1',
      addedBy: ADMIN_EMAIL,
      addedAtMs: Date.now(),
    },
  ]);

  // Trạng thái quyền từ Firestore allowed_editors/{email}
  const [isEmailAllowed, setIsEmailAllowed] = useState<boolean>(false);
  const [allowedEditors, setAllowedEditors] = useState<AllowedEditorRecord[]>([]);

  // Trạng thái đồng bộ Cloud
  const [isCloudSeeded, setIsCloudSeeded] = useState<boolean>(false);
  const [syncState, setSyncState] = useState<CloudSyncState>(
    isFirebaseConfigured ? 'idle' : 'offline'
  );
  const [isSeedingCloud, setIsSeedingCloud] = useState<boolean>(false);
  const [presenceList, setPresenceList] = useState<CollaboratorPresenceRecord[]>([]);

  // Bộ đệm snapshot từ Firestore để hợp nhất slides + slideOrder mà không tạo vòng lặp ghi
  const cloudMetaRef = useRef<{
    slideOrder: string[] | null;
    logoUrl: string | null;
    customImages: Partial<Record<ImageAssetKey, string>>;
    exists: boolean;
  }>({
    slideOrder: null,
    logoUrl: null,
    customImages: {},
    exists: false,
  });
  const cloudSlidesMapRef = useRef<Record<string, SlideData>>({});
  const pendingSlideTimersRef = useRef<Map<string, number>>(new Map());
  const activeSlideDirtyUntilRef = useRef<Map<string, number>>(new Map());
  const onCloudStateAppliedRef = useRef(onCloudStateApplied);
  onCloudStateAppliedRef.current = onCloudStateApplied;

  const onStatusFlashRef = useRef(onStatusFlash);
  onStatusFlashRef.current = onStatusFlash;

  // 1. Kiểm tra kết nối Firestore 1 lần duy nhất khi khởi động
  useEffect(() => {
    if (!isFirebaseConfigured) return;
    testFirestoreConnection().then((ok) => {
      if (!ok) {
        setSyncState('offline');
      }
    });
  }, []);

  // 2. Lắng nghe trạng thái đăng nhập (Firebase Auth — cả Google lẫn User/Password)
  useEffect(() => {
    if (!auth || isLocalDemoMode) {
      setAuthReady(true);
      return;
    }
    const unsub = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
      if (!user) {
        setIsEmailAllowed(false);
        setAllowedEditors([]);
        setPresenceList([]);
      }
    });
    return () => unsub();
  }, [isLocalDemoMode]);

  const normalizedUserEmail = useMemo(() => {
    if (isLocalDemoMode) {
      if (demoRole === 'admin') return ADMIN_EMAIL;
      if (demoRole === 'editor') return 'nhom5_editor@fpt-deck.app';
      return null;
    }
    return firebaseUser?.email ? normalizeEmail(firebaseUser.email) : null;
  }, [firebaseUser, isLocalDemoMode, demoRole]);

  // 3. Kiểm tra realtime tài liệu allowed_editors/{email} của chính người dùng đang đăng nhập
  useEffect(() => {
    if (isLocalDemoMode || !db || !firebaseUser?.email) {
      setIsEmailAllowed(false);
      return;
    }
    const email = normalizeEmail(firebaseUser.email);
    const isPasswordUser = isPasswordAuthProvider(firebaseUser);

    if (firebaseUser.emailVerified && email === ADMIN_EMAIL) {
      setIsEmailAllowed(true);
      return;
    }
    if (!firebaseUser.emailVerified && !isPasswordUser) {
      setIsEmailAllowed(false);
      return;
    }

    const editorRef = doc(db, 'allowed_editors', email);
    const unsub = onSnapshot(
      editorRef,
      (snap) => {
        if (!snap.exists()) {
          setIsEmailAllowed(false);
          return;
        }
        const data = snap.data();
        if (isPasswordUser) {
          // Bắt buộc khớp authMethod === 'password' và provisionedUid === uid hiện tại
          const valid =
            data?.authMethod === 'password' &&
            typeof data?.provisionedUid === 'string' &&
            data.provisionedUid === firebaseUser.uid;
          setIsEmailAllowed(valid);
        } else {
          // Tài khoản Google đã xác thực
          const valid = !data?.authMethod || data.authMethod === 'google';
          setIsEmailAllowed(valid);
        }
      },
      (err) => {
        logFirestoreError(err, OperationType.GET, `allowed_editors/${email}`);
        setIsEmailAllowed(false);
      }
    );
    return () => unsub();
  }, [firebaseUser, isLocalDemoMode]);

  // Vai trò hiệu lực 3 cấp
  const role: UserRole = useMemo(() => {
    if (isLocalDemoMode) return demoRole;
    return resolveUserRole(firebaseUser, isEmailAllowed);
  }, [isLocalDemoMode, demoRole, firebaseUser, isEmailAllowed]);

  const canEdit = canUserEdit(role);
  const isAdmin = canManageEditors(role);

  const userProfile: AuthUserProfile | null = useMemo(() => {
    if (isLocalDemoMode) {
      if (demoRole === 'viewer') return null;
      return {
        uid: demoRole === 'admin' ? 'demo-admin' : 'demo-editor',
        email: demoRole === 'admin' ? ADMIN_EMAIL : 'nhom5_editor@fpt-deck.app',
        displayName: demoRole === 'admin' ? 'Admin FPT (Demo)' : 'Cộng tác viên Nhóm 5 (Demo)',
        photoURL: '',
      };
    }
    if (!firebaseUser || !firebaseUser.email) return null;
    return {
      uid: firebaseUser.uid,
      email: normalizeEmail(firebaseUser.email),
      displayName: firebaseUser.displayName || firebaseUser.email.split('@')[0] || 'Thành viên',
      photoURL: firebaseUser.photoURL || '',
    };
  }, [isLocalDemoMode, demoRole, firebaseUser]);

  // Helper áp dụng trạng thái từ Cloud ra UI
  const applyMergedCloudState = useCallback(() => {
    if (!cloudMetaRef.current.exists && Object.keys(cloudSlidesMapRef.current).length === 0) {
      return;
    }
    const merged = mergeCloudSlidesWithOrder(
      cloudSlidesMapRef.current,
      cloudMetaRef.current.slideOrder,
      defaultSlides
    );
    onCloudStateAppliedRef.current({
      slides: merged,
      customLogoUrl: cloudMetaRef.current.logoUrl,
      customImages: cloudMetaRef.current.customImages,
    });
  }, [defaultSlides]);

  // 4. Lắng nghe realtime metadata `presentations/fpt-deck`
  useEffect(() => {
    if (isLocalDemoMode || !db) return;
    const deckRef = doc(db, 'presentations', DECK_ID);
    const unsub = onSnapshot(
      deckRef,
      (snap) => {
        if (!snap.exists()) {
          cloudMetaRef.current.exists = false;
          setIsCloudSeeded(false);
          return;
        }
        const raw = snap.data();
        cloudMetaRef.current = {
          exists: true,
          slideOrder: Array.isArray(raw.slideOrder) ? raw.slideOrder.map(String) : null,
          logoUrl: typeof raw.logoUrl === 'string' && raw.logoUrl.length > 0 ? raw.logoUrl : null,
          customImages:
            raw.customImages && typeof raw.customImages === 'object'
              ? (raw.customImages as Partial<Record<ImageAssetKey, string>>)
              : {},
        };
        setIsCloudSeeded(true);
        applyMergedCloudState();
      },
      (err) => {
        logFirestoreError(err, OperationType.GET, `presentations/${DECK_ID}`);
      }
    );
    return () => unsub();
  }, [isLocalDemoMode, applyMergedCloudState]);

  // 5. Lắng nghe realtime từng document slide `presentations/fpt-deck/slides`
  useEffect(() => {
    if (isLocalDemoMode || !db) return;
    const slidesQuery = query(
      collection(db, 'presentations', DECK_ID, 'slides'),
      where('isPublic', '==', true),
      limit(100)
    );
    const unsub = onSnapshot(
      slidesQuery,
      (snap) => {
        const now = Date.now();
        const nextMap: Record<string, SlideData> = {};
        snap.forEach((docSnap) => {
          const payload = docSnap.data();
          if (payload && payload.data && typeof payload.data === 'object') {
            const sid = String(payload.slideId ?? docSnap.id);
            const dirtyUntil = activeSlideDirtyUntilRef.current.get(sid) ?? 0;
            if (dirtyUntil > now && cloudSlidesMapRef.current[sid]) {
              nextMap[sid] = cloudSlidesMapRef.current[sid];
            } else {
              nextMap[sid] = payload.data as SlideData;
            }
          }
        });
        cloudSlidesMapRef.current = nextMap;
        if (Object.keys(nextMap).length > 0) {
          applyMergedCloudState();
        }
      },
      (err) => {
        logFirestoreError(err, OperationType.LIST, `presentations/${DECK_ID}/slides`);
      }
    );
    return () => unsub();
  }, [isLocalDemoMode, applyMergedCloudState]);

  // 6. Chỉ Admin mới subscribe danh sách `allowed_editors`
  useEffect(() => {
    if (isLocalDemoMode) {
      setAllowedEditors(demoEditors);
      return;
    }
    if (!db || !isAdmin) {
      setAllowedEditors([]);
      return;
    }
    const editorsQuery = query(
      collection(db, 'allowed_editors'),
      where('addedBy', '==', ADMIN_EMAIL),
      limit(100)
    );
    const unsub = onSnapshot(
      editorsQuery,
      (snap) => {
        const list: AllowedEditorRecord[] = [];
        snap.forEach((docSnap) => {
          const data = docSnap.data();
          const ts = data.addedAt instanceof Timestamp ? data.addedAt.toMillis() : null;
          list.push({
            email: String(data.email ?? docSnap.id),
            username: String(data.username ?? ''),
            displayName: String(data.displayName ?? ''),
            authMethod: data.authMethod === 'password' ? 'password' : 'google',
            provisionedUid: String(data.provisionedUid ?? ''),
            addedBy: String(data.addedBy ?? ADMIN_EMAIL),
            addedAtMs: ts,
          });
        });
        list.sort((a, b) => a.email.localeCompare(b.email));
        setAllowedEditors(list);
      },
      (err) => {
        logFirestoreError(err, OperationType.LIST, 'allowed_editors');
      }
    );
    return () => unsub();
  }, [isLocalDemoMode, demoEditors, isAdmin]);

  // 7. Lắng nghe Presence UI (chỉ kích hoạt cho Admin & Editor để bảo vệ PII)
  useEffect(() => {
    if (isLocalDemoMode || !db || !canEdit || !isCloudSeeded) {
      setPresenceList([]);
      return;
    }
    const presenceQuery = query(
      collection(db, 'presentations', DECK_ID, 'presence'),
      where('deckId', '==', DECK_ID),
      limit(50)
    );
    const unsub = onSnapshot(
      presenceQuery,
      (snap) => {
        const now = Date.now();
        const active: CollaboratorPresenceRecord[] = [];
        snap.forEach((docSnap) => {
          const data = docSnap.data();
          const lastActiveMs =
            data.lastActive instanceof Timestamp ? data.lastActive.toMillis() : now;
          if (isPresenceFresh(lastActiveMs, now)) {
            active.push({
              uid: String(data.uid ?? docSnap.id),
              deckId: DECK_ID,
              email: String(data.email ?? ''),
              displayName: String(data.displayName ?? 'Cộng tác viên'),
              photoURL: String(data.photoURL ?? ''),
              role: data.role === 'admin' ? 'admin' : 'editor',
              currentSlideId: Number(data.currentSlideId ?? 1),
              isEditing: Boolean(data.isEditing),
              lastActiveMs,
            });
          }
        });
        setPresenceList(active);
      },
      (err) => {
        logFirestoreError(err, OperationType.LIST, `presentations/${DECK_ID}/presence`);
      }
    );
    return () => unsub();
  }, [isLocalDemoMode, canEdit, isCloudSeeded]);

  // 8. Gửi Presence heartbeat khi chuyển slide / đổi chế độ
  useEffect(() => {
    if (isLocalDemoMode || !db || !canEdit || !isCloudSeeded || !userProfile) return;
    const presenceRef = doc(db, 'presentations', DECK_ID, 'presence', userProfile.uid);
    const presenceRole: 'admin' | 'editor' = isAdmin ? 'admin' : 'editor';

    const pushPresence = () => {
      setDoc(presenceRef, {
        uid: userProfile.uid,
        deckId: DECK_ID,
        email: userProfile.email,
        displayName: userProfile.displayName.slice(0, 120),
        photoURL: userProfile.photoURL.slice(0, 500),
        role: presenceRole,
        currentSlideId: Math.max(1, Math.floor(currentSlideId)),
        isEditing: isEditMode,
        lastActive: serverTimestamp(),
      }).catch((err) => {
        logFirestoreError(
          err,
          OperationType.WRITE,
          `presentations/${DECK_ID}/presence/${userProfile.uid}`
        );
      });
    };

    pushPresence();
    const timer = window.setInterval(pushPresence, PRESENCE_HEARTBEAT_MS);
    return () => {
      window.clearInterval(timer);
    };
  }, [isLocalDemoMode, canEdit, isCloudSeeded, userProfile, isAdmin, currentSlideId, isEditMode]);

  const clearMyPresence = useCallback(async () => {
    if (isLocalDemoMode || !db || !userProfile || !canEdit) return;
    try {
      await deleteDoc(doc(db, 'presentations', DECK_ID, 'presence', userProfile.uid));
    } catch {
      // Bỏ qua lỗi khi đã mất phiên đăng nhập
    }
  }, [isLocalDemoMode, userProfile, canEdit]);

  // 9A. Đăng nhập bằng User + Password (do Admin cấp)
  const signInWithCredentials = useCallback(
    async (
      rawIdentifier: string,
      password: string
    ): Promise<{ ok: boolean; message: string }> => {
      const resolved = resolveLoginIdentifierToEmail(rawIdentifier);
      if (!resolved) {
        return {
          ok: false,
          message:
            'Tên đăng nhập không hợp lệ (nhập User từ 3–40 ký tự chữ/số hoặc email đã được Admin cấp).',
        };
      }
      if (!password) {
        return { ok: false, message: 'Vui lòng nhập mật khẩu.' };
      }

      if (isLocalDemoMode) {
        setDemoRole('editor');
        onStatusFlashRef.current('Chế độ Demo: Đã đăng nhập Cộng tác viên');
        return { ok: true, message: 'Đăng nhập thành công!' };
      }

      if (!auth || !db) {
        return { ok: false, message: 'Hệ thống xác thực chưa sẵn sàng. Vui lòng tải lại trang.' };
      }

      setIsSigningIn(true);
      setAuthError(null);
      try {
        const cred = await signInWithEmailAndPassword(auth, resolved.email, password);
        // Kiểm tra ngay quyền truy cập trên Firestore allowed_editors/{email}
        const editorSnap = await getDoc(doc(db, 'allowed_editors', resolved.email));
        const editorData = editorSnap.exists() ? editorSnap.data() : null;
        const isGranted = Boolean(
          editorData &&
            editorData.authMethod === 'password' &&
            typeof editorData.provisionedUid === 'string' &&
            editorData.provisionedUid === cred.user.uid
        );

        if (!isGranted) {
          await firebaseSignOut(auth);
          return {
            ok: false,
            message:
              'Tài khoản này chưa được Admin cấp quyền hoặc đã bị thu hồi. Lưu ý: User chỉ đăng nhập được khi được Admin cấp.',
          };
        }

        const label =
          (typeof editorData?.displayName === 'string' && editorData.displayName.trim()) ||
          resolved.username;
        onStatusFlashRef.current(`Chào mừng ${label} — Đã bật quyền chỉnh sửa`);
        return { ok: true, message: 'Đăng nhập thành công!' };
      } catch (err) {
        const code = (err as { code?: string })?.code ?? '';
        if (
          code === 'auth/invalid-credential' ||
          code === 'auth/wrong-password' ||
          code === 'auth/user-not-found' ||
          code === 'auth/invalid-email'
        ) {
          return {
            ok: false,
            message:
              'Sai tên đăng nhập/mật khẩu hoặc tài khoản chưa được Admin cấp. Lưu ý: User chỉ đăng nhập được khi được Admin cấp.',
          };
        }
        if (code === 'auth/too-many-requests') {
          return {
            ok: false,
            message: 'Bạn đã thử sai quá nhiều lần. Vui lòng đợi ít phút rồi thử lại.',
          };
        }
        if (code === 'auth/network-request-failed') {
          return {
            ok: false,
            message: 'Không thể kết nối máy chủ xác thực. Vui lòng kiểm tra mạng internet.',
          };
        }
        return {
          ok: false,
          message: 'Không thể đăng nhập lúc này. Vui lòng kiểm tra lại thông tin tài khoản.',
        };
      } finally {
        setIsSigningIn(false);
      }
    },
    [isLocalDemoMode]
  );

  // 9B. Đăng nhập bằng Google (Popup — dành cho Admin cố định & cộng tác viên Google Email)
  const signInWithGoogle = useCallback(async (): Promise<{ ok: boolean; message?: string }> => {
    if (isLocalDemoMode) {
      setDemoRole('admin');
      onStatusFlashRef.current('Chế độ Demo: Đã chuyển sang vai trò Admin');
      return { ok: true };
    }
    if (!auth) return { ok: false, message: 'Chưa sẵn sàng kết nối Google Auth.' };
    setIsSigningIn(true);
    setAuthError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const email = result.user.email ? normalizeEmail(result.user.email) : '';
      if (email === ADMIN_EMAIL) {
        onStatusFlashRef.current('Đăng nhập Admin thành công');
      } else {
        onStatusFlashRef.current(`Đã đăng nhập: ${email}`);
      }
      return { ok: true };
    } catch (err) {
      const code = (err as { code?: string })?.code ?? '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setAuthError(null);
        return { ok: false };
      }
      const msg =
        code === 'auth/popup-blocked'
          ? 'Trình duyệt đang chặn cửa sổ đăng nhập Google. Vui lòng cho phép popup.'
          : 'Không thể đăng nhập Google. Vui lòng thử lại.';
      setAuthError(msg);
      return { ok: false, message: msg };
    } finally {
      setIsSigningIn(false);
    }
  }, [isLocalDemoMode]);

  const signOutUser = useCallback(async () => {
    if (isLocalDemoMode) {
      setDemoRole('viewer');
      onStatusFlashRef.current('Chế độ Demo: Đã chuyển về Khách xem');
      return;
    }
    await clearMyPresence();
    if (!auth) return;
    try {
      await firebaseSignOut(auth);
      onStatusFlashRef.current('Đã đăng xuất tài khoản');
    } catch {
      // ignore
    }
  }, [isLocalDemoMode, clearMyPresence]);

  // 10. Khởi tạo / Đồng bộ toàn bộ bộ slide lên Cloud (Admin, 1 batch nguyên tử)
  const seedSlidesToCloud = useCallback(
    async (
      slidesToSeed: SlideData[],
      logoUrl: string | null,
      customImages: Partial<Record<ImageAssetKey, string>>,
      silent = false
    ): Promise<boolean> => {
      if (isLocalDemoMode) {
        if (!silent) onStatusFlashRef.current('Chế độ Demo: Đã lưu cục bộ 50 slide');
        return true;
      }
      if (!db || !isAdmin || !normalizedUserEmail) {
        if (!silent) onStatusFlashRef.current('Chỉ Admin mới có quyền khởi tạo Cloud');
        return false;
      }
      setIsSeedingCloud(true);
      setSyncState('syncing');
      try {
        const batch = writeBatch(db);
        const slideOrder = slidesToSeed.map((s) => String(s.id));
        const deckRef = doc(db, 'presentations', DECK_ID);

        batch.set(deckRef, {
          title: DEFAULT_DECK_TITLE,
          logoUrl: logoUrl ?? '',
          customImages: stripUndefinedDeep(customImages),
          slideOrder,
          isPublic: true,
          updatedAt: serverTimestamp(),
          updatedBy: normalizedUserEmail,
        });

        const targetIdSet = new Set(slideOrder);
        for (const existingId of Object.keys(cloudSlidesMapRef.current)) {
          if (!targetIdSet.has(existingId)) {
            batch.delete(doc(db, 'presentations', DECK_ID, 'slides', existingId));
          }
        }

        for (const slide of slidesToSeed) {
          const sid = String(slide.id);
          const slideRef = doc(db, 'presentations', DECK_ID, 'slides', sid);
          batch.set(slideRef, {
            slideId: sid,
            deckId: DECK_ID,
            data: stripUndefinedDeep(slide),
            isPublic: true,
            updatedAt: serverTimestamp(),
            updatedBy: normalizedUserEmail,
          });
        }

        await batch.commit();
        setIsCloudSeeded(true);
        setSyncState('saved');
        if (!silent) {
          onStatusFlashRef.current(`Đã đồng bộ ${slidesToSeed.length} slide lên Cloud`);
        }
        return true;
      } catch (err) {
        logFirestoreError(err, OperationType.WRITE, `presentations/${DECK_ID}`);
        setSyncState('error');
        if (!silent) {
          onStatusFlashRef.current('Không thể đồng bộ Cloud. Vui lòng thử lại.');
        }
        return false;
      } finally {
        setIsSeedingCloud(false);
      }
    },
    [isLocalDemoMode, isAdmin, normalizedUserEmail]
  );

  // 11. Lưu riêng 1 slide đã chỉnh sửa (có debounce 550ms chống giật gõ chữ)
  const syncSingleSlide = useCallback(
    (
      updatedSlide: SlideData,
      allCurrentSlides: SlideData[],
      logoUrl: string | null,
      customImages: Partial<Record<ImageAssetKey, string>>
    ) => {
      if (isLocalDemoMode || !db || !canEdit || !normalizedUserEmail) return;
      const firestore = db;

      const sid = String(updatedSlide.id);
      cloudSlidesMapRef.current[sid] = updatedSlide;
      activeSlideDirtyUntilRef.current.set(sid, Date.now() + 1400);

      const prevTimer = pendingSlideTimersRef.current.get(sid);
      if (prevTimer !== undefined) {
        window.clearTimeout(prevTimer);
      }

      setSyncState('syncing');
      const timerId = window.setTimeout(async () => {
        pendingSlideTimersRef.current.delete(sid);
        if (!cloudMetaRef.current.exists) {
          if (isAdmin) {
            await seedSlidesToCloud(allCurrentSlides, logoUrl, customImages, true);
          } else {
            setSyncState('error');
            onStatusFlashRef.current('Admin cần khởi tạo 50 slide lên Cloud trước khi đồng bộ');
          }
          return;
        }
        try {
          const slideRef = doc(firestore, 'presentations', DECK_ID, 'slides', sid);
          await setDoc(slideRef, {
            slideId: sid,
            deckId: DECK_ID,
            data: stripUndefinedDeep(updatedSlide),
            isPublic: true,
            updatedAt: serverTimestamp(),
            updatedBy: normalizedUserEmail,
          });
          setSyncState('saved');
        } catch (err) {
          logFirestoreError(err, OperationType.WRITE, `presentations/${DECK_ID}/slides/${sid}`);
          setSyncState('error');
        }
      }, SLIDE_DEBOUNCE_MS);

      pendingSlideTimersRef.current.set(sid, timerId);
    },
    [isLocalDemoMode, canEdit, normalizedUserEmail, isAdmin, seedSlidesToCloud]
  );

  // 12. Đồng bộ metadata deck (slideOrder, logoUrl, customImages) + thêm/xóa slide
  const syncDeckStructure = useCallback(
    async (payload: {
      slides: SlideData[];
      logoUrl: string | null;
      customImages: Partial<Record<ImageAssetKey, string>>;
      createdOrUpdatedSlide?: SlideData;
      deletedSlideId?: number;
    }) => {
      if (isLocalDemoMode || !db || !canEdit || !normalizedUserEmail) return;

      if (!cloudMetaRef.current.exists) {
        if (isAdmin) {
          await seedSlidesToCloud(payload.slides, payload.logoUrl, payload.customImages, true);
        } else {
          onStatusFlashRef.current('Admin cần khởi tạo 50 slide lên Cloud trước khi đồng bộ');
        }
        return;
      }

      setSyncState('syncing');
      try {
        const batch = writeBatch(db);
        const deckRef = doc(db, 'presentations', DECK_ID);
        const slideOrder = payload.slides.map((s) => String(s.id));

        batch.set(deckRef, {
          title: DEFAULT_DECK_TITLE,
          logoUrl: payload.logoUrl ?? '',
          customImages: stripUndefinedDeep(payload.customImages),
          slideOrder,
          isPublic: true,
          updatedAt: serverTimestamp(),
          updatedBy: normalizedUserEmail,
        });

        if (payload.createdOrUpdatedSlide) {
          const sid = String(payload.createdOrUpdatedSlide.id);
          cloudSlidesMapRef.current[sid] = payload.createdOrUpdatedSlide;
          batch.set(doc(db, 'presentations', DECK_ID, 'slides', sid), {
            slideId: sid,
            deckId: DECK_ID,
            data: stripUndefinedDeep(payload.createdOrUpdatedSlide),
            isPublic: true,
            updatedAt: serverTimestamp(),
            updatedBy: normalizedUserEmail,
          });
        }

        if (payload.deletedSlideId !== undefined) {
          const sid = String(payload.deletedSlideId);
          delete cloudSlidesMapRef.current[sid];
          batch.delete(doc(db, 'presentations', DECK_ID, 'slides', sid));
        }

        await batch.commit();
        setSyncState('saved');
      } catch (err) {
        logFirestoreError(err, OperationType.WRITE, `presentations/${DECK_ID}`);
        setSyncState('error');
      }
    },
    [isLocalDemoMode, canEdit, normalizedUserEmail, isAdmin, seedSlidesToCloud]
  );

  // 13A. Admin cấp tài khoản User & Mật khẩu cho Cộng tác viên (dùng secondary Firebase Auth)
  const provisionPasswordEditor = useCallback(
    async (params: {
      usernameOrEmail: string;
      password: string;
      displayName?: string;
    }): Promise<{
      ok: boolean;
      message: string;
      credentials?: ProvisionedCredentialsSummary;
    }> => {
      const resolved = resolveLoginIdentifierToEmail(params.usernameOrEmail);
      if (!resolved) {
        return {
          ok: false,
          message:
            'Tên đăng nhập không hợp lệ (dùng 3–40 ký tự chữ thường, số, ., _, - hoặc email hợp lệ).',
        };
      }
      if (resolved.email === ADMIN_EMAIL) {
        return { ok: false, message: 'Email này đã là Admin cố định của hệ thống.' };
      }
      const pwCheck = validateProvisionedPassword(params.password);
      if (!pwCheck.ok) {
        return { ok: false, message: pwCheck.message || 'Mật khẩu không hợp lệ.' };
      }

      const displayName = (params.displayName?.trim() || resolved.username).slice(0, 120);

      if (isLocalDemoMode) {
        const record: AllowedEditorRecord = {
          email: resolved.email,
          username: resolved.username,
          displayName,
          authMethod: 'password',
          provisionedUid: `demo-${Date.now()}`,
          addedBy: ADMIN_EMAIL,
          addedAtMs: Date.now(),
        };
        setDemoEditors((prev) => [...prev.filter((e) => e.email !== resolved.email), record]);
        return {
          ok: true,
          message: `Đã cấp tài khoản "${resolved.username}" thành công!`,
          credentials: {
            username: resolved.username,
            email: resolved.email,
            password: params.password,
            displayName,
          },
        };
      }

      if (!db || !isAdmin) {
        return { ok: false, message: 'Chỉ Admin mới có quyền cấp tài khoản cho người dùng.' };
      }

      const provisionerAuth = getProvisionerAuth();
      if (!provisionerAuth) {
        return { ok: false, message: 'Không thể khởi tạo dịch vụ cấp tài khoản.' };
      }

      try {
        let uid = '';
        let reactivated = false;
        try {
          const cred = await createUserWithEmailAndPassword(
            provisionerAuth,
            resolved.email,
            params.password
          );
          uid = cred.user.uid;
          await updateProfile(cred.user, { displayName }).catch(() => {});
          await firebaseSignOut(provisionerAuth).catch(() => {});
        } catch (authErr) {
          const code = (authErr as { code?: string })?.code ?? '';
          if (code === 'auth/email-already-in-use') {
            // Thử đăng nhập bằng chính mật khẩu vừa nhập để khôi phục quyền nếu tài khoản đã từng tạo
            try {
              const existingCred = await signInWithEmailAndPassword(
                provisionerAuth,
                resolved.email,
                params.password
              );
              uid = existingCred.user.uid;
              reactivated = true;
              await firebaseSignOut(provisionerAuth).catch(() => {});
            } catch {
              return {
                ok: false,
                message:
                  'Tên đăng nhập này đã tồn tại trên hệ thống với mật khẩu khác. Hãy chọn tên đăng nhập mới (ví dụ thêm số phía sau) hoặc nhập lại đúng mật khẩu cũ để khôi phục.',
              };
            }
          } else if (code === 'auth/weak-password') {
            return { ok: false, message: 'Mật khẩu quá yếu. Vui lòng nhập tối thiểu 6 ký tự.' };
          } else {
            return {
              ok: false,
              message: 'Không thể tạo tài khoản lúc này. Vui lòng kiểm tra kết nối và thử lại.',
            };
          }
        }

        await setDoc(doc(db, 'allowed_editors', resolved.email), {
          email: resolved.email,
          username: resolved.username.slice(0, 64),
          displayName,
          authMethod: 'password',
          provisionedUid: uid,
          addedAt: serverTimestamp(),
          addedBy: ADMIN_EMAIL,
        });

        return {
          ok: true,
          message: reactivated
            ? `Đã khôi phục quyền chỉnh sửa cho tài khoản "${resolved.username}".`
            : `Đã cấp tài khoản "${resolved.username}" và mở quyền chỉnh sửa thành công!`,
          credentials: {
            username: resolved.username,
            email: resolved.email,
            password: params.password,
            displayName,
          },
        };
      } catch (err) {
        logFirestoreError(err, OperationType.CREATE, `allowed_editors/${resolved.email}`);
        return {
          ok: false,
          message: 'Không thể lưu quyền tài khoản lên Cloud. Vui lòng thử lại.',
        };
      }
    },
    [isLocalDemoMode, isAdmin]
  );

  // 13B. Admin cấp quyền qua Email Google
  const addAllowedEditor = useCallback(
    async (rawEmail: string): Promise<{ ok: boolean; message: string }> => {
      const email = normalizeEmail(rawEmail);
      if (!isValidEmailAddress(email)) {
        return { ok: false, message: 'Email Google không đúng định dạng.' };
      }
      if (email === ADMIN_EMAIL) {
        return { ok: false, message: 'Email này đã là Admin cố định của hệ thống.' };
      }
      if (allowedEditors.some((e) => e.email === email)) {
        return { ok: false, message: 'Email này đã có trong danh sách cộng tác viên.' };
      }

      if (isLocalDemoMode) {
        setDemoEditors((prev) => [
          ...prev,
          {
            email,
            username: '',
            displayName: '',
            authMethod: 'google',
            provisionedUid: '',
            addedBy: ADMIN_EMAIL,
            addedAtMs: Date.now(),
          },
        ]);
        return { ok: true, message: `Đã cấp quyền chỉnh sửa cho ${email}` };
      }

      if (!db || !isAdmin) {
        return { ok: false, message: 'Bạn không có quyền quản lý cộng tác viên.' };
      }

      try {
        await setDoc(doc(db, 'allowed_editors', email), {
          email,
          username: '',
          displayName: '',
          authMethod: 'google',
          provisionedUid: '',
          addedAt: serverTimestamp(),
          addedBy: ADMIN_EMAIL,
        });
        return { ok: true, message: `Đã cấp quyền chỉnh sửa qua Google cho ${email}` };
      } catch (err) {
        logFirestoreError(err, OperationType.CREATE, `allowed_editors/${email}`);
        return { ok: false, message: 'Không thể thêm cộng tác viên. Vui lòng thử lại.' };
      }
    },
    [allowedEditors, isLocalDemoMode, isAdmin]
  );

  const removeAllowedEditor = useCallback(
    async (rawEmail: string): Promise<{ ok: boolean; message: string }> => {
      const email = normalizeEmail(rawEmail);
      if (isLocalDemoMode) {
        setDemoEditors((prev) => prev.filter((item) => item.email !== email));
        return { ok: true, message: `Đã gỡ quyền chỉnh sửa của ${email}` };
      }
      if (!db || !isAdmin) {
        return { ok: false, message: 'Bạn không có quyền quản lý cộng tác viên.' };
      }
      try {
        await deleteDoc(doc(db, 'allowed_editors', email));
        return { ok: true, message: `Đã gỡ quyền chỉnh sửa của ${email}` };
      } catch (err) {
        logFirestoreError(err, OperationType.DELETE, `allowed_editors/${email}`);
        return { ok: false, message: 'Không thể gỡ quyền. Vui lòng thử lại.' };
      }
    },
    [isLocalDemoMode, isAdmin]
  );

  useEffect(() => {
    return () => {
      pendingSlideTimersRef.current.forEach((timerId) => window.clearTimeout(timerId));
      pendingSlideTimersRef.current.clear();
    };
  }, []);

  const activeSlidePeers = useMemo(() => {
    if (!userProfile) return [];
    return presenceList.filter(
      (p) => p.uid !== userProfile.uid && p.currentSlideId === currentSlideId
    );
  }, [presenceList, userProfile, currentSlideId]);

  return {
    authReady,
    isSigningIn,
    authError,
    isLocalDemoMode,
    setIsLocalDemoMode,
    demoRole,
    setDemoRole,
    userProfile,
    role,
    canEdit,
    isAdmin,
    isCloudSeeded,
    isSeedingCloud,
    syncState,
    allowedEditors,
    presenceList,
    activeSlidePeers,
    signInWithCredentials,
    signInWithGoogle,
    signOutUser,
    seedSlidesToCloud,
    syncSingleSlide,
    syncDeckStructure,
    provisionPasswordEditor,
    addAllowedEditor,
    removeAllowedEditor,
  };
}
