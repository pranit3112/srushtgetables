-- ====================================================================
-- SUPABASE POSTGRESQL SCHEMA FOR FRESH VEGGIES STORE
-- ====================================================================

-- Enable UUID extension if needed
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS categories (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    name_hindi TEXT,
    name_marathi TEXT,
    image TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    name_hindi TEXT,
    name_marathi TEXT,
    category TEXT NOT NULL,
    price NUMERIC NOT NULL,
    discount_price NUMERIC,
    unit TEXT NOT NULL,
    available_units TEXT[] DEFAULT '{}'::text[],
    stock INTEGER NOT NULL DEFAULT 0,
    image TEXT,
    images TEXT[] DEFAULT '{}'::text[],
    description TEXT,
    description_hindi TEXT,
    description_marathi TEXT,
    nutrition JSONB DEFAULT '{"calories": "30 kcal", "protein": "1.2g", "carbs": "6g", "fiber": "1.5g"}'::jsonb,
    storage_info TEXT,
    storage_hindi TEXT,
    storage_marathi TEXT,
    rating NUMERIC DEFAULT 4.5,
    reviews JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. COUPONS TABLE
CREATE TABLE IF NOT EXISTS coupons (
    code TEXT PRIMARY KEY,
    discount_type TEXT NOT NULL, -- 'percent' or 'flat'
    value NUMERIC NOT NULL,
    min_order NUMERIC NOT NULL DEFAULT 0,
    description TEXT,
    description_hindi TEXT,
    description_marathi TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. CUSTOMERS TABLE
CREATE TABLE IF NOT EXISTS customers (
    email TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT,
    saved_addresses TEXT[] DEFAULT '{}'::text[],
    loyalty_points INTEGER DEFAULT 50, -- 50 point signup bonus
    referral_code TEXT UNIQUE,
    referred_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. ORDERS TABLE
CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    user_email TEXT NOT NULL,
    subtotal NUMERIC NOT NULL,
    delivery_charge NUMERIC NOT NULL,
    discount NUMERIC NOT NULL DEFAULT 0,
    total NUMERIC NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending', -- pending, accepted, received, packed, out_for_delivery, delivered, cancelled
    timestamp TIMESTAMPTZ DEFAULT NOW(),
    delivery_slot TEXT,
    address_text TEXT NOT NULL,
    address_lat NUMERIC,
    address_lng NUMERIC,
    payment_method TEXT NOT NULL, -- upi, card, netbanking, cod
    estimated_delivery_time TEXT DEFAULT '35 mins',
    delivery_partner JSONB DEFAULT '{"name": "Ramesh Sawant", "phone": "+91 98334 12345", "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. ORDER ITEMS TABLE
CREATE TABLE IF NOT EXISTS order_items (
    id BIGSERIAL PRIMARY KEY,
    order_id TEXT REFERENCES orders(id) ON DELETE CASCADE,
    product_id TEXT,
    name TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    unit TEXT NOT NULL,
    price NUMERIC NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for faster lookup queries
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_orders_user_email ON orders(user_email);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);

-- ====================================================================
-- SEED DATA (Categories & Default Customer)
-- ====================================================================

-- Seed Categories
INSERT INTO categories (id, name, name_hindi, name_marathi, image) VALUES
('vegetables', 'Vegetables', 'सब्जियां', 'भाज्या', 'https://images.unsplash.com/photo-1595855759920-86582396756a?w=600')
ON CONFLICT (id) DO NOTHING;

-- Seed Default Customer
INSERT INTO customers (email, name, phone, saved_addresses, loyalty_points, referral_code, referred_count) VALUES
('shirolepranit3112@gmail.com', 'Pranit Shirole', '+91 98765 43210', ARRAY['Flat 402, Shivneri Arcade, Pune - 411001'], 120, 'VEG50P', 3)
ON CONFLICT (email) DO NOTHING;
