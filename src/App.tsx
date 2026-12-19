import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StudioPage } from './components/StudioPage';
import { GalleryPage } from './components/GalleryPage';
import { PricingPage } from './components/PricingPage';
import { ContactPage } from './components/ContactPage';
import { AdminPanel } from './components/AdminPanel';
import { AuthModal } from './components/AuthModal';
import { ProfileModal } from './components/ProfileModal';
import { initialStyles, initialCharacters, initialPlans } from './data/initialData';
import { StyleItem, CharacterItem, PlanItem, UserProfile } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'home' | 'studio' | 'gallery' | 'pricing' | 'contact' | 'admin'>('home');
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);

  const [styles, setStyles] = useState<StyleItem[]>(initialStyles);
  const [characters, setCharacters] = useState<CharacterItem[]>(initialCharacters);
  const [plans, setPlans] = useState<PlanItem[]>(initialPlans);
  const [loadingData, setLoadingData] = useState(true);

  // Load auth status on mount
  useEffect(() => {
    let isMounted = true;
    async function checkAuth() {
      try {
        const me = await (window as any).auth?.me();
        if (isMounted) {
          if (me && me.user) {
            setCurrentUser(me.user);
            if (me.user.needsProfile) {
              setProfileModalOpen(true);
            }
          }
        }
      } catch (err) {
        console.error('Auth check error:', err);
      } finally {
        if (isMounted) setLoadingAuth(false);
      }
    }
    checkAuth();

    // Seed or load data from db
    async function loadDbData() {
      try {
        const styleRows = await (window as any).db?.query('styles', { limit: 20 });
        if (styleRows && styleRows.rows && styleRows.rows.length > 0) {
          setStyles(styleRows.rows);
        } else {
          // seed styles
          for (const s of initialStyles) {
            await (window as any).db?.insert('styles', s).catch(() => {});
          }
        }

        const charRows = await (window as any).db?.query('characters', { limit: 50 });
        if (charRows && charRows.rows && charRows.rows.length > 0) {
          setCharacters(charRows.rows);
        } else {
          for (const c of initialCharacters) {
            await (window as any).db?.insert('characters', c).catch(() => {});
          }
        }
      } catch (e) {
        console.error('DB load error, using initial defaults:', e);
      } finally {
        if (isMounted) setLoadingData(false);
      }
    }
    loadDbData();

    // Hash router listener
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '');
      if (['studio', 'gallery', 'pricing', 'contact', 'admin'].includes(hash)) {
        setCurrentTab(hash as any);
      } else if (!hash || hash === 'home') {
        setCurrentTab('home');
      }
    };
    if (window.location.hash) {
      handleHashChange();
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      isMounted = false;
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const navigate = (tab: string) => {
    setCurrentTab(tab as any);
    window.location.hash = `#/${tab}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = async () => {
    try {
      await (window as any).auth?.logout();
      setCurrentUser(null);
      navigate('home');
    } catch (e) {
      console.error('Logout error:', e);
    }
  };

  const handleAuthSuccess = async () => {
    try {
      const me = await (window as any).auth?.me();
      if (me && me.user) {
        setCurrentUser(me.user);
        if (me.user.needsProfile || !me.user.ageGroup) {
          setProfileModalOpen(true);
        }
        if (me.user.role === 'owner') {
          setAdminModalOpen(true);
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen bg-[#1E1B4B] text-[#F8FAFC] flex flex-col font-sans selection:bg-[#DB2777] selection:text-white" dir="rtl">
      {/* Header */}
      <Header
        currentUser={currentUser}
        currentTab={currentTab}
        navigate={navigate}
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenProfile={() => setProfileModalOpen(true)}
        onOpenAdmin={() => {
          if (currentUser?.role === 'owner') {
            navigate('admin');
          } else {
            setAdminModalOpen(true);
          }
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentTab === 'home' && (
          <div className="space-y-16 animate-fade-in">
            {/* Hero Section */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1E1B4B] via-[#1E1B4B] to-[#DB2777]/30 border border-white/10 p-8 md:p-14 shadow-2xl flex flex-col lg:flex-row items-center gap-10">
              <div className="flex-1 space-y-6 text-start">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DB2777]/20 border border-[#DB2777]/40 text-[#F8FAFC] text-xs font-bold shadow-inner">
                  ✨ پلتفرم هوش مصنوعی Karakterinooo. گروه‌ها: نوجوانان  با هدف یادگیری و ساخت کارا
                </span>
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
                  تبدیل ایده‌های ذهنی به <span className="text-[#DB2777]">کاراکترهای حرفه‌ای</span> انیمیشن و گیم
                </h1>
                <p className="text-neutral-300 text-sm md:text-base leading-relaxed max-w-xl">
                  مخصوص نوجوانان ۱۲ تا ۱۸ سال برای یادگیری و ساخت آسان کاراکترهای شخصی بدون پیچیدگی ابزارها، و کسب‌وکارهای کوچک برای طراحی سریع ماسکوت تجاری.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    onClick={() => navigate('studio')}
                    className="px-8 py-4 rounded-2xl bg-[#DB2777] hover:bg-[#DB2777]/90 text-white font-bold text-sm shadow-xl hover:shadow-[#DB2777]/40 transition-all flex items-center gap-2"
                  >
                    <span>شروع ساخت کاراکتر (رایگان)</span>
                    <span className="text-lg">🚀</span>
                  </button>
                  <button
                    onClick={() => navigate('gallery')}
                    className="px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/15 transition-all"
                  >
                    مشاهده گالری سبک‌ها
                  </button>
                </div>
                <div className="flex items-center gap-6 pt-4 text-xs text-neutral-400">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#DB2777] animate-pulse" />
                    <span>تولید آنی با هوش مصنوعی</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#DB2777]" />
                    <span>مخصوص نوجوانان و کسب‌وکارها</span>
                  </div>
                </div>
              </div>

              <div className="flex-1 w-full max-w-lg">
                <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl group">
                  <img
                    src="/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg"
                    alt="Karakterinooo Gaming AI Studio"
                    className="w-full h-80 md:h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B4B] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-4 right-4 left-4 p-4 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-white">ربات جنگجوی قهرمان (سبک انیمه)</h4>
                      <p className="text-[10px] text-neutral-300">تولید شده توسط هوش مصنوعی استودیو</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-[#DB2777] text-white text-[10px] font-bold">پرفروش</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#1E1B4B]/60 border border-white/10 rounded-3xl p-6 space-y-4 hover:border-[#DB2777]/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-[#DB2777]/20 flex items-center justify-center text-[#F8FAFC] text-xl font-bold">
                  🎮
                </div>
                <h3 className="text-lg font-bold text-white">استودیو هوش مصنوعی پیشرفته</h3>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  با چند کلمه توصیف، کاراکترهای سه بعدی، فانتزی و انیمه‌ای خیره‌کننده برای بازی‌ها و داستان‌های خود بسازید.
                </p>
              </div>

              <div className="bg-[#1E1B4B]/60 border border-white/10 rounded-3xl p-6 space-y-4 hover:border-[#DB2777]/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-[#DB2777]/20 flex items-center justify-center text-[#F8FAFC] text-xl font-bold">
                  🦊
                </div>
                <h3 className="text-lg font-bold text-white">کسب‌وکارها و ماسکوت برند</h3>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  بدون هزینه‌های گزاف طراحی، ماسکوت تجاری اختصاصی برند خود را با حق نشر تجاری کامل استخراج کنید.
                </p>
              </div>

              <div className="bg-[#1E1B4B]/60 border border-white/10 rounded-3xl p-6 space-y-4 hover:border-[#DB2777]/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-[#DB2777]/20 flex items-center justify-center text-[#F8FAFC] text-xl font-bold">
                  🌟
                </div>
                <h3 className="text-lg font-bold text-white">مخصوص نوجوانان ۱۲ تا ۱۸ سال</h3>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  محیطی کاملاً امن، آموزشی و بدون نیاز به دانش پیچیده گرافیکی برای یادگیری هنر دیجیتال و ساخت کارا.
                </p>
              </div>
            </div>

            {/* Featured Gallery Preview */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-black text-white">نمونه کاراکترهای برتر</h2>
                  <p className="text-xs text-neutral-400 mt-1">ساخته شده توسط کاربران در استودیو Karakterinooo</p>
                </div>
                <button
                  onClick={() => navigate('gallery')}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all"
                >
                  مشاهده همه گالری ←
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {characters.slice(0, 3).map((item, idx) => (
                  <div key={item.id || idx} className="bg-[#1E1B4B]/50 border border-white/10 rounded-3xl overflow-hidden shadow-xl group">
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold">
                        {item.style}
                      </span>
                    </div>
                    <div className="p-5 space-y-3">
                      <h3 className="text-sm font-bold text-white">{item.title}</h3>
                      <p className="text-[11px] text-neutral-300 line-clamp-2">{item.prompt}</p>
                      <div className="pt-2 flex items-center justify-between text-[11px] text-neutral-400 border-t border-white/10">
                        <span>سازنده: {item.userName || 'کاربر نوجوان'}</span>
                        <span className="text-[#DB2777] font-semibold">{item.isBusiness ? 'تجاری' : 'شخصی'}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {currentTab === 'studio' && (
          <StudioPage
            currentUser={currentUser}
            styles={styles}
            onCharacterCreated={(newChar) => {
              setCharacters([newChar, ...characters]);
            }}
            onOpenAuth={() => setAuthModalOpen(true)}
          />
        )}

        {currentTab === 'gallery' && (
          <GalleryPage characters={characters} styles={styles} />
        )}

        {currentTab === 'pricing' && (
          <PricingPage
            plans={plans}
            currentUser={currentUser}
            onOpenAuth={() => setAuthModalOpen(true)}
          />
        )}

        {currentTab === 'contact' && (
          <ContactPage />
        )}

        {currentTab === 'admin' && (
          currentUser?.role === 'owner' ? (
            <AdminPanel />
          ) : (
            <div className="p-12 text-center space-y-4 max-w-md mx-auto bg-[#1E1B4B] rounded-3xl border border-white/10 my-12">
              <span className="text-3xl">🔒</span>
              <h2 className="text-xl font-bold text-white">دسترسی محدود به مدیر کل</h2>
              <p className="text-xs text-neutral-300">
                برای ورود به پنل مدیریت ادمین، لطفاً با حساب کاربری مدیر اصلی (Sorkh Owner) وارد شوید.
              </p>
              <button
                onClick={() => setAdminModalOpen(true)}
                className="px-6 py-3 rounded-xl bg-[#DB2777] text-white text-xs font-bold"
              >
                ورود ادمین
              </button>
            </div>
          )
        )}
      </main>

      {/* Footer */}
      <Footer navigate={navigate} />

      {/* Modals */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
      />

      <ProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        user={currentUser}
        onUpdate={(updated) => setCurrentUser(updated)}
      />

      {/* Admin login simulation modal when non-owner clicks admin */}
      {adminModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1E1B4B] border border-white/15 rounded-3xl p-8 max-w-md w-full space-y-6 shadow-2xl relative animate-scale-in">
            <h3 className="text-lg font-bold text-white">ورود اختصاصی مدیر کل (Owner)</h3>
            <p className="text-xs text-neutral-300">
              لطفاً ایمیل حساب کاربری مالک پلتفرم Karakterinooo را وارد کنید. اگر در سُرخ با همین ایمیل لاگین هستید، رمز عبور اختیاری است.
            </p>
            <form onSubmit={async (e) => {
              e.preventDefault();
              const formEl = e.currentTarget;
              const email = (formEl.elements.namedItem('adminEmail') as HTMLInputElement).value;
              const pass = (formEl.elements.namedItem('adminPass') as HTMLInputElement).value;
              try {
                const res = await (window as any).auth?.login({ email, password: pass });
                if (res && res.user) {
                  setCurrentUser(res.user);
                  setAdminModalOpen(false);
                  if (res.user.role === 'owner') {
                    navigate('admin');
                  } else {
                    alert('این ایمیل دسترسی مالک کل ندارد.');
                  }
                }
              } catch (err: any) {
                alert(err?.message || 'خطا در ورود ادمین');
              }
            }} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs text-neutral-300">ایمیل مدیر</label>
                <input
                  name="adminEmail"
                  type="email"
                  required
                  placeholder="owner@karakterinooo.ir"
                  className="w-full px-4 py-3 rounded-xl bg-[#1E1B4B] border border-white/15 text-white text-xs focus:outline-none focus:border-[#DB2777]"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-neutral-300">رمز عبور (اختیاری برای مالک سُرخ)</label>
                <input
                  name="adminPass"
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl bg-[#1E1B4B] border border-white/15 text-white text-xs focus:outline-none focus:border-[#DB2777]"
                />
              </div>
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setAdminModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#DB2777] hover:bg-[#DB2777]/90 text-white text-xs font-bold"
                >
                  تایید و ورود به مدیریت
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
