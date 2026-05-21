import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  Mail, 
  Phone, 
  MapPin, 
  TrendingUp, 
  Activity, 
  Calendar,
  MoreVertical,
  ChevronRight,
  MessageSquare,
  Sparkles,
  ShoppingBag,
  Star
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/i18n';

const customerSegments = [
  { name: 'Restaurant Chains', value: 45, color: '#006e2f' },
  { name: 'Boutique Grocers', value: 30, color: '#22c55e' },
  { name: 'Institutional', value: 15, color: '#565e74' },
  { name: 'Individual B2B', value: 10, color: '#82abff' },
];

export default function Customers() {
  const { language } = useLanguage();
  const t = translations[language].customers;

  const customerSegments = [
    { name: t.restaurantChains, value: 45, color: '#006e2f' },
    { name: t.boutiqueGrocers, value: 30, color: '#22c55e' },
    { name: t.institutional, value: 15, color: '#565e74' },
    { name: t.individualB2B, value: 10, color: '#82abff' },
  ];

  return (
    <div className="space-y-8 pb-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-headline-lg font-bold text-on-surface">{t.title}</h2>
          <p className="text-body-lg text-on-surface-variant">{t.subtitle}</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-surface-container-high text-on-surface-variant px-6 py-3 rounded-xl font-bold flex items-center gap-3 transition-all hover:bg-surface-container active:scale-95">
            <MessageSquare className="w-5 h-5" /> {t.broadcastMessage}
          </button>
          <button className="bg-primary text-on-primary px-8 py-3 rounded-xl font-bold flex items-center gap-3 shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 active:scale-95">
            <Plus className="w-5 h-5" /> {t.addCustomer}
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Customer Distribution */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="md:col-span-4 bento-card flex flex-col items-center justify-center text-center py-10"
        >
          <h3 className="text-label-md font-bold text-on-surface-variant uppercase tracking-widest mb-8">{t.customerDistribution}</h3>
          <div className="h-64 w-full relative mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={customerSegments}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {customerSegments.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-display-lg font-bold text-primary leading-none">148</span>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{t.activeClients}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-3 px-6">
            {customerSegments.map(s => (
              <div key={s.name} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }}></div>
                <span className="text-[11px] font-bold text-on-surface-variant">{s.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Growth Stats */}
        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bento-card !p-8 bg-primary text-on-primary flex flex-col justify-between"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-label-md font-bold uppercase tracking-widest opacity-80 mb-2">{t.networkGrowth}</p>
                <h4 className="text-[56px] font-bold leading-none">+24%</h4>
              </div>
              <TrendingUp className="w-10 h-10 opacity-40" />
            </div>
            <div className="space-y-4">
              <p className="text-body-md font-medium leading-relaxed">
                {t.networkGrowthDesc}
              </p>
              <div className="flex bg-white/10 rounded-full h-1.5 overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: '65%' }} className="bg-white h-full"></motion.div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bento-card border border-outline-variant/30 flex flex-col gap-6"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="font-bold">{t.nextBestInsight}</h4>
            </div>
            <p className="text-body-md text-on-surface-variant font-medium leading-relaxed">
              {t.insightDesc}
            </p>
            <div className="mt-auto flex gap-3">
              <button className="flex-1 bg-surface-container-high py-3 rounded-xl font-bold text-sm transition-all hover:bg-surface-container">{t.dismiss}</button>
              <button className="flex-1 bg-primary text-on-primary py-3 rounded-xl font-bold text-sm transition-all hover:brightness-110">{t.actionNow}</button>
            </div>
          </motion.div>
        </div>

        {/* Customer Directory */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="md:col-span-12 bento-card"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-3">
              <Users className="w-6 h-6 text-primary" />
              <h3 className="text-title-lg font-bold">{t.clientDirectory}</h3>
            </div>
            <div className="flex flex-1 max-w-sm relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
              <input 
                type="text" 
                placeholder={t.findCustomer}
                className="w-full bg-surface-container-low border-none rounded-xl py-3 pl-12 pr-4 text-body-md focus:ring-1 focus:ring-primary outline-none transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Grand Hotel Continental', rep: 'Elena Rossi', typeKey: 'hospitality', orders: 142, rating: 4.8, img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=150' },
              { name: 'The Fresh Market Hub', rep: 'Julian Chen', typeKey: 'retail', orders: 89, rating: 4.9, img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=150' },
              { name: 'St. Jude Hospital', rep: 'Dr. Sarah Miller', typeKey: 'institutional', orders: 204, rating: 4.5, img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=150' },
              { name: 'Artisan Bistro Collective', rep: 'Marc Andre', typeKey: 'restaurant', orders: 67, rating: 5.0, img: 'https://images.unsplash.com/photo-1550966841-3ee7adac1668?auto=format&fit=crop&q=80&w=150' },
              { name: 'Daily Organics Co.', rep: 'Lisa Park', typeKey: 'retail', orders: 45, rating: 4.2, img: 'https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&q=80&w=150' },
              { name: 'Catering Concepts', rep: 'Tom Foster', typeKey: 'hospitality', orders: 31, rating: 4.7, img: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=150' },
            ].map((customer, i) => (
              <motion.div 
                key={customer.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.05 }}
                className="group border border-outline-variant/30 rounded-2xl p-6 hover:bg-white hover:shadow-xl transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 hover:bg-surface-container rounded-lg text-on-surface-variant hover:text-primary transition-all">
                    <Star className="w-4 h-4" />
                  </button>
                  <button className="p-2 hover:bg-surface-container rounded-lg text-on-surface-variant transition-all">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-col items-center text-center mb-6">
                  <img src={customer.img} alt={customer.name} className="w-20 h-20 rounded-2xl object-cover mb-4 ring-4 ring-primary/5 shadow-md" />
                  <h4 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{customer.name}</h4>
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{t[customer.typeKey as keyof typeof t] as string}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6 pt-6 border-t border-outline-variant/30">
                  <div className="text-center">
                    <p className="text-headline-md font-bold leading-none">{customer.orders}</p>
                    <p className="text-[10px] font-bold text-on-surface-variant/60 uppercase">{t.orders}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-headline-md font-bold leading-none text-primary">{customer.rating}</p>
                    <p className="text-[10px] font-bold text-on-surface-variant/60 uppercase">{t.npsScore}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 px-3 py-3 bg-surface-container-high rounded-xl text-on-surface-variant hover:text-primary transition-all flex items-center justify-center">
                    <Mail className="w-4 h-4" />
                  </button>
                  <button className="flex-1 px-3 py-3 bg-surface-container-high rounded-xl text-on-surface-variant hover:text-primary transition-all flex items-center justify-center">
                    <Phone className="w-4 h-4" />
                  </button>
                  <button className="flex-[3] px-3 py-3 bg-primary text-on-primary rounded-xl font-bold flex items-center justify-center gap-2 transition-all hover:brightness-110">
                    <ShoppingBag className="w-4 h-4" />
                    <span className="text-sm">{t.store}</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-10 flex justify-center">
            <button className="bg-surface-container-high px-8 py-3 rounded-xl font-bold text-on-surface-variant hover:bg-surface-container transition-all flex items-center gap-3 active:scale-95">
              {t.loadMore} <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
