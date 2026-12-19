import React, { useState } from 'react';
import { X, Mail, Lock, User as UserIcon, Sparkles, CheckCircle2, AlertCircle, Shield } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [ageGroup, setAgeGroup] = useState<'teen' | 'business'>('teen');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!email.trim() || !password.trim()) {
        throw new Error('لطفاً ایمیل و رمزعبور را وارد کنید.');
      }
      if (mode === 'register' && !name.trim()) {
        throw new Error('لطفاً نام کامل خود را وارد کنید.');
      }

      if (mode === 'register') {
        await auth.register({
          name,
          email,
          password,
          profile: { ageGroup, target: ageGroup === 'teen' ? 'یادگیری و ساخت کاراکتر' : 'طراحی ماسکوت کسب‌وکار' }
        });
      } else {
        await auth.login({ email, password });
      }

      onSuccess?.();
      onClose?.();
    } catch (err: any) {
      setError(err.message || 'خطا در عملیات ورود/ثبت‌نام. لطفاً مجدد تلاش کنید.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError('');
    setLoading(true);
    try {
      await auth.loginWithGoogle();
      onSuccess?.();
      onClose?.();
    } catch (err: any) {
      setError(err.message || 'خطا در ورود با گوگل');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in" role="dialog" aria-modal="true">
      <div className="relative w-full max-w-md bg-[#1E1B4B] border border-[#DB2777]/30 rounded-2xl shadow-2xl overflow-hidden text-[#F8FAFC]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/20">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#DB2777] to-[#DB2777] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg text-white">
              {mode === 'login' ? 'ورود به Karakterinooo' : 'ثبت‌نام حساب جدید'}
            </span>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="بستن"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/10 text-sm font-medium">
          <button
            onClick={() => { setMode('login'); setError(''); }}
            className={`flex-1 py-3 text-center transition-colors ${mode === 'login' ? 'bg-[#DB2777] text-white font-bold' : 'text-[#F8FAFC]/70 hover:bg-white/5'}`}
          >
            ورود به حساب
          </button>
          <button
            onClick={() => { setMode('register'); setError(''); }}
            className={`flex-1 py-3 text-center transition-colors ${mode === 'register' ? 'bg-[#DB2777] text-white font-bold' : 'text-[#F8FAFC]/70 hover:bg-white/5'}`}
          >
            ثبت‌نام (رایگان)
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {error && (
            <div className="p-3.5 rounded-xl bg-[#DB2777]/20 border border-[#DB2777]/30 flex items-start gap-2.5 text-[#F8FAFC] text-sm" role="alert">
              <AlertCircle className="w-5 h-5 text-[#DB2777] shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Google Sign In Button (Mandatory) */}
          <div>
            <button
              type="button"
              onClick={handleGoogle}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-white hover:bg-neutral-100 text-[#1E1B4B] font-medium rounded-xl border border-[#DB2777] transition-all shadow-sm disabled:opacity-50"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24">
                <path fill="#F8FAFC" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
                <path fill="#DB2777" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/>
                <path fill="#DB2777" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/>
                <path fill="#F8FAFC" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
              </svg>
              <span>ورود با حساب گوگل</span>
            </button>
            <div className="relative flex py-3 items-center">
              <div className="flex-grow border-t border-white/10"></div>
              <span className="flex-shrink mx-4 text-xs text-[#F8FAFC]/60">یا با ایمیل</span>
              <div className="flex-grow border-t border-white/10"></div>
            </div>
          </div>

          <form onSubmit={handleEmailAuth} className="space-y-4">
            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-[#F8FAFC]/90 mb-1.5" htmlFor="reg-name">
                    نام کامل
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-neutral-400">
                      <UserIcon className="w-4 h-4" />
                    </div>
                    <input
                      id="reg-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="مثال: سارا رضایی"
                      className="w-full pr-10 pl-4 py-2.5 bg-black/30 border border-white/10 rounded-xl text-white placeholder-neutral-500 focus:outline-none focus:border-[#DB2777]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F8FAFC]/90 mb-1.5">
                    گروه کاربری هدف (Karakterinooo)
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAgeGroup('teen')}
                      className={`py-2 px-3 rounded-xl border text-xs font-medium transition-all ${ageGroup === 'teen' ? 'bg-[#DB2777] border-[#DB2777] text-white shadow' : 'bg-black/20 border-white/10 text-neutral-300 hover:bg-white/5'}`}
                    >
                      نوجوان (۱۲-۱۸ سال) 🚀
                    </button>
                    <button
                      type="button"
                      onClick={() => setAgeGroup('business')}
                      className={`py-2 px-3 rounded-xl border text-xs font-medium transition-all ${ageGroup === 'business' ? 'bg-[#DB2777] border-[#DB2777] text-white shadow' : 'bg-black/20 border-white/10 text-neutral-300 hover:bg-white/5'}`}
                    >
                      کسب‌وکار کوچک 💼
                    </button>
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#F8FAFC]/90 mb-1.5" htmlFor="auth-email">
                ایمیل
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-neutral-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  id="auth-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pr-10 pl-4 py-2.5 bg-black/30 border border-white/10 rounded-xl text-white placeholder-neutral-500 focus:outline-none focus:border-[#DB2777]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#F8FAFC]/90 mb-1.5" htmlFor="auth-password">
                رمز عبور
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-neutral-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  id="auth-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pr-10 pl-4 py-2.5 bg-black/30 border border-white/10 rounded-xl text-white placeholder-neutral-500 focus:outline-none focus:border-[#DB2777]"
                />
              </div>
              {mode === 'login' && (
                <p className="text-[11px] text-neutral-400 mt-1">
                  نکته ادمین: ایمیل مالک کل برای ورود ادمین (owner) با رمز دلخواه یا خالی قابل استفاده است.
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#DB2777] hover:bg-[#DB2777]/90 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>{mode === 'login' ? 'ورود به حساب کاربری' : 'ساخت حساب رایگان'}</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
