
import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Zap, Brain, Cpu, Globe, Database, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/i18n';

export default function AIActivity() {
  const { language } = useLanguage();
  const t = translations[language].aiActivity;

  const decisionStreams = [
    { actionKey: 'routeOptimization', targetKey: 'hcmHnFreight', latency: '4ms', load: 82 },
    { actionKey: 'demandPrediction', targetKey: 'organicGreensSet', latency: '12ms', load: 65 },
    { actionKey: 'supplierRanking', targetKey: 'sustainabilityIndex', latency: '1ms', load: 42 },
    { actionKey: 'inventoryBalancing', targetKey: 'northernHubAlpha', latency: '7ms', load: 91 },
  ] as const;

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-20">
      <header className="relative py-14 px-10 rounded-[3rem] overflow-hidden bg-primary text-on-primary shadow-2xl group/header">
        {/* technical backdrop */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
        <div className="absolute inset-0 bg-scanline opacity-10" />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary via-transparent to-black/40" />
        
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-[120px] animate-pulse" />
        
        <div className="absolute bottom-0 right-0 w-full lg:w-3/5 h-full opacity-30 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200" 
            className="w-full h-full object-cover mix-blend-screen transition-transform duration-[20s] group-hover/header:scale-110"
            alt="Data Visualization"
          />
        </div>
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="inline-flex items-center gap-2.5 px-4 py-2 bg-white/10 backdrop-blur-xl rounded-full border border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
              >
                <div className="w-2 h-2 bg-green-400 rounded-full animate-ping" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em]">{t.quantumCoreActive}</span>
              </motion.div>
              
              <div className="h-4 w-[1px] bg-white/20" />
              
              <div className="flex gap-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-1.5 h-1.5 bg-white/40 rounded-full" />
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-[72px] leading-[0.9] font-black tracking-tighter drop-shadow-2xl">
                {t.headerTitle1} <br/><span className="text-white/80">{t.headerTitle2}</span>
              </h2>
              <p className="text-xl opacity-90 font-medium max-w-xl leading-relaxed">
                {t.headerDesc1} <span className="text-white font-black underline decoration-green-400 decoration-4">{t.headerDesc2}</span>{t.headerDesc3} <span className="italic">{t.headerDesc4}</span> {t.headerDesc5}
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
               <button className="bg-white text-primary px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl transition-all hover:scale-105 active:scale-95 flex items-center gap-3">
                 <Zap className="w-5 h-5" /> {t.calibrateLogic}
               </button>
               <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20">
                  <div className="hidden sm:block">
                    <p className="text-[9px] font-black uppercase opacity-60 tracking-widest">{t.neuralMode}</p>
                    <p className="text-xs font-bold text-white">{t.l4Optimized}</p>
                  </div>
                  <div className="w-10 h-6 bg-white/20 rounded-full relative p-1 cursor-pointer">
                    <div className="w-4 h-4 bg-white rounded-full translate-x-4 transition-transform shadow-md" />
                  </div>
               </div>
            </div>
          </div>
          
          <div className="hidden lg:flex justify-end pr-8">
             <div className="relative w-96 h-96">
               {/* Orbital Rings */}
               <motion.div animate={{ rotate: 360 }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} className="absolute inset-0 border-[3px] border-dashed border-white/10 rounded-full" />
               <motion.div animate={{ rotate: -360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} className="absolute inset-10 border border-white/5 rounded-full" />
               <motion.div animate={{ rotate: 180 }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="absolute inset-20 border-2 border-white/10 rounded-full border-t-white/30" />
               
               <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-48 h-48 rounded-full bg-white/10 backdrop-blur-3xl border border-white/30 flex flex-col items-center justify-center p-8 text-center ring-[12px] ring-white/5 shadow-[0_0_60px_rgba(255,255,255,0.15)] relative group/core">
                    {/* Core Pulse */}
                    <div className="absolute inset-0 bg-white/10 rounded-full animate-ping opacity-20" />
                    
                    <Brain className="w-16 h-16 mb-3 text-white transition-transform group-hover/core:scale-110 duration-700" />
                    <div className="space-y-1">
                      <span className="text-[11px] font-black uppercase tracking-[0.25em] leading-tight text-white/70">{t.neuralIntegrity}</span>
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full" />
                        <span className="text-2xl font-black text-white">{t.synched}</span>
                      </div>
                    </div>
                 </div>
               </div>

               {/* Data Nodes */}
               {[...Array(6)].map((_, i) => (
                 <motion.div
                   key={i}
                   animate={{ 
                     scale: [1, 1.3, 1], 
                     opacity: [0.4, 1, 0.4],
                     y: [0, -10, 0]
                    }}
                   transition={{ duration: 4, delay: i * 0.5, repeat: Infinity }}
                   className="absolute w-4 h-4 bg-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,1)]"
                   style={{
                     top: `${50 + 44 * Math.sin(i * Math.PI / 3)}%`,
                     left: `${50 + 44 * Math.cos(i * Math.PI / 3)}%`,
                   }}
                 >
                   <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                 </motion.div>
               ))}
             </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Real-time Processing Feed */}
        <div className="md:col-span-8 bento-card bg-surface-container-low border-none shadow-xl overflow-hidden relative group">
           <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
             <Cpu className="w-64 h-64" />
           </div>
           
           <div className="relative z-10">
             <h3 className="text-2xl font-bold flex items-center gap-3 mb-8">
               <Zap className="text-primary" /> {t.activeDecisionStreams}
             </h3>
             
             <div className="space-y-6">
               {decisionStreams.map((item, i) => (
                 <motion.div 
                   key={item.actionKey}
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: i * 0.1 }}
                   className="p-5 rounded-2xl bg-white border border-outline-variant/10 shadow-sm"
                 >
                   <div className="flex justify-between items-center mb-4">
                     <div>
                       <p className="font-bold text-on-surface">{t[item.actionKey]}</p>
                       <p className="text-xs text-on-surface-variant font-medium">{t[item.targetKey]}</p>
                     </div>
                     <span className="text-[10px] font-black text-primary bg-primary/10 px-2 py-1 rounded">{t.latency}: {item.latency}</span>
                   </div>
                   <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                     <motion.div 
                       initial={{ width: 0 }}
                       animate={{ width: `${item.load}%` }}
                       className="h-full bg-primary"
                     />
                   </div>
                 </motion.div>
               ))}
             </div>
           </div>
        </div>

        {/* Global Cluster Status */}
        <div className="md:col-span-4 space-y-8">
          <div className="bento-card border-none bg-secondary text-on-secondary p-8 flex flex-col justify-between min-h-[300px]">
            <Globe className="w-10 h-10 opacity-50" />
            <div className="space-y-2">
              <h4 className="text-3xl font-black tracking-tight">{t.globalSync}</h4>
              <p className="text-sm opacity-80">{t.globalSyncDesc}</p>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-1 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-white w-full animate-pulse" />
                </div>
              ))}
            </div>
          </div>

          <div className="bento-card border-none bg-surface-container-high p-8 flex flex-col gap-6">
            <h4 className="font-bold flex items-center gap-2">
              <Database className="w-5 h-5 text-primary" /> {t.trainingSets}
            </h4>
            <div className="space-y-4">
              <div className="flex justify-between text-sm items-end">
                <span className="font-medium text-on-surface-variant">{t.logisticsData}</span>
                <span className="font-bold">1.2 TB</span>
              </div>
              <div className="flex justify-between text-sm items-end">
                <span className="font-medium text-on-surface-variant">{t.clientBehavior}</span>
                <span className="font-bold">850 GB</span>
              </div>
              <button className="w-full mt-4 flex items-center justify-center gap-2 py-3 rounded-xl border border-primary/20 text-primary font-bold text-sm tracking-tight transition-all hover:bg-primary/5">
                {t.refreshModels} <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
