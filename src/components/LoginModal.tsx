import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Eye,
  EyeOff,
  Info,
  Loader2,
  Lock,
  LogIn,
  User,
  X,
} from 'lucide-react';
import { FptLogo } from './FptLogo';

interface LoginModalProps {
  isOpen: boolean;
  isSigningIn: boolean;
  onLoginWithCredentials: (
    usernameOrEmail: string,
    password: string
  ) => Promise<{ ok: boolean; message: string }>;
  onLoginWithGoogle: () => Promise<{ ok: boolean; message?: string }>;
  onClose: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  isSigningIn,
  onLoginWithCredentials,
  onLoginWithGoogle,
  onClose,
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittingForm, setSubmittingForm] = useState(false);
  const usernameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setErrorMsg(null);
      window.setTimeout(() => usernameInputRef.current?.focus(), 40);
    } else {
      setPassword('');
      setShowPassword(false);
      setErrorMsg(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const busy = submittingForm || isSigningIn;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setErrorMsg(null);
    setSubmittingForm(true);
    try {
      const res = await onLoginWithCredentials(username, password);
      if (res.ok) {
        setUsername('');
        setPassword('');
        onClose();
      } else {
        setErrorMsg(res.message);
      }
    } finally {
      setSubmittingForm(false);
    }
  };

  const handleGoogleClick = async () => {
    if (busy) return;
    setErrorMsg(null);
    const res = await onLoginWithGoogle();
    if (res.ok) {
      onClose();
    } else if (res.message) {
      setErrorMsg(res.message);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      data-testid="login-modal"
      className="fixed inset-0 z-50 bg-[#061B3A]/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top FPT Tri-Color Accent Strip */}
        <div
          className="h-1.5 w-full"
          style={{
            background: 'linear-gradient(90deg, #0066B3 0%, #F37021 52%, #0DB14B 100%)',
          }}
        />

        {/* Header */}
        <div className="px-6 pt-5 pb-4 flex items-start justify-between gap-4 border-b border-slate-100">
          <div>
            <FptLogo size="sm" onDark={false} />
            <h2
              id="login-modal-title"
              className="font-display text-lg font-bold text-[#061B3A] mt-2.5"
            >
              Đăng nhập hệ thống chỉnh sửa
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Dành cho Quản trị viên và Cộng tác viên được cấp quyền
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại đăng nhập"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          {/* Mandatory Admin-Provisioned Access Notice */}
          <div
            data-testid="login-access-note"
            className="rounded-xl bg-[#0066B3]/[0.06] border border-[#0066B3]/20 px-3.5 py-3 flex items-start gap-2.5"
          >
            <Info className="w-4 h-4 text-[#0066B3] shrink-0 mt-0.5" />
            <div className="text-xs leading-relaxed text-[#061B3A]">
              <p className="font-bold">
                Lưu ý: User chỉ đăng nhập được khi được Admin cấp tài khoản & quyền truy cập.
              </p>
              <p className="text-slate-600 mt-0.5">
                Khách chỉ xem có thể đóng hộp thoại này để xem và thuyết trình ngay mà không cần đăng nhập.
              </p>
            </div>
          </div>

          {/* Username & Password Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label
                htmlFor="login-username"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Tên đăng nhập (User)
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={usernameInputRef}
                  id="login-username"
                  type="text"
                  required
                  autoComplete="username"
                  data-testid="login-username-input"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Nhập User hoặc Email được Admin cấp"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0066B3] focus:outline-none focus:ring-2 focus:ring-[#0066B3]/15 transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Mật khẩu (Password)
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  data-testid="login-password-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Nhập mật khẩu được cấp"
                  className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0066B3] focus:outline-none focus:ring-2 focus:ring-[#0066B3]/15 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {errorMsg && (
              <div
                role="alert"
                data-testid="login-error-alert"
                className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 flex items-start gap-2 text-xs font-medium text-red-700 leading-relaxed"
              >
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              data-testid="login-password-submit"
              disabled={busy || !username.trim() || !password}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0066B3] hover:bg-[#005291] disabled:opacity-50 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {submittingForm ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <LogIn className="w-4 h-4" />
              )}
              <span>{submittingForm ? 'Đang xác thực...' : 'Đăng nhập'}</span>
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center py-1">
            <div className="flex-1 border-t border-slate-200" />
            <span className="px-3 text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              Hoặc đăng nhập Google (Admin)
            </span>
            <div className="flex-1 border-t border-slate-200" />
          </div>

          {/* Google Sign-In Button for Fixed Admin & Google Collaborators */}
          <button
            type="button"
            data-testid="login-google-btn"
            disabled={busy}
            onClick={handleGoogleClick}
            className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#F4F6F9] disabled:opacity-50 text-[#061B3A] text-sm font-semibold transition-colors cursor-pointer"
          >
            {isSigningIn && !submittingForm ? (
              <Loader2 className="w-4 h-4 animate-spin text-[#0066B3]" />
            ) : (
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.29v3.1A12 12 0 0 0 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.29a7.2 7.2 0 0 1 0-4.58v-3.1H1.29a12 12 0 0 0 0 10.78l3.99-3.1z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.76c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l3.99 3.1C6.23 6.87 8.88 4.76 12 4.76z"
                />
              </svg>
            )}
            <span>Tiếp tục với tài khoản Google</span>
          </button>
        </div>
      </div>
    </div>
  );
};
