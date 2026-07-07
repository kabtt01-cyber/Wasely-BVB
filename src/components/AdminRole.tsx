/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Users, Store, Navigation, ShoppingBag, FolderTree, 
  MapPin, Percent, Tag, HelpCircle, Bell, FileBarChart, 
  Settings, Check, X, ShieldAlert, Ban, AlertTriangle, Plus, Trash2
} from 'lucide-react';
import { REAL_STORES, REAL_PRODUCTS, REAL_ORDERS, REAL_CATEGORIES, SADAT_ZONES } from '../data/mockRealData';

interface AdminRoleProps {
  currentScreen: string;
  setScreen: (scr: string) => void;
  darkMode: boolean;
}

export default function AdminRole({
  currentScreen,
  setScreen,
  darkMode
}: AdminRoleProps) {
  
  // Interactive global admin state
  const [usersList, setUsersList] = useState([
    { id: 1, name: 'أحمد فتحي عبد ربه', phone: '01012345678', zone: 'المنطقة الحادية عشر', ordersCount: 24, status: 'نشط' },
    { id: 2, name: 'هاني السيد جلال', phone: '01048591234', zone: 'المنطقة الرابعة', ordersCount: 18, status: 'نشط' },
    { id: 3, name: 'أشرف محمود الدمنهوري', phone: '01248911522', zone: 'محيط الجامعة', ordersCount: 2, status: 'محظور' }
  ]);

  const [storesList, setStoresList] = useState(REAL_STORES);
  
  const [driversList, setDriversList] = useState([
    { id: 1, name: 'محمد رأفت الساداتي', phone: '01014895621', vehicle: 'موتوسيكل دايون', status: 'نشط', balance: 185 },
    { id: 2, name: 'سيد عبد العال', phone: '01148596231', vehicle: 'سيارة لانوس', status: 'انتظار الموافقة', balance: 0 },
    { id: 3, name: 'مصطفى عيسى', phone: '01596482110', vehicle: 'فيسبا هندي', status: 'نشط', balance: 120 }
  ]);

  const [complaintsList, setComplaintsList] = useState([
    { id: 1, sender: 'أحمد فتحي (عميل)', details: 'تأخر المندوب في استلام الوجبة من محل الشاورما بـ 20 دقيقة عن المعتاد', date: 'اليوم، 01:20 م', status: 'قيد المراجعة' },
    { id: 2, sender: 'محمد رأفت (مندوب)', details: 'العميل قام بإلغاء الطلب بعد تحركي لعنوانه بمدينة السادات وأطالب برسوم التوصيل', date: 'أمس، 06:10 م', status: 'تم الحل بنجاح' }
  ]);

  // Global settings
  const [globalCommission, setGlobalCommission] = useState(10); // 10%
  const [activeSupportHours, setActiveSupportHours] = useState('24 ساعة يومياً');
  
  // Cities & Zones state
  const [citiesList, setCitiesList] = useState(['مدينة السادات', 'المنوفية (توسع مستقبلي)']);
  const [zonesList, setZonesList] = useState(SADAT_ZONES.map(z => z.name));
  const [newZoneName, setNewZoneName] = useState('');

  // Vouchers state
  const [vouchers, setVouchers] = useState([
    { code: 'SADAT10', value: 'خصم 10%', type: 'عام', status: 'نشط' },
    { code: 'WASELYFREE', value: 'توصيل مجاني', type: 'جدد', status: 'نشط' }
  ]);
  const [newVoucherCode, setNewVoucherCode] = useState('');
  const [newVoucherVal, setNewVoucherVal] = useState('');

  // Push notifications
  const [pushTitle, setPushTitle] = useState('');
  const [pushBody, setPushBody] = useState('');
  const [pushSuccess, setPushSuccess] = useState(false);

  return (
    <div className="w-full h-full">
      
      {/* 1. Dashboard (Super Admin Console) */}
      {currentScreen === 'dashboard' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-3">
            <div>
              <h2 className="text-xl font-black text-slate-900 flex items-center gap-1.5">
                <ShieldAlert className="w-5 h-5 text-emerald-500" />
                لوحة الإدارة المركزية والتحكم (Super Admin)
              </h2>
              <p className="text-xs text-slate-500 mt-1">إحصائيات وقراءات حية لمدينة السادات والمناطق المحيطة بها</p>
            </div>
            <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-md">حساب المشرف الرئيسي الرئيسي 🔒</span>
          </div>

          {/* Core Metrics Bento Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="p-4 bg-white border border-slate-200 rounded-xl">
              <span className="text-slate-400 text-[10px] block font-bold">إجمالي العملاء المسجلين</span>
              <span className="text-2xl font-black text-slate-900 block mt-1">{usersList.length + 1240} مستخدم</span>
              <span className="text-xs text-emerald-600 font-bold block mt-1">👥 +42 عميل جديد اليوم</span>
            </div>
            <div className="p-4 bg-white border border-slate-200 rounded-xl">
              <span className="text-slate-400 text-[10px] block font-bold">إجمالي المتاجر النشطة</span>
              <span className="text-2xl font-black text-slate-900 block mt-1">{storesList.length} متاجر</span>
              <span className="text-xs text-slate-500 block mt-1">🏪 مطاعم وصيدليات وبقالة</span>
            </div>
            <div className="p-4 bg-white border border-slate-200 rounded-xl">
              <span className="text-slate-400 text-[10px] block font-bold">المناديب المسجلين (الكباتن)</span>
              <span className="text-2xl font-black text-slate-900 block mt-1">{driversList.length} كابتن</span>
              <span className="text-xs text-emerald-600 font-bold block mt-1">🛵 {driversList.filter(d => d.status === 'نشط').length} متاحين حالاً بالشارع</span>
            </div>
            <div className="p-4 bg-white border border-slate-200 rounded-xl">
              <span className="text-slate-400 text-[10px] block font-bold">أرباح عمولات المنصة الإجمالية</span>
              <span className="text-2xl font-black text-emerald-600 block mt-1">45,840 ج.م</span>
              <span className="text-xs text-slate-400 block mt-1">نسبة {globalCommission}% من التوصيل</span>
            </div>
          </div>

          {/* Quick Stats table */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
              <h3 className="font-extrabold text-xs text-slate-400 uppercase border-b border-slate-100 pb-2 mb-3">مستجدات بانتظار تصرف الإدارة</h3>
              
              <div className="space-y-3">
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-slate-900 block">طلب مندوب جديد بانتظار فحص المستندات</span>
                    <span className="text-[10px] text-slate-500 mt-0.5">الاسم: كابتن سيد عبد العال (سيارة)</span>
                  </div>
                  <button 
                    onClick={() => setScreen('drivers')}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-3 py-1 rounded text-[11px]"
                  >
                    مراجعة الملفات
                  </button>
                </div>

                <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-slate-900 block">تذكرة شكوى عاجلة مرفوعة من عميل</span>
                    <span className="text-[10px] text-slate-500 mt-0.5">تأخر المندوب في استلام الوجبة</span>
                  </div>
                  <button 
                    onClick={() => setScreen('complaints')}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-3 py-1 rounded text-[11px]"
                  >
                    حل الشكوى
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm text-center flex flex-col justify-center">
              <span className="text-4xl block">📈</span>
              <h4 className="font-black text-sm text-slate-900 mt-2">معدل الطلبات الناجحة يومياً بالسادات</h4>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                تسجل المنصة حالياً متوسط 140 طلب ناجح يومياً، مع تركز 65% من الطلبيات في فترات الغداء (03:00 م - 07:00 م).
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 2. Clients list */}
      {currentScreen === 'users' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">إدارة العملاء المسجلين بالمنصة</h2>
            <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded font-bold">العملاء النشطون: {usersList.length}</span>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead className="bg-slate-50 text-slate-400 font-extrabold uppercase border-b border-slate-200">
                  <tr>
                    <th className="p-4">اسم العميل</th>
                    <th className="p-4">رقم الهاتف</th>
                    <th className="p-4">المنطقة والحي</th>
                    <th className="p-4">إجمالي الطلبات</th>
                    <th className="p-4">الحالة</th>
                    <th className="p-4 text-center">التحكم</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {usersList.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50/50">
                      <td className="p-4 font-bold text-slate-900">{user.name}</td>
                      <td className="p-4 font-mono">{user.phone}</td>
                      <td className="p-4 font-medium text-slate-600">{user.zone}</td>
                      <td className="p-4 font-black">{user.ordersCount} طلب</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          user.status === 'نشط' ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="p-4 flex justify-center gap-2">
                        {user.status === 'نشط' ? (
                          <button 
                            onClick={() => {
                              setUsersList(usersList.map(u => u.id === user.id ? { ...u, status: 'محظور' } : u));
                            }}
                            className="bg-red-50 hover:bg-red-100 text-red-600 font-bold px-2.5 py-1 rounded text-[10px] transition-all flex items-center gap-1"
                          >
                            <Ban className="w-3.5 h-3.5" /> حظر العميل
                          </button>
                        ) : (
                          <button 
                            onClick={() => {
                              setUsersList(usersList.map(u => u.id === user.id ? { ...u, status: 'نشط' } : u));
                            }}
                            className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded text-[10px] transition-all"
                          >
                            إلغاء الحظر
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 3. Stores management */}
      {currentScreen === 'stores' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">إدارة ومراقبة المتاجر المسجلة</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {storesList.map((store) => (
              <div key={store.id} className="p-4 bg-white border border-slate-200 rounded-2xl flex justify-between gap-4">
                <div className="flex gap-3">
                  <img src={store.image} alt={store.name} className="w-16 h-16 rounded-xl object-cover" />
                  <div>
                    <h3 className="font-extrabold text-sm text-slate-900">{store.name}</h3>
                    <p className="text-xs text-slate-500 mt-1">القسم الرئيسي: {store.category} | التقييم: ⭐ {store.rating}</p>
                    <p className="text-[11px] text-slate-400 mt-1 font-medium">📍 الموقع: {store.location}</p>
                  </div>
                </div>

                <div className="flex flex-col justify-between items-end">
                  <span className="text-[10px] bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded font-bold">متجر نشط ويبيع ✅</span>
                  <button 
                    onClick={() => setStoresList(storesList.filter(s => s.id !== store.id))}
                    className="text-red-500 hover:text-red-700 text-xs font-bold mt-2"
                  >
                    حذف المتجر
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Drivers management */}
      {currentScreen === 'drivers' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">إدارة المناديب وتفعيل الكباتن</h2>
          </div>

          <div className="space-y-3">
            {driversList.map((driver) => (
              <div key={driver.id} className="p-4 bg-white border border-slate-200 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm hover:border-emerald-500 transition-all">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-sm text-slate-900">{driver.name}</h3>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      driver.status === 'نشط' ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'
                    }`}>
                      {driver.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">رقم الجوال: <span className="font-mono font-bold text-slate-700">{driver.phone}</span> | نوع المركبة: {driver.vehicle}</p>
                  <span className="text-[11px] text-slate-400 mt-1 block">رصيد محفظة المندوب المعلقة: <span className="font-bold text-emerald-600">{driver.balance} ج.م</span></span>
                </div>

                <div className="flex gap-2 self-stretch md:self-auto justify-end">
                  {driver.status === 'انتظار الموافقة' ? (
                    <>
                      <button 
                        onClick={() => {
                          setDriversList(driversList.map(d => d.id === driver.id ? { ...d, status: 'نشط' } : d));
                        }}
                        className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black px-3.5 py-1.5 rounded-lg text-xs"
                      >
                        موافقة وتفعيل الحساب فورا ✓
                      </button>
                      <button 
                        onClick={() => setDriversList(driversList.filter(d => d.id !== driver.id))}
                        className="bg-red-50 hover:bg-red-100 text-red-600 font-bold px-3 py-1.5 rounded-lg text-xs"
                      >
                        رفض الطلب
                      </button>
                    </>
                  ) : (
                    <button 
                      onClick={() => {
                        setDriversList(driversList.map(d => d.id === driver.id ? { ...d, status: 'انتظار الموافقة' } : d));
                      }}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold px-3 py-1.5 rounded-lg text-xs"
                    >
                      إلغاء التنشيط مؤقتاً
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. Global orders list */}
      {currentScreen === 'orders' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">سجل الرحلات والطلبات بالمنصة بالكامل</h2>
          </div>

          <div className="space-y-4">
            {REAL_ORDERS.map((order) => (
              <div key={order.id} className="p-4 bg-white border border-slate-200 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black font-mono">#{order.id}</span>
                    <span className="text-xs bg-slate-100 text-slate-800 px-2 py-0.5 rounded font-bold">{order.storeName}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-2 font-medium">📦 محتويات الفاتورة: {order.items.map(i => `${i.name} (x${i.qty})`).join('، ')}</p>
                  <span className="text-[10px] text-slate-400 mt-1 block">تاريخ الفاتورة: {order.date}</span>
                </div>

                <div className="text-right">
                  <span className="text-xs font-bold text-slate-950 block">{order.total} ج.م</span>
                  <span className="text-[10px] text-emerald-600 font-bold mt-1 inline-block">{order.statusArabic}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. Global categories management */}
      {currentScreen === 'categories' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">إدارة الأقسام والـ Categories العالمية بالمنصة</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {REAL_CATEGORIES.map((cat, idx) => (
                <div key={idx} className="p-4 bg-white border border-slate-200 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{cat.icon}</span>
                    <div>
                      <h4 className="font-extrabold text-xs text-slate-900">{cat.name}</h4>
                      <span className="text-[10px] text-slate-400 mt-0.5 block">{cat.count} متجر نشط</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="bg-white border-2 border-slate-900 rounded-2xl p-5 space-y-4">
              <h3 className="font-extrabold text-sm text-slate-900">إضافة قسم عالمي جديد</h3>
              <p className="text-xs text-slate-400 leading-relaxed">عند إضافة قسم جديد، سيظهر فوراً لجميع التجار عند تسجيل محلاتهم بالمنصة، ويظهر للعميل بصفحته الرئيسية.</p>
              
              <div>
                <label className="block text-xs text-slate-450 mb-1">اسم القسم</label>
                <input type="text" placeholder="مثال: صيدليات ومستلزمات علاجية" className="w-full p-2.5 rounded-lg text-xs border border-slate-200" />
              </div>
              <div>
                <label className="block text-xs text-slate-450 mb-1">أيقونة تعبيرية (Emoji)</label>
                <input type="text" placeholder="💊" className="w-full p-2.5 rounded-lg text-xs border border-slate-200" />
              </div>
              
              <button 
                onClick={() => alert('تم تسجيل القسم بنجاح وسيتوفر للعملاء فوراً')}
                className="w-full bg-emerald-500 text-slate-950 font-black py-2.5 rounded-xl text-xs"
              >
                حفظ ونشر القسم الجديد 🚀
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 7. Cities + 8. Zones management */}
      {(currentScreen === 'cities' || currentScreen === 'zones') && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">إدارة التغطية الجغرافية والمدن والمناطق</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left: Active Zones in Sadat */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <h3 className="font-extrabold text-sm text-slate-900 border-b border-slate-100 pb-2">أحياء ومناطق السادات المغطاة حالياً</h3>
              
              <div className="flex flex-wrap gap-2">
                {zonesList.map((zone, idx) => (
                  <span key={idx} className="bg-slate-100 text-slate-800 text-xs font-bold px-3 py-1 rounded-md flex items-center gap-1.5">
                    📍 {zone}
                    <button 
                      onClick={() => setZonesList(zonesList.filter(z => z !== zone))}
                      className="text-red-500 hover:text-red-700 font-black text-[10px]"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Add new zone to Sadat */}
            <div className="bg-white border-2 border-slate-900 rounded-2xl p-5 space-y-4 shadow-sm">
              <h3 className="font-extrabold text-sm text-slate-900">إضافة حي أو منطقة فرعية جديدة</h3>
              <p className="text-xs text-slate-400">تساعد المناطق المحددة بدقة في تسهيل اختيار المندوب لموقع استلام الوجبة وسرعة التوصيل.</p>
              
              <div>
                <label className="block text-xs text-slate-450 mb-1">اسم المنطقة الفرعية بالسادات</label>
                <input 
                  type="text" 
                  value={newZoneName}
                  onChange={(e) => setNewZoneName(e.target.value)}
                  placeholder="مثال: المنطقة السابعة (المستقبل)" 
                  className="w-full p-2.5 rounded-lg text-xs border border-slate-200" 
                />
              </div>

              <button 
                onClick={() => {
                  if (newZoneName) {
                    setZonesList([...zonesList, newZoneName]);
                    setNewZoneName('');
                  }
                }}
                className="w-full bg-emerald-500 text-slate-950 font-black py-2.5 rounded-xl text-xs"
              >
                تسجيل المنطقة الجغرافية وحفظها 📍
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 9. Commission Rate Settings */}
      {currentScreen === 'commissions' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">السياسات المالية ونسب العمولات والضرائب</h2>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-md mx-auto text-center space-y-6">
            <span className="text-4xl">💰</span>
            
            <div>
              <h3 className="font-black text-base text-slate-900">نسبة اقتطاع عمولة التوصيل</h3>
              <p className="text-xs text-slate-400 mt-1">تستقطع هذه النسبة تلقائياً من الفاتورة الصافية لمبيعات التاجر لتشغيل التطوير والصيانة.</p>
            </div>

            <div className="p-5 bg-slate-50 rounded-xl space-y-4 text-right">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-500">العمولة الحالية للتاجر:</span>
                <span className="text-lg font-black text-emerald-600">{globalCommission}%</span>
              </div>
              
              <input 
                type="range" 
                min={5} 
                max={25} 
                value={globalCommission}
                onChange={(e) => setGlobalCommission(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500" 
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                <span>حد أدنى (5%)</span>
                <span>حد أقصى (25%)</span>
              </div>
            </div>

            <button 
              onClick={() => alert('تم تحديث العمولات وحفظ السياسات بنجاح في نظام واصلي')}
              className="w-full bg-emerald-500 text-slate-950 font-black py-2.5 rounded-xl text-xs shadow-md"
            >
              حفظ وتطبيق النسبة الحالية 💾
            </button>
          </div>
        </div>
      )}

      {/* 10. Global active offers (Vouchers) */}
      {currentScreen === 'offers' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">إدارة كوبونات الخصم والعروض العالمية</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* List */}
            <div className="space-y-3">
              {vouchers.map((v, idx) => (
                <div key={idx} className="p-4 bg-white border border-slate-200 rounded-xl flex justify-between items-center">
                  <div>
                    <span className="font-black text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200 font-mono">{v.code}</span>
                    <span className="text-[10px] text-slate-400 block mt-1.5">النوع: {v.type} | الحالة: {v.status}</span>
                  </div>
                  <span className="text-xs font-bold text-slate-900">{v.value}</span>
                </div>
              ))}
            </div>

            {/* Create voucher form */}
            <div className="bg-white border-2 border-slate-900 rounded-2xl p-5 space-y-4 shadow-sm">
              <h3 className="font-extrabold text-sm text-slate-900">إنشاء كوبون خصم عالمي جديد</h3>
              
              <div>
                <label className="block text-xs text-slate-400 mb-1">كود الكوبون بالإنجليزية (Capital)</label>
                <input 
                  type="text" 
                  value={newVoucherCode} 
                  onChange={(e) => setNewVoucherCode(e.target.value)}
                  placeholder="مثال: EXTRASADAT" 
                  className="w-full p-2.5 rounded-lg text-xs font-bold font-mono text-left border border-slate-200" 
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">قيمة الخصم أو نوعه</label>
                <input 
                  type="text" 
                  value={newVoucherVal} 
                  onChange={(e) => setNewVoucherVal(e.target.value)}
                  placeholder="مثال: خصم 15% أو كاش باك 30 ج.م" 
                  className="w-full p-2.5 rounded-lg text-xs border border-slate-200" 
                />
              </div>

              <button 
                onClick={() => {
                  if (newVoucherCode && newVoucherVal) {
                    setVouchers([...vouchers, { code: newVoucherCode.toUpperCase(), value: newVoucherVal, type: 'عام', status: 'نشط' }]);
                    setNewVoucherCode('');
                    setNewVoucherVal('');
                  }
                }}
                className="w-full bg-emerald-500 text-slate-950 font-black py-2.5 rounded-xl text-xs"
              >
                تنشيط الكود وبثه للمستخدمين 📢
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 11. Complaints Resolution center */}
      {currentScreen === 'complaints' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">مركز تسوية الشكاوى والنزاعات المرفوعة</h2>
            <span className="text-xs bg-red-50 text-red-800 px-3 py-1 rounded font-bold border border-red-200">الشكاوى المفتوحة: {complaintsList.filter(c => c.status !== 'تم الحل بنجاح').length}</span>
          </div>

          <div className="space-y-4">
            {complaintsList.map((comp) => (
              <div key={comp.id} className="p-5 bg-white border border-slate-200 rounded-2xl space-y-4 shadow-sm hover:border-emerald-500 transition-all">
                <div className="flex justify-between items-start border-b border-slate-100 pb-2">
                  <div>
                    <span className="text-xs font-black text-slate-900">{comp.sender}</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">{comp.date}</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    comp.status === 'تم الحل بنجاح' ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'
                  }`}>
                    {comp.status}
                  </span>
                </div>

                <p className="text-xs text-slate-600 font-medium leading-relaxed">{comp.details}</p>

                {comp.status !== 'تم الحل بنجاح' && (
                  <div className="flex justify-end gap-2 pt-2">
                    <button 
                      onClick={() => {
                        setComplaintsList(complaintsList.map(c => c.id === comp.id ? { ...c, status: 'تم الحل بنجاح' } : c));
                      }}
                      className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black px-4 py-2 rounded-xl text-xs"
                    >
                      تسوية وحل المشكلة بنجاح ✓
                    </button>
                    <button 
                      onClick={() => setComplaintsList(complaintsList.filter(c => c.id !== comp.id))}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold px-3 py-2 rounded-xl text-xs"
                    >
                      تجاهل
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 12. Global push notifications broadcaster */}
      {currentScreen === 'notifications' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">إرسال إشعارات جماعية وبث فوري</h2>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-lg mx-auto space-y-4">
            <h3 className="font-extrabold text-sm text-slate-900 border-b border-slate-100 pb-2">بث إشعارات لهواتف جميع المستخدمين بالسادات 📱</h3>
            <p className="text-xs text-slate-400 leading-relaxed">يرسل نظام التنبيهات الفورية إشعارات فورية على هواتف جميع المستخدمين (العملاء، المتاجر، والمناديب) المسجلين في مدينة السادات في لحظة واحدة.</p>

            {pushSuccess && (
              <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg text-xs font-bold text-center">
                📢 تم إرسال وبث الإشعار الفوري لـ 1,248 مستخدم بنجاح!
              </div>
            )}

            <div>
              <label className="block text-xs text-slate-400 mb-1">عنوان الإشعار الرئيسي</label>
              <input 
                type="text" 
                value={pushTitle} 
                onChange={(e) => setPushTitle(e.target.value)}
                placeholder="اكتب عنوان الإشعار الجذاب هنا..." 
                className="w-full p-2.5 rounded-lg text-xs border border-slate-200 font-bold" 
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">تفاصيل ومحتوى الإشعار الدقيق</label>
              <textarea 
                value={pushBody} 
                onChange={(e) => setPushBody(e.target.value)}
                placeholder="اكتب الشرح أو العرض أو تفاصيل التحديث هنا..." 
                rows={3} 
                className="w-full p-2.5 rounded-lg text-xs border border-slate-200" 
              />
            </div>

            <button 
              onClick={() => {
                if (pushTitle && pushBody) {
                  setPushSuccess(true);
                  setTimeout(() => {
                    setPushTitle('');
                    setPushBody('');
                    setPushSuccess(false);
                  }, 4000);
                }
              }}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black py-3 rounded-xl text-xs transition-all shadow-md"
            >
              إرسال وبث الإشعارات الفورية الآن 🚀
            </button>
          </div>
        </div>
      )}

      {/* 13. System Financial reports */}
      {currentScreen === 'reports' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">التقارير الإحصائية الكلية والبيانات</h2>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h3 className="font-extrabold text-sm text-slate-900 border-b border-slate-100 pb-2">الحركات المالية الأخيرة بالسادات</h3>
            
            <div className="overflow-x-auto text-xs text-right">
              <table className="w-full">
                <thead className="bg-slate-50 text-slate-400 border-b border-slate-200 font-bold">
                  <tr>
                    <th className="p-3">رقم العملية</th>
                    <th className="p-3">النوع</th>
                    <th className="p-3">الطرف الثاني</th>
                    <th className="p-3">القيمة الكلية</th>
                    <th className="p-3">عمولة واصلي</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-3 font-mono font-bold">#TRX-8591</td>
                    <td className="p-3 text-emerald-600">طلب توصيل ناجح</td>
                    <td className="p-3">شاورما وزين السادات</td>
                    <td className="p-3 font-bold">165 ج.م</td>
                    <td className="p-3 font-bold">16.5 ج.م</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono font-bold">#TRX-7412</td>
                    <td className="p-3 text-emerald-600">طلب توصيل ناجح</td>
                    <td className="p-3">صيدلية العزبي السادات</td>
                    <td className="p-3 font-bold">210 ج.م</td>
                    <td className="p-3 font-bold">21 ج.م</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 14. Global system settings */}
      {currentScreen === 'settings' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">إعدادات النظام العامة والتحكم (Wasely Settings)</h2>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-lg mx-auto space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">اسم النظام الأساسي</label>
                <input type="text" defaultValue="Wasely" disabled className="w-full p-2.5 rounded-lg text-xs font-bold border bg-slate-100 border-slate-200 text-slate-450" />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">توقيت عمل الدعم الفني</label>
                <input 
                  type="text" 
                  value={activeSupportHours} 
                  onChange={(e) => setActiveSupportHours(e.target.value)}
                  className="w-full p-2.5 rounded-lg text-xs font-bold border border-slate-200" 
                />
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl space-y-3">
              <h4 className="text-xs font-bold text-slate-700">تحديثات النظام ووضع الصيانة:</h4>
              
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-600">حالة خوادم مدينة السادات (Servers Status)</span>
                <span className="text-xs text-emerald-600 font-extrabold bg-emerald-50 px-2 py-0.5 rounded">مستقر بنسبة 99.9% 🟢</span>
              </div>

              <div className="flex justify-between items-center pt-2 border-t border-slate-200">
                <span className="text-xs text-slate-600">وضع الصيانة للتطبيقات (Maintenance Mode)</span>
                <span className="text-xs text-slate-500 font-bold">غير نشط</span>
              </div>
            </div>

            <button 
              onClick={() => alert('تم حفظ التعديلات الكلية بنجاح وتعميمها على الخوادم')}
              className="w-full bg-emerald-500 text-slate-950 font-black py-3 rounded-xl text-xs shadow-md"
            >
              حفظ جميع إعدادات النظام وتحديث القراءات 💾
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
