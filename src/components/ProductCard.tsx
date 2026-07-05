import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';
import { Heart, Star, Plus, Minus, Check } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    language,
    wishlist,
    toggleWishlist,
    cart,
    addToCart,
    updateCartQty,
    setSelectedProduct,
    t,
  } = useStore();

  const [selectedUnit, setSelectedUnit] = useState(product.availableUnits[0] || product.unit);

  const isWishlisted = wishlist.includes(product.id);

  // Find if this product with this selected unit is in the cart
  const cartItem = cart.find((item) => item.product.id === product.id && item.selectedUnit === selectedUnit);

  const isLowStock = product.stock > 0 && product.stock <= 5;
  const isOutOfStock = product.stock === 0;

  // Localized names & description
  const localizedName =
    language === 'mr' ? product.nameMarathi : language === 'hi' ? product.nameHindi : product.name;

  // Price calculation based on unit selected relative to base product unit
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
      return val;
    };

    const selGrams = getGrams(selected);
    const baseGrams = getGrams(base);
    return selGrams / baseGrams;
  };

  const ratio = parseUnitRatio(selectedUnit, product.unit);
  const rawPrice = product.price * ratio;
  const rawDiscountPrice = product.discountPrice ? product.discountPrice * ratio : undefined;

  const finalPrice = Math.round(rawDiscountPrice || rawPrice);
  const originalPrice = rawDiscountPrice ? Math.round(rawPrice) : undefined;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isOutOfStock) return;
    addToCart(product, selectedUnit, 1);
  };

  const handleIncrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!cartItem) return;
    updateCartQty(product.id, selectedUnit, cartItem.quantity + 1);
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!cartItem) return;
    updateCartQty(product.id, selectedUnit, cartItem.quantity - 1);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      onClick={() => setSelectedProduct(product)}
      className="group relative bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col justify-between cursor-pointer select-none"
    >
      {/* Discount Badge */}
      {product.discountPrice && (
        <span className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-black font-mono px-2 py-0.5 rounded-md z-10">
          {Math.round(((product.price - product.discountPrice) / product.price) * 100)}% OFF
        </span>
      )}

      {/* Wishlist Button */}
      <button
        id={`wishlist-btn-${product.id}`}
        onClick={(e) => {
          e.stopPropagation();
          toggleWishlist(product.id);
        }}
        className="absolute top-3 right-3 p-1.5 rounded-full bg-white/80 dark:bg-zinc-800/80 hover:bg-white dark:hover:bg-zinc-700 text-zinc-400 dark:text-zinc-500 hover:text-red-500 hover:scale-105 transition-all z-10 shadow-xs"
        title="Add to Wishlist"
      >
        <Heart size={16} fill={isWishlisted ? '#ef4444' : 'none'} className={isWishlisted ? 'text-red-500' : ''} />
      </button>

      {/* Image Container */}
      <div className="relative w-full pt-[80%] overflow-hidden bg-zinc-50 dark:bg-zinc-950">
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/50 dark:bg-black/60 flex items-center justify-center">
            <span className="bg-red-600 text-white font-sans text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {t('outOfStock')}
            </span>
          </div>
        )}
      </div>

      {/* Info Content */}
      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          {/* Rating */}
          <div className="flex items-center space-x-1 mb-1">
            <Star size={12} fill="#eab308" className="text-yellow-500" />
            <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 font-sans">
              {product.rating}
            </span>
            <span className="text-[10px] text-zinc-400 font-sans">
              ({product.reviews.length})
            </span>
          </div>

          {/* Name */}
          <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-100 font-sans leading-tight line-clamp-1 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
            {localizedName}
          </h3>

          {/* Stock Alerts */}
          {isLowStock && (
            <p className="text-[10px] text-orange-500 font-medium font-sans mt-0.5 animate-pulse">
              ⚠️ {t('lowStock')}
            </p>
          )}

          {/* Unit Selector Bar */}
          <div className="flex flex-wrap gap-1 mt-2 mb-3">
            {product.availableUnits.map((u) => (
              <button
                key={u}
                id={`unit-select-${product.id}-${u}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedUnit(u);
                }}
                className={`text-[10px] font-bold px-2 py-0.5 rounded-md border font-mono transition-all cursor-pointer ${
                  selectedUnit === u
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-emerald-400 dark:border-emerald-800'
                    : 'text-zinc-500 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        {/* Pricing and Action Button */}
        <div className="flex items-center justify-between pt-1 border-t border-zinc-100 dark:border-zinc-800/80">
          <div>
            <div className="flex items-baseline space-x-1">
              <span className="text-sm font-black text-zinc-900 dark:text-white font-mono">
                ₹{finalPrice}
              </span>
              {originalPrice && (
                <span className="text-[10px] text-zinc-400 line-through font-mono">
                  ₹{originalPrice}
                </span>
              )}
            </div>
            <span className="text-[9px] text-zinc-400 block font-sans">
              per {selectedUnit}
            </span>
          </div>

          {/* Action button */}
          {isOutOfStock ? (
            <button
              disabled
              className="px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-600 text-xs font-bold cursor-not-allowed"
            >
              Unavailable
            </button>
          ) : cartItem ? (
            <div className="flex items-center bg-emerald-600 text-white rounded-xl shadow-xs overflow-hidden">
              <button
                id={`cart-card-dec-${product.id}`}
                onClick={handleDecrement}
                className="px-2 py-1.5 hover:bg-emerald-700 active:scale-95 transition-all"
              >
                <Minus size={12} strokeWidth={3} />
              </button>
              <span className="px-2 text-xs font-black font-mono w-5 text-center">
                {cartItem.quantity}
              </span>
              <button
                id={`cart-card-inc-${product.id}`}
                onClick={handleIncrement}
                className="px-2 py-1.5 hover:bg-emerald-700 active:scale-95 transition-all"
              >
                <Plus size={12} strokeWidth={3} />
              </button>
            </div>
          ) : (
            <button
              id={`cart-card-add-${product.id}`}
              onClick={handleAddToCart}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-600 hover:text-white text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50 text-xs font-extrabold transition-all active:scale-95 cursor-pointer shadow-2xs"
            >
              <span>{t('addToCart')}</span>
              <Plus size={12} strokeWidth={3} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
