import React from 'react';
import { Truck, ShieldCheck, Map, ArrowRight, RefreshCw, AlertTriangle, CheckCircle2, MoreHorizontal, Package, HeartHandshake, Zap, Scale } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { MOCK_ORDERS } from '../constants';
import { formatCurrency, cn } from '../lib/utils';
import { AppView } from '../types';
import { motion } from 'motion/react';

const pieData = [
  { name: 'Dairy', value: 450 },
  { name: 'Poultry', value: 380 },
  { name: 'Meat', value: 320 },
  { name: 'Vegetables', value: 250 },
  { name: 'Fruits', value: 200 },
];

const COLORS = ['#3b82f6', '#70e000', '#f43f5e', '#2d6a4f', '#f97316'];

interface AdminDashboardProps {
  setActiveView: (view: AppView) => void;
  lang?: 'en' | 'ar';
}

export default function AdminDashboard({ setActiveView, lang = 'en' }: AdminDashboardProps) {
  const isRtl = lang === 'ar';
  
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Ops & Escrow Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-[32px] border border-nature-200 shadow-xl relative overflow-hidden group">
          <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest mb-1 italic">
            {isRtl ? 'تسليمات نشطة' : 'Active Deliveries'}
          </p>
          <div className="flex items-end justify-between">
            <h3 className="text-4xl font-black text-nature-950 tracking-tighter italic">42</h3>
            <Truck className="w-10 h-10 text-tech-500 opacity-20 group-hover:opacity-40 transition-opacity" />
          </div>
          <div className="mt-4 flex items-center gap-2 text-tech-500 text-[10px] font-black uppercase tracking-widest">
             <div className="w-2 h-2 bg-tech-500 rounded-full animate-pulse" />
             {isRtl ? 'تحديث لحظي' : 'Real-time Sync'}
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-[32px] border border-nature-200 shadow-xl relative overflow-hidden group">
          <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest mb-1 italic">
            {isRtl ? 'الضمان المحتجز (ج.م)' : 'Escrow Locked (EGP)'}
          </p>
          <div className="flex items-end justify-between">
            <h3 className="text-4xl font-black text-nature-500 tracking-tighter italic">842K EGP</h3>
            <ShieldCheck className="w-10 h-10 text-nature-500 opacity-20 group-hover:opacity-40 transition-opacity" />
          </div>
          <div className="mt-4 flex items-center gap-2 text-nature-500 text-[10px] font-black uppercase tracking-widest leading-none">
             {isRtl ? 'معالجة ف فورية' : 'Instant Settlement'}
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-[32px] border border-nature-200 shadow-xl relative overflow-hidden group">
          <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest mb-1 italic">
             {isRtl ? 'معدل الرفض' : 'Rejection Rate'}
          </p>
          <div className="flex items-end justify-between">
            <h3 className="text-4xl font-black text-rose-600 tracking-tighter italic">0.8%</h3>
            <AlertTriangle className="w-10 h-10 text-rose-500 opacity-20 group-hover:opacity-40 transition-opacity" />
          </div>
          <div className="mt-4 flex items-center gap-2 text-rose-600 text-[10px] font-black uppercase tracking-widest leading-none">
             {isRtl ? 'أقل من المتوسط' : 'Below Market Avg'}
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-[32px] border border-nature-200 shadow-xl relative overflow-hidden group">
          <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest mb-1 italic">
             {isRtl ? 'إعادة التدوير المباشرة' : 'Direct Recycling'}
          </p>
          <div className="flex items-end justify-between">
            <h3 className="text-4xl font-black text-vibrant-500 tracking-tighter italic">18%</h3>
            <RefreshCw className="w-10 h-10 text-vibrant-500 opacity-20 group-hover:opacity-40 transition-opacity" />
          </div>
          <div className="mt-4 flex items-center gap-2 text-vibrant-500 text-[10px] font-black uppercase tracking-widest leading-none">
             {isRtl ? 'تحويل لمصانع الأعلاف' : 'Rerouted to Feed'}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Logistics Hub Board */}
        <div className="lg:col-span-2 bg-white rounded-[40px] border border-nature-200 shadow-2xl overflow-hidden">
          <div className="p-8 border-b border-nature-50 flex items-center justify-between bg-nature-50/30">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-nature-950 rounded-[20px] flex items-center justify-center shadow-xl shadow-nature-950/10">
                <Map className="text-vibrant-500 w-7 h-7" />
              </div>
              <div>
                <h2 className="text-2xl font-black text-nature-950 uppercase tracking-tight">
                  {isRtl ? 'إشراف على وحوش الأسفلت' : 'Asphalt Monster Ops'}
                </h2>
                <p className="text-xs text-nature-400 font-bold uppercase tracking-[0.2em] mt-1 italic">
                  {isRtl ? 'تتبع فوري لمراكز التوزيع' : 'Real-time delivery node tracking'}
                </p>
              </div>
            </div>
            <button 
              onClick={() => setActiveView('logistics')}
              className="px-6 py-3 bg-nature-700 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-vibrant-500 hover:text-nature-950 transition-all shadow-lg"
            >
              {isRtl ? 'فتح الخرائط' : 'View Full Map'}
            </button>
          </div>
          
          <div className="p-8 space-y-4 max-h-[500px] overflow-y-auto custom-scrollbar">
            {MOCK_ORDERS.map((order) => (
              <div key={order.id} className="flex items-center gap-6 p-6 rounded-[28px] border border-nature-100 hover:border-vibrant-200 hover:bg-vibrant-50/10 transition-all group relative overflow-hidden">
                <div className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-500",
                  order.deliveryType.includes('Fleet') ? "bg-nature-500 text-white" : "bg-tech-500 text-white"
                )}>
                  <Truck className="w-7 h-7" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-black text-nature-950 uppercase italic tracking-tighter">Order #{order.id.toUpperCase()}</p>
                    <span className="text-[10px] font-black text-nature-300 uppercase tracking-widest">{order.deliveryType}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-nature-500 rounded-full"></div>
                      <p className="text-xs font-bold text-nature-600 uppercase">Supplier {order.supplierId.toUpperCase()}</p>
                    </div>
                    <ArrowRight className="w-3 h-3 text-nature-200" />
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-tech-400 rounded-full"></div>
                      <p className="text-xs font-bold text-nature-600 uppercase truncate">Buyer {order.buyerId.toUpperCase()}</p>
                    </div>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs font-black text-nature-950 uppercase tracking-tighter">{isRtl ? 'في الطريق' : 'In Transit'}</p>
                  <p className="text-[10px] text-vibrant-500 font-bold uppercase tracking-widest mt-1 italic">ETA: 14 mins</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Impact Distribution */}
        <div className="bg-white p-8 rounded-[40px] border border-nature-200 shadow-2xl flex flex-col min-h-[450px]">
          <div>
            <h2 className="text-2xl font-black text-nature-950 uppercase tracking-tight">
               {isRtl ? 'أثر منع الهدر' : 'Waste Prevented'}
            </h2>
            <p className="text-xs text-nature-400 font-black uppercase tracking-[0.2em] mt-1">
               {isRtl ? 'توزيع المخزون حسب الفئة' : 'Salvaged stock by category'}
            </p>
          </div>
          <div className="flex-1 w-full mt-6 h-[300px] min-h-[300px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="55%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} cornerRadius={8} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#081c15', border: 'none', borderRadius: '16px', color: '#fff', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontWeight: 900 }}
                />
                <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#081c15' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Escrow & Verification Hub */}
      <div className="bg-white rounded-[40px] border border-nature-200 shadow-2xl overflow-hidden">
        <div className="p-10 border-b border-nature-100 flex items-center justify-between bg-nature-50/30">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-vibrant-500 rounded-[20px] flex items-center justify-center shadow-xl shadow-vibrant-500/20">
              <ShieldCheck className="text-nature-950 w-8 h-8" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-nature-950 uppercase tracking-tight">
                {isRtl ? 'مركز الضمان وفحص الجودة' : 'Escrow & QA Center'}
              </h2>
              <p className="text-xs text-nature-400 font-bold uppercase tracking-[0.2em] mt-1">
                 {isRtl ? 'تأمين الصفقات ودورة حياة الضمان' : 'Securing transactions & escrow lifecycle'}
              </p>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-nature-50/50">
                <th className="px-10 py-6 text-[10px] font-black text-nature-400 uppercase tracking-[0.2em]">{isRtl ? 'تفاصيل الطلب' : 'Transaction Info'}</th>
                <th className="px-10 py-6 text-[10px] font-black text-nature-400 uppercase tracking-[0.2em]">{isRtl ? 'مبلغ الضمان' : 'Escrow Locked'}</th>
                <th className="px-10 py-6 text-[10px] font-black text-nature-400 uppercase tracking-[0.2em]">{isRtl ? 'تأكيد الشيف' : 'Chef Verification'}</th>
                <th className="px-10 py-6 text-[10px] font-black text-nature-400 uppercase tracking-[0.2em]">{isRtl ? 'إجراءات لوجستية' : 'Ops Actions'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-nature-100">
              {MOCK_ORDERS.map((order) => (
                <tr key={order.id} className="hover:bg-nature-50/50 transition-all group text-nature-950">
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-nature-100 flex items-center justify-center border border-nature-200 group-hover:scale-110 transition-transform duration-500 text-nature-700">
                        <Package className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-sm font-black uppercase italic tracking-tighter">Order #{order.id.toUpperCase()}</p>
                        <p className="text-[10px] text-nature-400 font-black uppercase tracking-widest mt-1">
                           {new Date(order.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <p className="text-lg font-black italic">EGP {order.totalAmount.toLocaleString()}</p>
                    <div className="flex items-center gap-1.5 mt-1">
                       <Zap className="w-3 h-3 text-vibrant-500" />
                       <span className="text-[10px] text-nature-500 font-black uppercase tracking-widest">{isRtl ? 'مؤمن' : 'Secured'}</span>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-3">
                        <div className="w-10 h-10 rounded-2xl bg-vibrant-500 border-4 border-white flex items-center justify-center shadow-lg">
                          <CheckCircle2 className="w-5 h-5 text-nature-950" />
                        </div>
                        <div className="w-10 h-10 rounded-2xl bg-nature-100 border-4 border-white flex items-center justify-center">
                          <ShieldCheck className="w-5 h-5 text-nature-300" />
                        </div>
                      </div>
                      <span className="text-xs font-black text-nature-400 uppercase tracking-widest">{isRtl ? 'في انتظار الفحص' : 'Pending Inspection'}</span>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-3">
                      <button className="px-4 py-2.5 bg-nature-950 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-vibrant-500 hover:text-nature-950 transition-all shadow-xl">
                        {isRtl ? 'تحرير الأموال' : 'Release'}
                      </button>
                      <button className="p-2.5 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-600 hover:text-white transition-all">
                        <RefreshCw className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CSR & Sustainability Loop */}
      <div className="bg-slate-950 rounded-[40px] p-12 text-white relative overflow-hidden border border-white/5">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] -mr-64 -mt-64"></div>
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-emerald-500/20 border border-emerald-500/30 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 text-emerald-400">
              <HeartHandshake className="w-4 h-4" />
              {isRtl ? 'بوابة المسؤولية المجتمعية' : 'CSR & Sustainability Loop'}
            </div>
            <h2 className="text-5xl font-black mb-6 tracking-tighter uppercase italic">{isRtl ? 'الاقتصاد الدائري للغذاء المصري' : 'The Egyptian Circular Food Loop'}</h2>
            <p className="text-slate-400 text-lg leading-relaxed font-medium">
               {isRtl 
                 ? 'عندما يفشل فحص الجودة المباشر، يقوم نظامنا آلياً بإعادة توجيه المنتجات إلى بنك الطعام المصري أو مصانع الأسمدة العضوية المعتمدة لضمان صفر هدر.'
                 : 'When direct quality verification fails, our network automatically reroutes goods to the Egyptian Food Bank or certified bio-fertilizer factories to ensure zero waste.'
               }
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 shrink-0">
            <div className="bg-white/5 p-8 rounded-[32px] border border-white/10 text-center min-w-[200px] backdrop-blur-xl">
              <p className="text-5xl font-black text-emerald-500 mb-2 tracking-tighter italic">92%</p>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">{isRtl ? 'نجاح إعادة التوجيه' : 'Loop Success'}</p>
            </div>
            <div className="bg-white/5 p-8 rounded-[32px] border border-white/10 text-center min-w-[200px] backdrop-blur-xl">
              <p className="text-5xl font-black text-blue-500 mb-2 tracking-tighter italic">480T</p>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">{isRtl ? 'سماد عضوي منتج' : 'Organic Feed Produced'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
