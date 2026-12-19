import React, { useState } from 'react';
import { X, User as UserIcon, Briefcase, Award, Sparkles, Check, LogOut, Clock, ShieldCheck } from 'lucide-react';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: any;
  onUpdate: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose, user = {}, onUpdate }) => {
  const [name, setName] = useState(user?.name || '');
  const [ageGroup, setAgeGroup] = useState(user?.profile?.ageGroup || 'teen');
  const [target, setTarget] = useState(user?.profile?.target || '');
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen || !user) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg('');
    try {
      await auth.updateProfile({
        name,
        profile: { ageGroup, target: target || (ageGroup === 'teen' ? 'یادگیری ساخت کاراکتر' : 'طراحی ماسکوت برند') }
      });
      setSuccessMsg('پروفایل با موفقیت به‌روزرسانی شد.');
      onUpdate?.();
      setTimeout(() => {
        onClose?.();
      }, 1200);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await auth.logout();
    onClose?.();
    window.location.hash = '#/';
    window.location.reload();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in" role="dialog" aria-modal="true">
      <div className="relative w-full max-w-lg bg-[#1E1B4B] border border-[#DB2777]/30 rounded-2xl shadow-2xl overflow-hidden text-[#F8FAFC]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/20">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-[#DB2777]/20 border border-[#DB2777] flex items-center justify-center text-[#F8FAFC] font-bold">
              {user.name?.charAt(0) || 'ک'}
            </div>
            <div>
              <h3 className="font-bold text-white text-base">پروفایل کاربری Karakterinooo</h3>
              <p className="text-xs text-neutral-400">{user.email}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="بستن"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {successMsg && (
            <div className="p-3 bg-[#DB2777]/20 border border-[#DB2777]/30 text-[#F8FAFC] text-sm rounded-xl flex items-center gap-2">
              <Check className="w-4 h-4 text-[#DB2777]" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Account status info banner */}
          <div className="grid grid-cols-2 gap-4 bg-black/30 p-4 rounded-xl border border-white/10">
            <div>
              <span className="text-xs text-neutral-400 block mb-1">نقش دسترسی</span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#DB2777]/20 text-[#F8FAFC] border border-[#DB2777]/30">
                <ShieldCheck className="w-3.5 h-3.5" />
                {user.role === 'owner' ? 'مدیر کل (Owner)' : user.role === 'admin' ? 'ادمین' : 'عضو (Member)'}
              </span>
            </div>
            <div>
              <span className="text-xs text-neutral-400 block mb-1">پلن فعال شما</span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#DB2777]/20 text-[#F8FAFC] border border-[#DB2777]/30">
                <Sparkles className="w-3.5 h-3.5" />
                {user.plan || 'Starter (رایگان)'}
              </span>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#F8FAFC]/90 mb-1.5" htmlFor="profile-name">
                نام نمایشی
              </label>
              <input
                id="profile-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 bg-black/30 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#DB2777]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#F8FAFC]/90 mb-1.5">
                گروه مخاطب / حوزه فعالیت
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAgeGroup('teen')}
                  className={`py-2 px-3 rounded-xl border text-xs font-medium transition-all ${ageGroup === 'teen' ? 'bg-[#DB2777] border-[#DB2777] text-white' : 'bg-black/20 border-white/10 text-neutral-300'}`}
                >
                  🚀 نوجوان (۱۲-۱۸ سال)
                </button>
                <button
                  type="button"
                  onClick={() => setAgeGroup('business')}
                  className={`py-2 px-3 rounded-xl border text-xs font-medium transition-all ${ageGroup === 'business' ? 'bg-[#DB2777] border-[#DB2777] text-white' : 'bg-black/20 border-white/10 text-neutral-300'}`}
                >
                  💼 کسب‌وکار کوچک
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#F8FAFC]/90 mb-1.5" htmlFor="profile-target">
                هدف یا ایده اصلی از ساخت کاراکتر
              </label>
              <input
                id="profile-target"
                type="text"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                placeholder="مثال: طراحی ربات قهرمان برای بازی ویدیویی شخصی"
                className="w-full px-4 py-2.5 bg-black/30 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#DB2777]"
              />
            </div>

            <div className="pt-2 flex items-center justify-between">
              <button
                type="button"
                onClick={handleLogout}
                className="px-4 py-2 bg-[#DB2777]/10 hover:bg-[#DB2777]/20 text-[#F8FAFC] rounded-xl text-xs font-semibold border border-[#DB2777]/20 transition-all flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                <span>خروج از حساب</span>
              </button>

              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2.5 bg-[#DB2777] hover:bg-[#DB2777]/90 text-white rounded-xl text-sm font-bold shadow transition-all flex items-center gap-2 disabled:opacity-50"
              >
                {saving ? 'در حال ذخیره...' : 'ذخیره تغییرات'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
