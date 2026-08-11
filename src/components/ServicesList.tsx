import React, { useState } from 'react';
import type { Service } from '../types';
import type { Language, Currency } from '../i18n/translations';
import { translations } from '../i18n/translations';
import { ServiceCard } from './ServiceCard';
import { Grid } from 'lucide-react';
import { InstagramIcon, TikTokIcon, YouTubeIcon, FacebookIcon, TelegramIcon, TwitterIcon } from './Icons';

interface ServicesListProps {
  services: Service[];
  lang: Language;
  currency: Currency;
  onSelectService: (service: Service) => void;
}

export const ServicesList: React.FC<ServicesListProps> = ({
  services,
  lang,
  currency,
  onSelectService
}) => {
  const t = translations[lang];
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: t.catAll, icon: Grid },
    { id: 'instagram', label: t.catInstagram, icon: InstagramIcon },
    { id: 'tiktok', label: t.catTikTok, icon: TikTokIcon },
    { id: 'youtube', label: t.catYouTube, icon: YouTubeIcon },
    { id: 'facebook', label: t.catFacebook, icon: FacebookIcon },
    { id: 'telegram', label: t.catTelegram, icon: TelegramIcon },
    { id: 'twitter', label: t.catTwitter, icon: TwitterIcon },
  ];

  const filteredServices = selectedCategory === 'all'
    ? services
    : services.filter((s) => s.category === selectedCategory);

  return (
    <section id="services" className="py-10 sm:py-12 md:py-16 max-w-[1400px] mx-auto px-3 sm:px-5 lg:px-8 space-y-6 sm:space-y-8 scroll-mt-20">
      
      {/* Section Title */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-black ibm-700 leading-tight">
          {lang === 'ar' ? 'دليل الخدمات وباقات النمو الرقمي 3D 🔥' : '3D Services & Growth Packages 🔥'}
        </h2>
        <p className="text-sm text-zinc-600 font-semibold">
          {lang === 'ar'
            ? 'اختر الباقة المناسبة لحسابك وسيتم احتساب التكلفة واستكمال طلبك بسرعة قياسية عبر الواتساب.'
            : 'Select your desired package, calculate cost live, and complete your order instantly via WhatsApp.'}
        </p>
      </div>

      {/* 3D Cartoon Category Tabs */}
      <div className="flex items-center justify-start sm:justify-center gap-2.5 overflow-x-auto pb-3 pt-1 scrollbar-none">
        {categories.map((cat) => {
          const IconComponent = cat.icon;
          const isActive = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-black transition-all shrink-0 border-3 border-black ${
                isActive
                  ? 'bg-black text-white shadow-[4px_4px_0px_#71717a] scale-105'
                  : 'bg-white hover:bg-zinc-100 text-black shadow-[4px_4px_0px_#000000]'
              }`}
            >
              <IconComponent className="w-4 h-4" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 pt-2">
        {filteredServices.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            lang={lang}
            currency={currency}
            onSelectService={onSelectService}
          />
        ))}
      </div>

    </section>
  );
};
