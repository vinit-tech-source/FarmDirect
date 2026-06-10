# -*- coding: utf-8 -*-
import os

base_dir = r"c:\Users\Vinit Shinde\OneDrive\Desktop\TrueFarm\frontend\src"

files = {
    "pages/wholesaler/BuyRequest.jsx": """import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Truck, Info } from 'lucide-react';

export default function BuyRequest() {
  const navigate = useNavigate();
  const [qty, setQty] = useState(200);
  const [price, setPrice] = useState(24);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Buy request sent to farmer!');
    navigate('/wholesaler');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-safe animate-fade-in">
      <div className="bg-white px-4 py-4 sticky top-0 z-10 shadow-sm border-b border-gray-100 flex items-center">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-bold ml-2">Send Buy Request</h1>
      </div>

      <div className="p-4">
        {/* Crop Summary */}
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex gap-4 mb-6">
          <div className="w-20 h-20 bg-gray-200 rounded-lg overflow-hidden shrink-0">
            <img src="https://images.unsplash.com/photo-1546470427-e26264be0b0d?w=200" alt="Tomato" className="w-full h-full object-cover" />
          </div>
          <div>
            <h2 className="font-bold text-lg">Tomato (Hybrid)</h2>
            <p className="text-sm text-gray-500">Nashik, Maharashtra</p>
            <div className="mt-2 inline-block px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded">
              Freshness: 68%
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Quantity Requested (kg)</label>
              <input 
                type="range" min="50" max="500" step="10" 
                value={qty} onChange={(e) => setQty(Number(e.target.value))}
                className="w-full accent-green-primary mb-2"
              />
              <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                <input 
                  type="number" value={qty} onChange={(e) => setQty(Number(e.target.value))}
                  className="flex-1 p-3 outline-none"
                />
                <span className="bg-gray-50 px-4 flex items-center border-l border-gray-300 text-gray-500 font-medium">kg</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Your Offer Price (₹/kg)</label>
              <p className="text-xs text-gray-500 mb-2">Farmer is asking ₹26/kg</p>
              <input 
                type="number" step="0.5" value={price} onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full p-3 border border-gray-300 rounded-lg outline-none text-xl font-bold text-green-primary"
              />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold mb-3 flex items-center gap-2"><Truck size={20} className="text-amber" /> Transport Estimate</h3>
            <p className="text-sm text-gray-600 mb-4">You and the farmer will split the transport cost 50/50.</p>
            
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Crop Total ({qty}kg × ₹{price})</span>
              <span className="font-medium">₹{(qty * price).toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm mb-4">
              <span className="text-gray-600">Your Transport Share (Est.)</span>
              <span className="font-medium">₹450</span>
            </div>
            <div className="flex justify-between font-bold text-lg pt-3 border-t border-gray-100">
              <span>Estimated Total</span>
              <span className="text-green-primary">₹{((qty * price) + 450).toLocaleString()}</span>
            </div>
          </div>

          <button type="submit" className="w-full bg-green-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-green-deep transition-colors shadow-lg shadow-green-primary/30">
            Send Request to Farmer
          </button>
        </form>
      </div>
    </div>
  );
}
""",
    "pages/shared/Chat.jsx": """import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, CheckCheck, Paperclip } from 'lucide-react';

export default function Chat() {
  const navigate = useNavigate();
  const [msg, setMsg] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, sender: 'other', text: 'Hello, I received your buy request for 200kg tomatoes at ₹24.', time: '10:30 AM' },
    { id: 2, sender: 'other', text: 'Minimum I can do is ₹25/kg. The quality is very good.', time: '10:31 AM' }
  ]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!msg.trim()) return;
    setMessages([...messages, { id: Date.now(), sender: 'me', text: msg, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }]);
    setMsg('');
  };

  return (
    <div className="h-screen bg-[#E5DDD5] flex flex-col">
      {/* Header */}
      <div className="bg-green-deep text-white px-4 py-3 flex items-center justify-between shadow-md z-10 shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-1 -ml-1">
            <ArrowLeft size={24} />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-green-primary overflow-hidden">
              <img src="https://i.pravatar.cc/100?img=52" alt="Farmer" />
            </div>
            <div>
              <h1 className="font-bold leading-tight">Ramesh Patil</h1>
              <p className="text-xs text-green-100">Negotiating Tomato</p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Strip */}
      <div className="bg-white px-4 py-2 flex items-center justify-between border-b border-gray-200 shrink-0 shadow-sm">
        <div className="text-sm font-medium text-gray-700">Agreed: 200kg @ ₹25</div>
        <button onClick={() => alert("Deal Confirmed! Moving to Transport.")} className="bg-amber text-amber-900 px-4 py-1.5 rounded-full text-xs font-bold hover:bg-amber-500">
          Confirm Deal
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="text-center">
          <span className="bg-[#E1F3FB] text-gray-600 text-xs px-3 py-1 rounded-full shadow-sm border border-gray-200">
            Keep chats on the platform. Escrow protects both parties.
          </span>
        </div>

        {messages.map(m => (
          <div key={m.id} className={`flex ${m.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-xl px-4 py-2 shadow-sm relative ${
              m.sender === 'me' ? 'bg-[#DCF8C6] rounded-tr-none' : 'bg-white rounded-tl-none'
            }`}>
              <p className="text-gray-900 text-sm">{m.text}</p>
              <div className="flex items-center justify-end gap-1 mt-1">
                <span className="text-[10px] text-gray-500">{m.time}</span>
                {m.sender === 'me' && <CheckCheck size={14} className="text-blue-500" />}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-2 bg-transparent shrink-0">
        <form onSubmit={handleSend} className="flex items-center gap-2">
          <div className="flex-1 bg-white rounded-full flex items-center px-4 py-2 shadow-sm border border-gray-300">
            <button type="button" className="text-gray-400 hover:text-gray-600">
              <Paperclip size={20} />
            </button>
            <input 
              type="text" value={msg} onChange={e => setMsg(e.target.value)}
              placeholder="Message..."
              className="flex-1 px-3 py-1 outline-none text-gray-900"
            />
          </div>
          <button type="submit" className={`p-3 rounded-full shadow-sm transition-colors ${msg.trim() ? 'bg-green-primary text-white' : 'bg-gray-200 text-gray-400'}`}>
            <Send size={20} />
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
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"Created {path}")

# Update App.jsx and WholesalerMarketplace.jsx
app_path = os.path.join(base_dir, "App.jsx")
with open(app_path, "r", encoding="utf-8") as f:
    app_code = f.read()

if "import BuyRequest from" not in app_code:
    app_code = app_code.replace(
        "import WholesalerMarketplace from './pages/wholesaler/WholesalerMarketplace';",
        "import WholesalerMarketplace from './pages/wholesaler/WholesalerMarketplace';\nimport BuyRequest from './pages/wholesaler/BuyRequest';\nimport Chat from './pages/shared/Chat';"
    )
    app_code = app_code.replace(
        '<Route path="/marketplace" element={<WholesalerMarketplace />} />',
        '<Route path="/marketplace" element={<WholesalerMarketplace />} />\n            <Route path="/buy-request/:id" element={<BuyRequest />} />\n            <Route path="/chat/:id" element={<Chat />} />'
    )
    with open(app_path, "w", encoding="utf-8") as f:
        f.write(app_code)

wm_path = os.path.join(base_dir, "pages/wholesaler/WholesalerMarketplace.jsx")
with open(wm_path, "r", encoding="utf-8") as f:
    wm_code = f.read()

wm_code = wm_code.replace(
    "<button className=\"mt-2 w-full bg-amber text-amber-900 py-3 rounded-xl font-bold hover:bg-amber-500 transition-colors\">",
    "<button onClick={() => navigate(`/wholesaler/buy-request/${crop.id}`)} className=\"mt-2 w-full bg-amber text-amber-900 py-3 rounded-xl font-bold hover:bg-amber-500 transition-colors\">"
)

with open(wm_path, "w", encoding="utf-8") as f:
    f.write(wm_code)

print("Updated Buy Request and Chat")
