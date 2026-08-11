import React, { useState } from 'react';
import type { AdCampaign } from '../types';
import { Megaphone, X, Sparkles } from 'lucide-react';

interface AdsBannerProps {
  ads: AdCampaign[];
}

export const AdsBanner: React.FC<AdsBannerProps> = ({ ads }) => {
  const activeAds = ads.filter((ad) => ad.active);
  const popupAd = activeAds.find((ad) => ad.type === 'popup');
  const topBannerAd = activeAds.find((ad) => ad.type === 'top_banner');
  const cardAds = activeAds.filter((ad) => ad.type === 'card_box');

  const [dismissPopup, setDismissPopup] = useState(false);
  const [dismissTopBanner, setDismissTopBanner] = useState(false);

  return (
    <>
      {/* Top 3D Cartoon Banner Ad */}
      {topBannerAd && !dismissTopBanner && (
        <div className="w-full bg-black text-white border-b-3 border-black px-4 py-2.5 text-xs sm:text-sm font-bold shadow-[0_4px_0px_#71717a] relative z-30">
          <a
            href={topBannerAd.url || 'https://wa.me/970598951793'}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 max-w-7xl mx-auto text-center sm:text-right flex-1 hover:opacity-90 transition-opacity"
          >
            <span className="px-2.5 py-0.5 rounded-full bg-white text-black border border-white text-[11px] font-black shrink-0">
              {topBannerAd.badgeText || 'إعلان مهم 📢'}
            </span>
            <span className="font-bold text-white truncate">
              {topBannerAd.title} - <span className="text-zinc-300 font-semibold">{topBannerAd.description}</span>
            </span>
          </a>

          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <button
              onClick={() => setDismissTopBanner(true)}
              className="p-1 rounded-md text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {cardAds.length > 0 && (
        <section className="py-6 bg-zinc-100 border-b-4 border-black">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 mb-4 flex-wrap">
              <div>
                <p className="text-xs font-black uppercase text-zinc-500">إعلانات اليوم</p>
                <h2 className="text-xl sm:text-2xl font-black text-black ibm-700">تابع عروض الإعلانات المميزة</h2>
              </div>
              <p className="text-xs text-zinc-600 font-semibold">اضغط على أي بطاقة لزيارة موقع العميل مباشرة.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {cardAds.map((ad) => (
                <a
                  key={ad.id}
                  href={ad.url || 'https://wa.me/970598951793'}
                  target="_blank"
                  rel="noreferrer"
                  className="group block rounded-[28px] border-4 border-black bg-white p-5 shadow-[8px_8px_0px_#000000] transition-transform hover:-translate-y-1 hover:shadow-[10px_10px_0px_#000000]"
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="cartoon-badge px-3 py-1 text-[11px]">{ad.badgeText || 'إعلان'}</span>
                    {ad.discountPercentage && (
                      <span className="cartoon-badge-white px-3 py-1 text-[11px]">{ad.discountPercentage}% خصم</span>
                    )}
                  </div>

                  <h3 className="text-lg font-black text-black ibm-700 leading-snug mb-3">{ad.title}</h3>
                  <p className="text-sm font-semibold leading-relaxed text-zinc-600 mb-5">{ad.description}</p>

                  <div className="flex items-center justify-between gap-3 text-xs font-black text-black">
                    <span className="border-2 border-black rounded-2xl px-3 py-2 bg-zinc-100">اضغط للزيارة</span>
                    <span className="text-zinc-500">المزيد</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3D Cartoon Modal Popup Ad */}
      {popupAd && !dismissPopup && (
        <div className="fixed inset-0 z-[120] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 dir-rtl select-none">
          <div className="max-w-lg w-full cartoon-panel p-6 sm:p-8 space-y-6 relative overflow-hidden bg-white">
            {/* Close Button */}
            <button
              onClick={() => setDismissPopup(true)}
              className="absolute top-4 left-4 p-2 rounded-xl bg-white hover:bg-zinc-100 border-2 border-black text-black shadow-[2px_2px_0px_#000000]"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Glowing Accent */}
            <div className="w-16 h-16 rounded-2xl bg-black text-white border-3 border-black flex items-center justify-center shadow-[4px_4px_0px_#71717a]">
              <Megaphone className="w-8 h-8 animate-bounce text-white" />
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="cartoon-badge px-3 py-1 text-xs">
                  {popupAd.badgeText || 'حملة إعلانية 3D'}
                </span>
                {popupAd.discountPercentage && (
                  <span className="cartoon-badge-white px-3 py-1 text-xs">
                    خصم {popupAd.discountPercentage}%
                  </span>
                )}
              </div>

              <h2 className="text-2xl font-black text-black ibm-700 leading-snug">
                {popupAd.title}
              </h2>

              <p className="text-sm font-semibold text-zinc-600 leading-relaxed">
                {popupAd.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="https://wa.me/970598951793"
                target="_blank"
                rel="noreferrer"
                onClick={() => setDismissPopup(true)}
                className="flex-1 py-3.5 px-6 btn-cartoon-black text-sm flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>{popupAd.buttonText}</span>
              </a>

              <button
                onClick={() => setDismissPopup(true)}
                className="py-3.5 px-6 btn-cartoon-white text-sm"
              >
                إغلاق الإعلان
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
