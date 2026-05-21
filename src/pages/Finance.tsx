import { 
  BarChart3, 
  ArrowUpRight, 
  ArrowDownRight, 
  Target, 
  TrendingUp, 
  FileText, 
  Download, 
  Store, 
  Wallet,
  Clock,
  CheckCircle2,
  AlertCircle,
  MoreVertical,
  Filter,
  Check,
  ChevronRight,
  Sparkles,
  PieChart as PieIcon,
  Calculator,
  User
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, CartesianGrid } from 'recharts';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/i18n';

const cashFlowData = [
  { name: 'Jan', revenue: 65, expense: 45 },
  { name: 'Feb', revenue: 80, expense: 50 },
  { name: 'Mar', revenue: 70, expense: 55 },
  { name: 'Apr', revenue: 90, expense: 60 },
  { name: 'May', revenue: 85, expense: 40 },
];

export default function Finance() {
  const { language } = useLanguage();
  const t = translations[language].finance;

  return (
    <div className="space-y-8 pb-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-headline-lg font-bold text-on-surface">{t.title}</h2>
          <p className="text-body-lg text-on-surface-variant">{t.subtitle}</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-surface-container-high text-on-surface-variant px-6 py-3 rounded-xl font-bold flex items-center gap-3 transition-all hover:bg-surface-container active:scale-95">
            <Download className="w-5 h-5" /> {t.exportCSV}
          </button>
          <button className="bg-primary text-on-primary px-8 py-3 rounded-xl font-bold flex items-center gap-3 shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 active:scale-95">
            <FileText className="w-5 h-5" /> {t.bulkInvoice}
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Cash Flow Overview */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:col-span-8 bento-card flex flex-col"
        >
          <div className="flex justify-between items-center mb-8">
            <div>
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest px-3 py-1 bg-primary/10 rounded-full">{t.operationalHealth}</span>
              <h3 className="text-title-lg font-bold mt-2">{t.cashFlowOverview}</h3>
            </div>
            <div className="flex bg-surface-container-low rounded-xl p-1">
              <button className="px-4 py-2 bg-white shadow-sm rounded-lg text-body-md font-bold">{t.month}</button>
              <button className="px-4 py-2 text-on-surface-variant hover:text-primary transition-colors text-body-md font-medium">{t.quarter}</button>
              <button className="px-4 py-2 text-on-surface-variant hover:text-primary transition-colors text-body-md font-medium">{t.year}</button>
            </div>
          </div>
          
          <div className="h-64 pt-8">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cashFlowData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600, fill: '#64748B' }} />
                <YAxis hide />
                <Tooltip 
                  cursor={{ fill: '#F8FAFC' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="revenue" fill="#006e2f" radius={[6, 6, 0, 0]} barSize={32} />
                <Bar dataKey="expense" fill="#565e7440" radius={[6, 6, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="flex gap-8 mt-8 pt-8 border-t border-outline-variant/30">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-primary"></div>
              <span className="text-body-md font-medium">{t.grossRevenue}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-secondary/40"></div>
              <span className="text-body-md font-medium">{t.operatingExpenses}</span>
            </div>
          </div>
        </motion.div>

        {/* Receivables & Payables */}
        <div className="md:col-span-4 flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bento-card border-l-4 border-primary !p-6"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">{t.receivables}</p>
                <h4 className="text-[32px] font-bold leading-none">$412,850</h4>
              </div>
              <div className="p-2 bg-primary/10 rounded-xl text-primary">
                <Wallet className="w-6 h-6" />
              </div>
            </div>
            <div className="flex items-center gap-1 text-primary text-[11px] font-bold mb-4">
              <ArrowUpRight className="w-3 h-3" />
              <span>+12.5% {t.fromLastMonth}</span>
            </div>
            <div className="w-full bg-surface-container rounded-full h-1.5 overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: '75%' }} className="bg-primary h-full rounded-full"></motion.div>
            </div>
            <div className="flex justify-between items-center mt-3 text-[10px] font-bold text-on-surface-variant/60 uppercase">
              <span>{t.collected}</span>
              <span>{t.outstanding}</span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bento-card border-l-4 border-error !p-6"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">{t.payables}</p>
                <h4 className="text-[32px] font-bold leading-none">$128,400</h4>
              </div>
              <div className="p-2 bg-error-container/20 rounded-xl text-error">
                <FileText className="w-6 h-6" />
              </div>
            </div>
            <div className="flex items-center gap-1 text-error text-[11px] font-bold mb-4">
              <ArrowDownRight className="w-3 h-3" />
              <span>-3.2% {t.fromLastMonth}</span>
            </div>
            <div className="w-full bg-surface-container rounded-full h-1.5 overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: '45%' }} className="bg-error h-full rounded-full"></motion.div>
            </div>
            <div className="flex justify-between items-center mt-3 text-[10px] font-bold text-on-surface-variant/60 uppercase">
              <span>{t.settled}</span>
              <span>{t.pending}</span>
            </div>
          </motion.div>
        </div>

        {/* AI Profit Analysis */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="md:col-span-12 bento-card overflow-hidden"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-title-lg font-bold">{t.aiProfitAnalysis}</h3>
            </div>
            <span className="bg-primary-container text-on-primary-container px-4 py-1.5 rounded-full text-xs font-bold shadow-sm">
              {t.optimizedConfidence}
            </span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: t.leafyGreens, score: '24%', status: '+4% AI Pred.', icon: 'bg-primary/10 text-primary', sub: t.leafyGreensDesc, color: 'text-primary' },
              { label: t.rootVegetables, score: '18%', status: 'Steady', icon: 'bg-tertiary/10 text-tertiary', sub: t.rootVegetablesDesc, color: 'text-tertiary' },
              { label: t.exoticFruits, score: '12%', status: '-2% Risk', icon: 'bg-error-container/20 text-error', sub: t.exoticFruitsDesc, color: 'text-error' },
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant/30 flex flex-col gap-4 group hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all transition-duration-300">
                <div className="flex items-center gap-3">
                  <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center font-bold", item.icon)}>
                    <Target className="w-4 h-4" />
                  </div>
                  <span className="font-bold text-body-md whitespace-nowrap">{item.label}</span>
                </div>
                <div className="flex justify-between items-end">
                  <p className={cn("text-[40px] font-bold leading-none tracking-tighter", item.color)}>{item.score}</p>
                  <span className={cn(
                    "text-[10px] font-bold px-2 py-0.5 rounded-full mb-1",
                    item.status.includes('+') ? 'bg-primary text-white' : 
                    item.status.includes('-') ? 'bg-error text-white' : 
                    'bg-tertiary text-white'
                  )}>
                    {item.status}
                  </span>
                </div>
                <p className="text-body-md text-on-surface-variant/80 leading-relaxed line-clamp-3">{item.sub}</p>
              </div>
            ))}
            
            <div className="relative bg-secondary text-white rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-lg">
              <div className="relative inline-block mb-4">
                <svg className="w-24 h-24 transform -rotate-90">
                  <circle cx="48" cy="48" r="40" className="text-white/10" stroke="currentColor" strokeWidth="8" fill="transparent" />
                  <circle cx="48" cy="48" r="40" className="text-primary-fixed-dim" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray="251.2" strokeDashoffset={251.2 * 0.25} strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center font-bold text-2xl">75%</div>
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-primary-fixed-dim">{t.systemEfficiency}</p>
            </div>
          </div>
        </motion.section>

        {/* Recent Ledger Entries */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="md:col-span-12 bento-card"
        >
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-3">
              <BarChart3 className="w-6 h-6 text-primary" />
              <h3 className="text-title-lg font-bold">{t.recentLedger}</h3>
            </div>
            <div className="flex gap-4">
              <div className="relative">
                <select className="bg-surface-container-low border-none rounded-xl pl-4 pr-10 py-3 text-body-md font-bold focus:ring-1 focus:ring-primary appearance-none outline-none cursor-pointer">
                  <option>{t.allTransactions}</option>
                  <option>{t.invoices}</option>
                  <option>{t.payments}</option>
                </select>
                <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant pointer-events-none" />
              </div>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left border-b border-outline-variant/30">
                  <th className="pb-4 font-bold text-[11px] text-on-surface-variant uppercase tracking-widest">{t.entityOrder}</th>
                  <th className="pb-4 font-bold text-[11px] text-on-surface-variant uppercase tracking-widest text-center">{t.date}</th>
                  <th className="pb-4 font-bold text-[11px] text-on-surface-variant uppercase tracking-widest text-right">{t.amount}</th>
                  <th className="pb-4 font-bold text-[11px] text-on-surface-variant uppercase tracking-widest text-center">{t.status}</th>
                  <th className="pb-4 font-bold text-[11px] text-on-surface-variant uppercase tracking-widest">{t.category}</th>
                  <th className="pb-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {[
                  { name: 'Verdant Valley Farms', detail: 'PO #88421', date: 'Oct 24, 2023', amount: '$12,450.00', statusKey: 'paid', catKey: 'catLogistics', icon: Store, color: 'text-primary' },
                  { name: 'Urban Grocers Inc.', detail: 'INV #90032', date: 'Oct 23, 2023', amount: '$8,900.00', statusKey: 'processing', catKey: 'catInventory', icon: User, color: 'text-tertiary' },
                  { name: 'Heritage Seeds Ltd.', detail: 'PO #88415', date: 'Oct 20, 2023', amount: '$5,200.00', statusKey: 'overdue', catKey: 'catSuppliers', icon: AlertCircle, color: 'text-error' },
                ].map((entry, i) => (
                  <tr key={i} className="group hover:bg-surface-container-low transition-colors">
                    <td className="py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center">
                          <entry.icon className={cn("w-6 h-6", entry.color)} />
                        </div>
                        <div>
                          <p className="font-bold text-body-md">{entry.name}</p>
                          <p className="text-label-md text-on-surface-variant font-medium">{entry.detail}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-6 text-center text-body-md font-medium text-on-surface-variant">{entry.date}</td>
                    <td className="py-6 text-right font-bold text-on-surface">{entry.amount}</td>
                    <td className="py-6">
                      <div className="flex justify-center">
                        <span className={cn(
                          "px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5",
                          entry.statusKey === 'paid' ? 'bg-primary/10 text-primary' :
                          entry.statusKey === 'processing' ? 'bg-tertiary/10 text-tertiary' :
                          'bg-error-container/40 text-error'
                        )}>
                          <span className={cn("w-1.5 h-1.5 rounded-full", 
                            entry.statusKey === 'paid' ? 'bg-primary' :
                            entry.statusKey === 'processing' ? 'bg-tertiary' :
                            'bg-error'
                          )}></span>
                          {t[entry.statusKey as keyof typeof t]}
                        </span>
                      </div>
                    </td>
                    <td className="py-6 text-body-md font-bold text-on-surface-variant">{t[entry.catKey as keyof typeof t]}</td>
                    <td className="py-6 text-right">
                      <button className="p-2 opacity-0 group-hover:opacity-100 hover:bg-surface-container rounded-xl transition-all">
                        <MoreVertical className="w-5 h-5 text-on-surface-variant" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="mt-8 flex justify-center">
            <button className="text-primary font-bold flex items-center gap-2 group hover:underline">
              View Complete Ledger
              <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
