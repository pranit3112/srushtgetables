import React, { useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ProductDetailsModal } from './components/ProductDetailsModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutView } from './components/CheckoutView';
import { DashboardView } from './components/DashboardView';
import { AdminDashboardView } from './components/AdminDashboardView';
import { OrderTrackingView } from './components/OrderTrackingView';
import { Footer } from './components/Footer';
import { MapPin, ShieldAlert, Star, MessageSquare } from 'lucide-react';

function MainAppContent() {
  const {
    language,
    products,
    searchQuery,
    selectedCategory,
    activeScreen,
    setScreen,
    selectedProduct,
    setSelectedProduct,
    t,
  } = useStore();

  const [cartOpen, setCartOpen] = useState(false);

  // Filter products based on category and search query
  const filteredProducts = products.filter((p) => {
    // 1. Category Filter
    if (selectedCategory && p.category !== selectedCategory) {
      return false;
    }
    // 2. Search query filter (checks English, Hindi, and Marathi names)
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      const matchEn = p.name.toLowerCase().includes(q);
      const matchHi = p.nameHindi.toLowerCase().includes(q);
      const matchMr = p.nameMarathi.toLowerCase().includes(q);
      return matchEn || matchHi || matchMr;
    }
    return true;
  });

  // Delivery spots lists
  const deliveryZones = [
    'Shivajinagar',
    'Kothrud',
    'Kalyaninagar',
    'Viman Nagar',
    'Aundh',
    'Baner',
    'Pashan',
    'Erandwane',
    'Sadashiv Peth',
  ];

  const testimonials = [
    {
      name: 'Chef Milind Patil',
      role: 'Shivneri Fine Dine Restaurant, Pune',
      comment:
        'The best greens in Pune! Sourcing directly from their farm nodes ensures our restaurant kitchen stays highly nutritious and chemical-free.',
      avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=120&auto=format&fit=crop&q=80',
      rating: 5,
    },
    {
      name: 'Sneha Shinde',
      role: 'Working Professional & Mother',
      comment:
        'Saves me so much time. Washing leafy greens used to be extremely tedious, but their ozone-washed fresh spinach is completely ready to cook!',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80',
      rating: 5,
    },
    {
      name: 'Shrikant Joshi',
      role: 'Kothrud resident',
      comment:
        'We save ₹200 weekly on organic veggies using their bulk deals. Same-day delivery under 2 hours is highly reliable!',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between bg-zinc-50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-100 selection:bg-emerald-200 transition-colors duration-200">
      {/* Navigation Sticky Bar */}
      <Header onOpenCart={() => setCartOpen(true)} />

      {/* Main Core View Area */}
      <main className="flex-1 pb-16">
        {activeScreen === 'home' && (
          <div className="space-y-12">
            {/* Visual Promos & Headline Hero */}
            <Hero />

            {/* Catalog list section */}
            <section className="max-w-7xl mx-auto px-4">
              <div className="flex flex-col sm:flex-row justify-between items-baseline gap-2 mb-6 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <div>
                  <h3 className="text-xl font-extrabold text-zinc-950 dark:text-white tracking-tight font-sans">
                    {selectedCategory
                      ? t(selectedCategory)
                      : language === 'mr'
                      ? 'ताजा शेती उत्पादन'
                      : language === 'hi'
                      ? 'ताजा कृषि उत्पाद'
                      : 'Our Fresh Harvest Catalog'}
                  </h3>
                  <p className="text-xs text-zinc-400 font-mono mt-0.5 uppercase tracking-wider">
                    {filteredProducts.length} items available in Pune Area
                  </p>
                </div>
                {searchQuery && (
                  <span className="text-xs text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full font-sans">
                    Showing results for "{searchQuery}"
                  </span>
                )}
              </div>

              {filteredProducts.length === 0 ? (
                <div className="text-center py-12 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-850 rounded-3xl p-8 max-w-md mx-auto shadow-xs">
                  <span className="text-5xl">🥦</span>
                  <h4 className="font-extrabold text-sm text-zinc-800 dark:text-zinc-200 mt-4">
                    No Fresh Vegetables Found
                  </h4>
                  <p className="text-xs text-zinc-400 mt-1 font-sans">
                    Try altering your search keywords or select a different category ribbon filter above!
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {filteredProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </section>

            {/* Why Choose Us & Delivery coverage */}
            <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-zinc-100 dark:border-zinc-800 pt-12">
              {/* Delivery Zones */}
              <div className="md:col-span-4 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl p-6 shadow-xs flex flex-col justify-between">
                <div>
                  <h3 className="text-xs font-black uppercase text-emerald-800 dark:text-emerald-400 font-mono tracking-wider mb-2 flex items-center space-x-1.5">
                    <MapPin size={16} />
                    <span>Active Delivery Zones</span>
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 font-sans leading-relaxed">
                    We harvest at dawn and deliver within 2 hours across our active local neighborhoods in Pune:
                  </p>
                  <div className="grid grid-cols-2 gap-2 mt-4 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    {deliveryZones.map((zone) => (
                      <span
                        key={zone}
                        className="flex items-center space-x-1.5 bg-zinc-50 dark:bg-zinc-850 p-2 rounded-xl border border-zinc-100 dark:border-zinc-800/80"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        <span>{zone}</span>
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-4 bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 p-3 rounded-2xl text-[10px] text-zinc-500 leading-tight">
                  📌 Live outside our coverage? Shoot us a WhatsApp to expand our logistics node to your society!
                </div>
              </div>

              {/* Verified testimonial slider */}
              <div className="md:col-span-8 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl p-6 shadow-xs space-y-6">
                <h3 className="text-xs font-black uppercase text-zinc-500 font-mono tracking-wider">
                  ⭐ What Local Families & Kitchens Say
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {testimonials.map((test, idx) => (
                    <div
                      key={idx}
                      className="bg-zinc-50/50 dark:bg-zinc-850/40 border border-zinc-100 dark:border-zinc-800 p-4 rounded-2xl flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center space-x-0.5 mb-2">
                          {[...Array(test.rating)].map((_, i) => (
                            <Star
                              key={i}
                              size={10}
                              fill="#eab308"
                              className="text-yellow-500"
                            />
                          ))}
                        </div>
                        <p className="text-[11px] text-zinc-600 dark:text-zinc-400 font-sans italic leading-relaxed">
                          "{test.comment}"
                        </p>
                      </div>
                      <div className="flex items-center space-x-2 pt-4 mt-4 border-t border-zinc-200 dark:border-zinc-800">
                        <img
                          src={test.avatar}
                          alt=""
                          className="w-7 h-7 rounded-full object-cover"
                        />
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold text-zinc-800 dark:text-zinc-200 truncate leading-none">
                            {test.name}
                          </p>
                          <span className="text-[8px] text-zinc-400 block truncate mt-0.5 leading-none">
                            {test.role}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {activeScreen === 'checkout' && <CheckoutView />}
        {activeScreen === 'dashboard' && <DashboardView />}
        {activeScreen === 'admin' && <AdminDashboardView />}
        {activeScreen === 'tracking' && <OrderTrackingView />}
      </main>

      {/* FAQs and Policies footer */}
      <Footer />

      {/* Floating WhatsApp Quick Support Widget */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] hover:bg-[#128C7E] text-white p-3.5 rounded-full shadow-lg hover:scale-115 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
        title="Direct WhatsApp Helpline"
      >
        <MessageSquare size={24} fill="white" />
      </a>

      {/* Dynamic Popups Drawers */}
      {selectedProduct && (
        <ProductDetailsModal onClose={() => setSelectedProduct(null)} />
      )}

      {cartOpen && <CartDrawer onClose={() => setCartOpen(false)} />}
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <MainAppContent />
    </StoreProvider>
  );
}
