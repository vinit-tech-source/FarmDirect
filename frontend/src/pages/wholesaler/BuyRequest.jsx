import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Truck, Info, ShieldCheck } from 'lucide-react';

export default function BuyRequest() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [qty, setQty] = useState(200);
  const [price, setPrice] = useState(24);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(`/wholesaler/chat/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-safe animate-fade-in relative">
      {/* Glassmorphism Header */}
      <div className="bg-white/80 backdrop-blur-xl px-4 pt-6 pb-4 sticky top-0 z-30 shadow-sm border-b border-white/20 flex items-center">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full mr-3 hover:bg-gray-200 transition-colors">
          <ArrowLeft size={20} className="text-gray-700" />
        </button>
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-gray-900 leading-tight">Send Proposal</h1>
          <p className="text-xs font-bold text-green-primary uppercase tracking-widest">Escrow Protected</p>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Premium Crop Summary Card */}
        <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-lg shadow-gray-200/50 flex gap-4 items-center">
          <div className="w-24 h-24 bg-gray-200 rounded-2xl overflow-hidden shrink-0 shadow-inner">
            <img src="https://images.unsplash.com/photo-1546470427-e26264be0b0d?w=400" alt="Crop" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <h2 className="font-black text-xl text-gray-900 leading-none">Tomato</h2>
            <p className="text-sm font-medium text-gray-500 mt-1">Hybrid • Nashik, MH</p>
            <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 text-xs font-black rounded-lg border border-green-200">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              100% FRESH
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Negotiation Form */}
          <div className="bg-white p-6 rounded-3xl shadow-lg shadow-gray-200/50 border border-gray-100 space-y-6">
            <div>
              <div className="flex justify-between items-end mb-3">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest">Quantity (kg)</label>
                <span className="font-black text-2xl text-gray-900">{qty}</span>
              </div>
              <input 
                type="range" min="50" max="500" step="10" 
                value={qty} onChange={(e) => setQty(Number(e.target.value))}
                className="w-full accent-green-primary h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs font-bold text-gray-400 mt-2">
                <span>50kg</span><span>Max: 500kg</span>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Your Offer Price (₹)</label>
              <div className="flex items-center bg-gray-50 border border-gray-200 rounded-2xl p-2 focus-within:ring-2 focus-within:ring-amber-400 focus-within:border-amber-400 transition-all">
                <span className="pl-4 text-gray-400 font-bold text-xl">₹</span>
                <input 
                  type="number" step="0.5" value={price} onChange={(e) => setPrice(Number(e.target.value))}
                  className="flex-1 p-2 bg-transparent outline-none text-2xl font-black text-gray-900"
                />
                <div className="pr-4 text-xs font-bold text-gray-400 uppercase tracking-widest">/ kg</div>
              </div>
              <div className="flex items-start gap-2 mt-3 bg-blue-50 text-blue-800 p-3 rounded-xl border border-blue-100">
                <Info size={16} className="shrink-0 mt-0.5" />
                <p className="text-xs font-medium">The farmer listed this at <b>₹26/kg</b>. A fair offer increases your chances of fast approval.</p>
              </div>
            </div>
          </div>

          {/* Transport & Escrow Summary */}
          <div className="bg-gradient-to-b from-gray-900 to-gray-800 p-6 rounded-3xl shadow-xl text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500 opacity-10 rounded-full blur-3xl"></div>
            
            <h3 className="font-black mb-4 flex items-center gap-2 text-lg">
              <ShieldCheck size={24} className="text-green-400" /> Payment Summary
            </h3>
            
            <div className="space-y-3 relative z-10">
              <div className="flex justify-between text-sm font-medium text-gray-300">
                <span>Crop Value ({qty}kg × ₹{price})</span>
                <span className="text-white">₹{(qty * price).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm font-medium text-gray-300">
                <span className="flex items-center gap-1.5"><Truck size={14} className="text-gray-400" /> Transport Share (50%)</span>
                <span className="text-white">₹450</span>
              </div>
              <div className="flex justify-between text-sm font-medium text-gray-300">
                <span>Platform Escrow Fee (2.5%)</span>
                <span className="text-white">₹{Math.round(qty * price * 0.025).toLocaleString()}</span>
              </div>
              
              <div className="border-t border-gray-700 pt-3 mt-4">
                <div className="flex justify-between items-end">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total Estimated</span>
                  <span className="font-black text-3xl text-green-400">₹{((qty * price) + 450 + (qty * price * 0.025)).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          <button type="submit" className="w-full bg-gradient-to-r from-green-primary to-green-600 text-white py-5 rounded-2xl font-black text-xl hover:shadow-xl hover:shadow-green-primary/40 transition-all transform active:scale-95">
            Initiate Negotiation
          </button>
        </form>
      </div>
    </div>
  );
}
