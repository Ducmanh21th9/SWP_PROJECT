import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Shield, 
  Globe, 
  Database, 
  Cloud, 
  ExternalLink,
  ChevronRight,
  Save,
  CheckCircle2,
  Cpu,
  Fingerprint,
  Zap,
  Languages
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('account');
  const { language, setLanguage } = useLanguage();

  const t = {
    en: {
      title: "System Configuration",
      subtitle: "Manage your account, AI preferences, and network access",
      tabs: {
        account: "Account Profile",
        notifications: "Notification Engine",
        security: "Security & Auth",
        ai: "AI Model Settings",
        integrations: "External APIs",
        billing: "Subscription",
        language: "Language"
      },
      langTab: {
        title: "Language Preferences",
        desc: "Select your preferred language for the dashboard interface.",
        english: "English",
        vietnamese: "Tiếng Việt (Vietnamese)"
      }
    },
    vi: {
      title: "Cấu hình hệ thống",
      subtitle: "Quản lý tài khoản, tùy chọn AI và truy cập mạng của bạn",
      tabs: {
        account: "Hồ sơ tài khoản",
        notifications: "Hệ thống thông báo",
        security: "Bảo mật & Xác thực",
        ai: "Cài đặt mô hình AI",
        integrations: "API bên ngoài",
        billing: "Gói đăng ký",
        language: "Ngôn ngữ"
      },
      langTab: {
        title: "Tùy chọn ngôn ngữ",
        desc: "Chọn ngôn ngữ ưu tiên của bạn cho giao diện bảng điều khiển.",
        english: "Tiếng Anh (English)",
        vietnamese: "Tiếng Việt"
      }
    }
  };

  const currLang = t[language];

  return (
    <div className="space-y-8 pb-12 max-w-5xl mx-auto">
      <header>
        <h2 className="text-headline-lg font-bold text-on-surface">{currLang.title}</h2>
        <p className="text-body-lg text-on-surface-variant">{currLang.subtitle}</p>
      </header>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Navigation Tabs */}
        <aside className="w-full md:w-64 shrink-0">
          <nav className="flex flex-col gap-2 bento-card !p-3">
            {[
              { id: 'account', label: currLang.tabs.account, icon: User },
              { id: 'notifications', label: currLang.tabs.notifications, icon: Bell },
              { id: 'security', label: currLang.tabs.security, icon: Shield },
              { id: 'ai', label: currLang.tabs.ai, icon: Cpu },
              { id: 'integrations', label: currLang.tabs.integrations, icon: Globe },
              { id: 'billing', label: currLang.tabs.billing, icon: Zap },
              { id: 'language', label: currLang.tabs.language, icon: Languages },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-left",
                  activeTab === tab.id 
                    ? "bg-primary text-on-primary font-bold shadow-md shadow-primary/20" 
                    : "text-on-surface-variant hover:bg-surface-container-high"
                )}
              >
                <tab.icon className="w-5 h-5" />
                <span className="text-body-md">{tab.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Content Area */}
        <main className="flex-1 space-y-6">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="bento-card !p-8"
          >
            {activeTab === 'account' && (
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <img 
                      src="https://images.unsplash.com/photo-1577214459173-9c8651f5756b?auto=format&fit=crop&q=80&w=200" 
                      className="w-24 h-24 rounded-2xl object-cover ring-4 ring-primary/10 shadow-lg"
                      alt="Profile"
                    />
                    <button className="absolute -bottom-2 -right-2 bg-primary text-on-primary p-2 rounded-xl shadow-lg hover:scale-110 transition-transform">
                      <Save className="w-4 h-4" />
                    </button>
                  </div>
                  <div>
                    <h3 className="text-headline-md font-bold mb-1">Chef Marcus Miller</h3>
                    <p className="text-body-md text-on-surface-variant mb-3">Head of Infrastructure • Seattle Metro</p>
                    <div className="flex gap-2">
                       <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-bold uppercase tracking-wider">Enterprise Admin</span>
                       <span className="px-3 py-1 bg-surface-container-highest text-on-surface-variant rounded-full text-[10px] font-bold uppercase tracking-wider">Verified Account</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-label-md font-bold text-on-surface-variant ml-1">Display Name</label>
                    <input type="text" defaultValue="Marcus Miller" className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-label-md font-bold text-on-surface-variant ml-1">Email Address</label>
                    <input type="email" defaultValue="marcus@freshconnect.ai" className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-label-md font-bold text-on-surface-variant ml-1">Contact Phone</label>
                    <input type="tel" defaultValue="+1 (555) 012-3456" className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-label-md font-bold text-on-surface-variant ml-1">Recovery PIN</label>
                    <div className="relative">
                      <input type="password" value="********" readOnly className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" />
                      <button className="absolute right-4 top-1/2 -translate-y-1/2 text-primary font-bold text-xs uppercase hover:underline">Change</button>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-outline-variant/30 flex justify-between items-center">
                  <p className="text-label-md text-on-surface-variant">Last account refresh: <span className="font-bold">2 hours ago</span></p>
                  <button className="bg-primary text-on-primary px-8 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 transition-all hover:brightness-110 active:scale-95">Save Changes</button>
                </div>
              </div>
            )}

            {activeTab === 'ai' && (
              <div className="space-y-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg">
                    <Cpu className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-title-lg font-bold">Predictive Engine Preferences</h3>
                    <p className="text-body-md text-on-surface-variant">Fine-tune how AI assists your supply chain</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {[
                    { title: 'Demand Sensitivity', desc: 'Higher values prioritize local event data over seasonal history.', val: 85, icon: Zap },
                    { title: 'Logistics Aggravation', desc: 'Determines how aggressively AI suggests route consolidating.', val: 40, icon: Globe },
                    { title: 'Stock Buffer Threshold', desc: 'Safety stock percentage relative to forecasted demand.', val: 15, icon: Database },
                  ].map(stat => (
                    <div key={stat.title} className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant/30 group">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                          <stat.icon className="w-5 h-5 text-primary" />
                          <h4 className="font-bold">{stat.title}</h4>
                        </div>
                        <span className="text-primary font-bold">{stat.val}%</span>
                      </div>
                      <p className="text-body-md text-on-surface-variant/70 mb-6">{stat.desc}</p>
                      <div className="relative h-2 bg-surface-container-high rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${stat.val}%` }} className="absolute h-full bg-primary"></motion.div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-6 bg-secondary text-white rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <CheckCircle2 className="w-8 h-8 text-primary-fixed-dim" />
                    <div>
                      <p className="font-bold">Model Version: v4.2-Pro</p>
                      <p className="text-sm opacity-70 italic">Trained on recent regional harvest data</p>
                    </div>
                  </div>
                  <button className="bg-white/10 hover:bg-white/20 px-6 py-2 rounded-xl text-sm font-bold transition-all">Upgrade Model</button>
                </div>
              </div>
            )}

            {activeTab === 'language' && (
              <div className="space-y-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg">
                    <Languages className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-title-lg font-bold">{currLang.langTab.title}</h3>
                    <p className="text-body-md text-on-surface-variant">{currLang.langTab.desc}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button 
                    onClick={() => setLanguage('en')}
                    className={cn(
                      "p-6 rounded-2xl border-2 transition-all flex items-center justify-between",
                      language === 'en' 
                        ? "border-primary bg-primary/5" 
                        : "border-outline-variant/30 hover:border-primary/50 bg-surface-container-low"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-2xl">🇺🇸</span>
                      <span className="font-bold">{currLang.langTab.english}</span>
                    </div>
                    {language === 'en' && <CheckCircle2 className="w-6 h-6 text-primary" />}
                  </button>

                  <button 
                    onClick={() => setLanguage('vi')}
                    className={cn(
                      "p-6 rounded-2xl border-2 transition-all flex items-center justify-between",
                      language === 'vi' 
                        ? "border-primary bg-primary/5" 
                        : "border-outline-variant/30 hover:border-primary/50 bg-surface-container-low"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-2xl">🇻🇳</span>
                      <span className="font-bold">{currLang.langTab.vietnamese}</span>
                    </div>
                    {language === 'vi' && <CheckCircle2 className="w-6 h-6 text-primary" />}
                  </button>
                </div>
              </div>
            )}

            {activeTab !== 'account' && activeTab !== 'ai' && activeTab !== 'language' && (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-20 h-20 rounded-full bg-surface-container-high flex items-center justify-center mb-6 text-on-surface-variant opacity-40">
                  <SettingsIcon className="w-10 h-10" />
                </div>
                <h3 className="text-headline-md font-bold mb-2">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Settings</h3>
                <p className="text-on-surface-variant max-w-xs">This configuration module is being prepared for your specific enterprise credentials.</p>
                <button className="mt-8 text-primary font-bold flex items-center gap-2 hover:underline">
                  Read documentation <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bento-card !p-6 flex items-center justify-between bg-surface-container-high/50 border border-transparent hover:border-primary/20 transition-all cursor-help group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-on-surface-variant group-hover:text-primary transition-colors duration-300">
                  <Fingerprint className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold">Biometric Access</h4>
                  <p className="text-xs text-on-surface-variant font-medium">Enabled on 2 devices</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-on-surface-variant" />
            </div>

            <div className="bento-card !p-6 flex items-center justify-between bg-surface-container-high/50 border border-transparent hover:border-tertiary/20 transition-all cursor-help group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-on-surface-variant group-hover:text-tertiary transition-colors duration-300">
                  <Cloud className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold">Sync Progress</h4>
                  <p className="text-xs text-on-surface-variant font-medium">Backup completed 4m ago</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-on-surface-variant" />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
