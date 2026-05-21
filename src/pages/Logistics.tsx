import { 
  Map as MapIcon, 
  Thermometer, 
  Calendar, 
  User,
  Navigation,
  Compass,
  Layers,
  ZoomIn,
  ZoomOut,
  Sparkles,
  Truck,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/i18n';

const tempData = [
  { time: '08:00', temp: 2.3 },
  { time: '09:00', temp: 2.5 },
  { time: '10:00', temp: 2.2 },
  { time: '11:00', temp: 2.8 },
  { time: '12:00', temp: 3.1 },
  { time: '13:00', temp: 2.9 },
  { time: '14:00', temp: 2.4 },
];

export default function Logistics() {
  const { language } = useLanguage();
  const t = translations[language].logistics;

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-headline-lg font-bold text-on-background">{t.title}</h2>
          <p className="text-body-lg text-on-surface-variant">{t.subtitle}</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-primary-container/10 border border-primary-container/30 rounded-full text-primary font-bold">
            <Sparkles className="w-4 h-4" />
            <span className="text-label-md">{t.aiOptimized}</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-surface-container-high rounded-full text-on-surface-variant font-bold">
            <span className="text-label-md">{t.live247}</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Live Tracking Map */}
        <div className="col-span-12 lg:col-span-8 h-[480px] bento-card overflow-hidden relative group !p-0">
          <div className="absolute inset-0 z-0 bg-slate-200">
            <img 
              src="https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&q=80&w=1200" 
              className="w-full h-full object-cover grayscale-[20%] opacity-90 transition-transform duration-[10s] group-hover:scale-105"
              alt="Vietnam Logistics Map"
            />
          </div>
          
          <div className="absolute top-6 left-6 z-10 glass-panel p-6 rounded-2xl max-w-xs shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <span className="text-label-md font-bold text-primary uppercase tracking-wider">{t.fleetOverview}</span>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant font-medium">{t.route1}</span>
                <span className="font-bold">{t.active}</span>
              </div>
              <div className="w-full bg-surface-container-highest h-1.5 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: '88%' }} className="bg-primary h-full"></motion.div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant font-medium">{t.onTimeRate}</span>
                <span className="font-bold text-primary">99.2%</span>
              </div>
            </div>
          </div>

          <div className="absolute bottom-6 right-6 z-10 flex gap-2">
            <button className="p-3 bg-white rounded-xl shadow-lg text-primary hover:bg-primary hover:text-white transition-all">
              <ZoomIn className="w-5 h-5" />
            </button>
            <button className="p-3 bg-white rounded-xl shadow-lg text-primary hover:bg-primary hover:text-white transition-all">
              <ZoomOut className="w-5 h-5" />
            </button>
            <button className="p-3 bg-white rounded-xl shadow-lg text-primary hover:bg-primary hover:text-white transition-all">
              <Layers className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Route Optimization */}
        <div className="col-span-12 md:col-span-6 lg:col-span-4 bento-card p-8 flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <span className="text-label-md font-bold text-primary uppercase tracking-wider">{t.routeOptimization}</span>
            <Sparkles className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1 flex flex-col justify-center text-center">
            <div className="mb-8">
              <p className="text-[64px] font-bold text-primary leading-tight tracking-tighter">-14%</p>
              <p className="text-body-md text-on-surface-variant font-medium">{t.fuelReduction}</p>
            </div>
            <div className="grid grid-cols-2 gap-4 text-left">
              <div className="p-4 bg-surface-container-low rounded-2xl">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase mb-1">{t.timeSaved}</p>
                <p className="text-title-lg font-bold">24.5 {t.hrs}</p>
              </div>
              <div className="p-4 bg-surface-container-low rounded-2xl">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase mb-1">{t.co2Prevented}</p>
                <p className="text-title-lg font-bold">1.2 {t.tons}</p>
              </div>
            </div>
          </div>
          <button className="mt-8 w-full py-4 border border-outline rounded-xl font-bold text-on-surface-variant hover:bg-surface-container-high transition-all active:scale-95">
            {t.viewAI}
          </button>
        </div>

        {/* Cold Chain Health */}
        <div className="col-span-12 md:col-span-6 lg:col-span-4 bento-card !bg-secondary text-white relative overflow-hidden">
          <div className="absolute -right-12 -top-12 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="relative z-10 h-full flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <span className="text-label-md font-bold text-surface-container uppercase tracking-wider">{t.coldChainHealth}</span>
              <Thermometer className="w-6 h-6 text-surface-container" />
            </div>
            
            <div className="space-y-6 flex-1">
              {[
                { name: t.truck1, detail: t.truck1Detail, temp: '3.2°C', status: t.optimal, origStatus: 'Optimal' },
                { name: t.truck2, detail: t.truck2Detail, temp: '2.8°C', status: t.optimal, origStatus: 'Optimal' },
                { name: t.hub1, detail: t.hub1Detail, temp: '5.1°C', status: t.warning, origStatus: 'Warning' },
              ].map((item) => (
                <div key={item.name} className="flex items-center justify-between border-b border-white/10 pb-4 last:border-0">
                  <div>
                    <p className="font-bold text-lg">{item.name}</p>
                    <p className="text-body-md opacity-60">{item.detail}</p>
                  </div>
                  <div className="text-right">
                    <p className={cn("text-2xl font-bold leading-none mb-1", item.origStatus === 'Warning' ? 'text-error-container' : 'text-primary-container')}>{item.temp}</p>
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase",
                      item.origStatus === 'Warning' ? 'bg-error-container/20 text-error-container' : 'bg-primary-container/20 text-primary-container'
                    )}>
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Delivery Windows */}
        <div className="col-span-12 lg:col-span-5 bento-card">
          <div className="flex items-center justify-between mb-8">
            <span className="text-label-md font-bold text-primary uppercase tracking-wider">{t.morningWindows}</span>
            <Calendar className="w-6 h-6 text-on-surface-variant hover:text-primary transition-colors cursor-pointer" />
          </div>
          
          <div className="space-y-4">
            {[
              { time: '04:30', ampm: 'AM', name: t.coopMart, detail: t.coopDetail, status: 'done' },
              { time: '05:15', ampm: 'AM', name: t.winMart, detail: t.winDetail, status: 'shipping' },
              { time: '06:00', ampm: 'AM', name: t.bachHoa, detail: t.bachDetail, status: 'pending' },
            ].map((delivery, i) => (
              <div key={i} className={cn(
                "flex items-center gap-6 p-4 rounded-2xl border-l-4 transition-all hover:bg-surface-container",
                delivery.status === 'done' ? 'border-primary bg-primary/5' : 
                delivery.status === 'shipping' ? 'border-primary bg-primary/5' : 
                'border-outline-variant bg-surface-container-low'
              )}>
                <div className="flex flex-col items-center justify-center min-w-[60px]">
                  <p className="text-headline-md font-bold leading-none">{delivery.time}</p>
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase">{delivery.ampm}</p>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-on-surface">{delivery.name}</p>
                  <p className="text-body-md text-on-surface-variant">{delivery.detail}</p>
                </div>
                {delivery.status === 'done' && <CheckCircle2 className="w-6 h-6 text-primary" />}
                {delivery.status === 'shipping' && <Truck className="w-6 h-6 text-primary animate-pulse" />}
                {delivery.status === 'pending' && <AlertCircle className="w-6 h-6 text-outline-variant" />}
              </div>
            ))}
          </div>
        </div>

        {/* Maintenance & Drivers */}
        <div className="col-span-12 lg:col-span-3 grid grid-rows-2 gap-6">
          <div className="bento-card flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-primary-container/20 flex items-center justify-center text-primary">
                <Navigation className="w-4 h-4" />
              </div>
              <span className="text-label-md font-bold text-on-surface-variant uppercase tracking-wider">{t.nextMaintenance}</span>
            </div>
            <p className="text-headline-md font-bold">{t.truckFR12}</p>
            <p className="text-body-md text-on-surface-variant font-medium">{t.scheduled}</p>
          </div>
          
          <div className="bento-card flex flex-col justify-center bg-primary-container/10 border border-primary-container/20">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary">
                <User className="w-4 h-4" />
              </div>
              <span className="text-label-md font-bold text-primary uppercase tracking-wider">{t.availableDrivers}</span>
            </div>
            <p className="text-headline-md font-bold">14 <span className="text-title-lg font-normal text-on-surface-variant">{t.activeStatus}</span></p>
            <div className="flex -space-x-2 mt-4">
              {[1,2,3,4].map(i => (
                <img 
                  key={i}
                  src={`https://i.pravatar.cc/150?u=${i}`} 
                  alt="Driver" 
                  className="w-8 h-8 rounded-full border-2 border-white object-cover shadow-sm"
                />
              ))}
              <div className="w-8 h-8 rounded-full bg-surface-container-highest border-2 border-white flex items-center justify-center text-[10px] font-bold text-secondary shadow-sm">
                +11
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
