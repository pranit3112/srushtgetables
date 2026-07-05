import { Product, Coupon } from '../types';

export const SEED_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Fresh Spinach (Palak)',
    nameHindi: 'ताजा पालक (Palak)',
    nameMarathi: 'ताजी पालक (Palak)',
    category: 'leafy',
    price: 30,
    discountPrice: 24,
    unit: '250g',
    availableUnits: ['250g', '500g', '1kg'],
    stock: 45,
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1551304780-6bc6bf50240d?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1587593817658-0342fa69ca30?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Fresh organic green spinach leaves, washed, sorted, and packed carefully. Excellent source of iron, vitamins, and minerals.',
    descriptionHindi: 'ताजा जैविक हरी पालक की पत्तियां, धोई, छंटाई की हुई और ध्यानपूर्वक पैक की गईं। आयरन, विटामिन और खनिजों का उत्कृष्ट स्रोत।',
    descriptionMarathi: 'ताजी सेंद्रिय हिरवी पालकाची पाने, धुतलेली, निवडलेली आणि काळजीपूर्वक पॅक केलेली. लोह, जीवनसत्त्वे आणि खनिजांचा उत्कृष्ट स्रोत.',
    nutrition: {
      calories: '23 kcal',
      protein: '2.9g',
      carbs: '3.6g',
      fiber: '2.2g',
      vitamins: 'Vitamin A, C, K, Iron, Folate'
    },
    storage: 'Store in a ziplock bag in the refrigerator. Consume within 2-3 days for maximum freshness.',
    storageHindi: 'रेफ्रिजरेटर में ज़िपलॉक बैग में रखें। अधिकतम ताजगी के लिए 2-3 दिनों के भीतर सेवन करें।',
    storageMarathi: 'रेफ्रिजरेटरमध्ये झिपलॉक बॅगमध्ये ठेवा. जास्तीत जास्त ताजेपणासाठी २-३ दिवसांत वापरावे.',
    rating: 4.8,
    reviews: [
      { id: 'r1', user: 'Anjali S.', rating: 5, comment: 'Extremely fresh and clean palak. Will definitely buy again!', date: '2026-07-04' },
      { id: 'r2', user: 'Rahul M.', rating: 4, comment: 'Nice and green, but some stems were thick.', date: '2026-07-02' }
    ]
  },
  {
    id: 'p2',
    name: 'Fresh Coriander (Kothimbir)',
    nameHindi: 'हरा धनिया (Dhaniya)',
    nameMarathi: 'ताजी कोथिंबीर (Kothimbir)',
    category: 'leafy',
    price: 15,
    unit: '100g',
    availableUnits: ['100g', '250g'],
    stock: 60,
    image: 'https://images.unsplash.com/photo-1515002246390-7bf7e8f87b54?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1515002246390-7bf7e8f87b54?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1608797178974-15b35a61d121?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Aromatic and fresh green coriander leaves directly sourced from local farms. Adds rich flavor to all traditional Indian dishes.',
    descriptionHindi: 'स्थानीय खेतों से सीधे प्राप्त सुगंधित और ताजा हरा धनिया। सभी पारंपरिक भारतीय व्यंजनों में समृद्ध स्वाद जोड़ता है।',
    descriptionMarathi: 'स्थानिक शेतातून थेट आणलेली सुवासिक आणि ताजी हिरवी कोथिंबीर. सर्व पारंपरिक भारतीय पदार्थांना उत्कृष्ट चव देते.',
    nutrition: {
      calories: '23 kcal',
      protein: '2.1g',
      carbs: '3.7g',
      fiber: '2.8g',
      vitamins: 'Vitamin C, K, Calcium'
    },
    storage: 'Wrap the roots in a wet paper towel and keep in the fridge or standing in a glass of water.',
    storageHindi: 'जड़ों को गीले पेपर टॉवल में लपेटकर फ्रिज में रखें या पानी के गिलास में खड़ा करके रखें।',
    storageMarathi: 'मुळे ओल्या कागदी टॉवेलमध्ये गुंडाळून फ्रिजमध्ये ठेवा किंवा पाण्यात उभे करून ठेवा.',
    rating: 4.6,
    reviews: [
      { id: 'r3', user: 'Priya K.', rating: 5, comment: 'Smells amazing, very fresh!', date: '2026-07-03' }
    ]
  },
  {
    id: 'p3',
    name: 'Organic Carrots (Gajar)',
    nameHindi: 'गाजर (Gajar)',
    nameMarathi: 'गाजर (Gajar)',
    category: 'root',
    price: 40,
    discountPrice: 32,
    unit: '500g',
    availableUnits: ['500g', '1kg'],
    stock: 50,
    image: 'https://images.unsplash.com/photo-1444312645910-ffa973656eba?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1444312645910-ffa973656eba?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Sweet, crunchy, and organic orange carrots packed with beta-carotene, perfect for salads, juices, or sweet Gajar Halwa!',
    descriptionHindi: 'बीटा-कैरोटीन से भरपूर मीठी, कुरकुरी और जैविक नारंगी गाजर, सलाद, जूस या स्वादिष्ट गाजर के हलवे के लिए बिल्कुल सही!',
    descriptionMarathi: 'बीटा-कॅरोटीनने समृद्ध, गोड, खुसखुशीत आणि सेंद्रिय केशरी गाजर. सॅलड्स, ज्यूस किंवा गोड गाजर हलव्यासाठी उत्तम!',
    nutrition: {
      calories: '41 kcal',
      protein: '0.9g',
      carbs: '9.6g',
      fiber: '2.8g',
      vitamins: 'Vitamin A (Beta-Carotene), K1, Potassium'
    },
    storage: 'Store in the crisper drawer of your refrigerator. Keep them dry in plastic bags.',
    storageHindi: 'अपने रेफ्रिजरेटर के क्रिस्पर दराज में स्टोर करें। उन्हें प्लास्टिक बैग में सुखाकर रखें।',
    storageMarathi: 'तुमच्या रेफ्रिजरेटरच्या खालच्या कप्प्यात साठवा. प्लास्टिक पिशव्यांमध्ये कोरडे ठेवा.',
    rating: 4.7,
    reviews: [
      { id: 'r4', user: 'Ramesh P.', rating: 5, comment: 'Sweet and juicy, made halwa with it.', date: '2026-07-05' }
    ]
  },
  {
    id: 'p4',
    name: 'Fresh Potatoes (Aloo)',
    nameHindi: 'आलू (Aloo)',
    nameMarathi: 'बटाटे (Batate)',
    category: 'root',
    price: 25,
    unit: '1kg',
    availableUnits: ['1kg', '2kg', '5kg'],
    stock: 120,
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1508747703725-719777637510?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'High-quality farm potatoes. Firm texture, low moisture, ideal for everyday cooking, curries, french fries, and baking.',
    descriptionHindi: 'उच्च गुणवत्ता वाले खेत के आलू। मजबूत बनावट, कम नमी, रोजमर्रा के खाना पकाने, करी और बेकिंग के लिए आदर्श।',
    descriptionMarathi: 'उच्च दर्जाचे शेतातील बटाटे. रोजच्या स्वयंपाकासाठी, भाजीसाठी आणि बटाटेवड्यासाठी उत्तम.',
    nutrition: {
      calories: '77 kcal',
      protein: '2g',
      carbs: '17g',
      fiber: '2.2g',
      vitamins: 'Vitamin C, B6, Potassium'
    },
    storage: 'Store in a cool, dark, and well-ventilated dry place. Do not refrigerate.',
    storageHindi: 'ठंडी, अंधेरी और हवादार सूखी जगह पर रखें। रेफ्रिजरेट न करें।',
    storageMarathi: 'थंड, अंधाऱ्या आणि हवेशीर कोरड्या जागी साठवा. फ्रिजमध्ये ठेवू नका.',
    rating: 4.5,
    reviews: [
      { id: 'r5', user: 'Savita J.', rating: 4, comment: 'Good size, standard quality potatoes.', date: '2026-07-01' }
    ]
  },
  {
    id: 'p5',
    name: 'Red Onions (Kanda)',
    nameHindi: 'प्याज (Pyaz)',
    nameMarathi: 'कांदा (Kanda)',
    category: 'root',
    price: 35,
    discountPrice: 29,
    unit: '1kg',
    availableUnits: ['1kg', '2kg', '5kg'],
    stock: 95,
    image: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1508747703725-719777637510?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Crisp and pungent red onions, handpicked from the best regional farms. Crucial base for almost every Indian recipe.',
    descriptionHindi: 'सर्वश्रेष्ठ क्षेत्रीय खेतों से चुनी गई कुरकुरी और तीखी लाल प्याज। लगभग हर भारतीय व्यंजन का मुख्य आधार।',
    descriptionMarathi: 'कुरकुरीत आणि तिखट चवीचे लाल कांदे, सर्वोत्तम स्थानिक शेतांमधून निवडलेले. जवळजवळ प्रत्येक भारतीय पाककृतीचा मुख्य आधार.',
    nutrition: {
      calories: '40 kcal',
      protein: '1.1g',
      carbs: '9.3g',
      fiber: '1.7g',
      vitamins: 'Vitamin C, B6, Folate'
    },
    storage: 'Keep in a cool, dry, dark location in an open basket to allow ventilation.',
    storageHindi: 'हवा आने-जाने के लिए एक खुली टोकरी में ठंडी, सूखी और अंधेरी जगह पर रखें।',
    storageMarathi: 'हवेशीर राहण्यासाठी खुल्या टोपलीमध्ये थंड, कोरड्या आणि अंधाऱ्या जागी ठेवा.',
    rating: 4.4,
    reviews: [
      { id: 'r6', user: 'Vikas T.', rating: 5, comment: 'Fresh onions, dry skin. Recommended.', date: '2026-07-05' }
    ]
  },
  {
    id: 'p6',
    name: 'Premium Bananas',
    nameHindi: 'केला (Kela)',
    nameMarathi: 'केळी (Keli)',
    category: 'fruits',
    price: 50,
    unit: '1 Dozen',
    availableUnits: ['1 Dozen', 'Half Dozen'],
    stock: 35,
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Naturally ripened, sweet Robusta bananas. Excellent source of instant energy, potassium, and vitamin B6.',
    descriptionHindi: 'प्राकृतिक रूप से पके हुए, मीठे रोबस्टा केले। त्वरित ऊर्जा, पोटेशियम और विटामिन बी6 का उत्कृष्ट स्रोत।',
    descriptionMarathi: 'नैसर्गिकरीत्या पिकलेली, गोड रोबस्टा केळी. झटपट ऊर्जा, पोटॅशियम आणि व्हिटॅमिन बी६ चा उत्कृष्ट स्रोत.',
    nutrition: {
      calories: '89 kcal',
      protein: '1.1g',
      carbs: '22.8g',
      fiber: '2.6g',
      vitamins: 'Vitamin B6, C, Potassium'
    },
    storage: 'Store at room temperature. Keep away from other fruits to prevent rapid ripening.',
    storageHindi: 'कमरे के तापमान पर स्टोर करें। तेजी से पकने से बचाने के लिए अन्य फलों से दूर रखें।',
    storageMarathi: 'खोलीच्या तापमानाला साठवा. लवकर पिकू नये म्हणून इतर फळांपासून लांब ठेवा.',
    rating: 4.7,
    reviews: [
      { id: 'r7', user: 'Meena R.', rating: 5, comment: 'Perfect ripeness, sweet and energetic.', date: '2026-07-04' }
    ]
  },
  {
    id: 'p7',
    name: 'Fresh Pomegranate (Anar)',
    nameHindi: 'अनार (Anar)',
    nameMarathi: 'डाळिंब (Dalimb)',
    category: 'fruits',
    price: 120,
    discountPrice: 99,
    unit: '1kg',
    availableUnits: ['500g', '1kg'],
    stock: 25,
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1588611911304-f25514498727?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Juicy, ruby-red premium pomegranates with sweet seeds. Rich in powerful antioxidants, vitamin C, and dietary fiber.',
    descriptionHindi: 'मीठे बीजों के साथ रसीले, रूबी-लाल प्रीमियम अनार। शक्तिशाली एंटीऑक्सीडेंट, विटामिन सी और फाइबर से भरपूर।',
    descriptionMarathi: 'गोड आणि रसाळ, लाल डाळिंब. शक्तिशाली अँटिऑक्सिडंट्स, व्हिटॅमिन सी आणि फायबरने समृद्ध.',
    nutrition: {
      calories: '83 kcal',
      protein: '1.7g',
      carbs: '18.7g',
      fiber: '4g',
      vitamins: 'Vitamin C, K, Folate, Antioxidants'
    },
    storage: 'Store at room temperature for up to a week, or in the refrigerator for up to 3 weeks.',
    storageHindi: 'एक सप्ताह तक कमरे के तापमान पर या 3 सप्ताह तक फ्रिज में स्टोर करें।',
    storageMarathi: 'एक आठवड्यापर्यंत खोलीच्या तापमानाला ठेवा किंवा ३ आठवड्यांपर्यंत फ्रिजमध्ये ठेवा.',
    rating: 4.9,
    reviews: [
      { id: 'r8', user: 'Prasad G.', rating: 5, comment: 'Very juicy and red seeds. Super high quality!', date: '2026-07-03' }
    ]
  },
  {
    id: 'p8',
    name: 'Fresh Ginger (Adrak)',
    nameHindi: 'अदरक (Adrak)',
    nameMarathi: 'आले (Ale)',
    category: 'herbs',
    price: 20,
    unit: '100g',
    availableUnits: ['100g', '250g'],
    stock: 40,
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&auto=format&fit=crop&q=80', // replacement below
    images: [
      'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Pungent, spicy, and fibrous ginger roots. Ideal for enhancing your morning Chai or adding aromatic heat to Indian curries.',
    descriptionHindi: 'तीखी, मसालेदार और रेशेदार अदरक की जड़ें। आपकी सुबह की चाय को बढ़ाने या भारतीय करी में सुगंधित तीखापन जोड़ने के लिए आदर्श।',
    descriptionMarathi: 'मसालेदार आणि तिखट आले. तुमच्या सकाळच्या चहाचा स्वाद वाढवण्यासाठी किंवा भाजीला मसालेदार चव देण्यासाठी उत्तम.',
    nutrition: {
      calories: '80 kcal',
      protein: '1.8g',
      carbs: '18g',
      fiber: '2g',
      vitamins: 'Vitamin B6, Magnesium, Gingerol'
    },
    storage: 'Store unpeeled in a paper bag or wrap in a paper towel in the refrigerator crisper drawer.',
    storageHindi: 'बिना छिले पेपर बैग में स्टोर करें या रेफ्रिजरेटर क्रिस्पर दराज में पेपर टॉवल में लपेटें।',
    storageMarathi: 'न सोललेले आल्याचे तुकडे कागदी पिशवीत किंवा टिश्यू पेपरमध्ये गुंडाळून फ्रिजमध्ये ठेवा.',
    rating: 4.5,
    reviews: [
      { id: 'r9', user: 'Dinesh L.', rating: 4, comment: 'Nice strong taste. Good for tea.', date: '2026-07-01' }
    ]
  },
  {
    id: 'p9',
    name: 'Organic Cherry Tomatoes',
    nameHindi: 'ऑर्गेनिक चेरी टमाटर',
    nameMarathi: 'सेंद्रिय चेरी टोमॅटो',
    category: 'organic',
    price: 45,
    discountPrice: 38,
    unit: '250g',
    availableUnits: ['250g', '500g'],
    stock: 20,
    image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1595855759920-86582396756a?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Sweet, juicy, bite-sized organic cherry tomatoes. Sourced from certified pesticide-free greenhouses. Great for roasting or salads.',
    descriptionHindi: 'मीठे, रसीले, छोटे जैविक चेरी टमाटर। प्रमाणित कीटनाशक-मुक्त ग्रीनहाउस से प्राप्त। रोस्टिंग या सलाद के लिए बेहतरीन।',
    descriptionMarathi: 'गोड, रसाळ, लहान सेंद्रिय चेरी टोमॅटो. प्रमाणित जंतूनाशक-मुक्त हरितगृहातून आणलेले. सॅलड्स किंवा पास्तासाठी उत्कृष्ट.',
    nutrition: {
      calories: '18 kcal',
      protein: '0.9g',
      carbs: '3.9g',
      fiber: '1.2g',
      vitamins: 'Vitamin C, Lycopene, Potassium'
    },
    storage: 'Store at room temperature away from direct sunlight. Once fully ripe, move to the fridge.',
    storageHindi: 'सीधे सूर्य के प्रकाश से दूर कमरे के तापमान पर स्टोर करें। पूरी तरह पकने पर फ्रिज में रख दें।',
    storageMarathi: 'थेट सूर्यप्रकाशापासून लांब खोलीच्या तापमानाला ठेवा. पूर्ण पिकल्यावर फ्रिजमध्ये ठेवा.',
    rating: 4.8,
    reviews: [
      { id: 'r10', user: 'Shreya M.', rating: 5, comment: 'Extremely sweet! Feels like candy. Will buy again.', date: '2026-07-04' }
    ]
  },
  {
    id: 'p10',
    name: 'Fresh Lady Finger (Okra / Bhindi)',
    nameHindi: 'भिंडी (Bhindi)',
    nameMarathi: 'भेंडी (Bhendi)',
    category: 'seasonal',
    price: 30,
    unit: '500g',
    availableUnits: ['250g', '500g', '1kg'],
    stock: 3, // Low stock alert triggerable
    image: 'https://images.unsplash.com/photo-1621379963842-8c7674ccca01?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1621379963842-8c7674ccca01?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Tender, fresh, and slim green lady fingers. High in mucilaginous fiber, vitamins C and K. Hand-sorted for premium quality.',
    descriptionHindi: 'नरम, ताजी और पतली हरी भिंडी। फाइबर, विटामिन सी और के से भरपूर। प्रीमियम गुणवत्ता के लिए हाथ से चुनी गई।',
    descriptionMarathi: 'कोवळी, ताजी आणि बारीक हिरवी भेंडी. फायबर, व्हिटॅमिन सी आणि के ने भरपूर. प्रीमियम दर्जासाठी हाताने निवडलेली.',
    nutrition: {
      calories: '33 kcal',
      protein: '1.9g',
      carbs: '7.5g',
      fiber: '3.2g',
      vitamins: 'Vitamin C, K, B6, Magnesium'
    },
    storage: 'Keep dry in a paper bag inside the crisper drawer of the refrigerator. Avoid washing until cooking.',
    storageHindi: 'रेफ्रिजरेटर के क्रिस्पर दराज के अंदर पेपर बैग में सुखाकर रखें। पकाने तक धोने से बचें।',
    storageMarathi: 'फ्रिजच्या खालच्या कप्प्यात कोरड्या कागदी पिशवीत साठवा. भाजी करण्यापूर्वीच धुआवी.',
    rating: 4.3,
    reviews: [
      { id: 'r11', user: 'Surekha K.', rating: 4, comment: 'Very tender and fresh, no fibrous ones.', date: '2026-07-02' }
    ]
  },
  {
    id: 'p11',
    name: 'Fresh Cauliflower (Phool Gobi)',
    nameHindi: 'फूलगोभी (Phool Gobi)',
    nameMarathi: 'फ्लॉवर (Flower)',
    category: 'seasonal',
    price: 40,
    discountPrice: 35,
    unit: '1 Unit',
    availableUnits: ['1 Unit'],
    stock: 12,
    image: 'https://images.unsplash.com/photo-1568584711299-a4cfec3851b4?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1568584711299-a4cfec3851b4?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Compact, clean white cauliflower heads with fresh outer green leaves. Packed with antioxidants, fiber, and vitamin C.',
    descriptionHindi: 'ताजी बाहरी हरी पत्तियों के साथ ठोस, साफ सफेद फूलगोभी। एंटीऑक्सीडेंट, फाइबर और विटामिन सी से भरपूर।',
    descriptionMarathi: 'गच्च भरलेला, स्वच्छ पांढरा फ्लॉवर. अँटिऑक्सिडंट्स, फायबर आणि व्हिटॅमिन सी ने भरपूर.',
    nutrition: {
      calories: '25 kcal',
      protein: '1.9g',
      carbs: '5g',
      fiber: '2g',
      vitamins: 'Vitamin C, K, B6'
    },
    storage: 'Store loosely in a plastic bag in the refrigerator with stem down.',
    storageHindi: 'तने को नीचे रखकर रेफ्रिजरेटर में प्लास्टिक बैग में ढीला रखें।',
    storageMarathi: 'देठ खाली करून फ्रिजमध्ये प्लास्टिक पिशवीत सैल साठवा.',
    rating: 4.6,
    reviews: [
      { id: 'r12', user: 'Ajay V.', rating: 5, comment: 'Clean white head. No worms or black spots. Excellent!', date: '2026-07-05' }
    ]
  }
];

export const SEED_COUPONS: Coupon[] = [
  {
    code: 'FRESH20',
    discountType: 'percent',
    value: 20,
    minOrder: 200,
    description: 'Get 20% off on orders above ₹200.',
    descriptionHindi: '₹200 से अधिक के ऑर्डर पर 20% की छूट पाएं।',
    descriptionMarathi: '₹२०० पेक्षा जास्त ऑर्डर्सवर २०% सूट मिळवा.'
  },
  {
    code: 'FREE50',
    discountType: 'fixed',
    value: 50,
    minOrder: 300,
    description: 'Flat ₹50 discount on orders above ₹300.',
    descriptionHindi: '₹300 से अधिक के ऑर्डर पर सीधे ₹50 की छूट।',
    descriptionMarathi: '₹३०० पेक्षा जास्त ऑर्डर्सवर थेट ₹५० सूट.'
  },
  {
    code: 'FIRSTBUY',
    discountType: 'percent',
    value: 10,
    minOrder: 100,
    description: '10% off for your first order!',
    descriptionHindi: 'आपके पहले ऑर्डर पर 10% की छूट!',
    descriptionMarathi: 'तुमच्या पहिल्या ऑर्डरवर १०% सूट!'
  }
];
