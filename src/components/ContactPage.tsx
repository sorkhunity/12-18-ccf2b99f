import React, { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle2, PhoneCall, HelpCircle, ChevronDown } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: 'پشتیبانی فنی', message: '' });
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert('لطفاً تمامی فیلدهای فرم را پر کنید.');
      return;
    }
    setSubmitted(true);
  };

  const faqs = [
    {
      q: 'چگونه می‌توانم کاراکتر انیمیشنی یا گیم خود را بسازم؟',
      a: 'کافی است به استودیوی هوش مصنوعی بروید، توصیف متنی کاراکتر خود را بنویسید (مثلاً ربات جنگجوی شجاع)، سبک مورد نظر را انتخاب کنید و دکمه تولید را بزنید.'
    },
    {
      q: 'آیا خروجی‌ها حق نشر تجاری دارند؟',
      a: 'بله، در پلن Business کسب‌وکارها تمامی خروجی‌ها با مجوز کامل تجاری برای استفاده در بازی‌ها، انیمیشن‌ها و ماسکوت برند ارائه می‌شوند.'
    },
    {
      q: 'چگونه درخواست خرید پلن را ثبت کنم؟',
      a: 'از صفحه تعرفه‌ها، پلن دلخواه خود را انتخاب کنید و روی دکمه ثبت درخواست کلیک کنید. پس از بررسی مدیر، پلن شما فعال خواهد شد.'
    },
    {
      q: 'آیا نوجوانان زیر ۱۸ سال می‌توانند از پلتفرم استفاده کنند؟',
      a: 'بله! Karakterinooo به طور ویژه برای نوجوانان ۱۲ تا ۱۸ سال طراحی شده است تا به ساده‌ترین شکل و بدون نیاز به دانش پیچیده گرافیکی، کاراکترهای دلخواه خود را بسازند.'
    }
  ];

  return (
    <div className="space-y-12 animate-fade-in pb-16 max-w-5xl mx-auto">
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-3 pt-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DB2777]/20 border border-[#DB2777]/40 text-[#F8FAFC] text-xs font-bold">
          <HelpCircle className="w-3.5 h-3.5" />
          ارتباط با ما و راهنمای جامع
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          سوالی دارید؟ ما اینجا هستیم تا کمک کنیم
        </h1>
        <p className="text-neutral-300 text-sm md:text-base">
          تیم پشتیبانی Karakterinooo. گروه‌ها: نوجوانان  با هدف یادگیری و ساخت کارا آماده پاسخگویی به سوالات شماست.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Contact Form */}
        <div className="bg-[#1E1B4B] border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-[#DB2777]" />
            <span>ارسال پیام به پشتیبانی</span>
          </h2>

          {submitted ? (
            <div className="p-8 rounded-2xl bg-[#DB2777]/20 border border-[#DB2777]/40 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#DB2777] mx-auto" />
              <h3 className="text-lg font-bold text-white">پیام شما با موفقیت ارسال شد</h3>
              <p className="text-xs text-neutral-300">
                کارشناسان ما در سریع‌ترین زمان ممکن (کمتر از ۳ ساعت) با شما تماس خواهند گرفت.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold"
              >
                ارسال پیام دیگر
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs text-neutral-300 font-medium block">نام و نام خانوادگی</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="مثال: علی رضایی"
                  className="w-full px-4 py-3 rounded-xl bg-[#1E1B4B]/80 border border-white/15 text-white text-xs focus:outline-none focus:border-[#DB2777]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-neutral-300 font-medium block">ایمیل یا شماره تماس</label>
                <input
                  type="text"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#1E1B4B]/80 border border-white/15 text-white text-xs focus:outline-none focus:border-[#DB2777]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-neutral-300 font-medium block">موضوع درخواست</label>
                <select
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#1E1B4B]/80 border border-white/15 text-white text-xs focus:outline-none focus:border-[#DB2777]"
                >
                  <option value="پشتیبانی فنی">پشتیبانی استودیو و تولید کاراکتر</option>
                  <option value="خرید پلن">سوال درباره پلن‌ها و پرداخت</option>
                  <option value="کسب‌وکار">سفارش ماسکوت اختصاصی کسب‌وکار</option>
                  <option value="سایر">سایر موارد</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-neutral-300 font-medium block">متن پیام</label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="متن پیام خود را بنویسید..."
                  className="w-full px-4 py-3 rounded-xl bg-[#1E1B4B]/80 border border-white/15 text-white text-xs focus:outline-none focus:border-[#DB2777] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-[#DB2777] hover:bg-[#DB2777]/90 text-white text-xs font-bold transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <span>ارسال پیام</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

        {/* FAQs and Info */}
        <div className="space-y-6">
          <div className="bg-[#1E1B4B] border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl space-y-4">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#DB2777]" />
              <span>سوالات متداول</span>
            </h2>

            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="border border-white/10 rounded-2xl overflow-hidden bg-[#1E1B4B]/50">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-4 py-3 text-start flex items-center justify-between text-xs font-bold text-white hover:bg-white/5 transition-all"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180 text-[#DB2777]' : 'text-neutral-400'}`} />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 pt-1 text-xs text-neutral-300 leading-relaxed border-t border-white/5">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#DB2777]/20 to-[#1E1B4B] border border-[#DB2777]/30 rounded-3xl p-6 flex items-center gap-4">
            <PhoneCall className="w-10 h-10 text-[#DB2777] shrink-0" />
            <div>
              <h3 className="text-sm font-bold text-white">پشتیبانی فوری در تلگرام و واتساپ</h3>
              <p className="text-[11px] text-neutral-300 mt-1">
                برای راهنمایی آنی در ساخت کاراکتر و دریافت پاسخ‌های سریع با تیم پشتیبانی در ارتباط باشید.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
