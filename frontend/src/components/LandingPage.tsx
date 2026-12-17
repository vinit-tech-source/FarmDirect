import React from 'react';
import { 
  Sprout, ArrowRight, ShieldCheck, Cpu, Activity, FileText, BarChart2, 
  Truck, CheckCircle2, Navigation, Layers, Landmark, MapPin, ExternalLink,
  Users, Building2, TrendingUp, PhoneCall, Scale, LogIn, Sparkles, UserCheck, LogOut
} from 'lucide-react';
import { LanguageSelector } from './LanguageSelector';
import { useAppText } from '../locales/useAppText';

interface LandingPageProps {
  onOpenAuth: (role?: 'FARMER' | 'WHOLESALER' | 'LOGISTICS', mode?: 'LOGIN' | 'SIGNUP', lockRole?: boolean) => void;
  onSelectRole: (role: 'FARMER' | 'WHOLESALER' | 'LOGISTICS' | 'SANDBOX' | 'MARKET') => void;
  currentUser?: {
    name: string;
    role: 'FARMER' | 'WHOLESALER' | 'LOGISTICS';
  } | null;
  onLogout?: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ 
  onOpenAuth, 
  onSelectRole,
  currentUser,
  onLogout
}) => {
  const { L } = useAppText();

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-emerald-600 selection:text-white flex flex-col">
      
      {/* 1. Main Institutional Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-slate-200 px-4 lg:px-8 py-3.5 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Brand Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group select-none transition-transform duration-300 hover:scale-[1.03] active:scale-95" 
            onClick={() => {
              if (currentUser) onSelectRole(currentUser.role);
              else onOpenAuth('FARMER');
            }}
          >
            <div className="w-10 h-10 rounded-2xl bg-[#16532b] flex items-center justify-center text-white shadow-md shadow-emerald-900/20 font-bold transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-lg group-hover:shadow-emerald-900/30">
              <Sprout className="w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-slate-900 flex items-center gap-1.5">
                {L('FarmDirect')} <span className="text-xs bg-emerald-100 text-[#16532b] px-2 py-0.5 rounded-md font-bold uppercase tracking-wider border border-emerald-300">{L('National')}</span>
              </span>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider hidden sm:block">
                {L('Direct Farm-Gate to Wholesale Exchange')}
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-2 text-xs font-bold text-slate-700">
            <button 
              onClick={() => {
                if (currentUser && currentUser.role === 'FARMER') onSelectRole('FARMER');
                else onOpenAuth('FARMER', 'LOGIN', true);
              }} 
              className="px-3 py-2 rounded-xl text-slate-700 hover:text-[#16532b] hover:bg-emerald-50 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-1.5 select-none"
            >
              <span>🧑‍🌾 {L('Kisan Portal')}</span>
            </button>
            <button 
              onClick={() => {
                if (currentUser && currentUser.role === 'WHOLESALER') onSelectRole('WHOLESALER');
                else onOpenAuth('WHOLESALER', 'LOGIN', true);
              }} 
              className="px-3 py-2 rounded-xl text-slate-700 hover:text-[#16532b] hover:bg-emerald-50 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-1.5 select-none"
            >
              <span>🏢 {L('Wholesaler Exchange')}</span>
            </button>
            <button 
              onClick={() => {
                if (currentUser) onSelectRole('LOGISTICS');
                else onOpenAuth('LOGISTICS', 'LOGIN', true);
              }} 
              className="px-3 py-2 rounded-xl text-slate-700 hover:text-[#16532b] hover:bg-emerald-50 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-1.5 select-none"
            >
              <Truck className="w-3.5 h-3.5 text-[#16532b]" />
              <span>{L('Transport & Fleet')}</span>
            </button>
            <button 
              onClick={() => onSelectRole('MARKET')} 
              className="px-3 py-2 rounded-xl text-emerald-800 hover:bg-emerald-50 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-1.5 select-none font-black"
            >
              <BarChart2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>{L('Live Mandi Rates')}</span>
            </button>
            <button 
              onClick={() => onSelectRole('SANDBOX')} 
              className="px-3 py-2 rounded-xl text-slate-600 hover:text-amber-800 hover:bg-amber-50 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-1.5 select-none"
            >
              <Activity className="w-3.5 h-3.5 text-amber-600" />
              <span>{L('Freshness Estimator')}</span>
            </button>
          </nav>

          {/* User Auth Status / Action Buttons */}
          <div className="flex items-center gap-3">
            <LanguageSelector />

            {currentUser ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onSelectRole(currentUser.role)}
                  className="group relative overflow-hidden bg-emerald-50 hover:bg-emerald-100 text-[#16532b] border border-emerald-300 text-xs font-black px-4 py-2 rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 shadow-2xs hover:shadow-md cursor-pointer select-none"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>{currentUser.name} ({currentUser.role === 'FARMER' ? 'Farmer' : currentUser.role === 'WHOLESALER' ? 'Wholesaler' : 'Fleet'})</span>
                </button>

                <button
                  onClick={onLogout}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-700 border border-slate-200 hover:border-rose-200 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer select-none"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <button 
                  onClick={() => onOpenAuth('FARMER', 'LOGIN', false)}
                  className="group relative overflow-hidden text-xs font-bold text-slate-700 hover:text-[#16532b] bg-slate-100 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 px-4 py-2 rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-2xs hover:shadow-md cursor-pointer flex items-center gap-1.5 select-none"
                >
                  <LogIn className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#16532b] transition-colors" />
                  <span>{L('Sign In')}</span>
                </button>

                <button 
                  onClick={() => onOpenAuth('FARMER', 'SIGNUP', false)}
                  className="group relative overflow-hidden bg-gradient-to-r from-[#16532b] via-[#1a6234] to-[#16532b] hover:from-[#134925] hover:to-[#175b30] text-white text-xs font-black px-5 py-2.5 rounded-xl shadow-md shadow-emerald-900/20 hover:shadow-xl hover:shadow-emerald-900/35 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-1.5 cursor-pointer select-none before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent hover:before:translate-x-full before:transition-transform before:duration-700"
                >
                  <span>{L('Get Started Free')}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </>
            )}
          </div>

        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative overflow-hidden bg-white border-b border-slate-200 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-black text-[#16532b] animate-fade-in shadow-2xs">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>{L('Zero Middlemen • Certified Dual Pricing (₹/kg & ₹/Quintal)')}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-tight">
              {L('Sell Fresh Harvests Directly.')}<br />
              <span className="text-[#16532b]">{L('Get the Price You Deserve.')}</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto">
              {L('Connect farm-gate produce directly to verified wholesale buyers across India. Backed by computer vision quality grading, real-time biological shelf-life tracking, and 50/50 logistics escrow.')}
            </p>

            {/* Dynamic Interactive Role Action CTAs (Strictly Protected - Prompts Login) */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              
              {/* Dynamic Button 1: Farmer */}
              <button
                onClick={() => {
                  if (currentUser && currentUser.role === 'FARMER') onSelectRole('FARMER');
                  else onOpenAuth('FARMER', 'LOGIN', true);
                }}
                className="group relative overflow-hidden w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-[#16532b] via-[#1d6b38] to-[#16532b] hover:from-[#124523] hover:to-[#165e31] text-white font-black text-base shadow-lg shadow-emerald-950/25 hover:shadow-2xl hover:shadow-emerald-900/40 transition-all duration-300 hover:scale-[1.05] active:scale-[0.96] active:translate-y-0.5 flex items-center justify-center gap-3 cursor-pointer ring-4 ring-emerald-500/10 hover:ring-emerald-500/30 border border-emerald-400/20 select-none touch-manipulation before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent hover:before:translate-x-full before:transition-transform before:duration-700"
              >
                <span className="text-2xl group-hover:scale-125 transition-transform duration-300">🧑‍🌾</span>
                <span>{L('Enter as Farmer (Kisan Portal)')}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300 text-emerald-300" />
              </button>

              {/* Dynamic Button 2: Wholesaler */}
              <button
                onClick={() => {
                  if (currentUser && currentUser.role === 'WHOLESALER') onSelectRole('WHOLESALER');
                  else onOpenAuth('WHOLESALER', 'LOGIN', true);
                }}
                className="group relative overflow-hidden w-full sm:w-auto px-8 py-4 rounded-2xl bg-white hover:bg-emerald-50/40 text-slate-900 font-black text-base border-2 border-slate-300 hover:border-[#16532b] shadow-md hover:shadow-2xl hover:shadow-emerald-900/15 transition-all duration-300 hover:scale-[1.05] active:scale-[0.96] active:translate-y-0.5 flex items-center justify-center gap-3 cursor-pointer ring-4 ring-slate-100 hover:ring-emerald-500/20 select-none touch-manipulation before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-emerald-500/10 before:to-transparent hover:before:translate-x-full before:transition-transform before:duration-700"
              >
                <span className="text-2xl group-hover:scale-125 transition-transform duration-300">🏢</span>
                <span>{L('Enter as Wholesaler (Trade Exchange)')}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300 text-[#16532b]" />
              </button>

              {/* Dynamic Button 3: Transport */}
              <button
                onClick={() => {
                  if (currentUser) onSelectRole('LOGISTICS');
                  else onOpenAuth('LOGISTICS', 'LOGIN', true);
                }}
                className="group relative overflow-hidden w-full sm:w-auto px-7 py-4 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 hover:from-amber-100 hover:to-orange-100 text-amber-950 font-black text-base border-2 border-amber-300 hover:border-amber-500 shadow-md hover:shadow-2xl hover:shadow-amber-900/15 transition-all duration-300 hover:scale-[1.05] active:scale-[0.96] active:translate-y-0.5 flex items-center justify-center gap-2.5 cursor-pointer ring-4 ring-amber-100 hover:ring-amber-400/30 select-none touch-manipulation before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-amber-400/20 before:to-transparent hover:before:translate-x-full before:transition-transform before:duration-700"
              >
                <Truck className="w-5 h-5 text-amber-700 group-hover:scale-125 group-hover:-rotate-6 transition-transform duration-300" />
                <span>{L('Transport Hub')}</span>
              </button>
            </div>

            {/* Quick Proof Badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 pt-3 text-xs font-bold text-slate-500 select-none">
              <span className="flex items-center gap-1.5 hover:text-slate-800 transition-colors">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {L('ICAR Standardized Dosages')}
              </span>
              <span className="flex items-center gap-1.5 hover:text-slate-800 transition-colors">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {L('Live Agmarknet APMC Auctions')}
              </span>
              <span className="flex items-center gap-1.5 hover:text-slate-800 transition-colors">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {L('Multi-Carrier Transport Integration')}
              </span>
            </div>

          </div>

          {/* Institutional Stats Banner */}
          <div className="mt-14 bg-[#f8fafc] rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-slate-200">
              <div className="space-y-1 hover:scale-105 transition-transform duration-200 cursor-default">
                <div className="text-3xl font-black text-[#16532b] font-mono">₹48.6 Cr+</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wide">{L('Direct Trade Volume')}</div>
              </div>
              <div className="space-y-1 pt-4 md:pt-0 hover:scale-105 transition-transform duration-200 cursor-default">
                <div className="text-3xl font-black text-slate-900 font-mono">14,200+</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wide">{L('Registered Farmers')}</div>
              </div>
              <div className="space-y-1 pt-4 md:pt-0 hover:scale-105 transition-transform duration-200 cursor-default">
                <div className="text-3xl font-black text-slate-900 font-mono">3,450+</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wide">{L('Verified Wholesalers')}</div>
              </div>
              <div className="space-y-1 pt-4 md:pt-0 hover:scale-105 transition-transform duration-200 cursor-default">
                <div className="text-3xl font-black text-emerald-700 font-mono">15 Mandis</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wide">{L('Connected APMC Yards')}</div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Integrated National Transport Fleet Strip */}
      <section className="bg-slate-50 border-b border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-black uppercase tracking-wider text-[#16532b] bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300 shadow-2xs">
              {L('Integrated National Multi-Carrier Transport Network')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              {L('From Hyperlocal Bike Couriers to 32-ft Intercity Freight')}
            </h2>
            <p className="text-xs text-slate-500 font-medium max-w-xl mx-auto">
              {L("Our 50/50 logistics escrow automatically integrates with India's leading on-demand aggregators and commercial fleets for seamless farm-gate dispatch.")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            
            {/* Category 1 */}
            <div 
              onClick={() => {
                if (currentUser) onSelectRole('LOGISTICS');
                else onOpenAuth('LOGISTICS', 'LOGIN', true);
              }}
              className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-3.5 hover:border-[#16532b] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group select-none"
            >
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                <Truck className="w-5 h-5 text-[#16532b] group-hover:scale-110 transition-transform" />
                <h3 className="font-black text-sm text-slate-900">{L('1. On-Demand Mini-Trucks')}</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {L('Tata Ace (Chota Hathi), Bolero Maxi Truck & 14-ft commercial vehicles for intra-city and district APMC transport.')}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['Porter', 'MOVER', 'LetsTransport', 'Lalamove', 'Blowhorn'].map(brand => (
                  <span 
                    key={brand} 
                    className="text-xs font-bold px-3 py-1 rounded-xl bg-slate-100 hover:bg-[#16532b] hover:text-white text-slate-800 border border-slate-200 transition-all duration-200 hover:scale-110 active:scale-95 shadow-2xs"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>

            {/* Category 2 */}
            <div 
              onClick={() => {
                if (currentUser) onSelectRole('LOGISTICS');
                else onOpenAuth('LOGISTICS', 'LOGIN', true);
              }}
              className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-3.5 hover:border-blue-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group select-none"
            >
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                <Navigation className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
                <h3 className="font-black text-sm text-slate-900">{L('2. Same-Day Hyperlocal Couriers')}</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {L('Under 20 kg express logistics for fresh quality test samples, pathology checks, and urgent farm supplies.')}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['Borzo (Wefast)', 'Dunzo', 'Shadowfax'].map(brand => (
                  <span 
                    key={brand} 
                    className="text-xs font-bold px-3 py-1 rounded-xl bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-900 border border-blue-200 transition-all duration-200 hover:scale-110 active:scale-95 shadow-2xs"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>

            {/* Category 3 */}
            <div 
              onClick={() => {
                if (currentUser) onSelectRole('LOGISTICS');
                else onOpenAuth('LOGISTICS', 'LOGIN', true);
              }}
              className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-3.5 hover:border-amber-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group select-none"
            >
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                <Layers className="w-5 h-5 text-[#ea580c] group-hover:scale-110 transition-transform" />
                <h3 className="font-black text-sm text-slate-900">{L('3. Long-Haul FTL Commercial Trucks')}</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {L('Full Truckload (FTL) 32-ft containers, multi-ton trailers, and inter-state trade corridors with live route tracking.')}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['Vahak', 'WheelsEye', 'BlackBuck'].map(brand => (
                  <span 
                    key={brand} 
                    className="text-xs font-bold px-3 py-1 rounded-xl bg-amber-50 hover:bg-amber-600 hover:text-white text-amber-900 border border-amber-200 transition-all duration-200 hover:scale-110 active:scale-95 shadow-2xs"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>

          </div>

          <div className="text-center pt-3">
            <button
              onClick={() => {
                if (currentUser) onSelectRole('LOGISTICS');
                else onOpenAuth('LOGISTICS', 'LOGIN', true);
              }}
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-emerald-50 text-[#16532b] font-black text-xs border border-emerald-300 shadow-2xs hover:shadow-md hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer select-none"
            >
              <span>{L('Explore full Transport Command Center & Live Google Maps tracking')}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. How It Works (Institutional Protocol) */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-black text-slate-900">{L('How FarmDirect Works')}</h2>
            <p className="text-sm text-slate-500 font-medium max-w-xl mx-auto">
              {L('Three simple steps connecting Indian farmers directly with verified wholesale buyers.')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div 
              onClick={() => {
                if (currentUser && currentUser.role === 'FARMER') onSelectRole('FARMER');
                else onOpenAuth('FARMER', 'LOGIN', true);
              }}
              className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-4 hover:border-[#16532b] hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer select-none group"
            >
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#16532b] flex items-center justify-center font-black text-lg group-hover:scale-110 transition-transform">
                1
              </div>
              <h3 className="text-lg font-black text-slate-900 group-hover:text-[#16532b] transition-colors">{L('Automated Crop Quality Grading')}</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                {L('Upload a harvest photo to verify ripeness, detect surface defects, and receive an instant fair market price recommendation.')}
              </p>
            </div>

            <div 
              onClick={() => onSelectRole('SANDBOX')}
              className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-4 hover:border-amber-500 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer select-none group"
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-black text-lg group-hover:scale-110 transition-transform">
                2
              </div>
              <h3 className="text-lg font-black text-slate-900 group-hover:text-amber-800 transition-colors">{L('Real-Time Freshness & Spoilage Protection')}</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                {L('Continuously tracks produce shelf life using harvest timing and live route weather to route perishable crops safely before quality drops.')}
              </p>
            </div>

            <div 
              onClick={() => {
                if (currentUser && currentUser.role === 'WHOLESALER') onSelectRole('WHOLESALER');
                else onOpenAuth('WHOLESALER', 'LOGIN', true);
              }}
              className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-4 hover:border-blue-500 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer select-none group"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center font-black text-lg group-hover:scale-110 transition-transform">
                3
              </div>
              <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-700 transition-colors">{L('50/50 Multi-Carrier Freight Escrow')}</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                {L('Wholesaler locks total trade + freight in digital escrow. Driver receives 100% advance. Farmer pays zero upfront cash—settled automatically upon safe farm-to-mandi delivery.')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Footer */}
      <footer className="mt-auto bg-slate-900 text-white py-10 px-4 sm:px-6 lg:px-8 border-t border-slate-800 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#16532b] flex items-center justify-center text-white font-bold">
              <Sprout className="w-5 h-5" />
            </div>
            <div>
              <span className="font-black text-sm text-white">{L('FarmDirect Technologies')}</span>
              <p className="text-[11px] text-slate-400">{L('Institutional Direct Agricultural Exchange Protocol')}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-slate-400 font-bold flex-wrap">
            <button 
              onClick={() => {
                if (currentUser && currentUser.role === 'FARMER') onSelectRole('FARMER');
                else onOpenAuth('FARMER', 'LOGIN', true);
              }} 
              className="hover:text-white hover:scale-105 active:scale-95 transition-all px-2 py-1 rounded-lg cursor-pointer"
            >
              {L('Kisan Portal')}
            </button>
            <button 
              onClick={() => {
                if (currentUser && currentUser.role === 'WHOLESALER') onSelectRole('WHOLESALER');
                else onOpenAuth('WHOLESALER', 'LOGIN', true);
              }} 
              className="hover:text-white hover:scale-105 active:scale-95 transition-all px-2 py-1 rounded-lg cursor-pointer"
            >
              {L('Wholesaler Exchange')}
            </button>
            <button 
              onClick={() => {
                if (currentUser) onSelectRole('LOGISTICS');
                else onOpenAuth('LOGISTICS', 'LOGIN', true);
              }} 
              className="hover:text-white hover:scale-105 active:scale-95 transition-all px-2 py-1 rounded-lg cursor-pointer"
            >
              {L('Transport Networks')}
            </button>
            <button 
              onClick={() => onSelectRole('MARKET')} 
              className="hover:text-white hover:scale-105 active:scale-95 transition-all px-2 py-1 rounded-lg cursor-pointer"
            >
              {L('Agmarknet Rates')}
            </button>
          </div>

          <div className="text-slate-500 font-mono text-[11px]">
            {L('© 2026 FarmDirect · Built for Indian Agricultural Trade')}
          </div>
        </div>
      </footer>

    </div>
  );
};
