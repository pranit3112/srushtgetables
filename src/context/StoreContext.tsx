import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Order, Coupon, UserProfile, OrderStatus, ProductReview } from '../types';
import { TRANSLATIONS, Language } from '../data/translations';

interface StoreContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  products: Product[];
  coupons: Coupon[];
  cart: CartItem[];
  wishlist: string[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string | null;
  setSelectedCategory: (category: string | null) => void;
  activeScreen: 'home' | 'checkout' | 'dashboard' | 'admin' | 'tracking';
  setScreen: (screen: 'home' | 'checkout' | 'dashboard' | 'admin' | 'tracking') => void;
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  userProfile: UserProfile;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  customerAccounts: UserProfile[];
  currentUserEmail: string | null;
  loginUser: (email: string) => Promise<boolean>;
  signupUser: (name: string, email: string, phone: string) => Promise<void>;
  logoutUser: () => void;
  currentCoupon: Coupon | null;
  applyCouponCode: (code: string) => string | null; // returns error message if invalid, null if success
  removeCoupon: () => void;
  orders: Order[];
  activeTrackingOrder: Order | null;
  setActiveTrackingOrder: (order: Order | null) => void;
  addToCart: (product: Product, unit: string, quantity: number) => void;
  updateCartQty: (productId: string, unit: string, quantity: number) => void;
  removeFromCart: (productId: string, unit: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  checkoutOrder: (
    addressText: string,
    deliverySlot: string,
    paymentMethod: 'upi' | 'card' | 'netbanking' | 'cod',
    locationCoords: { lat: number; lng: number }
  ) => Promise<Order>;
  addReview: (productId: string, review: Omit<ProductReview, 'id' | 'date'>) => void;
  
  // Admin Methods
  updateProductStock: (productId: string, newStock: number) => Promise<void>;
  updateProductPrice: (productId: string, price: number, discountPrice?: number) => Promise<void>;
  addOrUpdateProduct: (product: Product) => Promise<void>;
  deleteProduct: (productId: string) => Promise<void>;
  addCoupon: (coupon: Coupon) => Promise<void>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
  
  // Translation Helper
  t: (key: string) => string;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem('fvs_lang') as Language) || 'en';
  });

  const [theme, setThemeState] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('fvs_theme') as 'light' | 'dark') || 'light';
  });

  const [products, setProducts] = useState<Product[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [customerAccounts, setCustomerAccounts] = useState<UserProfile[]>([]);

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('fvs_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('fvs_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [activeScreen, setScreen] = useState<'home' | 'checkout' | 'dashboard' | 'admin' | 'tracking'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [currentUserEmail, setCurrentUserEmail] = useState<string | null>(() => {
    return localStorage.getItem('fvs_current_email') || 'shirolepranit3112@gmail.com';
  });

  // Fetch initial database data from full-stack backend
  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const prodRes = await fetch('/api/products');
        if (prodRes.ok) setProducts(await prodRes.json());

        const couponRes = await fetch('/api/coupons');
        if (couponRes.ok) setCoupons(await couponRes.json());

        const orderRes = await fetch('/api/orders');
        if (orderRes.ok) setOrders(await orderRes.json());

        const customerRes = await fetch('/api/customers');
        if (customerRes.ok) setCustomerAccounts(await customerRes.json());
      } catch (error) {
        console.error('Failed to fetch data from database:', error);
      }
    };
    fetchAllData();
  }, []);

  const userProfile = customerAccounts.find(
    (acc) => acc.email.toLowerCase() === currentUserEmail?.toLowerCase()
  ) || {
    name: 'Guest Customer',
    phone: '',
    email: '',
    savedAddresses: [],
    loyaltyPoints: 0,
    referralCode: 'GUEST10',
    referredCount: 0,
  };

  const [currentCoupon, setCurrentCoupon] = useState<Coupon | null>(null);

  const [activeTrackingOrder, setActiveTrackingOrder] = useState<Order | null>(() => {
    const saved = localStorage.getItem('fvs_active_tracking');
    return saved ? JSON.parse(saved) : null;
  });

  // Save transient client-only states to local storage
  useEffect(() => {
    localStorage.setItem('fvs_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('fvs_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (currentUserEmail) {
      localStorage.setItem('fvs_current_email', currentUserEmail);
    } else {
      localStorage.removeItem('fvs_current_email');
    }
  }, [currentUserEmail]);

  useEffect(() => {
    localStorage.setItem('fvs_active_tracking', JSON.stringify(activeTrackingOrder));
  }, [activeTrackingOrder]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('fvs_lang', lang);
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setThemeState(nextTheme);
    localStorage.setItem('fvs_theme', nextTheme);
  };

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Translation function
  const t = (key: string): string => {
    const dict = TRANSLATIONS[key];
    if (!dict) return key;
    return dict[language] || dict['en'] || key;
  };

  // Cart operations
  const addToCart = (product: Product, unit: string, quantity: number) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex((item) => item.product.id === product.id && item.selectedUnit === unit);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      }
      return [...prev, { product, quantity, selectedUnit: unit }];
    });
  };

  const updateCartQty = (productId: string, unit: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, unit);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId && item.selectedUnit === unit ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (productId: string, unit: string) => {
    setCart((prev) => prev.filter((item) => !(item.product.id === productId && item.selectedUnit === unit)));
  };

  const clearCart = () => {
    setCart([]);
    setCurrentCoupon(null);
  };

  // Wishlist toggle
  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]));
  };

  // Coupon handling
  const applyCouponCode = (code: string): string | null => {
    const coupon = coupons.find((c) => c.code.toUpperCase() === code.trim().toUpperCase());
    if (!coupon) {
      return 'Invalid coupon code!';
    }
    const subtotal = cart.reduce((acc, item) => {
      const price = item.product.discountPrice || item.product.price;
      const ratio = parseUnitRatio(item.selectedUnit, item.product.unit);
      return acc + price * ratio * item.quantity;
    }, 0);

    if (subtotal < coupon.minOrder) {
      return `Minimum order of ₹${coupon.minOrder} required for this coupon!`;
    }

    setCurrentCoupon(coupon);
    return null; // Success
  };

  const removeCoupon = () => {
    setCurrentCoupon(null);
  };

  const parseUnitRatio = (selected: string, base: string): number => {
    if (selected === base) return 1;
    
    const getGrams = (u: string) => {
      const match = u.toLowerCase().match(/^(\d+(?:\.\d+)?)\s*(g|kg|dozen|unit|half dozen)$/);
      if (!match) return 500;
      const val = parseFloat(match[1]);
      const unitType = match[2];
      if (unitType === 'kg') return val * 1000;
      if (unitType === 'g') return val;
      if (unitType === 'dozen') return val * 12;
      if (unitType === 'half dozen') return val * 6;
      return val; // units
    };

    const selGrams = getGrams(selected);
    const baseGrams = getGrams(base);
    return selGrams / baseGrams;
  };

  // Checkout order
  const checkoutOrder = async (
    addressText: string,
    deliverySlot: string,
    paymentMethod: 'upi' | 'card' | 'netbanking' | 'cod',
    locationCoords: { lat: number; lng: number }
  ): Promise<Order> => {
    const subtotal = cart.reduce((acc, item) => {
      const price = item.product.discountPrice || item.product.price;
      const ratio = parseUnitRatio(item.selectedUnit, item.product.unit);
      return acc + price * ratio * item.quantity;
    }, 0);

    const deliveryCharge = subtotal >= 200 ? 0 : 25;
    let discount = 0;
    if (currentCoupon) {
      if (currentCoupon.discountType === 'percent') {
        discount = Math.round((subtotal * currentCoupon.value) / 100);
      } else {
        discount = currentCoupon.value;
      }
    }

    const total = subtotal + deliveryCharge - discount;

    const orderItems = cart.map((item) => {
      const basePrice = item.product.discountPrice || item.product.price;
      const ratio = parseUnitRatio(item.selectedUnit, item.product.unit);
      return {
        productId: item.product.id,
        name: item.product.name,
        quantity: item.quantity,
        unit: item.selectedUnit,
        price: Math.round(basePrice * ratio),
      };
    });

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userEmail: currentUserEmail || '',
          items: orderItems,
          subtotal,
          deliveryCharge,
          discount,
          total,
          deliverySlot,
          address: {
            lat: locationCoords.lat,
            lng: locationCoords.lng,
            text: addressText,
          },
          paymentMethod,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to place order');
      }

      const newOrder = await res.json();

      // Update local orders list & tracking
      setOrders((prev) => [newOrder, ...prev]);
      setActiveTrackingOrder(newOrder);

      // Refetch products to get updated stock levels and refetch customers to get updated addresses/points
      const resProds = await fetch('/api/products');
      if (resProds.ok) {
        setProducts(await resProds.json());
      }
      const resCusts = await fetch('/api/customers');
      if (resCusts.ok) {
        setCustomerAccounts(await resCusts.json());
      }

      // Clear cart
      clearCart();

      return newOrder;
    } catch (error) {
      console.error('Failed to checkout:', error);
      throw error;
    }
  };

  // Simulated live tracking automatic status sync
  useEffect(() => {
    if (!activeTrackingOrder) return;
    if (activeTrackingOrder.status === 'delivered' || activeTrackingOrder.status === 'cancelled') return;

    const timer = setTimeout(async () => {
      let nextStatus: OrderStatus = 'pending';
      if (activeTrackingOrder.status === 'pending') {
        nextStatus = 'accepted';
      } else if (activeTrackingOrder.status === 'accepted') {
        nextStatus = 'packed';
      } else if (activeTrackingOrder.status === 'packed') {
        nextStatus = 'out_for_delivery';
      } else if (activeTrackingOrder.status === 'out_for_delivery') {
        nextStatus = 'delivered';
      }

      try {
        const res = await fetch(`/api/orders/${activeTrackingOrder.id}/status`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: nextStatus }),
        });

        if (res.ok) {
          const updated = await res.json();
          setActiveTrackingOrder(updated);
          setOrders((prev) => prev.map((o) => (o.id === activeTrackingOrder.id ? updated : o)));
        }
      } catch (error) {
        console.error('Failed to update live tracking status:', error);
      }
    }, 45000); // 45 seconds per stage for faster demo simulation

    return () => clearTimeout(timer);
  }, [activeTrackingOrder]);

  // Product reviews
  const addReview = (productId: string, review: Omit<ProductReview, 'id' | 'date'>) => {
    const newReview: ProductReview = {
      ...review,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
    };

    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const updatedReviews = [newReview, ...p.reviews];
          const averageRating = parseFloat(
            (updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length).toFixed(1)
          );
          return {
            ...p,
            reviews: updatedReviews,
            rating: averageRating,
          };
        }
        return p;
      })
    );
  };

  // Admin Methods
  const updateProductStock = async (productId: string, newStock: number) => {
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stock: newStock }),
      });
      if (res.ok) {
        const updated = await res.json();
        setProducts((prev) => prev.map((p) => (p.id === productId ? updated : p)));
      }
    } catch (error) {
      console.error('Failed to update product stock:', error);
    }
  };

  const updateProductPrice = async (productId: string, price: number, discountPrice?: number) => {
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ price, discountPrice }),
      });
      if (res.ok) {
        const updated = await res.json();
        setProducts((prev) => prev.map((p) => (p.id === productId ? updated : p)));
      }
    } catch (error) {
      console.error('Failed to update product price:', error);
    }
  };

  const addOrUpdateProduct = async (product: Product) => {
    try {
      const isNew = !products.some((p) => p.id === product.id);
      let res;
      if (isNew) {
        res = await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(product),
        });
      } else {
        res = await fetch(`/api/products/${product.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(product),
        });
      }
      if (res.ok) {
        const saved = await res.json();
        setProducts((prev) => {
          const idx = prev.findIndex((p) => p.id === saved.id);
          if (idx > -1) {
            const updated = [...prev];
            updated[idx] = saved;
            return updated;
          }
          return [saved, ...prev];
        });
      }
    } catch (error) {
      console.error('Failed to save product:', error);
    }
  };

  const deleteProduct = async (productId: string) => {
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== productId));
      } else {
        const err = await res.json();
        throw new Error(err.error || 'Failed to delete product');
      }
    } catch (error) {
      console.error('Failed to delete product:', error);
      throw error;
    }
  };

  const addCoupon = async (coupon: Coupon) => {
    try {
      const res = await fetch('/api/coupons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(coupon),
      });
      if (res.ok) {
        const saved = await res.json();
        setCoupons((prev) => [saved, ...prev]);
      }
    } catch (error) {
      console.error('Failed to add coupon:', error);
    }
  };

  const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
    try {
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        const updated = await res.json();
        setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
        if (activeTrackingOrder && activeTrackingOrder.id === orderId) {
          setActiveTrackingOrder(updated);
        }
      }
    } catch (error) {
      console.error('Failed to update order status:', error);
    }
  };

  const loginUser = async (email: string): Promise<boolean> => {
    try {
      const res = await fetch('/api/customers/login-or-signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        const customer = await res.json();
        setCustomerAccounts((prev) => {
          const exists = prev.some((c) => c.email.toLowerCase() === customer.email.toLowerCase());
          if (exists) {
            return prev.map((c) => (c.email.toLowerCase() === customer.email.toLowerCase() ? customer : c));
          }
          return [...prev, customer];
        });
        setCurrentUserEmail(customer.email);
        localStorage.setItem('fvs_current_email', customer.email);
        setActiveTrackingOrder(null);
        return true;
      }
    } catch (error) {
      console.error('Failed to login:', error);
    }
    return false;
  };

  const signupUser = async (name: string, email: string, phone: string) => {
    try {
      const res = await fetch('/api/customers/login-or-signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone }),
      });

      if (res.ok) {
        const customer = await res.json();
        setCustomerAccounts((prev) => {
          const exists = prev.some((c) => c.email.toLowerCase() === customer.email.toLowerCase());
          if (exists) {
            return prev.map((c) => (c.email.toLowerCase() === customer.email.toLowerCase() ? customer : c));
          }
          return [...prev, customer];
        });
        setCurrentUserEmail(customer.email);
        localStorage.setItem('fvs_current_email', customer.email);
        setActiveTrackingOrder(null);
      }
    } catch (error) {
      console.error('Failed to signup:', error);
    }
  };

  const updateUserProfile = async (profile: Partial<UserProfile>) => {
    if (!currentUserEmail) return;
    try {
      const res = await fetch(`/api/customers/${currentUserEmail}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      });
      if (res.ok) {
        const updated = await res.json();
        setCustomerAccounts((prev) =>
          prev.map((c) => (c.email.toLowerCase() === currentUserEmail.toLowerCase() ? updated : c))
        );
      }
    } catch (error) {
      console.error('Failed to update user profile:', error);
    }
  };

  const logoutUser = () => {
    setCurrentUserEmail(null);
    localStorage.removeItem('fvs_current_email');
    setActiveTrackingOrder(null);
    setScreen('home');
  };

  return (
    <StoreContext.Provider
      value={{
        language,
        setLanguage,
        theme,
        toggleTheme,
        products,
        coupons,
        cart,
        wishlist,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        activeScreen,
        setScreen,
        selectedProduct,
        setSelectedProduct,
        userProfile,
        updateUserProfile,
        customerAccounts,
        currentUserEmail,
        loginUser,
        signupUser,
        logoutUser,
        currentCoupon,
        applyCouponCode,
        removeCoupon,
        orders,
        activeTrackingOrder,
        setActiveTrackingOrder,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        checkoutOrder,
        addReview,
        updateProductStock,
        updateProductPrice,
        addOrUpdateProduct,
        deleteProduct,
        addCoupon,
        updateOrderStatus,
        t,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
