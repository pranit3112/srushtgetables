import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Product, Coupon, OrderStatus, Order } from '../types';
import { ShieldCheck, Plus, Pencil, Tag, RefreshCw, BarChart2, DollarSign, ShoppingBag, Users, AlertTriangle, Check, LogIn } from 'lucide-react';

export const AdminDashboardView: React.FC = () => {
  const {
    products,
    orders,
    coupons,
    addOrUpdateProduct,
    deleteProduct,
    addCoupon,
    updateOrderStatus,
    updateProductStock,
    updateProductPrice,
    customerAccounts,
    language,
    t,
  } = useStore();

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminPasscode, setAdminPasscode] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState<'analytics' | 'products' | 'orders' | 'coupons'>('analytics');

  // --- State for Product Management ---
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [newStock, setNewStock] = useState<number>(0);
  const [newPrice, setNewPrice] = useState<number>(0);
  const [newDiscount, setNewDiscount] = useState<number>(0);

  // --- State for Add New Product ---
  const [showAddForm, setShowAddForm] = useState(false);
  const [addName, setAddName] = useState('');
  const [addNameHindi, setAddNameHindi] = useState('');
  const [addNameMarathi, setAddNameMarathi] = useState('');
  const [addCategory, setAddCategory] = useState<'leafy' | 'root' | 'fruits' | 'herbs' | 'organic' | 'seasonal'>('leafy');
  const [addPrice, setAddPrice] = useState<number>(30);
  const [addUnit, setAddUnit] = useState('500g');
  const [addStock, setAddStock] = useState<number>(50);
  const [addImage, setAddImage] = useState('https://images.unsplash.com/photo-1595855759920-86582396756a?w=600');

  // --- State for Coupon Management ---
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponVal, setNewCouponVal] = useState<number>(20);
  const [newCouponType, setNewCouponType] = useState<'percent' | 'fixed'>('percent');
  const [newCouponMin, setNewCouponMin] = useState<number>(200);
  const [newCouponDesc, setNewCouponDesc] = useState('');
  const [couponSuccess, setCouponSuccess] = useState(false);

  // --- Admin Login Validator ---
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPasscode === 'puneveg' || adminPasscode === 'admin') {
      setIsAdminLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Incorrect passcode. Use "puneveg" or "admin" to log in.');
    }
  };

  // --- Save Product Edits ---
  const handleSaveProductEdits = (productId: string) => {
    updateProductStock(productId, newStock);
    updateProductPrice(productId, newPrice, newDiscount || undefined);
    setEditingProduct(null);
  };

  // --- Add Product Handler ---
  const handleAddNewProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addName.trim()) return;

    const newProduct: Product = {
      id: `p-${Date.now()}`,
      name: addName,
      nameHindi: addNameHindi || addName,
      nameMarathi: addNameMarathi || addName,
      category: addCategory,
      price: addPrice,
      unit: addUnit,
      availableUnits: [addUnit],
      stock: addStock,
      image: addImage,
      images: [addImage],
      description: `Premium organically grown ${addName}. Sorted locally for quality check.`,
      descriptionHindi: `प्रीमियम रूप से विकसित ${addName}। गुणवत्ता जांच के लिए स्थानीय रूप से छांटा गया।`,
      descriptionMarathi: `प्रीमियम पणे पिकवलेले ${addName}. चांगल्या दर्जासाठी स्थानिक रित्या निवडलेले.`,
      nutrition: { calories: '30 kcal', protein: '1.2g', carbs: '6g', fiber: '1.5g' },
      storage: 'Keep in refrigerator. Consume fresh.',
      storageHindi: 'रेफ्रिजरेटर में रखें। ताजा सेवन करें।',
      storageMarathi: 'फ्रिज मध्ये ठेवावे. ताजेच खावे.',
      rating: 4.5,
      reviews: [],
    };

    addOrUpdateProduct(newProduct);
    setShowAddForm(false);
    // Reset form
    setAddName('');
    setAddNameHindi('');
    setAddNameMarathi('');
    setAddPrice(30);
    setAddStock(50);
  };

  // --- Add Coupon Handler ---
  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim()) return;

    const coupon: Coupon = {
      code: newCouponCode.toUpperCase().trim(),
      discountType: newCouponType,
      value: newCouponVal,
      minOrder: newCouponMin,
      description: newCouponDesc || `Get ₹${newCouponVal} off on orders above ₹${newCouponMin}`,
      descriptionHindi: `₹${newCouponMin} से अधिक के ऑर्डर पर ₹${newCouponVal} की छूट`,
      descriptionMarathi: `₹${newCouponMin} पेक्षा जास्त ऑर्डर्सवर ₹${newCouponVal} सूट`,
    };

    addCoupon(coupon);
    setCouponSuccess(true);
    setNewCouponCode('');
    setNewCouponDesc('');
    setTimeout(() => setCouponSuccess(false), 2000);
  };

  // --- Calculations for Analytics ---
  const totalRevenue = orders.reduce((sum, ord) => sum + ord.total, 0);
  const totalItemsSold = orders.reduce((sum, ord) => sum + ord.items.reduce((s, i) => s + i.quantity, 0), 0);
  const averageOrderVal = orders.length > 0 ? Math.round(totalRevenue / orders.length) : 0;
  const lowStockProducts = products.filter((p) => p.stock <= 5);

  // --- Login Screen ---
  if (!isAdminLoggedIn) {
    return (
      <div className="max-w-md mx-auto my-12 p-6 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl shadow-xl text-center space-y-6">
        <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center mx-auto text-3xl border border-emerald-200">
          🔐
        </div>
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white font-sans tracking-tight">
            Unlock Admin Console
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 font-sans mt-1">
            Access analytics, daily pricing, stock replenishment, and coupon codes.
          </p>
        </div>

        <form onSubmit={handleAdminLogin} className="space-y-4">
          <div className="space-y-1 text-left">
            <label className="block text-[10px] uppercase font-bold text-zinc-500">Security Passcode</label>
            <input
              id="admin-pass-input"
              type="password"
              placeholder="Enter 'puneveg' or 'admin'"
              value={adminPasscode}
              onChange={(e) => setAdminPasscode(e.target.value)}
              className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 p-2.5 rounded-xl text-xs text-center font-mono focus:outline-emerald-500"
            />
          </div>
          {loginError && <p className="text-[10px] text-red-500 font-bold">{loginError}</p>}
          <button
            id="admin-login-btn"
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-2.5 rounded-xl text-xs flex items-center justify-center space-x-1 cursor-pointer transition-all active:scale-95 shadow-xs"
          >
            <LogIn size={14} />
            <span>Login as Store Admin</span>
          </button>
        </form>

        <p className="text-[10px] text-zinc-400 font-mono">
          Demo Credentials: Use <b>puneveg</b> or <b>admin</b> to quickly log in.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-6 mb-8">
        <div>
          <span className="text-[10px] uppercase font-mono bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 px-2.5 py-1 rounded-md font-bold">
            🔒 SECURE STORE CONSOLE
          </span>
          <h2 className="text-2xl font-black text-zinc-950 dark:text-white mt-1.5 font-sans tracking-tight">
            Fresh Vegetable Store Console
          </h2>
        </div>
        <button
          onClick={() => setIsAdminLoggedIn(false)}
          className="text-xs font-bold text-zinc-500 hover:text-red-500 border border-zinc-200 dark:border-zinc-700 px-3 py-1.5 rounded-xl transition-colors cursor-pointer bg-white dark:bg-zinc-800"
        >
          Logout Admin
        </button>
      </div>

      {/* Admin Tabs control */}
      <div className="flex space-x-2 border-b border-zinc-200 dark:border-zinc-800 pb-3 overflow-x-auto scrollbar-none mb-6">
        {[
          { id: 'analytics', label: 'Revenue & Analytics', icon: <BarChart2 size={14} /> },
          { id: 'products', label: 'Inventory & Pricing', icon: <Plus size={14} /> },
          { id: 'orders', label: 'Customer Orders', icon: <ShoppingBag size={14} /> },
          { id: 'coupons', label: 'Promo Coupons', icon: <Tag size={14} /> },
        ].map((tab) => (
          <button
            key={tab.id}
            id={`admin-tab-${tab.id}`}
            onClick={() => setActiveTab(tab.id as any)}
            className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 cursor-pointer ${
              activeTab === tab.id
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Contents: 1. Analytics & Revenue */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          {/* Bento grid scorecard */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-4 rounded-3xl flex items-center space-x-3 shadow-xs">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 rounded-2xl">
                <DollarSign size={20} />
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 block uppercase font-mono">Gross Sales</span>
                <span className="text-lg font-black font-mono text-zinc-900 dark:text-white">₹{totalRevenue}</span>
              </div>
            </div>

            <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-4 rounded-3xl flex items-center space-x-3 shadow-xs">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 rounded-2xl">
                <ShoppingBag size={20} />
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 block uppercase font-mono">Total Orders</span>
                <span className="text-lg font-black font-mono text-zinc-900 dark:text-white">{orders.length} orders</span>
              </div>
            </div>

            <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-4 rounded-3xl flex items-center space-x-3 shadow-xs">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 rounded-2xl">
                <RefreshCw size={20} />
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 block uppercase font-mono">Average Ticket</span>
                <span className="text-lg font-black font-mono text-zinc-900 dark:text-white">₹{averageOrderVal}</span>
              </div>
            </div>

            <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-4 rounded-3xl flex items-center space-x-3 shadow-xs">
              <div className="p-3 bg-blue-50 dark:bg-blue-950/20 text-blue-600 rounded-2xl">
                <Users size={20} />
              </div>
              <div>
                <span className="text-[10px] text-blue-500 block uppercase font-mono">Customers Created</span>
                <span className="text-lg font-black font-mono text-blue-600 dark:text-blue-400">{customerAccounts.length} profiles</span>
              </div>
            </div>

            <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-4 rounded-3xl flex items-center space-x-3 shadow-xs col-span-2 lg:col-span-1">
              <div className="p-3 bg-orange-50 dark:bg-orange-950/20 text-orange-600 rounded-2xl">
                <AlertTriangle size={20} />
              </div>
              <div>
                <span className="text-[10px] text-orange-500 block uppercase font-mono">Low Stocks</span>
                <span className="text-lg font-black font-mono text-orange-600">{lowStockProducts.length} items</span>
              </div>
            </div>
          </div>

          {/* Low Stock Alerts and Sales Curve */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Sales Chart SVG representation */}
            <div className="md:col-span-8 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-5 rounded-3xl shadow-xs">
              <h3 className="text-xs font-black uppercase text-zinc-500 font-mono tracking-wider mb-4">
                📈 Pune Agri-Hub Daily Revenue curves
              </h3>
              {/* Custom SVG line chart */}
              <div className="relative h-44 w-full bg-zinc-50 dark:bg-zinc-950 rounded-2xl p-4 overflow-hidden">
                <svg className="w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
                  {/* Grid lines */}
                  <line x1="0" y1="20" x2="400" y2="20" stroke="#f1f5f9" strokeWidth="0.5" className="dark:stroke-zinc-800" />
                  <line x1="0" y1="50" x2="400" y2="50" stroke="#f1f5f9" strokeWidth="0.5" className="dark:stroke-zinc-800" />
                  <line x1="0" y1="80" x2="400" y2="80" stroke="#f1f5f9" strokeWidth="0.5" className="dark:stroke-zinc-800" />
                  
                  {/* Revenue Curve line */}
                  <path
                    d="M 10,85 Q 80,60 150,75 T 280,30 T 390,15"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    className="animate-drawCurve"
                  />
                  {/* Gradient area */}
                  <path
                    d="M 10,85 Q 80,60 150,75 T 280,30 T 390,15 L 390,100 L 10,100 Z"
                    fill="url(#emerald-gradient)"
                    opacity="0.15"
                  />
                  <defs>
                    <linearGradient id="emerald-gradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {/* Data points */}
                  <circle cx="150" cy="75" r="4" fill="#10b981" />
                  <circle cx="280" cy="30" r="4" fill="#10b981" />
                  <circle cx="390" cy="15" r="5" fill="#047857" stroke="white" strokeWidth="2" />
                </svg>
                {/* Labels */}
                <div className="absolute bottom-2 inset-x-4 flex justify-between text-[8px] text-zinc-400 font-mono">
                  <span>Mon (₹240)</span>
                  <span>Wed (₹450)</span>
                  <span>Fri (₹890)</span>
                  <span>Sun (₹{totalRevenue} Gross)</span>
                </div>
              </div>
            </div>

            {/* Low Stock replenishment panel */}
            <div className="md:col-span-4 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-5 rounded-3xl shadow-xs space-y-4 max-h-64 overflow-y-auto">
              <h3 className="text-xs font-black uppercase text-zinc-500 font-mono tracking-wider flex items-center space-x-1">
                <AlertTriangle size={14} className="text-orange-500" />
                <span>Low Stock Alerts</span>
              </h3>

              {lowStockProducts.length === 0 ? (
                <p className="text-xs text-green-600 font-semibold italic">✓ All inventory levels normal!</p>
              ) : (
                <div className="space-y-2">
                  {lowStockProducts.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between text-xs bg-orange-50/50 dark:bg-orange-950/20 border border-orange-100 dark:border-orange-900/40 p-2 rounded-xl"
                    >
                      <div className="truncate pr-2">
                        <p className="font-bold text-zinc-800 dark:text-zinc-200">{p.name}</p>
                        <span className="text-[10px] text-orange-600 font-mono">Stock Left: {p.stock} units</span>
                      </div>
                      <button
                        onClick={() => {
                          setActiveTab('products');
                          setEditingProduct(p);
                          setNewStock(15);
                          setNewPrice(p.price);
                          setNewDiscount(p.discountPrice || 0);
                        }}
                        className="bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-[9px] px-2.5 py-1 rounded-lg font-mono uppercase cursor-pointer"
                      >
                        REFILL
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Registered Customers Database Panel */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-5 rounded-3xl shadow-xs space-y-4">
            <h3 className="text-xs font-black uppercase text-zinc-500 font-mono tracking-wider flex items-center space-x-1.5">
              <Users size={14} className="text-blue-600" />
              <span>Registered Customers Database ({customerAccounts.length} profiles created)</span>
            </h3>

            {customerAccounts.length === 0 ? (
              <p className="text-xs text-zinc-400 italic font-sans">No customer profiles created yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-zinc-100 dark:border-zinc-800 text-zinc-400 font-mono uppercase text-[9px] tracking-wider">
                      <th className="pb-2 font-black">Customer Name</th>
                      <th className="pb-2 font-black">Email Address</th>
                      <th className="pb-2 font-black">Phone</th>
                      <th className="pb-2 font-black">Loyalty Balance</th>
                      <th className="pb-2 font-black">Addresses Saved</th>
                      <th className="pb-2 font-black">Referral Code</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-50 dark:divide-zinc-850/50">
                    {customerAccounts.map((acc) => (
                      <tr key={acc.email} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-850/20 transition-colors">
                        <td className="py-2.5 font-bold text-zinc-800 dark:text-zinc-200">{acc.name}</td>
                        <td className="py-2.5 font-mono text-zinc-500 dark:text-zinc-400">{acc.email}</td>
                        <td className="py-2.5 font-mono text-zinc-500 dark:text-zinc-400">{acc.phone}</td>
                        <td className="py-2.5">
                          <span className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 font-extrabold px-2 py-0.5 rounded-md font-mono text-[10px]">
                            {acc.loyaltyPoints} pts
                          </span>
                        </td>
                        <td className="py-2.5 text-zinc-500 dark:text-zinc-400">
                          {acc.savedAddresses.length > 0 ? (
                            <span className="truncate max-w-xs block" title={acc.savedAddresses.join(', ')}>
                              {acc.savedAddresses.length} saved ({acc.savedAddresses[0]})
                            </span>
                          ) : (
                            <span className="text-zinc-400 font-mono">None</span>
                          )}
                        </td>
                        <td className="py-2.5 font-mono text-zinc-600 dark:text-zinc-400 font-bold">{acc.referralCode}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab Contents: 2. Inventory & Pricing management */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-black uppercase text-zinc-500 font-mono tracking-wider">
              🥦 Inventory Replenishment & Price Controller
            </h3>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-1.5 rounded-xl flex items-center space-x-1 cursor-pointer transition-colors"
            >
              <Plus size={14} />
              <span>Add New Product</span>
            </button>
          </div>

          {/* Add product form modal box */}
          {showAddForm && (
            <form
              onSubmit={handleAddNewProduct}
              className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-5 rounded-3xl space-y-4 max-w-xl animate-scaleUp"
            >
              <h4 className="text-xs font-black uppercase text-zinc-600 dark:text-zinc-400 font-mono">
                ✍️ Register New Farm Product
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase">Product Name (EN)</label>
                  <input
                    id="add-p-name"
                    type="text"
                    required
                    placeholder="e.g. Red Tomatoes"
                    value={addName}
                    onChange={(e) => setAddName(e.target.value)}
                    className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 p-2 rounded-xl"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase">Product Name (Hindi)</label>
                  <input
                    id="add-p-name-hi"
                    type="text"
                    placeholder="e.g. लाल टमाटर"
                    value={addNameHindi}
                    onChange={(e) => setAddNameHindi(e.target.value)}
                    className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 p-2 rounded-xl"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase">Product Name (Marathi)</label>
                  <input
                    id="add-p-name-mr"
                    type="text"
                    placeholder="e.g. लाल टोमॅटो"
                    value={addNameMarathi}
                    onChange={(e) => setAddNameMarathi(e.target.value)}
                    className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 p-2 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase">Category</label>
                  <select
                    id="add-p-category"
                    value={addCategory}
                    onChange={(e: any) => setAddCategory(e.target.value)}
                    className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 p-2 rounded-xl"
                  >
                    <option value="leafy">Leafy Vegetables</option>
                    <option value="root">Root Vegetables</option>
                    <option value="fruits">Fruits</option>
                    <option value="herbs">Herbs</option>
                    <option value="organic">Organic Products</option>
                    <option value="seasonal">Seasonal Vegetables</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase">Price (₹)</label>
                  <input
                    id="add-p-price"
                    type="number"
                    value={addPrice}
                    onChange={(e) => setAddPrice(parseInt(e.target.value))}
                    className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 p-2 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase">Unit Size</label>
                  <input
                    id="add-p-unit"
                    type="text"
                    value={addUnit}
                    onChange={(e) => setAddUnit(e.target.value)}
                    className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 p-2 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase">Initial Stock</label>
                  <input
                    id="add-p-stock"
                    type="number"
                    value={addStock}
                    onChange={(e) => setAddStock(parseInt(e.target.value))}
                    className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 p-2 rounded-xl"
                  />
                </div>
              </div>

              <div className="space-y-1 text-xs">
                <label className="block text-[10px] font-bold text-zinc-500 uppercase">Image URL (Unsplash)</label>
                <input
                  id="add-p-image"
                  type="text"
                  value={addImage}
                  onChange={(e) => setAddImage(e.target.value)}
                  className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 p-2 rounded-xl font-mono text-xs"
                />
              </div>

              <div className="flex space-x-2 pt-2">
                <button
                  id="add-p-submit"
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2 rounded-xl cursor-pointer"
                >
                  Save Product
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="text-zinc-500 border border-zinc-200 px-4 py-2 rounded-xl text-xs hover:bg-zinc-100"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Catalog grid details for stock editing */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {products.map((p) => {
              const isEditing = editingProduct?.id === p.id;
              return (
                <div
                  key={p.id}
                  id={`admin-prod-row-${p.id}`}
                  className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-4 rounded-3xl space-y-3 shadow-2xs flex flex-col justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <img
                      src={p.image}
                      alt=""
                      className="w-10 h-10 rounded-xl object-cover"
                    />
                    <div>
                      <h4 className="text-xs font-black text-zinc-800 dark:text-zinc-200 truncate max-w-[150px]">
                        {p.name}
                      </h4>
                      <span className="text-[9px] uppercase font-mono text-zinc-400 block">{p.category}</span>
                    </div>
                  </div>

                  {isEditing ? (
                    <div className="space-y-2.5 pt-2 border-t border-zinc-100 dark:border-zinc-850 text-xs">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[9px] uppercase font-bold text-zinc-400">Refill Stock</label>
                          <input
                            id={`edit-stock-${p.id}`}
                            type="number"
                            value={newStock}
                            onChange={(e) => setNewStock(parseInt(e.target.value))}
                            className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-1 rounded-lg text-center"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] uppercase font-bold text-zinc-400">Price (₹)</label>
                          <input
                            id={`edit-price-${p.id}`}
                            type="number"
                            value={newPrice}
                            onChange={(e) => setNewPrice(parseInt(e.target.value))}
                            className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-1 rounded-lg text-center"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[9px] uppercase font-bold text-zinc-400">Discount Price (₹)</label>
                        <input
                          id={`edit-disc-${p.id}`}
                          type="number"
                          placeholder="Optional"
                          value={newDiscount || ''}
                          onChange={(e) => setNewDiscount(parseInt(e.target.value) || 0)}
                          className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-1.5 rounded-lg text-center"
                        />
                      </div>
                      <div className="flex space-x-1 pt-1">
                        <button
                          id={`save-edit-${p.id}`}
                          onClick={() => handleSaveProductEdits(p.id)}
                          className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[10px] py-1.5 rounded-lg uppercase cursor-pointer"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingProduct(null)}
                          className="text-zinc-500 border border-zinc-200 dark:border-zinc-700 text-[10px] py-1.5 px-3 rounded-lg uppercase bg-white dark:bg-zinc-800"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1.5 pt-2 border-t border-zinc-100 dark:border-zinc-850 text-[11px]">
                      <div className="flex justify-between">
                        <span className="text-zinc-400">Inventory Level:</span>
                        <span className={`font-mono font-bold ${p.stock <= 5 ? 'text-red-500 font-extrabold' : 'text-zinc-700 dark:text-zinc-300'}`}>
                          {p.stock} units ({p.unit})
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-400">Price Structure:</span>
                        <span className="font-mono text-zinc-700 dark:text-zinc-300 font-bold">
                          ₹{p.discountPrice || p.price} {p.discountPrice ? <span className="text-[9px] text-zinc-400 line-through">₹{p.price}</span> : ''}
                        </span>
                      </div>
                      <div className="flex space-x-2 mt-2">
                        <button
                          id={`edit-trigger-${p.id}`}
                          onClick={() => {
                            setEditingProduct(p);
                            setNewStock(p.stock);
                            setNewPrice(p.price);
                            setNewDiscount(p.discountPrice || 0);
                          }}
                          className="flex-1 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 py-1.5 rounded-xl text-[10px] font-bold text-zinc-600 dark:text-zinc-300 flex items-center justify-center space-x-1 cursor-pointer transition-all"
                        >
                          <Pencil size={10} />
                          <span>Edit</span>
                        </button>
                        <button
                          id={`delete-btn-${p.id}`}
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to delete ${p.name}?`)) {
                              deleteProduct(p.id);
                            }
                          }}
                          className="px-3 border border-red-200 hover:bg-red-50 dark:border-red-900/40 dark:hover:bg-red-950/20 py-1.5 rounded-xl text-[10px] font-bold text-red-600 flex items-center justify-center space-x-1 cursor-pointer transition-all"
                        >
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab Contents: 3. Customer Orders manager */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <h3 className="text-sm font-black uppercase text-zinc-500 font-mono tracking-wider">
            📥 Real-time Customer Orders dispatcher
          </h3>

          {orders.length === 0 ? (
            <p className="text-xs text-zinc-400 italic">No customer orders recorded yet.</p>
          ) : (
            <div className="space-y-4">
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  id={`admin-order-${ord.id}`}
                  className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-5 rounded-3xl space-y-4 shadow-xs"
                >
                  <div className="flex justify-between items-center flex-wrap gap-2 text-xs border-b border-zinc-100 dark:border-zinc-800 pb-3">
                    <div>
                      <span className="font-mono font-bold text-zinc-800 dark:text-zinc-200">{ord.id}</span>
                      <span className="text-zinc-400 ml-2">
                        • {new Date(ord.timestamp).toLocaleDateString()} {new Date(ord.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    {/* Status dispatch selector */}
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] uppercase font-mono text-zinc-400">Order Stage:</span>
                      <select
                        id={`admin-status-select-${ord.id}`}
                        value={ord.status}
                        onChange={(e) => updateOrderStatus(ord.id, e.target.value as OrderStatus)}
                        className="bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 p-1.5 rounded-xl font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-200 focus:outline-emerald-500 cursor-pointer"
                      >
                        <option value="pending">Pending</option>
                        <option value="accepted">Accepted</option>
                        <option value="received">Received</option>
                        <option value="packed">Packed</option>
                        <option value="out_for_delivery">Out for Delivery</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>

                  {/* Address and details */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <span className="text-[9px] uppercase font-mono text-zinc-400 block">Deliver To</span>
                      <p className="font-semibold text-zinc-800 dark:text-zinc-200 font-sans mt-0.5">{ord.address.text}</p>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase font-mono text-zinc-400 block">Selected Time Slot</span>
                      <p className="font-semibold text-zinc-800 dark:text-zinc-200 font-sans mt-0.5">{ord.deliverySlot}</p>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase font-mono text-zinc-400 block">Payment Particulars</span>
                      <p className="font-semibold text-zinc-800 dark:text-zinc-200 font-mono mt-0.5">
                        {ord.paymentMethod.toUpperCase()} • ₹{ord.total}
                      </p>
                    </div>
                  </div>

                  {/* Receipt Items inside admin row */}
                  <div className="bg-zinc-50 dark:bg-zinc-950 p-3 rounded-2xl border border-zinc-100 dark:border-zinc-850/50">
                    <span className="text-[9px] uppercase font-mono text-zinc-400 block mb-1.5">Harvest items Particulars</span>
                    <div className="space-y-1 text-xs">
                      {ord.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between">
                          <span className="text-zinc-600 dark:text-zinc-400 font-sans">
                            {item.name} ({item.unit} × {item.quantity})
                          </span>
                          <span className="font-mono text-zinc-800 dark:text-zinc-200">₹{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab Contents: 4. Coupons Discount register */}
      {activeTab === 'coupons' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Create Coupon form */}
          <div className="md:col-span-5 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-5 rounded-3xl shadow-xs space-y-4 h-max">
            <h3 className="text-xs font-black uppercase text-zinc-500 font-mono tracking-wider">
              ✍️ Register New Promo Code
            </h3>

            <form onSubmit={handleCreateCoupon} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-bold text-zinc-500">Promo Code</label>
                  <input
                    id="new-coupon-code"
                    type="text"
                    required
                    placeholder="e.g. VEG30"
                    value={newCouponCode}
                    onChange={(e) => setNewCouponCode(e.target.value)}
                    className="w-full bg-zinc-50 dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-750 p-2 rounded-xl text-xs font-mono uppercase"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-bold text-zinc-500">Min Order Value (₹)</label>
                  <input
                    id="new-coupon-min"
                    type="number"
                    required
                    value={newCouponMin}
                    onChange={(e) => setNewCouponMin(parseInt(e.target.value))}
                    className="w-full bg-zinc-50 dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-750 p-2 rounded-xl text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-bold text-zinc-500">Discount Type</label>
                  <select
                    id="new-coupon-type"
                    value={newCouponType}
                    onChange={(e: any) => setNewCouponType(e.target.value)}
                    className="w-full bg-zinc-50 dark:bg-zinc-850 border border-zinc-200 p-2 rounded-xl"
                  >
                    <option value="percent">Percentage Off (%)</option>
                    <option value="fixed">Fixed Cash Off (₹)</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-bold text-zinc-500">Discount Value</label>
                  <input
                    id="new-coupon-val"
                    type="number"
                    required
                    value={newCouponVal}
                    onChange={(e) => setNewCouponVal(parseInt(e.target.value))}
                    className="w-full bg-zinc-50 dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-750 p-2 rounded-xl text-xs font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] uppercase font-bold text-zinc-500">Coupon Description (EN)</label>
                <input
                  id="new-coupon-desc"
                  type="text"
                  placeholder="e.g. Get 20% off on leafy greens"
                  value={newCouponDesc}
                  onChange={(e) => setNewCouponDesc(e.target.value)}
                  className="w-full bg-zinc-50 dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-750 p-2 rounded-xl text-xs font-sans"
                />
              </div>

              {couponSuccess && (
                <div className="bg-emerald-50 dark:bg-emerald-950/30 p-2.5 rounded-xl border border-emerald-200 dark:border-emerald-800 text-center">
                  <p className="text-[10px] font-bold text-emerald-800 dark:text-emerald-400 flex items-center justify-center space-x-1">
                    <Check size={12} />
                    <span>Promo Coupon registered successfully!</span>
                  </p>
                </div>
              )}

              <button
                id="create-coupon-btn"
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-2 rounded-xl shadow-xs cursor-pointer transition-all active:scale-95 text-center"
              >
                Register Coupon
              </button>
            </form>
          </div>

          {/* Active Coupons Database list */}
          <div className="md:col-span-7 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-5 rounded-3xl shadow-xs space-y-4">
            <h3 className="text-xs font-black uppercase text-zinc-500 font-mono tracking-wider">
              🎟️ Active Coupons Database
            </h3>

            <div className="space-y-3">
              {coupons.map((c) => (
                <div
                  key={c.code}
                  className="flex justify-between items-center bg-zinc-50 dark:bg-zinc-950 border border-dashed border-zinc-200 dark:border-zinc-800 p-3.5 rounded-2xl text-xs"
                >
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono font-black text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-0.5 rounded border border-emerald-100 dark:border-emerald-800">
                        {c.code}
                      </span>
                      <span className="text-[10px] text-zinc-400 font-bold">
                        Min Order: ₹{c.minOrder}
                      </span>
                    </div>
                    <p className="text-zinc-600 dark:text-zinc-400 text-[11px] mt-2 font-sans">
                      {c.description}
                    </p>
                  </div>
                  <span className="font-mono font-black text-red-500 text-sm whitespace-nowrap ml-4">
                    {c.discountType === 'percent' ? `${c.value}% OFF` : `₹${c.value} OFF`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
