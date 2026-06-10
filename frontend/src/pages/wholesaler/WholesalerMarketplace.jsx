import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Search, SlidersHorizontal, MapPin, Clock } from 'lucide-react';
import { getConditionLabel } from '../../utils/freshness';

export default function WholesalerMarketplace() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/crops').then(res => {
      setCrops(res.data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  const tabs = ['All', 'Category A', 'Category B', 'Category C'];

  const filteredCrops = activeTab === 'All' 
    ? crops 
    : crops.filter(c => `Category ${c.category}` === activeTab);

  return (
    <div className="min-h-screen bg-gray-50 pb-safe animate-fade-in relative">
      {/* Premium Sticky Header */}
      <div className="bg-white/80 backdrop-blur-xl px-4 pt-6 pb-3 sticky top-0 z-30 shadow-sm border-b border-white/20">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
              <ArrowLeft size={20} className="text-gray-700" />
            </button>
            <h1 className="text-2xl font-extrabold tracking-tight text-gray-900">Marketplace</h1>
          </div>
          <button className="w-10 h-10 flex items-center justify-center text-green-deep bg-green-50 rounded-full shadow-inner hover:bg-green-100 transition-colors">
            <Search size={20} />
          </button>
        </div>

        {/* Scrollable Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300 ${
                activeTab === tab 
                  ? 'bg-gradient-to-r from-green-primary to-green-600 text-white shadow-lg shadow-green-primary/30 transform scale-105' 
                  : 'bg-white border border-gray-200 text-gray-500 hover:bg-gray-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Strip */}
      <div className="px-4 py-4 flex items-center gap-3 overflow-x-auto no-scrollbar">
        <button className="flex items-center gap-2 text-xs font-bold px-4 py-2 bg-white shadow-sm border border-gray-100 rounded-xl whitespace-nowrap hover:border-gray-300 transition-colors">
          <SlidersHorizontal size={16} /> Filters
        </button>
        <button className="text-xs font-bold px-4 py-2 bg-white shadow-sm border border-gray-100 rounded-xl whitespace-nowrap hover:border-gray-300">Distance</button>
        <button className="text-xs font-bold px-4 py-2 bg-white shadow-sm border border-gray-100 rounded-xl whitespace-nowrap hover:border-gray-300">Freshest First</button>
      </div>

      <div className="px-4">
        {loading && (
          <div className="space-y-4 mt-2">
            {[1,2,3].map(i => (
              <div key={i} className="bg-white rounded-3xl h-72 border border-gray-100 shadow-sm shimmer"></div>
            ))}
          </div>
        )}
        
        {!loading && crops.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="text-gray-400" size={32} />
            </div>
            <h3 className="text-lg font-bold text-gray-900">No crops found</h3>
            <p className="text-gray-500 text-sm mt-1">Try checking back later</p>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 pb-6">
          {filteredCrops.map((crop, index) => {
            const condition = getConditionLabel(crop.freshness_score);
            return (
              <div 
                key={crop.id} 
                className="group bg-white rounded-3xl overflow-hidden shadow-lg shadow-gray-200/50 border border-gray-100 flex flex-col hover:-translate-y-1 transition-transform duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Premium Photo Header */}
                <div className="relative h-56 bg-gray-100 overflow-hidden">
                  <img 
                    src={crop.photos ? crop.photos[0] : "https://images.unsplash.com/photo-1546470427-e26264be0b0d?w=400"} 
                    alt={crop.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  
                  {/* Glassmorphism Badge */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-sm font-black text-sm flex items-center gap-1 border border-white/50" style={{ color: condition.color }}>
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: condition.color }}></div>
                    {crop.freshness_score}% Fresh
                  </div>
                  
                  <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md text-white px-3 py-1.5 rounded-xl text-xs font-bold shadow-sm">
                    Cat {crop.category}
                  </div>
                </div>

                {/* Body */}
                <div className="p-5 flex flex-col gap-4 relative">
                  <div className="absolute -top-6 right-5 bg-white p-2 rounded-2xl shadow-lg border border-gray-50">
                    <div className="bg-green-50 text-green-deep px-3 py-1 rounded-xl text-xs font-black">
                      {crop.quantity_kg} kg
                    </div>
                  </div>

                  <div className="flex justify-between items-start mt-1">
                    <div>
                      <h3 className="text-2xl font-black text-gray-900 leading-none">{crop.name}</h3>
                      <p className="text-sm font-medium text-gray-500 mt-1">{crop.variety}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-black text-green-primary">₹{crop.farmer_asking_price}</p>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">per kg</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-bold text-gray-500 bg-gray-50 p-3 rounded-2xl">
                    <div className="flex items-center gap-1.5">
                      <MapPin size={16} className="text-amber" /> 
                      {crop.city || "Nashik"}, {crop.state || "MH"}
                    </div>
                    <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                    <div className="flex items-center gap-1.5" style={{ color: condition.color }}>
                      {condition.label}
                    </div>
                  </div>

                  <button 
                    onClick={() => navigate(`/wholesaler/buy-request/${crop.id}`)} 
                    className="mt-2 w-full bg-gradient-to-r from-amber-400 to-amber-500 text-amber-950 py-4 rounded-2xl font-black text-lg hover:shadow-lg hover:shadow-amber-500/30 transition-all active:scale-95"
                  >
                    Send Buy Request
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
