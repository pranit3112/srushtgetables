export type Language = 'en' | 'mr' | 'hi';

export const TRANSLATIONS: Record<string, Record<Language, string>> = {
  // Navigation & General
  appName: {
    en: 'Fresh Vegetable Store',
    hi: 'ताजा सब्जी भंडार',
    mr: 'ताजी भाजीपाला स्टोअर'
  },
  home: {
    en: 'Home',
    hi: 'होम',
    mr: 'मुख्यपृष्ठ'
  },
  searchPlaceholder: {
    en: 'Search fresh vegetables, fruits, herbs...',
    hi: 'ताजी सब्जियां, फल, जड़ी-बूटियां खोजें...',
    mr: 'ताजी भाजीपाला, फळे, कोथिंबीर शोधा...'
  },
  cart: {
    en: 'Cart',
    hi: 'कार्ट',
    mr: 'कार्ट'
  },
  wishlist: {
    en: 'Wishlist',
    hi: 'इच्छा सूची',
    mr: 'आवडते'
  },
  profile: {
    en: 'Dashboard',
    hi: 'डैशबोर्ड',
    mr: 'डॅशबोर्ड'
  },
  admin: {
    en: 'Admin',
    hi: 'एडमिन',
    mr: 'अ‍ॅडमीन'
  },
  
  // Hero & Features
  heroHeadline: {
    en: 'Fresh Vegetables Delivered to Your Doorstep',
    hi: 'ताजा सब्जियां सीधे आपके दरवाजे पर',
    mr: 'ताजी भाजीपाला थेट तुमच्या दारात'
  },
  heroSubheadline: {
    en: 'Sourced directly from local farms. Delivered within 2 hours. Free shipping above ₹200!',
    hi: 'सीधे स्थानीय खेतों से। 2 घंटे में डिलीवरी। ₹200 से ऊपर मुफ्त शिपिंग!',
    mr: 'थेट स्थानिक शेतातून. २ तासांत डिलिव्हरी. ₹२०० च्या वर मोफत डिलिव्हरी!'
  },
  whyChooseUs: {
    en: 'Why Choose Us',
    hi: 'हमें क्यों चुनें',
    mr: 'आम्हाला का निवडावे'
  },
  farmFresh: {
    en: 'Farm Fresh',
    hi: 'खेत से ताजा',
    mr: 'शेतातून थेट ताजे'
  },
  farmFreshDesc: {
    en: 'Directly sourced from local farmers daily.',
    hi: 'रोजाना सीधे स्थानीय किसानों से लिया जाता है।',
    mr: 'दररोज थेट स्थानिक शेतकऱ्यांकडून आणलेले.'
  },
  affordablePrices: {
    en: 'Best Prices',
    hi: 'सर्वोत्तम दाम',
    mr: 'योग्य दर'
  },
  affordablePricesDesc: {
    en: 'Cheaper than the traditional markets.',
    hi: 'पारंपरिक बाजारों से सस्ता और बेहतर।',
    mr: 'पारंपरिक बाजारपेठेपेक्षा स्वस्त आणि उत्कृष्ट.'
  },
  sameDayDelivery: {
    en: 'Fast Delivery',
    hi: 'तेज डिलीवरी',
    mr: 'जलद डिलिव्हरी'
  },
  sameDayDeliveryDesc: {
    en: 'Get your order in under 2 hours.',
    hi: '2 घंटे से भी कम समय में अपना ऑर्डर पाएं।',
    mr: '२ तासांच्या आत तुमची ऑर्डर मिळवा.'
  },
  qualityChecked: {
    en: 'Quality Checked',
    hi: 'गुणवत्ता जांची गई',
    mr: 'दर्जेदार तपासणी'
  },
  qualityCheckedDesc: {
    en: 'Sorted and checked twice for purity.',
    hi: 'शुद्धता के लिए दो बार जांचा और छांटा गया।',
    mr: 'शुद्धतेसाठी दोनदा तपासणी आणि निवड.'
  },

  // Categories
  categories: {
    en: 'Categories',
    hi: 'श्रेणियां',
    mr: 'वर्गवारी'
  },
  leafy: {
    en: 'Leafy Vegetables',
    hi: 'पत्तेदार सब्जियां',
    mr: 'पालेभाज्या'
  },
  root: {
    en: 'Root Vegetables',
    hi: 'जड़ वाली सब्जियां',
    mr: 'कंदमुळे'
  },
  fruits: {
    en: 'Fruits',
    hi: 'ताजे फल',
    mr: 'फळे'
  },
  herbs: {
    en: 'Herbs & Masalas',
    hi: 'जड़ी-बूटियां और मसाले',
    mr: 'मसाले आणि औषधी वनस्पती'
  },
  organic: {
    en: 'Organic Products',
    hi: 'जैविक उत्पाद',
    mr: 'सेंद्रिय उत्पादने'
  },
  seasonal: {
    en: 'Seasonal Specials',
    hi: 'मौसमी सब्जियां',
    mr: 'हंगामातील भाज्या'
  },

  // Products
  bestSellers: {
    en: 'Best Selling Vegetables',
    hi: 'सबसे ज्यादा बिकने वाली सब्जियां',
    mr: 'सर्वाधिक खपाचा भाजीपाला'
  },
  todaysOffers: {
    en: "Today's Hot Offers",
    hi: 'आज के विशेष ऑफर्स',
    mr: 'आजच्या विशेष सवलती'
  },
  outOfStock: {
    en: 'Out of Stock',
    hi: 'स्टॉक में नहीं है',
    mr: 'स्टॉकमध्ये नाही'
  },
  lowStock: {
    en: 'Only few units left!',
    hi: 'केवल कुछ ही बचे हैं!',
    mr: 'फक्त काहीच शिल्लक आहेत!'
  },
  addToCart: {
    en: 'Add to Cart',
    hi: 'कार्ट में जोड़ें',
    mr: 'कार्टमध्ये टाका'
  },
  added: {
    en: 'Added',
    hi: 'जोड़ा गया',
    mr: 'टाकले'
  },

  // Cart Drawer
  myCart: {
    en: 'Your Shopping Cart',
    hi: 'आपकी शॉपिंग कार्ट',
    mr: 'तुमची शॉपिंग कार्ट'
  },
  itemsCount: {
    en: 'items',
    hi: 'सामान',
    mr: 'वस्तू'
  },
  applyCoupon: {
    en: 'Apply Promo Coupon',
    hi: 'कूपन कोड लागू करें',
    mr: 'कूपन कोड वापरा'
  },
  subtotal: {
    en: 'Subtotal',
    hi: 'उप-योग',
    mr: 'उप-एकूण'
  },
  deliveryCharge: {
    en: 'Delivery Fees',
    hi: 'डिलिव्हरी शुल्क',
    mr: 'डिलिव्हरी शुल्क'
  },
  discount: {
    en: 'Coupon Discount',
    hi: 'कूपन छूट',
    mr: 'कूपन सवलत'
  },
  totalAmount: {
    en: 'Grand Total',
    hi: 'कुल राशि',
    mr: 'एकूण रक्कम'
  },
  checkout: {
    en: 'Proceed to Checkout',
    hi: 'चेकआउट पर जाएं',
    mr: 'चेकआउटकडे जा'
  },
  emptyCartMsg: {
    en: 'Your cart is empty. Add some fresh green vegetables!',
    hi: 'आपकी कार्ट खाली है। कुछ ताजी हरी सब्जियां जोड़ें!',
    mr: 'तुमची कार्ट रिकामी आहे. काही ताजी भाजीपाला जोडा!'
  },
  shopNow: {
    en: 'Shop Now',
    hi: 'अभी खरीदें',
    mr: 'आता खरेदी करा'
  },

  // Checkout View
  secureCheckout: {
    en: 'Secure Checkout',
    hi: 'सुरक्षित चेकआउट',
    mr: 'सुरक्षित चेकआउट'
  },
  authHeading: {
    en: 'Quick Mobile Authentication',
    hi: 'त्वरित मोबाइल प्रमाणीकरण',
    mr: 'झटपट मोबाईल पडताळणी'
  },
  authDesc: {
    en: 'Enter your phone number to receive an instant OTP verification code.',
    hi: 'तत्काल ओटीपी सत्यापन कोड प्राप्त करने के लिए अपना फोन नंबर दर्ज करें।',
    mr: 'त्वरित ओटीपी पडताळणी कोड मिळवण्यासाठी तुमचा मोबाईल नंबर टाका.'
  },
  phoneNumber: {
    en: 'Phone Number',
    hi: 'फोन नंबर',
    mr: 'मोबाईल नंबर'
  },
  sendOTP: {
    en: 'Send Verification OTP',
    hi: 'ओटीपी भेजें',
    mr: 'ओटीपी पाठवा'
  },
  enterOTP: {
    en: 'Enter 4-Digit OTP',
    hi: '4-अंकीय ओटीपी दर्ज करें',
    mr: '४-अंकी ओटीपी टाका'
  },
  verifyOTP: {
    en: 'Verify & Continue',
    hi: 'सत्यापित करें और आगे बढ़ें',
    mr: 'पडताळणी करा आणि पुढे जा'
  },
  deliveryDetails: {
    en: 'Delivery Location & Address',
    hi: 'डिलिवरी स्थान और पता',
    mr: 'डिलिव्हरी पत्ता आणि स्थान'
  },
  addressSelectionMsg: {
    en: 'Select your accurate location by dragging the pin on the map.',
    hi: 'नक्शे पर पिन खींचकर अपना सटीक स्थान चुनें।',
    mr: 'नकाशावरील पिन ड्रॅग करून तुमचे अचूक स्थान निवडा.'
  },
  addressInputPlaceholder: {
    en: 'Flat No, Building Name, Street, Landmark...',
    hi: 'फ्लैट नंबर, बिल्डिंग का नाम, गली, लैंडमार्क...',
    mr: 'फ्लॅट नंबर, बिल्डिंगचे नाव, गल्ली, लँडमार्क...'
  },
  selectTimeSlot: {
    en: 'Choose Delivery Time Slot',
    hi: 'डिलिवरी समय स्लॉट चुनें',
    mr: 'डिलिव्हरी वेळेची वेळ निवडा'
  },
  paymentMethodHeading: {
    en: 'Select Payment Method',
    hi: 'भुगतान विधि चुनें',
    mr: 'पेमेंट पद्धत निवडा'
  },
  payWithUPI: {
    en: 'UPI (GPay/PhonePe/Paytm)',
    hi: 'यूपीआई (GPay/PhonePe)',
    mr: 'यूपीआय (GPay/PhonePe)'
  },
  payWithCard: {
    en: 'Credit / Debit Card',
    hi: 'क्रेडिट / डेबिट कार्ड',
    mr: 'क्रेडिट / डेबिट कार्ड'
  },
  payWithCOD: {
    en: 'Cash on Delivery (COD)',
    hi: 'कैश ऑन डिलीवरी (COD)',
    mr: 'कॅश ऑन डिलिव्हरी (COD)'
  },
  placeOrder: {
    en: 'Confirm & Place Order',
    hi: 'ऑर्डर की पुष्टि करें',
    mr: 'ऑर्डर निश्चित करा'
  },

  // Order Details / Tracking
  orderTracking: {
    en: 'Live Order Tracking',
    hi: 'लाइव ऑर्डर ट्रैकिंग',
    mr: 'थेट ऑर्डर ट्रॅकिंग'
  },
  received: {
    en: 'Order Received',
    hi: 'ऑर्डर प्राप्त हुआ',
    mr: 'ऑर्डर मिळाली'
  },
  packed: {
    en: 'Packed & Ready',
    hi: 'पैक और तैयार',
    mr: 'पॅक आणि तयार'
  },
  out_for_delivery: {
    en: 'Out for Delivery',
    hi: 'वितरण के लिए बाहर',
    mr: 'डिलिव्हरीसाठी बाहेर पडले'
  },
  delivered: {
    en: 'Delivered Successfully',
    hi: 'सफलतापूर्वक वितरित',
    mr: 'यशस्वीरित्या डिलिव्हर झाले'
  },
  partnerDetails: {
    en: 'Delivery Partner Details',
    hi: 'डिलिवरी पार्टनर का विवरण',
    mr: 'डिव्हरी पार्टनरची माहिती'
  },
  eta: {
    en: 'Estimated Delivery Time',
    hi: 'अनुमानित डिलीवरी का समय',
    mr: 'अंदाजे डिलिव्हरी वेळ'
  },

  // Loyalty & Referrals
  loyaltyPoints: {
    en: 'Loyalty Points Earned',
    hi: 'अर्जित लॉयल्टी पॉइंट्स',
    mr: 'मिळवलेले लॉयल्टी पॉईंट्स'
  },
  pointsDesc: {
    en: 'Use points to get extra discounts on future fresh veggie purchases!',
    hi: 'भविष्य में ताजी सब्जी की खरीद पर अतिरिक्त छूट पाने के लिए इन पॉइंट्स का उपयोग करें!',
    mr: 'भविष्यात ताजी भाजी खरेदी करताना अधिक सवलत मिळवण्यासाठी या पॉईंट्सचा वापर करा!'
  },
  referEarn: {
    en: 'Refer & Earn Fresh Cash',
    hi: 'रेफर करें और कमाएं',
    mr: 'रेफर करा आणि कमवा'
  },
  referDesc: {
    en: 'Share your referral code. Get ₹50 in wallet when they complete their first order!',
    hi: 'अपना रेफरल कोड साझा करें। जब वे अपना पहला ऑर्डर पूरा करेंगे तो आपके वॉलेट में ₹50 मिलेंगे!',
    mr: 'तुमचा रेफरल कोड शेअर करा. त्यांनी पहिली ऑर्डर पूर्ण केल्यावर तुमच्या वॉलेटमध्ये ₹५० मिळवा!'
  }
};
