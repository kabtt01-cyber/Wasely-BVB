/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Navigation, DollarSign, Clock, MapPin, Phone, Check, 
  User, Settings, Award, ArrowRight, ShieldCheck, Play
} from 'lucide-react';

interface DriverRoleProps {
  currentScreen: string;
  setScreen: (scr: string) => void;
  darkMode: boolean;
}

export default function DriverRole({
  currentScreen,
  setScreen,
  darkMode
}: DriverRoleProps) {
  // Driver Status
  const [isOnline, setIsOnline] = useState(true);

  // Pool of available orders in Sadat City (newOrders)
  const [availableOrders, setAvailableOrders] = useState([
    { id: 'WSL-7110', storeName: 'شاورما وزين السادات', storeLoc: 'المنطقة الرابعة', clientLoc: 'المنطقة الحادية عشر', distance: '2.5 كم', deliveryFee: 25, items: 'فتة شاورما (x2)، بيبسي كانز' },
    { id: 'WSL-6582', storeName: 'صيدلية العزبي السادات', storeLoc: 'مول السلام التجاري', clientLoc: 'المنطقة السادسة', distance: '4.1 كم', deliveryFee: 35, items: 'أدوية روشتة طبية معجلة' },
    { id: 'WSL-3102', storeName: 'سوبرماركت أسواق السادات', storeLoc: 'شارع جمال عبد الناصر', clientLoc: 'المنطقة الثانية عشر', distance: '1.8 كم', deliveryFee: 20, items: 'علبة لبن عبورلاند (x2)، كرتونة بيض' }
  ]);

  // Driver Active Order State
  const [activeOrder, setActiveOrder] = useState<any>({
    id: 'WSL-7489',
    storeName: 'شاورما وزين السادات',
    storeLoc: 'المنطقة الرابعة، بجوار مسجد نور الإيمان',
    clientName: 'أحمد فتحي عبد ربه',
    clientLoc: 'المنطقة الحادية عشر - عمارة 42 - السادات',
    clientPhone: '01012345678',
    items: 'فتة شاورما (x1)، ساندوتش شاورما (x1)',
    deliveryFee: 25,
    status: 'accepted', // accepted, arrived_at_store, picked_up, delivered
    statusArabic: 'تم قبول الطلب - جاري التوجه للمتجر'
  });

  // Completed Orders
  const [completedOrders, setCompletedOrders] = useState([
    { id: 'WSL-4012', storeName: 'بلبن السادات', date: 'اليوم، 12:30 م', fee: 20, status: 'نجاح التوصيل' },
    { id: 'WSL-3891', storeName: 'حضرموت عنتر السادات', date: 'أمس، 09:15 م', fee: 40, status: 'نجاح التوصيل' }
  ]);

  // Earnings calculations
  const totalCompletedEarnings = completedOrders.reduce((acc, o) => acc + o.fee, 0);
  const currentWallet = 185; // accumulated balance

  // Accept a new order from the pool
  const handleAcceptOrder = (order: any) => {
    setActiveOrder({
      id: order.id,
      storeName: order.storeName,
      storeLoc: `${order.storeLoc}، السادات`,
      clientName: 'عميل مستهدف بمدينة السادات',
      clientLoc: `${order.clientLoc}، السادات`,
      clientPhone: '010XXXXXXXX',
      items: order.items,
      deliveryFee: order.deliveryFee,
      status: 'accepted',
      statusArabic: 'تم قبول الطلب - جاري التوجه للمتجر'
    });
    setAvailableOrders(availableOrders.filter(o => o.id !== order.id));
    setScreen('activeOrders');
  };

  return (
    <div className="w-full h-full">
      
      {/* 1. Driver Dashboard */}
      {currentScreen === 'dashboard' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-3">
            <div>
              <h2 className="text-xl font-black text-slate-900 flex items-center gap-1.5">
                <Navigation className="w-5 h-5 text-emerald-500" />
                لوحة تحكم كابتن واصلي
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">مرحباً يا كابتن: <span className="font-bold text-slate-800">محمد رأفت الساداتي</span></p>
            </div>
            
            {/* Toggle Status */}
            <button 
              onClick={() => setIsOnline(!isOnline)}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all shadow-sm flex items-center gap-2 ${
                isOnline 
                  ? 'bg-emerald-500 text-slate-950 border border-emerald-600' 
                  : 'bg-red-500 text-white border border-red-600'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping"></span>
              {isOnline ? 'حالة العمل: متصل ونشط 🟢' : 'حالة العمل: غير متصل 🔴'}
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
              <span className="text-slate-400 text-[10px] block font-bold uppercase">أرباح اليوم المحققة</span>
              <span className="text-2xl font-black text-emerald-600 block mt-1">{totalCompletedEarnings} ج.م</span>
              <span className="text-xs text-slate-500 block mt-1">توصيل الطلبات الناجحة</span>
            </div>
            <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
              <span className="text-slate-400 text-[10px] block font-bold uppercase">الطلبات المكتملة</span>
              <span className="text-2xl font-black text-slate-900 block mt-1">{completedOrders.length} طلبات ناجحة</span>
              <span className="text-xs text-slate-500 block mt-1">بمدينة السادات اليوم</span>
            </div>
            <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
              <span className="text-slate-400 text-[10px] block font-bold uppercase">محفظة الكابتن</span>
              <span className="text-2xl font-black text-slate-900 block mt-1">{currentWallet} ج.م</span>
              <span className="text-xs text-emerald-600 font-bold block mt-1">قابل للسحب الفوري كاش</span>
            </div>
          </div>

          {/* Live Order Offer Invitation Map Mockup */}
          {isOnline && (
            <div className="bg-emerald-50/70 border-2 border-emerald-500/30 rounded-2xl p-5 space-y-4">
              <div className="flex justify-between items-center border-b border-emerald-500/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🛵</span>
                  <div>
                    <h3 className="font-extrabold text-sm text-slate-900">طلبات التوصيل الشاغرة بمدينة السادات</h3>
                    <p className="text-[11px] text-slate-500">تم رصد هذه الطلبات على مقربة منك الآن بقطر 5 كم</p>
                  </div>
                </div>
                <button 
                  onClick={() => setScreen('newOrders')}
                  className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black px-3 py-1.5 rounded-lg text-xs"
                >
                  تصفح الطلبات ({availableOrders.length})
                </button>
              </div>

              {availableOrders.length > 0 ? (
                <div className="p-4 bg-white border border-emerald-200 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <div>
                    <span className="text-xs bg-emerald-500 text-slate-950 font-black px-2 py-0.5 rounded">طلب مقترح</span>
                    <h4 className="font-bold text-sm text-slate-900 mt-2">{availableOrders[0].storeName} ➔ {availableOrders[0].clientLoc}</h4>
                    <p className="text-xs text-slate-500 mt-1">المسافة المقدرة: {availableOrders[0].distance} | رسوم التوصيل الصافية للكابتن: <span className="font-black text-emerald-600">{availableOrders[0].deliveryFee} ج.م</span></p>
                  </div>
                  <button 
                    onClick={() => handleAcceptOrder(availableOrders[0])}
                    className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-black px-5 py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5"
                  >
                    قبول الرحلة والتحرك فوراً 🚀
                  </button>
                </div>
              ) : (
                <p className="text-center text-xs text-slate-400 py-4">🔍 لا توجد طلبات توصيل غير مقبولة بمدينة السادات حالياً. انتظر قليلاً.</p>
              )}
            </div>
          )}

        </div>
      )}

      {/* 2. New Orders Pool */}
      {currentScreen === 'newOrders' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">حوض الطلبات الشاغرة بالسادات (Pool)</h2>
            <span className="text-xs bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded font-bold">الرادار نشط 📡</span>
          </div>

          <div className="space-y-3">
            {availableOrders.map((order) => (
              <div key={order.id} className="p-4 bg-white border border-slate-200 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-emerald-500 transition-all">
                <div className="flex gap-3">
                  <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-2xl">
                    🏪
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-slate-900">{order.storeName}</h3>
                    <p className="text-xs text-slate-600 mt-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      من: {order.storeLoc} ➔ إلى: {order.clientLoc}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">📦 محتويات الشحنة: {order.items}</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full md:w-auto justify-end">
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block">رسوم التوصيل لك</span>
                    <span className="font-black text-emerald-600 text-sm">{order.deliveryFee} ج.م</span>
                  </div>
                  <button 
                    onClick={() => handleAcceptOrder(order)}
                    className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black px-4 py-2.5 rounded-xl text-xs transition-all"
                  >
                    قبول وتأكيد الرحلة ✅
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Active Order Journey */}
      {currentScreen === 'activeOrders' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">الرحلة الحالية النشطة الكابتن</h2>
            <span className="text-xs bg-slate-900 text-white font-mono px-3 py-1 rounded">طلب رقم #{activeOrder.id}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left: Interactive progression */}
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 space-y-6">
              
              <div className="space-y-2">
                <h3 className="font-extrabold text-xs text-slate-400 uppercase">مراحل الرحلة الحالية وتوجيهات الخريطة</h3>
                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-emerald-700 font-bold uppercase">الحالة الحالية للرحلة:</span>
                    <h4 className="font-black text-sm text-slate-900 mt-0.5">{activeOrder.statusArabic}</h4>
                  </div>
                  <span className="text-xl">🚀</span>
                </div>
              </div>

              {/* Step checklist for driver */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${activeOrder.status !== 'accepted' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-300'}`}>
                    {activeOrder.status !== 'accepted' ? '✓' : '1'}
                  </span>
                  <div>
                    <h4 className="font-extrabold text-xs text-slate-900">التوجه للمتجر واستلام الوجبة</h4>
                    <p className="text-[11px] text-slate-500">موقع المتجر: {activeOrder.storeLoc}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${activeOrder.status === 'picked_up' || activeOrder.status === 'delivered' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-300'}`}>
                    {(activeOrder.status === 'picked_up' || activeOrder.status === 'delivered') ? '✓' : '2'}
                  </span>
                  <div>
                    <h4 className="font-extrabold text-xs text-slate-900">تأكيد استلام الطرد والتوجه للعميل</h4>
                    <p className="text-[11px] text-slate-500">التأكد من دفع العميل للفاتورة نقدياً أو محفظة</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${activeOrder.status === 'delivered' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-300'}`}>
                    {activeOrder.status === 'delivered' ? '✓' : '3'}
                  </span>
                  <div>
                    <h4 className="font-extrabold text-xs text-slate-900">تسليم الطرد للعميل بالمنزل</h4>
                    <p className="text-[11px] text-slate-500">عنوان العميل: {activeOrder.clientLoc}</p>
                  </div>
                </div>
              </div>

              {/* Progress Simulated Actions for Driver */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <h4 className="text-xs font-bold text-slate-500">أزرار تحديث المندوب للحالة (التحكم السريع):</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  
                  <button 
                    disabled={activeOrder.status !== 'accepted'}
                    onClick={() => {
                      setActiveOrder({
                        ...activeOrder,
                        status: 'arrived_at_store',
                        statusArabic: 'وصلت للمتجر - قيد استلام الوجبة'
                      });
                    }}
                    className="bg-slate-900 hover:bg-slate-800 text-white disabled:opacity-50 font-bold p-3 rounded-lg text-[11px] text-center"
                  >
                    وصلت للمتجر 🏪
                  </button>

                  <button 
                    disabled={activeOrder.status !== 'arrived_at_store'}
                    onClick={() => {
                      setActiveOrder({
                        ...activeOrder,
                        status: 'picked_up',
                        statusArabic: 'استلمت الشحنة - جاري التوجه لعنوان العميل'
                      });
                    }}
                    className="bg-slate-900 hover:bg-slate-800 text-white disabled:opacity-50 font-bold p-3 rounded-lg text-[11px] text-center"
                  >
                    استلمت الطرد 📦
                  </button>

                  <button 
                    disabled={activeOrder.status !== 'picked_up'}
                    onClick={() => {
                      setActiveOrder({
                        ...activeOrder,
                        status: 'delivered',
                        statusArabic: 'تم تسليم الطلب للعميل بنجاح'
                      });
                      // add to completed list
                      setCompletedOrders([
                        { id: activeOrder.id, storeName: activeOrder.storeName, date: 'اليوم، حالاً', fee: activeOrder.deliveryFee, status: 'نجاح التوصيل' },
                        ...completedOrders
                      ]);
                    }}
                    className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 disabled:opacity-50 font-black p-3 rounded-lg text-[11px] text-center"
                  >
                    تم التوصيل للعميل بنجاح! ✅
                  </button>

                </div>
              </div>

            </div>

            {/* Right: Client Details */}
            <div className="lg:col-span-4 bg-white border-2 border-slate-900 rounded-xl p-5 shadow-sm text-center space-y-4">
              <h3 className="font-extrabold text-xs text-slate-400 uppercase text-right">بيانات العميل المستلم</h3>
              
              <div className="py-2">
                <div className="w-12 h-12 bg-slate-100 rounded-full mx-auto flex items-center justify-center text-xl">
                  👨‍💼
                </div>
                <h4 className="font-black text-sm text-slate-900 mt-2">{activeOrder.clientName}</h4>
                <p className="text-slate-400 text-[10px] mt-0.5">الدفع المطلوب: نقداً عند الاستلام</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-lg text-xs space-y-2 text-right">
                <div className="flex justify-between">
                  <span className="text-slate-400">العنوان بالتفصيل</span>
                  <span className="font-bold text-slate-900">{activeOrder.clientLoc}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">الأصناف</span>
                  <span className="font-bold text-emerald-700">{activeOrder.items}</span>
                </div>
              </div>

              <a 
                href={`tel:${activeOrder.clientPhone}`}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                اتصال بالعميل لتأكيد الموقع
              </a>
            </div>

          </div>
        </div>
      )}

      {/* 4. Completed Orders History */}
      {currentScreen === 'completedOrders' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">سجل الرحلات السابقة للمندوب</h2>
            <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded font-bold">المجموع: {completedOrders.length} رحلة مكتملة</span>
          </div>

          <div className="space-y-3">
            {completedOrders.map((ord) => (
              <div key={ord.id} className="p-4 bg-white border border-slate-200 rounded-2xl flex justify-between items-center">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black font-mono">#{ord.id}</span>
                    <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-bold">{ord.storeName}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 block mt-1">{ord.date}</span>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-xs text-emerald-600 font-bold">{ord.fee} ج.م</span>
                  <span className="text-xs bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-md font-bold">
                    {ord.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. Driver Earnings */}
      {currentScreen === 'earnings' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">تفاصيل الأرباح والمحفظة الرقمية للمندوب</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-white border border-slate-200 rounded-xl">
              <span className="text-slate-400 text-[10px] block font-bold uppercase">إجمالي أرباح التوصيل</span>
              <span className="text-2xl font-black text-slate-900 block mt-1">{currentWallet + totalCompletedEarnings} ج.م</span>
              <span className="text-xs text-slate-500 block mt-1">كافة الرحلات المقبولة والناجحة</span>
            </div>
            <div className="p-4 bg-white border border-slate-200 rounded-xl">
              <span className="text-slate-400 text-[10px] block font-bold uppercase">المبلغ المتاح للسحب حالاً</span>
              <span className="text-2xl font-black text-emerald-600 block mt-1">{currentWallet} ج.م</span>
              <span className="text-xs text-slate-500 block mt-1">محفظة فودافون كاش أو نقدياً</span>
            </div>
            <div className="p-4 bg-white border border-slate-200 rounded-xl">
              <span className="text-slate-400 text-[10px] block font-bold uppercase">متوسط تقييم المندوب بمدينة السادات</span>
              <span className="text-2xl font-black text-amber-500 block mt-1">⭐ 4.9 / 5</span>
              <span className="text-xs text-emerald-600 font-bold block mt-1">مؤهل للحصول على مكافآت</span>
            </div>
          </div>

          {/* Wallet Withdrawal simulation */}
          <div className="bg-white border-2 border-slate-900 rounded-2xl p-5 max-w-md mx-auto text-center space-y-4">
            <h3 className="font-extrabold text-sm text-slate-900">سحب أرباح الكابتن الفورية</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              يمكنك سحب أي رصيد متوفر بمحفظتك فوراً لـ فودافون كاش، اتصالات كاش، أو استلامه كاش من مقر إدارة واصلي بالسادات.
            </p>
            <button 
              onClick={() => alert('تم إرسال طلب السحب الفوري لمشرف النظام لمدينة السادات وجاري تحويل الرصيد!')}
              className="w-full bg-emerald-500 text-slate-950 font-black py-2.5 rounded-xl text-xs"
            >
              طلب سحب المحفظة بالكامل ({currentWallet} ج.م) 💸
            </button>
          </div>
        </div>
      )}

      {/* 6. Driver Profile */}
      {currentScreen === 'profile' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">الملف الشخصي للمندوب</h2>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-md mx-auto space-y-6 text-center">
            <div className="relative w-24 h-24 bg-slate-200 rounded-full mx-auto flex items-center justify-center text-4xl border-4 border-emerald-500">
              👨‍✈️
            </div>

            <div className="space-y-1">
              <h3 className="font-black text-lg text-slate-900">محمد رأفت الساداتي</h3>
              <p className="text-slate-400 text-xs font-mono">رقم الموبايل: 01014895621</p>
              <p className="text-slate-500 text-xs">كابتن معتمد منذ: يناير 2026</p>
            </div>

            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-right text-xs space-y-2">
              <h4 className="font-extrabold text-emerald-950">الأوراق والمستندات المعتمدة:</h4>
              <div className="flex justify-between">
                <span>رخصة القيادة الشخصية</span>
                <span className="text-emerald-700 font-bold">✓ معتمدة ومفعلة</span>
              </div>
              <div className="flex justify-between">
                <span>صحيفة الحالة الجنائية (الفيش)</span>
                <span className="text-emerald-700 font-bold">✓ سليمة وصالحة</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 7. Driver Settings */}
      {currentScreen === 'settings' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">إعدادات تطبيق المندوب</h2>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-md mx-auto space-y-4">
            <div className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-xl cursor-pointer">
              <div>
                <h4 className="font-extrabold text-xs text-slate-900">رادار رصد الطلبات بالسادات</h4>
                <p className="text-slate-400 text-[10px] mt-0.5">مضبوط على قطر 5 كم حول موقعك</p>
              </div>
              <span className="text-xs text-emerald-600 font-bold">نشط</span>
            </div>

            <div className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-xl cursor-pointer border-t border-slate-100">
              <div>
                <h4 className="font-extrabold text-xs text-slate-900">نغمة إشعارات الطلب الجديد</h4>
                <p className="text-slate-400 text-[10px] mt-0.5">نغمة تنبيه مرتفعة لعدم تفويت الرحلات</p>
              </div>
              <span className="text-xs text-slate-500 font-bold">تنبيه مستمر</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
