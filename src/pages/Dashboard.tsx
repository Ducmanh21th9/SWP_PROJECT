import { 
  TrendingUp, 
  ShoppingCart, 
  Truck, 
  Users, 
  Sparkles,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  Clock,
  ArrowUpRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/i18n';

const stockData = [
  { name: 'Mon', count: 400 },
  { name: 'Tue', count: 300 },
  { name: 'Wed', count: 200 },
  { name: 'Thu', count: 500 },
  { name: 'Fri', count: 180 },
  { name: 'Sat', count: 420 },
  { name: 'Sun', count: 350 },
];

const sustainabilityScore = 85;

export default function Dashboard() {
  const { language } = useLanguage();
  const t = translations[language].dashboard;

  return (
    <div className="relative space-y-10 pb-12 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 -left-24 w-72 h-72 bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

      <header className="relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-[2px] bg-primary" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">{t.liveIntelligence}</span>
          </div>
          <h2 className="text-[44px] leading-tight font-bold text-on-surface tracking-tight">
            {t.welcomeBack} <span className="text-primary italic">Chef Marcus</span>
          </h2>
          <p className="text-body-lg text-on-surface-variant mt-2 font-medium opacity-80">
            {t.systemStatus} <span className="text-primary">{t.optimized}</span> • {t.lastUpdate}
          </p>
        </motion.div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 relative z-10">
        {/* AI Prediction Card - Big Hero */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="md:col-span-8 group relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent rounded-[2.5rem] -m-0.5 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="bento-card border-none bg-surface/40 backdrop-blur-3xl shadow-2xl shadow-primary/5 h-full relative overflow-hidden flex flex-col justify-between p-10 min-h-[400px]">
            {/* Animated Background Icon */}
            <div className="absolute -right-10 -top-10 opacity-[0.03] transition-transform duration-1000 group-hover:scale-110 group-hover:rotate-6">
              <Sparkles className="w-80 h-80 text-primary" />
            </div>

            <div className="relative z-10 space-y-6 bg-white/5 backdrop-blur-sm p-6 rounded-3xl border border-white/10 shadow-inner">
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-primary/20 border border-primary/30 text-primary rounded-full"
              >
                <div className="relative">
                  <Sparkles className="w-4 h-4 animate-pulse text-primary" />
                  <div className="absolute inset-0 bg-primary blur-sm opacity-50 animate-pulse" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">{t.neuralSupply}</span>
              </motion.div>
              
              <div className="space-y-4">
                <h3 className="text-[42px] leading-[1] font-black text-on-surface tracking-tighter">
                  {t.alertTitle} <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary via-green-500 to-emerald-400">{t.alertHighlight}</span> {t.alertSuffix}
                </h3>
                
                <p className="text-body-lg text-on-surface-variant leading-relaxed font-medium opacity-90">
                  {t.alertDesc1} <span className="text-primary font-bold">{t.alertDesc2}</span> {t.alertDesc3} <span className="text-on-surface font-black border-b-2 border-primary/30">{t.alertDesc4}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-surface bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-[10px] font-black text-primary shadow-sm backdrop-blur-md">
                      {i === 4 ? '+' : 'CPU'}
                    </div>
                  ))}
                </div>
                <div className="h-6 w-[1px] bg-outline-variant/30 hidden sm:block" />
                <div className="flex flex-col">
                  <p className="text-[11px] font-black text-on-surface-variant uppercase tracking-[0.2em]">{t.clusterSync}</p>
                  <p className="text-[10px] font-bold text-primary animate-pulse">{t.nodesActive}</p>
                </div>
              </div>
            </div>
            
            <div className="relative z-10 flex flex-wrap gap-4 mt-8">
              <button className="flex items-center gap-3 bg-primary text-on-primary px-8 py-4 rounded-2xl font-bold shadow-2xl shadow-primary/40 transition-all hover:scale-105 hover:-translate-y-1 active:scale-95">
                {t.executeOrder} <ArrowUpRight className="w-5 h-5" />
              </button>
              <button className="bg-surface-container-high/40 backdrop-blur-md border border-outline-variant/30 text-on-surface px-8 py-4 rounded-2xl font-bold transition-all hover:bg-surface-container-high active:scale-95">
                {t.analyzeDatasets}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Sustainability Radial Container */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="md:col-span-4"
        >
          <div className="bento-card border-none bg-surface/40 backdrop-blur-3xl shadow-2xl h-full flex flex-col items-center justify-between text-center p-10 py-12 relative overflow-hidden group/card shadow-primary/5">
            {/* Scanneline Effect */}
            <div className="absolute inset-0 bg-scanline pointer-events-none opacity-[0.03]" />
            
            <div className="relative z-10 w-full">
              <p className="text-[10px] font-black text-secondary uppercase tracking-[0.3em] mb-6 inline-block bg-secondary/10 px-4 py-1 rounded-full">{t.environmentalKPI}</p>
              
              <div className="relative w-56 h-56 mx-auto flex items-center justify-center transition-transform duration-500 group-hover/card:scale-105">
                {/* Layered Glows */}
                <div className="absolute inset-8 bg-primary/30 rounded-full blur-[50px] opacity-40 pulse-glow" />
                <div className="absolute inset-12 bg-secondary/20 rounded-full blur-[30px] opacity-30 animate-pulse" />
                
                <svg className="w-full h-full transform -rotate-90 relative z-10 overflow-visible">
                  <defs>
                    <linearGradient id="mainProgressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#006e2f" />
                      <stop offset="100%" stopColor="#22c55e" />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>
                  
                  {/* Track */}
                  <circle 
                    cx="112" cy="112" r="100" 
                    className="text-surface-container-highest/10" 
                    stroke="currentColor" strokeWidth="6" fill="transparent" 
                  />
                  
                  {/* Progress Glow */}
                  <motion.circle 
                    cx="112" cy="112" r="100" 
                    stroke="url(#mainProgressGradient)" strokeWidth="12" fill="transparent"
                    strokeDasharray={628}
                    initial={{ strokeDashoffset: 628 }}
                    animate={{ strokeDashoffset: 628 - (628 * sustainabilityScore) / 100 }}
                    transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                    strokeLinecap="round"
                    style={{ filter: 'url(#glow)' }}
                    opacity="0.5"
                  />

                  {/* Main Progress */}
                  <motion.circle 
                    cx="112" cy="112" r="100" 
                    stroke="url(#mainProgressGradient)" strokeWidth="10" fill="transparent"
                    strokeDasharray={628}
                    initial={{ strokeDashoffset: 628 }}
                    animate={{ strokeDashoffset: 628 - (628 * sustainabilityScore) / 100 }}
                    transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
                    strokeLinecap="round"
                  />

                  {/* Ticks */}
                  {[...Array(12)].map((_, i) => (
                    <line
                      key={i}
                      x1="112" y1="12" x2="112" y2="20"
                      className="text-white/20"
                      stroke="currentColor"
                      strokeWidth="2"
                      transform={`rotate(${i * 30}, 112, 112)`}
                    />
                  ))}
                </svg>

                <div className="absolute flex flex-col items-center z-20">
                  <div className="text-[10px] font-black text-primary/60 uppercase tracking-[0.2em] mb-[-10px]">{t.indexScore}</div>
                  <motion.span 
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 1 }}
                    className="text-[84px] leading-none font-black text-primary tracking-tighter drop-shadow-xl"
                  >
                    {sustainabilityScore}
                  </motion.span>
                  <div className="flex items-center gap-1.5 mt-2 bg-primary text-on-primary px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-lg shadow-primary/20">
                    <CheckCircle2 className="w-2.5 h-2.5" /> {t.highPerformance}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="w-full space-y-4 relative z-10">
              <div className="p-4 bg-white/40 border border-white/60 rounded-2xl shadow-sm">
                <p className="text-[11px] font-bold text-on-surface-variant mb-1 uppercase tracking-widest">{t.carbonNeutralTarget}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-black text-on-surface">+12.4%</span>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-primary">
                    <TrendingUp className="w-3 h-3" /> {t.monthlyGain}
                  </div>
                </div>
              </div>
              
              <button className="w-full flex items-center justify-center gap-2 group/btn py-3 text-[11px] font-black uppercase tracking-[0.2em] text-primary transition-all hover:bg-primary/5 rounded-xl">
                {t.systemInsights} <ChevronRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Stock Status Section */}
        <div className="md:col-span-12 space-y-6 pt-4">
          <div className="flex justify-between items-end px-2">
            <div>
              <h4 className="text-[28px] font-bold tracking-tight">{t.criticalStock}</h4>
              <p className="text-body-md text-on-surface-variant font-medium">{t.realTimeSensors}</p>
            </div>
            <button className="flex items-center gap-2 text-primary font-bold text-sm tracking-tight hover:gap-3 transition-all duration-300">
              {t.inventoryMatrix} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Broccoli', val: 12, unit: 'kg', color: 'primary', img: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&q=80&w=300', percent: 80 },
              { name: 'Tomatoes', val: 4, unit: 'kg', color: 'error', img: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=300', percent: 15 },
              { name: 'Spinach', val: 8, unit: 'kg', color: 'primary', img: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=300', percent: 60 },
              { name: 'Avocados', val: 25, unit: 'units', color: 'primary', img: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&q=80&w=300', percent: 45 },
            ].map((item, i) => (
              <motion.div 
                key={item.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group bento-card !p-0 overflow-hidden border-none bg-surface/40 backdrop-blur-xl shadow-lg relative"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                <img src={item.img} alt={item.name} className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110" />
                
                <div className="absolute bottom-0 left-0 right-0 p-5 z-20 space-y-4">
                  <div className="flex justify-between items-end">
                    <div>
                      <h5 className="font-bold text-white text-lg leading-none mb-1">{item.name}</h5>
                      <p className="text-white/70 text-[11px] font-bold uppercase tracking-wider">{item.val}{item.unit} {t.available}</p>
                    </div>
                    <div className={cn(
                      "px-2 py-1 rounded-md text-[10px] font-black uppercase",
                      item.percent < 20 ? "bg-error text-on-error animate-pulse" : "bg-primary/20 text-white border border-white/20"
                    )}>
                      {item.percent}%
                    </div>
                  </div>
                  
                  <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${item.percent}%` }}
                      transition={{ delay: 1 + i * 0.1, duration: 1.5, ease: "circOut" }}
                      className={cn("h-full", item.color === 'primary' ? 'bg-primary' : 'bg-error')}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Global Logistics Overview */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="md:col-span-7 bento-card border-none bg-surface/40 backdrop-blur-3xl shadow-xl flex flex-col p-8"
        >
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                <Truck className="w-5 h-5" />
              </div>
              <h4 className="text-xl font-bold tracking-tight">{t.activePipeline}</h4>
            </div>
            <div className="flex items-center gap-1 px-3 py-1 bg-surface-container-high rounded-full text-on-surface-variant text-[10px] font-bold uppercase tracking-wider">
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /> {t.liveTracking}
            </div>
          </div>
          
          <div className="space-y-6">
            {[
              { name: 'Green Valley Farms', batch: '#FC-9921', time: `12m ${t.remaining}`, status: t.inTransit, progress: 85, color: 'text-tertiary', bg: 'bg-tertiary', icon: Truck, origStatus: 'In Transit' },
              { name: 'Organic Roots Dist.', batch: '#FC-9854', time: t.delivered, status: t.completed, progress: 100, color: 'text-primary', bg: 'bg-primary', icon: CheckCircle2, origStatus: 'Completed' },
              { name: 'Ocean Catch Fish', batch: '#FC-9712', time: t.inQueue, status: t.scheduled, progress: 0, color: 'text-secondary', bg: 'bg-surface-container-highest', icon: Clock, origStatus: 'Scheduled' },
            ].map((delivery, i) => (
              <div 
                key={delivery.batch} 
                className="group p-4 rounded-2xl bg-surface-container-low/30 hover:bg-surface-container-low/60 transition-all cursor-pointer border border-transparent hover:border-outline-variant/30"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-4">
                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center bg-white shadow-sm", delivery.color)}>
                      <delivery.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-on-surface">{delivery.name}</p>
                      <p className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">{delivery.batch} • {delivery.time}</p>
                    </div>
                  </div>
                  <span className={cn(
                    "px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.1em]",
                    delivery.origStatus === 'In Transit' ? "bg-tertiary/10 text-tertiary" :
                    delivery.origStatus === 'Completed' ? "bg-primary/10 text-primary" :
                    "bg-surface-container-highest text-on-surface-variant"
                  )}>
                    {delivery.status}
                  </span>
                </div>
                {delivery.origStatus === 'In Transit' && (
                  <div className="h-1 w-full bg-surface-container-high rounded-full overflow-hidden mt-4">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${delivery.progress}%` }}
                      transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                      className="h-full bg-tertiary"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Neural Actions Sidebar */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="md:col-span-5 flex flex-col gap-6"
        >
          <div className="bento-card border-none bg-surface/40 backdrop-blur-3xl shadow-xl p-8 flex-1">
            <h4 className="text-xl font-bold tracking-tight mb-8">{t.systemDirectives}</h4>
            <div className="space-y-4">
              {[
                { label: t.intelligenceOrder, sub: t.intelligenceOrderSub, icon: ShoppingCart, color: 'text-primary', bg: 'bg-primary/10' },
                { label: t.qualityAudit, sub: t.qualityAuditSub, icon: CheckCircle2, color: 'text-tertiary', bg: 'bg-tertiary/10' },
                { label: t.networkAnalytics, sub: t.networkAnalyticsSub, icon: ArrowUpRight, color: 'text-secondary', bg: 'bg-secondary/10' },
              ].map((action, i) => (
                <button 
                  key={action.label}
                  className="w-full flex items-center justify-between p-5 rounded-[1.25rem] bg-white hover:bg-primary/5 transition-all duration-500 group border border-outline-variant/10 hover:border-primary/30"
                >
                  <div className="flex items-center gap-5">
                    <div className={cn("p-4 rounded-2xl transition-all duration-500 group-hover:scale-110", action.bg, action.color)}>
                      <action.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-on-surface group-hover:text-primary transition-colors">{action.label}</p>
                      <p className="text-xs text-on-surface-variant font-medium mt-0.5">{action.sub}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-on-surface-variant transition-all duration-500 group-hover:translate-x-2 group-hover:text-primary" />
                </button>
              ))}
            </div>
          </div>
          
          <div className="bento-card border-none bg-primary text-on-primary p-8 flex items-center justify-between relative overflow-hidden group h-32">
             <div className="absolute top-0 right-0 p-4 opacity-10 transition-transform duration-700 group-hover:scale-150">
               <Sparkles className="w-20 h-20" />
             </div>
             <div className="space-y-1 relative z-10">
               <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">{t.securityProtocol}</p>
               <h4 className="text-lg font-bold">{t.encryptedModeActive}</h4>
             </div>
             <div className="relative z-10 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
               <div className="w-3 h-3 bg-white rounded-full animate-ping" />
             </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

