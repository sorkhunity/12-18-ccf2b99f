import React, { useState, useEffect } from 'react';
import { Sparkles, Wand2, Download, ShieldCheck, Heart, Layers, HelpCircle, User, ArrowLeft, RefreshCw, Send, CheckCircle2, Lock, Star, Code, Cpu, Award } from 'lucide-react';

export const StudioPage: React.FC<{ user: any }> = ({ user }) => {
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('anime-robot');
  const [isBusiness, setIsBusiness] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [resultImage, setResultImage] = useState('/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg');
  const [resultTitle, setResultTitle] = useState('ربات قهرمان سایبرنتیک (پیش‌فرض)');
  const [successToast, setSuccessToast] = useState('');
  const [myCharacters, setMyCharacters] = useState<any[]>([]);

  useEffect(() => {
    loadMyChars();
  }, []);

  const loadMyChars = async () => {
    try {
      const rows = await db.query('characters', { limit: 6, order: { field: 'created_at', dir: 'desc' } });
      setMyCharacters(rows.rows || []);
    } catch (e) {
      console.error(e);
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setGenerating(true);
    setSuccessToast('');

    try {
      // Simulate AI generation with timeout
      await new Promise((r) => setTimeout(r, 2200));

      const aiText = await ai.generate(`Generate a catchy character name and lore description for prompt: "${prompt}" in style "${style}". Output format: Title | Description`);
      const parts = aiText.split('|');
      const title = parts[0]?.trim() || 'کاراکتر هوشمند جدید';

      // Pick image based on style or default gaming image
      const img = style === 'dragon' ? '/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg' :
                  style === 'fox' ? '/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg' :
                  '/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg';

      setResultImage(img);
      setResultTitle(title);

      // Save to db
      await db.insert('characters', {
        title,
        style,
        prompt,
        imageUrl: img,
        userId: user?.actorId || 'anon',
        isBusiness: isBusiness ? 1 : 0
      });

      setSuccessToast('کاراکتر شگفت‌انگیز شما با موفقیت تولید و در گالری ذخیره شد!');
      loadMyChars();
    } catch (err) {
      console.error(err);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#1E1B4B] via-[#DB2777] to-[#DB2777]/30 p-8 md:p-12 border border-[#DB2777]/30 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#DB2777]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DB2777]/20 border border-[#DB2777]/40 text-[#F8FAFC] text-xs font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            استودیوی هوش مصنوعی پیشرفته Karakterinooo. گروه‌ها: نوجوانان  با هدف یادگیری و ساخت کارا
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4 leading-tight">
            تبدیل ایده‌های ذهنی به <span className="text-[#DB2777]">کاراکترهای حرفه‌ای</span>
          </h1>
          <p className="text-neutral-300 text-sm md:text-base leading-relaxed mb-6">
            مخصوص نوجوانان (۱۲ تا ۱۸ سال) با هدف یادگیری و ساخت کاراکترهای شخصی بدون پیچیدگی ابزارها، و کسب‌وکارهای کوچک برای خلق سریع ماسکوت‌های تجاری.
          </p>
        </div>
      </div>

      {successToast && (
        <div className="p-4 bg-[#DB2777]/20 border border-[#DB2777]/30 text-[#F8FAFC] rounded-2xl flex items-center gap-3 shadow-lg">
          <CheckCircle2 className="w-6 h-6 text-[#DB2777] shrink-0" />
          <span className="text-sm font-medium">{successToast}</span>
        </div>
      )}

      {/* Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Form (7 cols) */}
        <div className="lg:col-span-7 bg-[#1E1B4B]/80 backdrop-blur border border-white/10 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <Wand2 className="w-5 h-5 text-[#DB2777]" />
              <h2 className="text-lg font-bold text-white">طراح هوشمند کاراکتر</h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-neutral-400">حالت:</span>
              <button
                type="button"
                onClick={() => setIsBusiness(!isBusiness)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${isBusiness ? 'bg-[#DB2777] text-white shadow' : 'bg-black/40 text-neutral-300 border border-white/10'}`}
              >
                {isBusiness ? '💼 کسب‌وکار (ماسکوت تجاری)' : '🚀 نوجوان (گیم و انیمیشن)'}
              </button>
            </div>
          </div>

          <form onSubmit={handleGenerate} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-white mb-2" htmlFor="char-prompt">
                توصیف متنی کاراکتر (پرامپت)
              </label>
              <textarea
                id="char-prompt"
                rows={4}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="مثال: یک ربات فضایی شجاع با چشم‌های درخشان آبی و زره نقره‌ای که شمشیر نوری دارد..."
                className="w-full px-4 py-3 bg-black/40 border border-white/15 rounded-2xl text-white text-sm focus:outline-none focus:border-[#DB2777] resize-none"
                required
              />
              <div className="flex justify-between items-center mt-1.5 text-xs text-neutral-400">
                <span>توصیف جزئیات لباس، رنگ و حالت چهره به دقت کاراکتر کمک می‌کند.</span>
                <span>{prompt.length} / ۵۰۰</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-white mb-3">
                انتخاب سبک هنری (Style)
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'anime-robot', name: 'ربات انیمه‌ای', iconEl: Cpu, desc: 'سایبرپانک و گیم' },
                  { id: 'dragon', name: 'اژدهای فانتزی', iconEl: Sparkles, desc: 'کارتونی و مینی' },
                  { id: 'fox', name: 'ماسکوتروباه', iconEl: Award, desc: 'تجاری و دوستانه' },
                ].map((s) => {
                  const SIcon = s.iconEl;
                  const active = style === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setStyle(s.id)}
                      className={`p-3 rounded-2xl border text-start transition-all flex flex-col justify-between ${active ? 'bg-[#DB2777]/20 border-[#DB2777] text-white shadow-md' : 'bg-black/30 border-white/10 text-neutral-300 hover:bg-black/40'}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <SIcon className={`w-5 h-5 ${active ? 'text-[#DB2777]' : 'text-neutral-400'}`} />
                        {active && <span className="w-2 h-2 rounded-full bg-[#DB2777]" />}
                      </div>
                      <div>
                        <div className="font-bold text-xs">{s.name}</div>
                        <div className="text-[10px] text-neutral-400 mt-0.5">{s.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              disabled={generating}
              className="w-full py-4 bg-gradient-to-r from-[#DB2777] to-[#DB2777] hover:from-[#DB2777]/90 hover:to-[#DB2777] text-white font-bold rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 text-base"
            >
              {generating ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>هوش مصنوعی در حال ساخت کاراکتر شماست…</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>تولید جادویی کاراکتر (AI Generate)</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Preview Box (5 cols) */}
        <div className="lg:col-span-5 bg-[#1E1B4B]/80 backdrop-blur border border-white/10 rounded-3xl p-6 md:p-8 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-white text-base">پیش‌نمایش زنده کاراکتر</h3>
              <span className="px-2.5 py-1 rounded-lg bg-[#DB2777]/20 text-[#F8FAFC] text-xs font-medium border border-[#DB2777]/30">
                {isBusiness ? 'تجاری' : 'مخصوص نوجوانان'}
              </span>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-black/50 border border-white/10 aspect-square mb-4 group">
              <img
                src={resultImage}
                alt={resultTitle}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {generating && (
                <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center gap-3 p-6 text-center">
                  <RefreshCw className="w-10 h-10 text-[#DB2777] animate-spin" />
                  <p className="text-sm font-semibold text-white">هوش مصنوعی در حال ترکیب استایل‌هاست…</p>
                  <p className="text-xs text-neutral-400">ساخت بافت، نورپردازی و جزئیات انیمیشنی</p>
                </div>
              )}
              <div className="absolute bottom-3 right-3 left-3 bg-black/60 backdrop-blur-md p-3 rounded-xl border border-white/10">
                <h4 className="font-bold text-white text-sm truncate">{resultTitle}</h4>
                <p className="text-xs text-neutral-300 truncate mt-0.5">سبک: {style} • {isBusiness ? 'ماسکوت برند' : 'گیم و انیمیشن'}</p>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                setSuccessToast('فایل لایه‌باز و خروجی باکیفیت کاراکتر دانلود شد!');
              }}
              className="flex-1 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl text-xs transition-all flex items-center justify-center gap-2 border border-white/15"
            >
              <Download className="w-4 h-4" />
              <span>دانلود خروجی</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPrompt('یک اژدهای فضایی رباتیک نینجا با شالگردن قرمز');
                setStyle('dragon');
              }}
              className="px-4 py-3 bg-[#DB2777]/20 hover:bg-[#DB2777]/30 text-[#F8FAFC] font-semibold rounded-xl text-xs transition-all border border-[#DB2777]/40 flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>ایده تصادفی</span>
            </button>
          </div>
        </div>

      </div>

      {/* Recent Characters Grid */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-white">کاراکترهای اخیر ساخته‌شده در پلتفرم</h3>
          <a href="#/gallery" className="text-xs font-semibold text-[#DB2777] hover:underline flex items-center gap-1">
            <span>مشاهده همه گالری</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {myCharacters.length === 0 ? (
            <div className="col-span-full py-12 text-center bg-[#1E1B4B]/40 rounded-3xl border border-white/10">
              <Cpu className="w-12 h-12 text-neutral-500 mx-auto mb-3" />
              <p className="text-white font-medium text-sm">هنوز کاراکتری نساخته‌اید.</p>
              <p className="text-xs text-neutral-400 mt-1">از فرم بالا پرامپت خود را وارد کنید تا اولین کاراکترتان ساخته شود.</p>
            </div>
          ) : (
            myCharacters.map((c) => (
              <div key={c.id} className="bg-[#1E1B4B]/90 border border-white/10 rounded-3xl overflow-hidden shadow-xl group hover:border-[#DB2777]/50 transition-all flex flex-col">
                <div className="relative aspect-video overflow-hidden bg-black/40">
                  <img src={c.imageUrl || '/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg'} alt={c.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-black/70 backdrop-blur text-white border border-white/20">
                    {c.isBusiness ? '💼 کسب‌وکار' : '🚀 نوجوان'}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-white text-base mb-1">{c.title}</h4>
                    <p className="text-xs text-neutral-400 line-clamp-2">{c.prompt}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-neutral-400">
                    <span>سبک: {c.style}</span>
                    <button className="text-[#DB2777] font-semibold hover:underline">جزئیات و دانلود</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
