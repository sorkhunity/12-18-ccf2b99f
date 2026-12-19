import OrganizationServices from "./OrganizationServices";
import React from 'react';
import { Sparkles, Heart, ShieldCheck, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

interface FooterProps {
  navigate: (route: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  return (
    <footer className="bg-[#1E1B4B] text-[#F8FAFC] border-t border-[#DB2777]/30 pt-16 pb-12 mt-20" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate?.('home')}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#DB2777] to-[#DB2777] flex items-center justify-center shadow-md">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-extrabold text-lg text-white">
                Karakterinooo
              </span>
            </div>
            <p className="text-sm text-[#F8FAFC]/80 leading-relaxed">
              Karakterinooo. گروه‌ها: نوجوانان با هدف یادگیری و ساخت کاراکتر شخصی و کسب‌وکارهای کوچک با هدف طراحی سریع ماسکوت بدون پیچیدگی و هزینه بالا.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#F8FAFC] font-semibold bg-[#DB2777]/10 px-3 py-1.5 rounded-lg w-fit border border-[#DB2777]/20">
              <ShieldCheck className="w-4 h-4" />
              <span>محیط امن هوش مصنوعی برای نوجوانان</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-4">
            <h4 className="font-bold text-base text-white border-r-4 border-[#DB2777] pr-3">
              دسترسی سریع
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F8FAFC]/80">
              <li>
                <button onClick={() => navigate?.('studio')} className="hover:text-white transition-colors">
                  استودیو هوش مصنوعی کاراکتر
                </button>
              </li>
              <li>
                <button onClick={() => navigate?.('gallery')} className="hover:text-white transition-colors">
                  گالری سبک‌ها و نمونه‌ها
                </button>
              </li>
              <li>
                <button onClick={() => navigate?.('pricing')} className="hover:text-white transition-colors">
                  تعرفه‌ها و اشتراک‌های ماهانه
                </button>
              </li>
              <li>
                <button onClick={() => navigate?.('contact')} className="hover:text-white transition-colors">
                  راهنمای ساخت کاراکتر و پشتیبانی
                </button>
              </li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div className="space-y-4">
            <h4 className="font-bold text-base text-white border-r-4 border-[#DB2777] pr-3">
              دسته‌های محبوب
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F8FAFC]/80">
              <li className="cursor-pointer hover:text-white" onClick={() => navigate?.('gallery')}>کاراکتر انیمه‌ای ربات قهرمان</li>
              <li className="cursor-pointer hover:text-white" onClick={() => navigate?.('gallery')}>اژدهای کوچک فانتزی و گیمینگ</li>
              <li className="cursor-pointer hover:text-white" onClick={() => navigate?.('gallery')}>ماسکوت روباه تجاری کسب‌وکار</li>
              <li className="cursor-pointer hover:text-white" onClick={() => navigate?.('gallery')}>آواتارهای سه‌بعدی و سایبرپانک</li>
            </ul>
          </div>

          {/* Contact info */}
          <div className="space-y-4">
            <h4 className="font-bold text-base text-white border-r-4 border-[#DB2777] pr-3">
              ارتباط با ما
            </h4>
            <ul className="space-y-3 text-sm text-[#F8FAFC]/80">
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#DB2777]" />
                <span>support@karakterinooo.ai</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#DB2777]" />
                <span>۰۲۱-۸۸۷۷۶۶۵۵ (پشتیبانی ابری)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#DB2777]" />
                <span>تهران، مرکز فناوری هوش مصنوعی</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8FAFC]/60">
          <p>© {new Date().getFullYear()} Karakterinooo. گروه‌ها: نوجوانان با هدف یادگیری و ساخت کارا. تمام حقوق محفوظ است.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-white cursor-pointer" onClick={() => navigate?.('contact')}>حریم خصوصی</span>
            <span className="hover:text-white cursor-pointer" onClick={() => navigate?.('contact')}>شرایط استفاده</span>
            <span className="hover:text-white cursor-pointer" onClick={() => navigate?.('contact')}>قوانین نوجوانان</span>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 px-4 pt-4">
          <OrganizationServices business={"پلتفرم آموزش طراحی کاراکتر برای نوجوانان12تا18سال"} />
        </div>
      </footer>
  );
};
