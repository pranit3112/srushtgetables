import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ShoppingCart, Heart, User, ShieldCheck, Sun, Moon, Search, MapPin, Globe, Menu, X, Truck, LogOut } from 'lucide-react';
import { AuthModal } from './AuthModal';

interface HeaderProps {
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenCart }) => {
  const {
    language,
    setLanguage,
    theme,
    toggleTheme,
    cart,
    wishlist,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    activeScreen,
    setScreen,
    userProfile,
    activeTrackingOrder,
    currentUserEmail,
    logoutUser,
    t,
  } = useStore();

  const [showLangMenu, setShowLangMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const categoriesList = [
    { id: 'leafy', label: t('leafy') },
    { id: 'root', label: t('root') },
    { id: 'fruits', label: t('fruits') },
    { id: 'herbs', label: t('herbs') },
    { id: 'organic', label: t('organic') },
    { id: 'seasonal', label: t('seasonal') },
  ];

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'mr', label: 'मराठी' },
    { code: 'hi', label: 'हिंदी' },
  ];

  const handleLogoClick = () => {
    setSelectedCategory(null);
    setSearchQuery('');
    setScreen('home');
  };

  const handleCategoryClick = (catId: string) => {
    if (selectedCategory === catId) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(catId);
    }
    setScreen('home');
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white dark:bg-zinc-900 border-b border-emerald-100 dark:border-zinc-800 shadow-xs transition-colors duration-200">
      {/* Top Banner (Delivery Indicator) */}
      <div className="bg-emerald-600 dark:bg-emerald-800 text-white text-xs py-1 px-4 flex justify-between items-center font-sans">
        <div className="flex items-center space-x-1">
          <MapPin size={13} className="text-emerald-200" />
          <span>
            {language === 'mr'
              ? 'पुणे मध्ये १० किमी च्या आत २ तासांत ताजी डिलिव्हरी'
              : language === 'hi'
              ? 'पुणे में 10 किमी के भीतर 2 घंटे में ताजा डिलीवरी'
              : 'Fresh delivery within 10km radius in Pune in 2 hours!'}
          </span>
        </div>
        <div className="hidden sm:flex items-center space-x-4">
          <span className="opacity-90">📞 Support: +91 98765 43210</span>
          <span className="bg-emerald-500 dark:bg-emerald-700 px-1.5 py-0.5 rounded text-[10px] font-bold">
            PUNE ONLY
          </span>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div
          id="header-logo-btn"
          onClick={handleLogoClick}
          className="flex items-center space-x-2 cursor-pointer select-none"
        >
          <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-950 flex items-center justify-center border border-emerald-100 dark:border-emerald-800">
            <span className="text-2xl">🥦</span>
          </div>
          <div>
            <h1 className="text-lg md:text-xl font-bold text-emerald-800 dark:text-emerald-400 font-sans tracking-tight">
              {t('appName')}
            </h1>
            <p className="text-[10px] text-zinc-500 dark:text-zinc-400 -mt-1 font-mono tracking-wide">
              LOCAL & FARM FRESH
            </p>
          </div>
        </div>

        {/* Search Bar - Desktop */}
        <div className="hidden md:flex flex-1 max-w-lg mx-8 relative">
          <input
            id="desktop-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="w-full pl-10 pr-4 py-2 text-sm rounded-full bg-zinc-50 dark:bg-zinc-800 dark:text-white border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-sans"
          />
          <Search size={18} className="absolute left-3.5 top-2.5 text-zinc-400" />
          {searchQuery && (
            <button
              id="desktop-search-clear"
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-2.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2 md:space-x-4">
          {/* Theme Toggle */}
          <button
            id="theme-toggle-btn"
            onClick={toggleTheme}
            className="p-2 rounded-full text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            title="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* Language Selector */}
          <div className="relative">
            <button
              id="lang-menu-btn"
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="p-2 rounded-full text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex items-center space-x-1"
              title="Change Language"
            >
              <Globe size={20} />
              <span className="text-xs font-bold uppercase font-sans">
                {language}
              </span>
            </button>

            {showLangMenu && (
              <>
                <div
                  id="lang-menu-backdrop"
                  className="fixed inset-0 z-40"
                  onClick={() => setShowLangMenu(false)}
                />
                <div className="absolute right-0 mt-2 w-36 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl shadow-lg z-50 py-1 overflow-hidden">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code as any);
                        setShowLangMenu(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-xs font-medium hover:bg-emerald-50 dark:hover:bg-zinc-700 transition-colors flex justify-between items-center ${
                        language === lang.code
                          ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50/50 dark:bg-zinc-700/50'
                          : 'text-zinc-700 dark:text-zinc-300'
                      }`}
                    >
                      <span>{lang.label}</span>
                      {language === lang.code && (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Order Status */}
          <button
            id="nav-tracking-btn"
            onClick={() => {
              if (activeTrackingOrder) {
                setScreen('tracking');
              } else {
                setScreen('dashboard');
              }
            }}
            className={`p-2 rounded-full transition-all flex items-center space-x-1 ${
              activeScreen === 'tracking'
                ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50'
                : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
            }`}
            title="Track Order Status"
          >
            <Truck size={20} className={activeTrackingOrder ? "text-emerald-600 dark:text-emerald-400 animate-bounce" : ""} />
            <span className="hidden lg:inline text-xs font-semibold font-sans">
              Order Status
            </span>
            {activeTrackingOrder && (
              <span className="flex h-2 w-2 relative -top-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            )}
          </button>

          {/* Customer Dashboard */}
          {currentUserEmail ? (
            <div className="flex items-center space-x-1">
              <button
                id="nav-dashboard-btn"
                onClick={() => setScreen('dashboard')}
                className={`p-2 rounded-full transition-colors flex items-center space-x-1 cursor-pointer ${
                  activeScreen === 'dashboard'
                    ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50'
                    : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
                title="Customer Dashboard"
              >
                <User size={20} />
                <span className="hidden lg:inline text-xs font-bold font-sans">
                  {userProfile.name.split(' ')[0]}
                </span>
              </button>
              
              <button
                id="nav-logout-btn"
                onClick={logoutUser}
                className="p-2 rounded-full text-zinc-400 hover:text-red-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                title="Logout Account"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <button
              id="nav-signin-btn"
              onClick={() => setAuthModalOpen(true)}
              className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold rounded-full transition-all cursor-pointer flex items-center space-x-1 shadow-xs"
              title="Sign In with Email"
            >
              <User size={14} />
              <span>Sign In</span>
            </button>
          )}

          {/* Cart Icon */}
          <button
            id="header-cart-btn"
            onClick={onOpenCart}
            className="p-2 rounded-full text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors relative"
            title="View Cart"
          >
            <ShoppingCart size={20} />
            {cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                {cartItemsCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Icon (for search) */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            {mobileMenuOpen ? <X size={20} /> : <Search size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Search Input */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pb-3 pt-1 border-t border-zinc-100 dark:border-zinc-800 animate-fadeIn">
          <div className="relative">
            <input
              id="mobile-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full pl-10 pr-10 py-2 text-sm rounded-full bg-zinc-50 dark:bg-zinc-800 dark:text-white border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:border-emerald-500 font-sans"
            />
            <Search size={18} className="absolute left-3.5 top-2.5 text-zinc-400" />
            {searchQuery && (
              <button
                id="mobile-search-clear"
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-2.5 text-zinc-400"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Category Ribbon */}
      <div className="bg-zinc-50 dark:bg-zinc-950 border-t border-b border-zinc-100 dark:border-zinc-800 overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto px-4 flex items-center space-x-2 py-2">
          <button
            id="cat-all-btn"
            onClick={() => {
              setSelectedCategory(null);
              setScreen('home');
            }}
            className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-semibold font-sans transition-all cursor-pointer ${
              selectedCategory === null
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800'
            }`}
          >
            {language === 'mr' ? 'सर्व भाज्या' : language === 'hi' ? 'सभी सब्जियां' : 'All Products'}
          </button>
          {categoriesList.map((cat) => (
            <button
              key={cat.id}
              id={`cat-btn-${cat.id}`}
              onClick={() => handleCategoryClick(cat.id)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-semibold font-sans transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>
      
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </header>
  );
};
