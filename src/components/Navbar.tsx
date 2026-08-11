import React, { useState } from 'react';
import type { Language, Currency } from '../i18n/translations';
import { translations } from '../i18n/translations';
import { Sparkles, Headphones, User, Wifi, Globe, DollarSign } from 'lucide-react';

interface NavbarProps {
  userName: string;
  userIp: string;
  lang: Language;
  currency: Currency;
  onToggleLang: () => void;
  onToggleCurrency: () => void;
  onOpenSupport: () => void;
  onOpenAdminPrompt: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  userName,
  userIp,
  lang,
  currency,
  onToggleLang,
  onToggleCurrency,
  onOpenSupport,
  onOpenAdminPrompt
}) => {
  const t = translations[lang];
  const [logoClickCount, setLogoClickCount] = useState(0);

  const handleLogoClick = () => {
    const nextCount = logoClickCount + 1;
    if (nextCount >= 6) {
      setLogoClickCount(0);
      onOpenAdminPrompt();
    } else {
      setLogoClickCount(nextCount);
      // Reset timer
      setTimeout(() => {
        setLogoClickCount(0);
      }, 3000);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b-4 border-black shadow-[0_4px_0px_#000000]">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-5 lg:px-8 py-3 sm:py-0">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            onClick={handleLogoClick}
            className="flex items-center gap-3 cursor-pointer select-none group min-w-0"
            title="Logo"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-black text-white border-3 border-black flex items-center justify-center shadow-[3px_3px_0px_#000000] group-hover:translate-y-[-2px] transition-transform shrink-0">
              <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
            </div>

            <div className="min-w-0">
              <h1 className="text-base sm:text-xl lg:text-2xl font-black text-black ibm-700 tracking-tight flex items-center gap-2 flex-wrap">
                <span>{t.platformName}</span>
                <span className="text-[9px] sm:text-[10px] px-2 py-0.5 rounded-full bg-black text-white border-2 border-black font-bold">
                  3D PRO
                </span>
              </h1>
              <p className="text-[10px] sm:text-[11px] font-bold text-zinc-600 truncate">{t.platformSubtitle}</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm font-bold text-black">
            <a href="#services" className="hover:underline underline-offset-4 py-1">{t.navServices}</a>
            <a href="#why-us" className="hover:underline underline-offset-4 py-1">{t.navWhyUs}</a>
            <a href="#faq" className="hover:underline underline-offset-4 py-1">{t.navFaq}</a>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <button
              onClick={onToggleCurrency}
              className="px-2.5 py-2 rounded-xl bg-white hover:bg-zinc-100 border-3 border-black font-black text-[9px] sm:text-xs text-black shadow-[3px_3px_0px_#000000] active:translate-y-[2px] active:shadow-[0px_0px_0px_#000000] transition-all flex items-center gap-1.5"
              title="تغيير العملة (Dollar / Shekel)"
            >
              <DollarSign className="w-3.5 h-3.5" />
              <span>{currency === 'USD' ? 'USD ($)' : 'ILS (₪)'}</span>
            </button>

            <button
              onClick={onToggleLang}
              className="px-2.5 py-2 rounded-xl bg-black text-white hover:bg-zinc-800 border-3 border-black font-black text-[9px] sm:text-xs shadow-[3px_3px_0px_#71717a] active:translate-y-[2px] active:shadow-[0px_0px_0px_#71717a] transition-all flex items-center gap-1.5"
              title="تغيير اللغة (Arabic / English)"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
            </button>

            {userName && (
              <div className="hidden xl:flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-100 border-2 border-black text-xs font-bold text-black">
                <User className="w-3.5 h-3.5" />
                <span>{t.welcomeUser} {userName}</span>
                <span className="text-zinc-400">|</span>
                <Wifi className="w-3 h-3 text-zinc-600" />
                <span className="font-mono text-[10px] text-zinc-500">{userIp}</span>
              </div>
            )}

            <button
              onClick={onOpenSupport}
              className="btn-cartoon-white px-3 py-2 text-[9px] sm:text-xs flex items-center gap-1.5"
            >
              <Headphones className="w-4 h-4" />
              <span>{t.navSupport}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
