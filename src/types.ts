export interface ProductReview {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ProductNutrition {
  calories: string;
  protein: string;
  carbs: string;
  fiber: string;
  vitamins?: string;
}

export interface Product {
  id: string;
  name: string;
  nameHindi: string;
  nameMarathi: string;
  category: 'leafy' | 'root' | 'fruits' | 'herbs' | 'organic' | 'seasonal';
  price: number; // Price for the default unit
  discountPrice?: number; // Discounted price if applicable
  unit: string; // Default unit, e.g. "500g", "1kg"
  availableUnits: string[]; // Options: ["250g", "500g", "1kg"]
  stock: number;
  image: string; // Main image
  images: string[]; // Slideshow images
  description: string;
  descriptionHindi: string;
  descriptionMarathi: string;
  nutrition: ProductNutrition;
  storage: string;
  storageHindi: string;
  storageMarathi: string;
  rating: number;
  reviews: ProductReview[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedUnit: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  unit: string;
  price: number;
}

export type OrderStatus = 'pending' | 'accepted' | 'received' | 'packed' | 'out_for_delivery' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  userEmail?: string;
  items: OrderItem[];
  subtotal: number;
  deliveryCharge: number;
  discount: number;
  total: number;
  status: OrderStatus;
  timestamp: string;
  deliverySlot: string;
  address: {
    lat: number;
    lng: number;
    text: string;
  };
  paymentMethod: 'upi' | 'card' | 'netbanking' | 'cod';
  estimatedDeliveryTime: string;
  deliveryPartner?: {
    name: string;
    phone: string;
    avatar: string;
  };
}

export interface Coupon {
  code: string;
  discountType: 'percent' | 'fixed';
  value: number;
  minOrder: number;
  description: string;
  descriptionHindi: string;
  descriptionMarathi: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
  savedAddresses: string[];
  loyaltyPoints: number;
  referralCode: string;
  referredCount: number;
}
