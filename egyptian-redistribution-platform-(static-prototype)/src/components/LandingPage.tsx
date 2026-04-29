import React from 'react';
import { motion } from 'motion/react';
import { 
  Truck, 
  ShoppingCart, 
  ShieldCheck, 
  HeartHandshake, 
  ArrowRight, 
  Languages, 
  Orbit, 
  Cpu, 
  TrendingUp,
  Zap,
  CheckCircle2,
  Leaf,
  Sprout,
  Wind
} from 'lucide-react';
import { cn } from '../lib/utils';
import { AppView } from '../types';

interface LandingPageProps {
  onLogin: (role: AppView) => void;
  lang: 'en' | 'ar';
  setLang: (lang: 'en' | 'ar') => void;
}

export default function LandingPage({ onLogin, lang, setLang }: LandingPageProps) {
  const isRtl = lang === 'ar';

  const portals = [
    {
      id: 'overview',
      title: isRtl ? 'مركز العمليات العالمي' : 'Global Operations Hub',
      description: isRtl ? 'تحليلات النظام الشاملة ومراقبة استرداد رأس المال.' : 'Comprehensive system analytics and capital recovery monitoring.',
      icon: <Cpu className="w-8 h-8" />,
      color: 'from-vibrant-500/20 to-vibrant-500/5',
      tag: isRtl ? 'تحليلات أساسية' : 'Core Analytics',
    },
    {
      id: 'supplier',
      title: isRtl ? 'بوابة توريد FMCG' : 'FMCG Supplier Portal',
      description: isRtl ? 'رقمنة المخزون العائم وإدارة دورة حياة الأصول.' : 'Digitize floating inventory and manage asset life-cycles.',
      icon: <Sprout className="w-8 h-8" />,
      color: 'from-vibrant-500/20 to-vibrant-500/5',
      tag: isRtl ? 'استعادة الأصول' : 'Asset Recovery',
    },
    {
      id: 'buyer',
      title: isRtl ? 'بورصة اللوجستيات (هوريكا)' : 'HORECA Bourse',
      description: isRtl ? 'المشتريات المباشرة للمخزون بالقيمة الديناميكية للهواتف.' : 'Direct procurement of inventory at dynamic industrial value.',
      icon: <ShoppingCart className="w-8 h-8" />,
      color: 'from-vibrant-500/20 to-vibrant-500/5',
      tag: isRtl ? 'مشتريات هوريكا' : 'HORECA Procurement',
    },
    {
      id: 'logistics',
      title: isRtl ? 'بوابة الأسطول الحيوي' : 'Bio-Logistics Gateway',
      description: isRtl ? 'مراقبة أسطول سلسلة التبريد والامتثال لهيئة سلامة الغذاء.' : 'Cold-chain fleet monitoring and NFSA compliance protocols.',
      icon: <Truck className="w-8 h-8" />,
      color: 'from-vibrant-500/20 to-vibrant-500/5',
      tag: isRtl ? 'سلسلة التبريد' : 'Supply Chain',
    },
  ];

  return (
    <div className={cn("min-h-screen bg-luxury-950 text-luxury-100 selection:bg-vibrant-500/30 overflow-hidden relative", isRtl ? "font-serif" : "font-sans uppercase tracking-[0.05em]")}>
      {/* Industrial Background Glows */}
      <div className="absolute top-0 right-0 w-[1200px] h-[1200px] bg-vibrant-500/5 rounded-full blur-[250px] -mr-[400px] -mt-[400px]" />
      <div className="absolute bottom-0 left-0 w-[1200px] h-[1200px] bg-vibrant-500/5 rounded-full blur-[250px] -ml-[400px] -mb-[400px]" />
      
      {/* Top Banner (Engineer Info) - Gold Accents */}
      <div className="bg-white/[0.02] backdrop-blur-3xl border-b border-white/5 py-6 relative z-30">
        <div className="max-w-[1800px] mx-auto px-12 flex justify-between items-center">
          <div className="flex items-center gap-10">
             <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-vibrant-500 shadow-[0_0_15px_rgba(234,179,8,0.6)]" />
                <span className="text-[12px] font-black text-white/30 uppercase tracking-[0.5em]">Industrial Grade Protocol</span>
             </div>
             <div className="w-[1px] h-5 bg-white/10" />
             <span className="text-base font-black text-white tracking-tight italic">Fouad Akram — <span className="text-vibrant-500 uppercase tracking-widest ml-1">Chief Architect</span></span>
          </div>
          <div className="flex items-center gap-8">
             <div className="flex items-center gap-3 group cursor-help">
                <span className="text-[12px] font-black text-white/40 uppercase tracking-[0.3em] leading-none italic">Secure Node active</span>
             </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <header className="relative z-30 p-16 flex justify-between items-center max-w-[1800px] mx-auto">
        <div className="flex items-center gap-8">
          <div className="w-20 h-20 glass-card rounded-[32px] flex items-center justify-center border border-vibrant-500/10 shadow-[0_0_80px_rgba(234,179,8,0.1)] group hover:rotate-[15deg] transition-all duration-700 bg-vibrant-500/[0.03]">
            <Cpu className="text-vibrant-500 w-10 h-10" />
          </div>
          <div className="flex flex-col">
            <span className="text-4xl font-display font-black tracking-[-0.04em] uppercase italic text-white flex items-center gap-4 leading-none">
              Smart <span className="text-vibrant-500 drop-shadow-[0_0_20px_rgba(234,179,8,0.3)]">Redistribution</span>
            </span>
            <span className="text-[11px] font-black text-white/20 tracking-[0.6em] uppercase mt-2 italic">Global Industrial Operations</span>
          </div>
        </div>
        
        <div className="flex items-center gap-8">
          <button 
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="flex items-center gap-5 px-10 py-5 bg-white/[0.02] border border-white/5 rounded-3xl hover:bg-white/[0.05] transition-all backdrop-blur-md group"
          >
            <Languages className="w-6 h-6 text-vibrant-500 group-hover:rotate-180 transition-transform duration-1000" />
            <span className="text-[11px] font-black uppercase tracking-[0.3em]">{lang === 'en' ? 'Arabic' : 'English'}</span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-20 max-w-[1800px] mx-auto px-10 pt-20 pb-40">
        <div className="max-w-5xl mb-32 relative">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-10 py-3 px-6 bg-vibrant-500/10 border border-vibrant-500/20 rounded-3xl w-fit flex items-center gap-4"
          >
             <Wind size={16} className="text-vibrant-500" />
             <span className="text-[11px] font-black text-vibrant-500 uppercase tracking-[0.4em] italic leading-none">Global Sustainability Protocol</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-8xl md:text-[11rem] font-display font-black leading-[0.8] mb-16 tracking-[-0.05em] text-white uppercase italic"
          >
            {isRtl ? 'رقمنة استعادة الأصول' : 'Liquified \nAsset Value.'}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-3xl text-white/30 leading-[1.4] max-w-4xl font-medium tracking-tight"
          >
            {isRtl 
              ? 'بروتوكول صناعي عالمي لتعظيم قيمة فوائض FMCG. نربط الموردين بالأسواق عبر خوارزميات التسعير الديناميكي واللوجستيات المتقدمة.'
              : 'The global industrial standard for FMCG asset recovery. We leverage institutional-grade algorithms to optimize capital redistribution across emerging markets.'
            }
          </motion.p>
        </div>

        {/* Portal Switching Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-10">
          {portals.map((portal, idx) => (
            <motion.button
              key={portal.id}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + idx * 0.1, duration: 0.8 }}
              onClick={() => onLogin(portal.id as AppView)}
              className="group text-left glass-card p-12 rounded-[64px] hover:bg-white/[0.05] hover:border-vibrant-500/30 transition-all relative overflow-hidden flex flex-col justify-between h-[500px] shadow-2xl border border-white/[0.05]"
            >
              <div className="relative z-10">
                <div className={cn("inline-flex items-center gap-3 px-5 py-2 bg-white/5 rounded-xl border border-white/5 text-[11px] font-black uppercase tracking-[0.3em] text-vibrant-500 mb-12 italic")}>
                  {portal.tag}
                </div>
                <div className={cn("w-28 h-28 rounded-[40px] flex items-center justify-center mb-14 transition-all duration-1000 group-hover:scale-110 shadow-3xl border border-white/5 bg-luxury-900 group-hover:border-vibrant-500/20")}>
                  {React.cloneElement(portal.icon as React.ReactElement, { className: 'w-14 h-14 text-white group-hover:text-vibrant-500 transition-colors duration-1000' })}
                </div>
                <h3 className="text-5xl font-display font-black mb-6 group-hover:text-vibrant-500 transition-colors uppercase tracking-tight leading-none italic text-white duration-1000">{portal.title}</h3>
                <p className="text-lg text-white/20 font-medium tracking-tight leading-relaxed group-hover:text-white/40 transition-colors duration-1000">{portal.description}</p>
              </div>
              
              <div className="relative z-10 flex items-center justify-between mt-12">
                <span className="text-[12px] font-black uppercase tracking-[0.4em] text-white/10 group-hover:text-vibrant-500 transition-colors duration-1000">{isRtl ? 'بدء الجلسة' : 'Initialize Node'}</span>
                <div className="w-20 h-20 rounded-[32px] border border-white/5 flex items-center justify-center group-hover:bg-vibrant-500 group-hover:border-vibrant-500 transition-all duration-1000 group-hover:rotate-[22.5deg]">
                  <ArrowRight className={cn("w-10 h-10 text-white group-hover:text-luxury-950 transition-colors duration-1000", isRtl && "rotate-180")} />
                </div>
              </div>

              {/* Decorative Industrial Grid */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-[0.05] transition-opacity duration-1000 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#eab308 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            </motion.button>
          ))}
        </div>

        {/* Global Impact Metrics */}
        <div className="mt-48 flex flex-col xl:flex-row items-center justify-between gap-16 border-t border-white/5 pt-32 px-12">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-24">
              <div className="group">
                 <p className="text-[11px] font-black text-white/20 uppercase tracking-[0.4em] mb-4 italic group-hover:text-vibrant-500 transition-colors">{isRtl ? 'الأصول المستعادة' : 'Capital Freed'}</p>
                 <div className="flex items-baseline gap-3">
                    <span className="text-6xl font-display font-black text-white tracking-tighter italic uppercase group-hover:text-vibrant-500 transition-colors duration-700">124<span className="text-vibrant-500 uppercase not-italic ml-1">m</span></span>
                 </div>
              </div>
              <div className="group">
                 <p className="text-[11px] font-black text-white/20 uppercase tracking-[0.4em] mb-4 italic group-hover:text-vibrant-500 transition-colors">{isRtl ? 'المواد المستنقذة' : 'Tons Salvaged'}</p>
                 <div className="flex items-baseline gap-3">
                    <span className="text-6xl font-display font-black text-white tracking-tighter italic uppercase group-hover:text-vibrant-500 transition-colors duration-700">24.2<span className="text-vibrant-500 italic ml-1">k</span></span>
                 </div>
              </div>
              <div className="group">
                 <p className="text-[11px] font-black text-white/20 uppercase tracking-[0.4em] mb-4 italic group-hover:text-vibrant-500 transition-colors">{isRtl ? 'الأثر البيئي' : 'ESG Yield'}</p>
                 <div className="flex items-baseline gap-3">
                    <span className="text-6xl font-display font-black text-white tracking-tighter italic uppercase group-hover:text-vibrant-500 transition-colors duration-700">98.4<span className="text-vibrant-500 not-italic ml-1">%</span></span>
                 </div>
              </div>
              <div className="group">
                 <p className="text-[11px] font-black text-white/20 uppercase tracking-[0.4em] mb-4 italic group-hover:text-vibrant-500 transition-colors">{isRtl ? 'الأسطول الموحد' : 'Bio-Units'}</p>
                 <div className="flex items-baseline gap-3">
                    <span className="text-6xl font-display font-black text-white tracking-tighter italic uppercase group-hover:text-vibrant-500 transition-colors duration-700">142</span>
                 </div>
              </div>
           </div>

           <div className="glass-card px-16 py-14 rounded-[80px] border border-white/[0.03] max-w-2xl relative overflow-hidden bg-luxury-900/40">
              <div className="absolute top-0 right-0 p-12 opacity-5">
                 <HeartHandshake size={100} className="text-vibrant-500" />
              </div>
              <p className="text-2xl font-display font-black text-white/40 italic leading-[1.3] tracking-tight relative z-10 uppercase">
                "{isRtl ? 'هدفنا المعماري هو التناغم المطلق بين اللوجستيات الصناعية والوفرة المالية العادلة.' : 'Our goal is absolute architectural harmony between industrial logistics and capital redistribute yield.'}"
              </p>
              <div className="mt-10 pt-10 border-t border-white/5 flex items-center gap-6 relative z-10">
                 <div className="w-3 h-3 bg-vibrant-500 rounded-full shadow-[0_0_20px_rgba(234,179,8,0.8)]" />
                 <span className="text-[12px] font-black text-vibrant-500 uppercase tracking-[0.5em] italic">Lead Architect: Fouad Akram</span>
              </div>
           </div>
        </div>
      </main>

      {/* Decorative Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '150px 150px' }} />
    </div>
  );
}

