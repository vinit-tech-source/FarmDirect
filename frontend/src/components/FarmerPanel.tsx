import React, { useState } from 'react';
import type { CropListing, UserProfile, CropCategory } from '../types';
import { 
  Sprout, PlusCircle, Sparkles, CheckCircle2, PhoneCall, Clock, 
  Camera, Cpu, LayoutDashboard, User, ListPlus, Package, MessageSquare, Truck, 
  Wallet, Bell, Settings, LogOut, TrendingUp, Eye, Landmark, Bot, Construction,
  AlertTriangle, AlertCircle, BarChart2
} from 'lucide-react';
import { SubsidyWizard } from './SubsidyWizard';
import { LogisticsHub } from './LogisticsHub';
import { useTranslation } from 'react-i18next';
import { LanguageSelector } from './LanguageSelector';
import { AiAssistantModal } from './AiAssistantModal';
import { MarketRatesView } from './MarketRatesView';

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
  const [activeNav, setActiveNav] = useState<'DASHBOARD' | 'PROFILE' | 'LISTINGS' | 'SUBSIDIES' | 'EARNINGS' | 'NOTIFICATIONS' | 'LOGISTICS' | 'MARKET_RATES'>('DASHBOARD');
  const [isProfileComplete, setIsProfileComplete] = useState(true);
  const [showProfileWarning, setShowProfileWarning] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
  const [title, setTitle] = useState('Red Tomatoes');
  const [variety, setVariety] = useState('Desi Variety • 500 kg');
  const [category, setCategory] = useState<CropCategory | ''>('');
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
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [formStep, setFormStep] = useState(1);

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
      const f0 = 95;
      const shelfLife = 48;
      const suggested = +(mandiPrice * 1.18).toFixed(2);
      setComputedF0(f0);
      setComputedShelfLife(shelfLife);
      setComputedSuggestedPrice(suggested);
      setAskingPrice(suggested);
      setAiAnalyzing(false);
      setAiAnalyzedDone(true);
      setFormStep(2);
    }, 12000);
  };

  const handleCloseModal = () => {
    if (selectedFile || aiAnalyzing || aiAnalyzedDone) {
      if (window.confirm(t('farmer.confirm_cancel', 'Are you sure you want to cancel? Your uploaded photo and analysis will be lost.'))) {
        resetModalState();
      }
    } else {
      resetModalState();
    }
  };

  const resetModalState = () => {
    setIsModalOpen(false);
    setSelectedFile(null);
    setAiAnalyzing(false);
    setAiAnalyzedDone(false);
    setFormStep(1);
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (formStep < 4) {
      setFormStep(prev => prev + 1);
    } else {
      handleSubmitNewCrop(e);
    }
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
    resetModalState();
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
              onClick={() => setActiveNav('MARKET_RATES')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeNav === 'MARKET_RATES'
                  ? 'bg-[#1d6a38] text-white shadow-md border border-white/10'
                  : 'text-green-100 hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <BarChart2 className="w-4 h-4" />
              <span>{t('farmer.nav_market_rates', 'Live Rates')}</span>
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
        ) : activeNav === 'MARKET_RATES' ? (
          <MarketRatesView />
        ) : activeNav === 'PROFILE' ? (
          <div className="max-w-4xl mx-auto space-y-10 animate-fade-in-up">
            <div className="flex items-center gap-5 border-b border-gray-200 pb-6 mb-8">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-[#16532b] shadow-sm">
                <User className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-3xl font-black text-gray-900">{t('farmer.profile_title', 'Farmer Profile')}</h2>
                <p className="text-base text-gray-500 font-semibold mt-1">{t('farmer.profile_subtitle', 'Complete your details to build trust with Wholesalers and start listing.')}</p>
              </div>
            </div>

            {showProfileWarning && (
              <div className="mb-6 p-5 rounded-2xl bg-red-50 text-red-700 flex items-start gap-4 border-2 border-red-200 animate-pulse">
                <AlertCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                <p className="text-base font-bold">{t('farmer.action_blocked', 'Action Blocked: Complete your profile before listing a crop!')}</p>
              </div>
            )}

            <div className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-extrabold text-gray-800 uppercase tracking-wide mb-3">{t('farmer.full_name', 'FULL NAME')}</label>
                  <input type="text" defaultValue="Ramesh Patel" className="w-full px-5 py-4 border border-gray-300 rounded-2xl text-lg font-bold text-gray-900 focus:border-[#16532b] focus:ring-4 focus:ring-[#16532b]/20 outline-none shadow-sm transition-all bg-gray-50/50 hover:bg-white focus:bg-white" />
                </div>
                <div>
                  <label className="block text-sm font-extrabold text-gray-800 uppercase tracking-wide mb-3">{t('farmer.mobile_number', 'MOBILE NUMBER')}</label>
                  <input type="text" defaultValue="+91 98221 45892" className="w-full px-5 py-4 border border-gray-300 rounded-2xl text-lg font-bold text-gray-900 focus:border-[#16532b] focus:ring-4 focus:ring-[#16532b]/20 outline-none shadow-sm transition-all bg-gray-50/50 hover:bg-white focus:bg-white" />
                </div>
                <div>
                  <label className="block text-sm font-extrabold text-gray-800 uppercase tracking-wide mb-3">{t('farmer.farm_location', 'FARM LOCATION / VILLAGE')}</label>
                  <input type="text" defaultValue="Nashik Village, Maharashtra" className="w-full px-5 py-4 border border-gray-300 rounded-2xl text-lg font-bold text-gray-900 focus:border-[#16532b] focus:ring-4 focus:ring-[#16532b]/20 outline-none shadow-sm transition-all bg-gray-50/50 hover:bg-white focus:bg-white" />
                </div>
                <div>
                  <label className="block text-sm font-extrabold text-gray-800 uppercase tracking-wide mb-3">{t('farmer.land_size', 'TOTAL LAND SIZE (ACRES)')}</label>
                  <input type="text" defaultValue="5" className="w-full px-5 py-4 border border-gray-300 rounded-2xl text-lg font-bold text-gray-900 focus:border-[#16532b] focus:ring-4 focus:ring-[#16532b]/20 outline-none shadow-sm transition-all bg-gray-50/50 hover:bg-white focus:bg-white" />
                </div>
              </div>

              <div className="pt-6">
                <h3 className="text-xl font-black text-gray-900 border-b border-gray-200 pb-4 mb-6">{t('farmer.bank_settlement', 'Direct Bank Settlement Details')}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-sm font-extrabold text-gray-800 uppercase tracking-wide mb-3">{t('farmer.bank_name', 'BANK NAME')}</label>
                    <input type="text" placeholder="e.g. State Bank of India" className="w-full px-5 py-4 border border-gray-300 rounded-2xl text-lg font-bold text-gray-900 focus:border-[#16532b] focus:ring-4 focus:ring-[#16532b]/20 outline-none shadow-sm transition-all bg-gray-50/50 hover:bg-white focus:bg-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-extrabold text-gray-800 uppercase tracking-wide mb-3">{t('farmer.ifsc_code', 'IFSC CODE')}</label>
                    <input type="text" placeholder="e.g. SBIN0001234" className="w-full px-5 py-4 border border-gray-300 rounded-2xl text-lg font-bold text-gray-900 focus:border-[#16532b] focus:ring-4 focus:ring-[#16532b]/20 outline-none shadow-sm transition-all bg-gray-50/50 hover:bg-white focus:bg-white" />
                  </div>
                </div>
              </div>

              <div className="pt-8 flex justify-end">
                <button 
                  onClick={() => {
                    setIsProfileComplete(true);
                    setActiveNav('DASHBOARD');
                  }}
                  className="bg-[#1d6a38] hover:bg-green-800 text-white font-black px-8 py-4 rounded-2xl shadow-lg transition-all flex items-center gap-3 text-lg"
                >
                  <CheckCircle2 className="w-6 h-6" />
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
                  <h4 className="font-extrabold text-base text-gray-900">Amit Agarwal</h4>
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
                        <td className="px-6 py-4">Amit Agarwal</td>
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
                        <td className="px-6 py-4">Amit Agarwal</td>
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {farmerListings.map((crop) => (
                <div key={crop.id} className="ui-card hover-lift overflow-hidden flex flex-col justify-between bg-white">
                  <div>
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
                  <div className="px-5 pb-5 pt-0 flex items-center justify-between text-xs border-t border-gray-100 pt-3 text-gray-500 font-semibold">
                    <span className="flex items-center gap-1.5">
                      <Eye className="w-4 h-4 text-gray-400" /> {crop.views} views
                    </span>
                    <button 
                      onClick={onOpenChats}
                      className="flex items-center gap-1.5 text-orange-600 hover:text-orange-700 font-extrabold"
                    >
                      <MessageSquare className="w-4 h-4" /> {crop.activeRequests} requests
                    </button>
                  </div>
                </div>
              ))}
              
              {farmerListings.length === 0 && (
                <div className="col-span-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center text-gray-500">
                  You have no active listings.
                </div>
              )}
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
        <div className="modal-overlay !p-0 z-50">
          <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden animate-fade-in-up">
            <div className="p-5 md:p-6 bg-white border-b border-gray-200 shadow-sm flex items-center justify-between shrink-0">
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
                onClick={handleCloseModal}
                className="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-700 flex items-center justify-center font-bold text-xl transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Full Screen Scrollable Content */}
            <div className="flex-1 overflow-y-auto bg-slate-50 relative">
              <div className="w-full max-w-[1600px] mx-auto bg-white/95 backdrop-blur-xl shadow-sm border-x border-gray-100 relative p-8 sm:p-12 md:p-16 space-y-12 min-h-full">

            <form onSubmit={handleNextStep} className="space-y-10">
              
              {!aiAnalyzedDone && (
                <div className="bg-blue-50 text-blue-800 p-4 rounded-xl border border-blue-200 text-sm font-medium flex items-center gap-3">
                   <span>📸</span> {t('farmer.ai_upload_prompt', 'Please upload a crop photo and run the AI Quality Check to unlock the rest of the form.')}
                </div>
              )}

              {/* Edge AI Photo Upload Box */}
              {!aiAnalyzing && !aiAnalyzedDone && (
                <div className="border-2 border-dashed border-green-400 bg-green-50/60 p-8 rounded-3xl text-center space-y-4 animate-fade-in-up">
                  <div className="w-16 h-16 mx-auto rounded-full bg-green-200 flex items-center justify-center text-[#16532b]">
                    <Cpu className="w-8 h-8 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-lg text-gray-900">{t('farmer.ai_scanner_title', 'Smart Crop Quality Scanner')}</h4>
                    <p className="text-sm text-gray-500 mt-1">{t('farmer.ai_scanner_desc', 'Upload a photo of your harvest to instantly determine its freshness and get a recommended market price.')}</p>
                  </div>
                  
                  <div className="flex flex-col items-center gap-4 mt-4">
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                      className="w-full max-w-sm text-sm bg-white p-3 rounded-2xl border border-green-200 cursor-pointer focus:outline-none file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                    />
                    {selectedFile ? (
                      <button
                        type="button"
                        onClick={handleRunAiCheck}
                        className="bg-[#16532b] hover:bg-green-800 text-white font-extrabold rounded-2xl px-6 py-3.5 text-sm transition-all flex items-center justify-center gap-2 shadow-lg w-full max-w-sm animate-fade-in-up"
                      >
                        <Sparkles className="w-5 h-5" />
                        {t('farmer.ai_run_check', 'Run AI Quality & Bruise Spot Check Now')}
                      </button>
                    ) : (
                      <div className="w-full max-w-sm py-4 rounded-2xl border-2 border-dashed border-gray-300 text-gray-400 font-medium text-sm flex items-center justify-center bg-gray-50/50">
                        {t('farmer.ai_waiting', 'Waiting for photo upload...')}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Huge Scanner UI (Standalone, replacing the upload box) */}
              {aiAnalyzing && (
                <div className="relative w-full overflow-hidden rounded-3xl border-4 border-green-500 shadow-[0_0_50px_-12px_rgba(34,197,94,0.5)] h-[45vh] min-h-[350px] bg-black group transition-all animate-fade-in-up">
                  {selectedFile && (
                    <img 
                      src={URL.createObjectURL(selectedFile)} 
                      alt="Scanning Crop" 
                      className="absolute inset-0 w-full h-full object-contain opacity-70"
                    />
                  )}
                  {/* Scanning Line Animation */}
                  <div className="absolute left-0 w-full h-1.5 bg-green-400 shadow-[0_0_25px_6px_rgba(74,222,128,0.9)] animate-scan-line"></div>
                  
                  {/* HUD Overlay */}
                  <div className="absolute inset-0 border-4 border-green-500/30 border-dashed m-6 rounded-lg pointer-events-none"></div>
                  
                  {/* Crosshairs */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 border-2 border-green-500/50 rounded-full flex items-center justify-center pointer-events-none">
                    <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_10px_rgba(74,222,128,1)]"></div>
                  </div>
                  
                  {/* Status Text Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/90 to-transparent p-6 pt-16">
                    <div className="text-sm md:text-base font-extrabold text-green-400 animate-pulse flex items-center justify-center gap-3 mb-4">
                      <span className="w-3 h-3 rounded-full bg-green-500 animate-ping shadow-[0_0_8px_rgba(74,222,128,1)]"></span>
                      <span className="truncate">{aiStage}</span>
                    </div>
                    <div className="flex justify-between items-center px-4 md:px-8 text-xs md:text-sm text-green-200 uppercase tracking-widest font-mono">
                      <span className={aiStage.includes('Step 1') || aiStage.includes('Step 2') ? 'text-white font-black' : 'opacity-50'}>⚲ Segmentation</span>
                      <span className={aiStage.includes('Step 2') || aiStage.includes('Step 3') ? 'text-white font-black' : 'opacity-50'}>∿ Histogram</span>
                      <span className={aiStage.includes('Step 3') || aiStage.includes('Step 4') ? 'text-white font-black' : 'opacity-50'}>[ ] CNN Check</span>
                    </div>
                  </div>
                </div>
              )}

                {formStep >= 2 && aiAnalyzedDone && (
                  <div className="bg-white p-6 rounded-2xl border-[3px] border-green-300 shadow-lg text-left mt-6 flex flex-col md:flex-row gap-8 items-stretch animate-fade-in-up">
                    {/* Thumbnail of Uploaded Image */}
                    {selectedFile && (
                      <div className="w-full md:w-1/2 aspect-[4/3] shrink-0 overflow-hidden rounded-xl border-[4px] border-green-100 shadow-md relative group flex flex-col justify-center bg-gray-100">
                        <img 
                          src={URL.createObjectURL(selectedFile)} 
                          alt="Analyzed Crop" 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-0 left-0 right-0 bg-green-600/95 text-white text-xs font-bold uppercase tracking-widest text-center py-2 backdrop-blur-md shadow-sm">
                          {t('farmer.auto_pricing_complete', 'Analysis Complete')}
                        </div>
                      </div>
                    )}
                    
                    {/* Stats & Pricing */}
                    <div className="flex-1 space-y-6 w-full flex flex-col justify-center">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-green-50 p-4 rounded-xl border-2 border-green-100 shadow-sm transition-transform hover:scale-[1.02]">
                          <p className="text-gray-500 font-bold mb-1.5 uppercase text-xs tracking-wide">{t('farmer.crop_freshness', 'AI Freshness Score')}</p>
                          <p className="font-black text-green-800 text-2xl">{computedF0}%</p>
                        </div>
                        <div className="bg-blue-50 p-4 rounded-xl border-2 border-blue-100 shadow-sm transition-transform hover:scale-[1.02]">
                          <p className="text-gray-500 font-bold mb-1.5 uppercase text-xs tracking-wide">{t('farmer.predicted_shelf_life', 'Predicted Shelf Life')}</p>
                          <p className="font-black text-blue-800 text-2xl">{computedShelfLife} hrs</p>
                        </div>
                        <div className="bg-orange-50 p-4 rounded-xl border-2 border-orange-100 shadow-sm transition-transform hover:scale-[1.02]">
                          <p className="text-gray-500 font-bold mb-1.5 uppercase text-xs tracking-wide">{t('farmer.ext_market_avg', 'External Web Market Avg')}</p>
                          <p className="font-black text-orange-800 text-2xl">₹{(mandiPrice * 1.25).toFixed(2)}/kg</p>
                        </div>
                        <div className="bg-purple-50 p-4 rounded-xl border-2 border-purple-100 shadow-sm transition-transform hover:scale-[1.02]">
                          <p className="text-gray-500 font-bold mb-1.5 uppercase text-xs tracking-wide">{t('farmer.platform_avg', 'FarmDirect Platform Avg')}</p>
                          <p className="font-black text-purple-800 text-2xl">₹{(mandiPrice * 1.12).toFixed(2)}/kg</p>
                        </div>
                      </div>
  
                      <div className="bg-gradient-to-r from-green-700 to-green-600 text-white p-5 rounded-xl shadow-lg border border-green-800">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-widest text-green-200 mb-1">{t('farmer.recommended_auto', 'Recommended Auto-Price')}</p>
                          <p className="text-sm font-medium opacity-90">{t('farmer.based_on_freshness', { f0: computedF0, defaultValue: `Based on ${computedF0}% freshness and live web data.` })}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

              {formStep === 2 && (
                <div className="space-y-10 animate-fade-in-up mt-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-sm font-extrabold text-gray-800 uppercase tracking-wide mb-3">{t('farmer.crop_title', 'Crop Title')}</label>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-5 py-4 border border-gray-300 rounded-2xl text-lg font-bold text-gray-900 focus:border-[#16532b] focus:ring-4 focus:ring-[#16532b]/20 outline-none shadow-sm transition-all bg-gray-50/50 hover:bg-white focus:bg-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-extrabold text-gray-800 uppercase tracking-wide mb-3">{t('farmer.variety_name', 'Variety Name')}</label>
                      <input
                        type="text"
                        value={variety}
                        onChange={(e) => setVariety(e.target.value)}
                        className="w-full px-5 py-4 border border-gray-300 rounded-2xl text-lg font-bold text-gray-900 focus:border-[#16532b] focus:ring-4 focus:ring-[#16532b]/20 outline-none shadow-sm transition-all bg-gray-50/50 hover:bg-white focus:bg-white"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-extrabold text-gray-800 uppercase tracking-wide mb-3">{t('farmer.shelf_life_category', 'Shelf-Life Category')}</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as CropCategory)}
                      className="w-full px-5 py-4 border border-gray-300 rounded-2xl text-lg font-bold text-gray-900 focus:border-[#16532b] focus:ring-4 focus:ring-[#16532b]/20 outline-none shadow-sm transition-all bg-gray-50/50 hover:bg-white focus:bg-white cursor-pointer"
                      required
                    >
                      <option value="" disabled>{t('farmer.select_category', 'Select Category')}</option>
                      <option value="CAT_C">{t('farmer.cat_c_label', '⚡ Highly Perishable (< 48 hrs)')}</option>
                      <option value="CAT_B">{t('farmer.cat_b_label', '📅 Medium Shelf-Life (1-2 Months)')}</option>
                      <option value="CAT_A">{t('farmer.cat_a_label', '⏳ Long Shelf-Life (1 Year+)')}</option>
                    </select>
                  </div>
                </div>
              )}

              {formStep === 3 && (
                <div className="space-y-10 animate-fade-in-up mt-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-sm font-extrabold text-gray-800 uppercase tracking-wide mb-3">{t('farmer.stock_qty', 'Stock Quantity (kg)')}</label>
                      <input
                        type="number"
                        value={stockKg}
                        onChange={(e) => setStockKg(Number(e.target.value))}
                        className="w-full px-5 py-4 border border-gray-300 rounded-2xl text-lg font-bold text-gray-900 focus:border-[#16532b] focus:ring-4 focus:ring-[#16532b]/20 outline-none shadow-sm transition-all bg-gray-50/50 hover:bg-white focus:bg-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-extrabold text-gray-800 uppercase tracking-wide mb-3">{t('farmer.enam_rate', 'eNAM Mandi Rate (₹/kg)')}</label>
                      <input
                        type="number"
                        value={mandiPrice}
                        readOnly
                        className="w-full px-5 py-4 border border-gray-200 rounded-2xl text-lg font-bold text-gray-500 outline-none shadow-inner bg-gray-100 cursor-not-allowed"
                      />
                    </div>
                  </div>
                </div>
              )}

              {formStep === 4 && (
                <div className="space-y-10 animate-fade-in-up mt-8">
                  <div>
                    <label className="block text-sm font-extrabold text-gray-800 uppercase tracking-wide mb-3">{t('farmer.final_asking_price', 'Final Asking Price (₹/kg)')}</label>
                    <input
                      type="number"
                      step="0.1"
                      max={aiAnalyzedDone ? computedSuggestedPrice : undefined}
                      value={askingPrice}
                      onChange={(e) => {
                        let val = Number(e.target.value);
                        if (aiAnalyzedDone && val > computedSuggestedPrice) {
                          val = computedSuggestedPrice;
                        }
                        setAskingPrice(val);
                      }}
                      className="w-full px-6 py-5 border-2 border-green-500 rounded-2xl text-2xl font-black text-[#16532b] focus:ring-4 focus:ring-[#16532b]/30 outline-none shadow-lg bg-green-50/50 transition-all"
                      required
                    />
                    {aiAnalyzedDone && (
                      <p className="text-sm text-green-700 font-bold mt-3">
                        * {t('farmer.price_capped', 'Price is capped at the AI Recommended Auto-Price.')}
                      </p>
                    )}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-8 border-t border-gray-200">
                <button
                  type="button"
                  onClick={formStep > 1 ? () => setFormStep(prev => prev - 1) : handleCloseModal}
                  className="px-6 py-3.5 rounded-2xl border border-gray-300 font-extrabold text-base text-gray-700 hover:bg-gray-100"
                >
                  {formStep > 1 ? t('farmer.back', 'Back') : t('farmer.cancel', 'Cancel')}
                </button>
                
                <div className="flex items-center gap-4">
                  {formStep > 1 && formStep < 4 && (
                    <button
                      type="submit"
                      className="bg-gray-900 hover:bg-gray-800 text-white font-extrabold rounded-2xl px-8 py-3.5 text-base shadow-lg transition-all"
                    >
                      {t('farmer.next_step', 'Next Step')} &rarr;
                    </button>
                  )}
                  {formStep === 4 && (
                    <button
                      type="submit"
                      className="bg-[#16532b] hover:bg-green-800 text-white font-extrabold rounded-2xl px-8 py-3.5 text-base shadow-lg transition-all flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                      {t('farmer.publish_listing', 'Publish Listing')}
                    </button>
                  )}
                </div>
              </div>
            </form>
              </div>
            </div>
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
