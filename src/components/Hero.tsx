import React from 'react';
import { useStore } from '../context/StoreContext';
import { Leaf, Clock, BadgeCheck, Flame, Tag, ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  const { coupons, setScreen, language, t } = useStore();

  const features = [
    {
      icon: <Leaf className="text-emerald-600 dark:text-emerald-400" size={24} />,
      title: t('farmFresh'),
      desc: t('farmFreshDesc'),
    },
    {
      icon: <Clock className="text-emerald-600 dark:text-emerald-400" size={24} />,
      title: t('sameDayDelivery'),
      desc: t('sameDayDeliveryDesc'),
    },
    {
      icon: <BadgeCheck className="text-emerald-600 dark:text-emerald-400" size={24} />,
      title: t('qualityChecked'),
      desc: t('qualityCheckedDesc'),
    },
  ];

  return (
    <section className="relative overflow-hidden bg-emerald-50/50 dark:bg-zinc-950 py-10 md:py-16 transition-colors duration-200">
      {/* Decorative ambient background drops */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-emerald-100/50 dark:bg-emerald-950/20 blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-emerald-50 dark:bg-emerald-900/10 blur-2xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Texts Column */}
        <div className="lg:col-span-7 flex flex-col space-y-6">
          {/* Tagline */}
          <div className="inline-flex items-center space-x-1 bg-emerald-100 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-400 text-xs px-3 py-1.5 rounded-full font-mono w-max">
            <Flame size={12} className="animate-bounce" />
            <span>
              {language === 'mr'
                ? '१००% नैसर्गिक शेतातून थेट'
                : language === 'hi'
                ? '100% प्राकृतिक खेतों से सीधे'
                : '100% Direct From Farmers'}
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl md:text-5xl font-extrabold text-zinc-900 dark:text-white tracking-tight leading-[1.1] font-sans">
            {t('heroHeadline')}
          </h2>

          <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-400 max-w-lg font-sans">
            {t('heroSubheadline')}
          </p>

          {/* Feature Badges Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            {features.map((feat, idx) => (
              <div
                key={idx}
                className="flex items-start space-x-3 bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-zinc-100 dark:border-zinc-800/80 shadow-xs"
              >
                <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50">
                  {feat.icon}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200 font-sans">
                    {feat.title}
                  </h4>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {feat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Banner Graphics & Coupon Column */}
        <div className="lg:col-span-5 flex flex-col space-y-4">
          {/* Main Visual Banner */}
          <div className="relative rounded-3xl overflow-hidden bg-linear-to-tr from-emerald-800 to-emerald-600 p-6 text-white shadow-xl h-64 flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-44 h-44 -mt-6 -mr-6 opacity-30 select-none pointer-events-none">
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="50" fill="white" />
              </svg>
            </div>
            
            <div className="z-10">
              <span className="text-[10px] uppercase font-mono tracking-wider bg-white/20 px-2 py-1 rounded">
                {language === 'mr' ? 'आजची सवलत' : language === 'hi' ? 'आज की छूट' : "TODAY'S SPECIAL"}
              </span>
              <h3 className="text-2xl font-black mt-2 font-sans tracking-tight">
                {language === 'mr'
                  ? 'हिरव्या पालेभाज्यांवर २०% पर्यंत सूट!'
                  : language === 'hi'
                  ? 'हरी पत्तेदार सब्जियों पर 20% तक की छूट!'
                  : 'Up to 20% Off on Fresh Greens!'}
              </h3>
              <p className="text-xs text-emerald-100 mt-1 max-w-[240px]">
                {language === 'mr'
                  ? 'रासायनिक कीटकनाशक मुक्त भाजी थेट तुमच्या स्वयंपाकघरात.'
                  : language === 'hi'
                  ? 'बिना किसी रसायन के सीधे आपके रसोईघर में।'
                  : 'Pesticide-free local organic greens delivered fresh.'}
              </p>
            </div>

            <div className="flex justify-between items-center z-10 pt-4">
              <div className="flex -space-x-2">
                <img
                  className="w-8 h-8 rounded-full border-2 border-emerald-600 object-cover"
                  src="https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=100"
                  alt="Spinach"
                />
                <img
                  className="w-8 h-8 rounded-full border-2 border-emerald-600 object-cover"
                  src="https://images.unsplash.com/photo-1515002246390-7bf7e8f87b54?w=100"
                  alt="Coriander"
                />
                <img
                  className="w-8 h-8 rounded-full border-2 border-emerald-600 object-cover"
                  src="https://images.unsplash.com/photo-1595855759920-86582396756a?w=100"
                  alt="Tomato"
                />
              </div>
              <div className="text-[10px] font-mono text-emerald-100">
                ⭐ Rated 4.9/5 by 3,000+ local families
              </div>
            </div>
          </div>

          {/* Promo Coupons Swiper/Container */}
          <div className="bg-white dark:bg-zinc-900 border border-emerald-100 dark:border-zinc-800 p-4 rounded-2xl shadow-xs">
            <div className="flex items-center space-x-2 mb-2">
              <Tag size={16} className="text-emerald-600" />
              <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200 uppercase font-mono tracking-wider">
                {t('todaysOffers')}
              </h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {coupons.map((coup) => (
                <div
                  key={coup.code}
                  className="border border-dashed border-emerald-200 dark:border-zinc-700 p-2.5 rounded-xl bg-emerald-50/20 dark:bg-zinc-950 flex flex-col justify-between"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-black font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-100 dark:border-emerald-800">
                      {coup.code}
                    </span>
                    <span className="text-[10px] font-bold text-red-500 font-mono">
                      {coup.discountType === 'percent' ? `${coup.value}% OFF` : `₹${coup.value} OFF`}
                    </span>
                  </div>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1 font-sans">
                    {language === 'mr' ? coup.descriptionMarathi : language === 'hi' ? coup.descriptionHindi : coup.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
