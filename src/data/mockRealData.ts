/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface RealStore {
  id: string;
  name: string;
  category: string;
  image: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: number;
  minOrder: number;
  location: string;
  isFeatured?: boolean;
}

export interface RealProduct {
  id: string;
  storeId: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
  isAvailable: boolean;
  isOffer?: boolean;
  oldPrice?: number;
}

export interface RealOrder {
  id: string;
  storeName: string;
  storeLogo: string;
  date: string;
  status: 'pending' | 'preparing' | 'on_way' | 'delivered' | 'cancelled';
  statusArabic: string;
  total: number;
  deliveryFee: number;
  items: { name: string; qty: number; price: number }[];
  address: string;
  driverName?: string;
  driverPhone?: string;
}

export const REAL_STORES: RealStore[] = [
  {
    id: 'store-1',
    name: 'شاورما وزين السادات',
    category: 'مطاعم',
    image: 'https://images.unsplash.com/photo-1561651823-34fed022540e?auto=format&fit=crop&w=400&q=80',
    rating: 4.8,
    deliveryTime: '25-35 دقيقة',
    deliveryFee: 15,
    minOrder: 50,
    location: 'المنطقة الرابعة، بجوار مسجد نور الإيمان، السادات',
    isFeatured: true
  },
  {
    id: 'store-2',
    name: 'حضرموت عنتر - فرع السادات',
    category: 'مطاعم',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80',
    rating: 4.9,
    deliveryTime: '35-50 دقيقة',
    deliveryFee: 20,
    minOrder: 100,
    location: 'المحور المركزي، أمام مول السلام، السادات',
    isFeatured: true
  },
  {
    id: 'store-3',
    name: 'سوبرماركت المدينة المنورة',
    category: 'سوبرماركت',
    image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=400&q=80',
    rating: 4.5,
    deliveryTime: '15-25 دقيقة',
    deliveryFee: 10,
    minOrder: 30,
    location: 'المنطقة الأولى، عمارات البنك، السادات'
  },
  {
    id: 'store-4',
    name: 'صيدلية النخبة الحديثة',
    category: 'صيدليات',
    image: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=400&q=80',
    rating: 4.7,
    deliveryTime: '10-20 دقيقة',
    deliveryFee: 12,
    minOrder: 20,
    location: 'المنطقة الخامسة، أمام مستشفى السادات العام'
  },
  {
    id: 'store-5',
    name: 'كرسبى أند كريب السادات',
    category: 'مطاعم',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80',
    rating: 4.6,
    deliveryTime: '30-40 دقيقة',
    deliveryFee: 15,
    minOrder: 60,
    location: 'شارع جمال عبد الناصر، المنطقة السابعة، السادات'
  }
];

export const REAL_PRODUCTS: RealProduct[] = [
  // Store 1 Products (شاورما وزين السادات)
  {
    id: 'prod-1-1',
    storeId: 'store-1',
    name: 'فتة شاورما دجاج سوبريم',
    price: 95,
    image: 'https://images.unsplash.com/photo-1561651823-34fed022540e?auto=format&fit=crop&w=400&q=80',
    description: 'أرز بسمتي مبهر، شاورما دجاج متبلة، ثومية فاخرة، خبز محمص ومكسرات.',
    category: 'وجبات شاورما',
    isAvailable: true,
    isOffer: true,
    oldPrice: 110
  },
  {
    id: 'prod-1-2',
    storeId: 'store-1',
    name: 'ساندوتش شاورما صاج جامبو',
    price: 55,
    image: 'https://images.unsplash.com/photo-1529003600303-bd51f39627fb?auto=format&fit=crop&w=400&q=80',
    description: 'خبز صاج سوري، شاورما دجاج، خيار مخلل، ثومية وخلطة زين السرية.',
    category: 'ساندوتشات',
    isAvailable: true
  },
  {
    id: 'prod-1-3',
    storeId: 'store-1',
    name: 'ساندوتش كريب زنجر حار',
    price: 70,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80',
    description: 'قطع كريسبي زنجر حار، جبنة موتزاريلا، فلفل ألوان، زيتون، كاتشب ومايونيز.',
    category: 'كريب',
    isAvailable: true
  },

  // Store 2 Products (حضرموت عنتر)
  {
    id: 'prod-2-1',
    storeId: 'store-2',
    name: 'ربع تيس مندي فاخر',
    price: 450,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80',
    description: 'لحم تيس بلدي مطهو في حفرة المندي الأصلية، يقدم مع أرز مندي مبهر، دقوس وسلطة.',
    category: 'وجبات لحوم',
    isAvailable: true
  },
  {
    id: 'prod-2-2',
    storeId: 'store-2',
    name: 'وجبة نصف دجاجة مندي',
    price: 130,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=80',
    description: 'نصف دجاجة متبلة ومطهوة بالطريقة اليمنية الأصلية مع الأرز والصلصة الحارة.',
    category: 'وجبات دجاج',
    isAvailable: true,
    isOffer: true,
    oldPrice: 150
  },

  // Store 3 Products (سوبرماركت المدينة المنورة)
  {
    id: 'prod-3-1',
    storeId: 'store-3',
    name: 'حليب جهينة كامل الدسم 1 لتر',
    price: 42,
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80',
    description: 'حليب طبيعي معقم 100% معبأ في عبوة كرتونية صحية.',
    category: 'منتجات الألبان',
    isAvailable: true
  },
  {
    id: 'prod-3-2',
    storeId: 'store-3',
    name: 'جبنة عبور لاند فيتا 500 جرام',
    price: 38,
    image: 'https://images.unsplash.com/photo-1486887396153-fa416525c108?auto=format&fit=crop&w=400&q=80',
    description: 'جبنة بيضاء نباتية الدهن، طعم فيتا المميز واللذيذ.',
    category: 'الأجبان والمصنعات',
    isAvailable: true
  },

  // Store 4 Products (صيدلية النخبة الحديثة)
  {
    id: 'prod-4-1',
    storeId: 'store-4',
    name: 'بندول اكسترا 24 قرص',
    price: 35,
    image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=400&q=80',
    description: 'مسكن فعال للآلام وخافض للحرارة مع مادة الكافيين النشطة.',
    category: 'مسكنات ومضادات حيوي',
    isAvailable: true
  },
  {
    id: 'prod-4-2',
    storeId: 'store-4',
    name: 'معقم يدين ديتول 50 مل',
    price: 25,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=400&q=80',
    description: 'جل معقم فوري لليدين يقضي على 99.9% من الجراثيم دون ماء.',
    category: 'العناية الشخصية',
    isAvailable: true
  }
];

export const REAL_ORDERS: RealOrder[] = [
  {
    id: 'WSL-7489',
    storeName: 'شاورما وزين السادات',
    storeLogo: 'https://images.unsplash.com/photo-1561651823-34fed022540e?auto=format&fit=crop&w=100&q=80',
    date: 'اليوم، 12:30 م',
    status: 'on_way',
    statusArabic: 'جاري التوصيل الآن',
    total: 165,
    deliveryFee: 15,
    items: [
      { name: 'فتة شاورما دجاج سوبريم', qty: 1, price: 95 },
      { name: 'ساندوتش شاورما صاج جامبو', qty: 1, price: 55 }
    ],
    address: 'المنطقة الحادية عشر، عمارة 14، الشقة 3، السادات',
    driverName: 'الكابتن محمد رأفت',
    driverPhone: '01014895621'
  },
  {
    id: 'WSL-6125',
    storeName: 'صيدلية النخبة الحديثة',
    storeLogo: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=100&q=80',
    date: 'أمس، 09:15 م',
    status: 'delivered',
    statusArabic: 'تم التسليم بنجاح',
    total: 72,
    deliveryFee: 12,
    items: [
      { name: 'بندول اكسترا 24 قرص', qty: 1, price: 35 },
      { name: 'معقم يدين ديتول 50 مل', qty: 1, price: 25 }
    ],
    address: 'المنطقة الخامسة، المجاورة الثانية، فيلا 8، السادات',
    driverName: 'الكابتن أحمد شاكر',
    driverPhone: '01155628491'
  },
  {
    id: 'WSL-5021',
    storeName: 'حضرموت عنتر - فرع السادات',
    storeLogo: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=100&q=80',
    date: '03 يوليو 2026',
    status: 'delivered',
    statusArabic: 'تم التسليم بنجاح',
    total: 470,
    deliveryFee: 20,
    items: [
      { name: 'ربع تيس مندي فاخر', qty: 1, price: 450 }
    ],
    address: 'إسكان المستقبل، عمارة 4ب، السادات',
    driverName: 'الكابتن محمود البدري',
    driverPhone: '01548296315'
  }
];

export const REAL_CATEGORIES = [
  { name: 'مطاعم', icon: '🍲', count: 18, color: 'from-emerald-500 to-green-600' },
  { name: 'سوبرماركت', icon: '🛒', count: 9, color: 'from-blue-500 to-sky-600' },
  { name: 'صيدليات', icon: '💊', count: 12, color: 'from-red-500 to-rose-600' },
  { name: 'خضار وفواكه', icon: '🍎', count: 6, color: 'from-amber-500 to-yellow-600' },
  { name: 'حلويات ومخابز', icon: '🍰', count: 8, color: 'from-pink-500 to-fuchsia-600' },
  { name: 'بسترة ومجمدات', icon: '🥩', count: 5, color: 'from-indigo-500 to-violet-600' }
];

export const SADAT_ZONES = [
  { name: 'المنطقة الأولى (المركزية)', deliveryFee: 10 },
  { name: 'المنطقة الخامسة (الطبية)', deliveryFee: 12 },
  { name: 'المنطقة السابعة (السكنية)', deliveryFee: 15 },
  { name: 'المنطقة الحادية عشر (المستقبل)', deliveryFee: 18 },
  { name: 'المنطقة الصناعية الأولى', deliveryFee: 25 },
  { name: 'صينية السادات والمحور القديم', deliveryFee: 12 },
  { name: 'حي النرجس والفيلات', deliveryFee: 15 },
  { name: 'جامعة السادات ومحيط الكليات', deliveryFee: 10 }
];

export const SYSTEM_COMPLAINTS = [
  {
    id: 'COMP-1102',
    userName: 'أحمد فتحي عبد ربه',
    userPhone: '01048596231',
    userRole: 'العميل',
    subject: 'تأخر المندوب في تسليم وجبة الشاورما',
    orderId: 'WSL-7489',
    date: 'اليوم، 01:10 م',
    status: 'open',
    statusArabic: 'قيد المراجعة الإدارية'
  },
  {
    id: 'COMP-1089',
    userName: 'سوبرماركت المدينة المنورة',
    userPhone: '01248596123',
    userRole: 'المتجر',
    subject: 'خطأ في احتساب عمولة طلبية الألبان رقم 458',
    orderId: 'WSL-4581',
    date: 'أمس، 05:40 م',
    status: 'resolved',
    statusArabic: 'تم حلها وتعويض التاجر'
  }
];
