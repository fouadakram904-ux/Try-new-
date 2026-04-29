import React, { useState, useEffect } from 'react';
import { Truck, Navigation, Search, MapPin, ExternalLink, Loader2, Map as MapIcon, ShieldCheck } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

// Leaflet default icon fix with DivIcon for zero-asset reliability
const createIcon = (color: string) => L.divIcon({
  className: 'custom-icon',
  html: `<div style="background-color: ${color}; width: 24px; height: 24px; border-radius: 50%; border: 4px solid white; box-shadow: 0 4px 10px rgba(0,0,0,0.3);"></div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

const MONSTER_ICON = createIcon('#70e000'); // Vibrant Green
const HUB_ICON = createIcon('#00f5d4'); // Tech Cyan
const USER_ICON = createIcon('#081c15'); // Dark Nature

// Mock Asphalt Monsters (Trucks)
const MOCK_MONSTERS = [
  { id: 'm1', name: 'Al-Faragalla Fleet 08', lat: 30.0444, lng: 31.2357, status: 'In Transit', loads: 'Meat', route: 'Alex Road -> Cairo' },
  { id: 'm2', name: 'Juhayna Logistics 14', lat: 30.1200, lng: 31.2800, status: 'Active', loads: 'Dairy', route: 'Obour Hub -> Maadi' },
  { id: 'm3', name: 'Wadi Food Express', lat: 29.9675, lng: 30.9275, status: 'Loading', loads: 'Vegetables', route: '6th Oct -> New Cairo' },
  { id: 'm4', name: 'Amer Poultry Trans', lat: 31.2001, lng: 29.9187, status: 'In Transit', loads: 'Poultry', route: 'Alexandria -> Tanta' },
  { id: 'm5', name: 'Domty Cold Chain', lat: 30.0626, lng: 31.2497, status: 'Idle', loads: 'Dairy', route: 'Parking: Giza' },
];

function MapResizer({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.invalidateSize();
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

export default function LogisticsView({ lang = 'en' }: { lang?: 'en' | 'ar' }) {
  const isRtl = lang === 'ar';
  const [selectedMonster, setSelectedMonster] = useState<any>(null);
  const [userLocation, setUserLocation] = useState<[number, number]>([30.0444, 31.2357]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation([position.coords.latitude, position.coords.longitude]);
        },
        (error) => console.error('Geolocation error:', error)
      );
    }
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-nature-950 uppercase tracking-tight">
            {isRtl ? 'وحوش الأسفلت (تتبع حي)' : 'Asphalt Monsters (Live Tracking)'}
          </h1>
          <p className="text-xs text-nature-400 font-bold uppercase tracking-[0.2em] mt-2 italic">
            {isRtl ? 'تتبع فوري للأساطيل المبردة والمخزون العائم في مصر' : 'Real-time tracking of refrigerated fleets & floating inventory in Egypt'}
          </p>
        </div>
        
        <div className="flex items-center gap-4">
           <div className="bg-white px-6 py-3 rounded-2xl border border-nature-200 shadow-xl flex items-center gap-3">
              <div className="w-2 h-2 bg-vibrant-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-nature-600">
                {isRtl ? '١٢٤ شاحنة نشطة حالياً' : '124 Trucks Active Now'}
              </span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Map Container */}
        <div className="lg:col-span-3 bg-white rounded-[40px] border border-nature-200 shadow-2xl overflow-hidden h-[650px] relative z-0">
          <MapContainer 
            center={userLocation} 
            zoom={11} 
            style={{ height: '100%', width: '100%' }}
            scrollWheelZoom={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            
            <Marker position={userLocation} icon={USER_ICON}>
              <Popup>{isRtl ? 'موقعك التقريبي' : 'Your Location'}</Popup>
            </Marker>

            {MOCK_MONSTERS.map(monster => (
              <Marker 
                key={monster.id} 
                position={[monster.lat, monster.lng]} 
                icon={MONSTER_ICON}
                eventHandlers={{
                  click: () => setSelectedMonster(monster)
                }}
              >
                <Popup className="custom-popup">
                  <div className="p-2 border-none">
                    <h3 className="font-black text-nature-950 uppercase text-xs">{monster.name}</h3>
                    <p className="text-[10px] text-nature-500 font-bold uppercase tracking-widest mt-1">{monster.loads}</p>
                  </div>
                </Popup>
              </Marker>
            ))}

            <MapResizer center={userLocation} />
          </MapContainer>

          {/* Floating Monster Info */}
          <AnimatePresence>
            {selectedMonster && (
              <motion.div 
                initial={{ opacity: 0, y: 20, x: '-50%' }}
                animate={{ opacity: 1, y: 0, x: '-50%' }}
                exit={{ opacity: 0, y: 20, x: '-50%' }}
                className="absolute bottom-8 left-1/2 z-10 w-full max-w-xl"
              >
                <div className="bg-nature-950 mx-4 p-8 rounded-[32px] shadow-2xl text-white border border-white/10 relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-8 opacity-10">
                      <Truck className="w-24 h-24 text-vibrant-500" />
                   </div>
                   <div className="relative z-10">
                      <div className="flex items-center justify-between mb-6">
                         <div className="px-3 py-1 bg-vibrant-500 text-nature-950 rounded-full text-[10px] font-black uppercase tracking-widest">
                           {selectedMonster.status}
                         </div>
                         <button onClick={() => setSelectedMonster(null)} className="p-2 border border-white/10 rounded-full hover:bg-white/10 transition-all">
                            <Truck className="w-4 h-4" />
                         </button>
                      </div>
                      <h2 className="text-2xl font-black uppercase tracking-tight mb-2 italic tracking-tighter">{selectedMonster.name}</h2>
                      <div className="grid grid-cols-2 gap-8 mt-6 pt-6 border-t border-white/5">
                         <div>
                            <p className="text-[10px] font-black text-nature-500 uppercase tracking-widest mb-1">{isRtl ? 'الحمولة العائمة' : 'Floating Load'}</p>
                            <p className="text-sm font-bold text-vibrant-500 uppercase tracking-tight">{selectedMonster.loads}</p>
                         </div>
                         <div>
                            <p className="text-[10px] font-black text-nature-500 uppercase tracking-widest mb-1">{isRtl ? 'المسار' : 'Route'}</p>
                            <p className="text-sm font-bold text-white uppercase tracking-tight">{selectedMonster.route}</p>
                         </div>
                      </div>
                      <div className="mt-8 flex gap-4">
                         <button 
                           onClick={() => window.open(`https://www.openstreetmap.org/directions?from=&to=${selectedMonster.lat}%2C${selectedMonster.lng}`, '_blank')}
                           className="flex-1 bg-white text-nature-950 font-black py-4 rounded-2xl flex items-center justify-center gap-3 hover:bg-nature-50 transition-all uppercase tracking-widest text-xs"
                         >
                            <Navigation className="w-4 h-4" />
                            {isRtl ? 'فتح المسار' : 'Open Route'}
                         </button>
                         <button className="flex-1 border border-white/20 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-3 hover:bg-white/5 transition-all uppercase tracking-widest text-xs">
                            <ShieldCheck className="w-4 h-4" />
                            {isRtl ? 'تواصل مع السائق' : 'Contact Driver'}
                         </button>
                      </div>
                   </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Monster Stats Sidebar */}
        <div className="space-y-6 lg:col-span-1">
           <div className="bg-white p-8 rounded-[40px] border border-nature-200 shadow-xl overflow-hidden relative text-nature-950">
              <h2 className="text-xl font-black uppercase tracking-tight mb-6">
                {isRtl ? 'لوحة التحكم السريع' : 'Fleet Dispatch'}
              </h2>
              <div className="space-y-4">
                {MOCK_MONSTERS.map(monster => (
                   <button 
                     key={monster.id}
                     onClick={() => setSelectedMonster(monster)}
                     className={cn(
                       "w-full text-left p-4 rounded-2xl transition-all group border",
                       selectedMonster?.id === monster.id 
                         ? "bg-nature-950 border-nature-950 text-white shadow-xl" 
                         : "bg-nature-50 border-nature-100 text-nature-900 hover:bg-white hover:border-vibrant-500 hover:shadow-lg"
                     )}
                   >
                      <div className="flex justify-between items-start mb-2">
                         <p className="text-[10px] font-black uppercase tracking-tighter opacity-60">ID: {monster.id}</p>
                         {monster.status === 'In Transit' && <div className="w-2 h-2 bg-vibrant-500 rounded-full animate-pulse" />}
                      </div>
                      <p className="text-xs font-black uppercase tracking-tight truncate">{monster.name}</p>
                      <p className={cn("text-[9px] font-bold uppercase tracking-widest mt-1", selectedMonster?.id === monster.id ? "text-vibrant-500" : "text-nature-400")}>{monster.status}</p>
                   </button>
                ))}
              </div>
           </div>

           <div className="bg-nature-700 p-8 rounded-[40px] text-white shadow-xl shadow-nature-700/20">
              <ShieldCheck className="w-10 h-10 mb-4 opacity-50" />
              <h3 className="text-lg font-black uppercase tracking-tight mb-2">Safe-Route™</h3>
              <p className="text-xs font-bold text-white/70 leading-relaxed uppercase tracking-widest mb-6">
                {isRtl ? 'بروتوكول تبريد معتمد لجميع الوحوش المتنقلة' : 'Certified cold-chain protocol for all monsters'}
              </p>
              <div className="flex items-center gap-3 p-3 bg-white/10 rounded-2xl backdrop-blur-md">
                 <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center font-black">99%</div>
                 <p className="text-[10px] font-black uppercase tracking-widest">{isRtl ? 'التزام بالموعد' : 'On-Time Compliance'}</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
