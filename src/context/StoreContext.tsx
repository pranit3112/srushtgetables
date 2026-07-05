import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Order, Coupon, UserProfile, OrderStatus, ProductReview } from '../types';
import { SEED_PRODUCTS, SEED_COUPONS } from '../data/products';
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
  loginUser: (email: string) => boolean;
  signupUser: (name: string, email: string, phone: string) => void;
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
  ) => Order;
  addReview: (productId: string, review: Omit<ProductReview, 'id' | 'date'>) => void;
  
  // Admin Methods
  updateProductStock: (productId: string, newStock: number) => void;
  updateProductPrice: (productId: string, price: number, discountPrice?: number) => void;
  addOrUpdateProduct: (product: Product) => void;
  addCoupon: (coupon: Coupon) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  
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

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('fvs_products');
    return saved ? JSON.parse(saved) : SEED_PRODUCTS;
  });

  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    const saved = localStorage.getItem('fvs_coupons');
    return saved ? JSON.parse(saved) : SEED_COUPONS;
  });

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

  const [customerAccounts, setCustomerAccounts] = useState<UserProfile[]>(() => {
    const saved = localStorage.getItem('fvs_accounts');
    if (saved) return JSON.parse(saved);
    const defaultUser: UserProfile = {
      name: 'Pranit Shirole',
      phone: '+91 98765 43210',
      email: 'shirolepranit3112@gmail.com',
      savedAddresses: ['Flat 402, Shivneri Arcade, Pune - 411001'],
      loyaltyPoints: 120,
      referralCode: 'VEG50P',
      referredCount: 3,
    };
    return [defaultUser];
  });

  const [currentUserEmail, setCurrentUserEmail] = useState<string | null>(() => {
    return localStorage.getItem('fvs_current_email') || 'shirolepranit3112@gmail.com';
  });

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

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('fvs_orders');
    return saved
      ? JSON.parse(saved)
      : [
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
            status: 'delivered' as OrderStatus,
            timestamp: '2026-07-02T14:30:00-07:00',
            deliverySlot: '04:00 PM - 06:00 PM',
            address: { lat: 18.5204, lng: 73.8567, text: 'Flat 402, Shivneri Arcade, Pune - 411001' },
            paymentMethod: 'upi' as const,
            estimatedDeliveryTime: '30 mins',
            deliveryPartner: {
              name: 'Sanjay Patil',
              phone: '+91 99887 76655',
              avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
            },
          },
        ];
  });

  const [activeTrackingOrder, setActiveTrackingOrder] = useState<Order | null>(() => {
    const saved = localStorage.getItem('fvs_active_tracking');
    return saved ? JSON.parse(saved) : null;
  });

  // Save states to local storage
  useEffect(() => {
    localStorage.setItem('fvs_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('fvs_coupons', JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem('fvs_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('fvs_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('fvs_accounts', JSON.stringify(customerAccounts));
  }, [customerAccounts]);

  useEffect(() => {
    if (currentUserEmail) {
      localStorage.setItem('fvs_current_email', currentUserEmail);
    } else {
      localStorage.removeItem('fvs_current_email');
    }
  }, [currentUserEmail]);

  useEffect(() => {
    localStorage.setItem('fvs_orders', JSON.stringify(orders));
  }, [orders]);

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
      // Find item with same product ID and unit selection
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
      // Adjust price based on unit. Base price is for product.unit.
      // If product.unit is "500g" and selected is "1kg", double it. If selected is "250g", halve it.
      // Let's do a simple ratio multiplier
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
  const checkoutOrder = (
    addressText: string,
    deliverySlot: string,
    paymentMethod: 'upi' | 'card' | 'netbanking' | 'cod',
    locationCoords: { lat: number; lng: number }
  ): Order => {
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

    const newOrder: Order = {
      id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
      userEmail: currentUserEmail || '',
      items: cart.map((item) => {
        const basePrice = item.product.discountPrice || item.product.price;
        const ratio = parseUnitRatio(item.selectedUnit, item.product.unit);
        return {
          productId: item.product.id,
          name: item.product.name,
          quantity: item.quantity,
          unit: item.selectedUnit,
          price: Math.round(basePrice * ratio),
        };
      }),
      subtotal,
      deliveryCharge,
      discount,
      total,
      status: 'received' as OrderStatus,
      timestamp: new Date().toISOString(),
      deliverySlot,
      address: {
        lat: locationCoords.lat,
        lng: locationCoords.lng,
        text: addressText,
      },
      paymentMethod,
      estimatedDeliveryTime: '35 mins',
      deliveryPartner: {
        name: 'Ramesh Sawant',
        phone: '+91 98334 12345',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      },
    };

    // Deduct stock
    setProducts((prevProducts) =>
      prevProducts.map((p) => {
        const cartItem = cart.find((c) => c.product.id === p.id);
        if (cartItem) {
          const ratio = parseUnitRatio(cartItem.selectedUnit, p.unit);
          const rawQuantityDeducted = cartItem.quantity * ratio;
          // Approximate integer deduction
          const newStock = Math.max(0, p.stock - Math.ceil(rawQuantityDeducted));
          return { ...p, stock: newStock };
        }
        return p;
      })
    );

    // Save order
    setOrders((prev) => [newOrder, ...prev]);
    setActiveTrackingOrder(newOrder);

    // Update user profiles loyalty points (e.g., 10% of total as points)
    const pointsEarned = Math.round(total / 10);
    if (currentUserEmail) {
      setCustomerAccounts((prevAccounts) =>
        prevAccounts.map((acc) => {
          if (acc.email.toLowerCase() === currentUserEmail.toLowerCase()) {
            const addresses = [...acc.savedAddresses];
            if (!addresses.includes(addressText)) {
              addresses.push(addressText);
            }
            return {
              ...acc,
              savedAddresses: addresses,
              loyaltyPoints: acc.loyaltyPoints + pointsEarned,
            };
          }
          return acc;
        })
      );
    }

    // Clear cart
    clearCart();

    return newOrder;
  };

  // Simulated live tracking automatic update
  useEffect(() => {
    if (!activeTrackingOrder) return;
    if (activeTrackingOrder.status === 'delivered') return;

    const timer = setTimeout(() => {
      let nextStatus: OrderStatus = 'received';
      if (activeTrackingOrder.status === 'received') {
        nextStatus = 'packed';
      } else if (activeTrackingOrder.status === 'packed') {
        nextStatus = 'out_for_delivery';
      } else if (activeTrackingOrder.status === 'out_for_delivery') {
        nextStatus = 'delivered';
      }

      const updated = { ...activeTrackingOrder, status: nextStatus };
      setActiveTrackingOrder(updated);

      // Also update in main orders list
      setOrders((prev) => prev.map((o) => (o.id === activeTrackingOrder.id ? updated : o)));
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
  const updateProductStock = (productId: string, newStock: number) => {
    setProducts((prev) => prev.map((p) => (p.id === productId ? { ...p, stock: newStock } : p)));
  };

  const updateProductPrice = (productId: string, price: number, discountPrice?: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, price, discountPrice: discountPrice || undefined } : p))
    );
  };

  const addOrUpdateProduct = (product: Product) => {
    setProducts((prev) => {
      const idx = prev.findIndex((p) => p.id === product.id);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = product;
        return updated;
      }
      return [product, ...prev];
    });
  };

  const addCoupon = (coupon: Coupon) => {
    setCoupons((prev) => [coupon, ...prev]);
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    const updateOrder = (o: Order) => ({ ...o, status });
    
    setOrders((prev) => prev.map((o) => (o.id === orderId ? updateOrder(o) : o)));
    
    if (activeTrackingOrder && activeTrackingOrder.id === orderId) {
      setActiveTrackingOrder((prev) => (prev ? updateOrder(prev) : null));
    }
  };

  const updateUserProfile = (profile: Partial<UserProfile>) => {
    if (!currentUserEmail) return;
    setCustomerAccounts((prevAccounts) =>
      prevAccounts.map((acc) =>
        acc.email.toLowerCase() === currentUserEmail.toLowerCase() ? { ...acc, ...profile } : acc
      )
    );
  };

  const loginUser = (email: string): boolean => {
    const existing = customerAccounts.find((acc) => acc.email.toLowerCase() === email.trim().toLowerCase());
    if (existing) {
      setCurrentUserEmail(existing.email);
      localStorage.setItem('fvs_current_email', existing.email);
      setActiveTrackingOrder(null);
      return true;
    }
    return false;
  };

  const signupUser = (name: string, email: string, phone: string) => {
    const formattedEmail = email.trim();
    const existing = customerAccounts.find((acc) => acc.email.toLowerCase() === formattedEmail.toLowerCase());
    if (existing) {
      setCurrentUserEmail(existing.email);
      localStorage.setItem('fvs_current_email', existing.email);
      setActiveTrackingOrder(null);
      return;
    }

    const newAccount: UserProfile = {
      name: name.trim(),
      email: formattedEmail,
      phone: phone.trim() || '+91 98765 43210',
      savedAddresses: [],
      loyaltyPoints: 50, // 50 sign-up bonus loyalty points!
      referralCode: `VEG${Math.floor(100 + Math.random() * 900)}${name.substring(0, 2).replace(/[^a-zA-Z]/g, 'X').toUpperCase()}`,
      referredCount: 0,
    };

    setCustomerAccounts((prev) => [...prev, newAccount]);
    setCurrentUserEmail(newAccount.email);
    localStorage.setItem('fvs_current_email', newAccount.email);
    setActiveTrackingOrder(null);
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
