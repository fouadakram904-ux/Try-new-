/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Header from './components/Header';
import SupplierHub from './components/SupplierHub';
import HorecaMarket from './components/HorecaMarket';
import GlobalOverview from './components/GlobalOverview';
import LogisticsGateway from './components/LogisticsGateway';
import LandingPage from './components/LandingPage';
import SettingsView from './components/SettingsView';
import { AppView, Product } from './types';
import { MOCK_PRODUCTS } from './constants';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeView, setActiveView] = useState<AppView>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [lang, setLang] = useState<'en' | 'ar'>('en');

  // Sync dir attribute with language
  useEffect(() => {
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);
  }, [lang]);

  const handleLogin = (role: AppView) => {
    setActiveView(role === 'admin' ? 'overview' : role);
    setIsAuthenticated(true);
  };

  const addProduct = (product: Product) => {
    setProducts([product, ...products]);
  };

  if (!isAuthenticated) {
    return <LandingPage onLogin={handleLogin} lang={lang} setLang={setLang} />;
  }

  const renderDashboard = () => {
    switch (activeView) {
      case 'overview':
      case 'admin':
        return <GlobalOverview />;
      case 'supplier':
        return <SupplierHub products={products} onAddProduct={addProduct} />;
      case 'buyer':
      case 'offers':
        return <HorecaMarket searchQuery={searchQuery} products={products} />;
      case 'logistics':
        return <LogisticsGateway />;
      case 'settings':
        return <SettingsView />;
      default:
        return <GlobalOverview />;
    }
  };

  return (
    <div className={`flex min-h-screen bg-luxury-950 text-luxury-100 selection:bg-vibrant-500/30 ${lang === 'ar' ? 'font-serif' : 'font-sans'}`}>
      <Sidebar activeView={activeView} setActiveView={setActiveView} logout={() => setIsAuthenticated(false)} lang={lang} />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Header 
          setActiveView={setActiveView} 
          searchQuery={searchQuery} 
          setSearchQuery={setSearchQuery} 
          lang={lang} 
          setLang={setLang} 
        />
        
        <main className="flex-1 p-10 overflow-y-auto custom-scrollbar">
          <div className="max-w-[1800px] mx-auto">
            {renderDashboard()}
          </div>
        </main>

        <footer className="py-16 px-12 border-t border-white/5 bg-black relative z-10">
          <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="flex items-center gap-8">
              <div className="w-12 h-12 rounded-2xl bg-vibrant-500 flex items-center justify-center border border-vibrant-500/20 shadow-[0_0_30px_rgba(234,179,8,0.2)]">
                <span className="text-[10px] font-black text-luxury-950 tracking-widest uppercase">SR</span>
              </div>
              <div>
                <p className="text-[12px] font-black uppercase tracking-[0.5em] mb-2">
                  {lang === 'ar' 
                    ? 'فؤاد أكرم - مدير المنصة' 
                    : 'Fouad Akram - Lead Platform Architect'}
                </p>
                <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.3em] italic">
                  {lang === 'ar' 
                    ? 'التحكم الصناعي الذكي © ٢٠٢٦' 
                    : 'Global Intelligent Redistribution Protocol © 2026'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-12">
              <a href="#" className="text-[11px] font-black text-white/20 hover:text-vibrant-500 transition-colors uppercase tracking-[0.3em] italic">Security Protocol</a>
              <a href="#" className="text-[11px] font-black text-white/20 hover:text-vibrant-500 transition-colors uppercase tracking-[0.3em] italic">Impact Node</a>
              <a href="#" className="text-[11px] font-black text-white/20 hover:text-vibrant-500 transition-colors uppercase tracking-[0.3em] italic">L7 Audit</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

