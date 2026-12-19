import OrganizationServices from "./OrganizationServices";
import React, { useState } from 'react';
import { Sparkles, User, Shield, Menu, X, LogIn, ChevronDown, Layers, BookOpen, Crown, PhoneCall, HelpCircle } from 'lucide-react';

interface HeaderProps {
  currentRoute: string;
  navigate: (route: string) => void;
  user: any;
  onOpenAuth: () => void;
  onOpenProfile: () => void;
  onOpenAdmin: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentRoute, navigate, user = {}, onOpenAuth, onOpenProfile, onOpenAdmin }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'studio', label: 'استودیو', icon: Sparkles },
    { id: 'gallery', label: 'گالری سبک‌ها', icon: Layers },
    { id: 'pricing', label: 'تعرفه‌ها', icon: Crown },
    { id: 'contact', label: 'تماس و راهنما', icon: PhoneCall },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#1E1B4B]/95 backdrop-blur-md border-b border-[#DB2777]/30 shadow-lg" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo & Title */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate?.('home')}>
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#DB2777] to-[#DB2777] flex items-center justify-center shadow-md shadow-[#DB2777]/40 ring-2 ring-[#DB2777]/50">
              <Sparkles className="w-6 h-6 text-white animate-pulse" />
            </div>
            <div>
              <span className="font-extrabold text-lg sm:text-xl text-white tracking-tight block">
                Karakterinooo
              </span>
              <span className="text-[11px] text-[#F8FAFC]/80 font-medium hidden sm:block">
                گروه‌ها: نوجوانان با هدف یادگیری و ساخت کاراکتر
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentRoute === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate?.(item.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-[#DB2777] text-white shadow-md shadow-[#DB2777]/30'
                      : 'text-[#F8FAFC] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 opacity-90" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Action Buttons: Admin, Auth/Profile */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 text-[#F8FAFC] border border-white/15 transition-all"
              title="پنل مدیریت ادمین و تایید سفارشات"
            >
              <Shield className="w-3.5 h-3.5 text-[#DB2777]" />
              <span>پنل مدیریت</span>
            </button>

            {user ? (
              <button
                onClick={onOpenProfile}
                className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#DB2777] to-[#DB2777] text-white font-medium shadow-md shadow-[#DB2777]/30 hover:opacity-95 transition-all"
              >
                <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center font-bold text-xs">
                  {user.name?.[0] || 'ک'}
                </div>
                <span className="text-sm max-w-[120px] truncate">{user.name}</span>
              </button>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#DB2777] hover:bg-[#DB2777]/90 text-white font-bold text-sm shadow-lg shadow-[#DB2777]/40 transition-all transform hover:scale-105 active:scale-95"
              >
                <LogIn className="w-4 h-4" />
                <span>ورود / ثبت‌نام</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenAdmin}
              className="p-2 rounded-xl bg-white/10 text-white"
              aria-label="پنل مدیریت"
            >
              <Shield className="w-5 h-5 text-[#DB2777]" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-label="منو"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1E1B4B] border-t border-[#DB2777]/30 px-4 pt-3 pb-6 space-y-3 shadow-2xl animate-in slide-in-from-top-2">
          <div className="p-3 bg-white/5 rounded-xl border border-white/10 mb-2">
            <p className="text-xs text-[#F8FAFC]/80 font-medium">Karakterinooo. گروه‌ها: نوجوانان با هدف یادگیری و ساخت کاراکتر</p>
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentRoute === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  navigate?.(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#DB2777] text-white shadow-md'
                    : 'text-[#F8FAFC] hover:bg-white/10'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="pt-2 border-t border-white/10 flex flex-col gap-2.5">
            {user ? (
              <button
                onClick={() => {
                  onOpenProfile?.();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-[#DB2777] to-[#DB2777] text-white font-medium"
              >
                <User className="w-5 h-5" />
                <span>پروفایل کاربری ({user.name})</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  onOpenAuth?.();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#DB2777] text-white font-bold shadow-lg"
              >
                <LogIn className="w-5 h-5" />
                <span>ورود / ثبت‌نام با گوگل</span>
              </button>
            )}
          </div>
        </div>
      )}
    <OrganizationServices business={"پلتفرم آموزش طراحی کاراکتر برای نوجوانان12تا18سال"} />
</header>
  );
};
