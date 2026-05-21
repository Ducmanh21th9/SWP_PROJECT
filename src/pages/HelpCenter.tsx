import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  HelpCircle, 
  Utensils, 
  Store, 
  Truck, 
  AlertCircle, 
  Send, 
  MessageSquare, 
  Phone, 
  Globe, 
  BrainCircuit, 
  CloudRain,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/i18n';

export default function HelpCenter() {
  const { language } = useLanguage();
  const t = translations[language].helpCenter;

  const categories = [
    {
      title: t.forRestaurants,
      description: t.forRestaurantsDesc,
      icon: Utensils,
      color: 'bg-primary/20 text-primary',
      tags: [t.orders, t.aiSuggestions]
    },
    {
      title: t.forSuppliers,
      description: t.forSuppliersDesc,
      icon: Store,
      color: 'bg-secondary/20 text-secondary',
      tags: [t.inventory, t.forecasts]
    },
    {
      title: t.logisticsDrivers,
      description: t.logisticsDesc,
      icon: Truck,
      color: 'bg-tertiary/20 text-tertiary',
      tags: [t.delivery, t.safety]
    }
  ];

  const systemStatus = [
    { name: 'Google Maps API', status: t.healthy, icon: Globe },
    { name: 'AI Forecasting Engine', status: t.stable, icon: BrainCircuit },
    { name: 'Weather API', status: t.connected, icon: CloudRain },
  ];

  const [ticketType, setTicketType] = useState('Delivery Issue');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    alert('Support ticket submitted successfully!');
    setDescription('');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-24">
      {/* Header & Search */}
      <header className="relative space-y-8 text-center py-10">
        <div className="absolute inset-0 -z-10 opacity-5">
           <HelpCircle className="w-96 h-96 mx-auto text-primary" />
        </div>
        
        <div className="space-y-4">
          <h2 className="text-display-md font-black tracking-tighter">{t.title}</h2>
          <p className="text-on-surface-variant text-lg font-medium max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <div className="relative max-w-2xl mx-auto group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder={t.searchPlaceholder}
            className="w-full h-16 rounded-[2rem] bg-surface-container border-none pl-14 pr-6 text-body-lg shadow-xl shadow-primary/5 focus:ring-4 focus:ring-primary/20 outline-none transition-all"
          />
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* FAQ Categories - Left Side */}
        <div className="lg:col-span-8 space-y-8">
          <h3 className="text-2xl font-black tracking-tight">{t.browseCategory}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="bento-card border-none bg-surface-container-low p-8 flex flex-col justify-between group cursor-pointer hover:bg-surface-container transition-all"
              >
                <div className="space-y-4">
                  <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center p-3", cat.color)}>
                    <cat.icon className="w-full h-full" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold">{cat.title}</h4>
                    <p className="text-on-surface-variant text-sm leading-relaxed">{cat.description}</p>
                  </div>
                </div>
                
                <div className="mt-8 flex items-center justify-between">
                  <div className="flex gap-2">
                    {cat.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 bg-surface-container px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <ChevronRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0" />
                </div>
              </motion.div>
            ))}

            {/* Special Troubleshooting Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="bento-card col-span-1 md:col-span-2 border-none bg-primary text-on-primary p-8 flex items-center gap-10 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-scanline opacity-10" />
              <div className="relative z-10 flex-1 space-y-4">
                <h4 className="text-3xl font-black tracking-tight leading-tight">{t.quickFixTitle}</h4>
                <p className="opacity-80 font-medium">{t.quickFixDesc}</p>
                <button className="bg-white text-primary px-6 py-2 rounded-xl font-bold text-sm">{t.viewProtocol}</button>
              </div>
              <div className="hidden sm:block relative z-10 p-4 bg-white/20 rounded-3xl backdrop-blur-md">
                <AlertCircle className="w-20 h-20" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Support Ticket & Status - Right Side */}
        <div className="lg:col-span-4 space-y-8">
          {/* Ticket Form */}
          <div className="bento-card border-none bg-surface-container-high p-8 shadow-xl">
            <h3 className="text-xl font-black tracking-tight mb-6 flex items-center gap-2">
              <Send className="w-5 h-5 text-primary" /> {t.createTicket}
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">{t.issueType}</label>
                <select 
                  value={ticketType}
                  onChange={(e) => setTicketType(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 font-bold text-sm"
                >
                  <option>Delivery Issue</option>
                  <option>Order Dispute</option>
                  <option>AI Engine Error</option>
                  <option>Billing / Finance</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">{t.description}</label>
                <textarea 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  placeholder={t.descPlaceholder}
                  className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 text-sm font-medium resize-none"
                />
              </div>

              <button 
                type="submit"
                disabled={!description}
                className="w-full bg-primary text-on-primary py-4 rounded-xl font-black text-sm uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
              >
                {t.submitRequest}
              </button>
            </form>
          </div>

          {/* System Status */}
          <div className="bento-card border-none bg-surface text-on-surface p-8 space-y-6 shadow-xl border border-outline-variant/30">
            <h3 className="text-title-lg font-black tracking-tight">{t.systemStatus}</h3>
            <div className="space-y-4">
              {systemStatus.map(sys => (
                <div key={sys.name} className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low/50">
                  <div className="flex items-center gap-3">
                    <sys.icon className="w-5 h-5 text-primary" />
                    <span className="text-xs font-bold">{sys.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 bg-green-100 text-green-700 rounded-full text-[9px] font-black uppercase">
                    <CheckCircle2 className="w-3 h-3" /> {sys.status}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Methods */}
          <div className="space-y-4">
            <button className="w-full flex items-center justify-between p-6 bg-white border border-outline-variant/20 rounded-3xl group shadow-sm hover:border-primary transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="font-bold">{t.liveChat}</p>
                  <p className="text-xs text-on-surface-variant">{t.instantSupport}</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors" />
            </button>

            <button className="w-full flex items-center justify-between p-6 bg-white border border-outline-variant/20 rounded-3xl group shadow-sm hover:border-primary transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="font-bold">{t.hotlineSupport}</p>
                  <p className="text-xs text-on-surface-variant">+84 1900 8888</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-on-surface-variant group-hover:text-secondary transition-colors" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
