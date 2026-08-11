import React, { useState } from 'react';
import type { AdCampaign, SystemNotification, BlockedIP, SupportTicket, Order, Service } from '../types';
import {
  Megaphone,
  Bell,
  ShieldOff,
  Headphones,
  ShoppingBag,
  Plus,
  Trash2,
  LogOut,
  Sparkles,
  ExternalLink,
  Layers
} from 'lucide-react';

interface AdminDashboardProps {
  ads: AdCampaign[];
  notifications: SystemNotification[];
  blockedIPs: BlockedIP[];
  supportTickets: SupportTicket[];
  orders: Order[];
  services: Service[];
  onUpdateAds: (ads: AdCampaign[]) => void;
  onUpdateNotifications: (notifs: SystemNotification[]) => void;
  onUpdateBlockedIPs: (ips: BlockedIP[]) => void;
  onUpdateSupportTickets: (tickets: SupportTicket[]) => void;
  onUpdateServices: (services: Service[]) => void;
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  ads,
  notifications,
  blockedIPs,
  supportTickets,
  orders,
  services,
  onUpdateAds,
  onUpdateNotifications,
  onUpdateBlockedIPs,
  onUpdateSupportTickets,
  onUpdateServices,
  onLogout
}) => {
  const [activeTab, setActiveTab] = useState<'ads' | 'notifs' | 'ip' | 'tickets' | 'orders' | 'services'>('ads');

  // Ad Form State
  const [adTitle, setAdTitle] = useState('');
  const [adDesc, setAdDesc] = useState('');
  const [adBadge, setAdBadge] = useState('عرض خاص 🔥');
  const [adDiscount] = useState<number>(20);
  const [adType, setAdType] = useState<'popup' | 'top_banner'>('popup');

  // Notif Form State
  const [notifTitle, setNotifTitle] = useState('إشعار جديد');
  const [notifText, setNotifText] = useState('');
  const [notifType] = useState<'info' | 'warning' | 'discount' | 'urgent'>('info');

  // IP Block Form State
  const [blockIpInput, setBlockIpInput] = useState('');
  const [blockReason, setBlockReason] = useState('محاولة فحص كود مصدري أو سلوك مشبوه');

  // --- AD HANDLERS ---
  const handleAddAd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adTitle.trim() || !adDesc.trim()) return;

    const newAd: AdCampaign = {
      id: 'AD-' + Date.now(),
      title: adTitle,
      description: adDesc,
      badgeText: adBadge,
      discountPercentage: adDiscount,
      buttonText: 'احصل على العرض عبر الواتساب',
      active: true,
      type: adType,
      createdAt: new Date().toISOString()
    };

    onUpdateAds([newAd, ...ads]);
    setAdTitle('');
    setAdDesc('');
  };

  const handleToggleAd = (id: string) => {
    onUpdateAds(ads.map((ad) => (ad.id === id ? { ...ad, active: !ad.active } : ad)));
  };

  const handleDeleteAd = (id: string) => {
    onUpdateAds(ads.filter((ad) => ad.id !== id));
  };

  // --- NOTIFICATION HANDLERS ---
  const handleAddNotif = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifText.trim()) return;

    const newNotif: SystemNotification = {
      id: 'NOTIF-' + Date.now(),
      title: notifTitle.trim() || 'إشعار جديد',
      text: notifText,
      type: notifType,
      active: true,
      date: 'الآن'
    };

    onUpdateNotifications([newNotif, ...notifications]);
    setNotifTitle('إشعار جديد');
    setNotifText('');
  };

  const handleToggleNotif = (id: string) => {
    onUpdateNotifications(notifications.map((n) => (n.id === id ? { ...n, active: !n.active } : n)));
  };

  const handleDeleteNotif = (id: string) => {
    onUpdateNotifications(notifications.filter((n) => n.id !== id));
  };

  // --- IP BLOCK HANDLERS ---
  const handleBlockIp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blockIpInput.trim()) return;

    const newBlock: BlockedIP = {
      id: 'BLK-' + Date.now(),
      ip: blockIpInput.trim(),
      reason: blockReason,
      blockedAt: new Date().toLocaleDateString('ar-EG')
    };

    onUpdateBlockedIPs([newBlock, ...blockedIPs]);
    setBlockIpInput('');
  };

  const handleUnblockIp = (id: string) => {
    onUpdateBlockedIPs(blockedIPs.filter((b) => b.id !== id));
  };

  // --- TICKET HANDLERS ---
  const handleUpdateTicketStatus = (id: string, status: 'open' | 'in_progress' | 'closed') => {
    onUpdateSupportTickets(
      supportTickets.map((t) => (t.id === id ? { ...t, status } : t))
    );
  };

  // --- SERVICE FORM STATE ---
  const [serviceForm, setServiceForm] = useState({
    category: 'instagram' as Service['category'],
    name: '',
    description: '',
    pricePer1000: 10,
    minQuantity: 100,
    maxQuantity: 10000,
    speed: 'مباشر',
    guarantee: 'ضمان 30 يوم',
    badge: ''
  });
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);

  const resetServiceForm = () => {
    setServiceForm({
      category: 'instagram',
      name: '',
      description: '',
      pricePer1000: 10,
      minQuantity: 100,
      maxQuantity: 10000,
      speed: 'مباشر',
      guarantee: 'ضمان 30 يوم',
      badge: ''
    });
    setEditingServiceId(null);
  };

  const handleAddOrUpdateService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceForm.name.trim() || !serviceForm.description.trim()) return;

    const payload: Service = {
      id: editingServiceId || `SRV-${Date.now()}`,
      category: serviceForm.category,
      name: serviceForm.name.trim(),
      description: serviceForm.description.trim(),
      pricePer1000: serviceForm.pricePer1000,
      minQuantity: serviceForm.minQuantity,
      maxQuantity: serviceForm.maxQuantity,
      speed: serviceForm.speed.trim() || 'مباشر',
      guarantee: serviceForm.guarantee.trim() || 'ضمان 30 يوم',
      badge: serviceForm.badge.trim() || undefined,
      iconName: serviceForm.category
    };

    if (editingServiceId) {
      onUpdateServices(services.map((s) => (s.id === editingServiceId ? payload : s)));
    } else {
      onUpdateServices([payload, ...services]);
    }

    resetServiceForm();
  };

  const handleEditService = (service: Service) => {
    setEditingServiceId(service.id);
    setServiceForm({
      category: service.category,
      name: service.name,
      description: service.description,
      pricePer1000: service.pricePer1000,
      minQuantity: service.minQuantity,
      maxQuantity: service.maxQuantity,
      speed: service.speed,
      guarantee: service.guarantee,
      badge: service.badge || ''
    });
  };

  const handleDeleteService = (serviceId: string) => {
    onUpdateServices(services.filter((s) => s.id !== serviceId));
    if (editingServiceId === serviceId) {
      resetServiceForm();
    }
  };

  const handleUpdatePrice = (serviceId: string, newPrice: number) => {
    onUpdateServices(
      services.map((s) => (s.id === serviceId ? { ...s, pricePer1000: newPrice } : s))
    );
  };

  return (
    <div className="min-h-screen bg-zinc-100 text-black dir-rtl p-4 sm:p-6 lg:p-8 select-none">
      
      {/* Top 3D Cartoon Admin Bar */}
      <header className="max-w-7xl mx-auto cartoon-panel p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-4 bg-white">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-black text-white border-2 border-black flex items-center justify-center font-bold shadow-[3px_3px_0px_#71717a]">
            <Sparkles className="w-6 h-6 animate-pulse text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black text-black ibm-700">لوحة التحكم والإدارة الفائقة 3D</h1>
              <span className="cartoon-badge px-3 py-0.5 text-xs">
                نشط (VIP Admin)
              </span>
            </div>
            <p className="text-xs font-bold text-zinc-600">إدارة الإعلانات، الإشعارات المباشرة للمستخدمين، حظر الـ IP، وتحديث الأسعار</p>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="btn-cartoon-black px-5 py-3 text-xs flex items-center gap-2"
        >
          <LogOut className="w-4 h-4" />
          <span>الخروج من لوحة الأدمن</span>
        </button>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="cartoon-card p-5 space-y-1">
            <span className="text-xs font-bold text-zinc-500 block">إجمالي طلبات الواتساب:</span>
            <span className="text-2xl font-black text-black ibm-700">{orders.length}</span>
          </div>

          <div className="cartoon-card p-5 space-y-1">
            <span className="text-xs font-bold text-zinc-500 block">الحملات الإعلانية:</span>
            <span className="text-2xl font-black text-black ibm-700">{ads.length}</span>
          </div>

          <div className="cartoon-card p-5 space-y-1">
            <span className="text-xs font-bold text-zinc-500 block">الأجهزة المحظورة (IPs):</span>
            <span className="text-2xl font-black text-black ibm-700">{blockedIPs.length}</span>
          </div>

          <div className="cartoon-card p-5 space-y-1">
            <span className="text-xs font-bold text-zinc-500 block">تذاكر الدعم الفني:</span>
            <span className="text-2xl font-black text-black ibm-700">{supportTickets.length}</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {[
            { id: 'ads', label: 'نظام الإعلانات (Ads)', icon: Megaphone },
            { id: 'notifs', label: 'بث الإشعارات لليوزر', icon: Bell },
            { id: 'ip', label: 'حظر وفك الـ IP', icon: ShieldOff },
            { id: 'tickets', label: 'تذاكر الدعم الفني', icon: Headphones },
            { id: 'orders', label: 'سجل الطلبات', icon: ShoppingBag },
            { id: 'services', label: 'إدارة الخدمات', icon: Layers },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-black transition-all shrink-0 border-3 border-black ${
                  isActive
                    ? 'bg-black text-white shadow-[4px_4px_0px_#71717a] scale-105'
                    : 'bg-white hover:bg-zinc-100 text-black shadow-[3px_3px_0px_#000000]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* --- TAB CONTENT: ADS SYSTEM --- */}
        {activeTab === 'ads' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="cartoon-panel p-6 space-y-4 bg-white">
              <h3 className="text-lg font-black text-black ibm-700 flex items-center gap-2">
                <Plus className="w-5 h-5" />
                <span>إنشاء إعلان جديد في المنصة</span>
              </h3>

              <form onSubmit={handleAddAd} className="space-y-4 text-xs font-bold">
                <div className="space-y-1">
                  <label className="text-black block">عنوان الإعلان الرئيسي:</label>
                  <input
                    type="text"
                    value={adTitle}
                    onChange={(e) => setAdTitle(e.target.value)}
                    placeholder="مثال: 🔥 خصم 40% على خدمات تيك توك اليوم"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-100 border-2 border-black text-black outline-none"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-black block">تفاصيل الإعلان:</label>
                  <textarea
                    rows={3}
                    value={adDesc}
                    onChange={(e) => setAdDesc(e.target.value)}
                    placeholder="اكتب وصف الإعلان والشروط هنا..."
                    className="w-full px-4 py-3 rounded-xl bg-zinc-100 border-2 border-black text-black outline-none"
                    required
                  ></textarea>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-black block">نص البادج:</label>
                    <input
                      type="text"
                      value={adBadge}
                      onChange={(e) => setAdBadge(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-zinc-100 border-2 border-black text-black outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-black block">نوع الإعلان:</label>
                    <select
                      value={adType}
                      onChange={(e) => setAdType(e.target.value as any)}
                      className="w-full px-3 py-2.5 rounded-xl bg-zinc-100 border-2 border-black text-black outline-none"
                    >
                      <option value="popup">نافذة منبثقة (Popup)</option>
                      <option value="top_banner">شريط أعلى الموقع (Banner)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-4 btn-cartoon-black text-xs"
                >
                  إطلاق الإعلان فوراً
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 cartoon-panel p-6 space-y-4 bg-white">
              <h3 className="text-lg font-black text-black ibm-700">قائمة الإعلانات النشطة ({ads.length})</h3>

              <div className="space-y-4">
                {ads.map((ad) => (
                  <div key={ad.id} className="p-4 rounded-2xl bg-zinc-100 border-2 border-black flex items-start justify-between gap-4">
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border border-black ${ad.active ? 'bg-black text-white' : 'bg-zinc-300 text-zinc-700'}`}>
                          {ad.active ? 'نشط الآن 🟢' : 'معطل ⚪'}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-white text-black font-mono border border-black text-[10px]">
                          {ad.type}
                        </span>
                        <span className="text-xs font-black text-black">{ad.badgeText}</span>
                      </div>
                      <h4 className="font-black text-sm text-black pt-1">{ad.title}</h4>
                      <p className="text-xs text-zinc-600 font-semibold">{ad.description}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggleAd(ad.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 border-black ${
                          ad.active ? 'bg-white text-black' : 'bg-black text-white'
                        }`}
                      >
                        {ad.active ? 'تعطيل' : 'تفعيل'}
                      </button>

                      <button
                        onClick={() => handleDeleteAd(ad.id)}
                        className="p-2 rounded-xl bg-black text-white border-2 border-black hover:bg-zinc-800"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* --- TAB CONTENT: NOTIFICATIONS BROADCAST --- */}
        {activeTab === 'notifs' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="cartoon-panel p-6 space-y-4 bg-white">
              <h3 className="text-lg font-black text-black ibm-700 flex items-center gap-2">
                <Plus className="w-5 h-5" />
                <span>إرسال إشعار مباشر لجميع المستخدمين</span>
              </h3>

              <form onSubmit={handleAddNotif} className="space-y-4 text-xs font-bold">
                <div className="space-y-1">
                  <label className="text-black block">عنوان الإشعار:</label>
                  <input
                    type="text"
                    value={notifTitle}
                    onChange={(e) => setNotifTitle(e.target.value)}
                    placeholder="مثال: تحديث خوادم المتابعين"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-100 border-2 border-black text-black outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-black block">نص الإشعار:</label>
                  <input
                    type="text"
                    value={notifText}
                    onChange={(e) => setNotifText(e.target.value)}
                    placeholder="مثال: 🚀 تم تزويد سرعة خوادم إنستغرام وتخفيض الأسعار!"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-100 border-2 border-black text-black outline-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-4 btn-cartoon-black text-xs"
                >
                  بث الإشعار أعلى المنصة فوراً
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 cartoon-panel p-6 space-y-4 bg-white">
              <h3 className="text-lg font-black text-black ibm-700">شريط الإشعارات الحالية للمستخدمين ({notifications.length})</h3>

              <div className="space-y-3">
                {notifications.map((n) => (
                  <div key={n.id} className="p-3.5 rounded-xl bg-zinc-100 border-2 border-black flex items-center justify-between gap-3 text-xs font-bold">
                    <div className="flex items-center gap-3">
                      <span className={`w-3 h-3 rounded-full border border-black ${n.active ? 'bg-black animate-ping' : 'bg-zinc-400'}`}></span>
                      <span className="text-black">{n.text}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggleNotif(n.id)}
                        className={`px-3 py-1 rounded-lg text-[11px] font-black border border-black ${n.active ? 'bg-white text-black' : 'bg-black text-white'}`}
                      >
                        {n.active ? 'إيقاف' : 'تنشيط'}
                      </button>

                      <button
                        onClick={() => handleDeleteNotif(n.id)}
                        className="p-1.5 rounded-lg bg-black text-white hover:bg-zinc-800"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* --- TAB CONTENT: IP BLOCK & UNBLOCK SYSTEM --- */}
        {activeTab === 'ip' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="cartoon-panel p-6 space-y-4 bg-white">
              <h3 className="text-lg font-black text-black ibm-700 flex items-center gap-2">
                <ShieldOff className="w-5 h-5" />
                <span>حظر IP جديد مباشرة</span>
              </h3>

              <form onSubmit={handleBlockIp} className="space-y-4 text-xs font-bold">
                <div className="space-y-1">
                  <label className="text-black block">عنوان الـ IP المراد حظره:</label>
                  <input
                    type="text"
                    value={blockIpInput}
                    onChange={(e) => setBlockIpInput(e.target.value)}
                    placeholder="مثال: 185.220.101.42"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-100 border-2 border-black text-black font-mono outline-none"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-black block">سبب الحظر:</label>
                  <input
                    type="text"
                    value={blockReason}
                    onChange={(e) => setBlockReason(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-zinc-100 border-2 border-black text-black outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-4 btn-cartoon-black text-xs"
                >
                  حظر هذا الـ IP فوراً وإغلاق المنصة عليه
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 cartoon-panel p-6 space-y-4 bg-white">
              <h3 className="text-lg font-black text-black ibm-700">قائمة عناوين الـ IP المحظورة ({blockedIPs.length})</h3>

              <div className="space-y-3">
                {blockedIPs.length === 0 ? (
                  <p className="text-xs text-zinc-500 py-4 text-center font-bold">لا يوجد أي IP محظور حالياً.</p>
                ) : (
                  blockedIPs.map((b) => (
                    <div key={b.id} className="p-4 rounded-2xl bg-zinc-100 border-2 border-black flex items-center justify-between gap-4 text-xs font-bold">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-black text-black text-sm bg-white px-2 py-0.5 rounded border border-black">{b.ip}</span>
                          <span className="text-[10px] text-zinc-500">({b.blockedAt})</span>
                        </div>
                        <p className="text-zinc-600 text-[11px]">{b.reason}</p>
                      </div>

                      <button
                        onClick={() => handleUnblockIp(b.id)}
                        className="px-4 py-2 btn-cartoon-white text-xs"
                      >
                        فك الحظر (Unblock)
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* --- TAB CONTENT: SUPPORT TICKETS --- */}
        {activeTab === 'tickets' && (
          <div className="cartoon-panel p-6 space-y-4 bg-white">
            <h3 className="text-lg font-black text-black ibm-700">تذاكر الدعم الفني ({supportTickets.length})</h3>

            <div className="space-y-4">
              {supportTickets.length === 0 ? (
                <p className="text-xs text-zinc-500 py-6 text-center font-bold">لا توجد رسائل دعم حالياً.</p>
              ) : (
                supportTickets.map((t) => (
                  <div key={t.id} className="p-5 rounded-2xl bg-zinc-100 border-2 border-black space-y-3 text-xs font-bold">
                    <div className="flex items-center justify-between border-b-2 border-black pb-3">
                      <div className="flex items-center gap-3">
                        <span className="font-black text-black text-sm">{t.userName}</span>
                        <span className="text-zinc-500 font-mono">({t.userIp})</span>
                        <span className="px-2 py-0.5 rounded-full bg-white text-black font-mono border border-black text-[10px]">
                          {t.id}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          value={t.status}
                          onChange={(e) => handleUpdateTicketStatus(t.id, e.target.value as any)}
                          className="px-3 py-1 rounded-xl bg-white border-2 border-black text-black text-xs font-bold outline-none"
                        >
                          <option value="open">مفتوحة (Open)</option>
                          <option value="in_progress">قيد المتابعة</option>
                          <option value="closed">مغلقة (Closed)</option>
                        </select>

                        <a
                          href={`https://wa.me/${t.whatsapp.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1 rounded-xl bg-black text-white border border-black text-xs font-bold flex items-center gap-1"
                        >
                          <span>واتساب</span>
                          <ExternalLink className="w-3 h-3 text-white" />
                        </a>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="font-black text-black block">الموضوع: {t.subject}</span>
                      <p className="text-zinc-800 leading-relaxed bg-white p-3 rounded-xl border border-black">
                        {t.message}
                      </p>
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-zinc-500 pt-1">
                      <span>البريد: {t.email}</span>
                      <span>التاريخ: {new Date(t.createdAt).toLocaleString('ar-EG')}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* --- TAB CONTENT: ORDERS LOG --- */}
        {activeTab === 'orders' && (
          <div className="cartoon-panel p-6 space-y-4 bg-white">
            <h3 className="text-lg font-black text-black ibm-700">سجل طلبات الواتساب ({orders.length})</h3>

            <div className="space-y-3">
              {orders.length === 0 ? (
                <p className="text-xs text-zinc-500 py-6 text-center font-bold">لم يتم إنشاء طلبات بعد.</p>
              ) : (
                orders.map((o) => (
                  <div key={o.id} className="p-4 rounded-2xl bg-zinc-100 border-2 border-black flex items-center justify-between gap-4 text-xs font-bold">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-black text-black text-sm">{o.serviceName}</span>
                        <span className="px-2 py-0.5 rounded-full bg-white text-black border border-black font-mono text-[10px]">{o.id}</span>
                      </div>
                      <p className="text-zinc-600">
                        العميل: <strong className="text-black">{o.userName}</strong> ({o.userIp}) | الكمية: {o.quantity.toLocaleString()} | Target: {o.targetAccount}
                      </p>
                    </div>

                    <div className="text-left">
                      <span className="text-base font-black text-black ibm-700 block">{o.totalPrice} $</span>
                      <span className="text-[10px] text-zinc-500">{new Date(o.createdAt).toLocaleTimeString('ar-EG')}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* --- TAB CONTENT: SERVICES & PRICES --- */}
        {activeTab === 'services' && (
          <div className="grid grid-cols-1 xl:grid-cols-[360px_minmax(0,1fr)] gap-8">
            <div className="cartoon-panel p-6 space-y-4 bg-white">
              <h3 className="text-lg font-black text-black ibm-700 flex items-center gap-2">
                <Plus className="w-5 h-5" />
                <span>{editingServiceId ? 'تعديل خدمة حاليّة' : 'إضافة خدمة جديدة'}</span>
              </h3>

              <form onSubmit={handleAddOrUpdateService} className="space-y-4 text-xs font-bold">
                <div className="space-y-1">
                  <label className="text-black block">اسم الخدمة:</label>
                  <input
                    type="text"
                    value={serviceForm.name}
                    onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-zinc-100 border-2 border-black text-black outline-none"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-black block">الوصف:</label>
                  <textarea
                    rows={3}
                    value={serviceForm.description}
                    onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-zinc-100 border-2 border-black text-black outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-black block">القسم:</label>
                    <select
                      value={serviceForm.category}
                      onChange={(e) => setServiceForm({ ...serviceForm, category: e.target.value as Service['category'] })}
                      className="w-full px-3 py-2.5 rounded-xl bg-zinc-100 border-2 border-black text-black outline-none"
                    >
                      <option value="instagram">Instagram</option>
                      <option value="tiktok">TikTok</option>
                      <option value="youtube">YouTube</option>
                      <option value="facebook">Facebook</option>
                      <option value="telegram">Telegram</option>
                      <option value="twitter">Twitter</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-black block">السعر / 1000:</label>
                    <input
                      type="number"
                      step="0.1"
                      value={serviceForm.pricePer1000}
                      onChange={(e) => setServiceForm({ ...serviceForm, pricePer1000: parseFloat(e.target.value) || 0 })}
                      className="w-full px-3 py-2.5 rounded-xl bg-zinc-100 border-2 border-black text-black outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-black block">الحد الأدنى:</label>
                    <input
                      type="number"
                      value={serviceForm.minQuantity}
                      onChange={(e) => setServiceForm({ ...serviceForm, minQuantity: parseInt(e.target.value, 10) || 0 })}
                      className="w-full px-3 py-2.5 rounded-xl bg-zinc-100 border-2 border-black text-black outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-black block">الحد الأعلى:</label>
                    <input
                      type="number"
                      value={serviceForm.maxQuantity}
                      onChange={(e) => setServiceForm({ ...serviceForm, maxQuantity: parseInt(e.target.value, 10) || 0 })}
                      className="w-full px-3 py-2.5 rounded-xl bg-zinc-100 border-2 border-black text-black outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-black block">السرعة:</label>
                    <input
                      type="text"
                      value={serviceForm.speed}
                      onChange={(e) => setServiceForm({ ...serviceForm, speed: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-zinc-100 border-2 border-black text-black outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-black block">الضمان:</label>
                    <input
                      type="text"
                      value={serviceForm.guarantee}
                      onChange={(e) => setServiceForm({ ...serviceForm, guarantee: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-zinc-100 border-2 border-black text-black outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-black block">بادج الخدمة (اختياري):</label>
                  <input
                    type="text"
                    value={serviceForm.badge}
                    onChange={(e) => setServiceForm({ ...serviceForm, badge: e.target.value })}
                    placeholder="مثال: شائع"
                    className="w-full px-3 py-2.5 rounded-xl bg-zinc-100 border-2 border-black text-black outline-none"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <button type="submit" className="flex-1 py-3.5 px-4 btn-cartoon-black text-xs">
                    {editingServiceId ? 'حفظ التعديل' : 'إضافة الخدمة'}
                  </button>
                  {editingServiceId && (
                    <button type="button" onClick={resetServiceForm} className="px-3 py-3 rounded-xl bg-white border-2 border-black text-black text-xs font-black">
                      إلغاء
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="cartoon-panel p-6 space-y-4 bg-white">
              <h3 className="text-lg font-black text-black ibm-700">قائمة الخدمات الحالية ({services.length})</h3>

              <div className="space-y-3">
                {services.map((serv) => (
                  <div key={serv.id} className="p-4 rounded-2xl bg-zinc-100 border-2 border-black space-y-3 text-xs font-bold">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-black text-black block text-sm">{serv.name}</span>
                          {serv.badge && <span className="px-2 py-0.5 rounded-full bg-white text-black border border-black text-[10px]">{serv.badge}</span>}
                        </div>
                        <p className="text-zinc-600 text-[11px] leading-relaxed">{serv.description}</p>
                        <span className="text-zinc-500 font-mono text-[11px]">{serv.category} • {serv.speed}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button onClick={() => handleEditService(serv)} className="px-3 py-2 rounded-xl bg-black text-white border-2 border-black text-[11px] font-black">
                          تعديل
                        </button>
                        <button onClick={() => handleDeleteService(serv.id)} className="px-3 py-2 rounded-xl bg-white text-black border-2 border-black text-[11px] font-black">
                          حذف
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-t border-black pt-3">
                      <div className="flex items-center gap-2">
                        <span className="text-zinc-600">السعر / 1000:</span>
                        <input
                          type="number"
                          step="0.1"
                          value={serv.pricePer1000}
                          onChange={(e) => handleUpdatePrice(serv.id, parseFloat(e.target.value) || 0)}
                          className="w-24 px-3 py-1.5 rounded-xl bg-white border-2 border-black text-black font-black text-sm outline-none"
                        />
                        <span className="text-black font-black">$</span>
                      </div>

                      <div className="text-zinc-500 text-[11px]">
                        الحد الأدنى: {serv.minQuantity} • الحد الأعلى: {serv.maxQuantity}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
