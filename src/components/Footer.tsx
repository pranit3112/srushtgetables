import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { HelpCircle, ChevronDown, ChevronUp, Mail, MapPin, Phone, MessageSquare, ShieldCheck, FileText, ArrowRightLeft, Info, X } from 'lucide-react';

export const Footer: React.FC = () => {
  const { language, t, setScreen } = useStore();

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Policy Modal state
  const [policyType, setPolicyType] = useState<'privacy' | 'terms' | 'refund' | 'about' | 'contact' | null>(null);

  const faqs = [
    {
      q: 'Do you deliver organic vegetables and how are they sanitized?',
      qMr: 'तुम्ही सेंद्रिय भाज्या पोहोचवता का आणि त्या कशा धुतल्या जातात?',
      qHi: 'क्या आप जैविक सब्जियां वितरित करते हैं और उन्हें कैसे साफ किया जाता है?',
      a: 'Yes! We source directly from certified organic farms near Pune. All our vegetables are washed in ozonized water to remove surface dust, microbes, and pesticide residues without using any harmful chemicals.',
      aMr: 'होय! आम्ही पुण्याच्या सेंद्रिय शेतातून थेट भाज्या आणतो. सर्व भाज्या हानिकारक रसायनांचा वापर न करता ओझोनयुक्त पाण्याने धुतल्या जातात.',
      aHi: 'हाँ! हम पुणे के पास जैविक खेतों से सीधे सब्जियां लाते हैं। सभी सब्जियां बिना किसी हानिकारक रसायन के ओजोनयुक्त पानी में धुली जाती हैं।'
    },
    {
      q: 'What is your delivery coverage area and speed?',
      qMr: 'तुमचे डिलिव्हरी क्षेत्र आणि वेग काय आहे?',
      qHi: 'आपकी डिलीवरी का दायरा और गति क्या है?',
      a: 'Currently, we deliver within a 10 km radius in Pune (including Shivajinagar, Kothrud, Kalyaninagar, Aundh, and Viman Nagar). Standard delivery takes under 2 hours, and we also offer selectable scheduled delivery slots.',
      aMr: 'सध्या आम्ही पुणे शहरात १० किमीच्या आत डिलिव्हरी देतो (शिवाजीनगर, कोथरूड, कल्याणीनगर, औंध, विमान नगर). साधारणपणे २ तासांच्या आत डिलिव्हरी मिळते.',
      aHi: 'वर्तमान में हम पुणे में 10 किमी के भीतर डिलीवरी करते हैं (शिवाजीनगर, कोथरुड, कल्याणीनगर, औंध, विमान नगर)। सामान्य रूप से 2 घंटे के भीतर डिलीवरी मिलती है।'
    },
    {
      q: 'What is your return and refund policy?',
      qMr: 'तुमची रिटर्न आणि रिफंड पॉलिसी काय आहे?',
      qHi: 'आपकी वापसी और रिफंड नीति क्या है?',
      a: 'We have a "no questions asked" return policy. If you receive any vegetable that is not fresh or damaged, you can return it at the door to our delivery executive, or contact us on WhatsApp within 2 hours for an instant replacement or refund.',
      aMr: 'आमचे "कोणतेही प्रश्न न विचारता" रिटर्न धोरण आहे. भाजी ताजी नसल्यास किंवा खराब असल्यास, तुम्ही ती थेट डिलिव्हरी पार्टनरकडे परत करू शकता किंवा रिफंड मिळवू शकता.',
      aHi: 'हमारी "बिना किसी सवाल के" वापसी नीति है। यदि आपको कोई सब्जी ताजी नहीं मिलती है, तो आप उसे सीधे डिलीवरी एजेंट को वापस कर सकते हैं या रिफंड प्राप्त कर सकते हैं।'
    }
  ];

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <footer className="bg-zinc-900 text-zinc-300 border-t border-emerald-950 pt-12 pb-6 mt-16 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-zinc-800">
        {/* Brand Column */}
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center space-x-2">
            <span className="text-3xl">🥦</span>
            <h3 className="text-lg font-bold text-white font-sans">{t('appName')}</h3>
          </div>
          <p className="text-xs text-zinc-400 font-sans leading-relaxed">
            Premium, fast and farm-fresh vegetable deliveries directly to your doorstep in Pune. Sourced from local farmers daily to guarantee quality, nutrition, and affordability.
          </p>
          <div className="flex space-x-3 pt-2">
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-emerald-950 text-emerald-400 rounded-full hover:bg-emerald-800 hover:text-white transition-colors"
              title="WhatsApp Farmers Support"
            >
              <MessageSquare size={16} />
            </a>
          </div>
        </div>

        {/* FAQs Collapsible column */}
        <div className="md:col-span-5 space-y-4">
          <h4 className="text-xs font-black uppercase text-emerald-400 font-mono tracking-wider">
            Frequently Asked Questions
          </h4>
          <div className="space-y-2">
            {faqs.map((faq, idx) => {
              const qText = language === 'mr' ? faq.qMr : language === 'hi' ? faq.qHi : faq.q;
              const aText = language === 'mr' ? faq.aMr : language === 'hi' ? faq.aHi : faq.a;

              return (
                <div
                  key={idx}
                  className="bg-zinc-850/50 rounded-2xl border border-zinc-800 overflow-hidden"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full px-4 py-3 text-xs font-bold text-left text-white flex justify-between items-center hover:bg-zinc-800/40 transition-colors"
                  >
                    <span>{qText}</span>
                    {openFaq === idx ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>
                  {openFaq === idx && (
                    <div className="px-4 pb-3 pt-1 text-[11px] text-zinc-400 font-sans leading-relaxed">
                      {aText}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact info column */}
        <div className="md:col-span-3 space-y-4 text-xs">
          <h4 className="text-xs font-black uppercase text-emerald-400 font-mono tracking-wider">
            Contact & Location
          </h4>
          <div className="space-y-3">
            <div className="flex items-start space-x-2.5">
              <MapPin size={15} className="text-emerald-500 flex-shrink-0 mt-0.5" />
              <span className="text-zinc-400">
                Fresh Vegetable Hub, Gate No 4, Market Yard, Gultekdi, Pune - 411037
              </span>
            </div>
            <div className="flex items-center space-x-2.5">
              <Phone size={15} className="text-emerald-500 flex-shrink-0" />
              <span className="text-zinc-400">+91 98765 43210</span>
            </div>
            <div className="flex items-center space-x-2.5">
              <Mail size={15} className="text-emerald-500 flex-shrink-0" />
              <span className="text-zinc-400">support@freshvegetablestore.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Policies Footer bar */}
      <div className="max-w-7xl mx-auto px-4 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-zinc-500">
        <p className="font-sans">
          © 2026 Fresh Vegetable Store. Sourced under Pune Farmers Association. All Rights Reserved.
        </p>

        {/* Links to pages */}
        <div className="flex flex-wrap justify-center gap-4">
          <button onClick={() => setPolicyType('about')} className="hover:text-emerald-400 hover:underline cursor-pointer">About Us</button>
          <button onClick={() => setPolicyType('contact')} className="hover:text-emerald-400 hover:underline cursor-pointer">Contact Us</button>
          <button onClick={() => setPolicyType('privacy')} className="hover:text-emerald-400 hover:underline cursor-pointer">Privacy Policy</button>
          <button onClick={() => setPolicyType('terms')} className="hover:text-emerald-400 hover:underline cursor-pointer">Terms & Conditions</button>
          <button onClick={() => setPolicyType('refund')} className="hover:text-emerald-400 hover:underline cursor-pointer">Refund Policy</button>
          <button onClick={() => setScreen('admin')} className="hover:text-emerald-400 hover:underline cursor-pointer text-zinc-500 flex items-center space-x-1 font-mono text-[10px]">
            <ShieldCheck size={12} className="text-zinc-500" />
            <span>Admin Panel</span>
          </button>
        </div>
      </div>

      {/* Policy Modal Drawer for full details compliance */}
      {policyType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="absolute inset-0" onClick={() => setPolicyType(null)} />
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 p-6 rounded-3xl max-w-xl max-h-[80vh] overflow-y-auto relative z-10 shadow-2xl space-y-4 animate-scaleUp">
            <button
              onClick={() => setPolicyType(null)}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-600"
            >
              <X size={18} />
            </button>

            {policyType === 'about' && (
              <div className="space-y-3 text-xs">
                <div className="flex items-center space-x-1 text-emerald-600">
                  <Info size={16} />
                  <h3 className="text-sm font-black uppercase font-mono">About Us</h3>
                </div>
                <p className="font-sans leading-relaxed">
                  Established in 2024, the <b>Fresh Vegetable Store</b> bridges the gap between regional organic farmers and local families in Pune. By eliminating intermediate middlemen, we guarantee that vegetables are harvested at sunrise and delivered directly to your doorstep in under 2 hours.
                </p>
                <p className="font-sans leading-relaxed">
                  Our state-of-the-art logistics center washes all green crops using eco-friendly ozone purification systems to eliminate pesticide traces and contaminants while maintaining 100% natural nutritional values.
                </p>
              </div>
            )}

            {policyType === 'contact' && (
              <div className="space-y-3 text-xs">
                <div className="flex items-center space-x-1 text-emerald-600">
                  <Mail size={16} />
                  <h3 className="text-sm font-black uppercase font-mono">Contact Us</h3>
                </div>
                <p className="font-sans">
                  We value your feedback and recommendations. You can reach out directly via our central channels:
                </p>
                <ul className="space-y-2 list-disc list-inside font-mono">
                  <li>📞 Phone: +91 98765 43210 (Pune Central Hub)</li>
                  <li>✉️ Email: support@freshvegetablestore.com</li>
                  <li>🏢 Address: Market Yard Gate No 4, Gultekdi, Pune - 411037</li>
                </ul>
              </div>
            )}

            {policyType === 'privacy' && (
              <div className="space-y-3 text-xs">
                <div className="flex items-center space-x-1 text-emerald-600">
                  <ShieldCheck size={16} />
                  <h3 className="text-sm font-black uppercase font-mono">Privacy Policy</h3>
                </div>
                <p className="font-sans leading-relaxed text-zinc-500">
                  This Privacy Policy describes how Fresh Vegetable Store collects, uses, and shares your personal information. We respect your security and encrypt your details (Phone, Email, delivery coordinates) with SSL sockets.
                </p>
                <p className="font-sans leading-relaxed text-zinc-500">
                  We do NOT sell or distribute your data. All address tracking coordinates are stored strictly in client-side storage cache configurations to ensure absolute sovereignty.
                </p>
              </div>
            )}

            {policyType === 'terms' && (
              <div className="space-y-3 text-xs">
                <div className="flex items-center space-x-1 text-emerald-600">
                  <FileText size={16} />
                  <h3 className="text-sm font-black uppercase font-mono">Terms & Conditions</h3>
                </div>
                <p className="font-sans leading-relaxed text-zinc-500">
                  By accessing and utilizing our e-commerce vegetable ordering platform, you agree to our local terms and agri-delivery conditions:
                </p>
                <ul className="list-decimal list-inside space-y-1 text-zinc-500 leading-relaxed">
                  <li>Orders are restricted to our 10 km physical delivery limits in Pune.</li>
                  <li>Payment options (UPI/Cards/COD) must be fulfilled immediately upon dispatcher handover.</li>
                  <li>Product pricing may fluctuate daily based on direct farm yard harvests.</li>
                </ul>
              </div>
            )}

            {policyType === 'refund' && (
              <div className="space-y-3 text-xs">
                <div className="flex items-center space-x-1 text-emerald-600">
                  <ArrowRightLeft size={16} />
                  <h3 className="text-sm font-black uppercase font-mono">Return & Refund Policy</h3>
                </div>
                <p className="font-sans leading-relaxed">
                  We guarantee 100% farm-fresh quality. If any delivered leafy or root vegetables do not meet your expectations, we support:
                </p>
                <ul className="list-disc list-inside space-y-1 leading-relaxed">
                  <li><b>Doorstep Return</b>: Hand back substandard items directly to the delivery partner on arrival.</li>
                  <li><b>Instant Replacements</b>: Reach us within 2 hours on WhatsApp with picture proof for immediate dispatch.</li>
                  <li><b>Refunds</b>: Direct UPI reversal within 30 minutes.</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  );
};
