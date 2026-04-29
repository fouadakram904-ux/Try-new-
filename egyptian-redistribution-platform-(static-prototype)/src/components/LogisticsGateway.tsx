import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Truck, 
  Map as MapIcon, 
  Navigation, 
  Thermometer, 
  ShieldCheck, 
  Zap, 
  Activity, 
  Wifi, 
  Signal, 
  Box,
  MapPin,
  Clock,
  ArrowRight,
  RefreshCw,
  Search,
  Leaf,
  Wind
} from 'lucide-react';
import { cn } from '../lib/utils';

// Mock Fleet Data
const FLEET_UNITS = [
  { id: 'BL-101', driver: 'Ahmed M.', route: 'Nasr City → Sheikh Zayed', temp: 4.2, humidity: 62, status: 'Active', latency: '42ms', progress: 65 },
  { id: 'BL-204', driver: 'Sayed K.', route: 'Obour City → Maadi', temp: -17.8, humidity: 45, status: 'Active', latency: '28ms', progress: 30 },
  { id: 'BL-88', driver: 'Youssef H.', route: 'Alexandria Rd → Zamalek', temp: 3.9, humidity: 58, status: 'Delayed', latency: '120ms', progress: 85 },
  { id: 'BL-402', driver: 'Mahmoud A.', route: '10th Ramadan → Giza', temp: 12.1, humidity: 70, status: 'Active', latency: '35ms', progress: 10 },
];

export default function LogisticsGateway() {
  const [activeUnit, setActiveUnit] = useState(FLEET_UNITS[0]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const triggerRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1500);
  };

  return (
    <div className="space-y-12 pb-24">
      {/* Header Overview */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-10">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <Wind size={16} className="text-vibrant-500" />
            <span className="text-[11px] font-black text-vibrant-500 uppercase tracking-[0.4em]">Live Industrial-Fleet Node</span>
          </div>
          <h1 className="text-6xl font-display font-black text-white tracking-[-0.03em] leading-none">
            Logistics <span className="text-white/20 italic">Gateway</span>
          </h1>
        </div>

        <div className="flex items-center gap-6">
           <div className="glass-panel px-8 py-5 rounded-3xl flex items-center gap-10 border border-white/5">
              <div className="flex flex-col">
                 <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest leading-none mb-2 italic">Active Extractors</span>
                 <span className="text-2xl font-display font-black text-white italic tracking-tighter leading-none uppercase">42 Units</span>
              </div>
              <div className="w-[1px] h-10 bg-white/5" />
              <div className="flex flex-col">
                 <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest leading-none mb-2 italic">Cold-Chain Delta</span>
                 <span className="text-2xl font-display font-black text-vibrant-500 italic tracking-tighter leading-none uppercase">99.8%</span>
              </div>
           </div>
           
           <button 
             onClick={triggerRefresh}
             className="w-16 h-16 glass-card bg-vibrant-500 rounded-3xl flex items-center justify-center hover:shadow-[0_0_50px_rgba(112,224,0,0.3)] transition-all active:scale-90 group"
           >
              <RefreshCw size={24} className={cn("text-nature-950 transition-transform duration-700", isRefreshing && "animate-spin")} />
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-10 h-[800px]">
        {/* Left Side: Fleet List */}
        <div className="xl:col-span-1 glass-card p-10 rounded-[56px] flex flex-col h-full border border-white/[0.05]">
           <div className="mb-10">
              <h3 className="text-[11px] font-black text-white/20 uppercase tracking-[0.3em] mb-5 italic">Bio-Logistics Extractors</h3>
              <div className="relative group">
                 <Search className="absolute top-1/2 -translate-y-1/2 left-5 text-white/20 w-4 h-4" />
                 <input 
                   placeholder="Search Fleet Unit..." 
                   className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 pl-12 pr-6 text-[11px] font-black text-white placeholder:text-white/20 outline-none focus:border-vibrant-500/40 transition-all uppercase tracking-widest"
                 />
              </div>
           </div>

           <div className="flex-1 space-y-4 overflow-y-auto custom-scrollbar pr-2">
              {FLEET_UNITS.map((unit) => (
                <button
                  key={unit.id}
                  onClick={() => setActiveUnit(unit)}
                  className={cn(
                    "w-full p-6 rounded-[32px] border transition-all text-left group/unit relative overflow-hidden backdrop-blur-md",
                    activeUnit.id === unit.id 
                      ? "bg-vibrant-500/[0.08] border-vibrant-500/20 shadow-2xl" 
                      : "bg-white/[0.01] border-white/[0.03] hover:bg-white/[0.04] hover:border-white/10"
                  )}
                >
                   {activeUnit.id === unit.id && (
                     <div className="absolute top-0 right-0 p-3">
                        <Activity size={14} className="text-vibrant-500 animate-pulse" />
                     </div>
                   )}
                   <div className="flex items-center gap-4 mb-4">
                      <div className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center transition-all",
                        activeUnit.id === unit.id ? "bg-vibrant-500 text-nature-950" : "bg-white/5 text-white/20"
                      )}>
                         <Truck size={22} />
                      </div>
                      <div className="overflow-hidden">
                         <p className="text-sm font-black text-white leading-none mb-1.5 group-hover/unit:text-vibrant-500 transition-colors uppercase tracking-tight">{unit.id}</p>
                         <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] italic truncate">{unit.driver}</p>
                      </div>
                   </div>
                   <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 px-3 py-1 bg-white/5 text-nature-100 rounded-full border border-white/5 group-hover/unit:bg-vibrant-500/10 group-hover/unit:border-vibrant-500/20 transition-all">
                         <Thermometer size={12} className="text-vibrant-500" />
                         <span className="text-[10px] font-black italic">{unit.temp}°C</span>
                      </div>
                      <span className={cn(
                        "text-[10px] font-black uppercase tracking-[0.2em] italic",
                        unit.status === 'Active' ? "text-vibrant-500" : "text-amber-500"
                      )}>{unit.status}</span>
                   </div>
                </button>
              ))}
           </div>

           <div className="mt-10 pt-10 border-t border-white/5">
              <div className="bg-nature-800/40 border border-white/5 rounded-[40px] p-8 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                    <ShieldCheck size={80} className="text-vibrant-500" />
                 </div>
                 <h4 className="text-[11px] font-black text-white uppercase tracking-[0.3em] mb-3 italic leading-none">Environmental Compliance</h4>
                 <p className="text-[10px] font-medium text-white/30 uppercase tracking-[0.15em] leading-relaxed mb-6">
                   All Bio-Units are currently within strict ±0.5°C thermal variance. Extractions Locked.
                 </p>
                 <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                    <div className="h-full w-[99.8%] bg-vibrant-500 shadow-[0_0_20px_rgba(112,224,0,0.4)]" />
                 </div>
              </div>
           </div>
        </div>

        {/* Center: Live Map Rendering & IoT Data */}
        <div className="xl:col-span-3 space-y-10 flex flex-col h-full">
           {/* Visual Map Mockup */}
           <div className="flex-1 glass-card rounded-[64px] relative overflow-hidden border border-white/[0.05] bg-nature-950/40 p-12 shadow-inner">
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
              
              <div className="relative z-10 flex flex-col h-full">
                 <div className="flex items-center justify-between mb-12">
                    <div className="flex items-center gap-10">
                       <div className="flex flex-col">
                          <span className="text-[11px] font-black text-white/20 uppercase tracking-[0.3em] mb-2 italic leading-none">Bio-Track Target</span>
                          <span className="text-3xl font-display font-black text-white italic tracking-tighter leading-none uppercase">{activeUnit.id}</span>
                       </div>
                       <div className="w-[1px] h-12 bg-white/10" />
                       <div className="flex flex-col">
                          <span className="text-[11px] font-black text-white/20 uppercase tracking-[0.3em] mb-2 italic leading-none">Signal Latency</span>
                          <div className="flex items-center gap-3">
                             <Signal className="text-vibrant-500" size={16} />
                             <span className="text-base font-black text-white italic tracking-tighter leading-none uppercase">Synced: {activeUnit.latency}</span>
                          </div>
                       </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                       <button className="px-8 py-3 glass-panel rounded-2xl text-[10px] font-black text-white/40 uppercase tracking-widest hover:text-vibrant-500 transition-all border border-white/5">Extractor View</button>
                       <button className="px-8 py-3 bg-white/[0.03] border border-white/10 rounded-2xl text-[10px] font-black text-white uppercase tracking-widest hover:bg-white/10 transition-all">Manual Override</button>
                    </div>
                 </div>

                 {/* Center Visual representing the tracking */}
                 <div className="flex-1 flex items-center justify-center relative">
                    <div className="absolute w-[600px] h-[600px] border border-white/[0.01] rounded-full" />
                    <div className="absolute w-[450px] h-[450px] border border-white/[0.015] rounded-full" />
                    <div className="absolute w-[300px] h-[300px] border border-white/[0.02] rounded-full" />
                    
                    <motion.div 
                      key={activeUnit.id}
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="relative z-20 w-96 h-96 glass-card bg-vibrant-500/[0.03] rounded-[80px] border border-vibrant-500/10 shadow-[0_0_150px_rgba(112,224,0,0.05)] p-12 flex flex-col justify-center items-center text-center backdrop-blur-3xl"
                    >
                       <div className="w-20 h-20 bg-vibrant-500/10 rounded-[32px] flex items-center justify-center mb-8 border border-vibrant-500/20 shadow-2xl">
                          <Navigation className="text-vibrant-500 animate-pulse" size={36} />
                       </div>
                       <p className="text-[11px] font-black text-vibrant-500 uppercase tracking-[0.6em] mb-4 leading-none italic">In Transit</p>
                       <h3 className="text-xl font-display font-black text-white italic leading-tight mb-6 uppercase tracking-tight">{activeUnit.route}</h3>
                       
                       <div className="w-full bg-white/5 h-2.5 rounded-full overflow-hidden border border-white/5 mb-4">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${activeUnit.progress}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="h-full bg-vibrant-500 shadow-[0_0_20px_rgba(112,224,0,0.6)]" 
                          />
                       </div>
                       <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] font-mono">{activeUnit.progress}% MISSION PROGRESS</p>
                    </motion.div>

                    {/* Animated Pulsing Rings */}
                    <motion.div 
                      animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0, 0.1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute w-[500px] h-[500px] border border-vibrant-500/10 rounded-full"
                    />
                 </div>

                 {/* Bottom Overlay: IoT Data Loggers */}
                 <div className="grid grid-cols-4 gap-8">
                    {[
                      { icon: Thermometer, label: 'Core Temp', value: `${activeUnit.temp}°C`, color: 'text-vibrant-500', desc: 'Secure' },
                      { icon: Wind, label: 'Bio-Sync', value: `${activeUnit.humidity}%`, color: 'text-vibrant-500', desc: 'Optimal' },
                      { icon: Wifi, label: 'Data Stream', value: '428 KB/s', color: 'text-white', desc: 'Encrypted' },
                      { icon: ShieldCheck, label: 'Escrow', value: 'LOCKED', color: 'text-vibrant-500', desc: 'Validated' },
                    ].map((item, idx) => (
                      <div key={idx} className="glass-panel p-6 rounded-[32px] border border-white/[0.03] group hover:bg-white/[0.05] transition-all hover:-translate-y-1">
                         <div className="flex items-center gap-4 mb-3">
                            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/30 group-hover:text-vibrant-500 transition-colors border border-white/5">
                               <item.icon size={18} />
                            </div>
                            <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] italic">{item.label}</span>
                         </div>
                         <div className="flex items-baseline gap-3">
                             <span className={cn("text-2xl font-display font-black tracking-tighter italic leading-none uppercase", item.color)}>{item.value}</span>
                             <span className="text-[9px] font-bold text-white/10 uppercase tracking-widest">{item.desc}</span>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>
           </div>

           {/* Logistics Status & Map Pins Interface */}
           <div className="h-56 glass-card rounded-[56px] border border-white/[0.05] p-10 flex items-center gap-12 overflow-hidden relative shadow-2xl">
              <div className="flex-1 flex items-center gap-12 relative z-10">
                 <div className="flex flex-col">
                    <span className="text-[11px] font-black text-white/20 uppercase tracking-[0.3em] mb-4 italic">Origin Terminal</span>
                    <div className="flex items-center gap-5">
                       <div className="w-16 h-16 bg-white/[0.03] rounded-3xl flex items-center justify-center border border-white/10">
                          <MapPin className="text-white/20" size={28} />
                       </div>
                       <div>
                          <p className="text-base font-black text-white uppercase italic tracking-tighter leading-none mb-1.5">Industrial Zone, Suez</p>
                          <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em]">Alpha Terminal Node</p>
                       </div>
                    </div>
                 </div>
                 
                 <div className="flex-1 flex items-center gap-6">
                    <div className="flex-1 h-[1px] bg-white/5 relative">
                       <motion.div 
                         animate={{ left: "100%" }}
                         transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                         className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-vibrant-500 rounded-full shadow-[0_0_20px_rgba(112,224,0,1)]"
                       />
                    </div>
                    <div className="w-14 h-14 glass-panel border border-vibrant-500/40 rounded-full flex items-center justify-center shadow-2xl">
                       <Navigation className="text-vibrant-500 scale-x-[-1] animate-pulse" size={24} />
                    </div>
                    <div className="flex-1 h-[1px] bg-white/5" />
                 </div>

                 <div className="flex flex-col items-end">
                    <span className="text-[11px] font-black text-white/20 uppercase tracking-[0.3em] mb-4 italic text-right">Destination Hub</span>
                    <div className="flex items-center gap-5 text-right">
                       <div>
                          <p className="text-base font-black text-white uppercase italic tracking-tighter leading-none mb-1.5">Cairo East Hub</p>
                          <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em]">Distribution Omega</p>
                       </div>
                       <div className="w-16 h-16 bg-vibrant-500/10 rounded-3xl flex items-center justify-center border border-vibrant-500/20">
                          <Box className="text-vibrant-500" size={28} />
                       </div>
                    </div>
                 </div>
              </div>
              
              <div className="w-64 flex flex-col justify-center items-end border-l border-white/10 pl-12 relative z-10">
                 <div className="text-right">
                    <div className="flex items-center gap-3 justify-end mb-2">
                       <Clock size={14} className="text-white/20" />
                       <span className="text-[11px] font-black text-white/20 uppercase tracking-[0.3em] italic leading-none">Arrival Delta</span>
                    </div>
                    <p className="text-4xl font-display font-black text-white italic tracking-tighter leading-none mb-6">42 MINS</p>
                    <button className="flex items-center gap-3 px-8 py-3 bg-vibrant-500 text-nature-950 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] shadow-2xl shadow-vibrant-500/30 hover:-translate-y-1 active:translate-y-0 transition-all italic">
                       Release Escrow
                    </button>
                 </div>
              </div>

              {/* Background Glow */}
              <div className="absolute right-0 bottom-0 w-80 h-80 bg-vibrant-500/5 rounded-full blur-[100px] -mr-40 -mb-40" />
           </div>
        </div>
      </div>
    </div>
  );
}

