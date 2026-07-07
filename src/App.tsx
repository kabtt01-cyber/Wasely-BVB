/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  User, Store, Car, ShieldAlert, Layers, Database, Cpu, Lock, 
  MapPin, Sparkles, RefreshCw, Smartphone, Monitor, Moon, Sun, 
  ChevronLeft, LayoutGrid, CheckCircle2, AlertCircle, Trash2
} from 'lucide-react';

// Static Data for Phase 1 Tab
import { USER_ROLES, DATABASE_TABLES, API_ENDPOINTS, USER_JOURNEY_STEPS } from './data';
import { UserRole, DatabaseTable, ApiEndpoint } from './types';

// Interactive Components for Phase 2 Tab
import ClientRole from './components/ClientRole';
import StoreRole from './components/StoreRole';
import DriverRole from './components/DriverRole';
import AdminRole from './components/AdminRole';

export default function App() {
  // Navigation: Toggle between Phase 2 UI Design and Phase 1 Architecture
  const [appMode, setAppMode] = useState<'ui_sandbox' | 'architecture'>('ui_sandbox');
  
  // Phase 1 Architecture sub-tabs
  const [archTab, setArchTab] = useState<'wireframe' | 'database' | 'apis' | 'security'>('wireframe');
  const [selectedArchRole, setSelectedArchRole] = useState<UserRole | 'all'>('all');
  const [activeJourneyStep, setActiveJourneyStep] = useState<number>(1);
  const [selectedApi, setSelectedApi] = useState<ApiEndpoint>(API_ENDPOINTS[0]);
  const [selectedTable, setSelectedTable] = useState<DatabaseTable>(DATABASE_TABLES[0]);

  // Phase 2 UI Sandbox configurations
  const [selectedRole, setSelectedRole] = useState<'client' | 'store' | 'driver' | 'admin'>('client');
  const [clientScreen, setClientScreen] = useState('splash');
  const [storeScreen, setStoreScreen] = useState('dashboard');
  const [driverScreen, setDriverScreen] = useState('dashboard');
  const [adminScreen, setAdminScreen] = useState('dashboard');
  const [deviceFrame, setDeviceFrame] = useState<'mobile' | 'desktop'>('mobile');
  const [previewDarkMode, setPreviewDarkMode] = useState(true);

  // Shared interactive states for Sandbox
  const [cartItems, setCartItems] = useState<any[]>([
    { id: 'prod-1-1', name: 'فتة شاورما دجاج سوبريم', price: 95, quantity: 1, image: 'https://images.unsplash.com/photo-1561651823-34fed022540e?auto=format&fit=crop&w=400&q=80' }
  ]);
  const [favorites, setFavorites] = useState<string[]>(['store-1', 'store-4']);

  // Add Item to Cart Helper
  const handleAddToCart = (product: any) => {
    const existingIndex = cartItems.findIndex(i => i.id === product.id);
    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += 1;
      setCartItems(updated);
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  const handleToggleFavorite = (storeId: string) => {
    if (favorites.includes(storeId)) {
      setFavorites(favorites.filter(id => id !== storeId));
    } else {
      setFavorites([...favorites, storeId]);
    }
  };

  const activeJourneyData = USER_JOURNEY_STEPS.find(s => s.id === activeJourneyStep) || USER_JOURNEY_STEPS[0];

  return (
    <div className={`min-h-screen ${previewDarkMode ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'} flex flex-col antialiased selection:bg-emerald-500 selection:text-slate-950`} dir="rtl">
      
      {/* Top Banner Accent */}
      <div className="h-2 bg-gradient-to-r from-emerald-500 via-slate-950 to-emerald-400 w-full"></div>

      {/* Modern Brand Header */}
      <header className={`p-6 border-b ${previewDarkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'} shadow-sm`}>
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center font-black text-3xl text-slate-950 shadow-lg border-2 border-white/10">
              W
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-extrabold tracking-tight">واصلي <span className="text-emerald-500">Wasely</span></h1>
                <span className="bg-emerald-500/10 text-emerald-400 text-xs px-2 py-1 rounded-md border border-emerald-500/30 font-bold">المرحلة الثانية: تصميم الواجهات التفاعلي</span>
              </div>
              <p className="text-slate-400 text-xs mt-1">تطبيق توصيل ذكي متكامل مصمم خصيصاً لمدينة السادات مع قراءات وبيانات حية</p>
            </div>
          </div>

          {/* Controls switcher for sandbox */}
          <div className="flex flex-wrap gap-2">
            <button 
              onClick={() => setAppMode('ui_sandbox')}
              className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 border ${
                appMode === 'ui_sandbox' 
                  ? 'bg-emerald-500 text-slate-950 border-emerald-500 shadow-md shadow-emerald-500/10' 
                  : previewDarkMode ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-slate-200 border-slate-300 text-slate-700'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              تصفح وتجربة الواجهات التفاعلية (49 شاشة)
            </button>
            <button 
              onClick={() => setAppMode('architecture')}
              className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 border ${
                appMode === 'architecture' 
                  ? 'bg-emerald-500 text-slate-950 border-emerald-500 shadow-md' 
                  : previewDarkMode ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-slate-200 border-slate-300 text-slate-700'
              }`}
            >
              <Layers className="w-4 h-4" />
              بنية وهندسة النظام (Architecture)
            </button>
          </div>
        </div>
      </header>

      {/* Main Sandbox workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6">
        {appMode === 'ui_sandbox' ? (
          <div className="grid grid-cols-12 gap-6">
            
            {/* Left controller sidebar */}
            <div className="col-span-12 lg:col-span-4 space-y-6">
              
              {/* Role Picker Card */}
              <div className={`p-5 rounded-2xl border ${previewDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'} shadow-sm space-y-4`}>
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider">اختر نوع مستخدم المنصة للتجربة</h3>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => { setSelectedRole('client'); }}
                    className={`p-3 rounded-xl border transition-all flex flex-col items-center gap-2 ${
                      selectedRole === 'client' 
                        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400 font-extrabold' 
                        : previewDarkMode ? 'border-slate-800 bg-slate-950/40 text-slate-400' : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    <User className="w-5 h-5 text-emerald-500" />
                    <span className="text-xs">العميل (19 شاشة)</span>
                  </button>
                  <button 
                    onClick={() => { setSelectedRole('store'); }}
                    className={`p-3 rounded-xl border transition-all flex flex-col items-center gap-2 ${
                      selectedRole === 'store' 
                        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400 font-extrabold' 
                        : previewDarkMode ? 'border-slate-800 bg-slate-950/40 text-slate-400' : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    <Store className="w-5 h-5 text-emerald-500" />
                    <span className="text-xs">المتجر (9 شاشات)</span>
                  </button>
                  <button 
                    onClick={() => { setSelectedRole('driver'); }}
                    className={`p-3 rounded-xl border transition-all flex flex-col items-center gap-2 ${
                      selectedRole === 'driver' 
                        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400 font-extrabold' 
                        : previewDarkMode ? 'border-slate-800 bg-slate-950/40 text-slate-400' : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    <Car className="w-5 h-5 text-emerald-500" />
                    <span className="text-xs">المندوب (7 شاشات)</span>
                  </button>
                  <button 
                    onClick={() => { setSelectedRole('admin'); }}
                    className={`p-3 rounded-xl border transition-all flex flex-col items-center gap-2 ${
                      selectedRole === 'admin' 
                        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400 font-extrabold' 
                        : previewDarkMode ? 'border-slate-800 bg-slate-950/40 text-slate-400' : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    <Lock className="w-5 h-5 text-emerald-500" />
                    <span className="text-xs">المدير (14 شاشة)</span>
                  </button>
                </div>
              </div>

              {/* Screen Navigator Side-List */}
              <div className={`p-5 rounded-2xl border ${previewDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'} shadow-sm space-y-3`}>
                <div className="flex justify-between items-center border-b border-slate-800/10 pb-2">
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider">تصفح الشاشات المطلوبة</h3>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-mono font-bold">
                    {selectedRole === 'client' ? '19 شاشة' : selectedRole === 'store' ? '9 شاشات' : selectedRole === 'driver' ? '7 شاشات' : '14 شاشة'}
                  </span>
                </div>

                <div className="space-y-1.5 max-h-[340px] overflow-y-auto">
                  {selectedRole === 'client' && [
                    { id: 'splash', name: 'شاشة البداية والترحيب (Splash)' },
                    { id: 'login', name: 'تسجيل الدخول (Login)' },
                    { id: 'register', name: 'إنشاء حساب جديد (Register)' },
                    { id: 'home', name: 'الصفحة الرئيسية وتصنيف المحلات' },
                    { id: 'categories', name: 'جميع الأقسام والخدمات' },
                    { id: 'search', name: 'البحث والفلترة المتقدمة' },
                    { id: 'storeDetails', name: 'تفاصيل المتجر وقائمة منيو' },
                    { id: 'productDetails', name: 'تفاصيل المنتج ومكوناته' },
                    { id: 'cart', name: 'سلة المشتريات وحساب الفاتورة' },
                    { id: 'checkout', name: 'إتمام الطلب واختيار الحي' },
                    { id: 'tracking', name: 'تتبع الطلب والخريطة المباشرة' },
                    { id: 'history', name: 'الطلبات السابقة وتفاصيل الفواتير' },
                    { id: 'favorites', name: 'المفضلة (المتاجر المفضلة)' },
                    { id: 'profile', name: 'الملف الشخصي والمحفظة' },
                    { id: 'addresses', name: 'العناوين المحفوظة بالتفصيل' },
                    { id: 'notifications', name: 'الإشعارات والتحديثات الفورية' },
                    { id: 'settings', name: 'إعدادات حساب العميل' },
                    { id: 'support', name: 'الدعم الفني وخدمة العملاء' }
                  ].map((s) => (
                    <button 
                      key={s.id}
                      onClick={() => setClientScreen(s.id)}
                      className={`w-full text-right p-2.5 rounded-lg text-xs font-bold transition-all flex justify-between items-center ${
                        clientScreen === s.id 
                          ? 'bg-emerald-500 text-slate-950 shadow-md' 
                          : previewDarkMode ? 'hover:bg-slate-800/50 text-slate-300' : 'hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      <span>{s.name}</span>
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                  ))}

                  {selectedRole === 'store' && [
                    { id: 'dashboard', name: 'لوحة التحكم والتحليل الأساسية' },
                    { id: 'orders', name: 'الطلبات الواردة وقبول وتحضير' },
                    { id: 'products', name: 'إدارة كتالوج المنتجات المعروضة' },
                    { id: 'addProduct', name: 'إضافة صنف جديد للمنيو' },
                    { id: 'editProduct', name: 'تعديل صنف حالي وحفظه' },
                    { id: 'categories', name: 'تصنيفات المنيو الداخلية' },
                    { id: 'offers', name: 'العروض والخصومات النشطة' },
                    { id: 'earnings', name: 'الأرباح الكلية والحسابات' },
                    { id: 'settings', name: 'إعدادات ملف المتجر وتوقيت العمل' }
                  ].map((s) => (
                    <button 
                      key={s.id}
                      onClick={() => setStoreScreen(s.id)}
                      className={`w-full text-right p-2.5 rounded-lg text-xs font-bold transition-all flex justify-between items-center ${
                        storeScreen === s.id 
                          ? 'bg-emerald-500 text-slate-950 shadow-md' 
                          : previewDarkMode ? 'hover:bg-slate-800/50 text-slate-300' : 'hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      <span>{s.name}</span>
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                  ))}

                  {selectedRole === 'driver' && [
                    { id: 'dashboard', name: 'لوحة التحكم والاتصال والتلقي' },
                    { id: 'newOrders', name: 'الطلبات المقترحة الشاغرة بمدينة السادات' },
                    { id: 'activeOrders', name: 'الرحلة الحالية قيد التوصيل ومراحلها' },
                    { id: 'completedOrders', name: 'سجل الرحلات المنتهية والتقييمات' },
                    { id: 'earnings', name: 'أرباح التوصيل والمحفظة القابلة للسحب' },
                    { id: 'profile', name: 'الملف الشخصي والوثائق الرسمية' },
                    { id: 'settings', name: 'إعدادات تطبيق المندوب والرادار' }
                  ].map((s) => (
                    <button 
                      key={s.id}
                      onClick={() => setDriverScreen(s.id)}
                      className={`w-full text-right p-2.5 rounded-lg text-xs font-bold transition-all flex justify-between items-center ${
                        driverScreen === s.id 
                          ? 'bg-emerald-500 text-slate-950 shadow-md' 
                          : previewDarkMode ? 'hover:bg-slate-800/50 text-slate-300' : 'hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      <span>{s.name}</span>
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                  ))}

                  {selectedRole === 'admin' && [
                    { id: 'dashboard', name: 'لوحة التحكم والرقابة الشاملة' },
                    { id: 'users', name: 'إدارة وحظر وتنشيط حسابات العملاء' },
                    { id: 'stores', name: 'مراقبة وحذف المتاجر المعتمدة' },
                    { id: 'drivers', name: 'مراجعة وتفعيل مناديب التوصيل الجدد' },
                    { id: 'orders', name: 'قائمة ومتابعة كافة الطلبات بالنظام' },
                    { id: 'categories', name: 'إدارة أقسام المتاجر العالمية بالمنصة' },
                    { id: 'cities', name: 'إدارة المدن ومناطق التوسع الجغرافي' },
                    { id: 'zones', name: 'إدارة الأحياء والتوصيل بمدينة السادات' },
                    { id: 'commissions', name: 'تحديد وتعديل نسبة اقتطاع العمولات' },
                    { id: 'offers', name: 'إدارة كوبونات الخصم والرموز النشطة' },
                    { id: 'complaints', name: 'مركز مراجعة شكاوى العملاء والمناديب' },
                    { id: 'notifications', name: 'بث وإرسال إشعارات جماعية لكافة الهواتف' },
                    { id: 'reports', name: 'تقارير الحسابات المالية وعمليات الدفع' },
                    { id: 'settings', name: 'إعدادات النظام وسرعة الخوادم' }
                  ].map((s) => (
                    <button 
                      key={s.id}
                      onClick={() => setAdminScreen(s.id)}
                      className={`w-full text-right p-2.5 rounded-lg text-xs font-bold transition-all flex justify-between items-center ${
                        adminScreen === s.id 
                          ? 'bg-emerald-500 text-slate-950 shadow-md' 
                          : previewDarkMode ? 'hover:bg-slate-800/50 text-slate-300' : 'hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      <span>{s.name}</span>
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Simulated Device Controls */}
              <div className={`p-5 rounded-2xl border ${previewDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'} shadow-sm space-y-4`}>
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider">خيارات محاكاة جهاز العرض</h3>
                
                <div className="flex gap-2">
                  <button 
                    onClick={() => setDeviceFrame('mobile')}
                    className={`flex-1 p-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border ${
                      deviceFrame === 'mobile' 
                        ? 'bg-slate-900 text-white border-slate-900' 
                        : previewDarkMode ? 'bg-slate-950 text-slate-400 border-slate-800' : 'bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    <Smartphone className="w-4 h-4 text-emerald-400" />
                    وضع الهاتف المحمول
                  </button>
                  <button 
                    onClick={() => setDeviceFrame('desktop')}
                    className={`flex-1 p-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border ${
                      deviceFrame === 'desktop' 
                        ? 'bg-slate-900 text-white border-slate-900' 
                        : previewDarkMode ? 'bg-slate-950 text-slate-400 border-slate-800' : 'bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    <Monitor className="w-4 h-4 text-emerald-400" />
                    وضع جهاز الكمبيوتر
                  </button>
                </div>

                <div className="flex justify-between items-center pt-2 border-t border-slate-800/10">
                  <span className="text-xs text-slate-400 font-bold">نمط الألوان الحالي:</span>
                  <button 
                    onClick={() => setPreviewDarkMode(!previewDarkMode)}
                    className="p-1.5 rounded-lg bg-slate-800 text-emerald-400 hover:bg-slate-750 transition-colors"
                  >
                    {previewDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  </button>
                </div>
              </div>

            </div>

            {/* Right Live Simulator viewport */}
            <div className="col-span-12 lg:col-span-8 flex flex-col items-center justify-center">
              
              {deviceFrame === 'mobile' ? (
                /* SMARTPHONE FRAME CONTAINER */
                <div className="relative mx-auto w-full max-w-[390px] h-[780px] bg-slate-950 border-[10px] border-slate-900 rounded-[3rem] shadow-2xl overflow-hidden flex flex-col justify-between">
                  {/* Speaker & camera notch */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-2xl z-50 flex items-center justify-center">
                    <div className="w-12 h-1 bg-slate-800 rounded-full mb-1"></div>
                  </div>

                  {/* Top phone bar */}
                  <div className="bg-slate-950 text-slate-400 text-[10px] font-bold px-6 pt-3 pb-1 flex justify-between z-30 select-none">
                    <span className="font-mono text-white">12:30 م</span>
                    <span className="flex items-center gap-1 font-sans text-emerald-500">
                      📶 Wasely 5G | 🔋 100%
                    </span>
                  </div>

                  {/* Simulated App content area */}
                  <div className={`flex-1 overflow-y-auto overflow-x-hidden p-4 pb-20 ${previewDarkMode ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
                    {selectedRole === 'client' && (
                      <ClientRole 
                        currentScreen={clientScreen} 
                        setScreen={setClientScreen} 
                        darkMode={previewDarkMode}
                        addToCart={handleAddToCart}
                        cartItems={cartItems}
                        setCartItems={setCartItems}
                        favorites={favorites}
                        toggleFavorite={handleToggleFavorite}
                      />
                    )}
                    {selectedRole === 'store' && (
                      <StoreRole 
                        currentScreen={storeScreen} 
                        setScreen={setStoreScreen} 
                        darkMode={previewDarkMode}
                      />
                    )}
                    {selectedRole === 'driver' && (
                      <DriverRole 
                        currentScreen={driverScreen} 
                        setScreen={setDriverScreen} 
                        darkMode={previewDarkMode}
                      />
                    )}
                    {selectedRole === 'admin' && (
                      <AdminRole 
                        currentScreen={adminScreen} 
                        setScreen={setAdminScreen} 
                        darkMode={previewDarkMode}
                      />
                    )}
                  </div>

                  {/* Smartphone Home navigation button strip */}
                  <div className="bg-slate-900/90 border-t border-slate-800 py-3 flex justify-around items-center text-slate-400 text-[10px] font-bold z-40 select-none">
                    {selectedRole === 'client' ? (
                      <>
                        <button onClick={() => setClientScreen('home')} className={`flex flex-col items-center gap-1 ${clientScreen === 'home' ? 'text-emerald-400' : ''}`}>
                          <span>🍲</span>
                          <span>الرئيسية</span>
                        </button>
                        <button onClick={() => setClientScreen('cart')} className={`flex flex-col items-center gap-1 relative ${clientScreen === 'cart' ? 'text-emerald-400' : ''}`}>
                          <span>🛒</span>
                          <span>السلة</span>
                          {cartItems.length > 0 && <span className="absolute -top-1.5 -right-1.5 bg-emerald-500 text-slate-950 w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-black">{cartItems.length}</span>}
                        </button>
                        <button onClick={() => setClientScreen('favorites')} className={`flex flex-col items-center gap-1 ${clientScreen === 'favorites' ? 'text-emerald-400' : ''}`}>
                          <span>❤️</span>
                          <span>المفضلة</span>
                        </button>
                        <button onClick={() => setClientScreen('profile')} className={`flex flex-col items-center gap-1 ${clientScreen === 'profile' ? 'text-emerald-400' : ''}`}>
                          <span>👤</span>
                          <span>الملف</span>
                        </button>
                      </>
                    ) : selectedRole === 'store' ? (
                      <>
                        <button onClick={() => setStoreScreen('dashboard')} className={`flex flex-col items-center gap-1 ${storeScreen === 'dashboard' ? 'text-emerald-400' : ''}`}>
                          <span>📈</span>
                          <span>التحكم</span>
                        </button>
                        <button onClick={() => setStoreScreen('orders')} className={`flex flex-col items-center gap-1 ${storeScreen === 'orders' ? 'text-emerald-400' : ''}`}>
                          <span>📦</span>
                          <span>الطلبات</span>
                        </button>
                        <button onClick={() => setStoreScreen('products')} className={`flex flex-col items-center gap-1 ${storeScreen === 'products' ? 'text-emerald-400' : ''}`}>
                          <span>🍔</span>
                          <span>المنيو</span>
                        </button>
                        <button onClick={() => setStoreScreen('offers')} className={`flex flex-col items-center gap-1 ${storeScreen === 'offers' ? 'text-emerald-400' : ''}`}>
                          <span>📣</span>
                          <span>العروض</span>
                        </button>
                      </>
                    ) : selectedRole === 'driver' ? (
                      <>
                        <button onClick={() => setDriverScreen('dashboard')} className={`flex flex-col items-center gap-1 ${driverScreen === 'dashboard' ? 'text-emerald-400' : ''}`}>
                          <span>🛵</span>
                          <span>الرئيسية</span>
                        </button>
                        <button onClick={() => setDriverScreen('newOrders')} className={`flex flex-col items-center gap-1 ${driverScreen === 'newOrders' ? 'text-emerald-400' : ''}`}>
                          <span>📡</span>
                          <span>الرادار</span>
                        </button>
                        <button onClick={() => setDriverScreen('activeOrders')} className={`flex flex-col items-center gap-1 ${driverScreen === 'activeOrders' ? 'text-emerald-400' : ''}`}>
                          <span>🗺️</span>
                          <span>الرحلة</span>
                        </button>
                        <button onClick={() => setDriverScreen('earnings')} className={`flex flex-col items-center gap-1 ${driverScreen === 'earnings' ? 'text-emerald-400' : ''}`}>
                          <span>💸</span>
                          <span>الأرباح</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => setAdminScreen('dashboard')} className={`flex flex-col items-center gap-1 ${adminScreen === 'dashboard' ? 'text-emerald-400' : ''}`}>
                          <span>🛡️</span>
                          <span>الرئيسية</span>
                        </button>
                        <button onClick={() => setAdminScreen('users')} className={`flex flex-col items-center gap-1 ${adminScreen === 'users' ? 'text-emerald-400' : ''}`}>
                          <span>👥</span>
                          <span>العملاء</span>
                        </button>
                        <button onClick={() => setAdminScreen('complaints')} className={`flex flex-col items-center gap-1 ${adminScreen === 'complaints' ? 'text-emerald-400' : ''}`}>
                          <span>⚠️</span>
                          <span>الشكاوى</span>
                        </button>
                        <button onClick={() => setAdminScreen('settings')} className={`flex flex-col items-center gap-1 ${adminScreen === 'settings' ? 'text-emerald-400' : ''}`}>
                          <span>⚙️</span>
                          <span>النظام</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                /* DESKTOP BROWSER PREVIEW LAYOUT */
                <div className={`w-full border-2 border-slate-900 rounded-2xl shadow-xl flex flex-col ${previewDarkMode ? 'bg-slate-900/40 text-white' : 'bg-white text-slate-900'} overflow-hidden`}>
                  {/* Browser toolbar mock */}
                  <div className="bg-slate-950 p-3.5 border-b border-slate-900 flex justify-between items-center text-xs select-none">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                      <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
                      <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                      <span className="text-slate-450 ml-2 font-mono">Wasely Applet Sandbox Workspace</span>
                    </div>
                    <span className="bg-slate-900 text-slate-400 px-4 py-1.5 rounded-lg text-[11px] font-mono select-all">
                      https://wasely.com/sadat-preview
                    </span>
                  </div>

                  {/* Main container */}
                  <div className="p-6 h-[640px] overflow-y-auto">
                    {selectedRole === 'client' && (
                      <ClientRole 
                        currentScreen={clientScreen} 
                        setScreen={setClientScreen} 
                        darkMode={previewDarkMode}
                        addToCart={handleAddToCart}
                        cartItems={cartItems}
                        setCartItems={setCartItems}
                        favorites={favorites}
                        toggleFavorite={handleToggleFavorite}
                      />
                    )}
                    {selectedRole === 'store' && (
                      <StoreRole 
                        currentScreen={storeScreen} 
                        setScreen={setStoreScreen} 
                        darkMode={previewDarkMode}
                      />
                    )}
                    {selectedRole === 'driver' && (
                      <DriverRole 
                        currentScreen={driverScreen} 
                        setScreen={setDriverScreen} 
                        darkMode={previewDarkMode}
                      />
                    )}
                    {selectedRole === 'admin' && (
                      <AdminRole 
                        currentScreen={adminScreen} 
                        setScreen={setAdminScreen} 
                        darkMode={previewDarkMode}
                      />
                    )}
                  </div>
                </div>
              )}

            </div>

          </div>
        ) : (
          /* PHASE 1 - SYSTEM ARCHITECTURE PRESENTATION WIREMAP */
          <div className="grid grid-cols-12 gap-6">
            
            {/* Top Interactive controls */}
            <div className="col-span-12 bg-slate-900 text-white p-4 rounded-2xl flex flex-wrap gap-2">
              <button 
                onClick={() => setArchTab('wireframe')}
                className={`px-4 py-2 rounded-xl text-xs font-bold ${archTab === 'wireframe' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800'}`}
              >
                هندسة الصفحات والرحلة
              </button>
              <button 
                onClick={() => setArchTab('database')}
                className={`px-4 py-2 rounded-xl text-xs font-bold ${archTab === 'database' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800'}`}
              >
                مخطط قاعدة البيانات (Schema)
              </button>
              <button 
                onClick={() => setArchTab('apis')}
                className={`px-4 py-2 rounded-xl text-xs font-bold ${archTab === 'apis' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800'}`}
              >
                مستندات واجهة البرمجة (APIs)
              </button>
              <button 
                onClick={() => setArchTab('security')}
                className={`px-4 py-2 rounded-xl text-xs font-bold ${archTab === 'security' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800'}`}
              >
                لوحة الصلاحيات والأمان
              </button>
            </div>

            {archTab === 'wireframe' && (
              <>
                <div className="col-span-12 md:col-span-4 space-y-4">
                  <div className="bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 space-y-3">
                    <h3 className="font-extrabold text-sm text-emerald-400">مستخدمي المنصة</h3>
                    <div className="space-y-2">
                      {USER_ROLES.map(role => (
                        <button 
                          key={role.id}
                          onClick={() => setSelectedArchRole(role.id)}
                          className={`w-full text-right p-3 rounded-xl border text-xs font-bold transition-all ${selectedArchRole === role.id ? 'bg-emerald-500 text-slate-950 border-emerald-500' : 'bg-slate-950 border-slate-800 text-slate-300'}`}
                        >
                          {role.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="col-span-12 md:col-span-8 bg-slate-900 text-white p-6 rounded-2xl border border-slate-800">
                  <h3 className="font-extrabold text-sm text-emerald-400 mb-4">خرائط الشاشات للعمل اللوجستي</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {USER_ROLES.filter(r => selectedArchRole === 'all' || r.id === selectedArchRole).map(role => (
                      <div key={role.id} className="p-4 bg-slate-950 rounded-xl border border-slate-850">
                        <h4 className="font-black text-sm text-white mb-2">{role.name}</h4>
                        <ul className="space-y-2 text-xs text-slate-300">
                          {role.screens.map((scr, idx) => (
                            <li key={idx}>• {scr}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {archTab === 'database' && (
              <>
                <div className="col-span-12 md:col-span-4 bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 space-y-3">
                  <h3 className="font-extrabold text-sm text-emerald-400">الجداول</h3>
                  <div className="space-y-1.5">
                    {DATABASE_TABLES.map(tbl => (
                      <button 
                        key={tbl.name}
                        onClick={() => setSelectedTable(tbl)}
                        className={`w-full text-right p-2.5 rounded-xl text-xs font-mono font-bold transition-all ${selectedTable.name === tbl.name ? 'bg-emerald-500 text-slate-950' : 'bg-slate-950 text-slate-300'}`}
                      >
                        📁 {tbl.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="col-span-12 md:col-span-8 bg-slate-900 text-white p-6 rounded-2xl border border-slate-800">
                  <h3 className="font-black text-sm text-emerald-400 mb-3">حقول الجدول: {selectedTable.name}</h3>
                  <p className="text-xs text-slate-400 mb-4">{selectedTable.description}</p>
                  
                  <div className="overflow-x-auto text-xs text-right">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-slate-800 text-slate-400">
                          <th className="p-2">الحقل</th>
                          <th className="p-2">النوع</th>
                          <th className="p-2">الشرح</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedTable.columns.map((col, idx) => (
                          <tr key={idx} className="border-b border-slate-850">
                            <td className="p-2 font-mono text-emerald-400">{col.name}</td>
                            <td className="p-2 font-mono text-slate-300">{col.type}</td>
                            <td className="p-2 text-slate-400">{col.description}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}

            {archTab === 'apis' && (
              <>
                <div className="col-span-12 md:col-span-5 bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 space-y-3">
                  <h3 className="font-extrabold text-sm text-emerald-400">المنافذ البرمجية</h3>
                  <div className="space-y-1.5 max-h-[440px] overflow-y-auto">
                    {API_ENDPOINTS.map((api, idx) => (
                      <button 
                        key={idx}
                        onClick={() => setSelectedApi(api)}
                        className={`w-full text-right p-3 rounded-lg text-xs transition-all ${selectedApi.path === api.path ? 'bg-emerald-500 text-slate-950' : 'bg-slate-950 text-slate-300'}`}
                      >
                        <span className="font-mono block">{api.method} {api.path}</span>
                        <span className="text-[10px] text-slate-500 font-sans block mt-1">{api.description}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="col-span-12 md:col-span-7 bg-slate-950 text-slate-300 p-5 rounded-2xl border border-slate-900 font-mono text-xs">
                  <h3 className="text-white font-bold text-sm mb-4">Response Sample (200 OK)</h3>
                  <pre className="p-4 bg-slate-900 border border-slate-850 rounded-xl text-green-400 overflow-x-auto">
                    <code>{selectedApi.responseBody}</code>
                  </pre>
                </div>
              </>
            )}

            {archTab === 'security' && (
              <div className="col-span-12 bg-slate-900 text-white p-6 rounded-2xl border border-slate-850 space-y-4">
                <h3 className="font-extrabold text-sm text-emerald-400">سياسة صلاحيات السوبر أدمن الموحد</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  • يوجد حساب إداري وحيد (Super Admin) محمل تلقائياً بقاعدة البيانات ولا يملك واجهة إنشاء حساب جديدة بالنظام من الخارج لمنع الاختراق البشري والـ social engineering.
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  • تمنع قاعدة البيانات تنفيذ أي عمليات تعطيل أو حظر للحساب الإداري الأصلي، مع إلغاء الطلبات غير المرخصة على مستوى Middleware التحقق.
                </p>
              </div>
            )}

          </div>
        )}
      </main>

      {/* Footer */}
      <footer className={`py-6 border-t ${previewDarkMode ? 'bg-slate-950 border-slate-900 text-slate-500' : 'bg-white border-slate-200 text-slate-400'} text-xs font-bold text-center`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-4 gap-3">
          <p>© 2026 Wasely - جميع الحقوق محفوظة لمنصة التوصيل بمدينة السادات</p>
          <div className="flex gap-4">
            <span>التصميم: Geometric Balance (أخضر / أبيض / أسود)</span>
            <span>بواسطة AI Studio Developer</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
