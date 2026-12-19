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
import { HomeView } from './components/HomeView';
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
  const [loadError, setLoadError] = useState<string | null>(null);

  const loadData = async () => {
    setLoadingData(true);
    setLoadError(null);
    try {
      const styleRows = await (window as any).db?.query('styles', { limit: 20 });
      if (styleRows && styleRows.rows && styleRows.rows.length > 0) {
        setStyles(styleRows.rows);
      } else {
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
    } catch (e: any) {
      console.error('DB load error:', e);
      setLoadError('خطا در بارگذاری اطلاعات از پایگاه داده. لطفاً دوباره تلاش کنید.');
    } finally {
      setLoadingData(false);
    }
  };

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

    loadData();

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
        {loadError && (
          <div className="mb-6 p-4 rounded-2xl bg-red-500/20 border border-red-500/40 text-red-200 text-xs flex items-center justify-between">
            <span>{loadError}</span>
            <button
              onClick={loadData}
              className="px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-xl font-bold transition-all"
            >
              تلاش مجدد
            </button>
          </div>
        )}

        {currentTab === 'home' && (
          <HomeView characters={characters} navigate={navigate} />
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
          <PricingPage />
        )}

        {currentTab === 'contact' && (
          <ContactPage />
        )}

        {currentTab === 'admin' && (
          <AdminPanel currentUser={currentUser} />
        )}
      </main>

      {/* Footer */}
      <Footer navigate={navigate} />

      {/* Auth Modal */}
      {authModalOpen && (
        <AuthModal
          onClose={() => setAuthModalOpen(false)}
          onSuccess={handleAuthSuccess}
        />
      )}

      {/* Profile Modal */}
      {profileModalOpen && (
        <ProfileModal
          currentUser={currentUser}
          onClose={() => setProfileModalOpen(false)}
          onLogout={handleLogout}
          onUpdate={(updated) => setCurrentUser(updated)}
        />
      )}

      {/* Admin Quick Prompt Modal for non-owners */}
      {adminModalOpen && currentUser?.role !== 'owner' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" role="dialog" aria-modal="true">
          <div className="bg-[#1E1B4B] border border-white/20 rounded-3xl p-6 md:p-8 max-w-md w-full space-y-6 shadow-2xl relative">
            <h3 className="text-xl font-bold text-white text-center">ورود به پنل مدیریت</h3>
            <p className="text-xs text-neutral-300 text-center leading-relaxed">
              پنل مدیریت مخصوص مدیر اصلی پلتفرم Karakterinooo است. لطفاً با ایمیل مدیریت وارد شوید.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setAdminModalOpen(false);
                  setAuthModalOpen(true);
                }}
                className="flex-1 py-3 bg-[#DB2777] hover:bg-[#DB2777]/90 text-white font-bold rounded-2xl text-xs transition-all"
              >
                ورود با حساب مدیریت
              </button>
              <button
                onClick={() => setAdminModalOpen(false)}
                className="px-5 py-3 bg-white/10 hover:bg-white/25 text-white font-semibold rounded-2xl text-xs transition-all"
              >
                انصراف
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
