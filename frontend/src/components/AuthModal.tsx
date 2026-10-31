import React, { useState } from 'react';
import { 
  Sprout, X, ShieldCheck, ArrowRight, User, Phone, Lock, 
  MapPin, CheckCircle2, Building2, Truck, Sparkles, KeyRound
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultRole?: 'FARMER' | 'WHOLESALER' | 'LOGISTICS';
  onLoginSuccess: (user: {
    name: string;
    phone: string;
    role: 'FARMER' | 'WHOLESALER' | 'LOGISTICS';
    location: string;
  }) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  defaultRole = 'FARMER',
  onLoginSuccess
}) => {
  const [authMode, setAuthMode] = useState<'LOGIN' | 'SIGNUP'>('LOGIN');
  const [selectedRole, setSelectedRole] = useState<'FARMER' | 'WHOLESALER' | 'LOGISTICS'>(defaultRole);
  
  // Fake credentials state (works with any input)
  const [name, setName] = useState(defaultRole === 'FARMER' ? 'Ramesh Patel' : 'Amit Agarwal');
  const [phone, setPhone] = useState(defaultRole === 'FARMER' ? '+91 98221 45892' : '+91 91673 89210');
  const [password, setPassword] = useState('123456');
  const [location, setLocation] = useState(defaultRole === 'FARMER' ? 'Nashik, Maharashtra' : 'Mumbai, Maharashtra');

  if (!isOpen) return null;

  const handleRoleChange = (role: 'FARMER' | 'WHOLESALER' | 'LOGISTICS') => {
    setSelectedRole(role);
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
      setLocation('Pimpalgaon, Nashik');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess({
      name: name.trim() || (selectedRole === 'FARMER' ? 'Ramesh Patel' : selectedRole === 'WHOLESALER' ? 'Amit Agarwal' : 'Santosh Gite'),
      phone: phone.trim() || '+91 98000 00000',
      role: selectedRole,
      location: location.trim() || 'Maharashtra'
    });
  };

  const handleQuickDemo = (role: 'FARMER' | 'WHOLESALER' | 'LOGISTICS') => {
    if (role === 'FARMER') {
      onLoginSuccess({
        name: 'Ramesh Patel',
        phone: '+91 98221 45892',
        role: 'FARMER',
        location: 'Nashik, Maharashtra'
      });
    } else if (role === 'WHOLESALER') {
      onLoginSuccess({
        name: 'Amit Agarwal',
        phone: '+91 91673 89210',
        role: 'WHOLESALER',
        location: 'Mumbai, Maharashtra'
      });
    } else {
      onLoginSuccess({
        name: 'Santosh Gite',
        phone: '+91 94220 81234',
        role: 'LOGISTICS',
        location: 'Pimpalgaon, Nashik'
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md animate-fade-in">
      <div 
        className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-fade-in-up relative"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Header */}
        <div className="bg-gradient-to-r from-emerald-50 via-white to-emerald-50/50 p-6 border-b border-slate-200/80 flex items-start justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#16532b] text-white flex items-center justify-center shadow-md shadow-emerald-900/20 font-bold shrink-0">
              <Sprout className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-black text-slate-900 tracking-tight">FarmDirect Portal</h3>
                <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-[#16532b] px-2 py-0.5 rounded-full border border-emerald-300">
                  Instant Access
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Select your role and enter credentials to continue
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Switcher: Login / Signup */}
        <div className="px-6 pt-5">
          <div className="flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs font-bold">
            <button
              type="button"
              onClick={() => setAuthMode('LOGIN')}
              className={`flex-1 py-2 rounded-lg transition-all cursor-pointer ${
                authMode === 'LOGIN'
                  ? 'bg-white text-slate-900 shadow-xs font-black'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sign In (Login)
            </button>
            <button
              type="button"
              onClick={() => setAuthMode('SIGNUP')}
              className={`flex-1 py-2 rounded-lg transition-all cursor-pointer ${
                authMode === 'SIGNUP'
                  ? 'bg-white text-slate-900 shadow-xs font-black'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Create New Account (Sign Up)
            </button>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          
          {/* Role Selection Strip */}
          <div className="space-y-2">
            <label className="block text-xs font-black text-slate-700 uppercase tracking-wide">
              Select Your Role:
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => handleRoleChange('FARMER')}
                className={`p-3 rounded-2xl border-2 text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                  selectedRole === 'FARMER'
                    ? 'border-[#16532b] bg-emerald-50 text-slate-900 shadow-xs ring-2 ring-[#16532b]/20 font-black'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50 font-bold'
                }`}
              >
                <span className="text-2xl">🧑‍🌾</span>
                <span className="text-xs">Farmer</span>
                <span className="text-[9px] text-slate-400 font-mono">Sell Harvest</span>
              </button>

              <button
                type="button"
                onClick={() => handleRoleChange('WHOLESALER')}
                className={`p-3 rounded-2xl border-2 text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                  selectedRole === 'WHOLESALER'
                    ? 'border-[#16532b] bg-emerald-50 text-slate-900 shadow-xs ring-2 ring-[#16532b]/20 font-black'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50 font-bold'
                }`}
              >
                <span className="text-2xl">🏢</span>
                <span className="text-xs">Wholesaler</span>
                <span className="text-[9px] text-slate-400 font-mono">Buy & Trade</span>
              </button>

              <button
                type="button"
                onClick={() => handleRoleChange('LOGISTICS')}
                className={`p-3 rounded-2xl border-2 text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                  selectedRole === 'LOGISTICS'
                    ? 'border-[#16532b] bg-emerald-50 text-slate-900 shadow-xs ring-2 ring-[#16532b]/20 font-black'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50 font-bold'
                }`}
              >
                <span className="text-2xl">🚚</span>
                <span className="text-xs">Transport</span>
                <span className="text-[9px] text-slate-400 font-mono">Fleet Run</span>
              </button>
            </div>
          </div>

          {/* Input Fields */}
          <div className="space-y-3.5">
            <div>
              <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                Full Name / Business Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 outline-none focus:ring-2 focus:ring-[#16532b] focus:border-[#16532b]"
                  placeholder="Enter full name"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                  Mobile Number
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 outline-none focus:ring-2 focus:ring-[#16532b] focus:border-[#16532b]"
                    placeholder="+91 98221 00000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                  Security PIN / Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 outline-none focus:ring-2 focus:ring-[#16532b] focus:border-[#16532b]"
                    placeholder="Enter any PIN"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                District / State
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 outline-none focus:ring-2 focus:ring-[#16532b] focus:border-[#16532b]"
                  placeholder="e.g. Nashik, Maharashtra"
                />
              </div>
            </div>
          </div>

          {/* Dynamic Submit Button */}
          <button
            type="submit"
            className="group relative w-full overflow-hidden py-3.5 rounded-2xl bg-[#16532b] hover:bg-green-800 active:scale-[0.98] text-white font-black text-sm shadow-md hover:shadow-lg hover:shadow-emerald-900/25 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>
              {authMode === 'LOGIN'
                ? `Enter as ${selectedRole === 'FARMER' ? 'Kisan (Farmer)' : selectedRole === 'WHOLESALER' ? 'Wholesaler' : 'Fleet Carrier'} →`
                : `Create Account & Enter Portal →`}
            </span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Quick 1-Click Demo Shortcut Buttons */}
          <div className="pt-2 border-t border-slate-100 space-y-2">
            <span className="text-[10px] uppercase font-black tracking-wider text-slate-400 block text-center">
              Or Instant 1-Click Demo Login:
            </span>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleQuickDemo('FARMER')}
                className="py-2.5 px-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-[#16532b] text-[11px] font-black border border-emerald-200 hover:border-emerald-300 transition-all flex items-center justify-center gap-1 cursor-pointer shadow-2xs hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>🧑‍🌾 Ramesh</span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo('WHOLESALER')}
                className="py-2.5 px-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 text-[11px] font-black border border-amber-200 hover:border-amber-300 transition-all flex items-center justify-center gap-1 cursor-pointer shadow-2xs hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>🏢 Amit</span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo('LOGISTICS')}
                className="py-2.5 px-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-900 text-[11px] font-black border border-blue-200 hover:border-blue-300 transition-all flex items-center justify-center gap-1 cursor-pointer shadow-2xs hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>🚚 Santosh</span>
              </button>
            </div>
          </div>

        </form>

      </div>
    </div>
  );
};
