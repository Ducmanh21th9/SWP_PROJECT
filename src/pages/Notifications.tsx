
import React from 'react';
import { motion } from 'motion/react';
import { Bell, CheckCircle2, AlertTriangle, Clock, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/i18n';

export default function Notifications() {
  const { language } = useLanguage();
  const t = translations[language].notifications;

  const notifications = [
    {
      id: 1,
      title: t.newDeliveryArrived,
      description: t.newDeliveryDesc,
      time: '5 mins ago',
      type: 'success',
      icon: CheckCircle2
    },
    {
      id: 2,
      title: t.lowInventoryAlert,
      description: t.lowInventoryDesc,
      time: '42 mins ago',
      type: 'warning',
      icon: AlertTriangle
    },
    {
      id: 3,
      title: t.neuralModelUpdate,
      description: t.neuralModelDesc,
      time: '2h ago',
      type: 'info',
      icon: Bell
    },
    {
      id: 4,
      title: t.paymentProcessed,
      description: t.paymentProcessedDesc,
      time: '5h ago',
      type: 'success',
      icon: CheckCircle2
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-display-sm font-black tracking-tighter">{t.title}</h2>
          <p className="text-on-surface-variant font-medium">{t.subtitle}</p>
        </div>
        <button className="text-primary font-bold text-sm hover:underline">{t.markAllAsRead}</button>
      </header>

      <div className="space-y-4">
        {notifications.map((notif, i) => (
          <motion.div
            key={notif.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group bento-card border-none bg-surface-container-low/40 backdrop-blur-xl p-6 hover:bg-surface-container-high/60 transition-all cursor-pointer flex items-start gap-5"
          >
            <div className={cn(
              "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0",
              notif.type === 'success' ? "bg-primary/20 text-primary" :
              notif.type === 'warning' ? "bg-error/20 text-error" :
              "bg-secondary/20 text-secondary"
            )}>
              <notif.icon className="w-6 h-6" />
            </div>
            
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-on-surface">{notif.title}</h4>
                <span className="text-[10px] font-bold text-on-surface-variant uppercase flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {notif.time}
                </span>
              </div>
              <p className="text-on-surface-variant text-body-md leading-relaxed">{notif.description}</p>
            </div>
            
            <ArrowRight className="w-5 h-5 text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0" />
          </motion.div>
        ))}
      </div>
      
      <div className="text-center pt-8">
        <p className="text-on-surface-variant text-sm font-medium">{language === 'vi' ? 'Hiển thị hoạt động mới nhất trong 24 giờ qua' : 'Showing latest activity from the last 24 hours'}</p>
      </div>
    </div>
  );
}
