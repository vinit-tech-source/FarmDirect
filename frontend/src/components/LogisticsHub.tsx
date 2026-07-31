import React, { useState } from 'react';
import { 
  Sprout, Truck, ShieldCheck, Clock, PhoneCall, ArrowRight, 
  LayoutDashboard, User, ShoppingBag, MessageSquare, CreditCard, 
  Bell, Settings, LogOut, Globe 
} from 'lucide-react';
import { AiShelfLifeRouting } from './AiShelfLifeRouting';
import { LiveTransportMap } from './LiveTransportMap';

interface LogisticsHubProps {
  onNavigateToRole: (view: 'LANDING' | 'FARMER' | 'WHOLESALER' | 'LOGISTICS' | 'SANDBOX') => void;
  isEmbedded?: boolean;
  role?: 'FARMER' | 'WHOLESALER';
}

export const LogisticsHub: React.FC<LogisticsHubProps> = ({ onNavigateToRole, isEmbedded = false, role = 'WHOLESALER' }) => {
  const [activeTab, setActiveTab] = useState<'TRACKING' | 'FLEET' | 'BOOK'>('TRACKING');
  const [expandedMap, setExpandedMap] = useState<string | null>('TR-8492');

  return (
    <div className={isEmbedded ? "w-full" : "min-h-screen flex bg-[#f8fafc]"}>
      
      {/* Left Sidebar matching exact Screenshot 4 (#f97316 Orange) */}
      {!isEmbedded && (
      <aside className="w-64 bg-[#f97316] text-white flex flex-col justify-between p-5 shrink-0 hidden md:flex min-h-screen shadow-xl z-20">
        <div className="space-y-6">
          {/* Logo + Subtitle */}
          <div>
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigateToRole('LANDING')}>
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#f97316] shadow font-bold">
                <Sprout className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">FarmDirect</span>
            </div>
            <p className="text-[10px] font-extrabold uppercase text-orange-200 tracking-wider mt-1.5 ml-1">
              WHOLESALER PANEL
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1 pt-2">
            <button
              onClick={() => onNavigateToRole('WHOLESALER')}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-orange-100 hover:bg-white/10 hover:text-white transition-all"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => {}}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-orange-100 hover:bg-white/10 hover:text-white transition-all"
            >
              <User className="w-4 h-4" />
              <span>My Profile</span>
            </button>

            <button
              onClick={() => onNavigateToRole('WHOLESALER')}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-orange-100 hover:bg-white/10 hover:text-white transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Browse Crops</span>
            </button>

            <button
              onClick={() => {}}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-orange-100 hover:bg-white/10 hover:text-white transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>My Requests</span>
            </button>

            <button
              onClick={() => {}}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold bg-[#ea580c] text-white shadow-md border border-white/10 transition-all"
            >
              <Truck className="w-4 h-4" />
              <span>Logistics Routing</span>
            </button>

            <button
              onClick={() => {}}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-orange-100 hover:bg-white/10 hover:text-white transition-all"
            >
              <CreditCard className="w-4 h-4" />
              <span>Payments</span>
            </button>
          </nav>
        </div>

        {/* Bottom Sidebar Items */}
        <div className="space-y-4 pt-4 border-t border-white/15">
          <div className="space-y-1">
            <button 
              onClick={() => {}}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-orange-100 hover:bg-white/10 transition-all"
            >
              <Bell className="w-4 h-4 text-white" />
              <span>Notifications</span>
            </button>

            <button 
              onClick={() => onNavigateToRole('SANDBOX')}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-yellow-200 hover:bg-white/10 transition-all"
            >
              <Settings className="w-4 h-4" />
              <span>AI Routing Sandbox</span>
            </button>

            <button 
              onClick={() => onNavigateToRole('LANDING')}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-red-200 hover:bg-white/10 transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>

          <div className="flex items-center justify-between bg-white/15 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer">
            <div className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-white" />
              <span>English</span>
            </div>
            <span className="text-[10px]">▼</span>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <div className="w-10 h-10 rounded-full bg-white text-[#f97316] font-extrabold flex items-center justify-center text-sm shadow">
              AA
            </div>
            <div className="overflow-hidden">
              <h4 className="text-sm font-extrabold text-white truncate">Amit Agarwal</h4>
              <p className="text-[11px] text-orange-200 truncate">My Profile</p>
            </div>
          </div>
        </div>
      </aside>
      )}

      {/* Main Content Area matching exact Screenshot 4 */}
      <main className={`${isEmbedded ? 'flex-1' : 'flex-1 overflow-y-auto'} p-4 sm:p-8 space-y-7 animate-fade-in-up`}>
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
              Transport & Logistics
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {!isEmbedded && (
              <button
                onClick={() => onNavigateToRole('FARMER')}
                className="bg-green-50 hover:bg-green-100 text-[#16532b] border border-green-300 text-xs font-bold px-3.5 py-2 rounded-xl transition-all shadow-sm flex items-center gap-1.5"
              >
                <span>Switch to Farmer View</span>
                <span>🧑‍🌾</span>
              </button>
            )}

            {!isEmbedded && (
              <div className="hidden sm:flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-gray-200 text-xs font-bold shadow-sm">
                <span>English</span>
                <span className="text-[10px]">▼</span>
              </div>
            )}
          </div>
        </div>

        {/* 3 Top Metric Cards exactly matching Screenshot 4 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="ui-card p-5 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
              <Truck className="w-7 h-7" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-gray-900">2</div>
              <p className="text-xs font-bold text-gray-500 mt-0.5">Active Deliveries</p>
            </div>
          </div>

          <div className="ui-card p-5 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center text-green-600 shrink-0">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-gray-900">5</div>
              <p className="text-xs font-bold text-gray-500 mt-0.5">Verified Drivers</p>
            </div>
          </div>

          <div className="ui-card p-5 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
              <Clock className="w-7 h-7" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-gray-900">4 hrs</div>
              <p className="text-xs font-bold text-gray-500 mt-0.5">Avg. Booking Time</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs matching exact Screenshot 4 (`Live Tracking / My Fleet / Book Platform Truck`) */}
        <div className="ui-card p-2 bg-white flex items-center justify-around border border-gray-200">
          <button
            onClick={() => setActiveTab('TRACKING')}
            className={`flex-1 py-3 text-sm font-extrabold text-center transition-all ${
              activeTab === 'TRACKING'
                ? 'text-[#166534] border-b-2 border-[#166534]'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            AI Routing Matchmaker
          </button>

          <button
            onClick={() => setActiveTab('FLEET')}
            className={`flex-1 py-3 text-sm font-extrabold text-center transition-all ${
              activeTab === 'FLEET'
                ? 'text-[#166534] border-b-2 border-[#166534]'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            My Fleet
          </button>

          <button
            onClick={() => setActiveTab('BOOK')}
            className={`flex-1 py-3 text-sm font-extrabold text-center transition-all ${
              activeTab === 'BOOK'
                ? 'text-[#166534] border-b-2 border-[#166534]'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Book Platform Truck
          </button>
        </div>

        {/* In Transit (2) Section exactly matching Screenshot 4 */}
        <div className="space-y-5">
          <h3 className="text-xl font-extrabold text-gray-900">In Transit (2)</h3>

          {/* Delivery Card 1 (`Trip #TR-8492` ON SCHEDULE) */}
          <div className="ui-card p-6 bg-white space-y-6">
            
            {/* Top row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
              <div>
                <span className="text-[11px] font-extrabold text-green-700 bg-green-50 px-2.5 py-1 rounded-md tracking-wider uppercase border border-green-200">
                  ON SCHEDULE
                </span>
                <h4 className="text-lg font-extrabold text-gray-900 mt-1">Trip #TR-8492</h4>
              </div>
              <div className="text-right">
                <p className="text-[11px] uppercase font-bold text-gray-400">ETA</p>
                <p className="text-base font-extrabold text-gray-900">Today, 4:30 PM</p>
              </div>
            </div>

            {/* Middle Route & Driver box matching exact layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              
              {/* Route bar (8 cols) */}
              <div className="lg:col-span-8 space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-gray-700">
                  <span>Nashik Farm</span>
                  <span>Mumbai Market</span>
                </div>
                <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden relative">
                  <div className="bg-[#166534] h-full w-4/5 rounded-full transition-all duration-1000"></div>
                </div>
                <div className="flex justify-between items-center text-[11px] text-gray-500 font-semibold">
                  <span>Departed 08:00 AM</span>
                  <span>160 km total</span>
                </div>
              </div>

              {/* Driver right card (4 cols) matching Screenshot 4 (`Vikas Singh MH-15-AB-1234 📞`) */}
              <div className="lg:col-span-4 bg-blue-50/70 p-3.5 rounded-2xl border border-blue-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-extrabold flex items-center justify-center text-sm shadow-sm shrink-0">
                    V
                  </div>
                  <div className="overflow-hidden">
                    <h5 className="font-extrabold text-sm text-gray-900 truncate">Vikas Singh</h5>
                    <p className="text-xs text-gray-600 font-mono">MH-15-AB-1234</p>
                  </div>
                </div>
                <button 
                  onClick={() => alert("Simulated Call to Driver Vikas Singh (+91 94220 81234)")}
                  className="w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shadow-md transition-transform transform hover:scale-105 shrink-0"
                  title="Call Driver Vikas Singh"
                >
                  <PhoneCall className="w-4 h-4" />
                </button>
              </div>

            </div>

            {/* Bottom Cargo/Buyer row matching exact Screenshot 4 */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-gray-100">
              <div className="flex flex-wrap items-center gap-3">
                <div className="bg-gray-100 px-3.5 py-2 rounded-xl text-xs">
                  <span className="text-gray-400 font-bold uppercase text-[10px] block">CARGO</span>
                  <span className="font-extrabold text-gray-900">500 kg • Red Tomatoes</span>
                </div>

                <div className="bg-gray-100 px-3.5 py-2 rounded-xl text-xs">
                  <span className="text-gray-400 font-bold uppercase text-[10px] block">BUYER</span>
                  <span className="font-extrabold text-gray-900">Amit Agarwal</span>
                </div>
              </div>

              <button
                onClick={() => setExpandedMap(expandedMap === 'TR-8492' ? null : 'TR-8492')}
                className="text-sm font-extrabold text-[#166534] hover:text-green-800 flex items-center gap-1 group"
              >
                <span>{expandedMap === 'TR-8492' ? 'Hide Routing Logic' : 'View Routing Logic'}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* Interactive Expanded Map Simulation when clicking View Routing Logic */}
            {expandedMap === 'TR-8492' && (
              <div className="space-y-4">
                <AiShelfLifeRouting 
                  farmerLocation="Nashik Farm"
                  wholesalerLocation="Mumbai Market"
                  distanceKm={160}
                  predictedShelfLifeHours={48}
                />
                <LiveTransportMap 
                  farmerLocation="Nashik Farm"
                  wholesalerLocation="Mumbai Market"
                  distanceKm={160}
                  farmerShareRs={1400}
                  wholesalerShareRs={1400}
                  activeDrivers={4}
                />
              </div>
            )}

          </div>

          {/* Delivery Card 2 (`Trip #TR-8411` DELAYED +30M) matching exact Screenshot 4 */}
          <div className="ui-card p-6 bg-white space-y-6">
            
            {/* Top row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
              <div>
                <span className="text-[11px] font-extrabold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md tracking-wider uppercase border border-amber-200">
                  DELAYED (+30M)
                </span>
                <h4 className="text-lg font-extrabold text-gray-900 mt-1">Trip #TR-8411</h4>
              </div>
              <div className="text-right">
                <p className="text-[11px] uppercase font-bold text-gray-400">ETA</p>
                <p className="text-base font-extrabold text-gray-900">Today, 8:15 PM</p>
              </div>
            </div>

            {/* Middle Route bar */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-gray-700">
                <span>Pune Warehouse</span>
                <span>Satara Market</span>
              </div>
              <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden relative">
                <div className="bg-amber-500 h-full w-1/3 rounded-full transition-all duration-1000"></div>
              </div>
              <div className="flex justify-between items-center text-[11px] text-gray-500 font-semibold">
                <span>Departed 02:00 PM</span>
                <span>120 km total</span>
              </div>
            </div>

            {/* Bottom Cargo/Buyer row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-gray-100">
              <div className="flex flex-wrap items-center gap-3">
                <div className="bg-gray-100 px-3.5 py-2 rounded-xl text-xs">
                  <span className="text-gray-400 font-bold uppercase text-[10px] block">CARGO</span>
                  <span className="font-extrabold text-gray-900">20 Quintal • Red Onions</span>
                </div>

                <div className="bg-gray-100 px-3.5 py-2 rounded-xl text-xs">
                  <span className="text-gray-400 font-bold uppercase text-[10px] block">BUYER</span>
                  <span className="font-extrabold text-gray-900">Suresh Traders</span>
                </div>
              </div>

              <button
                onClick={() => setExpandedMap(expandedMap === 'TR-8411' ? null : 'TR-8411')}
                className="text-sm font-extrabold text-gray-600 hover:text-gray-900 flex items-center gap-1 group"
              >
                <span>{expandedMap === 'TR-8411' ? 'Hide Live Map' : 'View Live Map'}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {expandedMap === 'TR-8411' && (
              <LiveTransportMap 
                farmerLocation="Pune Warehouse"
                wholesalerLocation="Satara Market"
                distanceKm={120}
                farmerShareRs={1800}
                wholesalerShareRs={1800}
                activeDrivers={2}
              />
            )}

          </div>

        </div>

      </main>

    </div>
  );
};
