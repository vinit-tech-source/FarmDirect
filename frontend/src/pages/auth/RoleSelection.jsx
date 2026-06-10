import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Tractor, Store, ArrowRight } from 'lucide-react';

export default function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center min-h-screen bg-gradient-to-br from-green-50 via-white to-amber-50 p-6 animate-fade-in relative overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-green-primary rounded-full mix-blend-multiply filter blur-[80px] opacity-20 animate-spin-slow"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 bg-amber rounded-full mix-blend-multiply filter blur-[80px] opacity-20"></div>

      <div className="w-full max-w-md flex flex-col items-center mt-16 relative z-10">
        <div className="inline-block px-4 py-1.5 rounded-full bg-green-100 text-green-800 text-xs font-bold tracking-widest uppercase mb-6 shadow-sm border border-green-200">
          FarmDirect Platform
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-3 tracking-tight text-center">Welcome to <span className="text-green-primary">FarmDirect</span></h1>
        <p className="text-gray-500 mb-12 text-center text-lg">Choose how you want to use the platform today.</p>

        <button 
          onClick={() => navigate('/login?role=farmer')}
          className="group w-full bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-lg border border-white/40 flex flex-col items-center gap-5 mb-6 hover:-translate-y-2 hover:shadow-2xl hover:border-green-primary/50 hover:bg-gradient-to-b from-white to-green-50 transition-all duration-300"
        >
          <div className="bg-gradient-to-br from-green-400 to-green-600 p-5 rounded-2xl shadow-inner shadow-white/50 text-white transform group-hover:scale-110 transition-transform duration-300">
            <Tractor size={48} strokeWidth={1.5} />
          </div>
          <div className="text-center w-full relative">
            <h2 className="text-2xl font-bold text-gray-900">I am a Farmer</h2>
            <p className="text-sm text-gray-500 mt-2 font-medium">Sell crops directly to verified wholesalers instantly.</p>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
              <ArrowRight className="text-green-primary" />
            </div>
          </div>
        </button>

        <button 
          onClick={() => navigate('/login?role=wholesaler')}
          className="group w-full bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-lg border border-white/40 flex flex-col items-center gap-5 hover:-translate-y-2 hover:shadow-2xl hover:border-amber/50 hover:bg-gradient-to-b from-white to-amber-50 transition-all duration-300"
        >
          <div className="bg-gradient-to-br from-amber-400 to-orange p-5 rounded-2xl shadow-inner shadow-white/50 text-white transform group-hover:scale-110 transition-transform duration-300">
            <Store size={48} strokeWidth={1.5} />
          </div>
          <div className="text-center w-full relative">
            <h2 className="text-2xl font-bold text-gray-900">I am a Wholesaler</h2>
            <p className="text-sm text-gray-500 mt-2 font-medium">Buy fresh, high-quality crops directly from farms.</p>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
              <ArrowRight className="text-amber" />
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
