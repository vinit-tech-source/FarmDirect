import React, { useState } from 'react';
import { 
  Sprout, ArrowRight, ArrowLeft, ShieldCheck, User, Phone, Lock, 
  MapPin, CheckCircle2, Building2, Truck, Sparkles, KeyRound, 
  Leaf, TrendingUp, BarChart2, Shield, Eye, Clock, Award, AlertCircle
} from 'lucide-react';
import { LanguageSelector } from './LanguageSelector';
import { useAppText } from '../locales/useAppText';
import { api } from '../api';

interface AuthPageProps {
  initialRole?: 'FARMER' | 'WHOLESALER' | 'LOGISTICS';
  initialMode?: 'LOGIN' | 'SIGNUP';
  lockRole?: boolean;
  onBackToHome: () => void;
  onLoginSuccess: (user: {
    userId?: number;
    name: string;
    phone: string;
    role: 'FARMER' | 'WHOLESALER' | 'LOGISTICS';
    location: string;
  }) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({
  initialRole = 'FARMER',
  initialMode = 'LOGIN',
  lockRole = false,
  onBackToHome,
  onLoginSuccess
}) => {
  const { L } = useAppText();
  const [authMode, setAuthMode] = useState<'LOGIN' | 'SIGNUP'>(initialMode);
  const [selectedRole, setSelectedRole] = useState<'FARMER' | 'WHOLESALER' | 'LOGISTICS'>(initialRole);
  
  // Credentials state
  const [name, setName] = useState(
    initialRole === 'FARMER' ? 'Ramesh Patel' : initialRole === 'WHOLESALER' ? 'Amit Agarwal' : 'Santosh Gite'
  );
  const [phone, setPhone] = useState(
    initialRole === 'FARMER' ? '+91 98221 45892' : initialRole === 'WHOLESALER' ? '+91 91673 89210' : '+91 94220 81234'
  );
  const [password, setPassword] = useState('123456');
  const [location, setLocation] = useState(
    initialRole === 'FARMER' ? 'Nashik District, Maharashtra' : initialRole === 'WHOLESALER' ? 'Vashi APMC, Navi Mumbai' : 'Pimpalgaon APMC Yard, Nashik'
  );
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRoleChange = (role: 'FARMER' | 'WHOLESALER' | 'LOGISTICS') => {
    setSelectedRole(role);
    setAuthError(null);
    if (role === 'FARMER') {
      setName('Ramesh Patel');
      setPhone('+91 98221 45892');
      setLocation('Nashik District, Maharashtra');
    } else if (role === 'WHOLESALER') {
      setName('Amit Agarwal');
      setPhone('+91 91673 89210');
      setLocation('Vashi APMC, Navi Mumbai');
    } else {
      setName('Santosh Gite');
      setPhone('+91 94220 81234');
      setLocation('Pimpalgaon APMC Yard, Nashik');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setIsSubmitting(true);
    try {
      if (authMode === 'SIGNUP') {
        const res = await api.signup({
          name: name.trim(),
          phone: phone.trim(),
          password: password.trim(),
          role: selectedRole,
          location: location.trim() || 'Maharashtra'
        });
        onLoginSuccess({
          userId: res.user_id,
          name: res.name,
          phone: res.phone,
          role: res.role,
          location: res.location
        });
      } else {
        const res = await api.login({
          username: name.trim(),
          password: password.trim(),
          role: selectedRole
        });
        onLoginSuccess({
          userId: res.user_id,
          name: res.name,
          phone: res.phone,
          role: res.role,
          location: res.location
        });
      }
    } catch (err: any) {
      const detail = err?.response?.data?.detail;
      setAuthError(typeof detail === 'string' ? detail : 'Invalid credentials or account not registered.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickDemo = async (role: 'FARMER' | 'WHOLESALER' | 'LOGISTICS') => {
    setAuthError(null);
    setIsSubmitting(true);
    const presetUser =
      role === 'FARMER'
        ? { username: 'Ramesh Patel', phone: '+919876543210', location: 'Nashik' }
        : role === 'WHOLESALER'
        ? { username: 'Amit Agarwal', phone: '+919167389210', location: 'Vashi APMC, Navi Mumbai' }
        : { username: 'Santosh Gite', phone: '+919422081234', location: 'Pimpalgaon APMC Yard, Nashik' };
    try {
      const res = await api.login({ username: presetUser.username, password: '123456', role });
      onLoginSuccess({
        userId: res.user_id,
        name: res.name,
        phone: res.phone,
        role: res.role,
        location: res.location
      });
    } catch {
      onLoginSuccess({
        name: presetUser.username,
        phone: presetUser.phone,
        role,
        location: presetUser.location
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans flex flex-col lg:flex-row selection:bg-emerald-600 selection:text-white">
      
      {/* LEFT COLUMN: AgriTech Branding & Value Proposition (Desktop) */}
      <div className="lg:w-5/12 bg-gradient-to-br from-[#124523] via-[#16532b] to-[#0d3319] text-white p-8 lg:p-12 flex flex-col justify-between relative overflow-hidden">
        
        {/* Background decorative glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none" />

        {/* Top Branding */}
        <div className="relative z-10 space-y-6">
          <div 
            onClick={onBackToHome}
            className="inline-flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20 shadow-md group-hover:scale-105 transition-transform duration-300">
              <Sprout className="w-6 h-6 text-emerald-300" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
                {L('FarmDirect')} <span className="text-[10px] bg-emerald-400/20 text-emerald-300 border border-emerald-400/30 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">{L('National')}</span>
              </span>
              <p className="text-[11px] text-emerald-200/80 font-medium">{L('Direct Farm-Gate to Wholesale Exchange')}</p>
            </div>
          </div>

          <div className="space-y-3 pt-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-200 text-xs font-bold border border-emerald-400/30">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" /> {L('Zero Middlemen • Verified APMC Mandis')}
            </span>
            <h1 className="text-3xl lg:text-4xl font-black text-white leading-tight">
              {L("India's Premier Digital Agricultural Marketplace.")}
            </h1>
            <p className="text-emerald-100/90 text-sm leading-relaxed font-normal">
              {L('Empowering 14,000+ farmers and 3,400+ wholesale traders with computer vision quality grading, dual-unit pricing, and integrated 50/50 logistics escrow.')}
            </p>
          </div>
        </div>

        {/* Middle Feature Highlights */}
        <div className="relative z-10 my-8 space-y-4">
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-400/20 text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-black text-white">{L('AI Crop Quality Grading')}</h4>
              <p className="text-xs text-emerald-100/80 mt-0.5">
                {L('Instant quality verification from harvest photographs with automated Grade A/B pricing guidance.')}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-400/20 text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
              <BarChart2 className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-black text-white">{L('Live Agmarknet & e-NAM Benchmarks')}</h4>
              <p className="text-xs text-emerald-100/80 mt-0.5">
                Real-time price intelligence across Lasalgaon, Azadpur, Vashi, and 12+ national mandis.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-400/20 text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
              <Truck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-black text-white">{L('Multi-Carrier Logistics Integration')}</h4>
              <p className="text-xs text-emerald-100/80 mt-0.5">
                On-demand mini-trucks, hyperlocal couriers, and FTL long-haul carriers with live Google Maps routing.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Stat Strip */}
        <div className="relative z-10 pt-6 border-t border-white/15 flex items-center justify-between text-xs text-emerald-200/90 font-mono">
          <div>
            <span className="block font-black text-lg text-white font-sans">₹48.6 Cr+</span>
            <span>{L('Settled Volume')}</span>
          </div>
          <div className="h-8 w-px bg-white/20" />
          <div>
            <span className="block font-black text-lg text-white font-sans">14,200+</span>
            <span>{L('Active Farmers')}</span>
          </div>
          <div className="h-8 w-px bg-white/20" />
          <div>
            <span className="block font-black text-lg text-white font-sans">15 APMC</span>
            <span>{L('Mandi Yards')}</span>
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: Interactive Sign In / Sign Up Form */}
      <div className="lg:w-7/12 flex flex-col justify-between p-6 sm:p-10 lg:p-16 max-w-2xl mx-auto w-full">
        
        {/* Top Action Bar */}
        <div className="flex items-center justify-between pb-6 border-b border-slate-200">
          <button
            onClick={onBackToHome}
            className="group flex items-center gap-2 text-xs font-black text-slate-700 hover:text-[#16532b] bg-white hover:bg-emerald-50 px-4 py-2.5 rounded-xl border border-slate-200 hover:border-emerald-300 shadow-2xs hover:shadow-md transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>{L('Back to Home')}</span>
          </button>

          <LanguageSelector />
        </div>

        {/* Main Form Box */}
        <div className="my-auto py-8 space-y-6">
          
          {/* Header Title & Tab Switcher */}
          <div className="space-y-4">
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">
                {authMode === 'LOGIN' ? L('Sign In to FarmDirect') : L('Create Your Account')}
              </h2>
              <p className="text-xs text-slate-500 font-medium mt-1">
                {authMode === 'LOGIN' 
                  ? L('Select your role and enter credentials to access your dashboard')
                  : L('Join the direct agricultural network connecting Indian growers and buyers')}
              </p>
            </div>

            {/* Tab Pill Switcher */}
            <div className="flex items-center p-1.5 bg-slate-100 rounded-2xl border border-slate-200 text-xs font-bold">
              <button
                type="button"
                onClick={() => setAuthMode('LOGIN')}
                className={`flex-1 py-2.5 rounded-xl transition-all duration-200 cursor-pointer ${
                  authMode === 'LOGIN'
                    ? 'bg-white text-slate-900 shadow-sm font-black'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {L('Sign In (Existing User)')}
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('SIGNUP')}
                className={`flex-1 py-2.5 rounded-xl transition-all duration-200 cursor-pointer ${
                  authMode === 'SIGNUP'
                    ? 'bg-white text-slate-900 shadow-sm font-black'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {L('Create New Account (Sign Up)')}
              </button>
            </div>
          </div>

          {/* Form Element */}
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* 1. Role Selection Grid (Hidden/Scoped when user entered from a specific role button) */}
            {lockRole ? (
              <div className="p-3.5 rounded-2xl border-2 border-[#16532b]/30 bg-emerald-50/70 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">
                    {selectedRole === 'FARMER' ? '🧑‍🌾' : selectedRole === 'WHOLESALER' ? '🏢' : '🚚'}
                  </span>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 block">
                      {L('Selected Portal')}
                    </span>
                    <span className="text-sm font-black text-slate-900">
                      {selectedRole === 'FARMER'
                        ? L('Farmer')
                        : selectedRole === 'WHOLESALER'
                        ? L('Wholesaler')
                        : L('Transport')}
                    </span>
                  </div>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-white text-[#16532b] border border-emerald-200">
                  {selectedRole === 'FARMER'
                    ? L('Sell Harvests')
                    : selectedRole === 'WHOLESALER'
                    ? L('Buy & Trade')
                    : L('Fleet Run')}
                </span>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-black text-slate-700 uppercase tracking-wide">
                    {L('Step 1: Choose Your Portal Role')}
                  </label>
                  <span className="text-[10px] text-emerald-800 font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    {L('Select One')}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  
                  {/* Role 1: Farmer */}
                  <button
                    type="button"
                    onClick={() => handleRoleChange('FARMER')}
                    className={`p-4 rounded-2xl border-2 text-center transition-all duration-200 cursor-pointer flex flex-col items-center gap-1.5 hover:scale-[1.03] active:scale-[0.97] ${
                      selectedRole === 'FARMER'
                        ? 'border-[#16532b] bg-emerald-50 text-slate-900 shadow-md ring-2 ring-[#16532b]/20 font-black'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 font-bold'
                    }`}
                  >
                    <span className="text-3xl">🧑‍🌾</span>
                    <span className="text-xs font-black text-slate-900">{L('Farmer')}</span>
                    <span className="text-[10px] text-emerald-700 font-medium">{L('Sell Harvests')}</span>
                  </button>

                  {/* Role 2: Wholesaler */}
                  <button
                    type="button"
                    onClick={() => handleRoleChange('WHOLESALER')}
                    className={`p-4 rounded-2xl border-2 text-center transition-all duration-200 cursor-pointer flex flex-col items-center gap-1.5 hover:scale-[1.03] active:scale-[0.97] ${
                      selectedRole === 'WHOLESALER'
                        ? 'border-[#16532b] bg-emerald-50 text-slate-900 shadow-md ring-2 ring-[#16532b]/20 font-black'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 font-bold'
                    }`}
                  >
                    <span className="text-3xl">🏢</span>
                    <span className="text-xs font-black text-slate-900">{L('Wholesaler')}</span>
                    <span className="text-[10px] text-amber-700 font-medium">{L('Buy & Trade')}</span>
                  </button>

                  {/* Role 3: Logistics */}
                  <button
                    type="button"
                    onClick={() => handleRoleChange('LOGISTICS')}
                    className={`p-4 rounded-2xl border-2 text-center transition-all duration-200 cursor-pointer flex flex-col items-center gap-1.5 hover:scale-[1.03] active:scale-[0.97] ${
                      selectedRole === 'LOGISTICS'
                        ? 'border-[#16532b] bg-emerald-50 text-slate-900 shadow-md ring-2 ring-[#16532b]/20 font-black'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 font-bold'
                    }`}
                  >
                    <span className="text-3xl">🚚</span>
                    <span className="text-xs font-black text-slate-900">{L('Transport')}</span>
                    <span className="text-[10px] text-blue-700 font-medium">{L('Fleet Run')}</span>
                  </button>

                </div>
              </div>
            )}

            {/* 2. Credentials Input Fields */}
            <div className="space-y-4 pt-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-black text-slate-700 uppercase tracking-wide">
                  {lockRole ? L('Enter Credentials') : L('Step 2: Enter Credentials')}
                </label>
                <span className="text-[10px] text-emerald-700 font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> {L('Verified Portal Access')}
                </span>
              </div>

              {/* Username / Full Name */}
              <div>
                <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                  {authMode === 'LOGIN' ? L('Username') : L('Full Name / Enterprise Name')}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900 outline-none focus:ring-2 focus:ring-[#16532b] focus:border-[#16532b] shadow-2xs transition-all"
                    placeholder={authMode === 'LOGIN' ? L('Enter username') : L('Full Name / Enterprise Name')}
                    required
                  />
                </div>
              </div>

              {/* Password (Always shown; in LOGIN mode only Username + Password are shown) */}
              {authMode === 'LOGIN' ? (
                <div>
                  <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                    {L('Password')}
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900 outline-none focus:ring-2 focus:ring-[#16532b] focus:border-[#16532b] shadow-2xs transition-all"
                      placeholder={L('Enter password')}
                      required
                    />
                  </div>
                </div>
              ) : (
                <>
                  {/* Mobile Number & Password Grid (Sign Up only) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                        {L('Mobile Number (WhatsApp)')}
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                        <input
                          type="text"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900 outline-none focus:ring-2 focus:ring-[#16532b] focus:border-[#16532b] shadow-2xs transition-all"
                          placeholder="+91 98221 00000"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                        {L('Security PIN / Password')}
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                        <input
                          type="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900 outline-none focus:ring-2 focus:ring-[#16532b] focus:border-[#16532b] shadow-2xs transition-all"
                          placeholder={L('Enter password')}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* District / Mandi Location (Sign Up only) */}
                  <div>
                    <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                      {L('District / APMC Mandi Location')}
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900 outline-none focus:ring-2 focus:ring-[#16532b] focus:border-[#16532b] shadow-2xs transition-all"
                        placeholder="e.g. Nashik District, Maharashtra"
                        required
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* 3. Primary Action Button */}
            {authError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="group relative overflow-hidden w-full py-4 rounded-2xl bg-gradient-to-r from-[#16532b] via-[#1b6534] to-[#16532b] hover:from-[#124523] hover:to-[#165e31] disabled:opacity-60 text-white font-black text-sm shadow-lg shadow-emerald-950/20 hover:shadow-2xl hover:shadow-emerald-900/35 transition-all duration-300 hover:scale-[1.02] active:scale-[0.97] flex items-center justify-center gap-2 cursor-pointer border border-emerald-400/20 ring-4 ring-emerald-500/10 hover:ring-emerald-500/30 select-none before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent hover:before:translate-x-full before:transition-transform before:duration-700"
            >
              <span>
                {authMode === 'LOGIN'
                  ? selectedRole === 'FARMER'
                    ? L('Enter as Kisan (Farmer) →')
                    : selectedRole === 'WHOLESALER'
                    ? L('Enter as Wholesaler (Trader) →')
                    : L('Enter as Transport Carrier →')
                  : L('Create Account & Enter Portal →')}
              </span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300 text-emerald-300" />
            </button>

            {/* 4. Quick Portal Sign-In */}
            <div className="pt-4 border-t border-slate-200 space-y-2.5">
              <span className="text-[11px] uppercase font-black tracking-wider text-slate-400 block text-center">
                {L('Quick Account Access:')}
              </span>
              <div className={`grid gap-2.5 ${lockRole ? 'grid-cols-1' : 'grid-cols-3'}`}>
                {(!lockRole || selectedRole === 'FARMER') && (
                  <button
                    type="button"
                    onClick={() => handleQuickDemo('FARMER')}
                    className="py-3 px-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-[#16532b] text-xs font-black border border-emerald-200 hover:border-emerald-300 transition-all duration-200 flex flex-col items-center justify-center gap-1 cursor-pointer shadow-2xs hover:scale-105 active:scale-95"
                  >
                    <span className="text-base">🧑‍🌾</span>
                    <span>{L('Ramesh (Farmer)')}</span>
                  </button>
                )}

                {(!lockRole || selectedRole === 'WHOLESALER') && (
                  <button
                    type="button"
                    onClick={() => handleQuickDemo('WHOLESALER')}
                    className="py-3 px-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-black border border-amber-200 hover:border-amber-300 transition-all duration-200 flex flex-col items-center justify-center gap-1 cursor-pointer shadow-2xs hover:scale-105 active:scale-95"
                  >
                    <span className="text-base">🏢</span>
                    <span>{L('Amit (Wholesaler)')}</span>
                  </button>
                )}

                {(!lockRole || selectedRole === 'LOGISTICS') && (
                  <button
                    type="button"
                    onClick={() => handleQuickDemo('LOGISTICS')}
                    className="py-3 px-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-900 text-xs font-black border border-blue-200 hover:border-blue-300 transition-all duration-200 flex flex-col items-center justify-center gap-1 cursor-pointer shadow-2xs hover:scale-105 active:scale-95"
                  >
                    <span className="text-base">🚚</span>
                    <span>{L('Santosh (Fleet)')}</span>
                  </button>
                )}
              </div>
            </div>

          </form>

        </div>

        {/* Institutional Footer */}
        <div className="pt-6 border-t border-slate-200 text-center text-[11px] text-slate-400 font-mono space-y-1">
          <p className="flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            {L('256-bit Encrypted Session • Verified APMC Network')}
          </p>
          <p>© 2026 {L('FarmDirect Technologies. Direct Agricultural Trade Network.')}</p>
        </div>

      </div>

    </div>
  );
};
export default AuthPage;

