import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Product, ProductReview } from '../types';
import { X, Star, Heart, Check, HelpCircle, Plus, Minus, Send, ShieldAlert } from 'lucide-react';

interface ProductDetailsModalProps {
  onClose: () => void;
}

export const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({ onClose }) => {
  const {
    language,
    selectedProduct,
    setSelectedProduct,
    wishlist,
    toggleWishlist,
    cart,
    addToCart,
    updateCartQty,
    products,
    addReview,
    t,
  } = useStore();

  if (!selectedProduct) return null;

  const product = selectedProduct;
  const isWishlisted = wishlist.includes(product.id);

  const [activeImage, setActiveImage] = useState(product.image);
  const [selectedUnit, setSelectedUnit] = useState(product.availableUnits[0] || product.unit);

  // Review state
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Cart item search
  const cartItem = cart.find((item) => item.product.id === product.id && item.selectedUnit === selectedUnit);

  const isOutOfStock = product.stock === 0;

  // Localized texts
  const localizedName =
    language === 'mr' ? product.nameMarathi : language === 'hi' ? product.nameHindi : product.name;
  const localizedDesc =
    language === 'mr' ? product.descriptionMarathi : language === 'hi' ? product.descriptionHindi : product.description;
  const localizedStorage =
    language === 'mr' ? product.storageMarathi : language === 'hi' ? product.storageHindi : product.storage;

  // Price ratios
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

  // Related products
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(product, selectedUnit, 1);
  };

  const handleIncrement = () => {
    if (!cartItem) return;
    updateCartQty(product.id, selectedUnit, cartItem.quantity + 1);
  };

  const handleDecrement = () => {
    if (!cartItem) return;
    updateCartQty(product.id, selectedUnit, cartItem.quantity - 1);
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) {
      setReviewError('Please fill in your name and comment!');
      return;
    }
    setReviewError('');
    addReview(product.id, {
      user: reviewName,
      rating: reviewRating,
      comment: reviewComment,
    });
    setReviewSuccess(true);
    setReviewName('');
    setReviewComment('');
    setReviewRating(5);
    setTimeout(() => setReviewSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 dark:bg-black/75 backdrop-blur-xs overflow-y-auto">
      {/* Background Backdrop click */}
      <div id="modal-backdrop" className="absolute inset-0" onClick={onClose} />

      {/* Modal Card */}
      <div className="relative w-full max-w-4xl bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl z-10 animate-scaleUp max-h-[90vh] flex flex-col">
        {/* Header bar */}
        <div className="p-4 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center bg-zinc-50 dark:bg-zinc-950">
          <h3 className="font-bold text-sm text-zinc-700 dark:text-zinc-300 font-mono uppercase tracking-wider">
            {t('appName')} &gt; {t(product.category)}
          </h3>
          <button
            id="modal-close-btn"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-500 dark:text-zinc-400"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal body (Scrollable content) */}
        <div className="overflow-y-auto p-6 flex-1 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Visual Column */}
            <div className="flex flex-col space-y-4">
              {/* Main Preview */}
              <div className="relative rounded-2xl overflow-hidden pt-[80%] bg-zinc-100 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800">
                <img
                  src={activeImage}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {isOutOfStock && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <span className="bg-red-600 text-white font-sans text-xs font-bold px-3 py-1 rounded-full uppercase">
                      {t('outOfStock')}
                    </span>
                  </div>
                )}
              </div>

              {/* Thumbnails */}
              <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-none">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    id={`thumb-${idx}`}
                    onClick={() => setActiveImage(img)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 flex-shrink-0 cursor-pointer ${
                      activeImage === img
                        ? 'border-emerald-500'
                        : 'border-transparent opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Info Column */}
            <div className="flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-400 text-xs font-bold px-2.5 py-1 rounded-full w-max">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                    <span>{t(product.category)}</span>
                  </div>
                  {/* Rating summary */}
                  <div className="flex items-center space-x-1 text-xs font-bold text-zinc-700 dark:text-zinc-300">
                    <Star size={14} fill="#eab308" className="text-yellow-500" />
                    <span>{product.rating}</span>
                    <span className="text-zinc-400 font-medium">({product.reviews.length} reviews)</span>
                  </div>
                </div>

                <h2 className="text-2xl font-extrabold text-zinc-900 dark:text-white mt-3 leading-tight font-sans">
                  {localizedName}
                </h2>

                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2 font-sans">
                  {localizedDesc}
                </p>

                {/* Available units selection */}
                <div className="mt-4">
                  <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase font-mono block mb-2">
                    Select Packaging Quantity:
                  </span>
                  <div className="flex space-x-2">
                    {product.availableUnits.map((u) => (
                      <button
                        key={u}
                        id={`modal-unit-${u}`}
                        onClick={() => setSelectedUnit(u)}
                        className={`px-3 py-1.5 rounded-xl border font-bold text-xs font-mono transition-all cursor-pointer ${
                          selectedUnit === u
                            ? 'bg-emerald-500 text-white border-emerald-500 shadow-xs'
                            : 'bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100'
                        }`}
                      >
                        {u}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pricing info */}
                <div className="mt-5 flex items-baseline space-x-2">
                  <span className="text-2xl font-black text-zinc-900 dark:text-white font-mono">
                    ₹{finalPrice}
                  </span>
                  {originalPrice && (
                    <span className="text-sm text-zinc-400 line-through font-mono">
                      ₹{originalPrice}
                    </span>
                  )}
                  <span className="text-xs text-zinc-400 font-sans">
                    / {selectedUnit}
                  </span>
                </div>
              </div>

              {/* Action and Wishlist drawer */}
              <div className="flex items-center space-x-3 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                {isOutOfStock ? (
                  <button
                    disabled
                    className="flex-1 py-3 bg-zinc-100 dark:bg-zinc-800 text-zinc-400 text-center font-bold text-sm rounded-xl cursor-not-allowed"
                  >
                    Out Of Stock
                  </button>
                ) : cartItem ? (
                  <div className="flex-1 flex items-center justify-between bg-emerald-600 text-white rounded-xl shadow-md p-1.5">
                    <button
                      id="modal-dec-btn"
                      onClick={handleDecrement}
                      className="p-2 hover:bg-emerald-700 rounded-lg active:scale-95 transition-all"
                    >
                      <Minus size={16} strokeWidth={3} />
                    </button>
                    <span className="text-sm font-black font-mono">
                      {cartItem.quantity} units in Cart
                    </span>
                    <button
                      id="modal-inc-btn"
                      onClick={handleIncrement}
                      className="p-2 hover:bg-emerald-700 rounded-lg active:scale-95 transition-all"
                    >
                      <Plus size={16} strokeWidth={3} />
                    </button>
                  </div>
                ) : (
                  <button
                    id="modal-add-cart-btn"
                    onClick={handleAddToCart}
                    className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-center font-extrabold text-sm rounded-xl transition-all shadow-md cursor-pointer"
                  >
                    {t('addToCart')}
                  </button>
                )}

                <button
                  id="modal-wishlist-toggle"
                  onClick={() => toggleWishlist(product.id)}
                  className="p-3 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-500 dark:text-zinc-400 rounded-xl transition-colors"
                  title="Toggle Wishlist"
                >
                  <Heart size={20} fill={isWishlisted ? '#ef4444' : 'none'} className={isWishlisted ? 'text-red-500' : ''} />
                </button>
              </div>
            </div>
          </div>

          {/* Bento Specifications (Nutrition & Storage) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Nutrition Specs */}
            <div className="bg-emerald-50/40 dark:bg-emerald-950/10 border border-emerald-100 dark:border-emerald-900/50 rounded-2xl p-4">
              <h4 className="text-xs font-black text-emerald-800 dark:text-emerald-400 uppercase font-mono tracking-wider mb-2">
                🥦 Nutritional Specifications (per 100g)
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-white/80 dark:bg-zinc-900/50 p-2 rounded-xl">
                  <span className="text-zinc-400 block">Calories</span>
                  <span className="font-bold text-zinc-800 dark:text-zinc-200 font-mono">{product.nutrition.calories}</span>
                </div>
                <div className="bg-white/80 dark:bg-zinc-900/50 p-2 rounded-xl">
                  <span className="text-zinc-400 block">Protein</span>
                  <span className="font-bold text-zinc-800 dark:text-zinc-200 font-mono">{product.nutrition.protein}</span>
                </div>
                <div className="bg-white/80 dark:bg-zinc-900/50 p-2 rounded-xl">
                  <span className="text-zinc-400 block">Carbohydrates</span>
                  <span className="font-bold text-zinc-800 dark:text-zinc-200 font-mono">{product.nutrition.carbs}</span>
                </div>
                <div className="bg-white/80 dark:bg-zinc-900/50 p-2 rounded-xl">
                  <span className="text-zinc-400 block">Dietary Fiber</span>
                  <span className="font-bold text-zinc-800 dark:text-zinc-200 font-mono">{product.nutrition.fiber}</span>
                </div>
              </div>
              {product.nutrition.vitamins && (
                <div className="bg-white/80 dark:bg-zinc-900/50 p-2.5 rounded-xl text-xs mt-2">
                  <span className="text-zinc-400 block">Key Vitamins & Minerals:</span>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">{product.nutrition.vitamins}</span>
                </div>
              )}
            </div>

            {/* Storage Tips */}
            <div className="bg-zinc-50 dark:bg-zinc-800/20 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-black text-zinc-700 dark:text-zinc-300 uppercase font-mono tracking-wider mb-2">
                  🍃 Storage & Preservation Tips
                </h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-sans">
                  {localizedStorage}
                </p>
              </div>
              <div className="mt-3 flex items-center space-x-2 bg-white dark:bg-zinc-900/50 p-2 rounded-xl border border-zinc-100 dark:border-zinc-800/80">
                <ShieldAlert size={14} className="text-amber-500" />
                <span className="text-[10px] font-sans text-zinc-500 dark:text-zinc-400 leading-tight">
                  Washed & ozone-sanitized to remove surface microbial count.
                </span>
              </div>
            </div>
          </div>

          {/* Customer Reviews Section */}
          <div className="border-t border-zinc-100 dark:border-zinc-800 pt-6">
            <h3 className="text-base font-extrabold text-zinc-800 dark:text-white font-sans mb-4">
              Verified Customer Reviews ({product.reviews.length})
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Reviews List */}
              <div className="md:col-span-7 space-y-3 max-h-72 overflow-y-auto pr-1">
                {product.reviews.length === 0 ? (
                  <p className="text-xs text-zinc-400 italic">No reviews yet. Be the first to share your opinion!</p>
                ) : (
                  product.reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="bg-zinc-50 dark:bg-zinc-800/40 p-3.5 rounded-2xl border border-zinc-100 dark:border-zinc-800/50 text-xs"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-zinc-800 dark:text-zinc-200">{rev.user}</span>
                        <span className="text-[10px] text-zinc-400 font-mono">{rev.date}</span>
                      </div>
                      <div className="flex items-center space-x-0.5 my-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={10}
                            fill={i < rev.rating ? '#eab308' : 'none'}
                            className={i < rev.rating ? 'text-yellow-500' : 'text-zinc-300'}
                          />
                        ))}
                      </div>
                      <p className="text-zinc-600 dark:text-zinc-400 mt-1">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>

              {/* Add Review Panel */}
              <div className="md:col-span-5 bg-zinc-50 dark:bg-zinc-800/20 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4">
                <h4 className="text-xs font-black text-zinc-700 dark:text-zinc-300 uppercase font-mono tracking-wider mb-2">
                  ✍️ Add Your Review
                </h4>
                {reviewSuccess ? (
                  <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-3 rounded-xl text-center">
                    <p className="text-xs font-bold text-emerald-800 dark:text-emerald-400">
                      ✓ Thank you! Review added successfully.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitReview} className="space-y-3 text-xs">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1">Your Name</label>
                      <input
                        id="review-name"
                        type="text"
                        value={reviewName}
                        onChange={(e) => setReviewName(e.target.value)}
                        placeholder="e.g. Pranit S."
                        className="w-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 p-2 rounded-xl text-xs font-sans focus:outline-emerald-500 text-zinc-800 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1">Rating</label>
                      <div className="flex space-x-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            id={`star-btn-${star}`}
                            type="button"
                            onClick={() => setReviewRating(star)}
                            className="p-0.5 hover:scale-110 transition-transform cursor-pointer"
                          >
                            <Star
                              size={18}
                              fill={star <= reviewRating ? '#eab308' : 'none'}
                              className={star <= reviewRating ? 'text-yellow-500' : 'text-zinc-300'}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1">Your Comment</label>
                      <textarea
                        id="review-comment"
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        rows={2}
                        placeholder="Share your review of freshness, cleaning quality..."
                        className="w-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 p-2 rounded-xl text-xs font-sans focus:outline-emerald-500 text-zinc-800 dark:text-white"
                      />
                    </div>
                    {reviewError && <p className="text-[10px] text-red-500 font-bold">{reviewError}</p>}
                    <button
                      id="submit-review-btn"
                      type="submit"
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-2 rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-1.5 shadow-xs"
                    >
                      <span>Submit Review</span>
                      <Send size={12} />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Related Products Recommendation */}
          <div className="border-t border-zinc-100 dark:border-zinc-800 pt-6">
            <h3 className="text-sm font-black text-zinc-800 dark:text-white font-mono uppercase tracking-wider mb-3">
              🥗 Recommended Similar Products
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {related.map((p) => {
                const name = language === 'mr' ? p.nameMarathi : language === 'hi' ? p.nameHindi : p.name;
                return (
                  <div
                    key={p.id}
                    id={`related-card-${p.id}`}
                    onClick={() => {
                      setSelectedProduct(p);
                      setActiveImage(p.image);
                      setSelectedUnit(p.availableUnits[0] || p.unit);
                    }}
                    className="group bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-100 dark:border-zinc-800 rounded-2xl overflow-hidden p-2 flex flex-col items-center text-center cursor-pointer hover:shadow-xs transition-shadow"
                  >
                    <div className="relative w-full pt-[80%] rounded-xl overflow-hidden">
                      <img src={p.image} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <span className="text-[11px] font-bold text-zinc-800 dark:text-zinc-200 mt-2 line-clamp-1">
                      {name}
                    </span>
                    <span className="text-[10px] font-mono font-black text-emerald-700 dark:text-emerald-400 mt-0.5">
                      ₹{p.price}/{p.unit}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
