import React from 'react';
import { Search, Bell, Languages, ShieldCheck, Leaf, Globe, Sprout, Cpu } from 'lucide-react';
import { AppView } from '../types';
import { cn } from '../lib/utils';

interface HeaderProps {
  setActiveView: (view: AppView) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  lang: 'en' | 'ar';
  setLang: (lang: 'en' | 'ar') => void;
}

export default function Header({ searchQuery, setSearchQuery, lang, setLang }: HeaderProps) {
  const isRtl = lang === 'ar';
  
  return (
    <header className="h-28 bg-luxury-950 border-b border-white/5 flex items-center justify-between px-12 sticky top-0 z-50 backdrop-blur-3xl transition-all duration-1000">
      <div className="flex items-center gap-12 flex-1">
        {/* System Status Indicators */}
        <div className="hidden xl:flex items-center gap-10">
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-vibrant-500 animate-pulse shadow-[0_0_15px_rgba(234,179,8,0.5)]" />
              <span className="text-[11px] font-black text-white/20 uppercase tracking-[0.3em]">Lifecycle Node</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-black text-white hover:text-vibrant-500 transition-colors cursor-default uppercase italic tracking-tighter leading-none tracking-[0.05em]">Protocol v4.0</span>
            </div>
          </div>
          <div className="h-12 w-[1px] bg-white/5" />
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-2">
              <Globe size={14} className="text-white/20" />
              <span className="text-[11px] font-black text-white/20 uppercase tracking-[0.3em]">Network</span>
            </div>
            <span className="text-sm font-black text-white uppercase italic tracking-tighter leading-none tracking-[0.05em]">Global Grid</span>
          </div>
        </div>

        {/* Improved Search with Eye-Focus Effect */}
        <div className="flex-1 max-w-3xl relative group">
          <div className="absolute inset-0 bg-vibrant-500/[0.03] rounded-[32px] blur-3xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-1000" />
          <Search className={cn("absolute top-1/2 -translate-y-1/2 w-5 h-5 text-white/10 transition-all duration-700 group-focus-within:text-vibrant-500 group-focus-within:scale-110", isRtl ? "right-8" : "left-8")} />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isRtl ? 'ابحث في المخزون الصناعي...' : 'Search Inventory, Logistics, Markets...'} 
            className={cn(
              "w-full bg-white/[0.02] border border-white/5 rounded-[32px] py-6 text-base eye-search-shadow focus:border-vibrant-500/20 outline-none transition-all duration-700 font-black text-white placeholder:text-white/10 italic",
              isRtl ? "pr-16 pl-8 font-serif" : "pl-16 pr-8 font-sans"
            )}
          />
        </div>
      </div>

      <div className="flex items-center gap-8 ml-12">
        <button 
          onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
          className="flex items-center gap-4 px-8 py-4 bg-white/[0.02] border border-white/5 hover:border-vibrant-500/30 hover:bg-white/[0.05] rounded-2xl transition-all group"
        >
          <Languages className="w-5 h-5 text-white/20 group-hover:text-vibrant-500 transition-colors" />
          <span className="text-[11px] font-black uppercase tracking-widest text-white/40 group-hover:text-white transition-colors">{lang === 'en' ? 'Arabic' : 'English'}</span>
        </button>

        <div className="relative">
          <button className="w-14 h-14 flex items-center justify-center bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-white/[0.05] transition-all group">
            <Bell className="w-6 h-6 text-white/20 group-hover:text-vibrant-500 transition-colors" />
            <div className="absolute top-4 right-4 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-luxury-950 shadow-[0_0_15px_rgba(244,63,94,0.5)]" />
          </button>
        </div>

        <div className="h-12 w-[1px] bg-white/10 mx-2"></div>
        
        <div className="flex items-center gap-6">
            <div className="flex flex-col items-end">
              <span className="text-sm font-black text-white leading-none mb-2 italic">Vault Master</span>
              <div className="flex items-center gap-2">
                 <ShieldCheck size={12} className="text-vibrant-500" />
                 <span className="text-[10px] font-black text-white/10 uppercase tracking-[0.2em]">Verified Node</span>
              </div>
            </div>
            <div className="w-14 h-14 glass-card rounded-2xl flex items-center justify-center border border-white/10 overflow-hidden bg-luxury-900 group">
               <div className="w-full h-full flex items-center justify-center group-hover:bg-vibrant-500/10 transition-colors">
                  <Cpu className="text-vibrant-500" size={28} />
               </div>
            </div>
        </div>
      </div>
    </header>
  );
}
