import React from 'react';
import { Sparkles, ArrowLeft, Wand2, Shield, Users, Trophy } from 'lucide-react';
import { CharacterItem } from '../types';

interface HomeViewProps {
  characters: CharacterItem[];
  navigate: (tab: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ characters = [], navigate }) => {
  return (
    <div className="space-y-16 animate-fade-in pb-16">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1E1B4B] via-[#2D1B4E] to-[#1E1B4B] border border-white/10 p-6 md:p-12 lg:p-16 shadow-2xl">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#DB2777]/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#F8FAFC]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6 text-right">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#DB2777]/20 border border-[#DB2777]/40 text-[#F8FAFC] text-xs font-bold">
              <Sparkles className="w-4 h-4 text-[#DB2777]" />
              Karakterinooo. گروه‌ها: نوجوانان  با هدف یادگیری و ساخت کارا
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
              سرزمین جادویی <span className="text-[#DB2777]">ساخت کاراکتر</span> با هوش مصنوعی
            </h1>
            <p className="text-neutral-300 text-sm md:text-base leading-relaxed">
              مخصوص نوجوانان ۱۲ تا ۱۸ سال و استارتاپ‌ها. کاراکترهای رویایی خود را برای بازی‌ها، داستان‌ها و برندها در چند ثانیه طراحی کنید، یاد بگیرید و به اشتراک بگذارید.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => navigate?.('studio')}
                className="px-8 py-4 bg-[#DB2777] hover:bg-[#DB2777]/90 text-white font-extrabold rounded-2xl text-sm transition-all shadow-xl flex items-center gap-2 group"
              >
                <Wand2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <span>شروع ساخت کاراکتر</span>
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => navigate?.('gallery')}
                className="px-6 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-2xl text-sm transition-all border border-white/15 flex items-center gap-2"
              >
                <span>مشاهده گالری آثار</span>
              </button>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 text-center">
              <div>
                <div className="text-2xl font-black text-white">۱۲–۱۸</div>
                <div className="text-[11px] text-neutral-400">سن مخاطبین هدف</div>
              </div>
              <div>
                <div className="text-2xl font-black text-[#DB2777]">۱۰۰٪</div>
                <div className="text-[11px] text-neutral-400">هوشمند و خلاق</div>
              </div>
              <div>
                <div className="text-2xl font-black text-white">۴K</div>
                <div className="text-[11px] text-neutral-400">کیفیت خروجی</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden border-2 border-[#DB2777]/40 shadow-2xl aspect-[4/3] group">
              <img
                src="/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg"
                alt="کاراکتر گیمینگ Karakterinooo"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B4B]/90 via-transparent to-transparent flex items-end p-6">
                <div className="space-y-1">
                  <span className="px-2.5 py-1 rounded-lg bg-[#DB2777] text-white text-[10px] font-bold">شاهکار برگزیده نوجوانان</span>
                  <h3 className="text-lg font-bold text-white">ربات قهرمان سایبرپانک آلفا</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-[#1E1B4B]/80 border border-white/10 rounded-3xl p-8 space-y-4 hover:border-[#DB2777]/50 transition-all shadow-xl">
          <div className="w-14 h-14 rounded-2xl bg-[#DB2777]/20 flex items-center justify-center text-[#DB2777]">
            <Wand2 className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold text-white">استودیوی جادویی هوش مصنوعی</h3>
          <p className="text-neutral-300 text-xs md:text-sm leading-relaxed">
            استایل‌های متنوع از ربات‌های سایبرپانک تا اژدهای فانتزی را انتخاب کنید و با توصیف خودتان شاهکار بسازید.
          </p>
        </div>

        <div className="bg-[#1E1B4B]/80 border border-white/10 rounded-3xl p-8 space-y-4 hover:border-[#DB2777]/50 transition-all shadow-xl">
          <div className="w-14 h-14 rounded-2xl bg-[#DB2777]/20 flex items-center justify-center text-[#DB2777]">
            <Users className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold text-white">مخصوص نوجوانان و استارتاپ‌ها</h3>
          <p className="text-neutral-300 text-xs md:text-sm leading-relaxed">
            طراحی شده specifically برای گروه‌های سنی نوجوان با محیطی امن، آموزشی، و امکان ساخت ماسکوت‌های تجاری.
          </p>
        </div>

        <div className="bg-[#1E1B4B]/80 border border-white/10 rounded-3xl p-8 space-y-4 hover:border-[#DB2777]/50 transition-all shadow-xl">
          <div className="w-14 h-14 rounded-2xl bg-[#DB2777]/20 flex items-center justify-center text-[#DB2777]">
            <Trophy className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold text-white">گالری و مسابقات هفتگی</h3>
          <p className="text-neutral-300 text-xs md:text-sm leading-relaxed">
            آثار خود را در گالری عمومی به نمایش بگذارید، لایک بگیرید و در چالش‌های خلاقانه جایزه ببرید.
          </p>
        </div>
      </div>

      {/* Featured Characters Preview */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-extrabold text-white">آخرین شاهکارهای ساخته شده</h2>
            <p className="text-xs text-neutral-300">نمونه کاراکترهای خلق‌شده توسط کاربران Karakterinooo</p>
          </div>
          <button
            onClick={() => navigate?.('gallery')}
            className="text-xs font-bold text-[#DB2777] hover:underline flex items-center gap-1"
          >
            <span>مشاهده همه</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {characters.slice(0, 4).map((char) => (
            <div key={char.id} className="bg-[#1E1B4B] border border-white/10 rounded-3xl overflow-hidden shadow-xl group hover:border-[#DB2777]/50 transition-all flex flex-col justify-between">
              <div className="aspect-[4/3] relative overflow-hidden">
                <img
                  src={char.imageUrl}
                  alt={char.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold">
                  {char.style}
                </span>
              </div>
              <div className="p-5 space-y-2">
                <h3 className="text-base font-bold text-white line-clamp-1">{char.title}</h3>
                <p className="text-xs text-neutral-400 line-clamp-2">{char.prompt}</p>
                <div className="pt-2 flex items-center justify-between text-xs text-neutral-300 border-t border-white/10">
                  <span className="font-semibold text-[#DB2777]">{char.userName}</span>
                  <span>❤️ {char.likesCount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
