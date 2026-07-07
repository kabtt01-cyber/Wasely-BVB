import { pgTable, serial, text, integer, numeric, boolean, timestamp, doublePrecision, uniqueIndex, index } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// 1. SUPER ADMIN TABLE
export const superAdmin = pgTable('super_admin', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  superAdminEmailIdx: uniqueIndex('super_admin_email_idx').on(table.email),
}));

// 2. ADMINS TABLE
export const admins = pgTable('admins', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  name: text('name').notNull(),
  role: text('role').default('moderator').notNull(), // 'super', 'admin', 'moderator', 'support'
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  adminEmailIdx: uniqueIndex('admins_email_idx').on(table.email),
  adminRoleIdx: index('admins_role_idx').on(table.role),
}));

// 3. USERS TABLE
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(), // Firebase Auth UID
  email: text('email').notNull().unique(),
  phone: text('phone'),
  name: text('name'),
  avatarUrl: text('avatar_url'),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  userUidIdx: uniqueIndex('users_uid_idx').on(table.uid),
  userEmailIdx: uniqueIndex('users_email_idx').on(table.email),
}));

// 28. CITIES TABLE (Defined early so areas can reference it)
export const cities = pgTable('cities', {
  id: serial('id').primaryKey(),
  name: text('name').notNull().unique(),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  cityNameIdx: uniqueIndex('cities_name_idx').on(table.name),
}));

// 29. AREAS TABLE (Defined early so addresses can reference it)
export const areas = pgTable('areas', {
  id: serial('id').primaryKey(),
  cityId: integer('city_id').references(() => cities.id, { onDelete: 'cascade' }).notNull(),
  name: text('name').notNull(),
  deliveryFee: numeric('delivery_fee', { precision: 10, scale: 2 }).default('0.00').notNull(),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  areaCityIdx: index('areas_city_id_idx').on(table.cityId),
}));

// 16. ADDRESSES TABLE
export const addresses = pgTable('addresses', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  name: text('name').notNull(), // Home, Work, etc.
  cityId: integer('city_id').references(() => cities.id).notNull(),
  areaId: integer('area_id').references(() => areas.id).notNull(),
  street: text('street').notNull(),
  building: text('building').notNull(),
  apartment: text('apartment'),
  details: text('details'),
  lat: doublePrecision('lat'),
  lng: doublePrecision('lng'),
  isDefault: boolean('is_default').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  addressUserIdx: index('addresses_user_id_idx').on(table.userId),
}));

// 5. STORE CATEGORIES TABLE
export const storeCategories = pgTable('store_categories', {
  id: serial('id').primaryKey(),
  name: text('name').notNull().unique(),
  description: text('description'),
  imageUrl: text('image_url'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  storeCatNameIdx: uniqueIndex('store_cat_name_idx').on(table.name),
}));

// 4. STORES TABLE
export const stores = pgTable('stores', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  logoUrl: text('logo_url'),
  bannerUrl: text('banner_url'),
  categoryId: integer('category_id').references(() => storeCategories.id, { onDelete: 'set null' }),
  address: text('address'),
  lat: doublePrecision('lat'),
  lng: doublePrecision('lng'),
  isActive: boolean('is_active').default(true).notNull(),
  ownerId: integer('owner_id').references(() => admins.id, { onDelete: 'set null' }),
  rating: doublePrecision('rating').default(0.0).notNull(),
  minOrderValue: numeric('min_order_value', { precision: 10, scale: 2 }).default('0.00').notNull(),
  deliveryFee: numeric('delivery_fee', { precision: 10, scale: 2 }).default('0.00').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  storeCategoryIdx: index('stores_category_id_idx').on(table.categoryId),
  storeOwnerIdx: index('stores_owner_id_idx').on(table.ownerId),
}));

// 7. PRODUCT CATEGORIES TABLE
export const productCategories = pgTable('product_categories', {
  id: serial('id').primaryKey(),
  storeId: integer('store_id').references(() => stores.id, { onDelete: 'cascade' }).notNull(),
  name: text('name').notNull(),
  description: text('description'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  prodCatStoreIdx: index('prod_categories_store_id_idx').on(table.storeId),
}));

// 6. PRODUCTS TABLE
export const products = pgTable('products', {
  id: serial('id').primaryKey(),
  storeId: integer('store_id').references(() => stores.id, { onDelete: 'cascade' }).notNull(),
  categoryId: integer('category_id').references(() => productCategories.id, { onDelete: 'set null' }),
  name: text('name').notNull(),
  description: text('description'),
  price: numeric('price', { precision: 10, scale: 2 }).notNull(),
  discountPrice: numeric('discount_price', { precision: 10, scale: 2 }),
  imageUrl: text('image_url'),
  isAvailable: boolean('is_available').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  productStoreIdx: index('products_store_id_idx').on(table.storeId),
  productCategoryIdx: index('products_category_id_idx').on(table.categoryId),
}));

// 8. PRODUCT IMAGES TABLE
export const productImages = pgTable('product_images', {
  id: serial('id').primaryKey(),
  productId: integer('product_id').references(() => products.id, { onDelete: 'cascade' }).notNull(),
  imageUrl: text('image_url').notNull(),
  sortOrder: integer('sort_order').default(0).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  prodImgProductIdx: index('product_images_product_id_idx').on(table.productId),
}));

// 13. DRIVERS TABLE (Defined early so orders can reference it)
export const drivers = pgTable('drivers', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull().unique(),
  vehicleType: text('vehicle_type').notNull(), // Car, Motorcycle, Bicycle
  vehiclePlate: text('vehicle_plate'),
  licenseNumber: text('license_number').notNull(),
  status: text('status').default('offline').notNull(), // 'offline', 'online', 'busy'
  rating: doublePrecision('rating').default(0.0).notNull(),
  walletBalance: numeric('wallet_balance', { precision: 10, scale: 2 }).default('0.00').notNull(),
  isActive: boolean('is_active').default(false).notNull(), // Approved by admin
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  driverUserIdx: uniqueIndex('drivers_user_id_idx').on(table.userId),
  driverStatusIdx: index('drivers_status_idx').on(table.status),
}));

// 14. DRIVER LOCATIONS TABLE
export const driverLocations = pgTable('driver_locations', {
  id: serial('id').primaryKey(),
  driverId: integer('driver_id').references(() => drivers.id, { onDelete: 'cascade' }).notNull().unique(),
  lat: doublePrecision('lat').notNull(),
  lng: doublePrecision('lng').notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  driverLocIdx: uniqueIndex('driver_locations_driver_id_idx').on(table.driverId),
}));

// 18. COUPONS TABLE
export const coupons = pgTable('coupons', {
  id: serial('id').primaryKey(),
  code: text('code').notNull().unique(),
  discountType: text('discount_type').notNull(), // 'percentage', 'fixed'
  value: numeric('value', { precision: 10, scale: 2 }).notNull(),
  maxDiscount: numeric('max_discount', { precision: 10, scale: 2 }), // Maximum discount for percentage coupons
  minOrderAmount: numeric('min_order_amount', { precision: 10, scale: 2 }).default('0.00').notNull(),
  expiryDate: timestamp('expiry_date').notNull(),
  totalUsageLimit: integer('total_usage_limit'),
  userUsageLimit: integer('user_usage_limit').default(1).notNull(),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  couponCodeIdx: uniqueIndex('coupons_code_idx').on(table.code),
}));

// 11. ORDERS TABLE
export const orders = pgTable('orders', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id).notNull(),
  storeId: integer('store_id').references(() => stores.id).notNull(),
  driverId: integer('driver_id').references(() => drivers.id),
  status: text('status').default('pending').notNull(), // 'pending', 'accepted', 'preparing', 'picked_up', 'delivered', 'cancelled'
  totalAmount: numeric('total_amount', { precision: 10, scale: 2 }).notNull(),
  discountAmount: numeric('discount_amount', { precision: 10, scale: 2 }).default('0.00').notNull(),
  deliveryFee: numeric('delivery_fee', { precision: 10, scale: 2 }).default('0.00').notNull(),
  netAmount: numeric('net_amount', { precision: 10, scale: 2 }).notNull(),
  paymentMethod: text('payment_method').default('cash').notNull(), // 'cash', 'wallet', 'card'
  paymentStatus: text('payment_status').default('pending').notNull(), // 'pending', 'paid', 'failed'
  deliveryAddressId: integer('delivery_address_id').references(() => addresses.id).notNull(),
  notes: text('notes'),
  couponId: integer('coupon_id').references(() => coupons.id),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  orderUserIdx: index('orders_user_id_idx').on(table.userId),
  orderStoreIdx: index('orders_store_id_idx').on(table.storeId),
  orderDriverIdx: index('orders_driver_id_idx').on(table.driverId),
  orderStatusIdx: index('orders_status_idx').on(table.status),
}));

// 12. ORDER ITEMS TABLE
export const orderItems = pgTable('order_items', {
  id: serial('id').primaryKey(),
  orderId: integer('order_id').references(() => orders.id, { onDelete: 'cascade' }).notNull(),
  productId: integer('product_id').references(() => products.id).notNull(),
  quantity: integer('quantity').notNull(),
  price: numeric('price', { precision: 10, scale: 2 }).notNull(),
  notes: text('notes'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  orderItemOrderIdx: index('order_items_order_id_idx').on(table.orderId),
}));

// 15. DELIVERIES TABLE
export const deliveries = pgTable('deliveries', {
  id: serial('id').primaryKey(),
  orderId: integer('order_id').references(() => orders.id, { onDelete: 'cascade' }).notNull(),
  driverId: integer('driver_id').references(() => drivers.id, { onDelete: 'cascade' }).notNull(),
  status: text('status').default('assigned').notNull(), // 'assigned', 'picked_up', 'delivered', 'failed'
  pickupTime: timestamp('pickup_time'),
  deliveryTime: timestamp('delivery_time'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  deliveryOrderIdx: index('deliveries_order_id_idx').on(table.orderId),
  deliveryDriverIdx: index('deliveries_driver_id_idx').on(table.driverId),
}));

// 9. CARTS TABLE
export const carts = pgTable('carts', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull().unique(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  cartUserIdx: uniqueIndex('carts_user_id_idx').on(table.userId),
}));

// 10. CART ITEMS TABLE
export const cartItems = pgTable('cart_items', {
  id: serial('id').primaryKey(),
  cartId: integer('cart_id').references(() => carts.id, { onDelete: 'cascade' }).notNull(),
  productId: integer('product_id').references(() => products.id, { onDelete: 'cascade' }).notNull(),
  quantity: integer('quantity').default(1).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  cartItemCartIdx: index('cart_items_cart_id_idx').on(table.cartId),
}));

// 17. FAVORITES TABLE
export const favorites = pgTable('favorites', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  storeId: integer('store_id').references(() => stores.id, { onDelete: 'cascade' }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  favoriteUserIdx: index('favorites_user_id_idx').on(table.userId),
  favoriteStoreIdx: index('favorites_store_id_idx').on(table.storeId),
}));

// 19. WALLETS TABLE
export const wallets = pgTable('wallets', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull().unique(),
  balance: numeric('balance', { precision: 10, scale: 2 }).default('0.00').notNull(),
  currency: text('currency').default('EGP').notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  walletUserIdx: uniqueIndex('wallets_user_id_idx').on(table.userId),
}));

// 20. TRANSACTIONS TABLE
export const transactions = pgTable('transactions', {
  id: serial('id').primaryKey(),
  walletId: integer('wallet_id').references(() => wallets.id, { onDelete: 'cascade' }).notNull(),
  amount: numeric('amount', { precision: 10, scale: 2 }).notNull(),
  type: text('type').notNull(), // 'deposit', 'withdraw', 'payment', 'refund'
  description: text('description'),
  referenceId: text('reference_id'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  transactionWalletIdx: index('transactions_wallet_id_idx').on(table.walletId),
}));

// 21. NOTIFICATIONS TABLE
export const notifications = pgTable('notifications', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  title: text('title').notNull(),
  body: text('body').notNull(),
  type: text('type').default('general').notNull(), // 'general', 'order', 'promo', 'wallet'
  isRead: boolean('is_read').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  notificationUserIdx: index('notifications_user_id_idx').on(table.userId),
}));

// 22. CHATS TABLE
export const chats = pgTable('chats', {
  id: serial('id').primaryKey(),
  orderId: integer('order_id').references(() => orders.id, { onDelete: 'cascade' }).notNull(),
  clientId: integer('client_id').references(() => users.id).notNull(),
  driverId: integer('driver_id').references(() => drivers.id).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  chatOrderIdx: index('chats_order_id_idx').on(table.orderId),
}));

// 23. MESSAGES TABLE
export const messages = pgTable('messages', {
  id: serial('id').primaryKey(),
  chatId: integer('chat_id').references(() => chats.id, { onDelete: 'cascade' }).notNull(),
  senderId: integer('sender_id').references(() => users.id).notNull(),
  messageText: text('message_text').notNull(),
  isRead: boolean('is_read').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  messageChatIdx: index('messages_chat_id_idx').on(table.chatId),
}));

// 24. RATINGS TABLE
export const ratings = pgTable('ratings', {
  id: serial('id').primaryKey(),
  orderId: integer('order_id').references(() => orders.id, { onDelete: 'cascade' }).notNull(),
  userId: integer('user_id').references(() => users.id).notNull(),
  rateableId: integer('rateable_id').notNull(), // ID of the store or driver
  rateableType: text('rateable_type').notNull(), // 'store', 'driver'
  score: integer('score').notNull(), // 1 to 5
  comment: text('comment'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  ratingOrderIdx: index('ratings_order_id_idx').on(table.orderId),
  ratingRateableIdx: index('ratings_rateable_idx').on(table.rateableType, table.rateableId),
}));

// 25. COMPLAINTS TABLE
export const complaints = pgTable('complaints', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  orderId: integer('order_id').references(() => orders.id),
  subject: text('subject').notNull(),
  description: text('description').notNull(),
  status: text('status').default('pending').notNull(), // 'pending', 'investigating', 'resolved', 'closed'
  adminNotes: text('admin_notes'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  complaintUserIdx: index('complaints_user_id_idx').on(table.userId),
  complaintStatusIdx: index('complaints_status_idx').on(table.status),
}));

// 26. BANNERS TABLE
export const banners = pgTable('banners', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  imageUrl: text('image_url').notNull(),
  linkUrl: text('link_url'),
  sortOrder: integer('sort_order').default(0).notNull(),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// 27. OFFERS TABLE
export const offers = pgTable('offers', {
  id: serial('id').primaryKey(),
  productId: integer('product_id').references(() => products.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  description: text('description'),
  discountPercentage: numeric('discount_percentage', { precision: 5, scale: 2 }).notNull(),
  startDate: timestamp('start_date').notNull(),
  endDate: timestamp('end_date').notNull(),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// 30. APP SETTINGS TABLE
export const appSettings = pgTable('app_settings', {
  key: text('key').primaryKey(),
  value: text('value').notNull(),
  description: text('description'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// 31. AUDIT LOGS TABLE
export const auditLogs = pgTable('audit_logs', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id, { onDelete: 'set null' }),
  action: text('action').notNull(), // 'user_login', 'store_update', etc.
  details: text('details'),
  ipAddress: text('ip_address'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  auditActionIdx: index('audit_logs_action_idx').on(table.action),
}));

// RELATION DECLARATIONS (FOREIGN KEY OBJECT GRAPH IN DRIZZLE)

export const superAdminRelations = relations(superAdmin, () => ({}));

export const adminsRelations = relations(admins, ({ many }) => ({
  stores: many(stores),
}));

export const usersRelations = relations(users, ({ one, many }) => ({
  driver: one(drivers, {
    fields: [users.id],
    references: [drivers.userId],
  }),
  addresses: many(addresses),
  orders: many(orders),
  cart: one(carts, {
    fields: [users.id],
    references: [carts.userId],
  }),
  wallet: one(wallets, {
    fields: [users.id],
    references: [wallets.userId],
  }),
  notifications: many(notifications),
  complaints: many(complaints),
  auditLogs: many(auditLogs),
}));

export const storeCategoriesRelations = relations(storeCategories, ({ many }) => ({
  stores: many(stores),
}));

export const storesRelations = relations(stores, ({ one, many }) => ({
  category: one(storeCategories, {
    fields: [stores.categoryId],
    references: [storeCategories.id],
  }),
  owner: one(admins, {
    fields: [stores.ownerId],
    references: [admins.id],
  }),
  products: many(products),
  productCategories: many(productCategories),
  orders: many(orders),
  favorites: many(favorites),
}));

export const productCategoriesRelations = relations(productCategories, ({ one, many }) => ({
  store: one(stores, {
    fields: [productCategories.storeId],
    references: [stores.id],
  }),
  products: many(products),
}));

export const productsRelations = relations(products, ({ one, many }) => ({
  store: one(stores, {
    fields: [products.storeId],
    references: [stores.id],
  }),
  category: one(productCategories, {
    fields: [products.categoryId],
    references: [productCategories.id],
  }),
  images: many(productImages),
  cartItems: many(cartItems),
  orderItems: many(orderItems),
  offers: many(offers),
}));

export const productImagesRelations = relations(productImages, ({ one }) => ({
  product: one(products, {
    fields: [productImages.productId],
    references: [products.id],
  }),
}));

export const driversRelations = relations(drivers, ({ one, many }) => ({
  user: one(users, {
    fields: [drivers.userId],
    references: [users.id],
  }),
  location: one(driverLocations, {
    fields: [drivers.id],
    references: [driverLocations.driverId],
  }),
  orders: many(orders),
  deliveries: many(deliveries),
  chats: many(chats),
}));

export const driverLocationsRelations = relations(driverLocations, ({ one }) => ({
  driver: one(drivers, {
    fields: [driverLocations.driverId],
    references: [drivers.id],
  }),
}));

export const couponsRelations = relations(coupons, ({ many }) => ({
  orders: many(orders),
}));

export const ordersRelations = relations(orders, ({ one, many }) => ({
  user: one(users, {
    fields: [orders.userId],
    references: [users.id],
  }),
  store: one(stores, {
    fields: [orders.storeId],
    references: [stores.id],
  }),
  driver: one(drivers, {
    fields: [orders.driverId],
    references: [drivers.id],
  }),
  deliveryAddress: one(addresses, {
    fields: [orders.deliveryAddressId],
    references: [addresses.id],
  }),
  coupon: one(coupons, {
    fields: [orders.couponId],
    references: [coupons.id],
  }),
  items: many(orderItems),
  deliveries: many(deliveries),
  chats: many(chats),
  ratings: many(ratings),
  complaints: many(complaints),
}));

export const orderItemsRelations = relations(orderItems, ({ one }) => ({
  order: one(orders, {
    fields: [orderItems.orderId],
    references: [orders.id],
  }),
  product: one(products, {
    fields: [orderItems.productId],
    references: [products.id],
  }),
}));

export const deliveriesRelations = relations(deliveries, ({ one }) => ({
  order: one(orders, {
    fields: [deliveries.orderId],
    references: [orders.id],
  }),
  driver: one(drivers, {
    fields: [deliveries.driverId],
    references: [drivers.id],
  }),
}));

export const cartsRelations = relations(carts, ({ one, many }) => ({
  user: one(users, {
    fields: [carts.userId],
    references: [users.id],
  }),
  items: many(cartItems),
}));

export const cartItemsRelations = relations(cartItems, ({ one }) => ({
  cart: one(carts, {
    fields: [cartItems.cartId],
    references: [carts.id],
  }),
  product: one(products, {
    fields: [cartItems.productId],
    references: [products.id],
  }),
}));

export const favoritesRelations = relations(favorites, ({ one }) => ({
  user: one(users, {
    fields: [favorites.userId],
    references: [users.id],
  }),
  store: one(stores, {
    fields: [favorites.storeId],
    references: [stores.id],
  }),
}));

export const walletsRelations = relations(wallets, ({ one, many }) => ({
  user: one(users, {
    fields: [wallets.userId],
    references: [users.id],
  }),
  transactions: many(transactions),
}));

export const transactionsRelations = relations(transactions, ({ one }) => ({
  wallet: one(wallets, {
    fields: [transactions.walletId],
    references: [wallets.id],
  }),
}));

export const notificationsRelations = relations(notifications, ({ one }) => ({
  user: one(users, {
    fields: [notifications.userId],
    references: [users.id],
  }),
}));

export const chatsRelations = relations(chats, ({ one, many }) => ({
  order: one(orders, {
    fields: [chats.orderId],
    references: [orders.id],
  }),
  client: one(users, {
    fields: [chats.clientId],
    references: [users.id],
  }),
  driver: one(drivers, {
    fields: [chats.driverId],
    references: [drivers.id],
  }),
  messages: many(messages),
}));

export const messagesRelations = relations(messages, ({ one }) => ({
  chat: one(chats, {
    fields: [messages.chatId],
    references: [chats.id],
  }),
  sender: one(users, {
    fields: [messages.senderId],
    references: [users.id],
  }),
}));

export const ratingsRelations = relations(ratings, ({ one }) => ({
  order: one(orders, {
    fields: [ratings.orderId],
    references: [orders.id],
  }),
  user: one(users, {
    fields: [ratings.userId],
    references: [users.id],
  }),
}));

export const complaintsRelations = relations(complaints, ({ one }) => ({
  user: one(users, {
    fields: [complaints.userId],
    references: [users.id],
  }),
  order: one(orders, {
    fields: [complaints.orderId],
    references: [orders.id],
  }),
}));

export const citiesRelations = relations(cities, ({ many }) => ({
  areas: many(areas),
  addresses: many(addresses),
}));

export const areasRelations = relations(areas, ({ one, many }) => ({
  city: one(cities, {
    fields: [areas.cityId],
    references: [cities.id],
  }),
  addresses: many(addresses),
}));

export const addressesRelations = relations(addresses, ({ one }) => ({
  user: one(users, {
    fields: [addresses.userId],
    references: [users.id],
  }),
  city: one(cities, {
    fields: [addresses.cityId],
    references: [cities.id],
  }),
  area: one(areas, {
    fields: [addresses.areaId],
    references: [areas.id],
  }),
}));

export const offersRelations = relations(offers, ({ one }) => ({
  product: one(products, {
    fields: [offers.productId],
    references: [products.id],
  }),
}));

export const auditLogsRelations = relations(auditLogs, ({ one }) => ({
  user: one(users, {
    fields: [auditLogs.userId],
    references: [users.id],
  }),
}));
