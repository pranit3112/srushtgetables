import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, Trash2, Plus, Minus, Tag, ShieldCheck, ShoppingBag, ArrowRight } from 'lucide-react';

interface CartDrawerProps {
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onClose }) => {
  const {
    language,
    cart,
    updateCartQty,
    removeFromCart,
    currentCoupon,
    applyCouponCode,
    removeCoupon,
    setScreen,
    t,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState<string | null>(null);
  const [couponSuccess, setCouponSuccess] = useState<string | null>(null);

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Unit ratio price calculations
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

  const subtotal = cart.reduce((acc, item) => {
    const price = item.product.discountPrice || item.product.price;
    const ratio = parseUnitRatio(item.selectedUnit, item.product.unit);
    return acc + price * ratio * item.quantity;
  }, 0);

  const deliveryCharge = subtotal === 0 ? 0 : subtotal >= 200 ? 0 : 25;

  let discount = 0;
  if (currentCoupon) {
    if (currentCoupon.discountType === 'percent') {
      discount = Math.round((subtotal * currentCoupon.value) / 100);
    } else {
      discount = currentCoupon.value;
    }
  }

  const grandTotal = subtotal + deliveryCharge - discount;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const err = applyCouponCode(couponInput);
    if (err) {
      setCouponError(err);
      setCouponSuccess(null);
    } else {
      setCouponError(null);
      setCouponSuccess('Promo coupon code applied successfully!');
      setCouponInput('');
    }
  };

  const handleCheckout = () => {
    onClose();
    setScreen('checkout');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 dark:bg-black/75 backdrop-blur-xs">
      {/* Background click to close */}
      <div id="cart-drawer-backdrop" className="absolute inset-0" onClick={onClose} />

      {/* Slide Drawer content */}
      <div className="relative w-full max-w-md bg-white dark:bg-zinc-900 h-full flex flex-col shadow-2xl animate-slideLeft z-10">
        {/* Cart Header */}
        <div className="p-4 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center bg-zinc-50 dark:bg-zinc-950">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="text-emerald-600" size={20} />
            <h3 className="font-extrabold text-base text-zinc-900 dark:text-white font-sans">
              {t('myCart')}
            </h3>
            <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 text-xs font-black px-2 py-0.5 rounded-full font-mono">
              {cartItemsCount} {t('itemsCount')}
            </span>
          </div>
          <button
            id="cart-close-btn"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-500 dark:text-zinc-400"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
              <span className="text-6xl animate-bounce">🛒</span>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium max-w-xs font-sans">
                {t('emptyCartMsg')}
              </p>
              <button
                id="cart-drawer-shop-now"
                onClick={onClose}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer transition-transform active:scale-95"
              >
                {t('shopNow')}
              </button>
            </div>
          ) : (
            cart.map((item, idx) => {
              const name = language === 'mr' ? item.product.nameMarathi : language === 'hi' ? item.product.nameHindi : item.product.name;
              const price = item.product.discountPrice || item.product.price;
              const ratio = parseUnitRatio(item.selectedUnit, item.product.unit);
              const singleItemPrice = Math.round(price * ratio);

              return (
                <div
                  key={`${item.product.id}-${item.selectedUnit}`}
                  id={`cart-item-${item.product.id}-${item.selectedUnit}`}
                  className="flex items-center space-x-3 bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-100 dark:border-zinc-800/85 p-3 rounded-2xl"
                >
                  <img
                    src={item.product.image}
                    alt=""
                    className="w-12 h-12 rounded-xl object-cover border border-zinc-200 dark:border-zinc-700 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200 leading-tight truncate">
                      {name}
                    </h4>
                    <span className="text-[10px] text-zinc-400 font-mono">
                      Quantity: {item.selectedUnit} × {item.quantity}
                    </span>
                    <span className="text-xs font-mono font-black text-zinc-900 dark:text-white block mt-0.5">
                      ₹{singleItemPrice * item.quantity}
                    </span>
                  </div>

                  {/* Quantity adjusters */}
                  <div className="flex items-center space-x-1.5">
                    <div className="flex items-center bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden">
                      <button
                        id={`cart-dec-${item.product.id}-${item.selectedUnit}`}
                        onClick={() => updateCartQty(item.product.id, item.selectedUnit, item.quantity - 1)}
                        className="px-1.5 py-1 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                      >
                        <Minus size={10} strokeWidth={3} />
                      </button>
                      <span className="px-1 text-[10px] font-black font-mono w-4 text-center text-zinc-800 dark:text-zinc-200">
                        {item.quantity}
                      </span>
                      <button
                        id={`cart-inc-${item.product.id}-${item.selectedUnit}`}
                        onClick={() => updateCartQty(item.product.id, item.selectedUnit, item.quantity + 1)}
                        className="px-1.5 py-1 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                      >
                        <Plus size={10} strokeWidth={3} />
                      </button>
                    </div>
                    <button
                      id={`cart-del-${item.product.id}-${item.selectedUnit}`}
                      onClick={() => removeFromCart(item.product.id, item.selectedUnit)}
                      className="p-1.5 text-zinc-400 hover:text-red-500 transition-colors"
                      title="Remove Item"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Coupon Applier (Only if items present) */}
        {cart.length > 0 && (
          <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
            {currentCoupon ? (
              <div className="flex justify-between items-center bg-emerald-100/50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-2.5 rounded-xl text-xs">
                <div className="flex items-center space-x-2">
                  <Tag size={14} className="text-emerald-700 dark:text-emerald-400" />
                  <div>
                    <span className="font-bold text-emerald-800 dark:text-emerald-400 font-mono mr-1">
                      [{currentCoupon.code}]
                    </span>
                    <span className="text-zinc-600 dark:text-zinc-400 text-[10px]">
                      {currentCoupon.discountType === 'percent' ? `${currentCoupon.value}% off` : `₹${currentCoupon.value} off`}
                    </span>
                  </div>
                </div>
                <button
                  id="remove-coupon-btn"
                  onClick={removeCoupon}
                  className="text-red-500 font-bold hover:underline font-mono text-[10px]"
                >
                  REMOVE
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex space-x-2">
                <input
                  id="coupon-input"
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Promo Code (e.g. FRESH20)"
                  className="flex-1 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 px-3 py-1.5 rounded-xl text-xs font-mono uppercase text-zinc-800 dark:text-white focus:outline-emerald-500"
                />
                <button
                  id="apply-coupon-btn"
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs px-4 py-1.5 rounded-xl transition-all cursor-pointer shadow-xs"
                >
                  Apply
                </button>
              </form>
            )}
            {couponError && <p className="text-[10px] text-red-500 font-bold mt-1.5">❌ {couponError}</p>}
            {couponSuccess && <p className="text-[10px] text-emerald-600 font-bold mt-1.5">✓ {couponSuccess}</p>}
          </div>
        )}

        {/* Summary Receipt / Proceed Buttons */}
        {cart.length > 0 && (
          <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                <span>{t('subtotal')}</span>
                <span className="font-mono">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                <span>{t('deliveryCharge')}</span>
                <span className="font-mono">
                  {deliveryCharge === 0 ? (
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">FREE</span>
                  ) : (
                    `₹${deliveryCharge}`
                  )}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-red-500 font-bold">
                  <span>{t('discount')}</span>
                  <span className="font-mono">-₹{discount}</span>
                </div>
              )}
              {subtotal < 200 && (
                <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-sans mt-1">
                  💡 Add ₹{200 - subtotal} more to unlock <b>FREE Delivery</b>!
                </p>
              )}
              <div className="flex justify-between text-sm font-extrabold text-zinc-800 dark:text-white pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <span>{t('totalAmount')}</span>
                <span className="font-mono">₹{grandTotal}</span>
              </div>
            </div>

            {/* Sticky Procedural Trigger */}
            <button
              id="checkout-trigger-btn"
              onClick={handleCheckout}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3.5 rounded-xl shadow-md transition-all active:scale-95 flex items-center justify-center space-x-2 cursor-pointer text-sm"
            >
              <span>{t('checkout')}</span>
              <ArrowRight size={16} />
            </button>

            {/* Secure Checkout details */}
            <div className="flex items-center justify-center space-x-1.5 text-[10px] text-zinc-400">
              <ShieldCheck size={12} className="text-emerald-600" />
              <span>Secure local orders with Pune Agri-Logistics</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
