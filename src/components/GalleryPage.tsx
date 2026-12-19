import React, { useState, useEffect } from 'react';
import { Search, Filter, Sparkles, Download, Heart, ArrowLeft, Eye, ShieldCheck, X } from 'lucide-react';
import { initialStyles, initialCharacters } from '../data/initialData';

export const GalleryPage: React.FC = () => {
  const [styles, setStyles] = useState<any[]>([]);
  const [characters, setCharacters] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeModalChar, setActiveModalChar] = useState<any | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const stylesRes = await db.query('styles', { limit: 20 });
      const charsRes = await db.query('characters', { limit: 20, order: { field: 'created_at', dir: 'desc' } });
      setStyles(stylesRes.rows && stylesRes.rows.length > 0 ? stylesRes.rows : initialStyles);
      setCharacters(charsRes.rows && charsRes.rows.length > 0 ? charsRes.rows : initialCharacters);
    } catch (e) {
      console.error(e);
      setStyles(initialStyles);
      setCharacters(initialCharacters);
    }
  };

  const filteredChars = characters.filter((c) => {
    const matchesSearch = c.title?.toLowerCase().includes(search.toLowerCase()) || c.prompt?.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCategory === 'all' || (selectedCategory === 'business' ? c.isBusiness : !c.isBusiness);
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      {/* Hero Title */}
      <div className="text-center max-w-2xl mx-auto space-y-3 pt-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DB2777]/20 border border-[#DB2777]/40 text-[#F8FAFC] text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          کتابخانه استایل‌ها و کاراکترهای حرفه‌ای Karakterinooo. گروه‌ها: نوجوانان  با هدف یادگیری و ساخت کارا
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          گالری الهام‌بخش سبک‌ها و آثار برتر
        </h1>
        <p className="text-neutral-300 text-sm md:text-base">
          از ربات‌های انیمه‌ای قهرمان تا اژدهای فانتزی و ماسکوت‌های تجاری روباه؛ سبک دلخواه خود را کشف کنید یا مستقیم در استودیو بازسازی کنید.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#1E1B4B]/80 backdrop-blur border border-white/10 rounded-3xl p-4 md:p-6 shadow-xl flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جستجو در نام کاراکتر، پرامپت یا سبک..."
            className="w-full pl-4 pr-11 py-3 bg-black/40 border border-white/15 rounded-2xl text-white text-sm focus:outline-none focus:border-[#DB2777]"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          {[
            { id: 'all', label: 'همه آثار' },
            { id: 'teen', label: '🚀 نوجوانان (گیم/انیمیشن)' },
            { id: 'business', label: '💼 کسب‌وکار (ماسکوت)' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all ${selectedCategory === cat.id ? 'bg-[#DB2777] text-white shadow-lg' : 'bg-black/30 text-neutral-300 border border-white/10 hover:bg-black/40'}`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Styles Showcase Cards */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#DB2777]" />
          <span>استایل‌های اصلی برای شروع فوری</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {styles.map((s) => (
            <div key={s.id} className="bg-[#1E1B4B] border border-white/10 rounded-3xl overflow-hidden shadow-xl hover:border-[#DB2777]/50 transition-all flex flex-col">
              <div className="relative aspect-video overflow-hidden bg-black/40">
                <img src={s.previewUrl || '/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg'} alt={s.name} className="w-full h-full object-cover" />
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold bg-[#DB2777] text-white shadow">
                  {s.category}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-white text-lg mb-2">{s.name}</h3>
                  <p className="text-xs text-neutral-300 leading-relaxed mb-4">{s.description}</p>
                </div>
                <a
                  href="#/studio"
                  className="w-full py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl text-xs transition-all flex items-center justify-center gap-2 border border-white/15"
                >
                  <span>استفاده از این استایل در استودیو</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Characters Grid (Merchandising Style) */}
      <div className="space-y-4 pt-6">
        <h2 className="text-xl font-bold text-white">گالری کاراکترهای ساخته‌شده کاربران</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredChars.length === 0 ? (
            <div className="col-span-full py-16 text-center bg-[#1E1B4B]/40 rounded-3xl border border-white/10">
              <Search className="w-12 h-12 text-neutral-500 mx-auto mb-3" />
              <p className="text-white font-medium text-base">هیچ کاراکتری با این مشخصات پیدا نشد.</p>
              <p className="text-xs text-neutral-400 mt-1">کلمه کلیدی دیگری جستجو کنید یا در استودیو کاراکتر بسازید.</p>
            </div>
          ) : (
            filteredChars.map((c) => (
              <div
                key={c.id}
                onClick={() => setActiveModalChar(c)}
                className="bg-[#1E1B4B]/90 border border-white/10 rounded-3xl overflow-hidden shadow-xl group hover:border-[#DB2777]/50 transition-all cursor-pointer flex flex-col"
              >
                <div className="relative aspect-video overflow-hidden bg-black/40">
                  <img src={c.imageUrl || '/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg'} alt={c.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <span className="px-3 py-1.5 rounded-xl bg-white/90 text-[#1E1B4B] font-bold text-xs flex items-center gap-1.5 shadow-lg">
                      <Eye className="w-4 h-4" />
                      <span>مشاهده جزئیات</span>
                    </span>
                  </div>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-black/70 backdrop-blur text-white border border-white/20">
                    {c.isBusiness ? '💼 کسب‌وکار' : '🚀 نوجوان'}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-white text-base mb-1">{c.title}</h3>
                    <p className="text-xs text-neutral-400 line-clamp-2">{c.prompt}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-neutral-400">
                    <span>سبک: {c.style}</span>
                    <span className="text-[#DB2777] font-semibold">بیشتر…</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Character Detail Modal */}
      {activeModalChar && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#1E1B4B] border border-white/15 rounded-3xl max-w-xl w-full p-6 md:p-8 relative shadow-2xl space-y-6 animate-scale-in">
            <button
              onClick={() => setActiveModalChar(null)}
              className="absolute top-4 left-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all"
              aria-label="بستن"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-video rounded-2xl overflow-hidden bg-black/50 border border-white/10">
              <img src={activeModalChar.imageUrl} alt={activeModalChar.title} className="w-full h-full object-cover" />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">{activeModalChar.title}</h3>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#DB2777]/20 text-[#F8FAFC] border border-[#DB2777]/40">
                  {activeModalChar.isBusiness ? '💼 کسب‌وکار' : '🚀 نوجوان'}
                </span>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed">
                <strong className="text-white">پرامپت سازنده:</strong> {activeModalChar.prompt}
              </p>
              <div className="text-xs text-neutral-400 pt-2 border-t border-white/10 flex justify-between items-center">
                <span>شناسه سبک: {activeModalChar.style}</span>
                <span>تاریخ ایجاد: {new Date(activeModalChar.created_at || Date.now()).toLocaleDateString('fa-IR')}</span>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => {
                  alert('فایل کاراکتر با موفقیت دانلود شد!');
                  setActiveModalChar(null);
                }}
                className="flex-1 py-3 bg-[#DB2777] hover:bg-[#DB2777]/90 text-white font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <Download className="w-4 h-4" />
                <span>دانلود خروجی باکیفیت</span>
              </button>
              <a
                href="#/studio"
                onClick={() => setActiveModalChar(null)}
                className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl text-xs transition-all flex items-center gap-2 border border-white/15"
              >
                <Sparkles className="w-4 h-4 text-[#DB2777]" />
                <span>ساخت نمونه مشابه</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
