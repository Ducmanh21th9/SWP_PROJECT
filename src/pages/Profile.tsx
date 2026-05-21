
import React from 'react';
import { motion } from 'motion/react';
import { User, Mail, Shield, Settings, Camera, Award, Star, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/i18n';

export default function Profile() {
  const { language } = useLanguage();
  const t = translations[language].profile;

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-20">
      {/* Profile Header */}
      <section className="relative group">
        <div className="h-48 w-full rounded-[2.5rem] bg-gradient-to-r from-primary/10 via-primary/5 to-surface-container-high relative overflow-hidden">
          <div className="absolute inset-0 bg-scanline opacity-[0.03]" />
        </div>
        
        <div className="px-10 -mt-20 relative z-10 flex flex-col md:flex-row items-end gap-6">
          <div className="relative group/avatar">
            <img 
              src="https://images.unsplash.com/photo-1577214459173-9c8651f5756b?auto=format&fit=crop&q=80&w=300"
              alt="Chef Marcus"
              className="w-40 h-40 rounded-[2.5rem] border-8 border-surface object-cover shadow-2xl transition-transform group-hover/avatar:scale-[1.02]"
            />
            <button className="absolute bottom-4 right-4 p-3 bg-primary text-on-primary rounded-2xl shadow-xl hover:scale-110 active:scale-95 transition-all">
              <Camera className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex-1 pb-4">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h2 className="text-display-sm font-black tracking-tighter">Chef Marcus</h2>
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-primary/20">{t.systemAdministrator}</span>
            </div>
            <p className="text-on-surface-variant font-medium text-lg">{t.role}</p>
          </div>

          <div className="pb-4 flex gap-3">
             <button className="bg-surface border border-outline-variant/30 text-on-surface px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-surface-container transition-all">
               <Settings className="w-5 h-5" /> {t.accountSettings}
             </button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* User Info */}
        <div className="md:col-span-4 space-y-6">
          <div className="bento-card bg-surface-container-low border-none shadow-xl p-8 space-y-6">
            <h3 className="text-title-lg font-black tracking-tight border-b border-outline-variant/30 pb-4">{t.contactInfo}</h3>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center text-primary transition-colors group-hover:bg-primary group-hover:text-on-primary">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-on-surface-variant opacity-60">{t.emailAddress}</p>
                  <p className="font-bold text-on-surface">marcus.chef@freshconnect.ai</p>
                </div>
              </div>

              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center text-primary transition-colors group-hover:bg-primary group-hover:text-on-primary">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-on-surface-variant opacity-60">{t.securityLevel}</p>
                  <p className="font-bold text-on-surface">Enterprise L4 ({t.fullSync})</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bento-card border-none bg-primary text-on-primary p-8 overflow-hidden relative group">
            <Star className="absolute -right-4 -top-4 w-24 h-24 opacity-20 transition-transform group-hover:scale-125" />
            <div className="relative z-10 space-y-4">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">{t.platformCredibility}</p>
              <h4 className="text-2xl font-black">{t.eliteOptimizer}</h4>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-white" />)}
              </div>
            </div>
          </div>
        </div>

        {/* Activity & Performance */}
        <div className="md:col-span-8 flex flex-col gap-8">
           <div className="bento-card border-none bg-surface-container-low shadow-xl p-8 flex-1">
              <h3 className="text-xl font-black tracking-tight mb-8">{t.rolePerformanceInsights}</h3>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 rounded-3xl bg-surface-container flex flex-col gap-2 border border-outline-variant/10">
                   <div className="flex items-center justify-between">
                     <Award className="text-primary w-6 h-6" />
                     <TrendingUp className="text-primary w-4 h-4" />
                   </div>
                   <p className="text-[10px] font-black uppercase text-on-surface-variant mt-2">{t.optimizationScore}</p>
                   <p className="text-3xl font-black text-on-surface">98.4%</p>
                </div>

                <div className="p-6 rounded-3xl bg-surface-container flex flex-col gap-2 border border-outline-variant/10">
                   <div className="flex items-center justify-between">
                     <Shield className="text-secondary w-6 h-6" />
                     <span className="text-[10px] font-black text-secondary bg-secondary/10 px-2 py-0.5 rounded">{t.stable}</span>
                   </div>
                   <p className="text-[10px] font-black uppercase text-on-surface-variant mt-2">{t.inventoryAccuracy}</p>
                   <p className="text-3xl font-black text-on-surface">99.1%</p>
                </div>
              </div>
              
              <div className="mt-8 space-y-4">
                <h4 className="text-sm font-bold text-on-surface-variant">{t.recentSystemContributions}</h4>
                <div className="space-y-3">
                  {[
                    t.contribution1,
                    t.contribution2,
                    t.contribution3
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm font-medium text-on-surface bg-white/40 p-3 rounded-xl border border-white/60">
                       <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                       {item}
                    </div>
                  ))}
                </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
