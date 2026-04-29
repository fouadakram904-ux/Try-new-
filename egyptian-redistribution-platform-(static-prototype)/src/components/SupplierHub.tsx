import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Package, 
  Upload, 
  Search, 
  Clock, 
  Thermometer, 
  Box, 
  Plus, 
  Scan,
  CheckCircle2,
  AlertCircle,
  FileText,
  BarChart3,
  Dna,
  Leaf
} from 'lucide-react';
import { Product } from '../types';
import { getTimeRemaining, cn } from '../lib/utils';

interface SupplierHubProps {
  products: Product[];
  onAddProduct: (product: Product) => void;
}

export default function SupplierHub({ products, onAddProduct }: SupplierHubProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'critical' | 'sold'>('all');

  const criticalProducts = products.filter(p => {
    const hoursRemaining = (new Date(p.expiryDate).getTime() - Date.now()) / (1000 * 60 * 60);
    return hoursRemaining < 48;
  });

  const displayProducts = activeTab === 'all' ? products : activeTab === 'critical' ? criticalProducts : [];

  const handleUploadClick = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
    }, 3000);
  };

  return (
    <div className="space-y-12 pb-24">
      {/* Dynamic Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
        <div>
           <div className="flex items-center gap-3 mb-3">
            <Leaf size={16} className="text-vibrant-500" />
            <span className="text-[11px] font-black text-vibrant-500 uppercase tracking-[0.4em]">Suez Industrial Supply Interface</span>
          </div>
          <h1 className="text-6xl font-display font-black text-white tracking-tighter leading-none">
            Supplier <span className="text-white/30 italic">Terminal</span>
          </h1>
        </div>

        <div className="flex items-center gap-6">
           {/* Digitization Portal */}
           <button 
             onClick={handleUploadClick}
             disabled={isScanning}
             className="group relative px-10 py-5 bg-vibrant-500 rounded-[28px] overflow-hidden hover:shadow-[0_20px_50px_rgba(112,224,0,0.2)] transition-all active:scale-95 flex items-center gap-4 border border-vibrant-500"
           >
              <div className="absolute inset-y-0 left-0 w-0 bg-white/20 group-hover:w-full transition-all duration-1000 pointer-events-none" />
              <div className="relative flex items-center gap-4">
                 {isScanning ? <Dna className="animate-spin text-nature-950" size={22} /> : <Upload className="text-nature-950" size={22} />}
                 <span className="text-sm font-black text-nature-950 uppercase tracking-widest italic">
                   {isScanning ? 'Digitizing Logistics Assets...' : 'Digitize Expiry Batch'}
                 </span>
              </div>
           </button>
           
           <button className="w-16 h-16 glass-card rounded-[28px] flex items-center justify-center hover:bg-white/10 transition-all border border-white/10 group">
              <Plus className="text-white group-hover:text-vibrant-500 transition-colors" size={24} />
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
        {/* Statistics Overview Row */}
        <div className="xl:col-span-12 grid grid-cols-1 md:grid-cols-4 gap-6">
           {[
             { label: 'Active Floating Tons', value: '42.8', unit: 'MT', icon: Package, color: 'text-vibrant-500' },
             { label: 'Capital at Risk', value: '1.2M', unit: 'EGP', icon: AlertCircle, color: 'text-rose-500' },
             { label: 'Recovers (24h)', value: '840k', unit: 'EGP', icon: BarChart3, color: 'text-vibrant-500' },
             { label: 'Fleet Latency', value: '42', unit: 'ms', icon: FileText, color: 'text-white/40' },
           ].map((stat, i) => (
             <div key={i} className="glass-card p-10 rounded-[40px] border border-white/5 group hover:bg-white/[0.06] transition-all">
                <div className="flex items-center justify-between mb-6">
                   <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center bg-white/5", stat.color)}>
                      <stat.icon size={22} />
                   </div>
                   <div className="w-2 h-2 rounded-full bg-vibrant-500/20" />
                </div>
                <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] mb-2 italic">{stat.label}</p>
                <div className="flex items-baseline gap-2">
                   <span className="text-3xl font-display font-black text-white tracking-tighter">{stat.value}</span>
                   <span className="text-xs font-bold text-white/20 uppercase italic">{stat.unit}</span>
                </div>
             </div>
           ))}
        </div>

        {/* Quick Filters sidebar */}
        <div className="xl:col-span-3 space-y-8">
           <div className="glass-card p-10 rounded-[48px] border border-white/5 min-h-[500px]">
              <h3 className="text-[11px] font-black text-white/10 uppercase tracking-[0.3em] mb-10 italic">Inventory Segmentation</h3>
              <div className="space-y-4">
                 {[
                   { id: 'all', label: 'Asset Feed', count: products.length, icon: Box },
                   { id: 'critical', label: 'Near-Expiry Pool', count: criticalProducts.length, icon: Clock, color: 'text-rose-500' },
                   { id: 'sold', label: 'Settled Contracts', count: 184, icon: CheckCircle2 },
                 ].map((tab) => (
                   <button
                     key={tab.id}
                     onClick={() => setActiveTab(tab.id as any)}
                     className={cn(
                       "w-full flex items-center justify-between p-5 rounded-3xl transition-all border group/tab",
                       activeTab === tab.id 
                         ? "bg-white/5 border-white/10 shadow-xl" 
                         : "bg-transparent border-transparent text-white/30 hover:text-white"
                     )}
                   >
                     <div className="flex items-center gap-4">
                        <tab.icon size={20} className={cn("transition-colors", activeTab === tab.id ? "text-vibrant-500" : "text-white/20 group-hover/tab:text-vibrant-500")} />
                        <span className="text-xs font-bold uppercase tracking-tight">{tab.label}</span>
                     </div>
                     <span className="text-xs font-black p-2 bg-white/5 rounded-lg min-w-[30px]">{tab.count}</span>
                   </button>
                 ))}
              </div>

              <div className="mt-16 p-8 rounded-[36px] bg-vibrant-500/5 border border-vibrant-500/10 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <AlertCircle size={40} className="text-vibrant-500" />
                 </div>
                 <div className="flex items-center gap-3 mb-5">
                    <div className="w-1.5 h-1.5 bg-vibrant-500 rounded-full" />
                    <span className="text-[10px] font-black text-vibrant-500 uppercase tracking-widest italic">Optimization Directive</span>
                 </div>
                 <p className="text-[11px] font-bold text-white/50 leading-relaxed uppercase tracking-wider italic">
                   Current market volatility suggests a 4.2% price floor adjustment for Batch #SUEZ-99 to catalyze HORECA procurement.
                 </p>
              </div>
           </div>
        </div>

        {/* Floating Inventory Table */}
        <div className="xl:col-span-9 glass-card rounded-[56px] overflow-hidden border border-white/5 shadow-2xl relative">
          <div className="p-10 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
             <div className="flex items-center gap-6">
                <div className="w-1.5 h-16 bg-vibrant-500 rounded-full shadow-[0_0_20px_rgba(112,224,0,0.3)]" />
                <div>
                   <h2 className="text-3xl font-display font-black text-white tracking-tighter italic leading-none uppercase">Kinetic Asset Ledger</h2>
                   <p className="text-[11px] font-bold text-white/30 uppercase tracking-[0.4em] mt-3 italic">Live Suez-Cairo redistribution stream</p>
                </div>
             </div>
             
             <div className="flex items-center gap-6">
                <div className="glass-panel px-6 py-4 rounded-2xl flex items-center gap-4">
                   <Search size={16} className="text-white/20" />
                   <input 
                     placeholder="Search Asset ID..." 
                     className="bg-transparent border-none outline-none text-xs text-white placeholder:text-white/10 font-bold w-48 uppercase tracking-widest"
                   />
                </div>
             </div>
          </div>

          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/[0.02]">
                  <th className="px-12 py-8 text-[10px] font-black text-white/10 uppercase tracking-[0.3em] italic">Product Identity</th>
                  <th className="px-12 py-8 text-[10px] font-black text-white/10 uppercase tracking-[0.3em] italic">Batch Lifecycle</th>
                  <th className="px-12 py-8 text-[10px] font-black text-white/10 uppercase tracking-[0.3em] italic">Compliance</th>
                  <th className="px-12 py-8 text-[10px] font-black text-white/10 uppercase tracking-[0.3em] italic">Value Decay</th>
                  <th className="px-12 py-8 text-[10px] font-black text-white/10 uppercase tracking-[0.3em] italic text-right">Settlement Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.03]">
                {displayProducts.map((product) => {
                  const hoursTotal = (new Date(product.expiryDate).getTime() - new Date(product.productionDate).getTime()) / (1000 * 60 * 60);
                  const hoursSpent = (Date.now() - new Date(product.productionDate).getTime()) / (1000 * 60 * 60);
                  const progress = Math.min(100, Math.max(0, (hoursSpent / hoursTotal) * 100));
                  const hoursLeft = (new Date(product.expiryDate).getTime() - Date.now()) / (1000 * 60 * 60);

                  return (
                    <tr key={product.id} className="group hover:bg-white/[0.04] transition-all cursor-default text-white/60 hover:text-white">
                      <td className="px-12 py-10">
                        <div className="flex items-center gap-6">
                          <div className="relative w-20 h-20 rounded-[32px] overflow-hidden border border-white/5 group-hover:border-vibrant-500/30 transition-all duration-700">
                            <img 
                              src={product.imageUrl} 
                              alt={product.name} 
                              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" 
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-nature-950/40 group-hover:opacity-0 transition-opacity" />
                          </div>
                          <div>
                            <p className="text-base font-black text-white uppercase tracking-tighter group-hover:text-vibrant-500 transition-colors">{product.name}</p>
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] mt-2 italic text-white/20">{product.category}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-12 py-10">
                         <div className="space-y-2">
                            <p className="text-base font-black leading-none whitespace-nowrap">{product.quantity} {product.unit}</p>
                            <div className="flex items-center gap-2">
                               <div className="w-1 h-1 rounded-full bg-vibrant-500" />
                               <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest italic">Node: Giza Port</p>
                            </div>
                         </div>
                      </td>
                      <td className="px-12 py-10">
                         <div className="flex items-center gap-3 px-4 py-2 bg-vibrant-500/5 text-vibrant-500 border border-vibrant-500/10 rounded-2xl w-fit">
                            <Thermometer size={14} strokeWidth={3} />
                            <span className="text-[11px] font-black tracking-tighter uppercase italic">{product.tempRequirement}°C Target</span>
                         </div>
                      </td>
                      <td className="px-12 py-10">
                        <div className="w-56 space-y-4">
                           <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest leading-none">
                              <span className={cn(hoursLeft < 48 ? "text-rose-500 animate-pulse" : "text-vibrant-500")}>
                                {getTimeRemaining(product.expiryDate)} LEFT
                              </span>
                              <span className="text-white/20 italic">{Math.round(100 - progress)}% Vitality</span>
                           </div>
                           <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${100 - progress}%` }}
                                className={cn(
                                  "h-full rounded-full transition-all duration-1000",
                                  hoursLeft < 48 ? "bg-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.4)]" : "bg-vibrant-500 shadow-[0_0_15px_rgba(112,224,0,0.3)]"
                                )}
                              />
                           </div>
                        </div>
                      </td>
                      <td className="px-12 py-10">
                        <div className="flex flex-col items-end">
                          <p className="text-2xl font-display font-black italic tracking-tighter leading-none mb-2 uppercase text-white">EGP {product.currentPrice.toFixed(0)}</p>
                          <p className="text-[11px] font-bold text-white/10 line-through uppercase tracking-widest italic">MSPR EGP {product.originalPrice.toFixed(0)}</p>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="p-10 bg-nature-950/40 border-t border-white/5 flex items-center justify-between">
             <div className="flex items-center gap-10">
                <div className="flex items-center gap-3">
                   <div className="w-2.5 h-2.5 rounded-full bg-vibrant-500 shadow-[0_0_10px_rgba(112,224,0,0.5)]" />
                   <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] italic">Standard Protocol</span>
                </div>
                <div className="flex items-center gap-3">
                   <div className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]" />
                   <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] italic">Expediting Required</span>
                </div>
             </div>
             <div className="flex gap-4">
                <button className="px-8 py-3 glass-panel text-[11px] font-black text-white/40 uppercase tracking-widest rounded-2xl hover:text-white transition-colors border border-white/5 hover:border-white/20 italic">Generate NFSA Compliance Audit</button>
                <button className="px-8 py-3 bg-white/5 border border-white/10 text-[11px] font-black text-white uppercase tracking-widest rounded-2xl hover:bg-white/10 transition-all italic">Export Asset Ledger</button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
