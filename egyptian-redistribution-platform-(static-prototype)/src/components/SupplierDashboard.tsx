import React from 'react';
import { motion } from 'motion/react';
import { Package, Database, Plus, ArrowUpRight, Clock, ShieldCheck, CheckCircle2, TrendingUp, AlertTriangle, Droplets, Leaf } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MOCK_PRODUCTS } from '../constants';
import { formatCurrency, getTimeRemaining, cn } from '../lib/utils';
import { Product } from '../types';

const chartData = [
  { name: 'Sat', saved: 42000 },
  { name: 'Sun', saved: 38000 },
  { name: 'Mon', saved: 51000 },
  { name: 'Tue', saved: 46000 },
  { name: 'Wed', saved: 62000 },
  { name: 'Thu', saved: 78000 },
  { name: 'Fri', saved: 59000 },
];

interface SupplierDashboardProps {
  searchQuery?: string;
  products: Product[];
  onAddProduct: (product: Product) => void;
  lang?: 'en' | 'ar';
}

export default function SupplierDashboard({ searchQuery = '', products, onAddProduct, lang = 'en' }: SupplierDashboardProps) {
  const isRtl = lang === 'ar';
  const [showSuccess, setShowSuccess] = React.useState(false);

  const filteredProducts = products.filter(p => {
    return p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
           p.category.toLowerCase().includes(searchQuery.toLowerCase());
  }).slice(0, 10);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Financial Salvage Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-nature-950 p-6 rounded-[32px] border border-white/5 shadow-2xl relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <TrendingUp className="w-24 h-24 text-vibrant-500" />
          </div>
          <p className="text-[10px] font-black text-vibrant-500 uppercase tracking-widest mb-2 italic">
            {isRtl ? 'رأس المال المسترد (ج.م)' : 'Capital Salvaged (EGP)'}
          </p>
          <h3 className="text-4xl font-black text-white tracking-tighter">782.4K EGP</h3>
          <div className="mt-4 flex items-center gap-2 text-vibrant-500 text-xs font-bold">
            <ArrowUpRight className="w-4 h-4" />
            <span>{isRtl ? '+١٥٪ عن الشهر الماضي' : '+15% from last month'}</span>
          </div>
        </motion.div>

        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white p-6 rounded-[32px] border border-nature-200 shadow-xl relative overflow-hidden group text-nature-950"
        >
          <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest mb-2 italic">
            {isRtl ? 'غذاء موفر للمصريين' : 'Food Saved for Egyptians'}
          </p>
          <h3 className="text-4xl font-black tracking-tighter">24.5 <span className="text-lg text-nature-400">TONS</span></h3>
          <div className="mt-4 flex items-center gap-2 text-tech-500 text-xs font-bold">
            <CheckCircle2 className="w-4 h-4" />
            <span>{isRtl ? 'بما يعادل ٥٠ ألف وجبة' : 'Equiv. to 50k meals'}</span>
          </div>
        </motion.div>

        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white p-6 rounded-[32px] border border-nature-200 shadow-xl relative overflow-hidden group text-nature-950"
        >
          <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest mb-2 italic">
             {isRtl ? 'توفير البصمة المائية' : 'Water Footprint Saved'}
          </p>
          <h3 className="text-4xl font-black text-tech-500 tracking-tighter">12.2 <span className="text-lg text-nature-400">ML</span></h3>
          <div className="mt-4 flex items-center gap-2 text-tech-400 text-xs font-bold">
            <Droplets className="w-4 h-4" />
            <span>{isRtl ? 'توفير مياه النيل' : 'Nile Water Preservation'}</span>
          </div>
        </motion.div>

        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white p-6 rounded-[32px] border border-nature-200 shadow-xl relative overflow-hidden group text-nature-950"
        >
          <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest mb-2 italic">
            {isRtl ? 'تقليل الكربون' : 'CO2 Reduction'}
          </p>
          <h3 className="text-4xl font-black text-rose-600 tracking-tighter">8.4 <span className="text-lg text-nature-400">T</span></h3>
          <div className="mt-4 flex items-center gap-2 text-rose-400 text-xs font-bold">
            <Leaf className="w-4 h-4" />
            <span>{isRtl ? 'تأثير زراعي مستدام' : 'Agri-Impact ESG'}</span>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Analytics Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[32px] border border-nature-200 shadow-xl flex flex-col min-h-[450px]">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-xl font-black text-nature-950 uppercase tracking-tight">
                {isRtl ? 'اتجاه استرداد رأس المال' : 'Financial Salvage Trend'}
              </h2>
              <p className="text-xs text-nature-400 font-medium uppercase tracking-widest mt-1">
                {isRtl ? 'الاسترداد اليومي من خلال التصفية الديناميكية' : 'Daily recovery through dynamic liquidation'}
              </p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 text-[10px] font-black bg-nature-100 text-nature-900 rounded-xl uppercase tracking-widest">7D</button>
              <button className="px-4 py-2 text-[10px] font-black text-nature-400 hover:bg-nature-50 rounded-xl uppercase tracking-widest">30D</button>
            </div>
          </div>
          <div className="w-full h-[300px] min-h-[300px] relative text-nature-950">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: '#94a3b8' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: '#94a3b8' }} tickFormatter={(val) => `${val/1000}k EGP`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#081c15', border: 'none', borderRadius: '16px', color: '#fff', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ color: '#70e000', fontWeight: 900 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="saved" 
                  stroke="#70e000" 
                  strokeWidth={4} 
                  dot={{ r: 6, fill: '#70e000', strokeWidth: 2, stroke: '#fff' }} 
                  activeDot={{ r: 8, strokeWidth: 0, fill: '#70e000' }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* System Connectors */}
        <div className="space-y-6 text-nature-950">
          <div className="bg-white p-8 rounded-[32px] border border-nature-200 shadow-xl">
             <h2 className="text-xl font-black uppercase tracking-tight mb-6">
               {isRtl ? 'ربط الأنظمة' : 'ERP Connectors'}
             </h2>
             <div className="space-y-4">
                <div className="p-4 bg-nature-50 rounded-2xl border border-nature-100 flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-tech-500 rounded-xl flex items-center justify-center text-white">
                         <Database className="w-5 h-5" />
                      </div>
                      <div>
                         <p className="text-xs font-black text-nature-900 uppercase">SAP S/4HANA</p>
                         <p className="text-[10px] text-nature-400 font-bold uppercase tracking-widest">Live Sync</p>
                      </div>
                   </div>
                   <div className="w-2 h-2 rounded-full bg-vibrant-500 animate-pulse" />
                </div>
                <div className="p-4 bg-nature-50 rounded-2xl border border-nature-100 flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-nature-950 rounded-xl flex items-center justify-center text-white">
                         <Plus className="w-5 h-5" />
                      </div>
                      <div>
                         <p className="text-xs font-black text-nature-900 uppercase">Juhayna ERP 2.0</p>
                         <p className="text-[10px] text-nature-400 font-bold uppercase tracking-widest">Connected</p>
                      </div>
                   </div>
                </div>
             </div>
          </div>

          <div className="bg-nature-700 p-8 rounded-[32px] text-white shadow-xl shadow-nature-700/20 relative overflow-hidden">
             <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-16 -mb-16" />
             <h3 className="text-xl font-black uppercase tracking-tight mb-2">
               {isRtl ? 'دفع للمخزون' : 'Manual Push'}
             </h3>
             <p className="text-xs text-white/70 leading-relaxed mb-6 font-bold uppercase tracking-widest">
               {isRtl ? 'إرسال المنتجات اليدوية للبورصة' : 'Manually send items to the live bourse'}
             </p>
             <button className="w-full bg-vibrant-500 text-nature-950 font-black py-4 rounded-2xl shadow-lg hover:bg-white transition-all uppercase tracking-widest text-xs">
                {isRtl ? 'فتح منصة الرفع' : 'Open Upload Portal'}
             </button>
          </div>
        </div>
      </div>

      {/* Inventory Feed */}
      <div className="bg-white rounded-[40px] border border-nature-200 shadow-2xl overflow-hidden text-nature-950">
        <div className="p-8 border-b border-nature-50 flex items-center justify-between bg-nature-50/30">
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tight">
              {isRtl ? 'خلاصة المخزون العائم' : 'Floating Inventory Feed'}
            </h2>
            <p className="text-xs text-nature-400 font-bold uppercase tracking-[0.2em] mt-1">
              {isRtl ? 'المخزون المتوفر في القاهرة الكبرى والإسكندرية' : 'Live stock across Cairo & Alexandria'}
            </p>
          </div>
          <div className="flex items-center gap-3 px-4 py-2 bg-nature-50 text-nature-700 rounded-full border border-nature-100">
            <div className="w-2 h-2 bg-vibrant-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-black uppercase tracking-widest">{isRtl ? 'مباشر' : 'Live'}</span>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-nature-50/50">
                <th className="px-8 py-5 text-[10px] font-black text-nature-400 uppercase tracking-widest">{isRtl ? 'المنتج' : 'Product'}</th>
                <th className="px-8 py-5 text-[10px] font-black text-nature-400 uppercase tracking-widest">{isRtl ? 'القيمة الأصلية' : 'Original Value'}</th>
                <th className="px-8 py-5 text-[10px] font-black text-nature-400 uppercase tracking-widest">{isRtl ? 'ساعة انتهاء الصلاحية' : 'Decay Clock'}</th>
                <th className="px-8 py-5 text-[10px] font-black text-nature-400 uppercase tracking-widest">{isRtl ? 'الخصم الحالي' : 'Current Salvage'}</th>
                <th className="px-8 py-5 text-[10px] font-black text-nature-400 uppercase tracking-widest">{isRtl ? 'الموقع' : 'Location'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-nature-100">
              {filteredProducts.map((product, idx) => (
                <tr key={product.id} className="hover:bg-nature-50/50 transition-all group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-nature-50 flex items-center justify-center border border-nature-100 group-hover:scale-110 transition-transform duration-500">
                        <Package className="w-6 h-6 text-nature-400" />
                      </div>
                      <div>
                        <p className="text-sm font-black uppercase">{product.name}</p>
                        <p className="text-[10px] text-nature-400 font-bold uppercase tracking-widest mt-1">{product.category} • {product.quantity} {product.unit}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <p className="text-sm font-black">EGP {product.originalPrice.toFixed(0)}</p>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-600 rounded-full border border-amber-100 w-fit">
                      <Clock className="w-3 h-3" />
                      <span className="text-[10px] font-black uppercase tracking-widest">{getTimeRemaining(product.expiryDate)}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-1 bg-vibrant-500 text-nature-950 rounded-lg text-[10px] font-black uppercase tracking-tighter">-{product.discountPercentage}%</span>
                      <p className="text-sm font-black text-nature-600">EGP {product.currentPrice.toFixed(0)}</p>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                     <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest">
                       {idx % 2 === 0 ? '6th Oct, Giza' : 'Obour City'}
                     </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
