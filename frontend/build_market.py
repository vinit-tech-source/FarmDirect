# -*- coding: utf-8 -*-
import os

base_dir = r"c:\Users\Vinit Shinde\OneDrive\Desktop\TrueFarm\frontend\src"

files = {
    "pages/wholesaler/WholesalerMarketplace.jsx": """import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CROPS } from '../../data/mockData';
import { ArrowLeft, Search, SlidersHorizontal, MapPin, Clock } from 'lucide-react';
import { getConditionLabel } from '../../utils/freshness';

export default function WholesalerMarketplace() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');

  const tabs = ['All', 'Category A', 'Category B', 'Category C'];

  const filteredCrops = activeTab === 'All' 
    ? CROPS 
    : CROPS.filter(c => `Category ${c.category}` === activeTab);

  return (
    <div className="min-h-screen bg-gray-50 pb-safe animate-fade-in">
      {/* Header */}
      <div className="bg-white px-4 pt-4 pb-2 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl font-bold">Marketplace</h1>
          </div>
          <button className="p-2 text-green-primary bg-green-50 rounded-full">
            <Search size={20} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === tab 
                  ? 'bg-green-primary text-white shadow-md' 
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Strip */}
      <div className="px-4 py-3 flex items-center gap-3 overflow-x-auto no-scrollbar border-b border-gray-100 bg-white">
        <button className="flex items-center gap-1 text-xs font-medium px-3 py-1.5 border border-gray-200 rounded-lg whitespace-nowrap">
          <SlidersHorizontal size={14} /> Filters
        </button>
        <button className="text-xs font-medium px-3 py-1.5 border border-gray-200 rounded-lg whitespace-nowrap">Distance</button>
        <button className="text-xs font-medium px-3 py-1.5 border border-gray-200 rounded-lg whitespace-nowrap">Freshest First</button>
        <button className="text-xs font-medium px-3 py-1.5 border border-gray-200 rounded-lg whitespace-nowrap">Price: Low to High</button>
      </div>

      <div className="p-4">
        <h2 className="text-sm font-bold text-gray-500 mb-3 uppercase tracking-wider">Available Crops</h2>
        
        <div className="grid grid-cols-1 gap-4">
          {filteredCrops.map(crop => {
            const condition = getConditionLabel(crop.freshnessScore);
            return (
              <div key={crop.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col">
                {/* Photo Header */}
                <div className="relative h-48 bg-gray-200">
                  <img src={crop.photos[0]} alt={crop.name} className="w-full h-full object-cover" />
                  
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold border" style={{ borderColor: condition.color, color: condition.color }}>
                    Freshness: {crop.freshnessScore}%
                  </div>
                  
                  <div className="absolute top-3 right-3 bg-black/60 text-white px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1">
                    Cat {crop.category}
                  </div>
                </div>

                {/* Body */}
                <div className="p-4 flex flex-col gap-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{crop.name} <span className="text-sm font-normal text-gray-500">({crop.variety})</span></h3>
                      <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                        <MapPin size={12} /> {crop.city}, {crop.state} (approx 45km)
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-black text-green-primary">₹{crop.farmerAskingPrice}</p>
                      <p className="text-xs text-gray-500">per kg</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                    <div>
                      <p className="text-xs text-gray-500">Available Stock</p>
                      <p className="font-bold text-gray-900">{crop.quantityKg} kg</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Condition</p>
                      <p className="font-bold" style={{ color: condition.color }}>{condition.label}</p>
                    </div>
                  </div>

                  <button className="mt-2 w-full bg-amber text-amber-900 py-3 rounded-xl font-bold hover:bg-amber-500 transition-colors">
                    View & Send Buy Request
                  </button>
                </div>
              </div>
            );
          })}
        </div>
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

# Update WholesalerHome.jsx
wh_path = os.path.join(base_dir, "pages/wholesaler/WholesalerHome.jsx")
with open(wh_path, "r", encoding="utf-8") as f:
    wh_code = f.read()

wh_code = wh_code.replace("import React from 'react';", "import React from 'react';\nimport { useNavigate } from 'react-router-dom';")
wh_code = wh_code.replace("export default function WholesalerHome() {", "export default function WholesalerHome() {\n  const navigate = useNavigate();")
wh_code = wh_code.replace(
    "<div className=\"bg-white rounded-xl p-6 text-center text-gray-500 shadow-sm border border-gray-100\">\n          Browse marketplace coming soon.\n        </div>",
    "<button onClick={() => navigate('/wholesaler/marketplace')} className=\"w-full bg-white rounded-xl p-6 text-center shadow-sm border border-green-200 hover:border-green-primary transition-all group\">\n          <p className=\"text-lg font-bold text-green-deep group-hover:text-green-primary\">Browse Marketplace &rarr;</p>\n          <p className=\"text-sm text-gray-500 mt-1\">View fresh crops from direct farmers</p>\n        </button>"
)

with open(wh_path, "w", encoding="utf-8") as f:
    f.write(wh_code)

# Update App.jsx
app_path = os.path.join(base_dir, "App.jsx")
with open(app_path, "r", encoding="utf-8") as f:
    app_code = f.read()

if "import WholesalerMarketplace from" not in app_code:
    app_code = app_code.replace(
        "import WholesalerHome from './pages/wholesaler/WholesalerHome';",
        "import WholesalerHome from './pages/wholesaler/WholesalerHome';\nimport WholesalerMarketplace from './pages/wholesaler/WholesalerMarketplace';"
    )
    app_code = app_code.replace(
        '<Route path="/" element={<WholesalerHome />} />',
        '<Route path="/" element={<WholesalerHome />} />\n            <Route path="/marketplace" element={<WholesalerMarketplace />} />'
    )
    with open(app_path, "w", encoding="utf-8") as f:
        f.write(app_code)

print("Updated Wholesaler Marketplace and routes")
