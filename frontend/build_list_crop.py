import os

base_dir = r"c:\Users\Vinit Shinde\OneDrive\Desktop\TrueFarm\frontend\src"

files = {
    "pages/farmer/ListCrop.jsx": """import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ArrowLeft, Upload, Info, CheckCircle2 } from 'lucide-react';
import { calcFreshness, getConditionLabel, suggestPrice } from '../../utils/freshness';

const CATEGORIES = {
  A: { title: 'Category A', desc: 'Long life (Wheat, Rice, Pulses)', bg: 'bg-green-100', border: 'border-green-500' },
  B: { title: 'Category B', desc: 'Medium (Onion, Potato, Apple)', bg: 'bg-amber-100', border: 'border-amber-500' },
  C: { title: 'Category C', desc: 'Perishable (Tomato, Leafy, Banana)', bg: 'bg-red-100', border: 'border-red-500' },
};

// Mock market rates for the demo
const MOCK_MARKET_RATES = {
  'Tomato': 24,
  'Onion': 18,
  'Wheat': 22,
  'Potato': 15,
  'Banana': 30
};

export default function ListCrop() {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [formData, setFormData] = useState({
    category: 'C',
    name: 'Tomato',
    variety: '',
    quantity: '',
    unit: 'kg',
    harvestDatetime: new Date().toISOString().slice(0, 16), // YYYY-MM-DDThh:mm
    farmerAskingPrice: '',
    minAcceptablePrice: '',
    description: ''
  });

  const [freshness, setFreshness] = useState(100);
  const [condition, setCondition] = useState({ label: 'Optimal', color: '#1B5E20' });
  const [suggestedPrice, setSuggestedPrice] = useState(0);

  // Update freshness and suggested price whenever category or harvest time changes
  useEffect(() => {
    const score = calcFreshness(formData.category, new Date(formData.harvestDatetime).toISOString());
    setFreshness(score);
    setCondition(getConditionLabel(score));
    
    // Auto calculate suggested price based on mock market rates
    const baseRate = MOCK_MARKET_RATES[formData.name] || 20;
    const sPrice = suggestPrice(baseRate, score);
    setSuggestedPrice(sPrice);
  }, [formData.category, formData.harvestDatetime, formData.name]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Crop listed successfully!');
    navigate('/farmer');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-safe animate-fade-in">
      {/* Header */}
      <div className="bg-white px-4 py-4 sticky top-0 z-10 border-b border-gray-100 flex items-center shadow-sm">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-bold ml-2">List New Crop</h1>
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-6">
        {/* Category Selection */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Select Category</label>
          <div className="grid grid-cols-1 gap-3">
            {Object.entries(CATEGORIES).map(([key, info]) => (
              <div 
                key={key}
                onClick={() => setFormData({ ...formData, category: key })}
                className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                  formData.category === key ? info.border + ' ' + info.bg : 'border-gray-200 bg-white'
                }`}
              >
                <div>
                  <h3 className="font-bold text-gray-900">{info.title}</h3>
                  <p className="text-sm text-gray-500">{info.desc}</p>
                </div>
                {formData.category === key && <CheckCircle2 size={24} className={`text-${key === 'A' ? 'green' : key === 'B' ? 'amber' : 'red'}-600`} />}
              </div>
            ))}
          </div>
        </div>

        {/* Basic Details */}
        <div className="space-y-4 bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="font-bold text-lg text-gray-900">Crop Details</h2>
          
          <div>
            <label className="block text-sm text-gray-600 mb-1">Crop Name</label>
            <select 
              name="name" 
              value={formData.name} 
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg outline-none bg-white"
            >
              <option value="Tomato">Tomato</option>
              <option value="Onion">Onion</option>
              <option value="Potato">Potato</option>
              <option value="Wheat">Wheat</option>
              <option value="Banana">Banana</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Variety (Optional)</label>
            <input 
              type="text" name="variety" value={formData.variety} onChange={handleChange}
              placeholder="e.g. Hybrid, Red Nasik"
              className="w-full p-3 border border-gray-300 rounded-lg outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Quantity</label>
            <div className="flex border border-gray-300 rounded-lg overflow-hidden">
              <input 
                type="number" name="quantity" value={formData.quantity} onChange={handleChange}
                placeholder="e.g. 500" required
                className="flex-1 p-3 outline-none"
              />
              <select 
                name="unit" value={formData.unit} onChange={handleChange}
                className="bg-gray-50 px-4 border-l border-gray-300 outline-none font-medium"
              >
                <option value="kg">kg</option>
                <option value="quintal">quintal</option>
              </select>
            </div>
          </div>
        </div>

        {/* Harvest & Freshness */}
        <div className="space-y-4 bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="font-bold text-lg text-gray-900">Harvest & Freshness</h2>
          
          <div>
            <label className="block text-sm text-gray-600 mb-1">Date & Time of Harvest</label>
            <input 
              type="datetime-local" 
              name="harvestDatetime" 
              value={formData.harvestDatetime} 
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg outline-none bg-white"
              required
            />
          </div>

          {/* Freshness Badge Widget */}
          <div className="mt-4 p-4 rounded-xl border" style={{ borderColor: condition.color, backgroundColor: condition.bg }}>
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-gray-900">Freshness Score</span>
              <span className="font-black text-2xl" style={{ color: condition.color }}>{freshness}%</span>
            </div>
            <div className="w-full bg-white/50 h-3 rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full transition-all duration-1000" 
                style={{ width: freshness + '%', backgroundColor: condition.color }}
              ></div>
            </div>
            <p className="text-sm mt-2 font-medium" style={{ color: condition.color }}>
              Condition: {condition.label}
            </p>
          </div>
        </div>

        {/* Pricing */}
        <div className="space-y-4 bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center">
            <h2 className="font-bold text-lg text-gray-900">Pricing Pricing</h2>
          </div>

          <div className="bg-green-pale p-4 rounded-lg flex gap-3 border border-green-200">
            <Info size={24} className="text-green-primary shrink-0" />
            <div>
              <p className="text-sm text-green-900 font-medium">Suggested Price</p>
              <p className="text-2xl font-bold text-green-primary">₹{suggestedPrice}/kg</p>
              <p className="text-xs text-green-700 mt-1">Based on live market rate and current freshness.</p>
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Your Asking Price (₹/kg)</label>
            <input 
              type="number" step="0.5" name="farmerAskingPrice" 
              value={formData.farmerAskingPrice} 
              onChange={handleChange}
              placeholder={`e.g. ${suggestedPrice}`} required
              className="w-full p-3 border border-gray-300 rounded-lg outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Minimum Price (₹/kg) - <span className="text-xs text-gray-500">Hidden from buyer</span></label>
            <input 
              type="number" step="0.5" name="minAcceptablePrice" 
              value={formData.minAcceptablePrice} 
              onChange={handleChange}
              placeholder="e.g. 18" required
              className="w-full p-3 border border-gray-300 rounded-lg outline-none"
            />
          </div>
        </div>

        {/* Photos (Mock UI) */}
        <div className="space-y-4 bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="font-bold text-lg text-gray-900">Crop Photos</h2>
          <div className="grid grid-cols-3 gap-3">
            <div className="aspect-square border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-500 bg-gray-50 cursor-pointer hover:border-green-primary">
              <Upload size={24} />
              <span className="text-xs mt-1">Upload</span>
            </div>
            {/* Empty slots */}
            <div className="aspect-square border border-gray-200 rounded-xl bg-gray-50"></div>
            <div className="aspect-square border border-gray-200 rounded-xl bg-gray-50"></div>
          </div>
          <p className="text-xs text-gray-500">Add 2 to 6 photos showing the crop clearly.</p>
        </div>

        <button 
          type="submit"
          className="w-full bg-green-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-green-deep transition-colors shadow-lg shadow-green-primary/30 mt-8"
        >
          Publish Listing
        </button>
      </form>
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
