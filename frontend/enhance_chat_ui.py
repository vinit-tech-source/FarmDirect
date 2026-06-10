# -*- coding: utf-8 -*-
import os

base_dir = r"c:\Users\Vinit Shinde\OneDrive\Desktop\TrueFarm\frontend\src"

files = {
    "pages/wholesaler/BuyRequest.jsx": """import React, { useState } from 'react';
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
""",
    "pages/shared/Chat.jsx": """import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, CheckCheck, Paperclip, Shield, Map } from 'lucide-react';

export default function Chat() {
  const navigate = useNavigate();
  const bottomRef = useRef(null);
  const [msg, setMsg] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, sender: 'other', text: 'Namaste! I received your buy request for 200kg tomatoes at ₹24.', time: '10:30 AM' },
    { id: 2, sender: 'other', text: 'The quality is very premium. Minimum I can do is ₹25/kg.', time: '10:31 AM' }
  ]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!msg.trim()) return;
    setMessages([...messages, { id: Date.now(), sender: 'me', text: msg, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }]);
    setMsg('');
  };

  return (
    <div className="h-screen bg-gray-50 flex flex-col relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] z-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

      {/* Premium Header */}
      <div className="bg-white/90 backdrop-blur-xl px-4 pt-6 pb-4 flex items-center justify-between shadow-sm z-20 shrink-0 border-b border-gray-200">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
            <ArrowLeft size={20} className="text-gray-700" />
          </button>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-green-100 overflow-hidden border-2 border-white shadow-sm">
                <img src="https://i.pravatar.cc/100?img=52" alt="Farmer" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div>
              <h1 className="font-black text-gray-900 leading-none">Ramesh Patil</h1>
              <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-wider">Farmer • Verified</p>
            </div>
          </div>
        </div>
      </div>

      {/* Negotiation Status Strip */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 px-5 py-4 flex items-center justify-between border-b border-amber-100 shadow-sm z-10 shrink-0">
        <div>
          <p className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-0.5">Current Offer</p>
          <p className="text-lg font-black text-amber-950">200kg @ ₹25/kg</p>
        </div>
        <button onClick={() => alert("Deal Locked! Moving to Escrow Payment & Transport.")} className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-5 py-2.5 rounded-xl text-sm font-black shadow-lg shadow-amber-500/30 hover:scale-105 transition-transform">
          Lock Deal
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6 z-10 relative">
        <div className="flex justify-center">
          <div className="bg-white/80 backdrop-blur-sm border border-gray-200 text-gray-600 text-xs font-bold px-4 py-2 rounded-2xl shadow-sm flex items-center gap-2">
            <Shield size={14} className="text-green-primary" />
            Platform Escrow is active. Keep chats here.
          </div>
        </div>

        {messages.map((m, idx) => {
          const isMe = m.sender === 'me';
          return (
            <div key={m.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'} animate-slide-up`} style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className={`max-w-[75%] rounded-3xl px-5 py-3 shadow-sm relative ${
                isMe 
                  ? 'bg-gradient-to-br from-green-primary to-green-600 text-white rounded-tr-sm' 
                  : 'bg-white border border-gray-100 text-gray-900 rounded-tl-sm'
              }`}>
                <p className="text-[15px] font-medium leading-relaxed">{m.text}</p>
                <div className={`flex items-center gap-1.5 mt-2 justify-end ${isMe ? 'text-green-100' : 'text-gray-400'}`}>
                  <span className="text-[10px] font-bold">{m.time}</span>
                  {isMe && <CheckCheck size={14} />}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white/80 backdrop-blur-xl border-t border-gray-200 z-20 shrink-0 pb-safe">
        <form onSubmit={handleSend} className="flex items-end gap-3">
          <div className="flex-1 bg-gray-50 rounded-3xl flex items-center p-2 shadow-inner border border-gray-200 focus-within:border-green-primary/50 focus-within:ring-2 focus-within:ring-green-primary/10 transition-all">
            <button type="button" className="p-2 text-gray-400 hover:text-gray-700 transition-colors bg-white rounded-full shadow-sm">
              <Map size={20} />
            </button>
            <textarea 
              value={msg} onChange={e => setMsg(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 bg-transparent px-3 py-2 outline-none text-gray-900 font-medium resize-none min-h-[44px] max-h-[120px]"
              rows="1"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(e); }
              }}
            />
          </div>
          <button 
            type="submit" 
            className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all transform active:scale-95 ${
              msg.trim() 
                ? 'bg-gradient-to-r from-green-primary to-green-600 text-white shadow-green-primary/30' 
                : 'bg-gray-200 text-gray-400'
            }`}
          >
            <Send size={20} className={msg.trim() ? "ml-1" : ""} />
          </button>
        </form>
      </div>
    </div>
  );
}
"""
}

for path, content in files.items():
    full_path = os.path.join(base_dir, path)
    with open(full_path, "w", encoding="utf-8") as f:
        f.write(content)

print("Pro UI updates applied to Chat and Buy Request!")
