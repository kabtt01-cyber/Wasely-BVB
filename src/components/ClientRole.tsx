/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  ShoppingBag, Star, Clock, MapPin, Search, ChevronLeft, Heart, 
  User, Bell, Settings, PhoneCall, Trash2, Check, ArrowRight,
  Plus, Minus, Navigation, ShieldCheck, HelpCircle, LogIn, UserPlus
} from 'lucide-react';
import { REAL_STORES, REAL_PRODUCTS, REAL_ORDERS, REAL_CATEGORIES, SADAT_ZONES } from '../data/mockRealData';

interface ClientRoleProps {
  currentScreen: string;
  setScreen: (scr: string) => void;
  darkMode: boolean;
  addToCart: (p: any) => void;
  cartItems: any[];
  setCartItems: any;
  favorites: string[];
  toggleFavorite: (id: string) => void;
}

export default function ClientRole({
  currentScreen,
  setScreen,
  darkMode,
  addToCart,
  cartItems,
  setCartItems,
  favorites,
  toggleFavorite
}: ClientRoleProps) {
  // Local states for forms & interactive details
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStore, setSelectedStore] = useState(REAL_STORES[0]);
  const [selectedProduct, setSelectedProduct] = useState(REAL_PRODUCTS[0]);
  const [checkoutAddress, setCheckoutAddress] = useState('المنطقة الحادية عشر - عمارة 42 - السادات');
  const [checkoutPayment, setCheckoutPayment] = useState<'cash' | 'wallet'>('cash');
  const [trackingStep, setTrackingStep] = useState(2); // 1: Created, 2: Preparing, 3: On Way, 4: Delivered
  
  // Login / Register Form states
  const [loginPhone, setLoginPhone] = useState('01012345678');
  const [loginPass, setLoginPass] = useState('••••••••');
  const [regName, setRegName] = useState('عميل جديد');
  const [regPhone, setRegPhone] = useState('');
  const [regPass, setRegPass] = useState('');

  // Support / Complaint state
  const [supportMsg, setSupportMsg] = useState('');
  const [supportSubmitted, setSupportSubmitted] = useState(false);

  // Address list state
  const [addresses, setAddresses] = useState([
    { id: 1, tag: 'المنزل', address: 'المنطقة الحادية عشر - عمارة 42، السادات', isDefault: true },
    { id: 2, tag: 'العمل', address: 'محيط جامعة السادات - كلية الحاسبات، السادات', isDefault: false }
  ]);
  const [newAddressTag, setNewAddressTag] = useState('');
  const [newAddressText, setNewAddressText] = useState('');

  // Helper calculation for Cart
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 0 ? selectedStore.deliveryFee : 0;
  const total = subtotal + deliveryFee;

  // Filtered products for selected store
  const storeProducts = REAL_PRODUCTS.filter(p => p.storeId === selectedStore.id);

  // Filtered stores for search
  const filteredStores = REAL_STORES.filter(s => 
    s.name.includes(searchQuery) || s.category.includes(searchQuery)
  );

  return (
    <div className="w-full h-full flex flex-col justify-between">
      
      {/* 1. Splash & Landing Screen */}
      {currentScreen === 'splash' && (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-slate-950 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-950/40 via-slate-950 to-slate-950 pointer-events-none"></div>
          
          <div className="relative z-10 space-y-6 max-w-md w-full">
            <div className="w-24 h-24 bg-emerald-500 rounded-3xl mx-auto flex items-center justify-center text-5xl font-black text-slate-950 shadow-2xl border-4 border-white/20 animate-bounce">
              W
            </div>
            
            <div className="space-y-2">
              <h1 className="text-4xl font-extrabold tracking-tight">واصلي <span className="text-emerald-400">Wasely</span></h1>
              <p className="text-sm text-slate-400 font-medium">المنصة الأولى للتوصيل الذكي واللوجستيات في مدينة السادات</p>
            </div>

            <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-xs text-emerald-300 leading-relaxed">
              🚚 نربطك بأفضل مطاعم، صيدليات، وسوبرماركت السادات بضغطة زر وتوصيل فوري خلال دقائق.
            </div>

            <div className="flex flex-col gap-3 pt-4">
              <button 
                id="splash-get-started"
                onClick={() => setScreen('home')} 
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold py-3.5 rounded-xl text-sm transition-all shadow-lg hover:shadow-emerald-500/20"
              >
                تصفح كزائر بمدينة السادات
              </button>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  id="splash-login"
                  onClick={() => setScreen('login')} 
                  className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white font-bold py-3 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5"
                >
                  <LogIn className="w-4 h-4 text-emerald-400" />
                  تسجيل الدخول
                </button>
                <button 
                  id="splash-register"
                  onClick={() => setScreen('register')} 
                  className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white font-bold py-3 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5"
                >
                  <UserPlus className="w-4 h-4 text-emerald-400" />
                  إنشاء حساب جديد
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Login Screen */}
      {currentScreen === 'login' && (
        <div className={`flex-1 flex flex-col justify-center p-6 ${darkMode ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
          <div className="max-w-sm mx-auto w-full space-y-6">
            <div className="text-center space-y-2">
              <span className="text-4xl">🔑</span>
              <h2 className="text-2xl font-black">أهلاً بك مجدداً</h2>
              <p className="text-xs text-slate-500">قم بتسجيل الدخول للاستمتاع بأسرع خدمة توصيل في السادات</p>
            </div>

            <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} shadow-sm space-y-4`}>
              <div>
                <label className="block text-xs font-bold mb-1.5 text-slate-400">رقم الهاتف</label>
                <input 
                  type="text" 
                  value={loginPhone} 
                  onChange={(e) => setLoginPhone(e.target.value)}
                  className={`w-full p-3 rounded-xl text-xs font-bold font-mono text-left border ${darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1.5 text-slate-400">كلمة المرور</label>
                <input 
                  type="password" 
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  className={`w-full p-3 rounded-xl text-xs font-bold text-left border ${darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
                />
              </div>
              <button 
                id="login-submit"
                onClick={() => setScreen('home')}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black py-3 rounded-xl text-xs transition-all shadow-md"
              >
                تسجيل الدخول
              </button>
            </div>

            <div className="text-center">
              <button onClick={() => setScreen('register')} className="text-xs text-emerald-500 font-bold hover:underline">
                لا تملك حساباً؟ أنشئ حسابك الآن بضغطة زر
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Register Screen */}
      {currentScreen === 'register' && (
        <div className={`flex-1 flex flex-col justify-center p-6 ${darkMode ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
          <div className="max-w-sm mx-auto w-full space-y-6">
            <div className="text-center space-y-2">
              <span className="text-4xl">✨</span>
              <h2 className="text-2xl font-black">إنشاء حساب جديد</h2>
              <p className="text-xs text-slate-500">انضم لأكثر من 10,000 عميل نشط بمدينة السادات</p>
            </div>

            <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} shadow-sm space-y-4`}>
              <div>
                <label className="block text-xs font-bold mb-1.5 text-slate-400">الاسم بالكامل</label>
                <input 
                  type="text" 
                  value={regName} 
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="مثال: أحمد عبد الرحمن الساداتي"
                  className={`w-full p-3 rounded-xl text-xs font-bold border ${darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1.5 text-slate-400">رقم الهاتف الجوال</label>
                <input 
                  type="tel" 
                  value={regPhone} 
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="010XXXXXXXX"
                  className={`w-full p-3 rounded-xl text-xs font-bold text-left border ${darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1.5 text-slate-400">كلمة المرور (أكثر من 6 خانات)</label>
                <input 
                  type="password" 
                  value={regPass} 
                  onChange={(e) => setRegPass(e.target.value)}
                  className={`w-full p-3 rounded-xl text-xs font-bold text-left border ${darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
                />
              </div>
              <button 
                id="register-submit"
                onClick={() => setScreen('home')}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black py-3 rounded-xl text-xs transition-all shadow-md"
              >
                تأكيد وإنشاء الحساب
              </button>
            </div>

            <div className="text-center">
              <button onClick={() => setScreen('login')} className="text-xs text-emerald-500 font-bold hover:underline">
                لديك حساب بالفعل؟ سجل دخولك الآن
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. Home Screen */}
      {currentScreen === 'home' && (
        <div className="flex-1 space-y-6">
          
          {/* Header Search & Promo */}
          <div className="relative rounded-2xl overflow-hidden bg-slate-950 text-white p-6 border-2 border-emerald-500/20">
            <div className="absolute right-0 top-0 w-36 h-36 bg-emerald-500/10 rounded-full -mr-12 -mt-12"></div>
            <div className="relative z-10 space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-xs font-bold text-emerald-400">توصيل إلى</span>
                  <p className="text-sm font-black flex items-center gap-1 mt-0.5">
                    <MapPin className="w-4 h-4 text-emerald-400" />
                    المنطقة الخامسة، السادات
                  </p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setScreen('notifications')} className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl relative">
                    <Bell className="w-4 h-4 text-emerald-400" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-emerald-500 rounded-full"></span>
                  </button>
                  <button onClick={() => setScreen('cart')} className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl relative">
                    <ShoppingBag className="w-4 h-4 text-emerald-400" />
                    {cartItems.length > 0 && (
                      <span className="absolute -top-1 -right-1 bg-emerald-500 text-slate-950 font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                        {cartItems.reduce((acc, i) => acc + i.quantity, 0)}
                      </span>
                    )}
                  </button>
                </div>
              </div>

              {/* Instant Search Bar */}
              <div className="flex gap-2 bg-slate-900 border border-slate-800 rounded-xl p-1">
                <input 
                  type="text" 
                  placeholder="ابحث عن مطعم، بقالة، صيدلية في السادات..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 p-3 bg-transparent text-xs font-bold text-white focus:outline-none placeholder-slate-500"
                />
                <button onClick={() => setScreen('search')} className="bg-emerald-500 text-slate-950 p-3 rounded-lg">
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Quick Categories Slider */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-extrabold">تصفح الأقسام الرئيسية</h3>
              <button onClick={() => setScreen('categories')} className="text-xs text-emerald-500 font-bold hover:underline flex items-center gap-1">
                عرض الكل <ChevronLeft className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
              {REAL_CATEGORIES.map((cat, idx) => (
                <button 
                  key={idx}
                  onClick={() => {
                    setSearchQuery(cat.name);
                    setScreen('search');
                  }}
                  className={`p-3.5 rounded-xl border border-slate-200 hover:border-emerald-500 text-center transition-all bg-white hover:shadow-sm`}
                >
                  <span className="text-2xl block mb-2">{cat.icon}</span>
                  <span className="text-xs font-bold block truncate">{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Featured Stores */}
          <div className="space-y-3">
            <h3 className="text-sm font-extrabold">المتاجر المميزة بمدينة السادات 🌟</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {REAL_STORES.map((store) => (
                <div 
                  key={store.id} 
                  className={`border border-slate-200 rounded-2xl overflow-hidden hover:shadow-md transition-all flex flex-col sm:flex-row bg-white cursor-pointer`}
                  onClick={() => {
                    setSelectedStore(store);
                    setScreen('storeDetails');
                  }}
                >
                  <img src={store.image} alt={store.name} className="w-full sm:w-32 h-28 object-cover" />
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-extrabold text-sm text-slate-900">{store.name}</h4>
                        <span className="text-xs bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-md font-bold">{store.category}</span>
                      </div>
                      <p className="text-slate-500 text-[11px] mt-1 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        {store.location}
                      </p>
                    </div>
                    <div className="flex justify-between items-center text-xs mt-3 pt-2 border-t border-slate-100">
                      <span className="flex items-center gap-1 font-bold text-amber-500">⭐ {store.rating}</span>
                      <span className="text-slate-400">⏱️ {store.deliveryTime}</span>
                      <span className="font-bold text-emerald-600">💵 توصيل: {store.deliveryFee} ج.م</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* 5. All Categories Screen */}
      {currentScreen === 'categories' && (
        <div className="flex-1 space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <button onClick={() => setScreen('home')} className="p-1 rounded-lg hover:bg-slate-100">
              <ArrowRight className="w-5 h-5 text-slate-600" />
            </button>
            <h2 className="text-lg font-black text-slate-900">جميع أقسام واصلي</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {REAL_CATEGORIES.map((cat, idx) => (
              <div 
                key={idx} 
                onClick={() => {
                  setSearchQuery(cat.name);
                  setScreen('search');
                }}
                className={`p-6 rounded-2xl border-2 border-slate-200 hover:border-emerald-500 cursor-pointer text-center bg-white hover:shadow-md transition-all`}
              >
                <div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center text-3xl mx-auto mb-3">
                  {cat.icon}
                </div>
                <h3 className="font-extrabold text-sm text-slate-900">{cat.name}</h3>
                <span className="text-[11px] text-slate-500 mt-1 block">{cat.count} متجر مسجل بمدينة السادات</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. Search Screen */}
      {currentScreen === 'search' && (
        <div className="flex-1 space-y-6">
          <div className="flex gap-2">
            <button onClick={() => setScreen('home')} className="p-3 bg-slate-100 rounded-xl">
              <ArrowRight className="w-5 h-5 text-slate-700" />
            </button>
            <input 
              type="text" 
              placeholder="ابحث بالاسم أو القسم..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`flex-1 p-3.5 rounded-xl text-xs font-bold border focus:outline-none ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-950'}`}
            />
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-400">نتائج البحث المتاحة</h3>
            {filteredStores.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredStores.map((store) => (
                  <div 
                    key={store.id} 
                    onClick={() => {
                      setSelectedStore(store);
                      setScreen('storeDetails');
                    }}
                    className="p-4 rounded-xl border border-slate-200 hover:border-emerald-500 cursor-pointer flex gap-4 bg-white hover:shadow-sm"
                  >
                    <img src={store.image} alt={store.name} className="w-20 h-20 rounded-lg object-cover" />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-extrabold text-xs text-slate-900">{store.name}</h4>
                        <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded mt-1 inline-block">{store.category}</span>
                      </div>
                      <div className="flex justify-between items-center text-[11px] text-slate-500">
                        <span className="text-amber-500 font-bold">⭐ {store.rating}</span>
                        <span>💵 توصيل: {store.deliveryFee} ج.م</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center p-12 bg-white rounded-2xl border border-slate-200 text-slate-400">
                🔍 عذراً، لا توجد نتائج مطابقة لبحثك في مدينة السادات حالياً.
              </div>
            )}
          </div>
        </div>
      )}

      {/* 7. Store Details + 8. Product List */}
      {currentScreen === 'storeDetails' && (
        <div className="flex-1 space-y-6">
          
          {/* Store cover & back */}
          <div className="relative rounded-2xl overflow-hidden h-40 bg-slate-900 text-white flex items-end">
            <img src={selectedStore.image} alt={selectedStore.name} className="absolute inset-0 w-full h-full object-cover opacity-60" />
            <button onClick={() => setScreen('home')} className="absolute top-4 right-4 p-2 bg-slate-950/80 hover:bg-slate-950 rounded-xl">
              <ArrowRight className="w-5 h-5 text-white" />
            </button>
            <div className="relative z-10 p-6 bg-gradient-to-t from-slate-950/90 to-transparent w-full">
              <div className="flex justify-between items-end">
                <div>
                  <span className="text-[10px] bg-emerald-500 text-slate-950 px-2 py-0.5 rounded font-black">{selectedStore.category}</span>
                  <h2 className="text-xl font-extrabold mt-1">{selectedStore.name}</h2>
                  <p className="text-xs text-slate-300 mt-1">{selectedStore.location}</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => toggleFavorite(selectedStore.id)}
                    className="p-2.5 bg-slate-900/80 rounded-xl hover:bg-slate-900"
                  >
                    <Heart className={`w-4 h-4 ${favorites.includes(selectedStore.id) ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Quick specs */}
          <div className="grid grid-cols-3 gap-3 bg-white border border-slate-200 p-4 rounded-xl text-center text-xs">
            <div>
              <span className="text-slate-400 block mb-1">التقييم</span>
              <span className="font-bold text-amber-500">⭐ {selectedStore.rating} / 5</span>
            </div>
            <div>
              <span className="text-slate-400 block mb-1">مدة التوصيل المعتادة</span>
              <span className="font-bold text-slate-700">{selectedStore.deliveryTime}</span>
            </div>
            <div>
              <span className="text-slate-400 block mb-1">رسوم التوصيل</span>
              <span className="font-bold text-emerald-600">{selectedStore.deliveryFee} ج.م</span>
            </div>
          </div>

          {/* Product Grid */}
          <div className="space-y-4">
            <h3 className="text-sm font-black text-slate-900 border-b border-slate-100 pb-2">قائمة الأطعمة والمنتجات المتوفرة</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {storeProducts.length > 0 ? (
                storeProducts.map((product) => (
                  <div 
                    key={product.id} 
                    className="p-4 bg-white border border-slate-200 rounded-xl hover:border-emerald-500 transition-all flex justify-between gap-4"
                  >
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-extrabold text-sm text-slate-900">{product.name}</h4>
                        <p className="text-slate-500 text-xs mt-1 leading-relaxed">{product.description}</p>
                      </div>
                      <div className="flex justify-between items-center mt-3">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-extrabold text-emerald-600">{product.price} ج.م</span>
                          {product.isOffer && (
                            <span className="text-xs text-slate-400 line-through">{product.oldPrice} ج.م</span>
                          )}
                        </div>
                        <button 
                          onClick={() => {
                            setSelectedProduct(product);
                            setScreen('productDetails');
                          }}
                          className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs px-3 py-1.5 rounded-lg font-black transition-all flex items-center gap-1"
                        >
                          عرض وتفاصيل
                        </button>
                      </div>
                    </div>
                    <img src={product.image} alt={product.name} className="w-24 h-24 rounded-lg object-cover" />
                  </div>
                ))
              ) : (
                <div className="col-span-2 text-center p-12 bg-white rounded-xl text-slate-400">
                  ⚠️ لا توجد منتجات مسجلة لهذا المتجر حالياً.
                </div>
              )}
            </div>
          </div>

        </div>
      )}

      {/* 9. Product Details */}
      {currentScreen === 'productDetails' && (
        <div className="flex-1 space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <button onClick={() => setScreen('storeDetails')} className="p-1 rounded-lg hover:bg-slate-100">
              <ArrowRight className="w-5 h-5 text-slate-600" />
            </button>
            <h2 className="text-lg font-black text-slate-900">تفاصيل المنتج</h2>
          </div>

          <div className="bg-white border-2 border-slate-900 rounded-2xl overflow-hidden shadow-sm flex flex-col md:flex-row">
            <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full md:w-80 h-64 object-cover" />
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-xs bg-emerald-50 text-emerald-800 px-2 py-1 rounded font-bold">{selectedProduct.category}</span>
                <h3 className="text-xl font-extrabold text-slate-900 mt-2">{selectedProduct.name}</h3>
                <p className="text-slate-600 text-xs mt-2 leading-relaxed">{selectedProduct.description}</p>
                
                <div className="mt-4 flex items-center gap-3">
                  <span className="text-xl font-black text-emerald-600">{selectedProduct.price} ج.م</span>
                  {selectedProduct.isOffer && (
                    <span className="text-sm text-slate-400 line-through font-bold">{selectedProduct.oldPrice} ج.م</span>
                  )}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                <button 
                  onClick={() => {
                    addToCart(selectedProduct);
                    setScreen('cart');
                  }}
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black py-3 rounded-xl text-xs transition-all shadow-md flex items-center justify-center gap-1.5"
                >
                  <ShoppingBag className="w-4 h-4" />
                  إضافة إلى سلة المشتريات
                </button>
                <button 
                  onClick={() => setScreen('storeDetails')} 
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-5 py-3 rounded-xl text-xs transition-all"
                >
                  العودة لقائمة المتجر
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 10. Cart Screen */}
      {currentScreen === 'cart' && (
        <div className="flex-1 space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2">
              <button onClick={() => setScreen('home')} className="p-1 rounded-lg hover:bg-slate-100">
                <ArrowRight className="w-5 h-5 text-slate-600" />
              </button>
              <h2 className="text-lg font-black text-slate-900">سلة المشتريات</h2>
            </div>
            <button 
              onClick={() => setCartItems([])} 
              className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1 font-bold"
            >
              <Trash2 className="w-4 h-4" /> تفريغ السلة
            </button>
          </div>

          {cartItems.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Items List */}
              <div className="lg:col-span-8 space-y-3">
                {cartItems.map((item, idx) => (
                  <div key={idx} className="p-4 bg-white border border-slate-200 rounded-xl flex justify-between items-center gap-4">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                    <div className="flex-1">
                      <h4 className="font-extrabold text-xs text-slate-900">{item.name}</h4>
                      <p className="text-emerald-600 text-[11px] font-bold mt-1">{item.price} ج.م</p>
                    </div>
                    
                    {/* Quantity control */}
                    <div className="flex items-center gap-2 bg-slate-100 rounded-lg p-1">
                      <button 
                        onClick={() => {
                          const updated = [...cartItems];
                          if (updated[idx].quantity > 1) {
                            updated[idx].quantity -= 1;
                            setCartItems(updated);
                          } else {
                            setCartItems(cartItems.filter((_, i) => i !== idx));
                          }
                        }}
                        className="p-1 bg-white hover:bg-slate-200 rounded"
                      >
                        <Minus className="w-3.5 h-3.5 text-slate-700" />
                      </button>
                      <span className="text-xs font-black px-2">{item.quantity}</span>
                      <button 
                        onClick={() => {
                          const updated = [...cartItems];
                          updated[idx].quantity += 1;
                          setCartItems(updated);
                        }}
                        className="p-1 bg-white hover:bg-slate-200 rounded"
                      >
                        <Plus className="w-3.5 h-3.5 text-slate-700" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Invoice summary */}
              <div className="lg:col-span-4 bg-white border-2 border-slate-900 rounded-xl p-5 shadow-sm space-y-4">
                <h3 className="font-extrabold text-sm text-slate-900 border-b border-slate-100 pb-2">تفاصيل الفاتورة</h3>
                
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-slate-500">
                    <span>قيمة المشتريات</span>
                    <span className="font-bold">{subtotal} ج.م</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>رسوم التوصيل (السادات)</span>
                    <span className="font-bold">{deliveryFee} ج.م</span>
                  </div>
                  <div className="flex justify-between text-slate-900 font-extrabold pt-2 border-t border-slate-100 text-sm">
                    <span>الإجمالي النهائي</span>
                    <span className="text-emerald-600">{total} ج.م</span>
                  </div>
                </div>

                <button 
                  id="cart-checkout-btn"
                  onClick={() => setScreen('checkout')}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black py-3 rounded-xl text-xs transition-all shadow-md flex items-center justify-center gap-1.5"
                >
                  متابعة إتمام الطلب <ChevronLeft className="w-4 h-4" />
                </button>
              </div>

            </div>
          ) : (
            <div className="text-center p-12 bg-white rounded-2xl border border-slate-200 text-slate-400">
              🛒 سلة مشترياتك فارغة حالياً. تصفح المتاجر لإضافة الوجبات والمستلزمات.
            </div>
          )}
        </div>
      )}

      {/* 11. Checkout Screen */}
      {currentScreen === 'checkout' && (
        <div className="flex-1 space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <button onClick={() => setScreen('cart')} className="p-1 rounded-lg hover:bg-slate-100">
              <ArrowRight className="w-5 h-5 text-slate-600" />
            </button>
            <h2 className="text-lg font-black text-slate-900">مراجعة وإتمام الطلب</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Delivery Details Form */}
            <div className="lg:col-span-8 space-y-4">
              
              {/* Address Pick */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <h3 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider">📍 موقع وعنوان التوصيل</h3>
                <input 
                  type="text" 
                  value={checkoutAddress} 
                  onChange={(e) => setCheckoutAddress(e.target.value)}
                  className={`w-full p-3.5 rounded-xl text-xs font-bold border focus:outline-none ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
                />
                <span className="text-[10px] text-slate-400 block">يرجى كتابة الشارع والعمارة ورقم الشقة بدقة بمدينة السادات لسرعة التوصيل.</span>
              </div>

              {/* Payment Method */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <h3 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider">💵 طريقة الدفع</h3>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => setCheckoutPayment('cash')}
                    className={`p-4 rounded-xl border-2 text-center transition-all flex flex-col items-center gap-1.5 ${
                      checkoutPayment === 'cash' 
                        ? 'border-emerald-500 bg-emerald-50/50' 
                        : 'border-slate-200 bg-slate-50'
                    }`}
                  >
                    <span className="text-lg">💵</span>
                    <span className="text-xs font-bold text-slate-900">الدفع عند الاستلام (كاش)</span>
                  </button>
                  <button 
                    onClick={() => setCheckoutPayment('wallet')}
                    className={`p-4 rounded-xl border-2 text-center transition-all flex flex-col items-center gap-1.5 ${
                      checkoutPayment === 'wallet' 
                        ? 'border-emerald-500 bg-emerald-50/50' 
                        : 'border-slate-200 bg-slate-50'
                    }`}
                  >
                    <span className="text-lg">📱</span>
                    <span className="text-xs font-bold text-slate-900">محفظة واصلي الرقمية</span>
                  </button>
                </div>
              </div>

            </div>

            {/* Sticky Order Confirmation Invoice */}
            <div className="lg:col-span-4 bg-white border-2 border-slate-900 rounded-xl p-5 shadow-sm space-y-4">
              <h3 className="font-extrabold text-sm text-slate-900 border-b border-slate-100 pb-2">مراجعة الفاتورة</h3>
              
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>إجمالي السلة</span>
                  <span className="font-bold">{subtotal} ج.م</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>رسوم التوصيل للحي</span>
                  <span className="font-bold">{deliveryFee} ج.م</span>
                </div>
                <div className="flex justify-between text-slate-900 font-extrabold pt-2 border-t border-slate-100 text-sm">
                  <span>إجمالي الدفع</span>
                  <span className="text-emerald-600">{total} ج.م</span>
                </div>
              </div>

              <button 
                id="checkout-confirm-btn"
                onClick={() => setScreen('tracking')}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black py-3.5 rounded-xl text-sm transition-all shadow-lg flex items-center justify-center gap-1.5"
              >
                تأكيد وإرسال الطلب للمتجر 🚀
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 12. Order Tracking Screen */}
      {currentScreen === 'tracking' && (
        <div className="flex-1 space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">تتبع طلبك مباشرة (Live Tracking)</h2>
            <span className="text-xs bg-emerald-500 text-slate-950 font-black px-3 py-1 rounded">طلب رقم: WSL-7489</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left: Map mockup & Status progress */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Map mockup */}
              <div className="h-64 rounded-2xl bg-slate-900 text-white border-2 border-slate-950 relative overflow-hidden flex items-center justify-center">
                {/* SVG Mock map background */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#22c55e_1px,transparent_1px)] [background-size:16px_16px]"></div>
                
                {/* Simulated markers */}
                <div className="absolute top-1/3 right-1/4 flex flex-col items-center">
                  <span className="bg-emerald-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded shadow-md">المتجر</span>
                  <div className="w-4 h-4 bg-emerald-500 rounded-full border-2 border-white animate-ping"></div>
                </div>

                <div className="absolute bottom-1/3 left-1/3 flex flex-col items-center">
                  <span className="bg-blue-500 text-white text-[10px] font-black px-2 py-0.5 rounded shadow-md">عنوانك</span>
                  <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white"></div>
                </div>

                <div className="absolute top-1/2 left-1/2 flex flex-col items-center animate-bounce">
                  <span className="bg-amber-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded shadow-md">المندوب (يتحرك الآن)</span>
                  <div className="w-4 h-4 bg-amber-500 rounded-full border-2 border-white"></div>
                </div>

                <div className="relative z-10 text-center p-4 bg-slate-950/90 border border-slate-850 rounded-xl max-w-xs">
                  <Navigation className="w-6 h-6 text-emerald-400 mx-auto mb-1 animate-spin" />
                  <p className="text-[11px] text-slate-300">يستخدم الكابتن نظام GPS الخاص بواصلي لتحديث موقعه لمدينة السادات كل 5 ثوانٍ.</p>
                </div>
              </div>

              {/* Tracking Steps Progress */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                <h3 className="font-extrabold text-xs text-slate-400 uppercase">حالة الرحلة الحالية</h3>
                
                <div className="grid grid-cols-4 gap-2 text-center text-[10px] sm:text-xs">
                  <div className={`p-3 rounded-lg border ${trackingStep >= 1 ? 'border-emerald-500 bg-emerald-50' : 'border-slate-100 bg-slate-50'}`}>
                    <span className="block text-lg mb-1">📝</span>
                    <span className="font-bold text-slate-800">تم الإرسال</span>
                  </div>
                  <div className={`p-3 rounded-lg border ${trackingStep >= 2 ? 'border-emerald-500 bg-emerald-50' : 'border-slate-100 bg-slate-50'}`}>
                    <span className="block text-lg mb-1">👨‍🍳</span>
                    <span className="font-bold text-slate-800">قيد التحضير</span>
                  </div>
                  <div className={`p-3 rounded-lg border ${trackingStep >= 3 ? 'border-emerald-500 bg-emerald-50' : 'border-slate-100 bg-slate-50'}`}>
                    <span className="block text-lg mb-1">🚚</span>
                    <span className="font-bold text-slate-800">مع المندوب</span>
                  </div>
                  <div className={`p-3 rounded-lg border ${trackingStep >= 4 ? 'border-emerald-500 bg-emerald-50' : 'border-slate-100 bg-slate-50'}`}>
                    <span className="block text-lg mb-1">✅</span>
                    <span className="font-bold text-slate-800">تم التوصيل</span>
                  </div>
                </div>

                {/* Simulated action */}
                <div className="flex justify-between items-center bg-slate-100 p-3 rounded-lg">
                  <span className="text-xs font-bold text-slate-600">محاكاة تقدم حالة التوصيل:</span>
                  <button 
                    onClick={() => setTrackingStep(prev => prev < 4 ? prev + 1 : 1)}
                    className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black px-3 py-1.5 rounded text-xs transition-all"
                  >
                    تحديث حالة المحاكاة 🔄
                  </button>
                </div>
              </div>

            </div>

            {/* Right: Driver profile card */}
            <div className="lg:col-span-4 bg-white border-2 border-slate-900 rounded-xl p-5 shadow-sm space-y-4 text-center">
              <h3 className="font-extrabold text-xs text-slate-400 uppercase text-right">كابتن واصلي المعين</h3>
              
              <div className="py-4">
                <div className="w-16 h-16 bg-slate-200 rounded-full mx-auto flex items-center justify-center text-2xl font-bold text-slate-600 border-2 border-emerald-500">
                  👨‍✈️
                </div>
                <h4 className="font-black text-sm text-slate-900 mt-2">محمد رأفت الساداتي</h4>
                <p className="text-slate-500 text-xs mt-0.5">تقييم الكابتن: ⭐ 4.9 (120 رحلة)</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-lg text-xs space-y-2 text-right">
                <div className="flex justify-between">
                  <span className="text-slate-400">وسيلة النقل</span>
                  <span className="font-bold">موتوسيكل دايون</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">رقم الهاتف</span>
                  <span className="font-bold font-mono">01014895621</span>
                </div>
              </div>

              <a 
                href="tel:01014895621"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5"
              >
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                اتصال سريع بالكابتن
              </a>
            </div>

          </div>
        </div>
      )}

      {/* 13. Order History Screen */}
      {currentScreen === 'history' && (
        <div className="flex-1 space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">سجل طلباتك السابقة</h2>
            <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded font-bold">إجمالي الطلبات: {REAL_ORDERS.length}</span>
          </div>

          <div className="space-y-4">
            {REAL_ORDERS.map((order) => (
              <div key={order.id} className="p-5 bg-white border border-slate-200 rounded-2xl hover:border-emerald-500 transition-all flex flex-col md:flex-row justify-between gap-4">
                <div className="flex gap-4">
                  <img src={order.storeLogo} alt={order.storeName} className="w-14 h-14 rounded-lg object-cover" />
                  <div>
                    <h3 className="font-black text-sm text-slate-900">{order.storeName}</h3>
                    <span className="text-[11px] text-slate-400 block mt-0.5">{order.date}</span>
                    <p className="text-xs text-slate-600 mt-2 font-medium">
                      بند: {order.items.map(i => `${i.name} (x${i.qty})`).join('، ')}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col justify-between items-end">
                  <span className={`text-[11px] font-extrabold px-2.5 py-1 rounded-md ${
                    order.status === 'delivered' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'
                  }`}>
                    {order.statusArabic}
                  </span>
                  <div className="text-left mt-2 md:mt-0">
                    <span className="text-slate-400 text-xs block">القيمة الإجمالية</span>
                    <span className="text-sm font-black text-emerald-600">{order.total} ج.م</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 14. Favorites Screen */}
      {currentScreen === 'favorites' && (
        <div className="flex-1 space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">المتاجر المفضلة لديك 💖</h2>
          </div>

          {favorites.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {REAL_STORES.filter(s => favorites.includes(s.id)).map((store) => (
                <div 
                  key={store.id}
                  onClick={() => {
                    setSelectedStore(store);
                    setScreen('storeDetails');
                  }}
                  className="p-4 bg-white border-2 border-slate-200 hover:border-emerald-500 cursor-pointer rounded-2xl transition-all flex gap-4"
                >
                  <img src={store.image} alt={store.name} className="w-20 h-20 rounded-xl object-cover" />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between">
                        <h3 className="font-extrabold text-xs text-slate-900">{store.name}</h3>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(store.id);
                          }}
                          className="text-red-500 hover:scale-110 transition-transform"
                        >
                          ❤️
                        </button>
                      </div>
                      <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded mt-1 inline-block">{store.category}</span>
                    </div>
                    <div className="flex justify-between items-center text-[11px] text-slate-500">
                      <span className="text-amber-500 font-bold">⭐ {store.rating}</span>
                      <span>توصيل: {store.deliveryFee} ج.م</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center p-12 bg-white rounded-2xl border border-slate-200 text-slate-400">
              💖 لا توجد متاجر في المفضلة حالياً. اضغط على أيقونة القلب على المتاجر لإضافتها هنا.
            </div>
          )}
        </div>
      )}

      {/* 15. Profile Screen */}
      {currentScreen === 'profile' && (
        <div className="flex-1 space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">الملف الشخصي للعميل</h2>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-md mx-auto space-y-6 text-center">
            <div className="relative w-24 h-24 bg-slate-200 rounded-full mx-auto flex items-center justify-center text-4xl border-4 border-emerald-500">
              👨
            </div>

            <div className="space-y-1">
              <h3 className="font-black text-lg text-slate-900">أحمد فتحي عبد ربه</h3>
              <p className="text-slate-400 text-xs font-mono">رقم الهاتف: 01012345678</p>
              <p className="text-slate-500 text-xs">عضو مسجل في منصة واصلي منذ: يوليو 2026</p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100 text-right">
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 text-[10px] block">المحفظة الرقمية</span>
                <span className="text-sm font-black text-emerald-600">320.00 ج.م</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 text-[10px] block">إجمالي الطلبات</span>
                <span className="text-sm font-black text-slate-900">24 طلب ناجح</span>
              </div>
            </div>

            <button 
              onClick={() => setScreen('addresses')}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl text-xs transition-all"
            >
              إدارة عناويني المحفوظة 📍
            </button>
          </div>
        </div>
      )}

      {/* 16. Addresses Screen */}
      {currentScreen === 'addresses' && (
        <div className="flex-1 space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <button onClick={() => setScreen('profile')} className="p-1 rounded-lg hover:bg-slate-100">
              <ArrowRight className="w-5 h-5 text-slate-600" />
            </button>
            <h2 className="text-lg font-black text-slate-900">عناويني المسجلة بمدينة السادات</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* List */}
            <div className="space-y-3">
              {addresses.map((addr) => (
                <div key={addr.id} className="p-4 bg-white border border-slate-200 rounded-xl flex justify-between items-center">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded font-bold">{addr.tag}</span>
                      {addr.isDefault && <span className="text-[9px] bg-slate-900 text-white px-1.5 py-0.5 rounded">افتراضي</span>}
                    </div>
                    <p className="text-xs text-slate-700 mt-2 font-medium">{addr.address}</p>
                  </div>
                  <button 
                    onClick={() => setAddresses(addresses.filter(a => a.id !== addr.id))}
                    className="text-red-500 hover:text-red-700 p-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Add Address Form */}
            <div className="bg-white border-2 border-slate-900 rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="font-extrabold text-sm text-slate-900">إضافة عنوان جديد</h3>
              <div>
                <label className="block text-xs text-slate-400 mb-1">الوسم (مثال: العمل، الصيدلية، فيلا الوالد)</label>
                <input 
                  type="text" 
                  value={newAddressTag} 
                  onChange={(e) => setNewAddressTag(e.target.value)}
                  className={`w-full p-2.5 rounded-lg text-xs border ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">العنوان التفصيلي بمدينة السادات</label>
                <textarea 
                  value={newAddressText}
                  onChange={(e) => setNewAddressText(e.target.value)}
                  rows={2}
                  className={`w-full p-2.5 rounded-lg text-xs border ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
                />
              </div>
              <button 
                onClick={() => {
                  if (newAddressTag && newAddressText) {
                    setAddresses([...addresses, { id: Date.now(), tag: newAddressTag, address: newAddressText, isDefault: false }]);
                    setNewAddressTag('');
                    setNewAddressText('');
                  }
                }}
                className="w-full bg-emerald-500 text-slate-950 font-black py-2.5 rounded-xl text-xs"
              >
                حفظ العنوان الجديد 📍
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 17. Notifications Screen */}
      {currentScreen === 'notifications' && (
        <div className="flex-1 space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <button onClick={() => setScreen('home')} className="p-1 rounded-lg hover:bg-slate-100">
              <ArrowRight className="w-5 h-5 text-slate-600" />
            </button>
            <h2 className="text-lg font-black text-slate-900">الإشعارات الواردة</h2>
          </div>

          <div className="space-y-3">
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-3">
              <span className="text-xl">🎉</span>
              <div>
                <h4 className="font-extrabold text-xs text-slate-900">مرحباً بك في واصلي السادات!</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  تم تفعيل حسابك بنجاح. استمتع بكوبون خصم "SADAT10" للحصول على توصيل مجاني لأول 3 طلبات من أي متجر بالمنصة.
                </p>
                <span className="text-[10px] text-slate-400 mt-1 block">اليوم، 11:15 ص</span>
              </div>
            </div>

            <div className="p-4 bg-white border border-slate-200 rounded-xl flex items-start gap-3">
              <span className="text-xl">🍔</span>
              <div>
                <h4 className="font-extrabold text-xs text-slate-900">طلبك قيد التحضير الآن</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  يقوم مطعم "شاورما وزين السادات" بتحضير وجبتك المفضلة وسيقوم الكابتن باستلامها فوراً.
                </p>
                <span className="text-[10px] text-slate-400 mt-1 block">أمس، 02:40 م</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 18. Settings Screen */}
      {currentScreen === 'settings' && (
        <div className="flex-1 space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">إعدادات الحساب</h2>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-md mx-auto space-y-4">
            
            <div className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-xl cursor-pointer">
              <div>
                <h4 className="font-extrabold text-xs text-slate-900">اللغة المفضلة</h4>
                <p className="text-slate-400 text-[10px] mt-0.5">العربية (الافتراضية)</p>
              </div>
              <Check className="w-4 h-4 text-emerald-500" />
            </div>

            <div className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-xl cursor-pointer border-t border-slate-100">
              <div>
                <h4 className="font-extrabold text-xs text-slate-900">إشعارات الهاتف الفورية</h4>
                <p className="text-slate-400 text-[10px] mt-0.5">مفعلة (صوت واهتزاز للطلبات)</p>
              </div>
              <span className="text-xs text-emerald-600 font-bold">نشط</span>
            </div>

            <div className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-xl cursor-pointer border-t border-slate-100">
              <div>
                <h4 className="font-extrabold text-xs text-slate-900">مشاركة الموقع التلقائي (GPS)</h4>
                <p className="text-slate-400 text-[10px] mt-0.5">مسموح به أثناء استخدام التطبيق</p>
              </div>
              <span className="text-xs text-emerald-600 font-bold">مسموح</span>
            </div>

          </div>
        </div>
      )}

      {/* 19. Technical Support Screen */}
      {currentScreen === 'support' && (
        <div className="flex-1 space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">الدعم الفني وخدمة العملاء</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Quick Contacts */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
              <h3 className="font-extrabold text-sm text-slate-900">تواصل مباشر وسريع</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                خدمة عملاء "واصلي" متوفرة على مدار الساعة لمساعدتك في أي استفسار أو مشكلة تتعلق بالطلبات بمدينة السادات.
              </p>

              <div className="space-y-2 text-xs">
                <div className="p-3 bg-slate-50 rounded-lg flex justify-between">
                  <span className="text-slate-400">الرقم الموحد المباشر</span>
                  <span className="font-bold font-mono">19485</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg flex justify-between">
                  <span className="text-slate-400">رقم الواتساب الفوري</span>
                  <span className="font-bold font-mono">01048596231</span>
                </div>
              </div>
            </div>

            {/* Support Message form */}
            <div className="bg-white border-2 border-slate-900 rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="font-extrabold text-sm text-slate-900">إرسال تذكرة أو شكوى جديدة</h3>
              
              {supportSubmitted ? (
                <div className="p-4 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg text-xs leading-relaxed text-center">
                  ✅ تم إرسال شكواك بنجاح وسيتصل بك أحد ممثلي الدعم بمدينة السادات خلال 15 دقيقة.
                </div>
              ) : (
                <>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">تفاصيل الشكوى أو المساعدة المطلوبة</label>
                    <textarea 
                      value={supportMsg}
                      onChange={(e) => setSupportMsg(e.target.value)}
                      placeholder="اكتب هنا التفاصيل أو رقم الطلب في حال وجود مشكلة..."
                      rows={4}
                      className={`w-full p-2.5 rounded-lg text-xs border ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
                    />
                  </div>
                  <button 
                    onClick={() => {
                      if (supportMsg) {
                        setSupportSubmitted(true);
                      }
                    }}
                    className="w-full bg-emerald-500 text-slate-950 font-black py-2.5 rounded-xl text-xs transition-all"
                  >
                    إرسال الشكوى للدعم الفني 📨
                  </button>
                </>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
