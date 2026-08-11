import React from 'react';
import type { SystemNotification } from '../types';
import { Bell, Sparkles } from 'lucide-react';

interface NotificationTickerProps {
  notifications: SystemNotification[];
}

export const NotificationTicker: React.FC<NotificationTickerProps> = ({ notifications }) => {
  const activeNotifications = notifications.filter((n) => n.active);

  if (activeNotifications.length === 0) return null;

  return (
    <div className="w-full bg-white border-b-3 border-black py-2.5 px-4 overflow-hidden relative dir-rtl">
      <div className="max-w-7xl mx-auto flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1 rounded-xl bg-black text-white text-xs font-black shrink-0 border-2 border-black shadow-[2px_2px_0px_#71717a]">
          <Bell className="w-3.5 h-3.5 animate-bounce text-white" />
          <span>التحديثات</span>
        </div>

        <div className="flex-1 overflow-hidden relative">
          <div className="ticker-track text-xs sm:text-sm font-bold text-black">
            {[...activeNotifications, ...activeNotifications, ...activeNotifications].map((n, idx) => (
              <div key={`${n.id}-${idx}`} className="inline-flex items-center gap-2 shrink-0 px-4 whitespace-nowrap">
                <Sparkles className="w-3.5 h-3.5 text-black" />
                <span>{n.title || 'تحديث'}: {n.text}</span>
                <span className="text-[10px] text-zinc-500 font-mono">({n.date})</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
