/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UserRoleDetail, DatabaseTable, ApiEndpoint, UserJourneyStep } from './types';

export const USER_ROLES: UserRoleDetail[] = [
  {
    id: 'client',
    name: 'العميل (Client)',
    englishName: 'Client',
    description: 'المستفيد النهائي من الخدمة الذي يقوم بتصفح المتاجر، طلب المنتجات، ومتابعة حالة التوصيل.',
    borderColor: 'border-blue-500',
    bgColor: 'bg-blue-50/50',
    textColor: 'text-blue-900',
    badgeBg: 'bg-blue-100',
    badgeText: 'text-blue-800',
    screens: [
      'صفحة الهبوط واستكشاف المتاجر وتصنيفاتها بمدينة السادات.',
      'تفاصيل المتجر المحدد وقائمة الأصناف والمنتجات المتاحة مع أسعارها.',
      'سلة المشتريات ومراجعة الطلب واختيار عنوان التوصيل.',
      'لوحة المتابعة الحية للطلب وتتبع موقع المندوب على الخريطة مباشرة.',
      'لوحة حسابي (سجل الطلبات السابقة، المحفظة الرقمية، العناوين المحفوظة).'
    ],
    permissions: [
      'تصفح المتاجر والمنتجات المتاحة في مدينة السادات دون الحاجة لتسجيل دخول.',
      'إنشاء طلب جديد واختيار طريقة الدفع (كاش / محفظة واصلي).',
      'تتبع الطلب الخاص به مباشرة بعد قبوله من المندوب.',
      'تقييم المتجر والمندوب بعد إتمام عملية التوصيل.',
      'استرداد الأموال إلى المحفظة الرقمية في حال إلغاء الطلب طبقاً للشروط.'
    ]
  },
  {
    id: 'store',
    name: 'المتجر (Store)',
    englishName: 'Store',
    description: 'أصحاب المحلات التجارية والمطاعم والصيدليات داخل مدينة السادات المسؤولة عن تحضير الطلبات.',
    borderColor: 'border-green-500',
    bgColor: 'bg-green-50/50',
    textColor: 'text-green-900',
    badgeBg: 'bg-green-100',
    badgeText: 'text-green-800',
    screens: [
      'لوحة تحكم المتجر الرئيسية (مؤشرات المبيعات، الطلبات النشطة، الإيرادات).',
      'قائمة الطلبات الواردة (انتظار القبول، قيد التحضير، جاهز للتسليم).',
      'إدارة كتالوج المنتجات (إضافة منتج، تعديل السعر، تعيين حالة التوفر).',
      'لوحة التقارير المالية والتحليلات الخاصة بالمبيعات والعمولات المستقطعة.',
      'ملف المتجر (أوقات العمل، شعار المتجر، الموقع الجغرافي الدقيق).'
    ],
    permissions: [
      'استقبال الطلبات الموجهة للمتجر وقبولها أو رفضها مع ذكر السبب.',
      'تعديل قائمة المنتجات والأسعار والمخزون الخاص بمتجره فقط.',
      'تغيير حالة الطلب من "قيد التحضير" إلى "جاهز للتسليم" لاستدعاء المندوب.',
      'عرض الأرباح وصافي الدخل وطلب سحب الأموال من إدارة واصلي.',
      'إيقاف استقبال الطلبات مؤقتاً (وضع مغلق) في حالات الازدحام.'
    ]
  },
  {
    id: 'driver',
    name: 'المندوب (Captain)',
    englishName: 'Driver',
    description: 'مسؤول التوصيل الحر الذي يستقبل إشعارات الطلبات الجاهزة ويقوم بنقلها من المتجر إلى العميل.',
    borderColor: 'border-yellow-500',
    bgColor: 'bg-yellow-50/50',
    textColor: 'text-yellow-900',
    badgeBg: 'bg-yellow-100',
    badgeText: 'text-yellow-800',
    screens: [
      'لوحة رادار الطلبات المتاحة للتوصيل القريبة من موقعه بمدينة السادات.',
      'لوحة الرحلة النشطة (خريطة الملاحة، تفاصيل الاستلام من المتجر، تفاصيل التسليم للعميل).',
      'المحفظة الإلكترونية للمندوب (الأرباح، العمولات المستحقة، السحوبات).',
      'سجل الرحلات المكتملة والإحصائيات اليومية والأسبوعية لمعدلات الأداء.',
      'الملف الشخصي للمندوب وأوراق المركبة وحالة النشاط (متصل / غير متصل).'
    ],
    permissions: [
      'استقبال وعرض الطلبات المتاحة في مدينة السادات والتقدم لقبولها.',
      'تحديث حالة الطلب (تم الاستلام من المتجر ➔ تم الوصول للعميل ➔ تم التسليم).',
      'مشاركة الموقع الجغرافي الحي (Live GPS) مع العميل والنظام أثناء التوصيل.',
      'التحصيل المالي لقيمة الطلب والتوصيل في حال الدفع النقدي.',
      'الحصول على نسبة العمولة المحددة من التوصيل وإيداعها في محفظته فوراً.'
    ]
  },
  {
    id: 'admin',
    name: 'المدير الرئيسي (Super Admin)',
    englishName: 'Super Admin',
    description: 'حساب تحكم مركزي واحد فقط محمي بالكامل، لا يظهر للعامة ولا يمكن إنشاؤه أو حذفه من التطبيق.',
    borderColor: 'border-red-500',
    bgColor: 'bg-red-50/50',
    textColor: 'text-red-900',
    badgeBg: 'bg-red-100',
    badgeText: 'text-red-800',
    screens: [
      'لوحة التحكم الإدارية الكبرى (إجمالي الطلبات الحالية، أداء النظام، الخريطة التفاعلية للمناديب).',
      'إدارة المتاجر (مراجعة طلبات الانضمام، تفعيل/تعطيل المتاجر، تحديد نسبة عمولة مخصصة).',
      'إدارة المناديب (التحقق من الهوية والأوراق، تفعيل/حظر الكابتن، إدارة تسويات المحفظة).',
      'إدارة مناطق التوصيل والأسعار (تحديد تسعيرة الكيلومتر، والحدود الجغرافية لمدينة السادات).',
      'المعاملات المالية والتقارير الشاملة (إجمالي الإيرادات، عمولات المنصة، طلبات سحب الأرباح).'
    ],
    permissions: [
      'التحكم المطلق في جميع بيانات النظام والمستخدمين والعمليات.',
      'تفعيل المتاجر والمناديب الجدد بعد فحص مستنداتهم رسمياً.',
      'تعديل إعدادات الرسوم، العمولات، ونطاقات التوصيل الجغرافية.',
      'حظر أي مستخدم (عميل، متجر، مندوب) يسيء استخدام المنصة بشكل فوري.',
      'إجراء التسويات المالية وإصدار الحوالات لأصحاب المتاجر والمناديب.'
    ]
  }
];

export const DATABASE_TABLES: DatabaseTable[] = [
  {
    name: 'users',
    description: 'جدول المستخدمين الموحد للنظام مع التحكم بالصلاحيات بناءً على نوع المستخدم.',
    columns: [
      { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY, DEFAULT gen_random_uuid()', description: 'المعرف الفريد للمستخدم' },
      { name: 'phone', type: 'VARCHAR(15)', constraints: 'UNIQUE, NOT NULL', description: 'رقم الهاتف (معيار التحقق والدخول الأساسي)' },
      { name: 'password_hash', type: 'VARCHAR(255)', constraints: 'NOT NULL', description: 'كلمة المرور المشفرة بأمان' },
      { name: 'full_name', type: 'VARCHAR(100)', constraints: 'NOT NULL', description: 'الاسم الكامل للمستخدم' },
      { name: 'role', type: 'VARCHAR(20)', constraints: 'NOT NULL (client, store, driver, admin)', description: 'نوع المستخدم المعتمد في النظام' },
      { name: 'status', type: 'VARCHAR(20)', constraints: 'DEFAULT \'pending\' (active, blocked, pending)', description: 'حالة الحساب في النظام' },
      { name: 'created_at', type: 'TIMESTAMP', constraints: 'DEFAULT CURRENT_TIMESTAMP', description: 'تاريخ ووقت إنشاء الحساب' }
    ]
  },
  {
    name: 'stores',
    description: 'بيانات المتاجر والمحلات التجارية التابعة لمنصة واصلي في مدينة السادات.',
    columns: [
      { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY, DEFAULT gen_random_uuid()', description: 'المعرف الفريد للمتجر' },
      { name: 'owner_id', type: 'UUID', constraints: 'FOREIGN KEY REFERENCES users(id)', description: 'معرف مالك المتجر (التاجر)' },
      { name: 'name', type: 'VARCHAR(150)', constraints: 'NOT NULL', description: 'اسم المتجر باللغة العربية' },
      { name: 'category', type: 'VARCHAR(50)', constraints: 'NOT NULL (food, pharmacy, grocery, etc)', description: 'تصنيف المتجر' },
      { name: 'logo_url', type: 'VARCHAR(255)', constraints: 'NULL', description: 'رابط شعار المتجر' },
      { name: 'address', type: 'TEXT', constraints: 'NOT NULL', description: 'العنوان التفصيلي بمدينة السادات' },
      { name: 'latitude', type: 'DECIMAL(9,6)', constraints: 'NOT NULL', description: 'الإحداثي الجغرافي لطول المتجر' },
      { name: 'longitude', type: 'DECIMAL(9,6)', constraints: 'NOT NULL', description: 'الإحداثي الجغرافي لعرض المتجر' },
      { name: 'commission_rate', type: 'DECIMAL(4,2)', constraints: 'DEFAULT 10.00', description: 'نسبة عمولة المنصة المستقطعة من المتجر (%)' },
      { name: 'is_open', type: 'BOOLEAN', constraints: 'DEFAULT true', description: 'حالة فتح/إغلاق المتجر الحالية' }
    ]
  },
  {
    name: 'products',
    description: 'كتالوج السلع والمنتجات المتاحة للشراء من كل متجر.',
    columns: [
      { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY', description: 'المعرف الفريد للمنتج' },
      { name: 'store_id', type: 'UUID', constraints: 'FOREIGN KEY REFERENCES stores(id) ON DELETE CASCADE', description: 'المتجر التابع له المنتج' },
      { name: 'name', type: 'VARCHAR(150)', constraints: 'NOT NULL', description: 'اسم المنتج' },
      { name: 'description', type: 'TEXT', constraints: 'NULL', description: 'شرح تفصيلي للمنتج' },
      { name: 'price', type: 'DECIMAL(10,2)', constraints: 'NOT NULL', description: 'سعر المنتج بالجنيه المصري' },
      { name: 'image_url', type: 'VARCHAR(255)', constraints: 'NULL', description: 'رابط صورة المنتج' },
      { name: 'is_available', type: 'BOOLEAN', constraints: 'DEFAULT true', description: 'توفر المنتج في المخزن حالياً' }
    ]
  },
  {
    name: 'orders',
    description: 'الجدول الرئيسي لإدارة وحفظ عمليات الطلب والتوصيل وحالاتها المتعاقبة.',
    columns: [
      { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY', description: 'المعرف الفريد للطلب' },
      { name: 'client_id', type: 'UUID', constraints: 'FOREIGN KEY REFERENCES users(id)', description: 'معرف العميل صاحب الطلب' },
      { name: 'store_id', type: 'UUID', constraints: 'FOREIGN KEY REFERENCES stores(id)', description: 'معرف المتجر الذي تم الشراء منه' },
      { name: 'driver_id', type: 'UUID', constraints: 'FOREIGN KEY REFERENCES users(id) NULL', description: 'معرف المندوب الذي قبل التوصيل' },
      { name: 'status', type: 'VARCHAR(30)', constraints: 'DEFAULT \'created\'', description: 'حالة الطلب: created, accepted, preparing, ready, transit, delivered, cancelled' },
      { name: 'subtotal', type: 'DECIMAL(10,2)', constraints: 'NOT NULL', description: 'إجمالي أسعار المنتجات قبل التوصيل' },
      { name: 'delivery_fee', type: 'DECIMAL(10,2)', constraints: 'NOT NULL', description: 'رسوم التوصيل المحسوبة للمندوب' },
      { name: 'total_amount', type: 'DECIMAL(10,2)', constraints: 'NOT NULL', description: 'المبلغ الإجمالي النهائي شامل التوصيل' },
      { name: 'payment_method', type: 'VARCHAR(20)', constraints: 'NOT NULL (cash, wallet)', description: 'طريقة الدفع المختارة' },
      { name: 'delivery_address', type: 'TEXT', constraints: 'NOT NULL', description: 'عنوان التوصيل في مدينة السادات' },
      { name: 'delivery_lat', type: 'DECIMAL(9,6)', constraints: 'NOT NULL', description: 'إحداثيات موقع العميل (عرض)' },
      { name: 'delivery_lng', type: 'DECIMAL(9,6)', constraints: 'NOT NULL', description: 'إحداثيات موقع العميل (طول)' }
    ]
  },
  {
    name: 'order_items',
    description: 'تفاصيل المنتجات المشمولة في كل طلب والكميات المحددة.',
    columns: [
      { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY', description: 'معرف البند الفريد' },
      { name: 'order_id', type: 'UUID', constraints: 'FOREIGN KEY REFERENCES orders(id) ON DELETE CASCADE', description: 'رقم الطلب المرتبط به' },
      { name: 'product_id', type: 'UUID', constraints: 'FOREIGN KEY REFERENCES products(id)', description: 'المنتج المطلوب' },
      { name: 'quantity', type: 'INTEGER', constraints: 'NOT NULL CHECK(quantity > 0)', description: 'الكمية المطلوبة' },
      { name: 'unit_price', type: 'DECIMAL(10,2)', constraints: 'NOT NULL', description: 'سعر المنتج وقت الشراء' }
    ]
  },
  {
    name: 'transactions',
    description: 'الحركات المالية والمحافظ الإلكترونية وتوزيع الأرباح والعمولات.',
    columns: [
      { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY', description: 'معرف المعاملة المالية' },
      { name: 'user_id', type: 'UUID', constraints: 'FOREIGN KEY REFERENCES users(id)', description: 'المستخدم المعني بالمعاملة' },
      { name: 'order_id', type: 'UUID', constraints: 'FOREIGN KEY REFERENCES orders(id) NULL', description: 'الطلب المرتبط بالحركة إن وجد' },
      { name: 'type', type: 'VARCHAR(20)', constraints: 'NOT NULL (deposit, withdraw, commission, delivery)', description: 'نوع الحركة المالية' },
      { name: 'amount', type: 'DECIMAL(10,2)', constraints: 'NOT NULL', description: 'القيمة المالية بالجنيه المصري' },
      { name: 'description', type: 'VARCHAR(255)', constraints: 'NULL', description: 'وصف إضافي للحركة المالية' }
    ]
  },
  {
    name: 'driver_tracking',
    description: 'التحديث الحي للموقع الجغرافي للمناديب في مدينة السادات لتوزيع الطلبات والتتبع.',
    columns: [
      { name: 'driver_id', type: 'UUID', constraints: 'PRIMARY KEY FOREIGN KEY REFERENCES users(id)', description: 'رقم المندوب' },
      { name: 'latitude', type: 'DECIMAL(9,6)', constraints: 'NOT NULL', description: 'آخر خط عرض مسجل' },
      { name: 'longitude', type: 'DECIMAL(9,6)', constraints: 'NOT NULL', description: 'آخر خط طول مسجل' },
      { name: 'is_online', type: 'BOOLEAN', constraints: 'DEFAULT true', description: 'حالة الاتصال والجاهزية للعمل' },
      { name: 'updated_at', type: 'TIMESTAMP', constraints: 'DEFAULT CURRENT_TIMESTAMP', description: 'وصف تاريخ آخر تحديث حي للموقع' }
    ]
  }
];

export const API_ENDPOINTS: ApiEndpoint[] = [
  {
    method: 'POST',
    path: '/api/v1/auth/login',
    description: 'تسجيل دخول للمستخدمين (عميل، تاجر، مندوب) عن طريق رقم الهاتف وكلمة المرور والحصول على JWT.',
    requestBody: `{\n  "phone": "01012345678",\n  "password": "strong_password"\n}`,
    responseBody: `{\n  "token": "eyJhbGciOiJIUzI1NiIsIn...",\n  "user": {\n    "id": "u-49f3-8b43",\n    "name": "أحمد الساداتي",\n    "role": "client",\n    "phone": "01012345678"\n  }\n}`,
    role: 'all'
  },
  {
    method: 'GET',
    path: '/api/v1/stores',
    description: 'جلب قائمة المتاجر النشطة والمفتوحة في مدينة السادات مع إمكانية الفرز حسب التصنيف.',
    responseBody: `{\n  "stores": [\n    {\n      "id": "s-88d4-f2a1",\n      "name": "مطعم السادات الكبير",\n      "category": "food",\n      "is_open": true,\n      "latitude": 30.3751,\n      "longitude": 30.5123\n    }\n  ]\n}`,
    role: 'client'
  },
  {
    method: 'POST',
    path: '/api/v1/orders',
    description: 'إنشاء طلب جديد من قبل العميل وإرساله لمتجر معين مع تحديد تفاصيل السلة وموقع التوصيل.',
    requestBody: `{\n  "store_id": "s-88d4-f2a1",\n  "items": [\n    { "product_id": "p-11a2", "quantity": 2 }\n  ],\n  "payment_method": "cash",\n  "delivery_address": "المنطقة الخامسة، السادات",\n  "delivery_lat": 30.3789,\n  "delivery_lng": 30.5155\n}`,
    responseBody: `{\n  "order_id": "o-9944-bc81",\n  "status": "created",\n  "total_amount": 145.00,\n  "message": "تم إنشاء الطلب بنجاح وهو بانتظار موافقة المتجر"\n}`,
    role: 'client'
  },
  {
    method: 'PATCH',
    path: '/api/v1/store/orders/:id/status',
    description: 'تحديث حالة الطلب من قبل المتجر (قبول ➔ قيد التحضير ➔ جاهز للتسليم).',
    requestBody: `{\n  "status": "preparing" // أو "ready"\n}`,
    responseBody: `{\n  "order_id": "o-9944-bc81",\n  "status": "preparing",\n  "updated_at": "2026-07-07T01:15:00Z"\n}`,
    role: 'store'
  },
  {
    method: 'GET',
    path: '/api/v1/driver/radar',
    description: 'جلب الطلبات القريبة الجاهزة للتوصيل بمدينة السادات والتي تبحث عن مندوب.',
    responseBody: `{\n  "available_orders": [\n    {\n      "id": "o-9944-bc81",\n      "store_name": "مطعم السادات الكبير",\n      "delivery_fee": 25.00,\n      "distance_km": 3.2\n    }\n  ]\n}`,
    role: 'driver'
  },
  {
    method: 'PATCH',
    path: '/api/v1/driver/orders/:id/accept',
    description: 'قبول المندوب لتوصيل الطلب النشط وضمه لرحلاته القائمة.',
    responseBody: `{\n  "order_id": "o-9944-bc81",\n  "driver_id": "d-7731-9a11",\n  "status": "accepted",\n  "message": "تم إسناد الطلب لك بنجاح، يرجى التوجه للمتجر"\n}`,
    role: 'driver'
  },
  {
    method: 'PATCH',
    path: '/api/v1/driver/location',
    description: 'تحديث الموقع الجغرافي الحي (Live GPS) للمندوب وبث الإحداثيات للنظام.',
    requestBody: `{\n  "latitude": 30.3762,\n  "longitude": 30.5134\n}`,
    responseBody: `{\n  "status": "success",\n  "timestamp": "2026-07-07T01:16:12Z"\n}`,
    role: 'driver'
  },
  {
    method: 'GET',
    path: '/api/v1/admin/analytics/dashboard',
    description: 'إحصائيات النظام الشاملة للمدير الرئيسي (خاص بلوحة تحكم السوبر أدمن فقط).',
    responseBody: `{\n  "stats": {\n    "total_orders_today": 342,\n    "total_revenue_today": 48250.00,\n    "active_drivers_count": 48,\n    "active_stores_count": 82,\n    "system_commissions_today": 4825.00\n  }\n}`,
    role: 'admin'
  }
];

export const USER_JOURNEY_STEPS: UserJourneyStep[] = [
  {
    id: 1,
    title: 'طلب الخدمة (Order)',
    actor: 'العميل',
    description: 'يقوم العميل بفتح تطبيق "واصلي"، وتصفح المتاجر بمدينة السادات، واختيار المنتجات وتأكيد سلة المشتريات واختيار طريقة الدفع ثم إرسال الطلب.',
    action: 'تثبيت الطلب وبثه للمتجر المعني',
    involvedTables: ['users', 'orders', 'order_items'],
    involvedApis: ['GET /api/v1/stores', 'POST /api/v1/orders']
  },
  {
    id: 2,
    title: 'التحضير والتجهيز (Prepare)',
    actor: 'المتجر',
    description: 'يتلقى التاجر إشعاراً بالطلب الجديد على لوحة تحكمه، يراجع المكونات ثم يقوم بقبول الطلب والبدء في تحضيره، وعند انتهائه يعلم النظام بأنه جاهز للتسليم.',
    action: 'تحويل حالة الطلب إلى "جاهز" واستدعاء المناديب',
    involvedTables: ['orders', 'products'],
    involvedApis: ['PATCH /api/v1/store/orders/:id/status']
  },
  {
    id: 3,
    title: 'قبول التوصيل (Assign)',
    actor: 'المندوب',
    description: 'يظهر الطلب على رادار المناديب النشطين في مدينة السادات، يرى المندوب رسوم التوصيل وموقع المتجر والعميل، ويقوم بقبول الطلب ليتوجه فوراً للمتجر لاستلام الوجبة أو المنتج.',
    action: 'إسناد الطلب للمندوب وبدء تتبع الـ GPS الحي للعميل',
    involvedTables: ['orders', 'driver_tracking'],
    involvedApis: ['GET /api/v1/driver/radar', 'PATCH /api/v1/driver/orders/:id/accept']
  },
  {
    id: 4,
    title: 'التسليم والتحصيل (Deliver)',
    actor: 'المندوب والعميل',
    description: 'يصل المندوب لموقع العميل مسترشداً بالخريطة، ويسلمه الطلب. يتم تحصيل القيمة نقداً أو خصماً من المحفظة، ويقوم النظام تلقائياً بتوزيع الحساب وتقسيم الأرباح والعمولات.',
    action: 'إتمام الطلب وإيداع العمولات في محافظ المتجر والمندوب والمنصة',
    involvedTables: ['orders', 'transactions'],
    involvedApis: ['PATCH /api/v1/driver/orders/:id/status (delivered)']
  }
];
