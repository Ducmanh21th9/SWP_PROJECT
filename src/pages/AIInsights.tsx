import { 
  BrainCircuit, 
  TrendingUp, 
  ArrowDownRight, 
  ArrowUpRight, 
  Target, 
  Zap, 
  BarChart3, 
  PieChart as PieIcon,
  MessageSquare,
  Send,
  Download,
  RefreshCw,
  AlertTriangle,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/i18n';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Cell, 
  LineChart, 
  Line, 
  AreaChart, 
  Area,
  PieChart,
  Pie,
  CartesianGrid
} from 'recharts';

const forecastData = [
  { name: 'W1', value: 120 },
  { name: 'W2', value: 180 },
  { name: 'W3', value: 320 },
  { name: 'W4', value: 240 },
  { name: 'W5', value: 410 },
  { name: 'W6', value: 380 },
  { name: 'W7', value: 290 },
];

const sentimentData = [
  { name: 'Positive', value: 82 },
  { name: 'Rest', value: 18 },
];

export default function AIInsights() {
  const { language } = useLanguage();
  const isVi = language === 'vi';

  return (
    <div className="space-y-8 pb-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <div className="flex items-center gap-2 text-primary mb-2">
            <Zap className="w-5 h-5" />
            <span className="text-label-md font-bold uppercase tracking-widest">{isVi ? 'Thông minh Dự đoán' : 'Predictive Intelligence'}</span>
          </div>
          <h2 className="text-headline-lg font-bold text-on-surface">{isVi ? 'Phân tích AI & Dự báo Nhu cầu' : 'AI Insights & Demand Forecasting'}</h2>
        </div>
        <div className="flex gap-4">
          <button className="bg-surface-container-highest px-6 py-3 rounded-xl font-bold text-on-surface-variant flex items-center gap-3 transition-all hover:bg-surface-container active:scale-95">
            <Download className="w-5 h-5" /> {isVi ? 'Xuất Báo cáo' : 'Export Report'}
          </button>
          <button className="bg-primary text-on-primary px-8 py-3 rounded-xl font-bold flex items-center gap-3 shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 active:scale-95">
            <RefreshCw className="w-5 h-5" /> {isVi ? 'Chạy Mô hình' : 'Run Model'}
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Demand Forecast */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:col-span-8 bento-card flex flex-col min-h-[450px]"
        >
          <div className="flex justify-between items-center mb-8">
            <div>
              <span className="text-[10px] font-bold text-primary bg-primary/10 px-3 py-1 rounded-full uppercase tracking-wider">{isVi ? 'Dự báo 30 ngày' : '30-Day Outlook'}</span>
              <h3 className="text-title-lg font-bold mt-2">{isVi ? 'Dự báo Nhu cầu' : 'Demand Forecast'}</h3>
            </div>
            <div className="flex bg-surface-container-low rounded-xl p-1">
              <button className="p-2 bg-white shadow-sm rounded-lg"><BarChart3 className="w-4 h-4 text-primary" /></button>
              <button className="p-2 text-on-surface-variant hover:text-primary transition-colors"><BarChart3 className="w-4 h-4" /></button>
            </div>
          </div>
          
          <div className="flex-1 relative mb-8">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={forecastData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#006e2f" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#006e2f" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" hide />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                  labelStyle={{ display: 'none' }}
                />
                <Area type="monotone" dataKey="value" stroke="#006e2f" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
              <TrendingUp className="w-48 h-48" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-outline-variant/30">
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">{isVi ? 'Độ chính xác' : 'Confidence'}</p>
              <p className="text-headline-md font-bold text-primary">94.2%</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">{isVi ? 'Sai số' : 'Variance'}</p>
              <p className="text-headline-md font-bold text-secondary">± 3.1%</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">{isVi ? 'Độ ổn định AI' : 'AI Stability'}</p>
              <p className="text-headline-md font-bold text-primary">{isVi ? 'Cao' : 'High'}</p>
            </div>
          </div>
        </motion.div>

        {/* Cost Optimization */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="md:col-span-4 bento-card !bg-secondary text-white flex flex-col"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-primary-container text-on-primary-container rounded-lg">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-title-lg font-bold">{isVi ? 'Tối ưu Chi phí' : 'Cost Optimization'}</h3>
          </div>
          
          <div className="flex-1 space-y-6">
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-label-md font-medium text-white/60 uppercase tracking-widest mb-2">{isVi ? 'Tiết kiệm tiềm năng mỗi tháng' : 'Potential Monthly Savings'}</p>
              <p className="text-[48px] font-bold leading-none text-primary-fixed-dim">$12,450</p>
            </div>
            
            <div className="space-y-4">
              {(isVi ? [
                'Hợp nhất 3 tuyến khu vực để tiết kiệm $4.2k chi phí nhiên liệu.',
                'Đổi 2 nhà cung cấp cho rau diếp theo mùa; ROI +15%.'
              ] : [
                'Consolidate 3 regional routes to save $4.2k in fuel costs.',
                'Switch 2 suppliers for seasonal lettuce; ROI +15%.'
              ]).map((tip, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="mt-1 w-5 h-5 rounded-full bg-primary-container/20 flex items-center justify-center text-primary-container shrink-0">
                    <CheckCircle2 className="w-3 h-3" />
                  </div>
                  <p className="text-body-md text-white/90 leading-relaxed font-medium">{tip}</p>
                </div>
              ))}
            </div>
          </div>
          
          <button className="mt-8 bg-primary-fixed-dim text-on-primary-fixed font-bold py-4 rounded-xl transition-transform active:scale-95 hover:brightness-110">
            {isVi ? 'Xem Đề xuất' : 'Review Recommendations'}
          </button>
        </motion.div>

        {/* Sentiment Trends */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="md:col-span-4 bento-card"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-title-lg font-bold">{isVi ? 'Xu hướng Cảm xúc' : 'Sentiment Trends'}</h3>
            <BarChart3 className="w-6 h-6 text-primary" />
          </div>
          
          <div className="h-48 relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sentimentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  <Cell fill="#006e2f" stroke="none" />
                  <Cell fill="#edeeef" stroke="none" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-headline-md font-bold">82%</p>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{isVi ? 'Tích cực' : 'Positive'}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-4 mt-8">
            <div className="flex justify-between items-center bg-surface-container-low p-4 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span className="text-body-md font-medium">{isVi ? 'Đánh giá Độ tươi' : 'Freshness Rating'}</span>
              </div>
              <span className="font-bold">4.9/5.0</span>
            </div>
            <div className="flex justify-between items-center bg-surface-container-low p-4 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-secondary"></div>
                <span className="text-body-md font-medium">{isVi ? 'Tốc độ Dịch vụ' : 'Service Speed'}</span>
              </div>
              <span className="font-bold">4.2/5.0</span>
            </div>
          </div>
        </motion.div>

        {/* Smart Reordering */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="md:col-span-4 bento-card flex flex-col"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-title-lg font-bold">{isVi ? 'Đặt hàng Thông minh' : 'Smart Reordering'}</h3>
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <RefreshCw className="w-4 h-4" />
            </div>
          </div>
          
          <div className="space-y-4 flex-1">
            {[
              { name: 'Organic Tomatoes', status: 'Critical Low', val: '+200kg', sub: 'Suggested', img: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=100' },
              { name: 'Baby Spinach', status: 'Optimal', val: '+50kg', sub: 'Buffer stock', img: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=100' },
            ].map((item, i) => (
              <div key={i} className="group p-4 bg-surface-container-low rounded-2xl flex items-center justify-between hover:bg-white hover:shadow-md transition-all cursor-pointer border border-transparent hover:border-primary/20">
                <div className="flex items-center gap-4">
                  <img src={item.img} alt={item.name} className="w-12 h-12 rounded-xl object-cover" />
                  <div>
                    <p className="font-bold">{item.name}</p>
                    <p className={cn("text-[10px] font-bold", item.status === 'Critical Low' ? 'text-error' : 'text-secondary')}>{isVi && item.status === 'Critical Low' ? 'Thiếu Nghiêm trọng' : isVi && item.status === 'Optimal' ? 'Tối ưu' : item.status}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-primary">{item.val}</p>
                  <p className="text-[10px] font-medium text-on-surface-variant/60">{isVi && item.sub === 'Suggested' ? 'Đề xuất' : isVi && item.sub === 'Buffer stock' ? 'Tồn kho dự phòng' : item.sub}</p>
                </div>
              </div>
            ))}
          </div>
          
          <button className="mt-8 bg-secondary text-white font-bold py-4 rounded-xl transition-all hover:bg-secondary/90 active:scale-95">
            {isVi ? 'Phê duyệt Tất cả Đơn hàng' : 'Approve All Orders'}
          </button>
        </motion.div>

        {/* AI Strategy Assistant */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="md:col-span-4 bento-card bg-gradient-to-br from-white to-surface-container-low border border-primary/20 flex flex-col relative overflow-hidden"
        >
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
          
          <div className="flex items-center gap-4 mb-6 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <h3 className="text-title-lg font-bold">{isVi ? 'Trợ lý Chiến lược AI' : 'AI Strategy Assistant'}</h3>
          </div>
          
          <div className="flex-1 bg-surface-container-low/50 rounded-2xl p-6 text-body-lg text-on-surface-variant italic mb-6 border border-outline-variant/30 relative z-10">
            {isVi ? '"Độ tươi khu vực Tây Bắc dự kiến giảm do đợt nắng nóng 2 ngày. Bạn có muốn điều chỉnh thông số làm lạnh vận chuyển không?"' : '"Freshness in the NW region is predicted to dip due to a 2-day heatwave. Would you like me to adjust transport cooling parameters?"'}
          </div>
          
          <div className="relative z-10">
            <input 
              type="text" 
              placeholder={isVi ? 'Hỏi về chuỗi cung ứng của bạn...' : 'Ask about your supply chain...'}
              className="w-full bg-white border border-outline-variant/50 rounded-2xl py-4 pl-6 pr-14 text-body-md focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all shadow-sm" 
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center transition-all hover:brightness-110 active:scale-90">
              <Send className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
