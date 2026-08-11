import React from 'react';
import type { Service } from '../types';
import type { Language, Currency } from '../i18n/translations';
import { translations, exchangeRateILS } from '../i18n/translations';
import { Zap, ShieldCheck, ArrowRight } from 'lucide-react';
import { InstagramIcon, TikTokIcon, YouTubeIcon, FacebookIcon, TelegramIcon, TwitterIcon } from './Icons';

interface ServiceCardProps {
  service: Service;
  lang: Language;
  currency: Currency;
  onSelectService: (service: Service) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  lang,
  currency,
  onSelectService
}) => {
  const t = translations[lang];

  const getIcon = (cat: string) => {
    switch (cat) {
      case 'instagram': return <InstagramIcon className="w-5 h-5 text-black" />;
      case 'tiktok': return <TikTokIcon className="w-5 h-5 text-black" />;
      case 'youtube': return <YouTubeIcon className="w-5 h-5 text-black" />;
      case 'facebook': return <FacebookIcon className="w-5 h-5 text-black" />;
      case 'telegram': return <TelegramIcon className="w-5 h-5 text-black" />;
      case 'twitter': return <TwitterIcon className="w-5 h-5 text-black" />;
      default: return <Zap className="w-5 h-5 text-black" />;
    }
  };

  // Price conversion based on currency
  const displayPrice = currency === 'USD'
    ? `${service.pricePer1000} $`
    : `${(service.pricePer1000 * exchangeRateILS).toFixed(2)} ₪`;

  return (
    <div className="cartoon-card h-full min-h-[340px] p-4 sm:p-5 flex flex-col justify-between space-y-5 relative group overflow-hidden">
      
      <div className="space-y-4">
        {/* Category & Badge */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-100 border-2 border-black text-xs font-black text-black">
            {getIcon(service.category)}
            <span className="uppercase text-[11px] tracking-wider">{service.category}</span>
          </div>

          {service.badge && (
            <span className="cartoon-badge px-3 py-1 text-[11px]">
              {service.badge}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-lg font-black text-black ibm-700 leading-snug">
          {service.name}
        </h3>

        {/* Description */}
        <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
          {service.description}
        </p>

        {/* Features Meta */}
        <div className="space-y-2 pt-3 border-t-2 border-black text-xs font-bold text-black">
          <div className="flex items-center justify-between">
            <span className="text-zinc-600 flex items-center gap-1.5 font-bold">
              <Zap className="w-3.5 h-3.5 text-black" />
              {t.speedLabel}
            </span>
            <span className="font-extrabold text-black">{service.speed}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-zinc-600 flex items-center gap-1.5 font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-black" />
              {t.guaranteeLabel}
            </span>
            <span className="font-extrabold text-black">{service.guarantee}</span>
          </div>
        </div>
      </div>

      {/* Footer Price & Order Action */}
      <div className="pt-4 border-t-2 border-black flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="min-w-0">
          <span className="text-[10px] font-bold text-zinc-500 block">{t.pricePer1000Label}</span>
          <span className="text-xl font-black text-black ibm-700">
            {displayPrice}
          </span>
        </div>

        <button
          onClick={() => onSelectService(service)}
          className="w-full btn-cartoon-black px-4 py-2.5 text-xs sm:text-sm flex items-center justify-center gap-1.5"
        >
          <span>{t.orderNow}</span>
          <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
        </button>
      </div>

    </div>
  );
};
