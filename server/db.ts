import fs from 'fs';
import path from 'path';
import { Product, Coupon, Order, UserProfile, OrderStatus } from '../src/types';
import { SEED_PRODUCTS, SEED_COUPONS } from '../src/data/products';
import { supabase, isSupabaseConfigured } from './supabase';

const DATA_DIR = path.join(process.cwd(), 'data_db');

// Ensure database directory exists for fallback JSON database
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const CUSTOMERS_FILE = path.join(DATA_DIR, 'customers.json');
const COUPONS_FILE = path.join(DATA_DIR, 'coupons.json');

// -----------------------------------------------------
// Helper to safely read fallback JSON files
// -----------------------------------------------------
function readJSONFile<T>(filePath: string, defaultValue: T): T {
  try {
    if (!fs.existsSync(filePath)) {
      writeJSONFile(filePath, defaultValue);
      return defaultValue;
    }
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data) as T;
  } catch (error) {
    console.error(`Error reading database file ${filePath}:`, error);
    return defaultValue;
  }
}

// Helper to safely write fallback JSON files
function writeJSONFile<T>(filePath: string, data: T): void {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error(`Error writing database file ${filePath}:`, error);
  }
}

// -----------------------------------------------------
// DATABASE MAPPINGS (PostgreSQL Snake-Case <-> TS CamelCase)
// -----------------------------------------------------

export function toDbProduct(p: Product) {
  return {
    id: p.id,
    name: p.name,
    name_hindi: p.nameHindi,
    name_marathi: p.nameMarathi,
    category: p.category,
    price: p.price,
    discount_price: p.discountPrice || null,
    unit: p.unit,
    available_units: p.availableUnits || [p.unit],
    stock: p.stock,
    image: p.image,
    images: p.images || [p.image],
    description: p.description,
    description_hindi: p.descriptionHindi,
    description_marathi: p.descriptionMarathi,
    nutrition: p.nutrition || {},
    storage_info: p.storage,
    storage_hindi: p.storageHindi,
    storage_marathi: p.storageMarathi,
    rating: p.rating || 4.5,
    reviews: p.reviews || []
  };
}

export function fromDbProduct(p: any): Product {
  return {
    id: p.id,
    name: p.name,
    nameHindi: p.name_hindi || p.name,
    nameMarathi: p.name_marathi || p.name,
    category: p.category,
    price: Number(p.price),
    discountPrice: p.discount_price ? Number(p.discount_price) : undefined,
    unit: p.unit,
    availableUnits: p.available_units || [p.unit],
    stock: Number(p.stock),
    image: p.image,
    images: p.images || [p.image],
    description: p.description,
    descriptionHindi: p.description_hindi || '',
    descriptionMarathi: p.description_marathi || '',
    nutrition: p.nutrition || { calories: '30 kcal', protein: '1.2g', carbs: '6g', fiber: '1.5g' },
    storage: p.storage_info || '',
    storageHindi: p.storage_hindi || '',
    storageMarathi: p.storage_marathi || '',
    rating: Number(p.rating || 4.5),
    reviews: p.reviews || []
  };
}

export function toDbCoupon(c: Coupon) {
  return {
    code: c.code.toUpperCase(),
    discount_type: c.discountType,
    value: c.value,
    min_order: c.minOrder,
    description: c.description,
    description_hindi: c.descriptionHindi,
    description_marathi: c.descriptionMarathi
  };
}

export function fromDbCoupon(c: any): Coupon {
  return {
    code: c.code,
    discountType: c.discount_type,
    value: Number(c.value),
    minOrder: Number(c.min_order),
    description: c.description || '',
    descriptionHindi: c.description_hindi || '',
    descriptionMarathi: c.description_marathi || ''
  };
}

export function toDbCustomer(c: UserProfile) {
  return {
    email: c.email.toLowerCase().trim(),
    name: c.name,
    phone: c.phone,
    saved_addresses: c.savedAddresses || [],
    loyalty_points: c.loyaltyPoints || 0,
    referral_code: c.referralCode,
    referred_count: c.referredCount || 0
  };
}

export function fromDbCustomer(c: any): UserProfile {
  return {
    email: c.email,
    name: c.name,
    phone: c.phone || '',
    savedAddresses: c.saved_addresses || [],
    loyaltyPoints: Number(c.loyalty_points || 0),
    referralCode: c.referral_code || '',
    referredCount: Number(c.referred_count || 0)
  };
}

export function toDbOrder(o: Order) {
  return {
    id: o.id,
    user_email: o.userEmail.toLowerCase().trim(),
    subtotal: o.subtotal,
    delivery_charge: o.deliveryCharge,
    discount: o.discount,
    total: o.total,
    status: o.status,
    timestamp: o.timestamp || new Date().toISOString(),
    delivery_slot: o.deliverySlot,
    address_text: o.address.text,
    address_lat: o.address.lat,
    address_lng: o.address.lng,
    payment_method: o.paymentMethod,
    estimated_delivery_time: o.estimatedDeliveryTime,
    delivery_partner: o.deliveryPartner
  };
}

export function fromDbOrder(o: any, items: any[]): Order {
  return {
    id: o.id,
    userEmail: o.user_email,
    subtotal: Number(o.subtotal),
    deliveryCharge: Number(o.delivery_charge),
    discount: Number(o.discount),
    total: Number(o.total),
    status: o.status as OrderStatus,
    timestamp: o.timestamp,
    deliverySlot: o.delivery_slot,
    address: {
      lat: Number(o.address_lat || 18.5204),
      lng: Number(o.address_lng || 73.8567),
      text: o.address_text
    },
    paymentMethod: o.payment_method,
    estimatedDeliveryTime: o.estimated_delivery_time || '35 mins',
    deliveryPartner: o.delivery_partner || {},
    items: items.map(item => ({
      productId: item.product_id,
      name: item.name,
      quantity: Number(item.quantity),
      unit: item.unit,
      price: Number(item.price)
    }))
  };
}

// -----------------------------------------------------
// PRODUCTS DB OPERATIONS
// -----------------------------------------------------
export async function getProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured || !supabase) {
    return readJSONFile<Product[]>(PRODUCTS_FILE, SEED_PRODUCTS);
  }

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    if (!data || data.length === 0) {
      console.log('🌱 [SUPABASE] Products table is empty. Auto-seeding default products...');
      await saveProducts(SEED_PRODUCTS);
      return SEED_PRODUCTS;
    }

    return data.map(fromDbProduct);
  } catch (error) {
    console.error('❌ [SUPABASE] Error fetching products:', error);
    return readJSONFile<Product[]>(PRODUCTS_FILE, SEED_PRODUCTS);
  }
}

export async function saveProducts(products: Product[]): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    writeJSONFile(PRODUCTS_FILE, products);
    return;
  }

  try {
    const dbProducts = products.map(toDbProduct);
    
    // First, sync deletion
    const idsInList = products.map((p) => p.id);
    if (idsInList.length > 0) {
      const { error: delError } = await supabase
        .from('products')
        .delete()
        .not('id', 'in', `(${idsInList.join(',')})`);
      if (delError) console.error('⚠️ [SUPABASE] Sync delete products error:', delError);
    } else {
      await supabase.from('products').delete().neq('id', 'placeholder_non_existent');
    }

    // Then, upsert items
    const { error } = await supabase.from('products').upsert(dbProducts);
    if (error) throw error;
  } catch (error) {
    console.error('❌ [SUPABASE] Error saving products:', error);
    writeJSONFile(PRODUCTS_FILE, products);
  }
}

// -----------------------------------------------------
// COUPONS DB OPERATIONS
// -----------------------------------------------------
export async function getCoupons(): Promise<Coupon[]> {
  if (!isSupabaseConfigured || !supabase) {
    return readJSONFile<Coupon[]>(COUPONS_FILE, SEED_COUPONS);
  }

  try {
    const { data, error } = await supabase
      .from('coupons')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    if (!data || data.length === 0) {
      console.log('🌱 [SUPABASE] Coupons table is empty. Auto-seeding default coupons...');
      await saveCoupons(SEED_COUPONS);
      return SEED_COUPONS;
    }

    return data.map(fromDbCoupon);
  } catch (error) {
    console.error('❌ [SUPABASE] Error fetching coupons:', error);
    return readJSONFile<Coupon[]>(COUPONS_FILE, SEED_COUPONS);
  }
}

export async function saveCoupons(coupons: Coupon[]): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    writeJSONFile(COUPONS_FILE, coupons);
    return;
  }

  try {
    const dbCoupons = coupons.map(toDbCoupon);

    // Sync deletion
    const codesInList = coupons.map((c) => c.code);
    if (codesInList.length > 0) {
      const formattedCodes = codesInList.map(c => `"${c}"`).join(',');
      const { error: delError } = await supabase
        .from('coupons')
        .delete()
        .not('code', 'in', `(${formattedCodes})`);
      if (delError) console.error('⚠️ [SUPABASE] Sync delete coupons error:', delError);
    } else {
      await supabase.from('coupons').delete().neq('code', 'placeholder_non_existent');
    }

    const { error } = await supabase.from('coupons').upsert(dbCoupons);
    if (error) throw error;
  } catch (error) {
    console.error('❌ [SUPABASE] Error saving coupons:', error);
    writeJSONFile(COUPONS_FILE, coupons);
  }
}

// -----------------------------------------------------
// CUSTOMERS DB OPERATIONS
// -----------------------------------------------------
const DEFAULT_CUSTOMERS: UserProfile[] = [
  {
    name: 'Pranit Shirole',
    phone: '+91 98765 43210',
    email: 'shirolepranit3112@gmail.com',
    savedAddresses: ['Flat 402, Shivneri Arcade, Pune - 411001'],
    loyaltyPoints: 120,
    referralCode: 'VEG50P',
    referredCount: 3,
  },
];

export async function getCustomers(): Promise<UserProfile[]> {
  if (!isSupabaseConfigured || !supabase) {
    return readJSONFile<UserProfile[]>(CUSTOMERS_FILE, DEFAULT_CUSTOMERS);
  }

  try {
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    if (!data || data.length === 0) {
      console.log('🌱 [SUPABASE] Customers table is empty. Auto-seeding default customer...');
      await saveCustomers(DEFAULT_CUSTOMERS);
      return DEFAULT_CUSTOMERS;
    }

    return data.map(fromDbCustomer);
  } catch (error) {
    console.error('❌ [SUPABASE] Error fetching customers:', error);
    return readJSONFile<UserProfile[]>(CUSTOMERS_FILE, DEFAULT_CUSTOMERS);
  }
}

export async function saveCustomers(customers: UserProfile[]): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    writeJSONFile(CUSTOMERS_FILE, customers);
    return;
  }

  try {
    const dbCustomers = customers.map(toDbCustomer);

    // Sync deletion
    const emailsInList = customers.map((c) => c.email.toLowerCase().trim());
    if (emailsInList.length > 0) {
      const formattedEmails = emailsInList.map(e => `"${e}"`).join(',');
      const { error: delError } = await supabase
        .from('customers')
        .delete()
        .not('email', 'in', `(${formattedEmails})`);
      if (delError) console.error('⚠️ [SUPABASE] Sync delete customers error:', delError);
    } else {
      await supabase.from('customers').delete().neq('email', 'placeholder_non_existent');
    }

    const { error } = await supabase.from('customers').upsert(dbCustomers);
    if (error) throw error;
  } catch (error) {
    console.error('❌ [SUPABASE] Error saving customers:', error);
    writeJSONFile(CUSTOMERS_FILE, customers);
  }
}

// -----------------------------------------------------
// ORDERS DB OPERATIONS
// -----------------------------------------------------
const DEFAULT_ORDERS: Order[] = [
  {
    id: 'ORD-88219',
    userEmail: 'shirolepranit3112@gmail.com',
    items: [
      { productId: 'p1', name: 'Fresh Spinach (Palak)', quantity: 2, unit: '250g', price: 24 },
      { productId: 'p3', name: 'Organic Carrots (Gajar)', quantity: 1, unit: '1kg', price: 64 },
      { productId: 'p5', name: 'Red Onions (Kanda)', quantity: 1, unit: '1kg', price: 29 },
    ],
    subtotal: 141,
    deliveryCharge: 20,
    discount: 20,
    total: 141,
    status: 'delivered',
    timestamp: '2026-07-02T14:30:00-07:00',
    deliverySlot: '04:00 PM - 06:00 PM',
    address: { lat: 18.5204, lng: 73.8567, text: 'Flat 402, Shivneri Arcade, Pune - 411001' },
    paymentMethod: 'upi',
    estimatedDeliveryTime: '30 mins',
    deliveryPartner: {
      name: 'Sanjay Patil',
      phone: '+91 99887 76655',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    },
  },
];

export async function getOrders(): Promise<Order[]> {
  if (!isSupabaseConfigured || !supabase) {
    return readJSONFile<Order[]>(ORDERS_FILE, DEFAULT_ORDERS);
  }

  try {
    // 1. Fetch all orders
    const { data: dbOrders, error: ordersError } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (ordersError) throw ordersError;

    // 2. Fetch all order items
    const { data: dbItems, error: itemsError } = await supabase
      .from('order_items')
      .select('*');

    if (itemsError) throw itemsError;

    if (!dbOrders || dbOrders.length === 0) {
      console.log('🌱 [SUPABASE] Orders table is empty. Auto-seeding default order...');
      await saveOrders(DEFAULT_ORDERS);
      return DEFAULT_ORDERS;
    }

    // 3. Map orders and items together
    return dbOrders.map((ordRow) => {
      const items = dbItems ? dbItems.filter((item) => item.order_id === ordRow.id) : [];
      return fromDbOrder(ordRow, items);
    });
  } catch (error) {
    console.error('❌ [SUPABASE] Error fetching orders:', error);
    return readJSONFile<Order[]>(ORDERS_FILE, DEFAULT_ORDERS);
  }
}

export async function saveOrders(orders: Order[]): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    writeJSONFile(ORDERS_FILE, orders);
    return;
  }

  try {
    // Sync deletion of orders
    const idsInList = orders.map((o) => o.id);
    if (idsInList.length > 0) {
      const formattedIds = idsInList.map(id => `"${id}"`).join(',');
      const { error: delError } = await supabase
        .from('orders')
        .delete()
        .not('id', 'in', `(${formattedIds})`);
      if (delError) console.error('⚠️ [SUPABASE] Sync delete orders error:', delError);
    } else {
      await supabase.from('orders').delete().neq('id', 'placeholder_non_existent');
    }

    // Process each order individually to insert items
    for (const order of orders) {
      // Upsert order header
      const { error: orderError } = await supabase.from('orders').upsert(toDbOrder(order));
      if (orderError) throw orderError;

      // Sync order items - Delete existing ones
      const { error: itemDelError } = await supabase
        .from('order_items')
        .delete()
        .eq('order_id', order.id);
      if (itemDelError) throw itemDelError;

      // Insert new order items
      if (order.items && order.items.length > 0) {
        const orderItemsRows = order.items.map((item) => ({
          order_id: order.id,
          product_id: item.productId,
          name: item.name,
          quantity: item.quantity,
          unit: item.unit,
          price: item.price
        }));

        const { error: itemsInsError } = await supabase.from('order_items').insert(orderItemsRows);
        if (itemsInsError) throw itemsInsError;
      }
    }
  } catch (error) {
    console.error('❌ [SUPABASE] Error saving orders:', error);
    writeJSONFile(ORDERS_FILE, orders);
  }
}
