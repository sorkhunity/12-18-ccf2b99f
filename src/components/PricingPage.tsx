import React, { useState, useEffect } from 'react';
import { Sparkles, Check, ShieldCheck, Zap, ArrowLeft, Star } from 'lucide-react';

export const PricingPage: React.FC = () => {
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [authMe, setAuthMe] = useState<any>(null);

  useEffect(() => {
    loadPlans();
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const me = await auth.me();
      setAuthMe(me);
    } catch (e) {
      // ignore
    }
  };

  const loadPlans = async () => {
    try {
      const res = await db.query('plans', { limit: 10 });
      setPlans(res.rows || []);
    } catch (e) {
      console.error(e);
    }
  };

  const handlePurchase = async (plan: any) => {
    if (!authMe || !authMe.user) {
      alert('لطفاً ابتدا از طریق دکمه بالا وارد حساب کاربری خود شوید تا درخواست خرید ثبت شود.');
      return;
    }

    setLoading(true);
    setSuccessMsg('');
    try {
      await db.insert('orders', {
        userId: authMe.user.id,
        planId: plan.id,
        status: 'pending',
        date: new Date().toISOString(),
      });
      setSuccessMsg(`درخواست خرید پلن «${plan.name}» با موفقیت ثبت شد و در انتظار تأیید مدیر است.`);
    } catch (e) {
      alert('خطا در ثبت درخواست. لطفاً دوباره تلاش کنید.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-12 animate-fade-in pb-16 max-w-5xl mx-auto">
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-3 pt-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DB2777]/20 border border-[#DB2777]/40 text-[#F8FAFC] text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          تعرفه‌ها و پلن‌های اختصاصی Karakterinooo. گروه‌ها: نوجوانان  با هدف یادگیری و ساخت کارا
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          تعرفه‌ای متناسب با نیاز نوجوانان و کسب‌وکارها
        </h1>
        <p className="text-neutral-300 text-sm md:text-base">
          از پلن رایگان برای تست و یادگیری تا پلن حرفه‌ای و تجاری با بالاترین سرعت و خروجی تجاری بدون محدودیت.
        </p>
      </div>

      {successMsg && (
        <div className="p-4 rounded-2xl bg-[#DB2777]/20 border border-[#DB2777]/40 text-[#F8FAFC] text-xs md:text-sm font-semibold text-center flex items-center justify-center gap-2">
          <Check className="w-5 h-5" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {plans.map((p) => (
          <div
            key={p.id}
            className={`bg-[#1E1B4B] border rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-2xl relative transition-all ${p.isPopular ? 'border-[#DB2777] ring-2 ring-[#DB2777]/30 scale-105' : 'border-white/10 hover:border-white/20'}`}
          >
            {p.isPopular && (
              <span className="absolute -top-3.5 right-1/2 translate-x-1/2 px-4 py-1 rounded-full bg-[#DB2777] text-white text-[11px] font-bold shadow-lg flex items-center gap-1">
                <Star className="w-3 h-3 fill-white" />
                پیشنهاد ویژه
              </span>
            )}

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{p.name}</h3>
                <div className="flex items-baseline gap-1 mt-4">
                  <span className="text-3xl md:text-4xl font-extrabold text-white">
                    {p.price === 0 ? 'رایگان' : `$${p.price}`}
                  </span>
                  {p.price > 0 && <span className="text-xs text-neutral-400">/ ماهانه</span>}
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/10">
                {(p.features || []).map((feat: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-neutral-300">
                    <Check className="w-4 h-4 text-[#DB2777] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 mt-6 border-t border-white/10">
              <button
                disabled={loading}
                onClick={() => handlePurchase(p)}
                className={`w-full py-3.5 rounded-2xl font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-lg ${p.isPopular ? 'bg-[#DB2777] hover:bg-[#DB2777]/90 text-white' : 'bg-white/10 hover:bg-white/20 text-white border border-white/15'}`}
              >
                <span>{p.price === 0 ? 'شروع رایگان' : 'خرید و ثبت درخواست'}</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Trust & Guarantee Section */}
      <div className="bg-[#1E1B4B]/60 border border-white/10 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-start">
          <h3 className="text-lg font-bold text-white flex items-center justify-center md:justify-start gap-2">
            <ShieldCheck className="w-5 h-5 text-[#DB2777]" />
            <span>تضمین امنیت و پشتیبانی ۲۴ ساعته</span>
          </h3>
          <p className="text-xs text-neutral-300">
            تمامی درخواست‌های خرید پلن‌های تجاری و حرفه‌ای ظرف مدت کمتر از ۲ ساعت توسط تیم پشتیبانی بررسی و تأیید می‌گردند.
          </p>
        </div>
        <a
          href="#/contact"
          className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-2xl text-xs transition-all border border-white/15 whitespace-nowrap"
        >
          ارتباط با پشتیبانی
        </a>
      </div>
    </div>
  );
};
