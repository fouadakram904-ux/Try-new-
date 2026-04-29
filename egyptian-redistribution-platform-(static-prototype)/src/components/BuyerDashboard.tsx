import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Filter, Clock, ShieldCheck, ArrowDown, Info, CheckCircle2, X, Wallet, Search } from 'lucide-react';
import { Product } from '../types';
import { formatCurrency, getTimeRemaining, cn } from '../lib/utils';

interface BuyerDashboardProps {
  searchQuery?: string;
  products: Product[];
  lang?: 'en' | 'ar';
}

export default function BuyerDashboard({ searchQuery = '', products, lang = 'en' }: BuyerDashboardProps) {
  const isRtl = lang === 'ar';
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showEscrowModal, setShowEscrowModal] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const categories = isRtl 
    ? ['الكل', 'Dairy', 'Poultry', 'Meat', 'Vegetables', 'Fruits']
    : ['All', 'Dairy', 'Poultry', 'Meat', 'Vegetables', 'Fruits'];

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'All' || selectedCategory === 'الكل' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).slice(0, 15);

  const handlePurchase = (product: Product) => {
    setSelectedProduct(product);
    setShowEscrowModal(true);
  };

  const confirmPurchase = () => {
    setShowEscrowModal(false);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 5000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header & Categories */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div>
          <h1 className="text-4xl font-black text-nature-950 uppercase tracking-tight">
            {isRtl ? 'بورصة المنتجات الحية' : 'Live Dynamic Bourse'}
          </h1>
          <p className="text-xs text-nature-400 font-bold uppercase tracking-[0.2em] mt-2">
            {isRtl ? 'تسعير ديناميكي للمخزون العائم في مصر' : 'Real-time salvage pricing for Egyptian inventory'}
          </p>
        </div>
        
        <div className="flex items-center gap-4 overflow-x-auto pb-4 lg:pb-0 scrollbar-hide">
          <div className="flex bg-white p-1.5 rounded-[20px] border border-nature-200 shadow-sm whitespace-nowrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all",
                  selectedCategory === cat 
                    ? "bg-nature-950 text-white shadow-xl shadow-nature-950/10" 
                    : "text-nature-500 hover:bg-nature-100"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Market Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {filteredProducts.map((product, idx) => (
          <motion.div 
            layout
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="bg-white rounded-[32px] border border-nature-200 shadow-lg overflow-hidden group hover:shadow-2xl hover:shadow-vibrant-500/10 transition-all duration-500 border-b-4 border-b-transparent hover:border-b-vibrant-500"
          >
            <div className="p-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-nature-50 rounded-2xl flex items-center justify-center border border-nature-100 group-hover:bg-nature-50 transition-colors duration-500">
                    <ShoppingCart className="w-7 h-7 text-nature-400 group-hover:text-vibrant-500 transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-black text-nature-900 uppercase tracking-tight text-lg leading-none mb-1 group-hover:text-vibrant-600 transition-colors">{product.name}</h3>
                    <p className="text-[10px] text-nature-400 font-bold uppercase tracking-widest">{product.category}</p>
                  </div>
                </div>
              </div>

              <div className="bg-nature-50/50 rounded-[24px] p-6 mb-6 border border-nature-100 relative overflow-hidden group-hover:bg-nature-100 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-600 rounded-full border border-amber-100">
                    <Clock className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-black uppercase tracking-widest whitespace-nowrap">{getTimeRemaining(product.expiryDate)}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-vibrant-600">
                    <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                    <span className="text-[10px] font-black uppercase tracking-widest italic">{isRtl ? 'السعر يتناقص' : 'Price Falling'}</span>
                  </div>
                </div>
                
                <div className="flex items-end gap-3">
                  <span className="text-4xl font-black text-nature-950 tracking-tighter italic">EGP {product.currentPrice.toFixed(0)}</span>
                  <span className="text-sm font-bold text-nature-400 line-through mb-1.5 uppercase">EGP {product.originalPrice.toFixed(0)}</span>
                  <span className="px-2.5 py-1 bg-vibrant-500 text-nature-950 rounded-lg text-[10px] font-black mb-1.5 shadow-lg shadow-vibrant-500/20">-{product.discountPercentage}%</span>
                </div>
              </div>

              <div className="flex items-center justify-between mb-6">
                 <div className="flex items-center gap-2 text-[10px] font-black text-nature-400 uppercase tracking-widest">
                    <ShieldCheck className="w-4 h-4 text-tech-500" />
                    <span>Secure-Logistics Escrow</span>
                 </div>
                 <div className="text-[10px] font-black text-nature-400 uppercase tracking-widest italic">
                    {idx % 2 === 0 ? 'Sadat City, Monufia' : 'Gharbia, Delta'}
                 </div>
              </div>

              <button 
                onClick={() => handlePurchase(product)}
                className="w-full bg-nature-950 text-white font-black py-4 rounded-2xl hover:bg-vibrant-500 hover:text-nature-950 transition-all shadow-xl hover:shadow-vibrant-500/20 flex items-center justify-center gap-3 group/btn uppercase tracking-widest text-xs"
              >
                {isRtl ? 'حجز الصفقة فوراً' : 'Secure Transaction'}
                <ShoppingCart className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Escrow Workflow Modal */}
      <AnimatePresence>
        {showEscrowModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowEscrowModal(false)}
              className="absolute inset-0 bg-nature-950/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-xl bg-white rounded-[40px] shadow-2xl overflow-hidden border border-white/10 text-nature-950"
            >
              <div className="p-10">
                <div className="flex items-center justify-between mb-10">
                  <div className="w-16 h-16 bg-vibrant-500 rounded-[20px] flex items-center justify-center shadow-xl shadow-vibrant-500/20">
                    <ShieldCheck className="w-9 h-9 text-nature-950" />
                  </div>
                  <button onClick={() => setShowEscrowModal(false)} className="p-3 hover:bg-nature-50 rounded-full transition-all">
                    <X className="w-6 h-6 text-nature-400" />
                  </button>
                </div>

                <h2 className="text-3xl font-black uppercase tracking-tight mb-3">Safe-Pay Escrow Workflow</h2>
                <p className="text-sm text-nature-500 font-medium mb-8 leading-relaxed">
                  Funds will be captured and held by the <span className="text-vibrant-600 font-bold">Unified Redistribution Escrow</span>. Payment is only released to the supplier after quality verification upon delivery in Cairo/Alexandria.
                </p>

                <div className="bg-nature-50 rounded-[32px] p-8 mb-8 border border-nature-100 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-nature-400 uppercase tracking-widest">Order Item</span>
                    <span className="text-sm font-black text-nature-950 uppercase">{selectedProduct?.name}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-nature-400 uppercase tracking-widest">Amount to Hold</span>
                    <span className="text-2xl font-black text-vibrant-600 tracking-tighter italic">EGP {selectedProduct?.currentPrice.toFixed(0)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-10 text-center">
                   <div className="space-y-2">
                      <div className="h-1 bg-emerald-500 rounded-full" />
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Deposit</p>
                   </div>
                   <div className="space-y-2 opacity-30">
                      <div className="h-1 bg-slate-300 rounded-full" />
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Inspection</p>
                   </div>
                   <div className="space-y-2 opacity-30">
                      <div className="h-1 bg-slate-300 rounded-full" />
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Release</p>
                   </div>
                </div>

                <button 
                  onClick={confirmPurchase}
                  className="w-full bg-slate-950 text-white font-black py-5 rounded-2xl hover:bg-emerald-600 transition-all shadow-2xl hover:shadow-emerald-500/20 uppercase tracking-widest text-sm"
                >
                  Hold Funds & Dispatch Truck
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSuccessToast && (
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-12 right-12 z-[100] bg-slate-950 text-white p-1 rounded-3xl shadow-2xl flex items-center border border-white/10"
          >
            <div className="bg-emerald-500 p-4 rounded-2xl">
              <CheckCircle2 className="w-6 h-6 text-slate-950" />
            </div>
            <div className="px-6 py-2">
              <p className="font-black text-sm uppercase tracking-tight">Funds Secured!</p>
              <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Safe-Pay Active • Dispatching Asphalt Monster</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
