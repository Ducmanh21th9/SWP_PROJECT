import { 
  AlertTriangle, 
  BarChart3, 
  Star, 
  Verified, 
  Activity, 
  Search, 
  Filter, 
  MoreHorizontal,
  ChevronRight,
  TrendingUp,
  Award,
  Clock
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/i18n';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';

const priceData = [
  { name: 'Mon', price: 2.4 },
  { name: 'Tue', price: 3.2 },
  { name: 'Wed', price: 2.8 },
  { name: 'Thu', price: 4.1 },
  { name: 'Fri', price: 3.5 },
  { name: 'Sat', price: 2.9 },
  { name: 'Sun', price: 2.2 },
];

export default function Suppliers() {
  const { language } = useLanguage();
  const t = translations[language].suppliers;

  return (
    <div className="space-y-8 pb-12">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-primary font-bold text-label-md uppercase tracking-widest mb-2">
            <Activity className="w-4 h-4" />
            <span>{t.procurementIntelligence}</span>
          </div>
          <h2 className="text-headline-lg font-bold text-on-surface">{t.title}</h2>
        </div>
        <div className="flex gap-4">
          <div className="glass-panel px-4 py-2 rounded-full flex items-center gap-3 border border-outline-variant/30">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-label-md font-bold text-on-surface-variant">{t.aiMonitoring}</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Quality Alerts */}
        <motion.section 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="md:col-span-4 bento-card border-l-4 border-error"
        >
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-label-md font-bold text-on-surface-variant uppercase tracking-wider mb-1">{t.anomaliesDetected}</p>
              <h3 className="text-title-lg font-bold text-error">{t.qualityAlerts}</h3>
            </div>
            <AlertTriangle className="text-error w-6 h-6" />
          </div>
          
          <div className="space-y-4">
            <div className="p-4 bg-error-container/20 rounded-2xl flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-error/10 flex items-center justify-center text-error shrink-0">
                <Star className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-on-surface">{t.pesticideTrace}</p>
                <p className="text-xs text-on-surface-variant leading-relaxed">{t.pesticideDesc}</p>
              </div>
            </div>
            <div className="p-4 bg-surface-container rounded-2xl flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-on-surface">{t.coldChainBreak}</p>
                <p className="text-xs text-on-surface-variant leading-relaxed">{t.coldChainDesc}</p>
              </div>
            </div>
          </div>
          
          <button className="w-full mt-6 text-error font-bold text-label-md hover:underline decoration-2 underline-offset-4">
            {t.investigateAlerts}
          </button>
        </motion.section>

        {/* Market Analysis */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="md:col-span-8 bento-card"
        >
          <div className="flex justify-between items-center mb-8">
            <div>
              <p className="text-label-md font-bold text-on-surface-variant uppercase tracking-wider mb-1">{t.marketAnalysis}</p>
              <h3 className="text-title-lg font-bold">{t.priceFluctuations}</h3>
            </div>
            <div className="flex gap-2">
              {['1M', '3M', '1Y'].map(t => (
                <button key={t} className={cn(
                  "px-3 py-1 rounded-lg text-xs font-bold transition-all",
                  t === '1M' ? "bg-primary-container/20 text-primary" : "bg-surface-container-highest text-on-surface-variant hover:bg-surface-container"
                )}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={priceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 600, fill: '#64748B' }} 
                />
                <YAxis hide />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                />
                <Bar 
                  dataKey="price" 
                  radius={[8, 8, 0, 0]} 
                  barSize={40}
                  onMouseEnter={() => {}}
                >
                  {priceData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.price > 3.5 ? '#006e2f' : '#006e2f20'} 
                      className="transition-all duration-300 hover:fill-primary"
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.section>

        {/* Top Suppliers */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="md:col-span-5 bento-card"
        >
          <div className="mb-6">
            <p className="text-label-md font-bold text-on-surface-variant uppercase tracking-wider mb-1">{t.reliabilityScoreboard}</p>
            <h3 className="text-title-lg font-bold">{t.topSuppliers}</h3>
          </div>
          
          <div className="space-y-2">
            {[
              { rank: '01', name: 'EcoHarvest Systems', rate: '99.4%', status: 'ELITE', img: 'https://images.unsplash.com/photo-1500673922987-e212871fec22?auto=format&fit=crop&q=80&w=100' },
              { rank: '02', name: 'Sun-Drenched Orchards', rate: '97.2%', status: 'GOLD', img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=100' },
              { rank: '03', name: 'Pacific Root Collective', rate: '96.8%', status: 'GOLD', img: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=100' },
            ].map((s, i) => (
              <div 
                key={s.name} 
                className="flex items-center gap-4 p-3 rounded-2xl hover:bg-surface-container transition-all cursor-pointer group"
              >
                <div className="text-headline-md font-extrabold text-outline-variant transition-colors group-hover:text-primary">
                  {s.rank}
                </div>
                <img src={s.img} alt={s.name} className="h-12 w-12 rounded-xl object-cover border border-outline-variant/30" />
                <div className="flex-grow">
                  <p className="font-bold text-on-surface">{s.name}</p>
                  <p className="text-xs text-on-surface-variant font-medium">{t.reliability}: {s.rate}</p>
                </div>
                <span className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-bold",
                  s.status === 'ELITE' ? "bg-primary-container/20 text-primary" : "bg-secondary-container text-on-secondary-container"
                )}>
                  {s.status}
                </span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Performance Overview */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="md:col-span-7 bento-card bg-on-tertiary-fixed text-white relative overflow-hidden"
        >
          <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
          <div className="absolute -left-12 -top-12 w-48 h-48 bg-tertiary/20 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <p className="text-label-md font-bold text-tertiary-fixed-dim uppercase tracking-wider mb-1">{t.aggregateKPIs}</p>
            <h3 className="text-title-lg font-bold mb-8">{t.performanceOverview}</h3>
            
            <div className="grid grid-cols-3 gap-8">
              {[
                { label: t.avgQualityRating, val: '9.2', icon: Verified, color: 'text-primary-fixed-dim', percent: 92 },
                { label: t.priceEfficiency, val: '-4%', icon: TrendingUp, color: 'text-tertiary-container', percent: 70 },
                { label: t.onTimeDelivery, val: '98%', icon: Clock, color: 'text-secondary-fixed', percent: 98 },
              ].map((kpi) => (
                <div key={kpi.label} className="space-y-4">
                  <kpi.icon className={cn("w-6 h-6", kpi.color)} />
                  <div className="space-y-1">
                    <p className="text-display-lg font-bold leading-none">{kpi.val}</p>
                    <p className="text-[10px] font-bold text-tertiary-fixed-dim uppercase">{kpi.label}</p>
                  </div>
                  <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className={cn("h-full", kpi.color.replace('text-', 'bg-'))} style={{ width: `${kpi.percent}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Active Contracts Table */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="md:col-span-12 bento-card"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-label-md font-bold text-on-surface-variant uppercase tracking-wider mb-1">{t.legalOperations}</p>
              <h3 className="text-title-lg font-bold">{t.activeContracts}</h3>
            </div>
            <button className="bg-secondary text-on-secondary px-6 py-3 rounded-xl font-bold text-body-md flex items-center gap-2 hover:bg-secondary/90 transition-all active:scale-95 shadow-md">
              <Award className="w-5 h-5" />
              {t.contractExplorer}
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="border-b border-outline-variant/30">
                <tr>
                  <th className="pb-4 font-bold text-[11px] text-on-surface-variant uppercase">{t.agreementID}</th>
                  <th className="pb-4 font-bold text-[11px] text-on-surface-variant uppercase">{t.supplier}</th>
                  <th className="pb-4 font-bold text-[11px] text-on-surface-variant uppercase">{t.status}</th>
                  <th className="pb-4 font-bold text-[11px] text-on-surface-variant uppercase text-right">{t.valueMonthly}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10 text-body-md">
                {[
                  { id: '#CON-2024-089', name: 'Urban Micro-Greens Ltd.', statusKey: 'inForce', val: '$12,450.00' },
                  { id: '#CON-2024-112', name: 'BlueOcean Aquaponics', statusKey: 'reviewRequired', val: '$34,900.00' },
                  { id: '#CON-2023-044', name: 'Mountain Apiaries Inc.', statusKey: 'inForce', val: '$8,200.00' },
                ].map((contract) => (
                  <tr key={contract.id} className="group hover:bg-surface-container-low transition-colors">
                    <td className="py-5 font-bold">{contract.id}</td>
                    <td className="py-5">{contract.name}</td>
                    <td className="py-5">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                        contract.statusKey === 'inForce' ? "bg-primary-container/10 text-primary" : "bg-tertiary/10 text-tertiary"
                      )}>
                        {t[contract.statusKey as keyof typeof t]}
                      </span>
                    </td>
                    <td className="py-5 text-right font-bold text-on-surface">{contract.val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
