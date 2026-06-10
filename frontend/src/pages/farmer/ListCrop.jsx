import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { ArrowLeft, Upload, Info, CheckCircle2 } from 'lucide-react';
import { calcFreshness, getConditionLabel, suggestPrice } from '../../utils/freshness';

const CATEGORIES = {
  A: { title: 'Category A', desc: 'Long life (Wheat, Rice)', bg: 'bg-green-50', border: 'border-green-400', activeBg: 'bg-gradient-to-br from-green-400 to-green-600', text: 'text-white' },
  B: { title: 'Category B', desc: 'Medium (Onion, Potato)', bg: 'bg-amber-50', border: 'border-amber-400', activeBg: 'bg-gradient-to-br from-amber-400 to-orange', text: 'text-white' },
  C: { title: 'Category C', desc: 'Perishable (Tomato)', bg: 'bg-red-50', border: 'border-red-400', activeBg: 'bg-gradient-to-br from-red-500 to-rose-600', text: 'text-white' },
};

const MOCK_MARKET_RATES = { 'Tomato': 24, 'Onion': 18, 'Wheat': 22, 'Potato': 15, 'Banana': 30 };

export default function ListCrop() {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [formData, setFormData] = useState({
    category: 'C', name: 'Tomato', variety: '', quantity: '', unit: 'kg',
    harvestDatetime: new Date().toISOString().slice(0, 16),
    farmerAskingPrice: '', minAcceptablePrice: '', description: ''
  });

  const [freshness, setFreshness] = useState(100);
  const [condition, setCondition] = useState({ label: 'Optimal', color: '#1B5E20' });
  const [suggestedPrice, setSuggestedPrice] = useState(0);

  useEffect(() => {
    const score = calcFreshness(formData.category, new Date(formData.harvestDatetime).toISOString());
    setFreshness(score);
    setCondition(getConditionLabel(score));
    const baseRate = MOCK_MARKET_RATES[formData.name] || 20;
    setSuggestedPrice(suggestPrice(baseRate, score));
  }, [formData.category, formData.harvestDatetime, formData.name]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`/api/crops?farmer_id=${user.id}`, {
        name: formData.name, variety: formData.variety, category: formData.category,
        quantity_kg: parseFloat(formData.quantity),
        harvest_datetime: new Date(formData.harvestDatetime).toISOString(),
        farmer_asking_price: parseFloat(formData.farmerAskingPrice),
        min_acceptable_price: parseFloat(formData.minAcceptablePrice)
      });
      navigate('/farmer');
    } catch (err) {
      alert("Failed to list crop");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-safe animate-fade-in relative">
      <div className="bg-white/90 backdrop-blur-xl px-4 py-4 sticky top-0 z-30 shadow-sm border-b border-white/20 flex items-center">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full mr-3 hover:bg-gray-200 transition-colors">
          <ArrowLeft size={20} className="text-gray-700" />
        </button>
        <h1 className="text-xl font-extrabold tracking-tight text-gray-900">List New Crop</h1>
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-6">
        
        {/* Category Cards */}
        <div>
          <label className="block text-sm font-black text-gray-900 mb-3 uppercase tracking-wider">Crop Category</label>
          <div className="grid grid-cols-1 gap-3">
            {Object.entries(CATEGORIES).map(([key, info]) => {
              const isActive = formData.category === key;
              return (
                <div 
                  key={key}
                  onClick={() => setFormData({ ...formData, category: key })}
                  className={`p-5 rounded-3xl transition-all duration-300 cursor-pointer flex items-center justify-between border-2 shadow-sm ${
                    isActive ? `${info.activeBg} ${info.border} shadow-lg transform scale-[1.02]` : 'bg-white border-transparent hover:border-gray-200'
                  }`}
                >
                  <div>
                    <h3 className={`font-black text-lg ${isActive ? 'text-white' : 'text-gray-900'}`}>{info.title}</h3>
                    <p className={`text-sm font-medium ${isActive ? 'text-white/80' : 'text-gray-500'}`}>{info.desc}</p>
                  </div>
                  {isActive && <CheckCircle2 size={28} className="text-white" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Basic Details Form */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-5">
          <h2 className="font-black text-lg text-gray-900 border-b border-gray-100 pb-2">Crop Details</h2>
          
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Crop Name</label>
            <select name="name" value={formData.name} onChange={handleChange} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none font-bold text-gray-900 focus:ring-2 focus:ring-green-primary/20 focus:border-green-primary transition-all">
              {Object.keys(MOCK_MARKET_RATES).map(k => <option key={k} value={k}>{k}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Quantity</label>
              <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} placeholder="e.g. 500" required className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none font-bold text-gray-900 focus:ring-2 focus:ring-green-primary/20 transition-all" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Unit</label>
              <select name="unit" value={formData.unit} onChange={handleChange} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none font-bold text-gray-900">
                <option value="kg">kg</option>
                <option value="quintal">quintal</option>
              </select>
            </div>
          </div>
        </div>

        {/* Freshness Engine */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 opacity-10 rounded-full blur-3xl" style={{ backgroundColor: condition.color }}></div>
          
          <h2 className="font-black text-lg text-gray-900 border-b border-gray-100 pb-2 relative z-10">Harvest Timeline</h2>
          
          <div className="relative z-10">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Date & Time of Harvest</label>
            <input type="datetime-local" name="harvestDatetime" value={formData.harvestDatetime} onChange={handleChange} required className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none font-bold text-gray-900 focus:ring-2 focus:ring-green-primary/20 transition-all" />
          </div>

          <div className="mt-6 p-6 rounded-3xl border-2 bg-white relative z-10 shadow-inner" style={{ borderColor: condition.color }}>
            <div className="flex justify-between items-end mb-4">
              <span className="font-black text-gray-400 uppercase tracking-widest text-xs">Calculated Score</span>
              <span className="font-black text-4xl" style={{ color: condition.color }}>{freshness}%</span>
            </div>
            <div className="w-full bg-gray-100 h-4 rounded-full overflow-hidden shadow-inner">
              <div className="h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${freshness}%`, backgroundColor: condition.color }}></div>
            </div>
            <p className="text-center text-sm font-bold mt-4 px-3 py-1.5 rounded-lg inline-block w-full" style={{ color: condition.color, backgroundColor: `${condition.color}15` }}>
              Status: {condition.label}
            </p>
          </div>
        </div>

        {/* Pricing */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-5">
          <h2 className="font-black text-lg text-gray-900 border-b border-gray-100 pb-2">Pricing</h2>

          <div className="bg-gradient-to-r from-green-50 to-green-100/50 p-5 rounded-2xl flex gap-4 border border-green-200">
            <div className="bg-white p-2 rounded-xl shadow-sm h-min"><Info size={24} className="text-green-primary" /></div>
            <div>
              <p className="text-xs font-bold text-green-800 uppercase tracking-widest">AI Suggested Price</p>
              <p className="text-3xl font-black text-green-primary mt-1">₹{suggestedPrice}</p>
              <p className="text-xs text-green-700 mt-2 font-medium">Market rate dynamically adjusted for {freshness}% freshness.</p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Your Asking Price (₹)</label>
            <input type="number" step="0.5" name="farmerAskingPrice" value={formData.farmerAskingPrice} onChange={handleChange} placeholder={`e.g. ${suggestedPrice}`} required className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none font-bold text-gray-900 text-xl focus:ring-2 focus:ring-green-primary/20 transition-all" />
          </div>
        </div>

        {/* Floating Fixed Submit */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white via-white to-transparent z-40">
          <button type="submit" className="w-full bg-green-primary text-white py-4 rounded-2xl font-black text-xl hover:bg-green-deep transition-all shadow-xl shadow-green-primary/40 transform active:scale-95">
            Publish Crop Listing
          </button>
        </div>
        
        {/* Spacer for fixed button */}
        <div className="h-24"></div>
      </form>
    </div>
  );
}
