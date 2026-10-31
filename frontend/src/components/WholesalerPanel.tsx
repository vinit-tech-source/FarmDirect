import React, { useState } from 'react';
import type { CropListing, UserProfile, CropCategory, TransportOption } from '../types';
import { 
  Sprout, Search, Sparkles, ShieldCheck, Truck, CheckCircle2, 
  LayoutDashboard, User, ShoppingBag, MessageSquare, CreditCard, 
  Bell, Settings, LogOut, ArrowRight, Construction, BarChart2,
  AlertTriangle, SlidersHorizontal, Clock, Bot, TrendingUp, Cpu, CloudSun
} from 'lucide-react';
import { LogisticsHub } from './LogisticsHub';
import { LiveTransportMap } from './LiveTransportMap';
import { useTranslation } from 'react-i18next';
import { LanguageSelector } from './LanguageSelector';
import { AiAssistantModal } from './AiAssistantModal';
import { MultiModelGradingModal } from './MultiModelGradingModal';

interface WholesalerPanelProps {
  wholesaler: UserProfile;
  listings: CropListing[];
  transportOptions: TransportOption[];
  onOpenChatWithFarmer: (farmerName: string) => void;
  onPlaceOrder: (listingId: string, transportId: string, qtyKg: number) => void;
  onNavigateToRole: (view: 'LANDING' | 'FARMER' | 'WHOLESALER' | 'LOGISTICS' | 'SANDBOX' | 'MARKET') => void;
}

export const WholesalerPanel: React.FC<WholesalerPanelProps> = ({
  wholesaler,
  listings,
  transportOptions,
  onOpenChatWithFarmer,
  onPlaceOrder,
  onNavigateToRole
}) => {
  const { t } = useTranslation();
  const [activeTabCat, setActiveTabCat] = useState<'ALL' | CropCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeNav, setActiveNav] = useState<'DASHBOARD' | 'BROWSE' | 'REQUESTS' | 'DELIVERIES' | 'PAYMENTS' | 'PROFILE' | 'NOTIFICATIONS'>('DASHBOARD');
  
  // Wholesaler Profile state
  const [isProfileComplete, setIsProfileComplete] = useState(false);
  const [showProfileWarning, setShowProfileWarning] = useState(false);

  // Filters state
  const [filterDistance, setFilterDistance] = useState<number | 'ALL'>('ALL');
  const [filterFreshness, setFilterFreshness] = useState<number | 'ALL'>('ALL');
  const [filterMaxPrice, setFilterMaxPrice] = useState<number | 'ALL'>('ALL');
  const [showFilters, setShowFilters] = useState(false);

  // Buy Order Modal States
  const [selectedCrop, setSelectedCrop] = useState<CropListing | null>(null);
  const [orderQty, setOrderQty] = useState<number>(500);
  const [selectedTransportId, setSelectedTransportId] = useState<string>('trans_02');
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
  const [isMultiModelOpen, setIsMultiModelOpen] = useState(false);

  const filteredListings = listings.filter((crop) => {
    const matchesCat = activeTabCat === 'ALL' || crop.category === activeTabCat;
    const matchesSearch = crop.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          crop.variety.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          crop.farmerLocation.toLowerCase().includes(searchQuery.toLowerCase());
                          
    const matchesDistance = filterDistance === 'ALL' || crop.distanceKm <= filterDistance;
    const matchesFreshness = filterFreshness === 'ALL' || crop.currentFreshnessScore >= filterFreshness;
    const matchesPrice = filterMaxPrice === 'ALL' || crop.askingPricePerKg <= filterMaxPrice;

    return matchesCat && matchesSearch && matchesDistance && matchesFreshness && matchesPrice;
  });

  const activeTransport = transportOptions.find(t => t.id === selectedTransportId) || transportOptions[0];
  const cropCostRs = selectedCrop ? selectedCrop.askingPricePerKg * orderQty : 0;
  const transportCostRs = activeTransport.totalCostRs;
  const farmerTransportShareRs = activeTransport.farmerShareRs;
  const platformFeeRs = Math.round(cropCostRs * 0.02);
  const totalUpfrontEscrowDepositRs = cropCostRs + transportCostRs;
  const netFarmerFinalPayoutRs = cropCostRs - farmerTransportShareRs - platformFeeRs;

  const handleOpenBuyModal = (crop: CropListing) => {
    if (!isProfileComplete) {
      setActiveNav('PROFILE');
      setShowProfileWarning(true);
      setTimeout(() => setShowProfileWarning(false), 4000);
      return;
    }
    setSelectedCrop(crop);
    setOrderQty(crop.stockKg > 500 ? 500 : crop.stockKg);
    setOrderConfirmed(false);
  };

  const handleConfirmOrder = () => {
    if (!selectedCrop) return;
    onPlaceOrder(selectedCrop.id, selectedTransportId, orderQty);
    setOrderConfirmed(true);
  };

  return (
    <div className="h-screen w-screen overflow-hidden flex bg-[#f8fafc]">
      
      {/* Left Sidebar (#f97316 Orange) */}
      <aside className="w-64 h-screen bg-[#f97316] text-white flex flex-col justify-between p-5 shrink-0 hidden md:flex sticky top-0 overflow-y-auto shadow-xl z-20 select-none">
        <div className="space-y-6">
          {/* Logo + Subtitle */}
          <div>
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigateToRole('LANDING')}>
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#f97316] shadow font-bold">
                <Sprout className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">FarmDirect</span>
            </div>
            <p className="text-[10px] font-extrabold uppercase text-orange-200 tracking-wider mt-1.5 ml-1">
              WHOLESALER PANEL
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1 pt-2">
            <button
              onClick={() => setActiveNav('DASHBOARD')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeNav === 'DASHBOARD'
                  ? 'bg-[#ea580c] text-white shadow-md border border-white/10'
                  : 'text-orange-100 hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>{t('nav.dashboard')}</span>
            </button>

            <button
              onClick={() => setActiveNav('PROFILE')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all ${
                activeNav === 'PROFILE'
                  ? 'bg-[#ea580c] text-white shadow-md border border-white/10 font-bold'
                  : 'text-orange-100 hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <User className="w-4 h-4" />
              <span>{t('nav.profile')}</span>
            </button>

            <button
              onClick={() => setActiveNav('BROWSE')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all ${
                activeNav === 'BROWSE'
                  ? 'bg-[#ea580c] text-white shadow-md border border-white/10 font-bold'
                  : 'text-orange-100 hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{t('nav.browse')}</span>
            </button>

            <button
              onClick={() => setActiveNav('REQUESTS')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all ${
                activeNav === 'REQUESTS'
                  ? 'bg-[#ea580c] text-white shadow-md border border-white/10 font-bold'
                  : 'text-orange-100 hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t('nav.requests')}</span>
            </button>

            <button
              onClick={() => setActiveNav('DELIVERIES')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all ${
                activeNav === 'DELIVERIES'
                  ? 'bg-[#ea580c] text-white shadow-md border border-white/10 font-bold'
                  : 'text-orange-100 hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <Truck className="w-4 h-4" />
              <span>{t('nav.deliveries')}</span>
            </button>

            <button
              onClick={() => setActiveNav('PAYMENTS')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all ${
                activeNav === 'PAYMENTS'
                  ? 'bg-[#ea580c] text-white shadow-md border border-white/10 font-bold'
                  : 'text-orange-100 hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              <span>{t('nav.payments')}</span>
            </button>

            <button
              onClick={() => onNavigateToRole('MARKET')}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold text-orange-100 hover:bg-white/10 hover:text-white transition-all"
            >
              <BarChart2 className="w-4 h-4" />
              <span>Live Mandi Rates</span>
              <span className="ml-auto text-[9px] px-1.5 py-0.5 bg-green-500/30 text-green-300 rounded-full font-bold">LIVE</span>
            </button>

            <button
              onClick={() => setIsMultiModelOpen(true)}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold text-orange-100 hover:bg-white/10 hover:text-white transition-all cursor-pointer"
            >
              <Cpu className="w-4 h-4 text-amber-200" />
              <span>YOLOv8 Vision Suite</span>
              <span className="ml-auto text-[9px] px-1.5 py-0.5 bg-amber-400/30 text-amber-200 rounded-full font-bold">CV</span>
            </button>
          </nav>
        </div>

        {/* Bottom Sidebar Items */}
        <div className="space-y-4 pt-4 border-t border-white/15">
          <div className="space-y-1">
            <button 
              onClick={() => setActiveNav('NOTIFICATIONS')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-all ${
                activeNav === 'NOTIFICATIONS'
                  ? 'bg-white/20 text-white font-bold'
                  : 'text-orange-100 hover:bg-white/10 font-medium'
              }`}
            >
              <Bell className="w-4 h-4 text-white" />
              <span>Notifications</span>
            </button>

            <button 
              onClick={() => onNavigateToRole('SANDBOX')}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-yellow-200 hover:bg-white/10 transition-all"
            >
              <Settings className="w-4 h-4" />
              <span>AI Routing Sandbox</span>
            </button>

            <button 
              onClick={() => onNavigateToRole('LANDING')}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-red-200 hover:bg-white/10 transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>

          <div className="pt-2">
            <LanguageSelector />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <div className="w-10 h-10 rounded-full bg-white text-[#f97316] font-extrabold flex items-center justify-center text-sm shadow">
              AA
            </div>
            <div className="overflow-hidden">
              <h4 className="text-sm font-extrabold text-white truncate">{wholesaler.name}</h4>
              <p className="text-[11px] text-orange-200 truncate">My Profile</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 h-screen overflow-y-auto p-4 sm:p-8 space-y-7 relative">
        
        {/* Top Search Bar & Switcher matching exact Screenshot 3 */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-30">
          <div className="relative flex-1 max-w-xl">
            <div className="relative flex w-full">
              <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-gray-400" />
              <input
                type="text"
                placeholder="Search crops..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-2xl text-sm font-medium outline-none focus:ring-2 focus:ring-[#f97316] shadow-sm"
              />
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className={`ml-2 px-4 py-2 rounded-2xl border transition-all flex items-center gap-2 text-sm font-bold shadow-sm ${showFilters ? 'bg-orange-100 border-orange-300 text-orange-700' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
                {(filterDistance !== 'ALL' || filterFreshness !== 'ALL' || filterMaxPrice !== 'ALL') && (
                  <span className="w-2 h-2 rounded-full bg-orange-500 absolute top-2 right-2 animate-pulse"></span>
                )}
              </button>
            </div>
            
            {showFilters && (
              <div className="absolute top-full left-0 mt-2 p-4 bg-white border border-gray-200 rounded-xl shadow-xl w-full flex flex-col gap-4 animate-fade-in z-50">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-extrabold text-gray-900">Advanced Filters</h4>
                  <button onClick={() => { setFilterDistance('ALL'); setFilterFreshness('ALL'); setFilterMaxPrice('ALL'); }} className="text-xs font-bold text-orange-600 hover:underline">Clear All</button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Max Distance</label>
                    <select value={filterDistance} onChange={(e) => setFilterDistance(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))} className="w-full text-sm border border-gray-300 px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-[#f97316]">
                      <option value="ALL">Any Distance</option>
                      <option value="50">&lt; 50 km</option>
                      <option value="100">&lt; 100 km</option>
                      <option value="200">&lt; 200 km</option>
                      <option value="500">&lt; 500 km</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Min Freshness</label>
                    <select value={filterFreshness} onChange={(e) => setFilterFreshness(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))} className="w-full text-sm border border-gray-300 px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-[#f97316]">
                      <option value="ALL">Any Freshness</option>
                      <option value="90">90%+ (Optimal)</option>
                      <option value="70">70%+ (Good)</option>
                      <option value="50">50%+ (Moderate)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Max Price (₹/kg)</label>
                    <select value={filterMaxPrice} onChange={(e) => setFilterMaxPrice(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))} className="w-full text-sm border border-gray-300 px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-[#f97316]">
                      <option value="ALL">Any Price</option>
                      <option value="20">&lt; ₹20/kg</option>
                      <option value="40">&lt; ₹40/kg</option>
                      <option value="80">&lt; ₹80/kg</option>
                      <option value="150">&lt; ₹150/kg</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            {/* Quick switcher to jump to Farmer Ramesh without logging out */}
            <button
              onClick={() => onNavigateToRole('FARMER')}
              className="bg-green-50 hover:bg-green-100 text-[#16532b] border border-green-300 text-xs font-bold px-3.5 py-2 rounded-xl transition-all shadow-sm flex items-center gap-1.5"
              title="Click to switch instantly to Farmer Ramesh Patel's view"
            >
              <span>Switch to Farmer View</span>
              <span>🧑‍🌾</span>
            </button>

            <div className="hidden sm:flex items-center gap-2 bg-white px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold shadow-sm">
              <span>English</span>
              <span className="text-[10px]">▼</span>
            </div>
          </div>
        </div>

        {/* Content Area Rendering */}
        {activeNav === 'PROFILE' ? (
          <div className="max-w-3xl mx-auto space-y-6 animate-fade-in-up">
            <div className="flex items-center gap-4 border-b border-gray-200 pb-5">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-[#ea580c]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-gray-900">Verified Business Profile</h2>
                <p className="text-sm text-gray-500 font-medium mt-1">Complete your KYC to access platform escrow and secure transportation.</p>
              </div>
            </div>

            {showProfileWarning && (
              <div className="bg-red-50 text-red-800 border border-red-200 p-3 rounded-lg text-sm font-bold flex items-center gap-2 animate-bounce">
                <AlertTriangle className="w-4 h-4" />
                Action Blocked: You must save your Business Profile before you can place orders!
              </div>
            )}

            <div className="ui-card p-6 md:p-8 bg-white space-y-6 border-t-4 border-t-orange-500">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Legal Business Name</label>
                  <input type="text" defaultValue={wholesaler.businessName} className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-[#f97316] outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">GST Number (15-digit)</label>
                  <input type="text" placeholder="e.g. 27AADCB2230M1Z2" className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-[#f97316] outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Representative Name</label>
                  <input type="text" defaultValue={wholesaler.name} className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-[#f97316] outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Contact Number</label>
                  <input type="text" defaultValue={wholesaler.phoneReal} className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-[#f97316] outline-none" />
                </div>
                <div className="md:col-span-2 border-t border-gray-100 pt-4 mt-2">
                  <h4 className="text-sm font-extrabold text-gray-900 mb-4">Warehouse & Receiving Details</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Full Warehouse Address</label>
                      <input type="text" defaultValue={wholesaler.location} className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-[#f97316] outline-none" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Receiving Capacity (Tons/day)</label>
                      <input type="number" defaultValue={20} className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-[#f97316] outline-none" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Standard Operating Hours</label>
                      <input type="text" defaultValue="04:00 AM - 02:00 PM" className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-[#f97316] outline-none" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 flex items-center justify-end">
                <button
                  onClick={() => {
                    setIsProfileComplete(true);
                    setShowProfileWarning(false);
                    setActiveNav('DASHBOARD');
                  }}
                  className="bg-[#ea580c] hover:bg-orange-700 text-white font-bold rounded-xl px-8 py-3 text-sm shadow-md transition-all flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Verify & Save Profile
                </button>
              </div>
            </div>
          </div>
        ) : activeNav === 'DASHBOARD' || activeNav === 'BROWSE' ? (
          <div className="space-y-7 animate-fade-in-up">
            {activeNav === 'DASHBOARD' && (
              <>
                {/* Title row */}
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 flex items-center gap-2">
                    {t('wholesaler.good_morning', { name: 'Amit' })}
                  </h1>
                  <p className="text-sm text-gray-500 font-medium mt-1">
                    {t('wholesaler.subtitle')}
                  </p>
                </div>

                {/* Profile Completion Notification Banner */}
                {!isProfileComplete && (
                  <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-in shadow-sm relative z-20">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 shrink-0 shadow-sm">
                        <AlertTriangle className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-extrabold text-yellow-900">{t('wholesaler.welcome_farmdirect')}</h4>
                        <p className="text-xs text-yellow-800 font-semibold mt-0.5">{t('wholesaler.complete_kyc')}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setActiveNav('PROFILE')}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white font-extrabold px-5 py-2.5 rounded-lg shadow-sm text-xs whitespace-nowrap transition-all"
                    >
                      {t('wholesaler.complete_profile_now')}
                    </button>
                  </div>
                )}

                {/* 4 Top Metric Cards matching Screenshot 3 (`12 / 3 / ₹4.2L / ₹38k`) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  <div className="ui-card hover-lift p-5 border-t-4 border-t-orange-500 flex flex-col justify-between">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">{t('wholesaler.purchases')}</p>
                    <div className="text-3xl font-extrabold text-gray-900 mt-2">12</div>
                  </div>

                  <div className="ui-card hover-lift p-5 border-t-4 border-t-blue-500 flex flex-col justify-between">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">{t('wholesaler.active_orders')}</p>
                    <div className="text-3xl font-extrabold text-gray-900 mt-2">3</div>
                  </div>

                  <div className="ui-card hover-lift p-5 border-t-4 border-t-green-500 flex flex-col justify-between">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">{t('wholesaler.total_spent')}</p>
                    <div className="text-3xl font-extrabold text-gray-900 mt-2">₹4.2L</div>
                  </div>

                  <div className="ui-card hover-lift p-5 border-t-4 border-t-purple-500 flex flex-col justify-between">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">{t('wholesaler.saved_fees')}</p>
                    <div className="text-3xl font-extrabold text-gray-900 mt-2">₹38k</div>
                  </div>
                </div>
              </>
            )}

        {/* Coastal Transit Decay Advisory Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-amber-950 via-orange-950 to-amber-900 text-white p-5 flex flex-col sm:flex-row items-center justify-between gap-4 border border-amber-500/30 shadow-md">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center text-amber-300 shrink-0 border border-white/10 shadow-inner">
              <CloudSun className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-extrabold text-sm text-white">Vashi APMC Destination Decay Advisory</h4>
                <span className="text-[10px] bg-red-500/30 text-red-200 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider border border-red-400/30">
                  HIGH HUMIDITY (82%)
                </span>
              </div>
              <p className="text-xs text-orange-100/90 mt-1 font-medium leading-relaxed">
                Coastal humidity at Mumbai Vashi APMC elevates fungal spoilage. Inbound Category C tomato trucks must verify ventilated tarpaulin transport and 100% upfront driver advance.
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsMultiModelOpen(true)}
            className="bg-amber-400 hover:bg-amber-300 text-gray-950 text-xs font-black px-4 py-2.5 rounded-xl transition-all shadow shrink-0 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Cpu className="w-4 h-4 text-gray-950" />
            <span>Verify YOLOv8 Vision</span>
          </button>
        </div>

        {/* Yellow/Cream Recommendation Card (`✨ AI Logistics Engine`) */}
        <div className="rounded-2xl bg-[#fffbeb] border border-[#fef08a] p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-sm font-extrabold text-[#b45309]">
            <Sparkles className="w-4 h-4 text-orange-500" />
            <span>✨ AI Logistics Engine: Recommended (Distance &lt; Shelf Life)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {listings.filter(l => (l.distanceKm / 40) < l.predictedShelfLifeHours).slice(0, 3).map((target) => (
              <div 
                key={target.id}
                onClick={() => handleOpenBuyModal(target)}
                className="hover-lift bg-white p-3.5 rounded-xl border border-amber-200/80 shadow-sm flex items-center gap-3 cursor-pointer hover:border-orange-400 transition-all"
              >
                <img 
                  src={target.imageUrl} 
                  alt={target.title} 
                  className="w-14 h-14 rounded-lg object-cover shrink-0"
                />
                <div className="overflow-hidden">
                  <h4 className="text-sm font-extrabold text-gray-900 truncate">{target.title}</h4>
                  <p className="text-xs text-gray-500">{target.farmerLocation} • {target.distanceKm}km ({Math.ceil(target.distanceKm/40)}h)</p>
                  <p className="text-xs font-extrabold text-orange-600 mt-0.5">₹{target.askingPricePerKg.toFixed(2)}/kg</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category Tabs (`All / Category A / Category B / Category C`) exactly matching Screenshot 3 */}
        <div className="border-b border-gray-200 flex flex-wrap items-center gap-8 text-sm font-extrabold pt-2">
          <button
            onClick={() => setActiveTabCat('ALL')}
            className={`pb-3 transition-all ${
              activeTabCat === 'ALL'
                ? 'text-[#f97316] border-b-2 border-[#f97316]'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            All
          </button>

          <button
            onClick={() => setActiveTabCat('CAT_A')}
            className={`pb-3 transition-all ${
              activeTabCat === 'CAT_A'
                ? 'text-[#f97316] border-b-2 border-[#f97316]'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Category A — Long Life
          </button>

          <button
            onClick={() => setActiveTabCat('CAT_B')}
            className={`pb-3 transition-all ${
              activeTabCat === 'CAT_B'
                ? 'text-[#f97316] border-b-2 border-[#f97316]'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Category B — Medium Life
          </button>

          <button
            onClick={() => setActiveTabCat('CAT_C')}
            className={`pb-3 transition-all ${
              activeTabCat === 'CAT_C'
                ? 'text-[#f97316] border-b-2 border-[#f97316]'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Category C — Perishable
          </button>
        </div>

        {/* Crop Grid matching exact Screenshot 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredListings.map((crop) => (
            <div key={crop.id} className="ui-card hover-lift backdrop-blur-xl bg-white/70 border border-white/50 overflow-hidden flex flex-col justify-between hover:border-orange-300 transition-all">
              <div>
                {/* Image & Badges */}
                <div className="relative h-44 overflow-hidden bg-gray-100">
                  <img
                    src={crop.imageUrl}
                    alt={crop.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute bottom-2.5 left-2.5">
                    <span className="bg-white/95 backdrop-blur-md text-red-700 text-[11px] font-extrabold px-2.5 py-1 rounded-md shadow-sm border border-gray-200">
                      {crop.category === 'CAT_A' ? 'Category A' : crop.category === 'CAT_B' ? 'Category B' : 'Category C'}
                    </span>
                  </div>
                  <div className="absolute top-2.5 right-2.5 flex flex-col gap-1 items-end">
                    <span className={`bg-white/95 backdrop-blur-md text-xs font-extrabold px-2.5 py-1 rounded-md shadow-sm border flex items-center gap-1 ${
                      crop.currentFreshnessScore >= 85 ? 'text-green-700 border-green-200' : 'text-red-600 border-red-200'
                    }`}>
                      <span className={`w-2 h-2 rounded-full ${crop.currentFreshnessScore >= 85 ? 'bg-green-500' : 'bg-red-500'}`}></span>
                      {crop.currentFreshnessScore}% Fresh
                    </span>
                    <span className={`bg-white/95 backdrop-blur-md text-[10px] font-extrabold px-2 py-0.5 rounded shadow-sm border flex items-center gap-1 ${
                      Math.ceil(crop.distanceKm/40) < crop.predictedShelfLifeHours ? 'text-blue-700 border-blue-200' : 'text-red-700 border-red-200'
                    }`}>
                      Transit: {Math.ceil(crop.distanceKm/40)}h | AI Shelf: {crop.predictedShelfLifeHours}h
                    </span>
                  </div>
                  <div className="absolute bottom-2.5 right-2.5">
                    <span className="text-[10px] text-white/90 font-bold bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm">
                      ⏱ {crop.harvestTimestamp.includes('ago') ? crop.harvestTimestamp : '2h ago'}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 space-y-3">
                  <div>
                    <h4 className="font-extrabold text-base text-gray-900">{crop.title}</h4>
                    <p className="text-sm font-extrabold text-orange-600 mt-1">₹{crop.askingPricePerKg.toFixed(2)}/kg</p>
                  </div>

                  <div className="pt-2 border-t border-gray-100 text-xs text-gray-600 font-medium space-y-1">
                    <div className="flex justify-between">
                      <span>📍 {crop.farmerLocation}</span>
                      <span className="font-bold text-gray-900">{crop.distanceKm} km</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Stock Available:</span>
                      <span className="font-bold text-gray-900">{crop.stockKg} kg</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="p-4 pt-0 grid grid-cols-2 gap-2 border-t border-gray-100 mt-2 pt-3">
                <button
                  onClick={() => onOpenChatWithFarmer(crop.farmerName)}
                  className="px-3 py-2 rounded-xl border border-gray-300 hover:bg-gray-50 text-xs font-bold text-gray-700 flex items-center justify-center gap-1"
                >
                  <span>💬 Chat</span>
                </button>
                <button
                  onClick={() => handleOpenBuyModal(crop)}
                  className="bg-[#f97316] hover:bg-orange-600 text-white text-xs font-bold px-3 py-2 rounded-xl shadow-sm transition-all flex items-center justify-center gap-1"
                >
                  <span>Buy</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
        </div>
        ) : activeNav === 'REQUESTS' ? (
          <div className="max-w-4xl mx-auto space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-between border-b border-gray-200 pb-5">
              <div>
                <h2 className="text-2xl font-extrabold text-gray-900">My Buy Requests & Orders</h2>
                <p className="text-sm text-gray-500 font-medium mt-1">Track your active bids, confirmed orders, and escrow status.</p>
              </div>
            </div>
            
            <div className="space-y-4">
              {/* Mock Request 1 */}
              <div className="ui-card p-5 bg-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-l-4 border-l-yellow-400">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center text-yellow-600">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-extrabold text-gray-900 text-lg">Fresh Baby Spinach (500 kg)</h4>
                      <span className="bg-yellow-100 text-yellow-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-yellow-300">AWAITING FARMER</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Farmer: Ramesh Patel • Rate: ₹14.00/kg • Total: ₹7,000</p>
                  </div>
                </div>
                <div className="text-left md:text-right w-full md:w-auto mt-2 md:mt-0 pt-3 md:pt-0 border-t md:border-0 border-gray-100">
                  <p className="text-[10px] font-bold uppercase text-gray-400">Deposit Required</p>
                  <p className="font-extrabold text-gray-900 text-lg">₹9,800</p>
                  <button className="mt-1 text-xs font-bold text-orange-600 hover:underline">View Details</button>
                </div>
              </div>

              {/* Mock Request 2 */}
              <div className="ui-card p-5 bg-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-l-4 border-l-green-500">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
                    <Truck className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-extrabold text-gray-900 text-lg">Desi Red Tomatoes (300 kg)</h4>
                      <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-green-300">IN TRANSIT</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Farmer: Ramesh Patel • Rate: ₹16.00/kg • Total: ₹4,800</p>
                  </div>
                </div>
                <div className="text-left md:text-right w-full md:w-auto mt-2 md:mt-0 pt-3 md:pt-0 border-t md:border-0 border-gray-100">
                  <p className="text-[10px] font-bold uppercase text-gray-400">Escrow Locked</p>
                  <p className="font-extrabold text-green-600 text-lg">₹6,800</p>
                  <button onClick={() => onNavigateToRole('LOGISTICS')} className="mt-1 text-xs font-bold text-orange-600 hover:underline flex items-center gap-1">Track Transport <ArrowRight className="w-3 h-3"/></button>
                </div>
              </div>
            </div>
          </div>
        ) : activeNav === 'PAYMENTS' ? (
          <div className="max-w-5xl mx-auto space-y-6 animate-fade-in-up">
            <div className="flex items-center gap-4 border-b border-gray-200 pb-5 mb-6">
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-[#ea580c]">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-gray-900">Payments & Escrow</h2>
                <p className="text-sm text-gray-500 font-medium">Manage your purchases, escrow balances, and transport payments.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="ui-card p-6 border-t-4 border-t-orange-600 flex flex-col justify-between bg-gradient-to-br from-orange-50 to-white">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Total Spent (30 Days)</p>
                <div className="text-3xl font-extrabold text-orange-700 mt-2">₹4,20,500</div>
                <p className="text-xs font-bold text-orange-600 mt-2 flex items-center gap-1"><TrendingUp className="w-3 h-3"/> +8% vs last month</p>
              </div>
              <div className="ui-card p-6 border-t-4 border-t-yellow-500 flex flex-col justify-between">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Locked in Escrow</p>
                <div className="text-3xl font-extrabold text-yellow-600 mt-2">₹42,800</div>
                <p className="text-xs font-bold text-gray-400 mt-2">Across 3 Active Orders</p>
              </div>
              <div className="ui-card p-6 border-t-4 border-t-blue-500 flex flex-col justify-between">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Transport Costs</p>
                <div className="text-3xl font-extrabold text-blue-700 mt-2">₹18,400</div>
                <p className="text-xs font-bold text-gray-400 mt-2">50/50 Split Applied</p>
              </div>
              <div className="ui-card p-6 border-t-4 border-t-green-500 flex flex-col justify-between">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Wallet Balance</p>
                <div className="text-3xl font-extrabold text-green-700 mt-2">₹1,50,000</div>
                <p className="text-xs font-bold text-green-600 mt-2 flex items-center gap-1">Available for purchases</p>
              </div>
            </div>

            <div className="mt-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-extrabold text-gray-900">Transaction History</h3>
                <button className="text-sm font-extrabold text-[#ea580c] hover:underline">Download Statement</button>
              </div>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50 text-gray-500 text-xs uppercase font-extrabold border-b border-gray-200">
                        <th className="px-6 py-4">Transaction ID</th>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4">Order Details</th>
                        <th className="px-6 py-4">Seller (Farmer)</th>
                        <th className="px-6 py-4">Amount Paid</th>
                        <th className="px-6 py-4 text-right">Payment Status</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm font-semibold text-gray-700 divide-y divide-gray-100">
                      <tr className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4 font-mono text-xs text-gray-400">#ORD-9921</td>
                        <td className="px-6 py-4 text-gray-500">Today, 09:15 AM</td>
                        <td className="px-6 py-4"><span className="font-extrabold text-gray-900">Fresh Baby Spinach</span> (500kg)</td>
                        <td className="px-6 py-4">Ramesh Patel</td>
                        <td className="px-6 py-4 font-extrabold text-orange-700">₹9,800</td>
                        <td className="px-6 py-4 text-right">
                          <span className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-700 px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase">
                            <ShieldCheck className="w-3 h-3" /> Escrow Locked
                          </span>
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4 font-mono text-xs text-gray-400">#ORD-9844</td>
                        <td className="px-6 py-4 text-gray-500">Yesterday</td>
                        <td className="px-6 py-4"><span className="font-extrabold text-gray-900">Desi Red Tomatoes</span> (300kg)</td>
                        <td className="px-6 py-4">Ramesh Patel</td>
                        <td className="px-6 py-4 font-extrabold text-orange-700">₹6,800</td>
                        <td className="px-6 py-4 text-right">
                          <span className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-700 px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase">
                            <ShieldCheck className="w-3 h-3" /> Escrow Locked
                          </span>
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4 font-mono text-xs text-gray-400">#ORD-9710</td>
                        <td className="px-6 py-4 text-gray-500">Aug 01, 2026</td>
                        <td className="px-6 py-4"><span className="font-extrabold text-gray-900">Nashik Onions</span> (1000kg)</td>
                        <td className="px-6 py-4">Prakash Patil</td>
                        <td className="px-6 py-4 font-extrabold text-orange-700">₹24,500</td>
                        <td className="px-6 py-4 text-right">
                          <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase">
                            <CheckCircle2 className="w-3 h-3" /> Released to Farmer
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        ) : activeNav === 'DELIVERIES' ? (
          <div className="h-full">
            <LogisticsHub onNavigateToRole={onNavigateToRole} isEmbedded={true} role="WHOLESALER" />
          </div>
        ) : activeNav === 'NOTIFICATIONS' ? (
          <div className="max-w-3xl mx-auto space-y-6 animate-fade-in-up mt-8">
             <div className="flex items-center gap-4 border-b border-gray-200 pb-5 mb-6">
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-[#ea580c]">
                <Bell className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-gray-900">Notifications</h2>
                <p className="text-sm text-gray-500 font-medium">Stay updated with your latest alerts and updates.</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center text-gray-500">
               No new notifications at the moment.
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center py-20 text-center animate-fade-in">
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center text-[#f97316] mb-6 shadow-inner">
              <Construction className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Module Unlocked in Phase 2</h2>
            <p className="text-gray-500 max-w-md font-medium leading-relaxed">
              The <span className="font-bold text-gray-700">{activeNav}</span> module is part of the next scheduled release. It will include deep integrations and analytics.
            </p>
            <button
              onClick={() => setActiveNav('DASHBOARD')}
              className="mt-8 bg-[#f97316] hover:bg-orange-600 text-white font-bold px-6 py-2.5 rounded-xl shadow-md transition-all"
            >
              Return to Dashboard
            </button>
          </div>
        )}

      </main>

      {/* Buy & Escrow Calculation Modal */}
      {selectedCrop && (
        <div className="modal-overlay">
          <div className="glass-panel max-w-3xl w-full p-6 md:p-8 space-y-6 max-h-[92vh] overflow-y-auto rounded-3xl">
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <div>
                <span className="bg-orange-100 text-[#f97316] text-xs px-2.5 py-0.5 rounded-full font-extrabold border border-orange-300">
                  Escrow Order & 50/50 Logistics Calculator
                </span>
                <h3 className="text-2xl font-extrabold text-gray-900 mt-1">{selectedCrop.title}</h3>
                <p className="text-xs text-gray-500">Farmer: {selectedCrop.farmerName} • Distance: {selectedCrop.distanceKm} km</p>
              </div>
              <button
                onClick={() => setSelectedCrop(null)}
                className="text-gray-400 hover:text-gray-600 font-bold text-lg"
              >
                ✕
              </button>
            </div>

            {!orderConfirmed ? (
              <div className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-200">
                  <div>
                    <label className="block text-[11px] uppercase font-bold text-gray-500 mb-1">Order Volume (kg)</label>
                    <input
                      type="number"
                      max={selectedCrop.stockKg}
                      value={orderQty}
                      onChange={(e) => setOrderQty(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-xl font-extrabold text-base text-gray-900 outline-none focus:ring-2 focus:ring-[#f97316]"
                    />
                    <span className="text-[10px] text-gray-400">Max available: {selectedCrop.stockKg} kg</span>
                  </div>
                  <div>
                    <span className="block text-[11px] uppercase font-bold text-gray-500 mb-1">Crop Rate</span>
                    <p className="text-lg font-extrabold text-orange-600">₹{selectedCrop.askingPricePerKg.toFixed(2)} / kg</p>
                    <span className="text-[10px] text-gray-500">Zero Commission</span>
                  </div>
                  <div>
                    <span className="block text-[11px] uppercase font-bold text-gray-500 mb-1">Gross Crop Value</span>
                    <p className="text-lg font-extrabold text-blue-900">₹{cropCostRs.toLocaleString()}</p>
                    <span className="text-[10px] text-green-600 font-bold">Direct to Farmer</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-extrabold text-gray-900 flex items-center gap-2">
                    <Truck className="w-4 h-4 text-orange-600" />
                    Select Transport Model (Mandatory 50/50 Cost Split)
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {transportOptions.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedTransportId(opt.id)}
                        className={`p-4 rounded-2xl border-2 text-left transition-all ${
                          selectedTransportId === opt.id
                            ? 'border-[#f97316] bg-orange-50/80 shadow-md'
                            : 'border-gray-200 bg-white hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${opt.model === 'MODEL_2_LOCAL' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                            {opt.model === 'MODEL_2_LOCAL' ? '🚀 Model 2 (MVP)' : opt.model === 'MODEL_1_PORTER' ? '🏙️ Model 1' : '🌱 Model 3'}
                          </span>
                        </div>
                        <h5 className="font-extrabold text-sm text-gray-900 mt-2">{opt.name}</h5>
                        <p className="text-xs text-gray-500 mt-0.5">{opt.vehicleType}</p>
                        <div className="mt-3 pt-2 border-t border-gray-200/80 text-xs font-bold flex justify-between text-gray-700">
                          <span>Total Transport:</span>
                          <span>₹{opt.totalCostRs.toLocaleString()}</span>
                        </div>
                        <div className="text-[11px] text-[#f97316] font-extrabold flex justify-between mt-0.5">
                          <span>Your 50% Share:</span>
                          <span>₹{opt.wholesalerShareRs.toLocaleString()}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-900 text-white p-5 rounded-2xl space-y-3 font-mono text-xs shadow-inner">
                  <div className="flex items-center justify-between text-orange-300 font-bold text-sm border-b border-slate-800 pb-2 font-sans">
                    <span>💳 Razorpay Route Escrow Settlement Calculation</span>
                    <span>100% Upfront Driver Cash Resolution</span>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <div className="flex justify-between">
                      <span className="text-slate-400">1. Gross Crop Value (`{orderQty} kg × ₹{selectedCrop.askingPricePerKg}`):</span>
                      <span className="font-bold text-white">₹{cropCostRs.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">2. Total Transport Fee (`{activeTransport.totalDistanceKm} km × ₹{activeTransport.costPerKm}/km`):</span>
                      <span className="font-bold text-orange-400">₹{transportCostRs.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-yellow-300 font-bold">
                      <span>3. Your Total Upfront Escrow Deposit (`Crop + 100% Transport`):</span>
                      <span className="text-sm">₹{totalUpfrontEscrowDepositRs.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-300 leading-relaxed font-sans">
                    💡 <strong>Upfront Cash Breakdown:</strong> The platform pays transport driver <strong>Santosh (₹{transportCostRs.toLocaleString()})</strong> directly in advance so they load the crop without asking Farmer Ramesh for cash. When the truck arrives at your Mumbai warehouse, the system automatically deducts Farmer Ramesh's 50% transport share (`-₹{farmerTransportShareRs.toLocaleString()}`) and 2% platform fee (`-₹{platformFeeRs.toLocaleString()}`) from escrow, transferring <strong>₹{netFarmerFinalPayoutRs.toLocaleString()}</strong> net straight into Ramesh's bank account!
                  </div>
                </div>

                <LiveTransportMap 
                  farmerLocation={selectedCrop.farmerLocation}
                  wholesalerLocation="Mumbai Market"
                  distanceKm={selectedCrop.distanceKm}
                  farmerShareRs={farmerTransportShareRs}
                  wholesalerShareRs={activeTransport.wholesalerShareRs}
                  activeDrivers={activeTransport.model === 'MODEL_2_LOCAL' ? 4 : 2}
                />

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => setSelectedCrop(null)}
                    className="px-5 py-2.5 rounded-xl border border-gray-300 font-bold text-sm hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmOrder}
                    className="bg-[#f97316] hover:bg-orange-600 text-white font-bold rounded-xl px-7 py-3 text-sm shadow-lg flex items-center gap-2"
                  >
                    <ShieldCheck className="w-5 h-5" />
                    Confirm Deal & Deposit ₹{totalUpfrontEscrowDepositRs.toLocaleString()} into Escrow
                  </button>
                </div>

              </div>
            ) : (
              <div className="text-center py-8 space-y-4 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 animate-bounce" />
                </div>
                <h3 className="text-2xl font-extrabold text-gray-900">Order Confirmed & Digital Escrow Locked!</h3>
                <p className="text-sm text-gray-600 max-w-lg mx-auto">
                  Your deposit of <strong>₹{totalUpfrontEscrowDepositRs.toLocaleString()}</strong> is securely held in Razorpay Route Escrow. Driver Santosh (`+91 94220 81234`) has been dispatched for pickup in Nashik.
                </p>
                
                <div className="bg-green-50 p-4 rounded-2xl border border-green-200 max-w-md mx-auto text-left text-xs space-y-2">
                  <div className="flex justify-between font-bold text-green-900">
                    <span>Farmer Contact Unlocked:</span>
                    <span>{selectedCrop.farmerName} (`+91 98221 45892`)</span>
                  </div>
                  <div className="flex justify-between font-bold text-green-900">
                    <span>Driver Status:</span>
                    <span>En Route to Farm (`Model 2 Village Tempo`)</span>
                  </div>
                  <div className="flex justify-between font-bold text-green-900">
                    <span>Inspection Window:</span>
                    <span>6 Hours post warehouse arrival</span>
                  </div>
                </div>

                <div className="pt-4 flex justify-center gap-4">
                  <button
                    onClick={() => {
                      const fname = selectedCrop.farmerName;
                      setSelectedCrop(null);
                      onOpenChatWithFarmer(fname);
                    }}
                    className="bg-[#f97316] hover:bg-orange-600 text-white font-bold px-6 py-2.5 rounded-xl text-sm"
                  >
                    Open Live Bargain & Tracking Chat
                  </button>
                  <button
                    onClick={() => {
                      setSelectedCrop(null);
                      onNavigateToRole('LOGISTICS');
                    }}
                    className="px-6 py-2.5 rounded-xl border border-gray-300 font-bold text-sm hover:bg-gray-50"
                  >
                    View in Transport Map
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* Floating AI Assistant Button */}
      <button
        onClick={() => setIsAiAssistantOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-[#ea580c] to-orange-500 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition-transform z-40 border-2 border-white"
        title="Open Wholesaler Assistant"
      >
        <Bot className="w-6 h-6 animate-pulse" />
      </button>

      {/* Ai Assistant Modal */}
      <AiAssistantModal 
        isOpen={isAiAssistantOpen} 
        onClose={() => setIsAiAssistantOpen(false)}
        role="WHOLESALER"
      />

      {/* Multi-Model YOLOv8 Computer Vision Modal */}
      <MultiModelGradingModal
        isOpen={isMultiModelOpen}
        onClose={() => setIsMultiModelOpen(false)}
      />

    </div>
  );
};
