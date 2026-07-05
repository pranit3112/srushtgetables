import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Phone, Check, MapPin, Calendar, CreditCard, ShieldCheck, ShoppingBag, ArrowLeft, MessageSquare, User, Mail, LogIn, UserPlus } from 'lucide-react';

export const CheckoutView: React.FC = () => {
  const {
    language,
    cart,
    userProfile,
    currentCoupon,
    checkoutOrder,
    setScreen,
    currentUserEmail,
    loginUser,
    signupUser,
    customerAccounts,
    t,
  } = useStore();

  // --- Step States ---
  const [authStep, setAuthStep] = useState<'phone' | 'otp' | 'verified'>('verified'); // pre-verified by default for smooth demo, but user can click verify
  const [phoneInput, setPhoneInput] = useState(userProfile.phone);
  const [otpInput, setOtpInput] = useState('');
  const [otpError, setOtpError] = useState('');

  // --- Address Coordinates Simulator ---
  const [addressText, setAddressText] = useState(userProfile.savedAddresses[0] || 'Flat 402, Shivneri Arcade, Pune - 411001');
  const [selectedCoordinates, setSelectedCoordinates] = useState({ lat: 18.5204, lng: 73.8567 }); // Pune default
  const [selectedTag, setSelectedTag] = useState<'home' | 'work' | 'other'>('home');

  // Synchronize state when userProfile updates (e.g. login/signup)
  React.useEffect(() => {
    setPhoneInput(userProfile.phone);
    if (userProfile.savedAddresses && userProfile.savedAddresses.length > 0) {
      setAddressText(userProfile.savedAddresses[0]);
    } else {
      setAddressText('Flat 402, Shivneri Arcade, Pune - 411001');
    }
  }, [userProfile]);

  // --- Checkout Auth States for Logged Out customers ---
  const [chkAuthMode, setChkAuthMode] = useState<'login' | 'signup'>('login');
  const [chkAuthEmail, setChkAuthEmail] = useState('');
  const [chkAuthName, setChkAuthName] = useState('');
  const [chkAuthPhone, setChkAuthPhone] = useState('');
  const [chkAuthError, setChkAuthError] = useState('');
  const [chkAuthSuccess, setChkAuthSuccess] = useState('');

  const handleCheckoutAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setChkAuthError('');
    setChkAuthSuccess('');

    if (!chkAuthEmail.trim()) {
      setChkAuthError('Please enter your email ID.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(chkAuthEmail.trim())) {
      setChkAuthError('Please enter a valid email address.');
      return;
    }

    if (chkAuthMode === 'login') {
      const success = loginUser(chkAuthEmail.trim());
      if (success) {
        setChkAuthSuccess("Successfully logged in! Let's complete your order. 🎉");
        setChkAuthEmail('');
      } else {
        setChkAuthError('Email ID not found. Please create an account to place orders!');
      }
    } else {
      if (!chkAuthName.trim()) {
        setChkAuthError('Please enter your full name.');
        return;
      }
      signupUser(chkAuthName.trim(), chkAuthEmail.trim(), chkAuthPhone.trim());
      setChkAuthSuccess("Account created successfully! Let's complete your order. 🥬");
      setChkAuthEmail('');
      setChkAuthName('');
      setChkAuthPhone('');
    }
  };

  // --- Time Slot ---
  const timeSlots = [
    { id: 'slot-1', label: 'Morning (07:00 AM - 09:00 AM)', desc: 'Best for fresh morning cooking' },
    { id: 'slot-2', label: 'Noon (11:00 AM - 01:00 PM)', desc: 'Direct from morning harvest' },
    { id: 'slot-3', label: 'Evening (04:00 PM - 06:00 PM)', desc: 'Packed fresh for dinner' },
    { id: 'slot-4', label: 'Express Delivery (Within 2 Hours)', desc: 'Instant dispatch (₹15 extra)', extra: 15 },
  ];
  const [selectedSlot, setSelectedSlot] = useState('slot-4');

  // --- Payment Method ---
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking' | 'cod'>('cod');

  // --- Order Placed State ---
  const [placedOrder, setPlacedOrder] = useState<any>(null);

  // --- Calculations ---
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
    return getGrams(selected) / getGrams(base);
  };

  const subtotal = cart.reduce((acc, item) => {
    const price = item.product.discountPrice || item.product.price;
    const ratio = parseUnitRatio(item.selectedUnit, item.product.unit);
    return acc + price * ratio * item.quantity;
  }, 0);

  const activeSlotObj = timeSlots.find((s) => s.id === selectedSlot);
  const extraSlotFee = activeSlotObj?.extra || 0;

  const baseDeliveryCharge = subtotal >= 200 ? 0 : 25;
  const deliveryCharge = baseDeliveryCharge + extraSlotFee;

  let discount = 0;
  if (currentCoupon) {
    if (currentCoupon.discountType === 'percent') {
      discount = Math.round((subtotal * currentCoupon.value) / 100);
    } else {
      discount = currentCoupon.value;
    }
  }

  const grandTotal = subtotal + deliveryCharge - discount;

  // --- Verification trigger ---
  const handleSendOTP = () => {
    if (!phoneInput.trim() || phoneInput.length < 10) {
      setOtpError('Please enter a valid 10-digit phone number.');
      return;
    }
    setOtpError('');
    setAuthStep('otp');
  };

  const handleVerifyOTP = () => {
    if (otpInput === '1234' || otpInput.length === 4) {
      setOtpError('');
      setAuthStep('verified');
    } else {
      setOtpError('Invalid OTP! Enter any 4 digit code (e.g. 1234)');
    }
  };

  // --- Drag coordinates map simulator ---
  const handleMapPreset = (preset: 'Shivajinagar' | 'Kothrud' | 'Kalyaninagar') => {
    if (preset === 'Shivajinagar') {
      setSelectedCoordinates({ lat: 18.5312, lng: 73.8445 });
      setAddressText('Plot 15, Model Colony, Shivajinagar, Pune - 411016');
    } else if (preset === 'Kothrud') {
      setSelectedCoordinates({ lat: 18.5074, lng: 73.8077 });
      setAddressText('Flat 3A, Mayur Colony, Kothrud, Pune - 411038');
    } else {
      setSelectedCoordinates({ lat: 18.5463, lng: 73.9033 });
      setAddressText('Row House 4, Cygnus Crest, Kalyaninagar, Pune - 411006');
    }
  };

  // --- Place Order ---
  const handlePlaceOrder = async () => {
    // Automatically keep verified status so no auth gates block the demo checkout
    setAuthStep('verified');
    
    const finalAddressText = addressText.trim() || 'Flat 402, Shivneri Arcade, Pune - 411001';
    const finalAddress = `[${selectedTag.toUpperCase()}] ${finalAddressText}`;
    
    try {
      const order = await checkoutOrder(
        finalAddress,
        activeSlotObj?.label || 'Express Delivery (Within 2 Hours)',
        paymentMethod,
        selectedCoordinates
      );
      setPlacedOrder(order);
    } catch (err: any) {
      alert(err.message || "Failed to place order. Please try again.");
    }
  };

  // --- Order Placed Success View ---
  if (placedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center space-y-6 animate-scaleUp">
        <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-4xl animate-bounce border border-emerald-200">
          🎉
        </div>
        <div>
          <h2 className="text-3xl font-black text-zinc-900 dark:text-white font-sans tracking-tight">
            Order Confirmed!
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono mt-1 uppercase tracking-wider">
            Order Reference: {placedOrder.id}
          </p>
        </div>

        <p className="text-sm text-zinc-600 dark:text-zinc-300 max-w-md mx-auto font-sans leading-relaxed">
          Your order has been forwarded to local farm nodes! The harvesting partner is wrapping up packing. It will arrive in approximately <b>35 mins</b>.
        </p>

        {/* Receipt summary */}
        <div className="bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-5 max-w-md mx-auto text-left">
          <h4 className="text-xs font-black uppercase text-zinc-500 mb-3 font-mono">
            Receipt Summary
          </h4>
          <div className="space-y-2 text-xs border-b border-dashed border-zinc-200 dark:border-zinc-700 pb-3">
            {placedOrder.items.map((item: any, idx: number) => (
              <div key={idx} className="flex justify-between font-sans">
                <span className="text-zinc-700 dark:text-zinc-300">
                  {item.name} <span className="text-zinc-400">({item.unit} × {item.quantity})</span>
                </span>
                <span className="font-mono text-zinc-800 dark:text-zinc-200 font-semibold">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="pt-3 space-y-1.5 text-xs">
            <div className="flex justify-between text-zinc-500">
              <span>Subtotal</span>
              <span className="font-mono">₹{placedOrder.subtotal}</span>
            </div>
            <div className="flex justify-between text-zinc-500">
              <span>Delivery Charges</span>
              <span className="font-mono">
                {placedOrder.deliveryCharge === 0 ? 'FREE' : `₹${placedOrder.deliveryCharge}`}
              </span>
            </div>
            {placedOrder.discount > 0 && (
              <div className="flex justify-between text-red-500 font-bold">
                <span>Coupon Discount</span>
                <span className="font-mono">-₹{placedOrder.discount}</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-extrabold text-zinc-900 dark:text-white pt-2 border-t border-zinc-100 dark:border-zinc-800">
              <span>Grand Total Paid</span>
              <span className="font-mono">₹{placedOrder.total}</span>
            </div>
          </div>
        </div>

        {/* Floating / Bottom buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-3 max-w-md mx-auto pt-4">
          <button
            onClick={() => setScreen('tracking')}
            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 rounded-xl shadow-md transition-all active:scale-95 cursor-pointer text-sm"
          >
            Track Delivery Live 🚚
          </button>
          <button
            onClick={() => setScreen('home')}
            className="flex-1 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 font-extrabold py-3 rounded-xl transition-all cursor-pointer text-sm"
          >
            Continue Shopping
          </button>
        </div>

        {/* WhatsApp support bubble */}
        <div className="pt-8 flex justify-center">
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-4 py-2 rounded-full text-xs font-bold shadow-md transition-transform hover:scale-105"
          >
            <MessageSquare size={14} fill="white" />
            <span>Whatsapp Farmers Group Support</span>
          </a>
        </div>
      </div>
    );
  }

  // Redirect if cart is empty (placed after all hooks to prevent Rules of Hooks violations & support post-checkout thank you window)
  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto text-center py-16 px-4">
        <span className="text-6xl">🛒</span>
        <h3 className="font-extrabold text-lg text-zinc-800 dark:text-zinc-200 mt-4">Your Cart is Empty</h3>
        <p className="text-zinc-500 mt-2">Add some delicious fresh vegetables before checking out!</p>
        <button
          onClick={() => setScreen('home')}
          className="mt-6 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl cursor-pointer"
        >
          Go to Store
        </button>
      </div>
    );
  }

  if (!currentUserEmail) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-6">
        <span className="text-6xl animate-bounce">🛒</span>
        <div>
          <h2 className="text-2xl font-extrabold text-zinc-900 dark:text-white font-sans tracking-tight">
            Checkout Requires Account
          </h2>
          <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
            Please login or sign up for a customer account to securely place your fresh vegetable orders and accumulate loyalty discount points.
          </p>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl p-6 shadow-xl text-left space-y-5">
          <div className="flex border-b border-zinc-100 dark:border-zinc-800 pb-1">
            <button
              type="button"
              onClick={() => {
                setChkAuthError('');
                setChkAuthSuccess('');
                setChkAuthMode('login');
              }}
              className={`flex-1 pb-3 text-xs font-black uppercase font-mono tracking-wider border-b-2 transition-all cursor-pointer ${
                chkAuthMode === 'login'
                  ? 'border-emerald-600 text-emerald-600 font-bold'
                  : 'border-transparent text-zinc-400 hover:text-zinc-600'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setChkAuthError('');
                setChkAuthSuccess('');
                setChkAuthMode('signup');
              }}
              className={`flex-1 pb-3 text-xs font-black uppercase font-mono tracking-wider border-b-2 transition-all cursor-pointer ${
                chkAuthMode === 'signup'
                  ? 'border-emerald-600 text-emerald-600 font-bold'
                  : 'border-transparent text-zinc-400 hover:text-zinc-600'
              }`}
            >
              New Account
            </button>
          </div>

          <form onSubmit={handleCheckoutAuthSubmit} className="space-y-4">
            {chkAuthError && (
              <div className="p-3 text-xs font-bold text-red-600 bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/40 rounded-xl">
                ⚠️ {chkAuthError}
              </div>
            )}

            {chkAuthSuccess && (
              <div className="p-3 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 rounded-xl">
                🎉 {chkAuthSuccess}
              </div>
            )}

            <div className="space-y-3">
              {chkAuthMode === 'signup' && (
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase font-mono tracking-wider">Full Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={chkAuthName}
                      onChange={(e) => setChkAuthName(e.target.value)}
                      placeholder="e.g. Pranit Shirole"
                      className="w-full pl-9 pr-3 py-2 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-800 dark:text-white focus:outline-emerald-500"
                    />
                    <User size={14} className="absolute left-3 top-3 text-zinc-400" />
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-zinc-400 uppercase font-mono tracking-wider">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={chkAuthEmail}
                    onChange={(e) => setChkAuthEmail(e.target.value)}
                    placeholder="e.g. shirolepranit3112@gmail.com"
                    className="w-full pl-9 pr-3 py-2 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-800 dark:text-white focus:outline-emerald-500"
                  />
                  <Mail size={14} className="absolute left-3 top-3 text-zinc-400" />
                </div>
              </div>

              {chkAuthMode === 'signup' && (
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase font-mono tracking-wider">Phone Number</label>
                  <div className="relative">
                    <input
                      type="tel"
                      value={chkAuthPhone}
                      onChange={(e) => setChkAuthPhone(e.target.value)}
                      placeholder="+91 98765 43210 (Optional)"
                      className="w-full pl-9 pr-3 py-2 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-800 dark:text-white focus:outline-emerald-500"
                    />
                    <Phone size={14} className="absolute left-3 top-3 text-zinc-400" />
                  </div>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl transition-colors flex items-center justify-center space-x-2 cursor-pointer mt-2"
            >
              {chkAuthMode === 'login' ? <LogIn size={14} /> : <UserPlus size={14} />}
              <span>{chkAuthMode === 'login' ? 'Login' : 'Create Account'}</span>
            </button>
          </form>

          {/* Saved accounts list */}
          {customerAccounts.length > 0 && (
            <div className="bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-100 dark:border-zinc-850 p-3 rounded-2xl">
              <span className="block text-[9px] font-black uppercase text-zinc-400 tracking-wider font-mono mb-1.5">
                Saved accounts list (click to quick login):
              </span>
              <div className="flex flex-col gap-1 max-h-24 overflow-y-auto">
                {customerAccounts.map((acc) => (
                  <button
                    key={acc.email}
                    onClick={() => {
                      setChkAuthEmail(acc.email);
                      setChkAuthMode('login');
                    }}
                    className="text-left text-[10px] text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 p-1.5 rounded-lg border border-zinc-200/50 dark:border-zinc-700/50 flex justify-between items-center transition-colors font-sans cursor-pointer"
                  >
                    <span className="font-bold truncate">{acc.name}</span>
                    <span className="font-mono text-zinc-400 truncate ml-2 text-[9px]">{acc.email}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Back button */}
      <button
        onClick={() => setScreen('home')}
        className="flex items-center space-x-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-6 hover:underline"
      >
        <ArrowLeft size={14} />
        <span>Back to Vegetable Catalog</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Checkout Steps Form Column */}
        <div className="lg:col-span-8 space-y-6">
          <h2 className="text-xl font-extrabold text-zinc-900 dark:text-white font-sans flex items-center space-x-2">
            <span className="bg-emerald-100 dark:bg-emerald-950 p-1.5 rounded-xl text-emerald-700 dark:text-emerald-400">🥬</span>
            <span>{t('secureCheckout')}</span>
          </h2>

          {/* 1. OTP Verification Panel */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl p-6 shadow-xs space-y-4">
            <div className="flex items-center space-x-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center">
                {authStep === 'verified' ? <Check size={12} strokeWidth={3} /> : '1'}
              </span>
              <h3 className="font-extrabold text-sm text-zinc-800 dark:text-zinc-200">
                {t('authHeading')}
              </h3>
            </div>

            {authStep === 'phone' && (
              <div className="space-y-3">
                <p className="text-xs text-zinc-500">{t('authDesc')}</p>
                <div className="flex max-w-sm space-x-2">
                  <div className="relative flex-1">
                    <input
                      id="phone-input"
                      type="tel"
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      placeholder="+91 Phone Number"
                      className="w-full pl-9 pr-3 py-2 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-800 dark:text-white focus:outline-emerald-500 font-mono"
                    />
                    <Phone size={14} className="absolute left-3 top-3 text-zinc-400" />
                  </div>
                  <button
                    onClick={handleSendOTP}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 rounded-xl cursor-pointer"
                  >
                    {t('sendOTP')}
                  </button>
                </div>
                {otpError && <p className="text-[10px] text-red-500 font-bold">{otpError}</p>}
              </div>
            )}

            {authStep === 'otp' && (
              <div className="space-y-3 animate-scaleUp">
                <p className="text-xs text-zinc-500">OTP code sent! Enter any 4-digit code (e.g., <b>1234</b>) to verify:</p>
                <div className="flex max-w-xs space-x-2">
                  <input
                    id="otp-input"
                    type="text"
                    maxLength={4}
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value)}
                    placeholder="xxxx"
                    className="flex-1 text-center font-mono letter-spacing-widest py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm font-bold text-zinc-800 dark:text-white"
                  />
                  <button
                    onClick={handleVerifyOTP}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold px-5 rounded-xl cursor-pointer"
                  >
                    Verify
                  </button>
                </div>
                {otpError && <p className="text-[10px] text-red-500 font-bold">{otpError}</p>}
              </div>
            )}

            {authStep === 'verified' && (
              <div className="flex items-center space-x-3 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 p-3 rounded-2xl">
                <span className="text-xl">✅</span>
                <div>
                  <p className="text-xs font-bold text-emerald-800 dark:text-emerald-400">Authenticated successfully as guest/customer</p>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400 font-mono">Mobile verified: {phoneInput || '+91 98765 43210'}</p>
                </div>
              </div>
            )}
          </div>

          {/* 2. Delivery Address Panel */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl p-6 shadow-xs space-y-4">
            <div className="flex items-center space-x-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center">
                {addressText ? <Check size={12} strokeWidth={3} /> : '2'}
              </span>
              <h3 className="font-extrabold text-sm text-zinc-800 dark:text-zinc-200">
                {t('deliveryDetails')}
              </h3>
            </div>

            <p className="text-xs text-zinc-500">{t('addressSelectionMsg')}</p>

            {/* Address Form Inputs */}
            <div className="space-y-3">
              {/* Saved Addresses Selector */}
              {userProfile.savedAddresses && userProfile.savedAddresses.length > 0 && (
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase font-mono">Select from Saved Addresses:</label>
                  <div className="flex flex-col gap-1.5 max-h-32 overflow-y-auto pr-1">
                    {userProfile.savedAddresses.map((addr, idx) => {
                      const isSelected = addressText === addr || addressText.endsWith(addr);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setAddressText(addr)}
                          className={`text-left p-2.5 rounded-xl text-xs font-sans transition-all border flex items-center justify-between gap-2 cursor-pointer ${
                            isSelected
                              ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-500 text-emerald-800 dark:text-emerald-400 font-semibold'
                              : 'bg-zinc-50 dark:bg-zinc-800/40 border-zinc-200/60 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                          }`}
                        >
                          <span className="truncate">{addr}</span>
                          {isSelected && <span className="text-emerald-600 dark:text-emerald-400 text-[10px] font-mono font-bold flex-shrink-0">SELECTED</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-1">
                <label className="block text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase font-mono">Or Modify / Enter Delivery Address:</label>
                <div className="flex space-x-1">
                  {(['home', 'work', 'other'] as const).map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setSelectedTag(tag)}
                      className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase font-mono transition-all cursor-pointer border ${
                        selectedTag === tag
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 border-zinc-200/60 dark:border-zinc-700'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <input
                id="address-text-input"
                type="text"
                value={addressText}
                onChange={(e) => setAddressText(e.target.value)}
                placeholder={t('addressInputPlaceholder')}
                className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 p-3 rounded-xl text-xs font-sans text-zinc-800 dark:text-white focus:outline-emerald-500"
              />
            </div>
          </div>

          {/* 3. Time Slot Panel */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl p-6 shadow-xs space-y-4">
            <div className="flex items-center space-x-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center">
                <Calendar size={12} />
              </span>
              <h3 className="font-extrabold text-sm text-zinc-800 dark:text-zinc-200">
                {t('selectTimeSlot')}
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {timeSlots.map((slot) => (
                <div
                  key={slot.id}
                  id={`slot-${slot.id}`}
                  onClick={() => setSelectedSlot(slot.id)}
                  className={`border p-3.5 rounded-2xl cursor-pointer transition-all flex flex-col justify-between ${
                    selectedSlot === slot.id
                      ? 'border-emerald-500 bg-emerald-50/20 dark:bg-emerald-950/20'
                      : 'border-zinc-200 dark:border-zinc-850 hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">
                      {slot.label}
                    </span>
                    <input
                      type="radio"
                      checked={selectedSlot === slot.id}
                      onChange={() => setSelectedSlot(slot.id)}
                      className="accent-emerald-600"
                    />
                  </div>
                  <p className="text-[10px] text-zinc-400 mt-1">{slot.desc}</p>
                  {slot.extra && (
                    <span className="text-[9px] font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-2 block">
                      + ₹{slot.extra} express premium fee
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 4. Payment Method Panel */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl p-6 shadow-xs space-y-4">
            <div className="flex items-center space-x-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center">
                <CreditCard size={12} />
              </span>
              <h3 className="font-extrabold text-sm text-zinc-800 dark:text-zinc-200">
                {t('paymentMethodHeading')}
              </h3>
            </div>

            <div className="space-y-2">
              <label
                className={`flex items-center justify-between border p-3.5 rounded-2xl cursor-pointer transition-all ${
                  paymentMethod === 'cod'
                    ? 'border-emerald-500 bg-emerald-50/10'
                    : 'border-zinc-200 dark:border-zinc-850 hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
                }`}
              >
                <div className="flex items-center space-x-3 text-xs">
                  <span className="text-lg">💵</span>
                  <div>
                    <span className="font-bold text-zinc-800 dark:text-zinc-200">
                      {language === 'mr' ? 'घरपोच रोख रक्कम (Cash on Delivery)' : language === 'hi' ? 'घर बैठे नकद (Cash on Delivery)' : 'Cash on Delivery (COD)'}
                    </span>
                    <span className="text-[10px] text-zinc-400 block">
                      {language === 'mr' ? 'ऑर्डर मिळाल्यावर रोख पैसे द्या' : language === 'hi' ? 'ऑर्डर मिलने पर नकद भुगतान करें' : 'Pay via physical cash at your doorstep upon delivery'}
                    </span>
                  </div>
                </div>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="accent-emerald-600"
                />
              </label>

              <label
                className={`flex items-center justify-between border p-3.5 rounded-2xl cursor-pointer transition-all ${
                  paymentMethod === 'upi'
                    ? 'border-emerald-500 bg-emerald-50/10'
                    : 'border-zinc-200 dark:border-zinc-850 hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
                }`}
              >
                <div className="flex items-center space-x-3 text-xs">
                  <span className="text-lg">📱</span>
                  <div>
                    <span className="font-bold text-zinc-800 dark:text-zinc-200">
                      {language === 'mr' ? 'घरपोच UPI (UPI Doorstep Option)' : language === 'hi' ? 'घर बैठे UPI (UPI Doorstep Option)' : 'UPI Doorstep Option'}
                    </span>
                    <span className="text-[10px] text-zinc-400 block">
                      {language === 'mr' ? 'वितरकाकडे QR कोड स्कॅन करून पैसे द्या' : language === 'hi' ? 'वितरक के QR कोड को स्कैन करके भुगतान करें' : 'Scan delivery agent\'s QR code or pay via any UPI app upon delivery'}
                    </span>
                  </div>
                </div>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'upi'}
                  onChange={() => setPaymentMethod('upi')}
                  className="accent-emerald-600"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Receipt Sidebar summary column */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 space-y-6">
            <h3 className="font-extrabold text-sm text-zinc-800 dark:text-zinc-200 font-sans border-b border-zinc-200 dark:border-zinc-800 pb-3 flex items-center space-x-2">
              <ShoppingBag size={16} className="text-emerald-600" />
              <span>Checkout Summary</span>
            </h3>

            {/* List of checkout items */}
            <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
              {cart.map((item, idx) => {
                const name = language === 'mr' ? item.product.nameMarathi : language === 'hi' ? item.product.nameHindi : item.product.name;
                const price = item.product.discountPrice || item.product.price;
                const ratio = parseUnitRatio(item.selectedUnit, item.product.unit);
                const computed = Math.round(price * ratio);

                return (
                  <div key={idx} className="flex justify-between items-center text-xs">
                    <div className="min-w-0 pr-2">
                      <p className="font-bold text-zinc-800 dark:text-zinc-200 truncate">{name}</p>
                      <span className="text-[10px] text-zinc-400 font-mono">
                        {item.selectedUnit} × {item.quantity}
                      </span>
                    </div>
                    <span className="font-mono text-zinc-800 dark:text-zinc-200 font-semibold">
                      ₹{computed * item.quantity}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Price Calculations */}
            <div className="space-y-2 text-xs border-t border-zinc-200 dark:border-zinc-800 pt-4">
              <div className="flex justify-between text-zinc-500">
                <span>Subtotal</span>
                <span className="font-mono">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-zinc-500">
                <span>Delivery Charge</span>
                <span className="font-mono">
                  {deliveryCharge === 0 ? (
                    <span className="text-emerald-600 font-bold">FREE</span>
                  ) : (
                    `₹${deliveryCharge}`
                  )}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-red-500 font-bold">
                  <span>Coupon Discount</span>
                  <span className="font-mono">-₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-extrabold text-zinc-900 dark:text-white pt-3 border-t border-zinc-200 dark:border-zinc-800">
                <span>Total Amount Due</span>
                <span className="font-mono text-emerald-700 dark:text-emerald-400 text-base">₹{grandTotal}</span>
              </div>
            </div>

            {/* Big Place Order Button */}
            <button
              id="confirm-place-order-btn"
              onClick={handlePlaceOrder}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3.5 rounded-xl shadow-md transition-all active:scale-95 flex items-center justify-center space-x-2 cursor-pointer text-sm"
            >
              <ShieldCheck size={16} />
              <span>{t('placeOrder')}</span>
            </button>

            {/* Secure payment message */}
            <div className="text-[10px] text-center text-zinc-400 font-sans">
              🔒 SSL Encrypted Checkout. Direct local agri-couriers.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
