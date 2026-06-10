import React, { useState, useEffect, useRef } from 'react';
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
