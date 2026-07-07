/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  TrendingUp, ShoppingCart, Plus, Edit3, Trash2, Tag, 
  DollarSign, Settings, Check, X, FileText, Sparkles, Store,
  ArrowRight
} from 'lucide-react';
import { REAL_PRODUCTS, REAL_STORES } from '../data/mockRealData';

interface StoreRoleProps {
  currentScreen: string;
  setScreen: (scr: string) => void;
  darkMode: boolean;
}

export default function StoreRole({
  currentScreen,
  setScreen,
  darkMode
}: StoreRoleProps) {
  // We represent "شاورما وزين السادات" as the active store
  const myStore = REAL_STORES[0];
  const [products, setProducts] = useState(REAL_PRODUCTS.filter(p => p.storeId === myStore.id));
  
  // Store Orders State
  const [storeOrders, setStoreOrders] = useState([
    { id: 'WSL-7489', clientName: 'أحمد فتحي عبد ربه', status: 'preparing', statusArabic: 'قيد التحضير', items: 'فتة شاورما (x1)، ساندوتش شاورما (x1)', total: 165, time: 'منذ 5 دقائق' },
    { id: 'WSL-4581', clientName: 'محمود عبد السلام', status: 'ready', statusArabic: 'جاهز بانتظار المندوب', items: 'ساندوتش كريب زنجر حار (x2)', total: 140, time: 'منذ 15 دقيقة' },
    { id: 'WSL-2140', clientName: 'هاني السيد جلال', status: 'pending', statusArabic: 'طلب جديد بانتظار القبول', items: 'فتة شاورما دجاج سوبريم (x3)', total: 285, time: 'منذ دقيقة واحدة' }
  ]);

  // Forms states
  const [newProdName, setNewProdName] = useState('');
  const [newProdPrice, setNewProdPrice] = useState('');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdCat, setNewProdCat] = useState('وجبات شاورما');
  const [editingProdId, setEditingProdId] = useState<string | null>(null);

  // Store categories state
  const [storeCategories, setStoreCategories] = useState([
    { name: 'وجبات شاورما', count: 4 },
    { name: 'ساندوتشات صاج', count: 8 },
    { name: 'كريب فرنسي مالح', count: 5 },
    { name: 'مشروبات غازية ومياه', count: 3 }
  ]);
  const [newCatName, setNewCatName] = useState('');

  // Store offers state
  const [storeOffers, setStoreOffers] = useState([
    { title: 'عرض وجبة العائلة الكبيرة', discount: 'خصم 15%', expiry: 'ينتهي بعد 3 أيام' },
    { title: 'ساندوتش صاج مجاني مع كل وجبتين سوبريم', discount: 'ساندوتش مجاناً', expiry: 'ينتهي اليوم' }
  ]);
  const [newOfferTitle, setNewOfferTitle] = useState('');
  const [newOfferDiscount, setNewOfferDiscount] = useState('');

  // Add Product Action
  const handleAddProduct = () => {
    if (newProdName && newProdPrice) {
      const newP = {
        id: `prod-added-${Date.now()}`,
        storeId: myStore.id,
        name: newProdName,
        price: Number(newProdPrice),
        image: 'https://images.unsplash.com/photo-1561651823-34fed022540e?auto=format&fit=crop&w=400&q=80',
        description: newProdDesc,
        category: newProdCat,
        isAvailable: true
      };
      setProducts([newP, ...products]);
      setNewProdName('');
      setNewProdPrice('');
      setNewProdDesc('');
      setScreen('products');
    }
  };

  // Edit Product setup
  const startEditProduct = (prod: any) => {
    setEditingProdId(prod.id);
    setNewProdName(prod.name);
    setNewProdPrice(String(prod.price));
    setNewProdDesc(prod.description);
    setNewProdCat(prod.category);
    setScreen('editProduct');
  };

  // Save Edit Product Action
  const handleSaveEditProduct = () => {
    if (editingProdId) {
      setProducts(products.map(p => p.id === editingProdId ? {
        ...p,
        name: newProdName,
        price: Number(newProdPrice),
        description: newProdDesc,
        category: newProdCat
      } : p));
      setEditingProdId(null);
      setNewProdName('');
      setNewProdPrice('');
      setNewProdDesc('');
      setScreen('products');
    }
  };

  return (
    <div className="w-full h-full">
      
      {/* 1. Store Dashboard */}
      {currentScreen === 'dashboard' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-3">
            <div>
              <h2 className="text-xl font-black text-slate-900 flex items-center gap-1.5">
                <Store className="w-5 h-5 text-emerald-500" />
                لوحة تحكم تاجر واصلي
              </h2>
              <p className="text-xs text-slate-500 mt-1">المتجر الحالي: <span className="font-bold text-slate-800">{myStore.name}</span> - السادات</p>
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-md">حالة المتجر: مفتوح ويستقبل طلبات 🟢</span>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
              <span className="text-slate-400 text-[10px] block font-bold uppercase">مبيعات اليوم</span>
              <span className="text-2xl font-black text-slate-900 block mt-1">1,480 ج.م</span>
              <span className="text-xs text-emerald-600 font-bold flex items-center gap-1 mt-1">
                <TrendingUp className="w-3.5 h-3.5" /> +12% مقارنة بأمس
              </span>
            </div>
            <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
              <span className="text-slate-400 text-[10px] block font-bold uppercase">طلبات نشطة</span>
              <span className="text-2xl font-black text-slate-900 block mt-1">{storeOrders.length} طلبات</span>
              <span className="text-xs text-slate-500 block mt-1">تحت التحضير والتسليم</span>
            </div>
            <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
              <span className="text-slate-400 text-[10px] block font-bold uppercase">إجمالي المنتجات</span>
              <span className="text-2xl font-black text-slate-900 block mt-1">{products.length} صنف</span>
              <span className="text-xs text-slate-500 block mt-1">معروضة للعملاء بالسادات</span>
            </div>
            <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
              <span className="text-slate-400 text-[10px] block font-bold uppercase">المحفظة المعلقة</span>
              <span className="text-2xl font-black text-emerald-600 block mt-1">4,250 ج.م</span>
              <span className="text-xs text-slate-400 block mt-1">تسوية الحوالة نهاية الأسبوع</span>
            </div>
          </div>

          {/* Quick active order table mockup */}
          <div className="bg-white border-2 border-slate-900 rounded-xl p-5 shadow-sm">
            <h3 className="font-extrabold text-sm text-slate-900 border-b border-slate-100 pb-3 mb-4">آخر الطلبيات الواردة لمتجرك</h3>
            
            <div className="space-y-3">
              {storeOrders.map((ord) => (
                <div key={ord.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-slate-900 font-mono">#{ord.id}</span>
                      <span className="text-[10px] bg-slate-200 text-slate-800 px-1.5 py-0.5 rounded font-bold">{ord.clientName}</span>
                    </div>
                    <p className="text-xs text-slate-600 mt-2 font-medium">{ord.items}</p>
                    <span className="text-[10px] text-slate-400 mt-1 block">{ord.time}</span>
                  </div>

                  <div className="flex items-center gap-2 self-stretch sm:self-auto justify-end">
                    <span className="text-xs font-black text-slate-900 ml-2">{ord.total} ج.م</span>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded">{ord.statusArabic}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. Store Orders Management */}
      {currentScreen === 'orders' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">إدارة الطلبات الواردة للمتجر</h2>
            <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded font-bold">إجمالي: {storeOrders.length} طلبات نشطة</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left: Orders list with interactive Action buttons */}
            <div className="lg:col-span-8 space-y-4">
              {storeOrders.length > 0 ? (
                storeOrders.map((ord, idx) => (
                  <div key={idx} className="p-5 bg-white border border-slate-200 rounded-2xl space-y-4 shadow-sm hover:border-emerald-500 transition-all">
                    <div className="flex justify-between items-start border-b border-slate-100 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-black font-mono">#{ord.id}</span>
                          <span className="text-xs text-slate-500 font-semibold">/ العميل: {ord.clientName}</span>
                        </div>
                        <p className="text-xs text-slate-600 font-bold mt-2 leading-relaxed">📦 الأصناف المطلوبة: {ord.items}</p>
                      </div>
                      <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-2 py-1 rounded">{ord.statusArabic}</span>
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
                      <span className="text-xs font-extrabold text-slate-900">المبلغ الإجمالي المستحق: {ord.total} ج.م</span>
                      
                      <div className="flex gap-2">
                        {ord.status === 'pending' && (
                          <>
                            <button 
                              onClick={() => {
                                const updated = [...storeOrders];
                                updated[idx].status = 'preparing';
                                updated[idx].statusArabic = 'قيد التحضير';
                                setStoreOrders(updated);
                              }}
                              className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black px-4 py-2 rounded-xl text-xs transition-all"
                            >
                              قبول الطلب والبدء بالتحضير 👍
                            </button>
                            <button 
                              onClick={() => setStoreOrders(storeOrders.filter(o => o.id !== ord.id))}
                              className="bg-red-50 hover:bg-red-100 text-red-600 font-bold px-3 py-2 rounded-xl text-xs transition-all"
                            >
                              رفض الطلب ❌
                            </button>
                          </>
                        )}

                        {ord.status === 'preparing' && (
                          <button 
                            onClick={() => {
                              const updated = [...storeOrders];
                              updated[idx].status = 'ready';
                              updated[idx].statusArabic = 'جاهز بانتظار المندوب';
                              setStoreOrders(updated);
                            }}
                            className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2 rounded-xl text-xs transition-all"
                          >
                            تأكيد جاهزية الوجبة لاستدعاء المندوب 🔔
                          </button>
                        )}

                        {ord.status === 'ready' && (
                          <span className="text-[11px] text-emerald-600 font-bold bg-emerald-50 p-2 rounded-lg border border-emerald-200">
                            📢 تم استدعاء المناديب بمدينة السادات، جاري قبول الرحلة الآن...
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center p-12 bg-white rounded-2xl border border-slate-200 text-slate-400">
                  🎉 جميع الطلبات تم تحضيرها وتسليمها بنجاح للعملاء والمناديب!
                </div>
              )}
            </div>

            {/* Right: Quick stats */}
            <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <h3 className="font-extrabold text-sm text-slate-900 border-b border-slate-100 pb-2">سجلات اليوم</h3>
              <div className="space-y-2 text-xs">
                <div className="p-3 bg-slate-50 rounded-lg flex justify-between">
                  <span className="text-slate-400">طلبات تم تسليمها اليوم</span>
                  <span className="font-bold">14 طلب</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg flex justify-between">
                  <span className="text-slate-400">معدل وقت التحضير</span>
                  <span className="font-bold text-emerald-600">18 دقيقة</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg flex justify-between">
                  <span className="text-slate-400">تقييم المتجر العام</span>
                  <span className="font-bold text-amber-500">⭐ 4.8 / 5</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 3. Products Management */}
      {currentScreen === 'products' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">إدارة كتالوج المنتجات</h2>
            <button 
              onClick={() => setScreen('addProduct')}
              className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black px-4 py-2.5 rounded-xl text-xs transition-all flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> إضافة صنف جديد للمنيو
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((p) => (
              <div key={p.id} className="p-4 bg-white border border-slate-200 rounded-xl flex flex-col justify-between gap-4">
                <div className="flex gap-3">
                  <img src={p.image} alt={p.name} className="w-16 h-16 rounded-lg object-cover" />
                  <div>
                    <h4 className="font-extrabold text-xs text-slate-900">{p.name}</h4>
                    <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded inline-block mt-1">{p.category}</span>
                    <p className="text-[11px] text-slate-500 mt-2 line-clamp-2 leading-relaxed">{p.description}</p>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-slate-100">
                  <span className="font-black text-emerald-600 text-sm">{p.price} ج.م</span>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => startEditProduct(p)}
                      className="p-2 bg-slate-100 hover:bg-slate-200 rounded-lg"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-slate-600" />
                    </button>
                    <button 
                      onClick={() => setProducts(products.filter(item => item.id !== p.id))}
                      className="p-2 bg-red-50 hover:bg-red-100 rounded-lg"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-red-500" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Add Product Screen */}
      {currentScreen === 'addProduct' && (
        <div className="space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <button onClick={() => setScreen('products')} className="p-1 rounded-lg hover:bg-slate-100">
              <ArrowRight className="w-5 h-5 text-slate-600" />
            </button>
            <h2 className="text-lg font-black text-slate-900">إضافة صنف جديد لقائمة المأكولات</h2>
          </div>

          <div className="bg-white border-2 border-slate-900 rounded-2xl p-6 max-w-lg mx-auto space-y-4">
            <div>
              <label className="block text-xs font-bold mb-1.5 text-slate-400">اسم المنتج بالكامل</label>
              <input 
                type="text" 
                value={newProdName} 
                onChange={(e) => setNewProdName(e.target.value)}
                placeholder="مثال: ساندوتش شاورما جبن موتزاريلا دوبل"
                className={`w-full p-3 rounded-xl text-xs font-bold border focus:outline-none ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold mb-1.5 text-slate-400">السعر بالجنيه المصري (ج.م)</label>
                <input 
                  type="number" 
                  value={newProdPrice} 
                  onChange={(e) => setNewProdPrice(e.target.value)}
                  placeholder="85"
                  className={`w-full p-3 rounded-xl text-xs font-bold border focus:outline-none ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1.5 text-slate-400">القسم الداخلي</label>
                <select 
                  value={newProdCat}
                  onChange={(e) => setNewProdCat(e.target.value)}
                  className={`w-full p-3 rounded-xl text-xs font-bold border focus:outline-none ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
                >
                  {storeCategories.map((cat, idx) => (
                    <option key={idx} value={cat.name}>{cat.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5 text-slate-400">شرح تفصيلي للمكونات</label>
              <textarea 
                value={newProdDesc}
                onChange={(e) => setNewProdDesc(e.target.value)}
                placeholder="اكتب المكونات بالتفصيل لتسهيل اختيار العميل..."
                rows={3}
                className={`w-full p-3 rounded-xl text-xs font-bold border focus:outline-none ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
              />
            </div>

            <div className="pt-4 flex gap-3">
              <button 
                id="add-product-submit"
                onClick={handleAddProduct}
                className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black py-3 rounded-xl text-xs transition-all shadow-md"
              >
                تأكيد ونشر المنتج للمستهلكين بمدينة السادات 🚀
              </button>
              <button 
                onClick={() => setScreen('products')} 
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-5 py-3 rounded-xl text-xs transition-all"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. Edit Product Screen */}
      {currentScreen === 'editProduct' && (
        <div className="space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <button onClick={() => setScreen('products')} className="p-1 rounded-lg hover:bg-slate-100">
              <ArrowRight className="w-5 h-5 text-slate-600" />
            </button>
            <h2 className="text-lg font-black text-slate-900">تعديل تفاصيل الصنف</h2>
          </div>

          <div className="bg-white border-2 border-slate-900 rounded-2xl p-6 max-w-lg mx-auto space-y-4">
            <div>
              <label className="block text-xs font-bold mb-1.5 text-slate-400">اسم المنتج بالكامل</label>
              <input 
                type="text" 
                value={newProdName} 
                onChange={(e) => setNewProdName(e.target.value)}
                className={`w-full p-3 rounded-xl text-xs font-bold border focus:outline-none ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold mb-1.5 text-slate-400">السعر (ج.م)</label>
                <input 
                  type="number" 
                  value={newProdPrice} 
                  onChange={(e) => setNewProdPrice(e.target.value)}
                  className={`w-full p-3 rounded-xl text-xs font-bold border focus:outline-none ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1.5 text-slate-400">القسم</label>
                <select 
                  value={newProdCat}
                  onChange={(e) => setNewProdCat(e.target.value)}
                  className={`w-full p-3 rounded-xl text-xs font-bold border focus:outline-none ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
                >
                  {storeCategories.map((cat, idx) => (
                    <option key={idx} value={cat.name}>{cat.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5 text-slate-400">تفاصيل المنتج</label>
              <textarea 
                value={newProdDesc}
                onChange={(e) => setNewProdDesc(e.target.value)}
                rows={3}
                className={`w-full p-3 rounded-xl text-xs font-bold border focus:outline-none ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
              />
            </div>

            <div className="pt-4 flex gap-3">
              <button 
                id="edit-product-save"
                onClick={handleSaveEditProduct}
                className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black py-3 rounded-xl text-xs transition-all shadow-md"
              >
                حفظ وحفظ التعديلات الحالية 💾
              </button>
              <button 
                onClick={() => setScreen('products')} 
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-5 py-3 rounded-xl text-xs transition-all"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. Categories Screen */}
      {currentScreen === 'categories' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">إدارة تصنيفات منيو المتجر الداخلية</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* List */}
            <div className="space-y-3">
              {storeCategories.map((cat, idx) => (
                <div key={idx} className="p-4 bg-white border border-slate-200 rounded-xl flex justify-between items-center">
                  <span className="font-extrabold text-xs text-slate-900">{cat.name}</span>
                  <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded font-bold">{cat.count} صنف منتسب</span>
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="bg-white border-2 border-slate-900 rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="font-extrabold text-sm text-slate-900">إضافة تصنيف قائمة جديد</h3>
              <div>
                <label className="block text-xs text-slate-400 mb-1">اسم التصنيف (مثال: وجبات الكومبو، مقبلات جانبية)</label>
                <input 
                  type="text" 
                  value={newCatName} 
                  onChange={(e) => setNewCatName(e.target.value)}
                  className={`w-full p-2.5 rounded-lg text-xs border ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
                />
              </div>
              <button 
                onClick={() => {
                  if (newCatName) {
                    setStoreCategories([...storeCategories, { name: newCatName, count: 0 }]);
                    setNewCatName('');
                  }
                }}
                className="w-full bg-emerald-500 text-slate-950 font-black py-2.5 rounded-xl text-xs"
              >
                حفظ وإضافة التصنيف
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 7. Offers Screen */}
      {currentScreen === 'offers' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">العروض والخصومات النشطة لمتجرك</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* List */}
            <div className="space-y-3">
              {storeOffers.map((off, idx) => (
                <div key={idx} className="p-4 bg-white border border-slate-200 rounded-xl flex justify-between items-center">
                  <div>
                    <h4 className="font-extrabold text-xs text-slate-900">{off.title}</h4>
                    <span className="text-[10px] text-slate-400 block mt-1">{off.expiry}</span>
                  </div>
                  <span className="text-xs bg-emerald-100 text-emerald-800 font-extrabold px-3 py-1 rounded">
                    {off.discount}
                  </span>
                </div>
              ))}
            </div>

            {/* Create Offer Form */}
            <div className="bg-white border-2 border-slate-900 rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="font-extrabold text-sm text-slate-900">إنشاء عرض أو خصم فوري</h3>
              <div>
                <label className="block text-xs text-slate-400 mb-1">اسم العرض الترويجي للعملاء</label>
                <input 
                  type="text" 
                  value={newOfferTitle} 
                  onChange={(e) => setNewOfferTitle(e.target.value)}
                  placeholder="مثال: خصم خاص لطلاب جامعة السادات يوم الإثنين"
                  className={`w-full p-2.5 rounded-lg text-xs border ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">قيمة الخصم أو الهدية</label>
                <input 
                  type="text" 
                  value={newOfferDiscount} 
                  onChange={(e) => setNewOfferDiscount(e.target.value)}
                  placeholder="خصم 10% أو قطعة مجانية"
                  className={`w-full p-2.5 rounded-lg text-xs border ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
                />
              </div>
              <button 
                onClick={() => {
                  if (newOfferTitle && newOfferDiscount) {
                    setStoreOffers([...storeOffers, { title: newOfferTitle, discount: newOfferDiscount, expiry: 'ينتهي بعد 7 أيام' }]);
                    setNewOfferTitle('');
                    setNewOfferDiscount('');
                  }
                }}
                className="w-full bg-emerald-500 text-slate-950 font-black py-2.5 rounded-xl text-xs"
              >
                تنشيط العرض وبثه فوراً بالسادات 📣
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 8. Earnings Screen */}
      {currentScreen === 'earnings' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">التقارير المالية والأرباح للتاجر</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-white border border-slate-200 rounded-xl">
              <span className="text-slate-400 text-[10px] block font-bold uppercase">صافي المبيعات الكلي للتاجر</span>
              <span className="text-2xl font-black text-slate-900 block mt-1">12,480 ج.م</span>
              <span className="text-xs text-slate-500 block mt-1">منذ بدء الانضمام لواصلي</span>
            </div>
            <div className="p-4 bg-white border border-slate-200 rounded-xl">
              <span className="text-slate-400 text-[10px] block font-bold uppercase">إجمالي العمولات المستقطعة للمنصة (10%)</span>
              <span className="text-2xl font-black text-red-600 block mt-1">1,248 ج.م</span>
              <span className="text-xs text-slate-500 block mt-1">رسوم تشغيل المنظومة والـ API</span>
            </div>
            <div className="p-4 bg-white border border-slate-200 rounded-xl">
              <span className="text-slate-400 text-[10px] block font-bold uppercase">أرباح تم استلامها نقدياً أو بنكياً</span>
              <span className="text-2xl font-black text-emerald-600 block mt-1">8,230 ج.م</span>
              <span className="text-xs text-slate-500 block mt-1">تمت تصفيتها وحوالتها بالكامل</span>
            </div>
          </div>

          {/* Settlements Mock history log */}
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <h3 className="font-extrabold text-sm text-slate-900 border-b border-slate-100 pb-2 mb-3">حوالات وتسويات التاجر السابقة</h3>
            <div className="space-y-2 text-xs">
              <div className="p-3 bg-slate-50 rounded-lg flex justify-between items-center">
                <div>
                  <span className="font-bold text-slate-900">حوالة أسبوعية رقم #STL-4821</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">تمت تصفيتها وتحويلها لـ كاش فودافون</span>
                </div>
                <span className="font-black text-emerald-600">3,450 ج.م</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 9. Store Settings */}
      {currentScreen === 'settings' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h2 className="text-lg font-black text-slate-900">إعدادات ملف المتجر الأساسية</h2>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-lg mx-auto space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">اسم المتجر بالعربية</label>
                <input 
                  type="text" 
                  defaultValue="شاورما وزين السادات" 
                  className={`w-full p-2.5 rounded-lg text-xs font-bold border ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">رقم هاتف المتجر</label>
                <input 
                  type="text" 
                  defaultValue="01012345678" 
                  className={`w-full p-2.5 rounded-lg text-xs font-bold font-mono border ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">موقع المحل الدقيق في السادات</label>
              <input 
                type="text" 
                defaultValue="المنطقة الرابعة، بجوار مسجد نور الإيمان، السادات" 
                className={`w-full p-2.5 rounded-lg text-xs border ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
              />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs text-slate-400 mb-1">أوقات العمل اليومية</label>
                <input 
                  type="text" 
                  defaultValue="10:00 ص - 02:00 ص" 
                  className={`w-full p-2.5 rounded-lg text-xs border ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-950'}`}
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">نسبة العمولة الافتراضية</label>
                <input 
                  type="text" 
                  disabled
                  defaultValue="10% (ثابتة)" 
                  className="w-full p-2.5 rounded-lg text-xs border bg-slate-100 border-slate-200 text-slate-500 font-bold"
                />
              </div>
            </div>

            <button 
              onClick={() => setScreen('dashboard')}
              className="w-full bg-emerald-500 text-slate-950 font-black py-3 rounded-xl text-xs shadow-md mt-2"
            >
              حفظ التعديلات وتحديث ملف المتجر بالكامل 💾
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
