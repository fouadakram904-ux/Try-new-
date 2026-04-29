import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Warehouse, 
  Store, 
  Truck, 
  Settings, 
  LogOut, 
  ShieldCheck, 
  Orbit,
  Home,
  ChevronLeft,
  ChevronRight,
  UserCircle
} from 'lucide-react';
import { AppView } from './types';
import { cn } from './lib/utils';

interface SidebarProps {
  activeView: AppView;
  setActiveView: (view: AppView) => void;
  logout: () => void;
  lang?: 'en' | 'ar';
}

export default function Sidebar({ activeView, setActiveView, logout, lang = 'en' }: SidebarProps) {
  const isRtl = lang === 'ar';
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { 
      id: 'overview', 
      label: isRtl ? 'نظرة عامة' : 'Global Overview', 
      icon: LayoutDashboard, 
      view: 'overview' as AppView,
      desc: isRtl ? 'الإحصائيات والنمو' : 'Capital & Impact'
    },
    { 
      id: 'supplier', 
      label: isRtl ? 'مركز الموردين' : 'Supplier Hub', 
      icon: Warehouse, 
      view: 'supplier' as AppView,
      desc: isRtl ? 'إدارة المخزون العائم' : 'FMCG Liquidation'
    },
    { 
      id: 'buyer', 
      label: isRtl ? 'سوق هوريكا' : 'HORECA Market', 
      icon: Store, 
      view: 'buyer' as AppView,
      desc: isRtl ? 'بورصة المشترين' : 'B2B Sourcing'
    },
    { 
      id: 'logistics', 
      label: isRtl ? 'بوابة اللوجستيات' : 'Logistics Gateway', 
      icon: Truck, 
      view: 'logistics' as AppView,
      desc: isRtl ? 'وحوش الأسفلت' : 'Asphalt Monsters'
    },
  ];

  return (
    <aside 
      className={cn(
        "bg-luxury-950 flex flex-col h-screen sticky top-0 border-r border-white/5 z-40 transition-all duration-700 ease-in-out",
        isCollapsed ? "w-28" : "w-80"
      )}
    >
      {/* Background Glow */}
      <div className="absolute -top-32 -left-32 w-80 h-80 bg-vibrant-500/5 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Logo Section */}
      <div className={cn("p-10 mb-6 relative z-10 flex items-center gap-5 overflow-hidden transition-all", isCollapsed ? "justify-center px-0" : "")}>
        <div className="w-14 h-14 glass-card rounded-[24px] flex items-center justify-center border border-vibrant-500/20 shadow-[0_0_30px_rgba(234,179,8,0.1)] shrink-0 bg-luxury-900 group">
          <Orbit className="text-vibrant-500 w-8 h-8 group-hover:rotate-180 transition-transform duration-1000" />
        </div>
        {!isCollapsed && (
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="font-display font-black text-xl tracking-[-0.04em] uppercase text-white leading-none">
              Smart <span className="text-vibrant-500 italic">Redistribution</span>
            </h1>
            <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mt-2 italic">Institutional v4.0</p>
          </motion.div>
        )}
      </div>

      {/* Navigation */}
      <nav className={cn("flex-1 px-6 space-y-3 relative z-10 overflow-y-auto custom-scrollbar pt-6", isCollapsed ? "px-4" : "px-8")}>
        <div className="mb-10 space-y-3">
           <button
             onClick={logout}
             className={cn(
               "w-full flex items-center gap-5 px-6 py-5 rounded-3xl transition-all duration-500 text-white/30 hover:bg-white/[0.04] hover:text-white group/home",
               isCollapsed ? "justify-center px-0" : ""
             )}
           >
             <Home size={22} className="group-hover/home:text-vibrant-500 transition-colors shrink-0" />
             {!isCollapsed && (
               <div className="text-left">
                 <span className="block font-black tracking-widest text-xs leading-none mb-1 uppercase bg-gradient-to-r from-white/60 to-white/20 bg-clip-text text-transparent">Return to Root</span>
                 <span className="block text-[10px] font-bold text-white/10 uppercase tracking-widest leading-none">Exit Hub</span>
               </div>
             )}
           </button>
        </div>

        <div className="h-[1px] bg-white/5 mx-4 mb-8" />
        
        {!isCollapsed && (
          <p className="text-[10px] font-black text-white/10 uppercase tracking-[0.2em] px-4 mb-4">
            Industrial Portals
          </p>
        )}
        
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.view)}
            className={cn(
              "w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 relative overflow-hidden group/item",
              activeView === item.view 
                ? "bg-white/5 border border-white/10" 
                : "text-white/40 hover:bg-white/[0.02] hover:text-white",
              isCollapsed ? "justify-center px-0" : ""
            )}
          >
            {activeView === item.view && (
               <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-vibrant-500 rounded-r-full" />
            )}
            <div className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 shrink-0",
              activeView === item.view ? "bg-vibrant-500/10 text-vibrant-500" : "bg-white/5 text-white/30 group-hover/item:text-vibrant-500"
            )}>
              <item.icon size={20} />
            </div>
            {!isCollapsed && (
              <div className="text-left">
                <span className="block font-bold tracking-tight text-sm leading-none mb-1">{item.label}</span>
                <span className="block text-[10px] font-medium text-white/20 uppercase tracking-widest leading-none">{item.desc}</span>
              </div>
            )}
          </button>
        ))}
      </nav>

      {/* Footer User Profile & Collapse Toggle */}
      <div className="p-4 border-t border-white/5 relative z-10 space-y-4">
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-full flex items-center justify-center h-12 bg-white/5 rounded-xl text-white/20 hover:text-vibrant-500 hover:bg-white/10 transition-all border border-white/5"
        >
          {isCollapsed ? <ChevronRight size={18} /> : <div className="flex items-center gap-3 italic text-[10px] font-black uppercase tracking-widest"><ChevronLeft size={16} /> Collapse Interface</div>}
        </button>

        <div className={cn("bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex items-center gap-3 transition-all", isCollapsed ? "justify-center p-2" : "justify-between")}>
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-vibrant-500/20 flex items-center justify-center border border-vibrant-500/30 overflow-hidden shrink-0">
                 <UserCircle className="text-vibrant-500" size={24} />
              </div>
              {!isCollapsed && (
                <div className="overflow-hidden">
                   <p className="text-xs font-black text-white leading-none mb-1 truncate">Fouad Akram</p>
                   <p className="text-[9px] font-bold text-white/30 uppercase tracking-widest">Operator</p>
                </div>
              )}
           </div>
        </div>

        <button 
          onClick={logout}
          className={cn(
            "w-full flex items-center justify-center gap-3 p-4 rounded-xl text-rose-500/50 hover:text-rose-500 hover:bg-rose-500/10 transition-all font-bold tracking-tight text-xs uppercase",
            isCollapsed ? "px-0" : ""
          )}
        >
          <LogOut size={16} className="shrink-0" />
          {!isCollapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
