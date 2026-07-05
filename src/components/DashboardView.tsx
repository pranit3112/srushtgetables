import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { User, Award, Users, MapPin, ClipboardList, Heart, BellRing, Copy, Check, Eye, Trash2, Plus, Mail, Phone, LogIn, UserPlus } from 'lucide-react';

export const DashboardView: React.FC = () => {
  const {
    language,
    userProfile,
    updateUserProfile,
    orders,
    wishlist,
    products,
    setSelectedProduct,
    setScreen,
    currentUserEmail,
    loginUser,
    signupUser,
    logoutUser,
    customerAccounts,
    t,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'wishlist' | 'loyalty'>('orders');

  const [copied, setCopied] = useState(false);
  const [profileName, setProfileName] = useState(userProfile.name);
  const [profileEmail, setProfileEmail] = useState(userProfile.email);
  const [profileSuccess, setProfileSuccess] = useState(false);
  const [newAddressText, setNewAddressText] = useState('');

  // Synchronize profile states when user logs in/out/switches
  useEffect(() => {
    setProfileName(userProfile.name);
    setProfileEmail(userProfile.email);
  }, [userProfile]);

  // Inline Auth States (for logged out state)
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [authEmail, setAuthEmail] = useState('');
  const [authName, setAuthName] = useState('');
  const [authPhone, setAuthPhone] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  const handleInlineAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (!authEmail.trim()) {
      setAuthError('Please enter your email ID.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(authEmail.trim())) {
      setAuthError('Please enter a valid email address.');
      return;
    }

    if (authMode === 'login') {
      const success = await loginUser(authEmail.trim());
      if (success) {
        setAuthSuccess('Successfully logged in! Welcome back. 🎉');
        setAuthEmail('');
      } else {
        setAuthError('Email ID not found. Create a new account below!');
      }
    } else {
      if (!authName.trim()) {
        setAuthError('Please enter your full name.');
        return;
      }
      await signupUser(authName.trim(), authEmail.trim(), authPhone.trim());
      setAuthSuccess('Account created successfully! Welcome. 🥬');
      setAuthEmail('');
      setAuthName('');
      setAuthPhone('');
    }
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddressText.trim()) return;
    // Prevent duplicates
    if (userProfile.savedAddresses.includes(newAddressText.trim())) {
      setNewAddressText('');
      return;
    }
    updateUserProfile({
      savedAddresses: [...userProfile.savedAddresses, newAddressText.trim()]
    });
    setNewAddressText('');
  };

  const handleRemoveAddress = (addressToRemove: string) => {
    updateUserProfile({
      savedAddresses: userProfile.savedAddresses.filter(addr => addr !== addressToRemove)
    });
  };

  // Notifications Toggles
  const [notifs, setNotifs] = useState({ email: true, sms: true, whatsapp: false });

  const handleCopyCode = () => {
    navigator.clipboard.writeText(userProfile.referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({ name: profileName, email: profileEmail });
    setProfileSuccess(true);
    setTimeout(() => setProfileSuccess(false), 2500);
  };

  // Filter products that are in the wishlist
  const wishlistedItems = products.filter((p) => wishlist.includes(p.id));

  if (!currentUserEmail) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-6">
        <span className="text-6xl animate-pulse">🥬</span>
        <div>
          <h2 className="text-2xl font-extrabold text-zinc-900 dark:text-white font-sans tracking-tight">
            Customer Dashboard
          </h2>
          <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
            Please login or create a new account to manage your profile, view orders, track address locations, and redeem loyalty rewards.
          </p>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl p-6 shadow-xl text-left space-y-5">
          <div className="flex border-b border-zinc-100 dark:border-zinc-800 pb-1">
            <button
              type="button"
              onClick={() => {
                setAuthError('');
                setAuthSuccess('');
                setAuthMode('login');
              }}
              className={`flex-1 pb-3 text-xs font-black uppercase font-mono tracking-wider border-b-2 transition-all cursor-pointer ${
                authMode === 'login'
                  ? 'border-emerald-600 text-emerald-600 font-bold'
                  : 'border-transparent text-zinc-400 hover:text-zinc-600'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthError('');
                setAuthSuccess('');
                setAuthMode('signup');
              }}
              className={`flex-1 pb-3 text-xs font-black uppercase font-mono tracking-wider border-b-2 transition-all cursor-pointer ${
                authMode === 'signup'
                  ? 'border-emerald-600 text-emerald-600 font-bold'
                  : 'border-transparent text-zinc-400 hover:text-zinc-600'
              }`}
            >
              New Account
            </button>
          </div>

          <form onSubmit={handleInlineAuthSubmit} className="space-y-4">
            {authError && (
              <div className="p-3 text-xs font-bold text-red-600 bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/40 rounded-xl">
                ⚠️ {authError}
              </div>
            )}

            {authSuccess && (
              <div className="p-3 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 rounded-xl">
                🎉 {authSuccess}
              </div>
            )}

            <div className="space-y-3">
              {authMode === 'signup' && (
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase font-mono tracking-wider">Full Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={authName}
                      onChange={(e) => setAuthName(e.target.value)}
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
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder="e.g. shirolepranit3112@gmail.com"
                    className="w-full pl-9 pr-3 py-2 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-800 dark:text-white focus:outline-emerald-500"
                  />
                  <Mail size={14} className="absolute left-3 top-3 text-zinc-400" />
                </div>
              </div>

              {authMode === 'signup' && (
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase font-mono tracking-wider">Phone Number</label>
                  <div className="relative">
                    <input
                      type="tel"
                      value={authPhone}
                      onChange={(e) => setAuthPhone(e.target.value)}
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
              {authMode === 'login' ? <LogIn size={14} /> : <UserPlus size={14} />}
              <span>{authMode === 'login' ? 'Login' : 'Create Account'}</span>
            </button>
          </form>

          {/* Available customer profiles list */}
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
                      setAuthEmail(acc.email);
                      setAuthMode('login');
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
      {/* Upper Welcome Header */}
      <div className="bg-emerald-600 dark:bg-emerald-850 rounded-3xl p-6 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-md transition-colors duration-200">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-3xl font-bold border border-white/20">
            {userProfile.name.charAt(0)}
          </div>
          <div>
            <h2 className="text-xl font-bold font-sans">
              {language === 'mr' ? `स्वागत आहे, ${userProfile.name}!` : language === 'hi' ? `स्वागत है, ${userProfile.name}!` : `Welcome back, ${userProfile.name}!`}
            </h2>
            <p className="text-xs text-emerald-100 font-sans mt-0.5">
              Premium Fresh Green Club Member • Registered {userProfile.phone}
            </p>
          </div>
        </div>
        <div className="flex space-x-2 bg-white/10 p-2.5 rounded-2xl border border-white/10 text-xs">
          <div className="text-center px-3 border-r border-white/20">
            <span className="block text-emerald-100 text-[9px] uppercase font-mono">Loyalty Wallet</span>
            <span className="font-mono text-lg font-black">{userProfile.loyaltyPoints} pts</span>
          </div>
          <div className="text-center px-3">
            <span className="block text-emerald-100 text-[9px] uppercase font-mono">Referred Friends</span>
            <span className="font-mono text-lg font-black">{userProfile.referredCount} friends</span>
          </div>
        </div>
      </div>

      {/* Main Grid split */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-8">
        {/* Navigation tabs column */}
        <div className="md:col-span-3 space-y-2">
          {[
            { id: 'orders', label: 'Order History', icon: <ClipboardList size={16} /> },
            { id: 'profile', label: 'My Profile', icon: <User size={16} /> },
            { id: 'wishlist', label: `Saved Wishlist (${wishlistedItems.length})`, icon: <Heart size={16} /> },
            { id: 'loyalty', label: 'Loyalty & Referrals', icon: <Award size={16} /> },
          ].map((tab) => (
            <button
              key={tab.id}
              id={`tab-btn-${tab.id}`}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full text-left px-4 py-3 rounded-2xl text-xs font-bold transition-all flex items-center space-x-3 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}

          {/* Quick shop button */}
          <button
            onClick={() => setScreen('home')}
            className="w-full mt-6 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 font-extrabold text-xs py-3 rounded-2xl hover:bg-emerald-600 hover:text-white transition-all cursor-pointer"
          >
            🥦 Return to Store
          </button>
        </div>

        {/* Content Column */}
        <div className="md:col-span-9 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl p-6 shadow-xs min-h-[400px]">
          {/* Order History Panel */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h3 className="text-base font-extrabold text-zinc-800 dark:text-white font-sans flex items-center space-x-2">
                <ClipboardList size={18} className="text-emerald-600" />
                <span>Purchase History & Tracking</span>
              </h3>

              {(() => {
                const userOrders = orders.filter(
                  (ord) => ord.userEmail?.toLowerCase() === currentUserEmail?.toLowerCase()
                );
                if (userOrders.length === 0) {
                  return <p className="text-xs text-zinc-400 italic">You haven't placed any orders yet.</p>;
                }
                return (
                  <div className="space-y-4">
                    {userOrders.map((ord) => (
                      <div
                        key={ord.id}
                        id={`order-history-${ord.id}`}
                        className="border border-zinc-100 dark:border-zinc-800 rounded-2xl p-4 bg-zinc-50/50 dark:bg-zinc-950/40 space-y-3"
                      >
                        <div className="flex justify-between items-center flex-wrap gap-2 text-xs border-b border-zinc-200 dark:border-zinc-800 pb-2">
                          <div>
                            <span className="font-mono font-bold text-zinc-800 dark:text-zinc-200">{ord.id}</span>
                            <span className="text-zinc-400 ml-2">
                              • {new Date(ord.timestamp).toLocaleDateString()}
                            </span>
                          </div>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase font-mono ${
                              ord.status === 'delivered'
                                ? 'bg-green-100 text-green-800 dark:bg-emerald-950/50 dark:text-emerald-400'
                                : ord.status === 'cancelled'
                                ? 'bg-red-100 text-red-800 dark:bg-red-950/50 dark:text-red-400'
                                : 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-400 animate-pulse'
                            }`}
                          >
                            {ord.status.replace(/_/g, ' ')}
                          </span>
                        </div>

                        {/* Items and prices list */}
                        <div className="space-y-1 text-xs">
                          {ord.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between">
                              <span className="text-zinc-600 dark:text-zinc-400">
                                {item.name} <span className="text-zinc-400">({item.unit} × {item.quantity})</span>
                              </span>
                              <span className="font-mono text-zinc-700 dark:text-zinc-300">₹{item.price * item.quantity}</span>
                            </div>
                          ))}
                        </div>

                        {/* Summary details */}
                        <div className="flex justify-between items-center text-xs pt-2 border-t border-zinc-100 dark:border-zinc-800">
                          <span className="text-zinc-400">Paid via {ord.paymentMethod.toUpperCase()}</span>
                          <div className="flex items-center space-x-3">
                            <span className="font-mono font-bold text-zinc-900 dark:text-white">
                              Total: ₹{ord.total}
                            </span>
                            {ord.status !== 'delivered' && ord.status !== 'cancelled' && (
                              <button
                                onClick={() => setScreen('tracking')}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[10px] uppercase font-mono px-3 py-1 rounded-lg transition-colors cursor-pointer"
                              >
                                Track Live
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>
          )}

          {/* Profile Edit Panel */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <h3 className="text-base font-extrabold text-zinc-800 dark:text-white font-sans flex items-center space-x-2">
                <User size={18} className="text-emerald-600" />
                <span>Customer Profile Details</span>
              </h3>

              <form onSubmit={handleSaveProfile} className="space-y-4 max-w-md">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-zinc-500 uppercase font-mono">Full Name</label>
                  <input
                    id="profile-name-input"
                    type="text"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 p-2.5 rounded-xl text-xs font-sans text-zinc-800 dark:text-white focus:outline-emerald-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-zinc-500 uppercase font-mono">Email Address</label>
                  <input
                    id="profile-email-input"
                    type="email"
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                    className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 p-2.5 rounded-xl text-xs font-sans text-zinc-800 dark:text-white focus:outline-emerald-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-zinc-500 uppercase font-mono">Phone Number (Verified)</label>
                  <input
                    disabled
                    type="text"
                    value={userProfile.phone}
                    className="w-full bg-zinc-100 dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-800 p-2.5 rounded-xl text-xs font-sans text-zinc-500 cursor-not-allowed"
                  />
                </div>

                {profileSuccess && (
                  <p className="text-xs text-emerald-600 font-bold">✓ Profile updated successfully!</p>
                )}

                <button
                  id="save-profile-btn"
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-2 rounded-xl transition-colors cursor-pointer"
                >
                  Save Profile Changes
                </button>
              </form>

              {/* Notification Toggles */}
              <div className="border-t border-zinc-100 dark:border-zinc-800 pt-6 space-y-4">
                <h4 className="text-xs font-black uppercase text-zinc-700 dark:text-zinc-300 font-mono flex items-center space-x-1.5">
                  <BellRing size={14} className="text-emerald-600" />
                  <span>Communication & Notification Settings</span>
                </h4>
                <div className="space-y-2 text-xs">
                  {[
                    { key: 'email', label: 'Receive GST invoices & offer emails' },
                    { key: 'sms', label: 'Receive OTP & live dispatch SMS notifications' },
                    { key: 'whatsapp', label: 'Get delivery partner links on WhatsApp' },
                  ].map((notif) => (
                    <label key={notif.key} className="flex items-center space-x-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={(notifs as any)[notif.key]}
                        onChange={(e) => setNotifs({ ...notifs, [notif.key]: e.target.checked })}
                        className="accent-emerald-600"
                      />
                      <span className="text-zinc-600 dark:text-zinc-300 font-sans">{notif.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Saved addresses catalog */}
              <div className="border-t border-zinc-100 dark:border-zinc-800 pt-6 space-y-3">
                <h4 className="text-xs font-black uppercase text-zinc-700 dark:text-zinc-300 font-mono flex items-center space-x-1.5">
                  <MapPin size={14} className="text-emerald-600" />
                  <span>Your Saved Locations</span>
                </h4>
                <div className="space-y-2">
                  {userProfile.savedAddresses.length === 0 ? (
                    <p className="text-xs text-zinc-400 italic">No saved addresses. Add one below!</p>
                  ) : (
                    userProfile.savedAddresses.map((addr, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between bg-zinc-50 dark:bg-zinc-800/40 p-2.5 rounded-xl border border-zinc-100 dark:border-zinc-800 gap-2"
                      >
                        <div className="flex items-start space-x-2">
                          <MapPin size={14} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                          <span className="text-xs text-zinc-600 dark:text-zinc-300 font-sans">{addr}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveAddress(addr)}
                          className="text-zinc-400 hover:text-red-500 p-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors cursor-pointer flex-shrink-0"
                          title="Delete Address"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    ))
                  )}
                </div>

                {/* Add new address form */}
                <div className="flex gap-2 pt-1.5">
                  <input
                    type="text"
                    value={newAddressText}
                    onChange={(e) => setNewAddressText(e.target.value)}
                    placeholder="Enter full address details (e.g., Pune - 411038)"
                    className="flex-1 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 px-3 py-2 rounded-xl text-xs font-sans text-zinc-800 dark:text-white focus:outline-emerald-500"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        const pseudoEvent = { preventDefault: () => {} } as React.FormEvent;
                        handleAddAddress(pseudoEvent);
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleAddAddress}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 rounded-xl flex items-center space-x-1 cursor-pointer transition-colors"
                  >
                    <Plus size={14} />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Saved Wishlist Panel */}
          {activeTab === 'wishlist' && (
            <div className="space-y-6">
              <h3 className="text-base font-extrabold text-zinc-800 dark:text-white font-sans flex items-center space-x-2">
                <Heart size={18} className="text-red-500" />
                <span>My Saved Favorites ({wishlistedItems.length})</span>
              </h3>

              {wishlistedItems.length === 0 ? (
                <p className="text-xs text-zinc-400 italic">No products in your wishlist yet. Save items by tapping the heart icon on any product.</p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {wishlistedItems.map((p) => {
                    const name = language === 'mr' ? p.nameMarathi : language === 'hi' ? p.nameHindi : p.name;
                    return (
                      <div
                        key={p.id}
                        id={`wishlist-card-${p.id}`}
                        onClick={() => setSelectedProduct(p)}
                        className="bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-3.5 flex flex-col items-center text-center cursor-pointer hover:shadow-xs transition-shadow"
                      >
                        <img
                          src={p.image}
                          alt=""
                          className="w-16 h-16 rounded-xl object-cover"
                        />
                        <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200 mt-2 line-clamp-1">
                          {name}
                        </h4>
                        <span className="text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-400 mt-0.5">
                          ₹{p.price} / {p.unit}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProduct(p);
                          }}
                          className="mt-3 flex items-center space-x-1 px-3 py-1 bg-white dark:bg-zinc-800 hover:bg-emerald-600 hover:text-white text-[10px] font-bold rounded-lg border border-zinc-200 dark:border-zinc-700 transition-all text-zinc-700"
                        >
                          <Eye size={10} />
                          <span>View Item</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Loyalty and Referral Panel */}
          {activeTab === 'loyalty' && (
            <div className="space-y-6">
              {/* Loyalty progress circle */}
              <div className="bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-800 p-5 rounded-3xl grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                <div className="md:col-span-4 flex justify-center">
                  {/* Gauge dial */}
                  <div className="relative w-28 h-28 flex items-center justify-center rounded-full bg-emerald-600 text-white shadow-md">
                    <div className="absolute inset-2.5 rounded-full border border-dashed border-emerald-400" />
                    <div className="text-center">
                      <span className="text-2xl font-black font-mono block">{userProfile.loyaltyPoints}</span>
                      <span className="text-[9px] uppercase font-mono tracking-wider text-emerald-100 block">Total Points</span>
                    </div>
                  </div>
                </div>
                <div className="md:col-span-8 text-center md:text-left space-y-2">
                  <h4 className="text-sm font-extrabold text-emerald-800 dark:text-emerald-400 font-sans">
                    {t('loyaltyPoints')}
                  </h4>
                  <p className="text-xs text-zinc-600 dark:text-zinc-300">
                    {t('pointsDesc')}
                  </p>
                  <p className="text-[10px] text-zinc-400 font-mono bg-white dark:bg-zinc-900 px-2 py-1 rounded border border-zinc-100 dark:border-zinc-800 w-max">
                    💡 100 Points = ₹10 Wallet Cash Discount
                  </p>
                </div>
              </div>

              {/* Refer and earn panel */}
              <div className="border-t border-zinc-100 dark:border-zinc-800 pt-6 space-y-4">
                <h3 className="text-sm font-extrabold text-zinc-800 dark:text-white font-sans flex items-center space-x-2">
                  <Users size={18} className="text-emerald-600" />
                  <span>{t('referEarn')}</span>
                </h3>
                <p className="text-xs text-zinc-500">{t('referDesc')}</p>

                {/* Refer copy input */}
                <div className="flex max-w-sm space-x-2 bg-zinc-50 dark:bg-zinc-950 p-2 rounded-2xl border border-zinc-200 dark:border-zinc-800">
                  <span className="text-xs font-mono font-black text-emerald-700 dark:text-emerald-400 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950">
                    {userProfile.referralCode}
                  </span>
                  <button
                    id="copy-ref-btn"
                    onClick={handleCopyCode}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-1.5 px-3 rounded-lg flex items-center justify-center space-x-1 cursor-pointer"
                  >
                    {copied ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copied ? 'Copied!' : 'Copy Code'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
