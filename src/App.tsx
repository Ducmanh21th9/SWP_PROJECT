import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Suppliers from './pages/Suppliers';
import Logistics from './pages/Logistics';
import AIInsights from './pages/AIInsights';
import Finance from './pages/Finance';
import Inventory from './pages/Inventory';
import Customers from './pages/Customers';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import Notifications from './pages/Notifications';
import AIActivity from './pages/AIActivity';
import HelpCenter from './pages/HelpCenter';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp, HelpCircle } from 'lucide-react';

// Help Center placeholder (no longer used for /help but kept for reference or other pages)
const Placeholder = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-12 bg-surface-container-low rounded-[2.5rem] border-2 border-dashed border-outline-variant/30">
    <div className="w-24 h-24 rounded-full bg-primary-container/20 flex items-center justify-center mb-8">
      <HelpCircle className="w-12 h-12 text-primary" />
    </div>
    <div className="flex flex-col items-center gap-4 max-w-lg w-full">
      <h2 className="text-display-sm font-black tracking-tighter text-on-surface">{title}</h2>
      <p className="text-slate-500 text-lg leading-relaxed font-medium">
        Our documentation and support systems are being synchronized with the latest platform update. Access will be restored shortly.
      </p>
    </div>
  </div>
);

export default function App() {
  const location = useLocation();

  return (
    <Layout>
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          <Routes location={location}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/logistics" element={<Logistics />} />
            <Route path="/suppliers" element={<Suppliers />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/finance" element={<Finance />} />
            <Route path="/ai-insights" element={<AIInsights />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/neural-link" element={<AIActivity />} />
            <Route path="/help" element={<HelpCenter />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}
