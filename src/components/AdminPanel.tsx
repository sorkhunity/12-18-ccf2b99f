import React, { useState, useEffect } from 'react';
import { Shield, Users, ShoppingCart, Sparkles, CheckCircle2, XCircle, Trash2, AlertCircle } from 'lucide-react';
import { UserProfile, OrderItem, CharacterItem } from '../types';

interface AdminPanelProps {
  user: UserProfile | null;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'users' | 'orders' | 'characters'>('users');
  const [usersList, setUsersList] = useState<UserProfile[]>([]);
  const [ordersList, setOrdersList] = useState<OrderItem[]>([]);
  const [charactersList, setCharactersList] = useState<CharacterItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAdminData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [uRows, oRows, cRows] = await Promise.all([
        db.list('users'),
        db.list('orders'),
        db.list('characters')
      ]);
      setUsersList(uRows as UserProfile[]);
      setOrdersList(oRows as OrderItem[]);
      setCharactersList(cRows as CharacterItem[]);
    } catch (err: any) {
      setError(err?.message || 'خطا در بارگذاری اطلاعات پنل مدیریت');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
    const unsubU = db.subscribe('users', fetchAdminData);
    const unsubO = db.subscribe('orders', fetchAdminData);
    const unsubC = db.subscribe('characters', fetchAdminData);
    return () => {
      unsubU();
      unsubO();
      unsubC();
    };
  }, []);

  const handleReviewOrder = async (orderId: string, status: 'approved' | 'rejected') => {
    try {
      await db.update('orders', orderId, { status });
      // If approved, update user credits or plan status if needed
      await fetchAdminData();
    } catch (err: any) {
      alert('خطا در به‌روزرسانی سفارش: ' + (err?.message || ''));
    }
  };

  const handleToggleStatus = async (userId: string, currentStatus?: string) => {
    const newStatus = currentStatus === 'suspended' ? 'active' : 'suspended';
    try {
      await db.update('users', userId, { status: newStatus });
      await fetchAdminData();
    } catch (err: any) {
      alert('خطا در تغییر وضعیت کاربر: ' + (err?.message || ''));
    }
  };

  const handleDeleteCharacter = async (charId: string) => {
    if (!confirm('آیا از حذف این کاراکتر اطمینان دارید؟')) return;
    try {
      await db.remove('characters', charId);
      await fetchAdminData();
    } catch (err: any) {
      alert('خطا در حذف کاراکتر: ' + (err?.message || ''));
    }
  };

  if (user?.role !== 'owner' && user?.role !== 'admin') {
    return (
      <div className="max-w-xl mx-auto py-20 text-center space-y-6">
        <div className="w-16 h-16 bg-[#DB2777]/20 border border-[#DB2777]/40 rounded-full flex items-center justify-center mx-auto text-[#F8FAFC]">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-white">دسترسی غیرمجاز</h2>
        <p className="text-sm text-neutral-300">
          شما دسترسی لازم برای ورود به پنل مدیریت «Karakterinooo. گروه‌ها: نوجوانان  با هدف یادگیری و ساخت کارا» را ندارید. لطفاً با حساب مدیریتی وارد شوید.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in pb-16 max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-[#1E1B4B] border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-2 text-start w-full md:w-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DB2777]/20 border border-[#DB2777]/40 text-[#F8FAFC] text-xs font-bold">
            <Shield className="w-3.5 h-3.5" />
            پنل مدیریت اختصاصی ادمین
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white">مدیریت کاربران، سفارشات و محتوا</h1>
          <p className="text-xs text-neutral-300">
            بررسی درخواست‌های خرید پلن‌های کسب‌وکار و نظارت بر کاراکترهای ساخته شده در پلتفرم.
          </p>
        </div>

        <div className="flex gap-2 w-full md:w-auto justify-start md:justify-end">
          <button
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'users' ? 'bg-[#DB2777] text-white shadow-lg' : 'bg-white/10 text-neutral-300 hover:bg-white/15'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>کاربران ({usersList.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'orders' ? 'bg-[#DB2777] text-white shadow-lg' : 'bg-white/10 text-neutral-300 hover:bg-white/15'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            <span>سفارشات پلن ({ordersList.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('characters')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'characters' ? 'bg-[#DB2777] text-white shadow-lg' : 'bg-white/10 text-neutral-300 hover:bg-white/15'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>کاراکترها ({charactersList.length})</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-[#DB2777]/20 border border-[#DB2777]/40 text-[#F8FAFC] text-xs text-center">
          {error}
        </div>
      )}

      {loading ? (
        <div className="py-20 text-center text-neutral-400 text-sm">در حال بارگذاری اطلاعات پنل...</div>
      ) : (
        <>
          {/* Users Tab */}
          {activeTab === 'users' && (
            <div className="bg-[#1E1B4B] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
              <div className="p-6 border-b border-white/10">
                <h2 className="text-lg font-bold text-white">لیست کاربران پلتفرم</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-start text-xs text-white">
                  <thead className="bg-[#1E1B4B]/50 text-neutral-400 border-b border-white/10">
                    <tr>
                      <th className="p-4 text-start">نام کاربر</th>
                      <th className="p-4 text-start">ایمیل</th>
                      <th className="p-4 text-start">گروه هدف</th>
                      <th className="p-4 text-start">اعتبار (تولید باقی‌مانده)</th>
                      <th className="p-4 text-start">وضعیت</th>
                      <th className="p-4 text-end">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {usersList.map((u) => (
                      <tr key={u.id} className="hover:bg-white/5">
                        <td className="p-4 font-bold">{u.name}</td>
                        <td className="p-4 text-neutral-300">{u.email}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            u.ageGroup === 'teen' ? 'bg-[#DB2777]/20 text-[#F8FAFC] border border-[#DB2777]/30' : 'bg-[#DB2777]/20 text-[#F8FAFC] border border-[#DB2777]/30'
                          }`}>
                            {u.ageGroup === 'teen' ? 'نوجوان (۱۲-۱۸ سال)' : 'کسب‌وکار کوچک'}
                          </span>
                        </td>
                        <td className="p-4 font-bold text-[#DB2777]">{u.credits} اعتبار</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            u.status === 'suspended' ? 'bg-[#DB2777]/20 text-[#F8FAFC]' : 'bg-[#DB2777]/20 text-[#F8FAFC]'
                          }`}>
                            {u.status === 'suspended' ? 'معلق شده' : 'فعال'}
                          </span>
                        </td>
                        <td className="p-4 text-end">
                          <button
                            onClick={() => handleToggleStatus(u.id || '', u.status)}
                            className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all ${
                              u.status === 'suspended' ? 'bg-[#DB2777]/20 hover:bg-[#DB2777]/30 text-[#F8FAFC]' : 'bg-[#DB2777]/20 hover:bg-[#DB2777]/30 text-[#F8FAFC]'
                            }`}
                          >
                            {u.status === 'suspended' ? 'فعال‌سازی' : 'تعلیق حساب'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div className="bg-[#1E1B4B] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
              <div className="p-6 border-b border-white/10">
                <h2 className="text-lg font-bold text-white">درخواست‌های خرید پلن و سفارشات تجاری</h2>
              </div>
              {ordersList.length === 0 ? (
                <div className="p-12 text-center text-neutral-400 text-xs">هیچ درخواست خریدی ثبت نشده است.</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-start text-xs text-white">
                    <thead className="bg-[#1E1B4B]/50 text-neutral-400 border-b border-white/10">
                      <tr>
                        <th className="p-4 text-start">کاربر</th>
                        <th className="p-4 text-start">نام پلن</th>
                        <th className="p-4 text-start">مبلغ</th>
                        <th className="p-4 text-start">وضعیت درخواست</th>
                        <th className="p-4 text-end">تایید / رد</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {ordersList.map((o) => (
                        <tr key={o.id} className="hover:bg-white/5">
                          <td className="p-4">
                            <div className="font-bold">{o.userName || 'کاربر پلتفرم'}</div>
                            <div className="text-[10px] text-neutral-400">{o.userEmail}</div>
                          </td>
                          <td className="p-4 font-bold text-[#DB2777]">{o.planName}</td>
                          <td className="p-4 font-mono">{o.amount} {o.currency}</td>
                          <td className="p-4">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                              o.status === 'approved' ? 'bg-[#DB2777]/20 text-[#F8FAFC] border border-[#DB2777]/30' :
                              o.status === 'rejected' ? 'bg-[#DB2777]/20 text-[#F8FAFC] border border-[#DB2777]/30' :
                              'bg-[#DB2777]/20 text-[#F8FAFC] border border-[#DB2777]/30'
                            }`}>
                              {o.status === 'approved' ? 'تایید شده' : o.status === 'rejected' ? 'رد شده' : 'در انتظار بررسی'}
                            </span>
                          </td>
                          <td className="p-4 text-end space-x-2 space-x-reverse">
                            {o.status === 'pending' && (
                              <>
                                <button
                                  onClick={() => handleReviewOrder(o.id || '', 'approved')}
                                  className="px-3 py-1.5 rounded-lg bg-[#DB2777]/20 hover:bg-[#DB2777]/30 text-[#F8FAFC] text-[11px] font-bold inline-flex items-center gap-1"
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  <span>تایید</span>
                                </button>
                                <button
                                  onClick={() => handleReviewOrder(o.id || '', 'rejected')}
                                  className="px-3 py-1.5 rounded-lg bg-[#DB2777]/20 hover:bg-[#DB2777]/30 text-[#F8FAFC] text-[11px] font-bold inline-flex items-center gap-1"
                                >
                                  <XCircle className="w-3.5 h-3.5" />
                                  <span>رد</span>
                                </button>
                              </>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Characters Tab */}
          {activeTab === 'characters' && (
            <div className="bg-[#1E1B4B] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
              <div className="p-6 border-b border-white/10">
                <h2 className="text-lg font-bold text-white">مدیریت کاراکترهای تولید شده کاربران</h2>
              </div>
              {charactersList.length === 0 ? (
                <div className="p-12 text-center text-neutral-400 text-xs">هیچ کاراکتری ساخته نشده است.</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                  {charactersList.map((ch) => (
                    <div key={ch.id} className="bg-[#1E1B4B]/60 border border-white/10 rounded-2xl overflow-hidden flex flex-col">
                      <div className="relative h-48 overflow-hidden bg-black/40">
                        <img src={ch.imageUrl} alt={ch.title} className="w-full h-full object-cover" />
                        <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-bold text-[#F8FAFC]">
                          {ch.style}
                        </span>
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                        <div className="space-y-1">
                          <h3 className="text-sm font-bold text-white">{ch.title}</h3>
                          <p className="text-[11px] text-neutral-300 line-clamp-2">{ch.prompt}</p>
                        </div>
                        <div className="flex justify-between items-center pt-3 border-t border-white/10">
                          <span className="text-[10px] text-neutral-400">سازنده: {ch.userName || 'کاربر'}</span>
                          <button
                            onClick={() => handleDeleteCharacter(ch.id || '')}
                            className="p-2 rounded-xl bg-[#DB2777]/20 hover:bg-[#DB2777]/30 text-[#F8FAFC] transition-all"
                            title="حذف کاراکتر"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};
