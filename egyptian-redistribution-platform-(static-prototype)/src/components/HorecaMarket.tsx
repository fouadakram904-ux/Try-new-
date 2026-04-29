import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingCart, 
  Search, 
  Filter, 
  ArrowDownRight, 
  Clock, 
  ShieldCheck, 
  ChevronRight, 
  X,
  Zap,
  Info,
  Calendar,
  Thermometer,
  Sprout,
  Leaf,
  Cpu
} from 'lucide-react';
import { Product } from '../types';
import { getTimeRemaining, cn } from '../lib/utils';

interface HorecaMarketProps {
  searchQuery: string;
  products: Product[];
}

export default function HorecaMarket({ searchQuery, products }: HorecaMarketProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isEscrowProcessing, setIsEscrowProcessing] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const categories = ['All', 'Dairy', 'Poultry', 'Meat', 'Vegetables', 'Fruits'];

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handlePurchase = (product: Product) => {
    setSelectedProduct(product);
  };

  const executeSafePay = () => {
    setIsEscrowProcessing(true);
    setTimeout(() => {
      setIsEscrowProcessing(false);
      setShowConfirmation(true);
      setTimeout(() => {
        setShowConfirmation(false);
        setSelectedProduct(null);
      }, 4000);
    }, 2000);
  };

  return (
    <div className="space-y-12 pb-24">
      {/* Search and Category Optimization */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-10">
        <div>
           <div className="flex items-center gap-3 mb-3">
            <Leaf size={16} className="text-vibrant-500" />
            <span className="text-[11px] font-black text-vibrant-500 uppercase tracking-[0.4em]">B2B Industrial Liquidation Pool</span>
          </div>
          <h1 className="text-6xl font-display font-black text-white tracking-tighter leading-none">
            Market <span className="text-white/30 italic">Bourse</span>
          </h1>
        </div>

        <div className="flex items-center gap-4 overflow-x-auto pb-4 xl:pb-0 custom-scrollbar">
           <div className="flex bg-white/[0.03] p-2 rounded-[32px] border border-white/10 backdrop-blur-md">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "px-8 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all whitespace-nowrap",
                    selectedCategory === cat 
                      ? "bg-vibrant-500 text-nature-950 shadow-2xl shadow-vibrant-500/20" 
                      : "text-white/30 hover:text-white"
                  )}
                >
                  {cat}
                </button>
              ))}
           </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-10">
        {filteredProducts.map((product) => (
          <motion.div 
            layout
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="group relative glass-card rounded-[48px] overflow-hidden border border-white/[0.05] hover:border-vibrant-500/40 transition-all duration-700 shadow-2xl"
          >
            {/* Discount Badge */}
            <div className="absolute top-8 right-8 z-20">
               <div className="px-5 py-2 bg-vibrant-500 text-nature-950 font-black text-[12px] rounded-full shadow-2xl flex items-center gap-2 uppercase italic">
                  <ArrowDownRight size={14} />
                  <span>-{product.discountPercentage}%</span>
               </div>
            </div>

            {/* Product Image Stage */}
            <div className="relative h-72 overflow-hidden">
               <img 
                 src={product.imageUrl} 
                 alt={product.name} 
                 className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" 
                 referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-nature-950 via-nature-950/20 to-transparent" />
               
               <div className="absolute bottom-8 left-10">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-vibrant-500 animate-pulse" />
                    <p className="text-[10px] font-black text-vibrant-500 uppercase tracking-[0.3em] leading-none">{product.category}</p>
                  </div>
                  <h3 className="text-2xl font-display font-black text-white italic tracking-tighter leading-none group-hover:text-vibrant-500 transition-colors uppercase">{product.name}</h3>
               </div>
            </div>

            {/* Price & Info Section */}
            <div className="p-10 space-y-8">
               <div className="flex items-end justify-between border-b border-white/5 pb-8">
                  <div>
                     <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest mb-2 italic">Settlement Value</p>
                     <div className="flex items-baseline gap-3">
                        <span className="text-3xl font-display font-black text-white tracking-tighter italic leading-none uppercase">EGP {product.currentPrice.toFixed(0)}</span>
                        <span className="text-sm font-bold text-white/10 line-through uppercase tracking-widest leading-none">{product.originalPrice.toFixed(0)}</span>
                     </div>
                  </div>
                  <div className="text-right">
                     <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest mb-2 italic">Available</p>
                     <span className="text-sm font-black text-vibrant-500 italic leading-none uppercase">{product.quantity} {product.unit}</span>
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center gap-3">
                     <Clock size={16} className="text-rose-500/50" />
                     <div className="flex flex-col">
                       <span className="text-[9px] font-black text-white/20 uppercase tracking-widest leading-none mb-1">Rot Clock</span>
                       <span className="text-[11px] font-black text-white uppercase tracking-tighter">{getTimeRemaining(product.expiryDate)} Remaining</span>
                     </div>
                  </div>
                  <div className="flex items-center gap-3 justify-end">
                     <div className="text-right">
                       <span className="text-[9px] font-black text-white/20 uppercase tracking-widest leading-none mb-1">C-Chain Req</span>
                       <span className="text-[11px] font-black text-white uppercase tracking-tighter italic">{product.tempRequirement}°C</span>
                     </div>
                     <Thermometer size={16} className="text-white/20" />
                  </div>
               </div>

               <button 
                 onClick={() => handlePurchase(product)}
                 className="w-full group/btn overflow-hidden relative"
               >
                  <div className="absolute inset-0 bg-vibrant-500 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500" />
                  <div className="relative py-5 border border-white/10 group-hover/btn:border-vibrant-500 rounded-[24px] flex items-center justify-center gap-4 transition-all overflow-hidden bg-white/[0.02]">
                    <span className="text-xs font-black text-white group-hover/btn:text-nature-950 uppercase tracking-widest italic transition-colors">Start Safe-Procure</span>
                    <ShoppingCart size={18} className="text-vibrant-500 group-hover/btn:text-nature-950 transition-colors" />
                  </div>
               </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Safe-Pay Checkout Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => !isEscrowProcessing && setSelectedProduct(null)}
               className="absolute inset-0 bg-nature-950/95 backdrop-blur-3xl"
            />
            <motion.div 
               initial={{ opacity: 0, scale: 0.95, y: 40 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.95, y: 40 }}
               className="relative w-full max-w-3xl glass-card rounded-[64px] overflow-hidden border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.8)]"
            >
               {/* Success Overlay */}
               <AnimatePresence>
                  {showConfirmation && (
                    <motion.div 
                       initial={{ opacity: 0 }}
                       animate={{ opacity: 1 }}
                       className="absolute inset-0 z-50 bg-vibrant-500 flex flex-col items-center justify-center text-nature-950 p-16 text-center"
                    >
                       <div className="w-28 h-28 bg-nature-950/10 rounded-full flex items-center justify-center mb-8 border border-nature-950/10">
                          <CheckCircle2 size={56} className="text-nature-950" />
                       </div>
                       <h2 className="text-5xl font-display font-black tracking-tighter uppercase mb-6 italic">Protocol Locked</h2>
                       <p className="text-base font-bold uppercase tracking-widest leading-relaxed opacity-80">Assets Secured. Cold-chain unit #EG-402 is preparing for immediate extraction from the supplier terminal.</p>
                    </motion.div>
                  )}
               </AnimatePresence>

               <div className="p-16">
                  <div className="flex items-center justify-between mb-12">
                     <div className="flex items-center gap-5">
                        <div className="w-14 h-14 bg-vibrant-500/10 rounded-3xl flex items-center justify-center border border-vibrant-500/20">
                           <ShieldCheck className="text-vibrant-500" size={28} />
                        </div>
                        <div>
                           <h3 className="text-2xl font-display font-black text-white tracking-tighter uppercase leading-none italic">Industrial Escrow Gateway</h3>
                           <p className="text-[11px] font-bold text-white/20 uppercase tracking-[0.3em] mt-2 italic">Standard Liquidation Protocol</p>
                        </div>
                     </div>
                     {!isEscrowProcessing && (
                       <button onClick={() => setSelectedProduct(null)} className="w-14 h-14 rounded-3xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all border border-white/5 group">
                          <X size={24} className="text-white/20 group-hover:text-white" />
                       </button>
                     )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
                     <div className="rounded-[40px] border border-white/5 overflow-hidden group">
                        <img src={selectedProduct.imageUrl} className="w-full h-56 object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" alt="Checkout item" referrerPolicy="no-referrer" />
                        <div className="p-12 bg-luxury-800/60">
                           <div className="flex items-center gap-4 mb-4">
                              <Cpu size={16} className="text-vibrant-500" />
                              <span className="text-[11px] font-black text-white/30 uppercase tracking-widest italic tracking-[0.3em]">Institutional Grade | {selectedProduct.category}</span>
                           </div>
                           <h4 className="text-4xl font-display font-black text-white italic tracking-tight uppercase leading-none">{selectedProduct.name}</h4>
                        </div>
                     </div>

                     <div className="space-y-10">
                        <div className="space-y-6">
                           <div className="flex justify-between items-center text-[11px] font-black uppercase tracking-[0.3em] text-white/10 italic">
                              <span>Industrial Specs</span>
                              <div className="w-24 h-[1px] bg-white/5" />
                           </div>
                           <div className="grid grid-cols-1 gap-4">
                              <div className="flex items-center justify-between p-5 bg-white/[0.02] border border-white/5 rounded-2xl">
                                 <div className="flex items-center gap-4">
                                    <Calendar size={18} className="text-vibrant-500/50" />
                                    <span className="text-xs font-black text-white/40 uppercase tracking-widest">Born</span>
                                 </div>
                                 <span className="text-xs font-black text-white italic uppercase tracking-tighter">{new Date(selectedProduct.productionDate).toDateString()}</span>
                              </div>
                              <div className="flex items-center justify-between p-5 bg-white/[0.02] border border-white/5 rounded-2xl">
                                 <div className="flex items-center gap-4">
                                    <Thermometer size={18} className="text-vibrant-500/50" />
                                    <span className="text-xs font-black text-white/40 uppercase tracking-widest">Constant</span>
                                 </div>
                                 <span className="text-xs font-black text-vibrant-500 italic uppercase tracking-tighter">{selectedProduct.tempRequirement}°C Target</span>
                              </div>
                           </div>
                        </div>

                        <div className="p-10 bg-vibrant-500/[0.08] border border-vibrant-500/20 rounded-[40px] relative overflow-hidden group">
                           <div className="absolute top-0 right-0 p-8 opacity-5">
                              <Zap size={60} className="text-vibrant-500" />
                           </div>
                           <p className="text-[11px] font-black text-vibrant-500 uppercase tracking-[0.3em] mb-4 leading-none italic">Asset Settlement Value</p>
                           <div className="flex items-baseline gap-3">
                              <span className="text-5xl font-display font-black text-white tracking-tighter italic uppercase">EGP {selectedProduct.currentPrice.toFixed(0)}</span>
                              <span className="text-sm font-bold text-white/20 uppercase tracking-widest italic">Unit Price</span>
                           </div>
                        </div>
                     </div>
                  </div>

                   <button 
                    disabled={isEscrowProcessing}
                    onClick={executeSafePay}
                    className="w-full group relative py-8 bg-vibrant-500 rounded-[32px] overflow-hidden hover:shadow-[0_40px_120px_rgba(234,179,8,0.4)] transition-all flex items-center justify-center border border-vibrant-500 group-hover:scale-[1.02]"
                  >
                     {isEscrowProcessing && <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} className="absolute z-10"><Zap size={32} className="text-luxury-950" /></motion.div>}
                     <div className={cn("flex items-center gap-5 transition-all duration-700", isEscrowProcessing ? "opacity-0 scale-90" : "opacity-100 scale-100")}>
                        <ShieldCheck size={28} className="text-luxury-950" />
                        <span className="text-xl font-black text-luxury-950 uppercase tracking-[0.1em] italic">Lock Capital & Initialize Extraction</span>
                     </div>
                  </button>

                  <p className="mt-8 text-center text-[10px] font-bold text-white/10 uppercase tracking-[0.3em] italic">
                     FUNDS ARE SECURED IN NILE-TECH ESCROW POOL UNTIL LOGISTICS VERIFICATION
                  </p>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CheckCircle2(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}
