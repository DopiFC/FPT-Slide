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
  describeEditingField,
  isPasswordAuthProvider,
  isPresenceFresh,
  isValidEmailAddress,
  mergeCloudSlidesWithOrder,
  normalizeEmail,
  pickCollaboratorColor,
  resolveLoginIdentifierToEmail,
  resolveUserRole,
  shouldAcceptRemoteSlideUpdate,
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

const SLIDE_DEBOUNCE_MS = 350;
const PRESENCE_HEARTBEAT_MS = 25_000;
const PRESENCE_TTL_MS = 75_000;
const CURSOR_THROTTLE_MS = 240;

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
  const [deckDocChecked, setDeckDocChecked] = useState<boolean>(!isFirebaseConfigured);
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
  const slidesInitialLoadedRef = useRef<boolean>(false);
  const autoBootstrapInFlightRef = useRef<boolean>(false);
  const pendingSlideTimersRef = useRef<Map<string, number>>(new Map());
  const activeSlideDirtyUntilRef = useRef<Map<string, number>>(new Map());
  const normalizedUserEmailRef = useRef<string | null>(null);
  const presenceListRef = useRef<CollaboratorPresenceRecord[]>([]);
  const activeFieldRef = useRef<string>('');
  const activeLabelRef = useRef<string>('');
  const cursorPosRef = useRef<{ x: number; y: number }>({ x: -1, y: -1 });
  const activityTimerRef = useRef<number | null>(null);
  const lastCursorPushMsRef = useRef<number>(0);
  const cursorTrailingTimerRef = useRef<number | null>(null);
  const pushPresenceNowRef = useRef<() => void>(() => {});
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
  normalizedUserEmailRef.current = normalizedUserEmail;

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
        setDeckDocChecked(true);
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
        setDeckDocChecked(true);
        logFirestoreError(err, OperationType.GET, `presentations/${DECK_ID}`);
      }
    );
    return () => unsub();
  }, [isLocalDemoMode, applyMergedCloudState]);

  // 4B. Tự động khởi tạo tài liệu gốc `presentations/fpt-deck` ngay khi Admin hoặc Cộng tác viên kết nối
  // Giúp đồng bộ slide & trạng thái trực tuyến hoạt động tức thì mà không cần bấm nút khởi tạo thủ công
  useEffect(() => {
    if (
      isLocalDemoMode ||
      !db ||
      !canEdit ||
      !normalizedUserEmail ||
      !deckDocChecked ||
      isCloudSeeded ||
      autoBootstrapInFlightRef.current
    ) {
      return;
    }
    autoBootstrapInFlightRef.current = true;
    const deckRef = doc(db, 'presentations', DECK_ID);
    setDoc(deckRef, {
      title: DEFAULT_DECK_TITLE,
      logoUrl: cloudMetaRef.current.logoUrl ?? '',
      customImages: stripUndefinedDeep(cloudMetaRef.current.customImages ?? {}),
      slideOrder: defaultSlides.map((s) => String(s.id)),
      isPublic: true,
      updatedAt: serverTimestamp(),
      updatedBy: normalizedUserEmail,
    })
      .then(() => {
        cloudMetaRef.current.exists = true;
        setIsCloudSeeded(true);
        setSyncState('saved');
      })
      .catch((err) => {
        logFirestoreError(err, OperationType.CREATE, `presentations/${DECK_ID}`);
      })
      .finally(() => {
        autoBootstrapInFlightRef.current = false;
      });
  }, [isLocalDemoMode, canEdit, normalizedUserEmail, deckDocChecked, isCloudSeeded, defaultSlides]);

  // 5. Lắng nghe realtime từng document slide `presentations/fpt-deck/slides`
  useEffect(() => {
    if (isLocalDemoMode || !db) return;
    slidesInitialLoadedRef.current = false;
    const slidesQuery = query(
      collection(db, 'presentations', DECK_ID, 'slides'),
      where('isPublic', '==', true),
      limit(100)
    );
    const unsub = onSnapshot(
      slidesQuery,
      (snap) => {
        const now = Date.now();
        const myEmail = normalizedUserEmailRef.current;
        const nextMap: Record<string, SlideData> = {};

        snap.forEach((docSnap) => {
          const payload = docSnap.data();
          if (payload && payload.data && typeof payload.data === 'object') {
            const sid = String(payload.slideId ?? docSnap.id);
            const dirtyUntil = activeSlideDirtyUntilRef.current.get(sid) ?? 0;
            const remoteBy = typeof payload.updatedBy === 'string' ? payload.updatedBy : undefined;
            const acceptRemote = shouldAcceptRemoteSlideUpdate(remoteBy, myEmail, dirtyUntil, now);
            if (!acceptRemote && cloudSlidesMapRef.current[sid]) {
              nextMap[sid] = cloudSlidesMapRef.current[sid];
            } else {
              nextMap[sid] = payload.data as SlideData;
            }
          }
        });

        // Thông báo trực tiếp khi cộng tác viên khác vừa chỉnh sửa một slide
        if (slidesInitialLoadedRef.current) {
          for (const change of snap.docChanges()) {
            if (change.type === 'added' || change.type === 'modified') {
              const payload = change.doc.data();
              const remoteBy =
                typeof payload?.updatedBy === 'string' ? normalizeEmail(payload.updatedBy) : '';
              if (remoteBy && myEmail && remoteBy !== myEmail) {
                const sid = String(payload.slideId ?? change.doc.id);
                const peer = presenceListRef.current.find(
                  (p) => normalizeEmail(p.email) === remoteBy
                );
                const actorName = peer?.displayName || remoteBy.split('@')[0];
                onStatusFlashRef.current(`${actorName} vừa đồng bộ Slide ${sid}`);
                break;
              }
            }
          }
        }
        slidesInitialLoadedRef.current = true;

        cloudSlidesMapRef.current = nextMap;
        if (Object.keys(nextMap).length > 0 || cloudMetaRef.current.exists) {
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

  // 7. Lắng nghe Presence UI kiểu Canva (chỉ kích hoạt cho Admin & Editor để bảo vệ PII)
  useEffect(() => {
    if (isLocalDemoMode || !db || !canEdit || !isCloudSeeded) {
      presenceListRef.current = [];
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
          if (isPresenceFresh(lastActiveMs, now, PRESENCE_TTL_MS)) {
            const peerRole: 'admin' | 'editor' = data.role === 'admin' ? 'admin' : 'editor';
            const peerEmail = String(data.email ?? '');
            const peerUid = String(data.uid ?? docSnap.id);
            active.push({
              uid: peerUid,
              deckId: DECK_ID,
              email: peerEmail,
              displayName: String(data.displayName ?? 'Cộng tác viên'),
              photoURL: String(data.photoURL ?? ''),
              role: peerRole,
              currentSlideId: Number(data.currentSlideId ?? 1),
              isEditing: Boolean(data.isEditing),
              activeField: typeof data.activeField === 'string' ? data.activeField : '',
              activeLabel: typeof data.activeLabel === 'string' ? data.activeLabel : '',
              cursorX: typeof data.cursorX === 'number' ? data.cursorX : -1,
              cursorY: typeof data.cursorY === 'number' ? data.cursorY : -1,
              accentColor:
                typeof data.accentColor === 'string' && data.accentColor.length >= 4
                  ? data.accentColor
                  : pickCollaboratorColor(peerEmail || peerUid, peerRole),
              lastActiveMs,
            });
          }
        });
        presenceListRef.current = active;
        setPresenceList(active);
      },
      (err) => {
        logFirestoreError(err, OperationType.LIST, `presentations/${DECK_ID}/presence`);
      }
    );

    // Tự động lọc các phiên đã đóng tab quá thời gian TTL
    const pruneTimer = window.setInterval(() => {
      const now = Date.now();
      const filtered = presenceListRef.current.filter((p) =>
        isPresenceFresh(p.lastActiveMs, now, PRESENCE_TTL_MS)
      );
      if (filtered.length !== presenceListRef.current.length) {
        presenceListRef.current = filtered;
        setPresenceList(filtered);
      }
    }, 15_000);

    return () => {
      unsub();
      window.clearInterval(pruneTimer);
    };
  }, [isLocalDemoMode, canEdit, isCloudSeeded]);

  // Reset activeField & con trỏ khi chuyển sang slide khác hoặc tắt Edit Mode
  useEffect(() => {
    activeFieldRef.current = '';
    activeLabelRef.current = '';
    cursorPosRef.current = { x: -1, y: -1 };
  }, [currentSlideId, isEditMode]);

  // 8. Gửi Presence heartbeat + trạng thái trường đang sửa + tọa độ con trỏ kiểu Canva
  useEffect(() => {
    if (isLocalDemoMode || !db || !canEdit || !isCloudSeeded || !userProfile) {
      pushPresenceNowRef.current = () => {};
      return;
    }
    const firestore = db;
    const presenceRef = doc(firestore, 'presentations', DECK_ID, 'presence', userProfile.uid);
    const presenceRole: 'admin' | 'editor' = isAdmin ? 'admin' : 'editor';
    const myColor = pickCollaboratorColor(userProfile.email || userProfile.uid, presenceRole);

    const pushPresence = () => {
      const cx = cursorPosRef.current.x;
      const cy = cursorPosRef.current.y;
      setDoc(presenceRef, {
        uid: userProfile.uid,
        deckId: DECK_ID,
        email: userProfile.email,
        displayName: userProfile.displayName.slice(0, 120),
        photoURL: userProfile.photoURL.slice(0, 500),
        role: presenceRole,
        currentSlideId: Math.max(1, Math.floor(currentSlideId)),
        isEditing: isEditMode,
        activeField: activeFieldRef.current.slice(0, 120),
        activeLabel: activeLabelRef.current.slice(0, 160),
        cursorX: Number.isFinite(cx) ? Math.max(-1, Math.min(100, Math.round(cx * 10) / 10)) : -1,
        cursorY: Number.isFinite(cy) ? Math.max(-1, Math.min(100, Math.round(cy * 10) / 10)) : -1,
        accentColor: myColor,
        lastActive: serverTimestamp(),
      }).catch((err) => {
        logFirestoreError(
          err,
          OperationType.WRITE,
          `presentations/${DECK_ID}/presence/${userProfile.uid}`
        );
      });
    };

    pushPresenceNowRef.current = pushPresence;
    pushPresence();

    const timer = window.setInterval(pushPresence, PRESENCE_HEARTBEAT_MS);
    const handlePageHide = () => {
      void deleteDoc(presenceRef).catch(() => {});
    };
    window.addEventListener('pagehide', handlePageHide);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener('pagehide', handlePageHide);
    };
  }, [isLocalDemoMode, canEdit, isCloudSeeded, userProfile, isAdmin, currentSlideId, isEditMode]);

  // Báo cáo tức thời phần tử/khối đang chỉnh sửa (tiêu đề, KPI, kéo thả, bảng số liệu...)
  const reportEditingActivity = useCallback(
    (fieldKey: string | null, customLabel?: string) => {
      if (isLocalDemoMode || !canEdit || !isCloudSeeded) return;
      const nextField = (fieldKey ?? '').trim().slice(0, 120);
      const nextLabel = (customLabel ?? describeEditingField(nextField)).trim().slice(0, 160);
      if (activeFieldRef.current === nextField && activeLabelRef.current === nextLabel) return;

      activeFieldRef.current = nextField;
      activeLabelRef.current = nextLabel;

      if (activityTimerRef.current !== null) {
        window.clearTimeout(activityTimerRef.current);
      }
      activityTimerRef.current = window.setTimeout(() => {
        activityTimerRef.current = null;
        pushPresenceNowRef.current();
      }, 70);
    },
    [isLocalDemoMode, canEdit, isCloudSeeded]
  );

  // Báo cáo tọa độ con trỏ chuột kiểu Canva (chỉ ghi khi có ít nhất 1 cộng tác viên khác cùng online trên slide)
  const reportCanvasPointer = useCallback(
    (xPct: number, yPct: number) => {
      if (isLocalDemoMode || !canEdit || !isCloudSeeded || !userProfile) return;
      const clampedX = xPct < 0 ? -1 : Math.max(0, Math.min(100, Math.round(xPct * 10) / 10));
      const clampedY = yPct < 0 ? -1 : Math.max(0, Math.min(100, Math.round(yPct * 10) / 10));

      const hasPeerOnSameSlide = presenceListRef.current.some(
        (p) => p.uid !== userProfile.uid && p.currentSlideId === currentSlideId
      );
      if (!hasPeerOnSameSlide) {
        cursorPosRef.current = { x: clampedX, y: clampedY };
        return;
      }

      const prev = cursorPosRef.current;
      const leavingCanvas = clampedX < 0 || clampedY < 0;
      if (
        !leavingCanvas &&
        Math.abs(prev.x - clampedX) < 1.5 &&
        Math.abs(prev.y - clampedY) < 1.5
      ) {
        return;
      }

      cursorPosRef.current = { x: clampedX, y: clampedY };

      const now = Date.now();
      const elapsed = now - lastCursorPushMsRef.current;
      if (leavingCanvas || elapsed >= CURSOR_THROTTLE_MS) {
        if (cursorTrailingTimerRef.current !== null) {
          window.clearTimeout(cursorTrailingTimerRef.current);
          cursorTrailingTimerRef.current = null;
        }
        lastCursorPushMsRef.current = now;
        pushPresenceNowRef.current();
      } else if (cursorTrailingTimerRef.current === null) {
        cursorTrailingTimerRef.current = window.setTimeout(() => {
          cursorTrailingTimerRef.current = null;
          lastCursorPushMsRef.current = Date.now();
          pushPresenceNowRef.current();
        }, CURSOR_THROTTLE_MS - elapsed);
      }
    },
    [isLocalDemoMode, canEdit, isCloudSeeded, userProfile, currentSlideId]
  );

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
        if (!silent) onStatusFlashRef.current(`Chế độ Demo: Đã lưu cục bộ ${slidesToSeed.length} slide`);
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

  // 11. Lưu riêng 1 slide đã chỉnh sửa (tự động khởi tạo deck nếu chưa có, debounce 350ms mượt như Canva)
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
      activeSlideDirtyUntilRef.current.set(sid, Date.now() + 900);

      const prevTimer = pendingSlideTimersRef.current.get(sid);
      if (prevTimer !== undefined) {
        window.clearTimeout(prevTimer);
      }

      setSyncState('syncing');
      const timerId = window.setTimeout(async () => {
        pendingSlideTimersRef.current.delete(sid);
        try {
          if (!cloudMetaRef.current.exists) {
            // Tạo đồng thời metadata deck + slide vừa chỉnh trong 1 batch nguyên tử (dùng được cho cả Admin & Editor)
            const batch = writeBatch(firestore);
            batch.set(doc(firestore, 'presentations', DECK_ID), {
              title: DEFAULT_DECK_TITLE,
              logoUrl: logoUrl ?? '',
              customImages: stripUndefinedDeep(customImages),
              slideOrder: allCurrentSlides.map((s) => String(s.id)),
              isPublic: true,
              updatedAt: serverTimestamp(),
              updatedBy: normalizedUserEmail,
            });
            batch.set(doc(firestore, 'presentations', DECK_ID, 'slides', sid), {
              slideId: sid,
              deckId: DECK_ID,
              data: stripUndefinedDeep(updatedSlide),
              isPublic: true,
              updatedAt: serverTimestamp(),
              updatedBy: normalizedUserEmail,
            });
            await batch.commit();
            cloudMetaRef.current.exists = true;
            setIsCloudSeeded(true);
            setSyncState('saved');
            return;
          }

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
          onStatusFlashRef.current('Không thể đồng bộ slide lên Cloud. Vui lòng thử lại.');
        }
      }, SLIDE_DEBOUNCE_MS);

      pendingSlideTimersRef.current.set(sid, timerId);
    },
    [isLocalDemoMode, canEdit, normalizedUserEmail]
  );

  // 12. Đồng bộ metadata deck (slideOrder, logoUrl, customImages) + thêm/xóa slide (cả Admin & Editor)
  const syncDeckStructure = useCallback(
    async (payload: {
      slides: SlideData[];
      logoUrl: string | null;
      customImages: Partial<Record<ImageAssetKey, string>>;
      createdOrUpdatedSlide?: SlideData;
      deletedSlideId?: number;
    }) => {
      if (isLocalDemoMode || !db || !canEdit || !normalizedUserEmail) return;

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
        cloudMetaRef.current.exists = true;
        setIsCloudSeeded(true);
        setSyncState('saved');
      } catch (err) {
        logFirestoreError(err, OperationType.WRITE, `presentations/${DECK_ID}`);
        setSyncState('error');
        onStatusFlashRef.current('Không thể đồng bộ cấu trúc slide lên Cloud.');
      }
    },
    [isLocalDemoMode, canEdit, normalizedUserEmail]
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
      if (activityTimerRef.current !== null) {
        window.clearTimeout(activityTimerRef.current);
      }
      if (cursorTrailingTimerRef.current !== null) {
        window.clearTimeout(cursorTrailingTimerRef.current);
      }
    };
  }, []);

  const otherPeers = useMemo(() => {
    if (!userProfile) return [];
    return presenceList.filter((p) => p.uid !== userProfile.uid);
  }, [presenceList, userProfile]);

  const activeSlidePeers = useMemo(() => {
    return otherPeers.filter((p) => p.currentSlideId === currentSlideId);
  }, [otherPeers, currentSlideId]);

  const peersBySlideId = useMemo(() => {
    const grouped: Record<number, CollaboratorPresenceRecord[]> = {};
    for (const peer of otherPeers) {
      if (!grouped[peer.currentSlideId]) {
        grouped[peer.currentSlideId] = [];
      }
      grouped[peer.currentSlideId].push(peer);
    }
    return grouped;
  }, [otherPeers]);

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
    otherPeers,
    activeSlidePeers,
    peersBySlideId,
    reportEditingActivity,
    reportCanvasPointer,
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
