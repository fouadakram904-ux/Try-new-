import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Users, 
  Leaf, 
  Droplets, 
  ArrowUpRight, 
  Timer, 
  ShoppingBag,
  Zap,
  Sprout,
  Activity
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';

const overviewData = [
  { time: '0h', price: 100, demand: 20 },
  { time: '12h', price: 95, demand: 25 },
  { time: '24h', price: 88, demand: 35 },
  { time: '36h', price: 75, demand: 55 },
  { time: '48h', price: 60, demand: 85 },
  { time: '60h', price: 40, demand: 95 },
  { time: '72h', price: 20, demand: 98 },
];

const impactData = [
  { name: 'Nasr City', value: 45 },
  { name: 'Zamalek', value: 30 },
  { name: 'Maadi', value: 25 },
  { name: '6th Oct', value: 60 },
  { name: 'Alex Rd', value: 40 },
];

interface StatCardProps {
  title: string;
  value: string;
  trend: string;
  icon: React.ElementType;
  color: string;
  delay: number;
}

function StatCard({ title, value, trend, icon: Icon, color, delay }: StatCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      className="glass-card p-10 rounded-[56px] relative overflow-hidden group hover:bg-white/[0.05] transition-all border border-white/[0.05]"
    >
      <div className={`absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity`}>
        <Icon size={100} className={color} />
      </div>
      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-6">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-white/5 border border-white/10 ${color}`}>
            <Icon size={24} />
          </div>
          <span className="text-[11px] font-black text-white/40 uppercase tracking-[0.3em] leading-none italic">{title}</span>
        </div>
        <h3 className="text-4xl font-display font-black text-luxury-100 tracking-tighter mb-6 uppercase italic">{value}</h3>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-[10px] font-black text-vibrant-500 px-3 py-1 bg-vibrant-500/10 rounded-full border border-vibrant-500/10 uppercase italic">
            <ArrowUpRight size={10} />
            <span>{trend}</span>
          </div>
          <span className="text-[10px] font-bold text-white/10 uppercase tracking-widest italic">Growth Index</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function GlobalOverview() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="space-y-12 pb-24">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <Sprout size={16} className="text-vibrant-500" />
            <span className="text-[11px] font-black text-vibrant-500 uppercase tracking-[0.4em]">Ecosystem Health Ledger</span>
          </div>
          <h1 className="text-6xl font-display font-black text-white tracking-tighter leading-none">
            Global <span className="text-white/30 italic">Metrics</span>
          </h1>
        </div>
        <div className="glass-card px-8 py-5 rounded-3xl flex items-center gap-10 border border-white/5">
           <div className="flex flex-col">
              <span className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-2 leading-none italic">Asset Reserve Pool</span>
              <span className="text-2xl font-display font-black text-white tracking-tighter leading-none uppercase">EGP 1.28M</span>
           </div>
           <div className="w-[1px] h-10 bg-white/5" />
           <button className="flex items-center gap-3 text-vibrant-500 hover:text-white transition-colors group">
              <Zap size={18} fill="currentColor" className="opacity-50 group-hover:opacity-100 transition-opacity" />
              <span className="text-[11px] font-black uppercase tracking-widest leading-none">Verified Audit</span>
           </button>
        </div>
      </div>

      {/* Hero Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-10">
        <StatCard 
          title="Liquidity Recovered" 
          value="EGP 428.2K" 
          trend="+22.4%" 
          icon={TrendingUp} 
          color="text-vibrant-500"
          delay={0.1}
        />
        <StatCard 
          title="Industrial COGS" 
          value="EGP 156.4K" 
          trend="+18.7%" 
          icon={ShoppingBag} 
          color="text-vibrant-500"
          delay={0.2}
        />
        <StatCard 
          title="Bio-Shield Yield" 
          value="12.4 ML" 
          trend="+5.2%" 
          icon={Droplets} 
          color="text-vibrant-500"
          delay={0.3}
        />
        <StatCard 
          title="Emissions Avoided" 
          value="8.2 T" 
          trend="+12.4%" 
          icon={Leaf} 
          color="text-vibrant-500"
          delay={0.4}
        />
      </div>

      {/* Analytics Core */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
        {/* Dynamic Pricing Bourse */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="xl:col-span-2 glass-card p-12 rounded-[64px] border border-white/[0.05] shadow-[0_40px_100px_rgba(0,0,0,0.5)]"
        >
          <div className="flex items-center justify-between mb-12">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Timer size={16} className="text-vibrant-500" />
                <h3 className="text-[11px] font-black text-white/20 uppercase tracking-[0.3em]">Lifecycle Value Optimization</h3>
              </div>
              <h2 className="text-4xl font-display font-black text-white tracking-tighter italic leading-none uppercase">Industrial Bourse</h2>
            </div>
            <div className="flex items-center gap-6">
               <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-vibrant-500 shadow-[0_0_10px_rgba(112,224,0,0.5)]" />
                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest italic">Asset Velocity</span>
               </div>
               <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest italic">Market Floor</span>
               </div>
            </div>
          </div>

          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={overviewData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#eab308" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#eab308" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="time" stroke="rgba(255,255,255,0.1)" fontSize={10} fontWeight={900} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#050505', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px', backdropFilter: 'blur(20px)' }}
                  itemStyle={{ fontSize: '10px', fontStyle: 'italic', fontWeight: 900, textTransform: 'uppercase', color: '#eab308' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="price" 
                  stroke="#eab308" 
                  strokeWidth={6} 
                  fillOpacity={1} 
                  fill="url(#colorPrice)" 
                  animationDuration={2500}
                />
                <Area 
                  type="monotone" 
                  dataKey="demand" 
                  stroke="#ffffff" 
                  strokeWidth={2} 
                  strokeDasharray="10 10" 
                  fill="transparent" 
                  opacity={0.05}
                  animationDuration={3000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-12 flex items-center justify-between border-t border-white/5 pt-10">
             <div className="flex items-center gap-12">
                <div className="flex flex-col">
                   <span className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-2 italic">Extraction Rate</span>
                   <span className="text-2xl font-display font-black text-white tracking-tighter leading-none uppercase">98.4%</span>
                </div>
                <div className="flex flex-col">
                   <span className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-2 italic">Value Flux</span>
                   <span className="text-2xl font-display font-black text-vibrant-500 tracking-tighter leading-none uppercase italic">-1.2%/hr</span>
                </div>
             </div>
             <button className="bg-vibrant-500 text-luxury-950 font-black px-10 py-4 rounded-2xl text-[11px] uppercase tracking-[0.3em] hover:bg-white transition-all shadow-xl shadow-vibrant-500/20 italic">
                Calibrate Engine
             </button>
          </div>
        </motion.div>

        {/* Region Impact */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card p-12 rounded-[64px] flex flex-col border border-white/[0.05]"
        >
          <div className="mb-12">
            <h3 className="text-[11px] font-black text-white/20 uppercase tracking-[0.3em] mb-3 italic leading-none">Geospatial Influence</h3>
            <h2 className="text-4xl font-display font-black text-white tracking-tighter leading-none uppercase italic">Distribution</h2>
          </div>

          <div className="flex-1 min-h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={impactData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} stroke="rgba(255,255,255,0.2)" fontSize={10} fontWeight={900} />
                <YAxis hide />
                <Bar dataKey="value" radius={[20, 20, 20, 20]}>
                  {impactData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#eab308' : 'rgba(255,255,255,0.02)'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-12 space-y-5">
             <div className="flex items-center justify-between p-6 bg-white/[0.02] rounded-3xl border border-white/5 hover:bg-white/[0.04] transition-all">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-xl bg-vibrant-500 flex items-center justify-center text-luxury-950 font-black text-xs italic">#1</div>
                   <span className="text-sm font-black text-white uppercase tracking-tighter italic">Cairo Central Hive</span>
                </div>
                <span className="text-sm font-black text-vibrant-500 tracking-tighter italic leading-none">62,800KG</span>
             </div>
             <div className="flex items-center justify-between p-6 bg-white/[0.01] rounded-3xl border border-white/[0.03] opacity-60">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/30 font-black text-xs italic">#2</div>
                   <span className="text-sm font-black text-white/30 uppercase tracking-tighter italic">Alexandria Rd Terminal</span>
                </div>
                <span className="text-sm font-black text-white/20 tracking-tighter italic leading-none">41,200KG</span>
             </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
