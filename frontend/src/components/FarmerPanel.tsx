import React, { useState } from 'react';
import type { CropListing, UserProfile, CropCategory } from '../types';
import { 
  Sprout, PlusCircle, Sparkles, CheckCircle2, PhoneCall, Clock, 
  Camera, Cpu, LayoutDashboard, User, ListPlus, Package, MessageSquare, Truck, 
  Wallet, Bell, Settings, LogOut, TrendingUp, Eye, Landmark, Bot, Construction,
  AlertTriangle, AlertCircle
} from 'lucide-react';
import { SubsidyWizard } from './SubsidyWizard';
import { LogisticsHub } from './LogisticsHub';
import { useTranslation } from 'react-i18next';
import { LanguageSelector } from './LanguageSelector';
import { AiAssistantModal } from './AiAssistantModal';

interface FarmerPanelProps {
  farmer: UserProfile;
  listings: CropListing[];
  onAddListing: (newListing: CropListing) => void;
  showRingAlert: boolean;
  onAcceptRingAlert: () => void;
  onTriggerSimulatedAlert: () => void;
  onNavigateToRole: (view: 'LANDING' | 'FARMER' | 'WHOLESALER' | 'LOGISTICS' | 'SANDBOX') => void;
  onOpenChats: () => void;
}

export const FarmerPanel: React.FC<FarmerPanelProps> = ({
  farmer,
  listings,
  onAddListing,
  showRingAlert,
  onAcceptRingAlert,
  onTriggerSimulatedAlert,
  onNavigateToRole,
  onOpenChats
}) => {
  const { t } = useTranslation();
  const [activeNav, setActiveNav] = useState<'DASHBOARD' | 'PROFILE' | 'LISTINGS' | 'SUBSIDIES' | 'EARNINGS' | 'NOTIFICATIONS' | 'LOGISTICS'>('DASHBOARD');
  const [isProfileComplete, setIsProfileComplete] = useState(false);
  const [showProfileWarning, setShowProfileWarning] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
  const [title, setTitle] = useState('Red Tomatoes');
  const [variety, setVariety] = useState('Desi Variety • 500 kg');
  const [category, setCategory] = useState<CropCategory>('CAT_C');
  const [stockKg, setStockKg] = useState(500);
  const [askingPrice, setAskingPrice] = useState(18.00);
  const [mandiPrice, setMandiPrice] = useState(16.00);

  // AI CV Simulation States
  const [aiAnalyzing, setAiAnalyzing] = useState(false);
  const [aiStage, setAiStage] = useState('');
  const [aiAnalyzedDone, setAiAnalyzedDone] = useState(false);
  const [computedF0, setComputedF0] = useState(96);
  const [computedShelfLife, setComputedShelfLife] = useState(48);
  const [computedSuggestedPrice, setComputedSuggestedPrice] = useState(18.50);

  const farmerListings = listings.filter(l => l.farmerId === farmer.id);

  const handleRunAiCheck = () => {
    setAiAnalyzing(true);
    setAiAnalyzedDone(false);
    setAiStage('Step 1/5: YOLOv8 Object Segmentation (Isolating Crop from Background)...');
    
    setTimeout(() => {
      setAiStage('Step 2/5: OpenCV Color Histogram Analysis (Ripeness & Color Spectrum Check)...');
    }, 800);

    setTimeout(() => {
      setAiStage('Step 3/5: PyTorch Deep CNN Defect Detection (Checking Surface Cracks & Bruising)...');
    }, 1600);

    setTimeout(() => {
      setAiStage('Step 4/5: Scraping Professional Agricultural Markets for Live Rates...');
    }, 2400);

    setTimeout(() => {
      setAiStage('Step 5/5: Running Comparative Pricing Matrix on FarmDirect Platform...');
    }, 3200);

    setTimeout(() => {
      const f0 = category === 'CAT_C' ? 95 : category === 'CAT_B' ? 92 : 98;
      const shelfLife = category === 'CAT_C' ? 48 : category === 'CAT_B' ? 1440 : 8760;
      const suggested = +(mandiPrice * 1.18).toFixed(2);
      setComputedF0(f0);
      setComputedShelfLife(shelfLife);
      setComputedSuggestedPrice(suggested);
      setAiAnalyzing(false);
      setAiAnalyzedDone(true);
    }, 4000);
  };

  const handleSubmitNewCrop = (e: React.FormEvent) => {
    e.preventDefault();
    const newCrop: CropListing = {
      id: `crop_${Date.now().toString().slice(-4)}`,
      farmerId: farmer.id,
      farmerName: farmer.name,
      farmerLocation: farmer.location,
      distanceKm: 160,
      title: title,
      variety: variety,
      category: category,
      stockKg: Number(stockKg),
      askingPricePerKg: Number(askingPrice),
      mandiBenchmarkPrice: Number(mandiPrice),
      aiSuggestedPrice: aiAnalyzedDone ? computedSuggestedPrice : Number(askingPrice),
      harvestTimestamp: 'Just Now (Harvested today)',
      initialQualityF0: aiAnalyzedDone ? computedF0 : 94,
      currentFreshnessScore: aiAnalyzedDone ? computedF0 : 94,
      predictedShelfLifeHours: aiAnalyzedDone ? computedShelfLife : 48,
      conditionLabel: 'OPTIMAL',
      grade: 'Grade A (Premium)',
      imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80',
      views: 1,
      activeRequests: 0
    };
    onAddListing(newCrop);
    setIsModalOpen(false);
    setAiAnalyzedDone(false);
  };

  return (
    <div className="min-h-screen flex bg-[#f8fafc]">
      
      {/* Left Sidebar matching exact Screenshot 2 (#16532b Dark Green) */}
      <aside className="w-64 bg-[#16532b] text-white flex flex-col justify-between p-5 shrink-0 hidden md:flex min-h-screen shadow-xl z-20">
        <div className="space-y-6">
          {/* Logo + Subtitle */}
          <div>
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigateToRole('LANDING')}>
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#16532b] shadow font-bold">
                <Sprout className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">FarmDirect</span>
            </div>
            <p className="text-[10px] font-extrabold uppercase text-green-300 tracking-wider mt-1.5 ml-1">
              {t('farmer.panel_title', 'FARMER PANEL')}
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1 pt-2">
            <button
              onClick={() => setActiveNav('DASHBOARD')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeNav === 'DASHBOARD'
                  ? 'bg-[#1d6a38] text-white shadow-md border border-white/10'
                  : 'text-green-100 hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>{t('nav.dashboard', 'Dashboard')}</span>
            </button>

            <button
              onClick={() => setActiveNav('PROFILE')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all ${
                activeNav === 'PROFILE'
                  ? 'bg-[#1d6a38] text-white shadow-md font-bold'
                  : 'text-green-100 hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <User className="w-4 h-4" />
              <span>{t('nav.profile', 'My Profile')}</span>
            </button>

            <button
              onClick={() => {
                if (!isProfileComplete) {
                  setActiveNav('PROFILE');
                  setShowProfileWarning(true);
                  setTimeout(() => setShowProfileWarning(false), 4000);
                } else {
                  setIsModalOpen(true);
                }
              }}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-green-100 hover:bg-white/10 hover:text-white transition-all"
            >
              <ListPlus className="w-4 h-4" />
              <span>{t('farmer.nav_list_crop', 'List Crop')}</span>
            </button>

            <button
              onClick={() => setActiveNav('SUBSIDIES')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeNav === 'SUBSIDIES'
                  ? 'bg-[#1d6a38] text-white shadow-md border border-white/10'
                  : 'text-green-100 hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <Landmark className="w-4 h-4" />
              <span>{t('farmer.nav_govt_schemes', 'Govt Schemes')}</span>
            </button>

            <button
              onClick={() => setActiveNav('LISTINGS')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeNav === 'LISTINGS'
                  ? 'bg-[#1d6a38] text-white shadow-md border border-white/10'
                  : 'text-green-100 hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>{t('farmer.nav_my_listings', 'My Listings')}</span>
            </button>

            <button
              onClick={onOpenChats}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-green-100 hover:bg-white/10 hover:text-white transition-all"
            >
              <div className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4" />
                <span>{t('farmer.nav_chats', 'Chats')}</span>
              </div>
              <span className="bg-orange-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">3</span>
            </button>

            <button
              onClick={() => setActiveNav('LOGISTICS')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeNav === 'LOGISTICS'
                  ? 'bg-[#1d6a38] text-white shadow-md font-bold'
                  : 'text-green-100 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Truck className="w-4 h-4" />
              <span>{t('farmer.nav_transport', 'Transport')}</span>
            </button>

            <button
              onClick={() => setActiveNav('EARNINGS')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all ${
                activeNav === 'EARNINGS'
                  ? 'bg-[#1d6a38] text-white shadow-md font-bold'
                  : 'text-green-100 hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <Wallet className="w-4 h-4" />
              <span>{t('farmer.nav_earnings', 'Earnings')}</span>
            </button>
          </nav>
        </div>

        {/* Bottom Sidebar Items */}
        <div className="space-y-4 pt-4 border-t border-white/10">
          <div className="space-y-1">
            <button 
              onClick={() => {
                onTriggerSimulatedAlert();
                setActiveNav('NOTIFICATIONS');
              }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-all ${
                activeNav === 'NOTIFICATIONS'
                  ? 'bg-white/20 text-white font-bold'
                  : 'text-green-100 hover:bg-white/10 font-medium'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Bell className="w-4 h-4 text-orange-400" />
                <span>{t('nav.notifications', 'Notifications')}</span>
              </div>
              {showRingAlert && <span className="w-2 h-2 rounded-full bg-orange-400 animate-ping" />}
            </button>

            <button 
              onClick={() => onNavigateToRole('SANDBOX')}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-yellow-300 hover:bg-white/10 transition-all"
            >
              <Settings className="w-4 h-4" />
              <span>{t('landing.sandbox_btn', 'AI Routing Sandbox')}</span>
            </button>

            <button 
              onClick={() => onNavigateToRole('LANDING')}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-red-300 hover:bg-white/10 transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span>{t('nav.logout', 'Logout')}</span>
            </button>
          </div>

          <div className="pt-2">
            <LanguageSelector />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <div className="w-10 h-10 rounded-full bg-orange-500 text-white font-extrabold flex items-center justify-center text-sm shadow">
              RP
            </div>
            <div className="overflow-hidden">
              <h4 className="text-sm font-extrabold text-white truncate">{farmer.name}</h4>
              <p className="text-[11px] text-green-300 truncate">My Profile</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto bg-[#f8fafc] p-6 lg:p-10 relative">
        
        {activeNav === 'SUBSIDIES' ? (
          <div className="animate-fade-in-up">
            <SubsidyWizard />
          </div>
        ) : activeNav === 'LOGISTICS' ? (
          <div className="animate-fade-in-up h-full">
            <LogisticsHub onNavigateToRole={onNavigateToRole} isEmbedded={true} role="FARMER" />
          </div>
        ) : activeNav === 'PROFILE' ? (
          <div className="max-w-3xl mx-auto space-y-6 animate-fade-in-up">
            <div className="flex items-center gap-4 border-b border-gray-100 pb-5 mb-6">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-[#16532b]">
                <User className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-gray-900">{t('farmer.profile_title', 'Farmer Profile')}</h2>
                <p className="text-sm text-gray-500 font-medium">{t('farmer.profile_subtitle', 'Complete your details to build trust with Wholesalers and start listing.')}</p>
              </div>
            </div>

            {showProfileWarning && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-700 flex items-start gap-3 border border-red-100 animate-pulse">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <p className="text-sm font-bold">{t('farmer.action_blocked', 'Action Blocked: Complete your profile before listing a crop!')}</p>
              </div>
            )}

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">{t('farmer.full_name', 'FULL NAME')}</label>
                  <input type="text" defaultValue="Ramesh Patel" className="w-full px-4 py-2 border border-gray-300 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-[#16532b] outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">{t('farmer.mobile_number', 'MOBILE NUMBER')}</label>
                  <input type="text" defaultValue="+91 98221 45892" className="w-full px-4 py-2 border border-gray-300 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-[#16532b] outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">{t('farmer.farm_location', 'FARM LOCATION / VILLAGE')}</label>
                  <input type="text" defaultValue="Nashik Village, Maharashtra" className="w-full px-4 py-2 border border-gray-300 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-[#16532b] outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">{t('farmer.land_size', 'TOTAL LAND SIZE (ACRES)')}</label>
                  <input type="text" defaultValue="5" className="w-full px-4 py-2 border border-gray-300 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-[#16532b] outline-none" />
                </div>
              </div>

              <div className="pt-4">
                <h3 className="text-sm font-extrabold text-gray-900 border-b border-gray-100 pb-2 mb-4">{t('farmer.bank_settlement', 'Direct Bank Settlement Details')}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">{t('farmer.bank_name', 'BANK NAME')}</label>
                    <input type="text" placeholder="e.g. State Bank of India" className="w-full px-4 py-2 border border-gray-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#16532b] outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">{t('farmer.ifsc_code', 'IFSC CODE')}</label>
                    <input type="text" placeholder="e.g. SBIN0001234" className="w-full px-4 py-2 border border-gray-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#16532b] outline-none" />
                  </div>
                </div>
              </div>

              <div className="pt-6 flex justify-end">
                <button 
                  onClick={() => {
                    setIsProfileComplete(true);
                    setActiveNav('DASHBOARD');
                  }}
                  className="bg-[#1d6a38] hover:bg-green-800 text-white font-bold px-6 py-2.5 rounded-xl shadow-md transition-all flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{t('farmer.save_profile', 'Save & Complete Profile')}</span>
                </button>
              </div>
            </div>
          </div>
        ) : activeNav === 'DASHBOARD' ? (
          <>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                {t('farmer.good_morning', { name: 'Ramesh' })} <span className="text-2xl">👋</span>
              </h1>
              <div className="self-end sm:self-auto shadow-sm rounded-xl overflow-hidden bg-white">
                <LanguageSelector />
              </div>
            </div>
            
            {showRingAlert && (
          <div className="ui-card p-6 bg-gradient-to-r from-orange-900 via-red-900 to-orange-950 text-white ring-alert border-2 border-orange-500 shadow-2xl animate-bounce">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-orange-500/30 border border-orange-400 flex items-center justify-center animate-ping">
                  <PhoneCall className="w-7 h-7 text-orange-300" />
                </div>
                <div>
                  <span className="bg-orange-500 text-white text-xs px-2.5 py-0.5 rounded font-extrabold uppercase tracking-wider">
                    🚨 Incoming Live Buy Request!
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1">
                    Wholesaler Amit Agarwal (`Vashi APMC, Mumbai`) sent a buy offer!
                  </h3>
                  <p className="text-orange-200 text-sm mt-0.5">
                    Requested Batch: <strong>500 kg Desi Red Tomatoes</strong> @ ₹16.00/kg • 50/50 Transport Split (`Model 2 Local Tempo`)
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={onAcceptRingAlert}
                  className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-extrabold px-6 py-3 rounded-xl shadow-lg transition-transform transform hover:scale-105 flex items-center gap-2 text-sm"
                >
                  <PhoneCall className="w-4 h-4" />
                  Accept & Open Negotiation Chat
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 4 Metric Cards exactly matching Screenshot 2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="ui-card p-6 border-l-4 border-l-green-600 flex flex-col justify-between">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">{t('farmer.metric_active_listings', 'Active Listings')}</p>
            <div className="text-3xl font-extrabold text-gray-900 mt-2">{farmerListings.length}</div>
          </div>

          <div className="ui-card p-6 border-l-4 border-l-green-500 flex flex-col justify-between">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">{t('farmer.metric_earned_month', 'Earned This Month')}</p>
            <div className="text-3xl font-extrabold text-[#16532b] mt-2">₹42,500</div>
          </div>

          <div className="ui-card p-6 border-l-4 border-l-blue-600 flex flex-col justify-between">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">{t('farmer.metric_pending_deliveries', 'Pending Deliveries')}</p>
            <div className="text-3xl font-extrabold text-gray-900 mt-2">1</div>
          </div>

          <div 
            onClick={onTriggerSimulatedAlert}
            className="ui-card p-6 border-l-4 border-l-orange-500 flex flex-col justify-between cursor-pointer hover:bg-orange-50/40 transition-colors"
            title="Click to simulate an incoming bid call from a Wholesaler"
          >
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">{t('farmer.metric_incoming_requests', 'Incoming Requests')}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-3xl font-extrabold text-gray-900">5</span>
              <span className="w-3.5 h-3.5 rounded-full bg-orange-500 animate-pulse"></span>
            </div>
          </div>
        </div>

        {/* Banner Row: "Ready to sell?" + "Local Mandi Rates" exactly matching Screenshot 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Ready to sell banner (`#16532b` green) */}
          <div className="lg:col-span-2 rounded-2xl bg-gradient-to-r from-[#16532b] to-[#1e7a3f] p-8 text-white shadow-lg flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 opacity-15 pointer-events-none">
              <Sprout className="w-80 h-80 text-white" />
            </div>
            <div className="space-y-3 relative z-10 max-w-lg">
              <h3 className="text-2xl font-extrabold text-white">{t('farmer.ready_to_sell', 'Ready to sell?')}</h3>
              <p className="text-sm text-green-100 leading-relaxed font-medium">
                {t('farmer.ready_desc', 'List your newly harvested crops and instantly reach thousands of buyers across the country.')}
              </p>
            </div>
            <div className="pt-6 relative z-10">
              <button
                onClick={() => {
                  if (!isProfileComplete) {
                    setActiveNav('PROFILE');
                    setShowProfileWarning(true);
                    setTimeout(() => setShowProfileWarning(false), 4000);
                  } else {
                    setIsModalOpen(true);
                  }
                }}
                className="bg-white text-[#16532b] hover:bg-green-50 font-extrabold px-6 py-3 rounded-xl shadow-md transition-all flex items-center gap-2 text-sm"
              >
                <PlusCircle className="w-5 h-5" />
                <span>{t('farmer.btn_list_new_crop', 'List New Crop')}</span>
              </button>
            </div>
          </div>

          {/* Local Mandi Rates card matching exact UI */}
          <div className="ui-card hover-lift p-6 flex flex-col justify-between space-y-4">
            <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <h4 className="font-extrabold text-base text-gray-900">{t('farmer.mandi_rates', 'Local Mandi Rates')}</h4>
            </div>

            <div className="space-y-3.5 text-sm font-semibold divide-y divide-gray-100">
              <div className="flex justify-between items-center pt-1">
                <span className="text-gray-600">{t('farmer.tomato', 'Tomato (Desi)')}</span>
                <span className="font-extrabold text-gray-900">₹15 - ₹17 / kg</span>
              </div>
              <div className="flex justify-between items-center pt-2.5">
                <span className="text-gray-600">{t('farmer.onion', 'Onion (Red)')}</span>
                <span className="font-extrabold text-gray-900">₹22 - ₹24 / kg</span>
              </div>
              <div className="flex justify-between items-center pt-2.5">
                <span className="text-gray-600">{t('farmer.potato', 'Potato')}</span>
                <span className="font-extrabold text-gray-900">₹12 - ₹14 / kg</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-gray-400 pt-2 border-t border-gray-100 font-medium">
              <Clock className="w-3.5 h-3.5" />
              <span>{t('farmer.updated_ago', 'Updated 2 hours ago')}</span>
            </div>
          </div>

        </div>

        {/* My Active Listings section matching exact Screenshot 2 */}
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-extrabold text-gray-900">{t('farmer.my_active_listings', 'My Active Listings')}</h3>
            <button 
              onClick={() => setActiveNav('LISTINGS')}
              className="text-sm font-extrabold text-[#16532b] hover:underline"
            >
              {t('farmer.view_all', 'View all')}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {farmerListings.slice(0, 3).map((crop) => (
              <div key={crop.id} className="ui-card hover-lift overflow-hidden flex flex-col justify-between bg-white">
                <div>
                  {/* Image Header with exact badges */}
                  <div className="relative h-48 overflow-hidden bg-gray-100">
                    <img
                      src={crop.imageUrl}
                      alt={crop.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute bottom-3 left-3">
                      <span className="bg-white/95 backdrop-blur-md text-red-700 text-[11px] font-extrabold px-2.5 py-1 rounded-md shadow-sm border border-gray-200">
                        {crop.category === 'CAT_A' ? t('farmer.category_a', 'Category A') : crop.category === 'CAT_B' ? t('farmer.category_b', 'Category B') : t('farmer.category_c', 'Category C')}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className="bg-white/95 backdrop-blur-md text-green-700 text-[11px] font-extrabold px-2.5 py-1 rounded-md shadow-sm border border-green-200 flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        {t('farmer.fresh_score', { score: crop.currentFreshnessScore, defaultValue: `${crop.currentFreshnessScore}% Fresh` })}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-4">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <h4 className="font-extrabold text-lg text-gray-900">{crop.title}</h4>
                        <p className="text-xs text-gray-500 font-medium mt-0.5">{crop.variety}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xl font-extrabold text-[#16532b]">₹{crop.askingPricePerKg}/kg</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Views & Requests matching exact Screenshot 2 (`📈 124 views  💬 3 requests`) */}
                <div className="px-5 pb-5 pt-0 flex items-center justify-between text-xs border-t border-gray-100 pt-3 text-gray-500 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Eye className="w-4 h-4 text-gray-400" /> {t('farmer.views_count', { count: crop.views, defaultValue: `${crop.views} views` })}
                  </span>
                  <button 
                    onClick={onOpenChats}
                    className="flex items-center gap-1.5 text-orange-600 hover:text-orange-700 font-extrabold"
                  >
                    <MessageSquare className="w-4 h-4" /> {t('farmer.requests_count', { count: crop.activeRequests, defaultValue: `${crop.activeRequests} requests` })}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Incoming Requests section exactly matching bottom of Screenshot 2 */}
        <div className="space-y-4 pt-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h3 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
                <span>💬</span> {t('farmer.incoming_req_title', 'Incoming Requests')}
              </h3>
            </div>
            <span className="bg-orange-500 text-white text-xs font-extrabold px-3 py-1 rounded-full">
              {t('farmer.new_count', { count: 5, defaultValue: '5 New' })}
            </span>
          </div>

          <div className="space-y-3">
            <div className="ui-card hover-lift p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border-l-4 border-l-orange-500">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <h4 className="font-extrabold text-base text-gray-900">Amit Agarwal</h4>
                  <span className="bg-orange-100 text-orange-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded uppercase tracking-wider">
                    {t('farmer.price_reduction', 'REQUESTED PRICE REDUCTION')}
                  </span>
                </div>
                <p className="text-xs text-gray-500 font-medium">
                  {t('farmer.offered_for_red_tomato', { price: '16.00', asking: '16.50', defaultValue: 'OFFERED FOR RED TOMATOES • ₹16.00 / kg (`Asking ₹16.50/kg`)' })}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  onClick={onOpenChats}
                  className="bg-[#16532b] hover:bg-green-800 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow transition-all"
                >
                  {t('farmer.respond_chat', 'Respond & Open Chat')}
                </button>
              </div>
            </div>

            <div className="ui-card hover-lift p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border-l-4 border-l-green-600">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <h4 className="font-extrabold text-base text-gray-900">Suresh Traders</h4>
                  <span className="bg-green-100 text-green-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded uppercase tracking-wider">
                    {t('farmer.matches_asking', 'MATCHES ASKING PRICE')}
                  </span>
                </div>
                <p className="text-xs text-gray-500 font-medium">
                  {t('farmer.offered_for_red_onion', { price: '25.00', batch: '20 Quintal Batch', defaultValue: 'OFFERED FOR RED ONIONS • ₹25.00 / kg (`20 Quintal Batch`)' })}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  onClick={onOpenChats}
                  className="bg-[#16532b] hover:bg-green-800 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow transition-all"
                >
                  {t('farmer.accept_offer', 'Accept Offer & Escrow Lock')}
                </button>
              </div>
            </div>
          </div>
        </div>
          </>
        ) : activeNav === 'EARNINGS' ? (
          <div className="max-w-5xl mx-auto space-y-6 animate-fade-in-up">
            <div className="flex items-center gap-4 border-b border-gray-100 pb-5 mb-6">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-[#16532b]">
                <Wallet className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-gray-900">{t('farmer.earnings_title', 'Earnings & Settlements')}</h2>
                <p className="text-sm text-gray-500 font-medium">{t('farmer.earnings_subtitle', 'Track your sales, pending escrow, and past withdrawals.')}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="ui-card p-6 border-t-4 border-t-green-600 flex flex-col justify-between bg-gradient-to-br from-green-50 to-white">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Total Earnings</p>
                <div className="text-3xl font-extrabold text-green-700 mt-2">₹1,42,500</div>
                <p className="text-xs font-bold text-green-600 mt-2 flex items-center gap-1"><TrendingUp className="w-3 h-3"/> +12% this month</p>
              </div>
              <div className="ui-card p-6 border-t-4 border-t-yellow-500 flex flex-col justify-between">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Pending in Escrow</p>
                <div className="text-3xl font-extrabold text-yellow-600 mt-2">₹14,200</div>
                <p className="text-xs font-bold text-gray-400 mt-2">Awaiting Delivery</p>
              </div>
              <div className="ui-card p-6 border-t-4 border-t-blue-500 flex flex-col justify-between">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Next Payout</p>
                <div className="text-3xl font-extrabold text-blue-700 mt-2">Tomorrow</div>
                <p className="text-xs font-bold text-gray-400 mt-2">Direct to Bank</p>
              </div>
              <div className="ui-card p-6 border-t-4 border-t-purple-500 flex flex-col justify-between">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Platform Fees Saved</p>
                <div className="text-3xl font-extrabold text-purple-700 mt-2">₹4,500</div>
                <p className="text-xs font-bold text-gray-400 mt-2">Zero Commission Model</p>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-extrabold text-gray-900 mb-4">Recent Transactions</h3>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50 text-gray-500 text-xs uppercase font-extrabold border-b border-gray-100">
                        <th className="px-6 py-4">Transaction ID</th>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4">Crop Details</th>
                        <th className="px-6 py-4">Buyer</th>
                        <th className="px-6 py-4">Amount</th>
                        <th className="px-6 py-4 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm font-semibold text-gray-700 divide-y divide-gray-100">
                      <tr className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4 font-mono text-xs text-gray-400">#TRX-8291</td>
                        <td className="px-6 py-4 text-gray-500">Today, 10:42 AM</td>
                        <td className="px-6 py-4"><span className="font-extrabold text-gray-900">Desi Tomatoes</span> (200kg)</td>
                        <td className="px-6 py-4">Amit Agarwal</td>
                        <td className="px-6 py-4 font-extrabold text-green-700">₹3,200</td>
                        <td className="px-6 py-4 text-right">
                          <span className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-700 px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase">
                            <Clock className="w-3 h-3" /> Escrow Locked
                          </span>
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4 font-mono text-xs text-gray-400">#TRX-8244</td>
                        <td className="px-6 py-4 text-gray-500">Yesterday</td>
                        <td className="px-6 py-4"><span className="font-extrabold text-gray-900">Red Onions</span> (500kg)</td>
                        <td className="px-6 py-4">FreshMart Ltd</td>
                        <td className="px-6 py-4 font-extrabold text-green-700">₹11,000</td>
                        <td className="px-6 py-4 text-right">
                          <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase">
                            <CheckCircle2 className="w-3 h-3" /> Settled to Bank
                          </span>
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4 font-mono text-xs text-gray-400">#TRX-8102</td>
                        <td className="px-6 py-4 text-gray-500">Aug 02, 2026</td>
                        <td className="px-6 py-4"><span className="font-extrabold text-gray-900">Potatoes</span> (300kg)</td>
                        <td className="px-6 py-4">Suresh Traders</td>
                        <td className="px-6 py-4 font-extrabold text-green-700">₹4,200</td>
                        <td className="px-6 py-4 text-right">
                          <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase">
                            <CheckCircle2 className="w-3 h-3" /> Settled to Bank
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        ) : activeNav === 'LISTINGS' ? (
          <div className="max-w-3xl mx-auto space-y-6 animate-fade-in-up mt-8">
             <div className="flex items-center gap-4 border-b border-gray-200 pb-5 mb-6">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-[#16532b]">
                <ListPlus className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-gray-900">{t('farmer.nav_list_crop', 'Listings')}</h2>
                <p className="text-sm text-gray-500 font-medium">Manage your active farm-gate inventory.</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center text-gray-500">
               Please use the Dashboard to view your active inventory.
            </div>
          </div>
        ) : activeNav === 'NOTIFICATIONS' ? (
          <div className="max-w-3xl mx-auto space-y-6 animate-fade-in-up mt-8">
             <div className="flex items-center gap-4 border-b border-gray-200 pb-5 mb-6">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-[#16532b]">
                <Bell className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-gray-900">Notifications</h2>
                <p className="text-sm text-gray-500 font-medium">Stay updated with your latest alerts and updates.</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center text-gray-500">
               No new notifications at the moment.
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center py-20 text-center animate-fade-in-up">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-[#16532b] mb-6 shadow-inner animate-pulse-glow">
              <Construction className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-extrabold text-gray-900 mb-2">{t('farmer.module_unlocked_title', 'Module Unlocked in Phase 2')}</h2>
            <p className="text-gray-500 max-w-md font-medium leading-relaxed">
              {t('farmer.module_unlocked_desc', { module: activeNav, defaultValue: `The ${activeNav} module is part of the next scheduled release. It will include detailed data exports.` })}
            </p>
            <button
              onClick={() => setActiveNav('DASHBOARD')}
              className="mt-8 bg-[#16532b] hover:bg-green-800 text-white font-bold px-6 py-2.5 rounded-xl shadow-md transition-all"
            >
              {t('farmer.return_dashboard', 'Return to Dashboard')}
            </button>
          </div>
        )}

      </main>

      {/* List New Crop + AI CV Simulation Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="glass-panel max-w-2xl w-full p-6 md:p-8 space-y-6 max-h-[90vh] overflow-y-auto rounded-3xl">
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-[#16532b]">
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-gray-900">{t('farmer.add_crop_title', 'Add Crop & Run AI Quality Check')}</h3>
                  <p className="text-xs text-gray-500 font-medium">{t('farmer.add_crop_step', 'Step 1: Upload Photo → Step 2: YOLOv8 CV → Step 3: Automated Pricing')}</p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 font-bold text-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmitNewCrop} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">{t('farmer.crop_title', 'Crop Title')}</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-[#16532b] outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">{t('farmer.variety_name', 'Variety Name')}</label>
                  <input
                    type="text"
                    value={variety}
                    onChange={(e) => setVariety(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-[#16532b] outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">{t('farmer.shelf_life_category', 'Shelf-Life Category')}</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as CropCategory)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm font-semibold bg-white focus:ring-2 focus:ring-[#16532b] outline-none"
                  >
                    <option value="CAT_C">{t('farmer.cat_c_label', '⚡ Cat C • Perishable (<48 hrs)')}</option>
                    <option value="CAT_B">{t('farmer.cat_b_label', '📅 Cat B • Medium (1-2 Mo)')}</option>
                    <option value="CAT_A">{t('farmer.cat_a_label', '⏳ Cat A • Long-Life (1 Yr+)')}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">{t('farmer.stock_qty', 'Stock Quantity (kg)')}</label>
                  <input
                    type="number"
                    value={stockKg}
                    onChange={(e) => setStockKg(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-[#16532b] outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">{t('farmer.enam_rate', 'eNAM Mandi Rate (₹/kg)')}</label>
                  <input
                    type="number"
                    value={mandiPrice}
                    onChange={(e) => setMandiPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-[#16532b] outline-none"
                    required
                  />
                </div>
              </div>

              {/* Simulated AI Photo Upload Box */}
              <div className="border-2 border-dashed border-green-300 bg-green-50/50 p-6 rounded-2xl text-center space-y-3">
                <div className="w-12 h-12 mx-auto rounded-full bg-green-100 flex items-center justify-center text-[#16532b]">
                  <Cpu className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-gray-900">{t('farmer.sim_analysis_title', 'Simulate Crop Photo Analysis (`YOLOv8 + OpenCV Engine`)')}</h4>
                  <p className="text-xs text-gray-500 mt-0.5">{t('farmer.sim_analysis_desc', 'Click the button below to execute edge computer vision grading before listing.')}</p>
                </div>
                
                {!aiAnalyzing && !aiAnalyzedDone && (
                  <button
                    type="button"
                    onClick={handleRunAiCheck}
                    className="bg-[#16532b] hover:bg-green-800 text-white font-bold rounded-xl px-5 py-2.5 text-xs mt-2 transition-all flex items-center justify-center gap-2 mx-auto shadow"
                  >
                    <Sparkles className="w-4 h-4" />
                    {t('farmer.run_ai_btn', 'Run AI Quality & Bruise Spot Check Now')}
                  </button>
                )}

                {aiAnalyzing && (
                  <div className="space-y-2 pt-2">
                    <div className="text-xs font-bold text-green-800 animate-pulse flex items-center justify-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-green-600 animate-ping"></span>
                      {aiStage}
                    </div>
                    <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-green-600 h-full animate-pulse w-3/4"></div>
                    </div>
                  </div>
                )}

                {aiAnalyzedDone && (
                  <div className="bg-white p-4 rounded-xl border border-green-300 shadow-sm text-left space-y-4 mt-2">
                    <div className="flex items-center justify-between text-xs font-bold text-green-800 border-b border-green-100 pb-2">
                      <span className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-green-600" /> {t('farmer.auto_pricing_complete', 'Auto-Pricing & AI Grading Complete:')}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="bg-green-50 p-2 rounded-lg border border-green-100">
                        <p className="text-gray-500 font-bold mb-1 uppercase text-[10px]">{t('farmer.crop_freshness', 'Crop Freshness (YOLOv8)')}</p>
                        <p className="font-extrabold text-green-800">{computedF0}%</p>
                      </div>
                      <div className="bg-blue-50 p-2 rounded-lg border border-blue-100">
                        <p className="text-gray-500 font-bold mb-1 uppercase text-[10px]">{t('farmer.predicted_shelf_life', 'Predicted Shelf Life')}</p>
                        <p className="font-extrabold text-blue-800">{computedShelfLife} hrs</p>
                      </div>
                      <div className="bg-orange-50 p-2 rounded-lg border border-orange-100">
                        <p className="text-gray-500 font-bold mb-1 uppercase text-[10px]">{t('farmer.ext_market_avg', 'External Web Market Avg')}</p>
                        <p className="font-extrabold text-orange-800">₹{(mandiPrice * 1.25).toFixed(2)}/kg</p>
                      </div>
                      <div className="bg-purple-50 p-2 rounded-lg border border-purple-100">
                        <p className="text-gray-500 font-bold mb-1 uppercase text-[10px]">{t('farmer.platform_avg', 'FarmDirect Platform Avg')}</p>
                        <p className="font-extrabold text-purple-800">₹{(mandiPrice * 1.12).toFixed(2)}/kg</p>
                      </div>
                    </div>

                    <div className="bg-green-600 text-white p-3 rounded-lg flex items-center justify-between shadow-inner">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-green-200">{t('farmer.recommended_auto', 'Recommended Auto-Price')}</p>
                        <p className="text-xs font-medium mt-0.5">{t('farmer.based_on_freshness', { f0: computedF0, defaultValue: `Based on ${computedF0}% freshness and live web data.` })}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">{t('farmer.final_asking_price', 'Final Asking Price (₹/kg)')}</label>
                <input
                  type="number"
                  step="0.1"
                  value={aiAnalyzedDone ? computedSuggestedPrice : askingPrice}
                  onChange={(e) => {
                    if (aiAnalyzedDone) setComputedSuggestedPrice(Number(e.target.value));
                    else setAskingPrice(Number(e.target.value));
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-base font-extrabold text-[#16532b] focus:ring-2 focus:ring-[#16532b] outline-none"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-gray-300 font-bold text-sm text-gray-700 hover:bg-gray-50"
                >
                  {t('farmer.cancel', 'Cancel')}
                </button>
                <button
                  type="submit"
                  className="bg-[#16532b] hover:bg-green-800 text-white font-bold rounded-xl px-6 py-2.5 text-sm shadow transition-all flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {t('farmer.publish_listing', 'Publish Listing to Wholesaler Feed')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Floating AI Assistant Button */}
      <button
        onClick={() => setIsAiAssistantOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-[#16532b] to-emerald-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition-transform z-40 border-2 border-white"
        title="Open AI Kisan Assistant"
      >
        <Bot className="w-6 h-6 animate-pulse" />
      </button>

      {/* Ai Assistant Modal */}
      <AiAssistantModal 
        isOpen={isAiAssistantOpen} 
        onClose={() => setIsAiAssistantOpen(false)} 
      />

    </div>
  );
};
