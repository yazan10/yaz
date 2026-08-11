import React from 'react';
import type { AdCampaign } from '../types';
import { ExternalLink } from 'lucide-react';

interface AdCardGridProps {
  ads: AdCampaign[];
}

export const AdCardGrid: React.FC<AdCardGridProps> = ({ ads }) => {
  const cardAds = ads.filter((ad) => ad.active && ad.type === 'card_box');

  if (cardAds.length === 0) return null;

  return (
    <section className="py-8 sm:py-10 bg-zinc-50 border-y-4 border-black">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-5 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-6">
          <div>
            <p className="text-[11px] uppercase text-zinc-500 font-black tracking-[0.25em]">إعلانات مميزة</p>
            <h2 className="text-2xl sm:text-3xl font-black text-black ibm-700 mt-2">عروض الزبائن وروابط مباشرة</h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-600 font-semibold max-w-xl">
            اضغط على أي بطاقة لزيارة موقع العميل أو العرض مباشرة، وألق نظرة على الخدمات الجديدة في الإعلان.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
          {cardAds.map((ad) => (
            <a
              key={ad.id}
              href={ad.url || 'https://wa.me/970598951793'}
              target="_blank"
              rel="noreferrer"
              className="group block h-full rounded-[28px] border-4 border-black bg-white p-5 shadow-[8px_8px_0px_#000000] transition-transform hover:-translate-y-1 hover:shadow-[10px_10px_0px_#000000]"
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="cartoon-badge px-3 py-1 text-[11px]">{ad.badgeText || 'إعلان خاص'}</span>
                <span className="text-[10px] font-black uppercase text-zinc-500 flex items-center gap-1">
                  <ExternalLink className="w-3.5 h-3.5" />
                  زيارة الرابط
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-black text-black ibm-700 leading-snug mb-3">{ad.title}</h3>
              <p className="text-sm leading-relaxed font-semibold text-zinc-600 mb-5">{ad.description}</p>

              <div className="flex items-center justify-between gap-3">
                <span className="rounded-2xl border-2 border-black bg-zinc-100 px-3 py-2 text-[11px] font-black text-black">
                  اضغط للموقع
                </span>
                <span className="text-xs font-black text-zinc-500">إعلان سريع</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
