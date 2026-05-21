import { 
  Package, 
  Search, 
  Filter, 
  Plus, 
  ArrowDown, 
  ArrowUp, 
  AlertTriangle, 
  Clock, 
  Thermometer, 
  ShieldCheck,
  ChevronRight,
  MoreVertical,
  Download,
  Printer,
  History,
  TrendingDown
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, CartesianGrid } from 'recharts';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/i18n';

const inventoryStats = [
  { name: 'Jan', stock: 430, waste: 40 },
  { name: 'Feb', stock: 520, waste: 25 },
  { name: 'Mar', stock: 480, waste: 30 },
  { name: 'Apr', stock: 610, waste: 15 },
  { name: 'May', stock: 550, waste: 20 },
];

export default function Inventory() {
  const { language } = useLanguage();
  const t = translations[language].inventory;

  return (
    <div className="space-y-8 pb-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-headline-lg font-bold text-on-surface">{t.title}</h2>
          <p className="text-body-lg text-on-surface-variant">{t.subtitle}</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-surface-container-high text-on-surface-variant px-6 py-3 rounded-xl font-bold flex items-center gap-3 transition-all hover:bg-surface-container active:scale-95">
            <Download className="w-5 h-5" /> {t.exportData}
          </button>
          <button className="bg-primary text-on-primary px-8 py-3 rounded-xl font-bold flex items-center gap-3 shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 active:scale-95">
            <Plus className="w-5 h-5" /> {t.addNewItem}
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Inventory Flow */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:col-span-8 bento-card flex flex-col"
        >
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-3">
              <Package className="w-6 h-6 text-primary" />
              <h3 className="text-title-lg font-bold">{t.throughput}</h3>
            </div>
            <div className="flex bg-surface-container-low rounded-xl p-1">
              <button className="px-4 py-2 bg-white shadow-sm rounded-lg text-body-md font-bold">{t.vol}</button>
              <button className="px-4 py-2 text-on-surface-variant hover:text-primary transition-colors text-body-md font-medium">{t.value}</button>
            </div>
          </div>
          
          <div className="h-64 pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={inventoryStats}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600, fill: '#64748B' }} />
                <YAxis hide />
                <Tooltip 
                  cursor={{ fill: '#F8FAFC' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="stock" fill="#006e2f" radius={[6, 6, 0, 0]} barSize={40} />
                <Bar dataKey="waste" fill="#ba1a1a40" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="flex gap-8 mt-8 pt-8 border-t border-outline-variant/30">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-primary"></div>
              <span className="text-body-md font-medium text-on-surface-variant">{t.activeStock}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-error-container/60"></div>
              <span className="text-body-md font-medium text-on-surface-variant">{t.wasteLevel}</span>
            </div>
            <div className="ml-auto flex items-center gap-2 text-primary text-label-md font-bold">
              <TrendingDown className="w-4 h-4" />
              <span>{t.wasteYOY}</span>
            </div>
          </div>
        </motion.div>

        {/* Quick Insights */}
        <div className="md:col-span-4 flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bento-card border-l-4 border-error !p-6"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-[10px] font-bold text-error uppercase tracking-widest mb-1">{t.criticalExpiring}</p>
                <h4 className="text-[32px] font-bold leading-none">12 {t.items}</h4>
              </div>
              <div className="p-2 bg-error-container/20 rounded-xl text-error">
                <AlertTriangle className="w-6 h-6" />
              </div>
            </div>
            <p className="text-body-md text-on-surface-variant mb-4">{t.estimatedLose} <span className="font-bold text-error">$1,240</span></p>
            <button className="w-full bg-error/10 text-error py-3 rounded-xl font-bold transition-all hover:bg-error/20 active:scale-95">
              {t.actionPlan}
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bento-card border-l-4 border-primary !p-6"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">{t.freshnessIndex}</p>
                <h4 className="text-[32px] font-bold leading-none">94/100</h4>
              </div>
              <div className="p-2 bg-primary/10 rounded-xl text-primary">
                <Thermometer className="w-6 h-6" />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-primary" />
              <p className="text-body-md font-medium">{t.coldStorageStable}</p>
            </div>
          </motion.div>
        </div>

        {/* Inventory List */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="md:col-span-12 bento-card"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <h3 className="text-title-lg font-bold">{t.currentInventory}</h3>
            <div className="flex flex-1 max-w-md gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
                <input 
                  type="text" 
                  placeholder={t.searchPlaceholder}
                  className="w-full bg-surface-container-low border-none rounded-xl py-3 pl-12 pr-4 text-body-md focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
              </div>
              <button className="p-3 bg-surface-container-high rounded-xl text-on-surface-variant hover:text-primary transition-all">
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-outline-variant/30">
                  <th className="pb-4 font-bold text-[11px] text-on-surface-variant uppercase tracking-widest">{t.productBatch}</th>
                  <th className="pb-4 font-bold text-[11px] text-on-surface-variant uppercase tracking-widest">{t.condition}</th>
                  <th className="pb-4 font-bold text-[11px] text-on-surface-variant uppercase tracking-widest">{t.quantity}</th>
                  <th className="pb-4 font-bold text-[11px] text-on-surface-variant uppercase tracking-widest">{t.expiry}</th>
                  <th className="pb-4 font-bold text-[11px] text-on-surface-variant uppercase tracking-widest text-right">{t.unitValue}</th>
                  <th className="pb-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {[
                  { name: 'Organic Kale', batch: '#BK-882', status: t.fresh, val: '45kg', expiry: `3 ${t.days}`, price: '$4.50', img: 'https://images.unsplash.com/photo-1524179579103-9bb7cb0d4504?auto=format&fit=crop&q=80&w=100', origStatus: 'FRESH' },
                  { name: 'Cherry Tomatoes', batch: '#TM-211', status: t.warn, val: '12kg', expiry: `18 ${t.hours}`, price: '$3.20', img: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=100', origStatus: 'WARN' },
                  { name: 'Avocado Hass', batch: '#AV-441', status: t.fresh, val: `120 ${t.units}`, expiry: `5 ${t.days}`, price: '$1.80', img: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&q=80&w=100', origStatus: 'FRESH' },
                  { name: 'Heirloom Carrots', batch: '#CR-904', status: t.fresh, val: '80kg', expiry: `8 ${t.days}`, price: '$2.10', img: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&q=80&w=100', origStatus: 'FRESH' },
                  { name: 'Button Mushrooms', batch: '#MS-112', status: t.stale, val: '4kg', expiry: t.expired, price: '$5.50', img: 'https://images.unsplash.com/photo-1534458315510-1845bb086d7e?auto=format&fit=crop&q=80&w=100', origStatus: 'STALE' },
                ].map((item) => (
                  <tr key={item.batch} className="group hover:bg-surface-container-low transition-colors">
                    <td className="py-5">
                      <div className="flex items-center gap-4">
                        <img src={item.img} alt={item.name} className="w-12 h-12 rounded-xl object-cover" />
                        <div>
                          <p className="font-bold text-body-md">{item.name}</p>
                          <p className="text-label-md text-on-surface-variant font-medium">{item.batch}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-5">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                        item.origStatus === 'FRESH' ? 'bg-primary/10 text-primary' :
                        item.origStatus === 'WARN' ? 'bg-orange-100 text-orange-700' :
                        'bg-error/10 text-error'
                      )}>
                        {item.status}
                      </span>
                    </td>
                    <td className="py-5 font-bold text-body-md">{item.val}</td>
                    <td className="py-5 text-body-md font-medium text-on-surface-variant">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3" />
                        {item.expiry}
                      </div>
                    </td>
                    <td className="py-5 text-right font-bold text-on-surface">{item.price}</td>
                    <td className="py-5 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 hover:bg-surface-container rounded-lg text-on-surface-variant hover:text-primary transition-all">
                          <History className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-surface-container rounded-lg text-on-surface-variant transition-all">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="mt-8 flex justify-between items-center px-2">
            <p className="text-label-md text-on-surface-variant">{t.showing}</p>
            <div className="flex gap-2">
              <button className="p-2 rounded-lg border border-outline-variant disabled:opacity-30" disabled>
                <ChevronRight className="w-4 h-4 rotate-180" />
              </button>
              <button className="px-4 py-2 bg-primary text-on-primary rounded-xl font-bold shadow-md shadow-primary/20">1</button>
              <button className="px-4 py-2 hover:bg-surface-container rounded-xl font-bold">2</button>
              <button className="px-4 py-2 hover:bg-surface-container rounded-xl font-bold">3</button>
              <button className="p-2 rounded-lg border border-outline-variant">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
