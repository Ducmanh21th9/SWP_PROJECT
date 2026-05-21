/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  Truck, 
  Users, 
  BrainCircuit, 
  Wallet, 
  Settings, 
  HelpCircle,
  Plus,
  Bell,
  Search,
  LogOut,
  Sparkles,
  Leaf
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/lib/LanguageContext';

interface SidebarItemProps {
  to: string;
  icon: React.ElementType;
  label: string;
}

function SidebarItem({ to, icon: Icon, label }: SidebarItemProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
          isActive 
            ? "bg-primary-container text-on-primary-container font-bold shadow-sm" 
            : "text-secondary hover:bg-surface-container-highest"
        )
      }
    >
      <Icon className={cn("w-5 h-5 transition-transform group-active:scale-95")} />
      <span className="text-body-md">{label}</span>
    </NavLink>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const { language } = useLanguage();

  const t = {
    en: {
      subtitle: "Supply Chain AI",
      dashboard: "Dashboard",
      inventory: "Inventory",
      logistics: "Logistics",
      suppliers: "Suppliers",
      customers: "Customers",
      finance: "Finance",
      aiInsights: "AI Insights",
      settings: "Settings",
      help: "Help Center",
      logout: "Logout",
      newOrder: "New Order",
      searchPlaceholder: "Search inventory, routes, or invoices...",
      adminAccess: "Admin access"
    },
    vi: {
      subtitle: "AI Chuỗi cung ứng",
      dashboard: "Bảng điều khiển",
      inventory: "Kho hàng",
      logistics: "Vận tải",
      suppliers: "Nhà cung cấp",
      customers: "Khách hàng",
      finance: "Tài chính",
      aiInsights: "Phân tích AI",
      settings: "Cài đặt",
      help: "Trung tâm trợ giúp",
      logout: "Đăng xuất",
      newOrder: "Đơn hàng mới",
      searchPlaceholder: "Tìm kiếm kho, tuyến đường, hoặc hóa đơn...",
      adminAccess: "Quyền quản trị viên"
    }
  };

  const currLang = t[language];

  return (
    <div className="flex min-h-screen bg-surface">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 hidden h-screen w-64 flex-col gap-sm border-r border-outline-variant/30 bg-surface-container-lowest p-md shadow-sm z-50 md:flex">
        <div className="mb-xl flex items-center gap-3 px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-container text-on-primary-container shadow-sm">
            <Leaf className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-headline-md font-bold text-primary leading-tight">FreshConnect</h1>
            <p className="text-[10px] font-bold uppercase tracking-widest text-secondary opacity-70">{currLang.subtitle}</p>
          </div>
        </div>

        <nav className="flex flex-1 flex-col gap-2">
          <SidebarItem to="/" icon={LayoutDashboard} label={currLang.dashboard} />
          <SidebarItem to="/inventory" icon={Package} label={currLang.inventory} />
          <SidebarItem to="/logistics" icon={Truck} label={currLang.logistics} />
          <SidebarItem to="/suppliers" icon={Users} label={currLang.suppliers} />
          <SidebarItem to="/customers" icon={Users} label={currLang.customers} />
          <SidebarItem to="/finance" icon={Wallet} label={currLang.finance} />
          <SidebarItem to="/ai-insights" icon={BrainCircuit} label={currLang.aiInsights} />
          
          <div className="mt-auto flex flex-col gap-2 pt-md border-t border-outline-variant/30">
            <SidebarItem to="/settings" icon={Settings} label={currLang.settings} />
            <SidebarItem to="/help" icon={HelpCircle} label={currLang.help} />
            
            <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-error hover:bg-error-container/20 transition-all duration-200">
              <LogOut className="w-5 h-5" />
              <span className="text-body-md">{currLang.logout}</span>
            </button>
          </div>
        </nav>

        <div className="mt-4">
          <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-bold text-on-primary shadow-lg shadow-primary/20 transition-all active:scale-95 hover:bg-primary/90">
            <Plus className="w-5 h-5" />
            <span>{currLang.newOrder}</span>
          </button>
        </div>
      </aside>

      {/* Header & Main Content */}
      <div className="flex flex-1 flex-col md:ml-64">
        <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-outline-variant/30 bg-surface/80 px-md backdrop-blur-md">
          <div className="flex flex-1 items-center max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-on-surface-variant" />
              <input
                type="text"
                placeholder={currLang.searchPlaceholder}
                className="w-full rounded-full border-none bg-surface-container-low py-2 pl-10 pr-4 text-body-md focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-on-surface-variant/50"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/notifications" className="relative rounded-full p-2 text-on-surface-variant hover:bg-surface-container transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-error"></span>
            </Link>
            <Link to="/neural-link" className="rounded-full p-2 text-primary hover:bg-surface-container transition-colors">
              <Sparkles className="h-5 w-5" />
            </Link>
            
            <div className="h-8 w-[1px] bg-outline-variant mx-1 hidden sm:block"></div>
            
            <Link to="/profile" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="text-right hidden sm:block">
                <p className="text-label-md font-bold leading-none">Chef Marcus</p>
                <p className="text-[10px] text-on-surface-variant">{currLang.adminAccess}</p>
              </div>
              <img
                src="https://images.unsplash.com/photo-1577214459173-9c8651f5756b?auto=format&fit=crop&q=80&w=100"
                alt="Profile"
                className="h-10 w-10 rounded-full border-2 border-primary-container object-cover"
              />
            </Link>
          </div>
        </header>

        <main className="flex-1 overflow-x-hidden p-6 md:p-10">
          {children}
        </main>
      </div>
    </div>
  );
}
