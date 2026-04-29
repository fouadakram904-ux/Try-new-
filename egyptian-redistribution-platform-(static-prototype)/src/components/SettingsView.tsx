import React from 'react';
import { Settings, User, Bell, Shield, Globe, CreditCard, Save, CheckCircle2, Cpu, Leaf, Sprout, Activity } from 'lucide-react';
import { cn } from '../lib/utils';

export default function SettingsView() {
  const [isSaving, setIsSaving] = React.useState(false);
  const [showSuccess, setShowSuccess] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState('profile');

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1500);
  };

  const tabs = [
    { id: 'profile', label: 'Operator Identity', icon: User },
    { id: 'notifications', label: 'Ecosystem Signals', icon: Bell },
    { id: 'security', label: 'Node Security', icon: Shield },
    { id: 'billing', label: 'Escrow Ledger', icon: CreditCard },
  ];

  return (
    <div className="space-y-12 animate-in fade-in duration-700 pb-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
        <div>
           <div className="flex items-center gap-3 mb-3">
            <Sprout size={16} className="text-vibrant-500" />
            <span className="text-[11px] font-black text-vibrant-500 uppercase tracking-[0.4em]">Systems Management</span>
          </div>
          <h1 className="text-6xl font-display font-black text-white tracking-tighter leading-none">
            Ecosystem <span className="text-white/30 italic">Logic</span>
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        <div className="lg:col-span-1 space-y-3">
          {tabs.map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "w-full flex items-center justify-between px-8 py-5 rounded-[24px] transition-all border group",
                activeTab === tab.id 
                  ? "bg-luxury-800 border-vibrant-500/20 text-white shadow-2xl ring-1 ring-vibrant-500/10" 
                  : "bg-transparent border-transparent text-white/30 hover:text-white"
              )}
            >
              <div className="flex items-center gap-4">
                 <tab.icon className={cn("w-5 h-5 transition-colors duration-500", activeTab === tab.id ? "text-vibrant-500" : "text-white/10 group-hover:text-white")} />
                 <span className="text-sm font-black uppercase tracking-widest italic">{tab.label}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="lg:col-span-3 glass-card rounded-[64px] border border-white/[0.05] shadow-[0_40px_100px_rgba(0,0,0,0.5)] p-12 relative overflow-hidden bg-luxury-800/60">
          <div className="absolute top-0 right-0 p-12 opacity-5">
             <Settings size={140} className="text-vibrant-500" />
          </div>

          <div className="max-w-4xl space-y-12 relative z-10">
            <section className="space-y-10">
              <div className="flex items-center gap-5">
                 <div className="w-2 h-10 bg-vibrant-500 rounded-full shadow-[0_0_15px_rgba(234,179,8,0.4)]" />
                 <h2 className="text-3xl font-display font-black text-white italic tracking-tighter leading-none uppercase">Identity Protocol</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <label className="text-[11px] font-black text-white/20 uppercase tracking-[0.3em] italic">Authorized Operator</label>
                  <input 
                    type="text" 
                    defaultValue="Fouad Akram" 
                    className="w-full bg-black/40 border border-white/5 rounded-2xl py-5 px-8 text-sm font-bold text-white focus:ring-2 focus:ring-vibrant-500/30 outline-none transition-all placeholder:text-white/10" 
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[11px] font-black text-white/20 uppercase tracking-[0.3em] italic">System Alert Stream</label>
                  <input 
                    type="email" 
                    defaultValue="fouadakram904@gmail.com" 
                    className="w-full bg-black/40 border border-white/5 rounded-2xl py-5 px-8 text-sm font-bold text-white focus:ring-2 focus:ring-vibrant-500/30 outline-none transition-all placeholder:text-white/10" 
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[11px] font-black text-white/20 uppercase tracking-[0.3em] italic">Industrial Legal Entity</label>
                <input 
                  type="text" 
                  defaultValue="Smart Redistribution Protocol Ltd." 
                  className="w-full bg-nature-950/40 border border-white/5 rounded-2xl py-5 px-8 text-sm font-bold text-white focus:ring-2 focus:ring-vibrant-500/30 outline-none transition-all placeholder:text-white/10" 
                />
              </div>
            </section>

            <div className="h-[1px] bg-white/5"></div>

            <section className="space-y-10">
              <div className="flex items-center gap-5">
                 <div className="w-2 h-10 bg-vibrant-500 rounded-full" />
                 <h2 className="text-3xl font-display font-black text-white italic tracking-tighter leading-none uppercase">Environmental Logic</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <label className="text-[11px] font-black text-white/20 uppercase tracking-[0.3em] italic">Default Monetary Ledger</label>
                  <select className="w-full bg-nature-950/40 border border-white/5 rounded-2xl py-5 px-8 text-sm font-bold text-white focus:ring-2 focus:ring-vibrant-500/30 outline-none transition-all appearance-none italic">
                    <option value="EGP">Egyptian Pound (EGP)</option>
                    <option value="USD">US Dollar (USD)</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-[11px] font-black text-white/20 uppercase tracking-[0.3em] italic">Linguistic Sync</label>
                  <select className="w-full bg-nature-950/40 border border-white/5 rounded-2xl py-5 px-8 text-sm font-bold text-white focus:ring-2 focus:ring-vibrant-500/30 outline-none transition-all appearance-none italic">
                    <option value="EN">EN-US (Industrial Technical)</option>
                    <option value="AR">AR-EG (Modern Business)</option>
                  </select>
                </div>
              </div>
            </section>

            <div className="pt-8">
              <button 
                onClick={handleSave}
                disabled={isSaving}
                className="group relative px-12 py-6 bg-vibrant-500 rounded-3xl overflow-hidden hover:shadow-[0_0_80px_rgba(234,179,8,0.3)] transition-all active:scale-95 flex items-center justify-center gap-4 italic"
              >
                {showSuccess ? (
                  <>
                    <CheckCircle2 size={24} className="text-luxury-950" strokeWidth={3} />
                    <span className="text-sm font-black text-luxury-950 uppercase tracking-[0.2em]">Ecosystem Synchronized</span>
                  </>
                ) : isSaving ? (
                  <>
                    <Activity size={24} className="text-luxury-950 animate-pulse" />
                    <span className="text-sm font-black text-luxury-950 uppercase tracking-[0.2em]">Updating Global Nodes...</span>
                  </>
                ) : (
                  <>
                    <Save size={24} className="text-luxury-950" />
                    <span className="text-sm font-black text-luxury-950 uppercase tracking-[0.2em]">Save Protocol</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

