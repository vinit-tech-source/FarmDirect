import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogOut, TrendingUp, Sprout, Bell, ChevronRight, Plus } from 'lucide-react';

export default function FarmerHome() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col relative pb-safe">
      {/* Premium Header */}
      <div className="bg-green-deep text-white px-6 pt-12 pb-24 rounded-b-[40px] relative shadow-xl overflow-hidden">
        {/* Glass decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/4"></div>
        
        <div className="flex justify-between items-center relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full p-0.5 shadow-inner">
              <img src="https://i.pravatar.cc/100?img=52" className="w-full h-full rounded-full object-cover" alt="Profile" />
            </div>
            <div>
              <p className="text-green-100 text-sm font-medium">Welcome back,</p>
              <h1 className="text-2xl font-bold tracking-tight">{user?.name || "Kisan"}</h1>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="p-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-amber rounded-full animate-pulse"></span>
            </button>
            <button onClick={logout} className="p-2.5 bg-red-500/20 hover:bg-red-500/40 backdrop-blur-sm text-red-100 rounded-full transition-colors">
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Floating Stat Cards */}
      <div className="px-6 -mt-16 relative z-10 grid grid-cols-2 gap-4 animate-slide-up">
        <div className="bg-white p-5 rounded-3xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow flex flex-col justify-between">
          <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center text-green-primary mb-3">
            <TrendingUp size={20} strokeWidth={2.5} />
          </div>
          <p className="text-sm font-semibold text-gray-500">Total Earned</p>
          <p className="text-2xl font-black text-gray-900 mt-1">₹{user?.totalEarned?.toLocaleString() || '0'}</p>
        </div>
        
        <div className="bg-gradient-to-br from-amber-400 to-orange p-5 rounded-3xl shadow-lg text-white hover:shadow-xl transition-shadow flex flex-col justify-between">
          <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-3">
            <Sprout size={20} strokeWidth={2.5} />
          </div>
          <p className="text-sm font-medium text-amber-50">Active Listings</p>
          <p className="text-2xl font-black mt-1">2</p>
        </div>
      </div>

      {/* Recent Activity List */}
      <div className="flex-1 px-6 mt-8 animate-fade-in" style={{animationDelay: '0.2s'}}>
        <div className="flex justify-between items-end mb-4">
          <h2 className="text-xl font-bold text-gray-900">Recent Listings</h2>
          <button className="text-sm font-bold text-green-primary flex items-center hover:underline">
            View All <ChevronRight size={16} />
          </button>
        </div>
        
        <div className="bg-white rounded-3xl p-8 text-center text-gray-500 shadow-sm border border-gray-100 flex flex-col items-center justify-center border-dashed border-2">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
            <Sprout size={32} className="text-gray-400" />
          </div>
          <h3 className="font-bold text-gray-900 text-lg mb-1">No crops listed yet</h3>
          <p className="text-sm max-w-[200px]">Your listings will appear here once you publish them.</p>
        </div>
      </div>

      {/* Glassmorphism Floating Button */}
      <div className="fixed bottom-6 left-6 right-6 z-50 animate-bounce-in" style={{animationDelay: '0.4s'}}>
        <button 
          onClick={() => navigate('/farmer/list-crop')} 
          className="w-full bg-green-primary/90 backdrop-blur-lg border border-green-400/50 text-white py-4 rounded-2xl font-bold shadow-2xl shadow-green-primary/40 flex items-center justify-center gap-2 hover:bg-green-deep transition-all transform hover:-translate-y-1"
        >
          <Plus size={24} strokeWidth={3} />
          <span className="text-lg">List New Crop</span>
        </button>
      </div>
    </div>
  );
}
