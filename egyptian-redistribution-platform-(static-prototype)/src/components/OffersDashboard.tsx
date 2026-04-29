import React from 'react';
import { Tag, TrendingDown, Clock, ShoppingCart, ArrowRight, Zap, Flame } from 'lucide-react';
import { Product } from '../types';
import { formatCurrency, getTimeRemaining, cn } from '../lib/utils';
import { motion } from 'motion/react';

interface OffersDashboardProps {
  searchQuery?: string;
  products: Product[];
  lang?: 'en' | 'ar';
}

export default function OffersDashboard({ searchQuery = '', products, lang = 'en' }: OffersDashboardProps) {
  const isRtl = lang === 'ar';
  
  // Sort by highest discount and applying search filter
  const topOffers = [...products]
    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => b.discountPercentage - a.discountPercentage);

  return (
    <div className="space-y-12 animate-in fade-in duration-500 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-nature-950 uppercase tracking-tight">
            {isRtl ? 'عروض الساعة' : 'Bunker Deals & Hot Offers'}
          </h1>
          <p className="text-xs text-nature-400 font-bold uppercase tracking-[0.2em] mt-2 italic border-l-4 border-l-rose-500 pl-4">
             {isRtl ? 'أعمق الخصومات المتاحة حالياً على البورصة المصرية' : 'The deepest liquidation discounts currently live on the Egyptian Bourse'}
          </p>
        </div>
        <div className="flex items-center gap-3 px-6 py-3 bg-rose-600 text-white rounded-2xl shadow-xl shadow-rose-600/20 border border-rose-500">
          <Flame className="w-5 h-5 animate-pulse" />
          <span className="text-xs font-black uppercase tracking-widest">{isRtl ? 'عروض فلاش' : 'Flash Liquidation'}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {topOffers.slice(0, 6).map((product, idx) => (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white rounded-[40px] border border-nature-200 shadow-xl overflow-hidden flex flex-col sm:flex-row group hover:shadow-2xl hover:shadow-rose-500/10 transition-all duration-500"
          >
            <div className="sm:w-64 bg-nature-50 flex items-center justify-center p-10 border-r border-nature-100 relative overflow-hidden">
               <div className="absolute top-0 left-0 p-4 text-[8px] font-black uppercase text-nature-300 tracking-widest rotate-90 origin-top-left flex items-center gap-2">
                  <Zap className="w-2 h-2" /> {isRtl ? 'تصفية فورية' : 'Immediate Salvage'}
               </div>
              <div className="w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center border border-nature-200 group-hover:scale-125 transition-transform duration-700 relative z-10">
                <ShoppingCart className="w-12 h-12 text-nature-200 group-hover:text-rose-500 transition-colors" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-rose-500/0 to-rose-500/[0.03]" />
            </div>
            
            <div className="flex-1 p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="px-3 py-1 bg-rose-600 text-white text-[10px] font-black rounded-lg uppercase tracking-widest shadow-lg shadow-rose-600/20">
                    {product.discountPercentage}% {isRtl ? 'خصم' : 'OFF'}
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 bg-rose-50 text-rose-600 rounded-full border border-rose-100">
                    <Clock className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{getTimeRemaining(product.expiryDate)}</span>
                  </div>
                </div>
                <h3 className="text-2xl font-black text-nature-950 mb-1 uppercase tracking-tight group-hover:text-rose-600 transition-colors">{product.name}</h3>
                <p className="text-[10px] text-nature-400 font-bold uppercase tracking-widest leading-loose">
                   {product.category} • {product.quantity} {product.unit} {isRtl ? 'متوفر' : 'Available'}
                </p>
              </div>

              <div className="flex items-center justify-between mt-8 pt-6 border-t border-nature-50">
                <div>
                  <p className="text-[9px] font-black text-nature-400 uppercase tracking-widest mb-1 italic">{isRtl ? 'السعر الحالي' : 'Liquidation Price'}</p>
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-black text-vibrant-600 tracking-tighter italic">EGP {product.currentPrice.toFixed(0)}</span>
                    <span className="text-sm font-bold text-nature-300 line-through uppercase">EGP {product.originalPrice.toFixed(0)}</span>
                  </div>
                </div>
                <button className="w-14 h-14 bg-nature-950 text-white rounded-2xl hover:bg-rose-600 transition-all shadow-xl hover:shadow-rose-600/30 flex items-center justify-center group/btn">
                  <ArrowRight className={cn("w-6 h-6 transition-transform group-hover/btn:translate-x-1", isRtl && "rotate-180 group-hover/btn:-translate-x-1")} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-nature-950 rounded-[40px] p-10 border border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-600/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10">
          <div className="flex-1">
             <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-rose-600 rounded-[20px] flex items-center justify-center shadow-2xl shadow-rose-600/30">
                   <TrendingDown className="text-white w-9 h-9" />
                </div>
                <div>
                   <h2 className="text-2xl font-black text-white uppercase tracking-tight italic">
                     {isRtl ? 'تنبيه هبوط الأسعار' : 'Decay Alert: Dynamic Drop'}
                   </h2>
                   <p className="text-xs text-rose-400 font-bold uppercase tracking-[0.2em] mt-1">
                     {isRtl ? 'هذه المنتجات ستهبط قيمتها بنسبة ١٠٪ إضافية خلال ساعتين' : 'These curated Egyptian staples will drop another 10% in the next hour.'}
                   </p>
                </div>
             </div>
             
             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {topOffers.slice(6, 9).map((product, idx) => (
                  <motion.div 
                    key={product.id} 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + idx * 0.1 }}
                    className="bg-white/5 backdrop-blur-xl p-6 rounded-3xl border border-white/10 group cursor-pointer hover:bg-white/10 transition-colors"
                  >
                    <p className="text-xs font-black text-white uppercase tracking-tighter truncate group-hover:text-rose-400 transition-colors">{product.name}</p>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-lg font-black text-vibrant-400 italic">EGP {product.currentPrice.toFixed(0)}</span>
                      <div className="flex items-center gap-1.5 px-2 py-0.5 bg-rose-600/20 text-rose-500 rounded-full border border-rose-600/20">
                         <Clock className="w-3 h-3" />
                         <span className="text-[8px] font-black uppercase tracking-widest">58:12</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
