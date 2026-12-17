import React, { useState, useEffect, useRef } from 'react';
import type { CropListing, UserProfile, CropCategory, ChatMessage } from '../types';
import { 
  Sprout, PlusCircle, Sparkles, CheckCircle2, PhoneCall, Clock, 
  Camera, Cpu, LayoutDashboard, User, ListPlus, Package, MessageSquare, Truck, 
  Wallet, Bell, Settings, LogOut, TrendingUp, Eye, Landmark, Bot, Construction,
  AlertTriangle, AlertCircle, BarChart2, FlaskConical, ShieldCheck, GitFork, MapPin, Menu
} from 'lucide-react';
import { SubsidyWizard } from './SubsidyWizard';
import { LogisticsHub } from './LogisticsHub';
import { useTranslation } from 'react-i18next';
import { LanguageSelector } from './LanguageSelector';
import { useAppText } from '../locales/useAppText';
import { AiAssistantModal } from './AiAssistantModal';
import { MarketRatesView } from './MarketRatesView';
import { WeatherWidget } from './WeatherWidget';
import { CropAdvisorView } from './CropAdvisorView';
import { SoilGuidanceView } from './SoilGuidanceView';
import { DiseasePredictorView } from './DiseasePredictorView';
import { Yolov8SuiteView } from './Yolov8SuiteView';
import { CropMitigationFlowchartView } from './CropMitigationFlowchartView';
import { NearbyMarketsView } from './NearbyMarketsView';
import { ListCropView } from './ListCropView';
import { ChatView } from './ChatView';
import { FreshnessSandbox } from './FreshnessSandbox';
import { api } from '../api';

interface FarmerPanelProps {
  farmer: UserProfile;
  listings: CropListing[];
  onAddListing: (newListing: CropListing) => void;
  showRingAlert: boolean;
  onAcceptRingAlert: () => void;
  onTriggerSimulatedAlert: () => void;
  onNavigateToRole: (view: 'LANDING' | 'FARMER' | 'WHOLESALER' | 'LOGISTICS' | 'SANDBOX' | 'MARKET') => void;
  onLogout?: () => void;
  onOpenChats: () => void;
  chatMessages?: ChatMessage[];
  onSendMessage?: (text: string, role: 'FARMER' | 'WHOLESALER' | 'SYSTEM') => void;
}

export const FarmerPanel: React.FC<FarmerPanelProps> = ({
  farmer,
  listings,
  onAddListing,
  showRingAlert,
  onAcceptRingAlert,
  onTriggerSimulatedAlert,
  onNavigateToRole,
  onLogout,
  onOpenChats,
  chatMessages,
  onSendMessage
}) => {
  const { t } = useTranslation();
  const { L } = useAppText();
  const [activeNav, setActiveNav] = useState<
    'DASHBOARD' | 'PROFILE' | 'LISTINGS' | 'SUBSIDIES' | 'EARNINGS' | 'NOTIFICATIONS' | 'LOGISTICS' | 'MARKET_RATES' |
    'CROP_ADVISOR' | 'SOIL_GUIDANCE' | 'DISEASE_PREDICTOR' | 'YOLOV8_SUITE' | 'FLOWCHART' | 'NEARBY_MARKETS' | 'LIST_CROP' |
    'CHATS' | 'SANDBOX'
  >('DASHBOARD');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    window.scrollTo(0, 0);
  }, [activeNav]);
  const [isProfileComplete, setIsProfileComplete] = useState(true);
  const [showProfileWarning, setShowProfileWarning] = useState(false);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
  const [liveWeatherSummary, setLiveWeatherSummary] = useState<{ temp: number; humidity: number; risk: string }>({ temp: 23, humidity: 35, risk: 'LOW' });
  const [liveRequests, setLiveRequests] = useState<any[]>([]);
  const [liveEscrow, setLiveEscrow] = useState<any[]>([]);
  const [updatingReqId, setUpdatingReqId] = useState<number | null>(null);

  const loadLiveFarmerData = async () => {
    try {
      const [wRes, reqRes, escRes] = await Promise.all([
        api.getWeather('Nashik').catch(() => null),
        api.getRequestsFeed('FARMER', 1).catch(() => []),
        api.getEscrowFeed().catch(() => [])
      ]);
      if (wRes) {
        setLiveWeatherSummary({
          temp: Math.round(Number(wRes.temperature_c ?? 23)),
          humidity: Number(wRes.humidity_percent ?? 35),
          risk: String(wRes.transit_decay_risk || 'LOW')
        });
      }
      if (Array.isArray(reqRes)) setLiveRequests(reqRes);
      if (Array.isArray(escRes)) setLiveEscrow(escRes);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadLiveFarmerData();
  }, [activeNav, listings.length]);

  const handleRequestAction = async (requestId: number, statusVal: 'confirmed' | 'rejected') => {
    setUpdatingReqId(requestId);
    try {
      await api.updateRequestStatus(requestId, statusVal);
      await loadLiveFarmerData();
    } catch (e) {
      console.error(e);
    } finally {
      setUpdatingReqId(null);
    }
  };

  const farmerTotalSales = liveEscrow.reduce((sum, item) => sum + Number(item.crop_value || 0), 0);
  const farmerPendingEscrow = liveEscrow
    .filter((item) => String(item.status || '').toLowerCase().includes('locked') || String(item.status || '').toLowerCase().includes('escrow'))
    .reduce((sum, item) => sum + Number(item.crop_value || 0), 0);
  const pendingBidCount = liveRequests.filter((r) => r.status === 'pending').length;
  const [selectedMitigationCrop, setSelectedMitigationCrop] = useState<{
    cropName: string;
    f0Score: number;
    category: string;
    hoursSinceHarvest: number;
  } | undefined>(undefined);
  const [title, setTitle] = useState('Red Tomatoes');
  const [variety, setVariety] = useState('Desi Variety • 500 kg');
  const [category, setCategory] = useState<CropCategory | ''>('CAT_C');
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
  const [appliedImageUrl, setAppliedImageUrl] = useState('https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [formStep, setFormStep] = useState(1);

  const farmerListings = listings.filter(l => 
    l.farmerId === farmer.id || 
    l.farmerId === 'farmer_01' || 
    l.farmerName === farmer.name ||
    l.farmerId === 'f1' ||
    l.farmerId === 'f2'
  );
  const displayListings = farmerListings.length > 0 ? farmerListings : listings.slice(0, 3);

  const handleRunAiCheck = () => {
    setAiAnalyzing(true);
    setAiAnalyzedDone(false);
    setAiStage('Step 1/5: Scanning crop photo and isolating produce sample...');
    
    setTimeout(() => {
      setAiStage('Step 2/5: Measuring color maturity and ripeness consistency...');
    }, 800);

    setTimeout(() => {
      setAiStage('Step 3/5: Inspecting surface for bruising and blemishes...');
    }, 1600);

    setTimeout(() => {
      setAiStage('Step 4/5: Fetching live Agmarknet & eNAM mandi market rates...');
    }, 2400);

    setTimeout(() => {
      setAiStage('Step 5/5: Preparing recommended Grade A/B wholesale pricing...');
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
        setActiveNav('DASHBOARD');
      }
    } else {
      resetModalState();
      setActiveNav('DASHBOARD');
    }
  };

  const resetModalState = () => {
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
      distanceKm: 12,
      title: title,
      variety: variety,
      category: (category || 'CAT_C') as CropCategory,
      stockKg: Number(stockKg),
      askingPricePerKg: Number(askingPrice),
      mandiBenchmarkPrice: Number(mandiPrice),
      aiSuggestedPrice: aiAnalyzedDone ? computedSuggestedPrice : Number(askingPrice),
      harvestTimestamp: 'Just Now (Harvested today)',
      initialQualityF0: aiAnalyzedDone ? computedF0 : 95,
      currentFreshnessScore: aiAnalyzedDone ? computedF0 : 95,
      predictedShelfLifeHours: aiAnalyzedDone ? computedShelfLife : 48,
      conditionLabel: 'OPTIMAL',
      grade: 'Grade A (Premium)',
      imageUrl: selectedFile ? URL.createObjectURL(selectedFile) : 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80',
      views: 1,
      activeRequests: 0
    };
    onAddListing(newCrop);
    resetModalState();
    setActiveNav('LISTINGS');
  };

  return (
    <div className="h-screen w-screen overflow-hidden flex bg-[#f8fafc]">
      
      {/* Left Sidebar matching exact Screenshot 2 (#16532b Dark Green) */}
      <aside className="w-64 h-screen bg-[#16532b] text-white flex flex-col justify-between p-5 shrink-0 hidden md:flex shadow-xl z-20 sticky top-0 overflow-y-auto select-none">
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
                  resetModalState();
                  setActiveNav('LIST_CROP');
                }
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                activeNav === 'LIST_CROP'
                  ? 'bg-[#1d6a38] text-white shadow-md border border-white/10'
                  : 'text-green-100 hover:bg-white/10 hover:text-white font-medium'
              }`}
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
              <span className="ml-auto text-[9px] px-1.5 py-0.5 bg-green-500/30 text-green-300 rounded-full font-bold">LIVE</span>
            </button>

            <button
              onClick={() => setActiveNav('CROP_ADVISOR')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                activeNav === 'CROP_ADVISOR'
                  ? 'bg-[#1d6a38] text-white shadow-md border border-white/10'
                  : 'text-green-100 hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <div className="flex items-center gap-3">
                <Sparkles className="w-4 h-4 text-emerald-300" />
                <span>{L('Crop Advisor')}</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.5 bg-emerald-400/30 text-emerald-200 rounded-full font-bold">AI</span>
            </button>

            <button
              onClick={() => setActiveNav('SOIL_GUIDANCE')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                activeNav === 'SOIL_GUIDANCE'
                  ? 'bg-[#1d6a38] text-white shadow-md border border-white/10'
                  : 'text-green-100 hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <div className="flex items-center gap-3">
                <FlaskConical className="w-4 h-4 text-emerald-300" />
                <span>{L('Soil & Fertilizers')}</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.5 bg-emerald-400/30 text-emerald-200 rounded-full font-bold">NPK</span>
            </button>

            <button
              onClick={() => setActiveNav('DISEASE_PREDICTOR')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                activeNav === 'DISEASE_PREDICTOR'
                  ? 'bg-[#1d6a38] text-white shadow-md border border-white/10'
                  : 'text-green-100 hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-emerald-300" />
                <span>{L('Disease Predictor')}</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.5 bg-rose-500/30 text-rose-200 rounded-full font-bold">AI</span>
            </button>

            <button
              onClick={() => setActiveNav('YOLOV8_SUITE')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                activeNav === 'YOLOV8_SUITE'
                  ? 'bg-[#1d6a38] text-white shadow-md border border-white/10'
                  : 'text-green-100 hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <div className="flex items-center gap-3">
                <Cpu className="w-4 h-4 text-emerald-300" />
                <span>{L('Quality Scanner')}</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.5 bg-amber-400/30 text-amber-200 rounded-full font-bold">AI</span>
            </button>

            <button
              onClick={() => setActiveNav('FLOWCHART')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                activeNav === 'FLOWCHART'
                  ? 'bg-[#1d6a38] text-white shadow-md border border-white/10'
                  : 'text-green-100 hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <div className="flex items-center gap-3">
                <GitFork className="w-4 h-4 text-emerald-300" />
                <span>{L('Spoilage Protection')}</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.5 bg-emerald-400/25 text-emerald-200 rounded-full font-bold">{L('AUTO')}</span>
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
              onClick={() => setActiveNav('CHATS')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                activeNav === 'CHATS'
                  ? 'bg-[#1d6a38] text-white shadow-md border border-white/10'
                  : 'text-green-100 hover:bg-white/10 hover:text-white font-medium'
              }`}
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
              onClick={() => setActiveNav('SANDBOX')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeNav === 'SANDBOX'
                  ? 'bg-white/20 text-white shadow-sm'
                  : 'text-yellow-300 hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>{t('landing.sandbox_btn', 'Freshness Estimator')}</span>
            </button>

            <button 
              onClick={() => (onLogout ? onLogout() : onNavigateToRole('LANDING'))}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-red-300 hover:bg-white/10 transition-all cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>{t('nav.logout', 'Logout')}</span>
            </button>
          </div>

          <div className="pt-2">
            <LanguageSelector />
          </div>

          <div
            onClick={() => setActiveNav('PROFILE')}
            className="flex items-center gap-3 pt-2 cursor-pointer hover:bg-white/10 p-2 rounded-xl transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-orange-500 text-white font-extrabold flex items-center justify-center text-sm shadow shrink-0">
              RP
            </div>
            <div className="overflow-hidden">
              <h4 className="text-sm font-extrabold text-white truncate">{farmer.name}</h4>
              <p className="text-[11px] text-green-300 truncate">{t('nav.profile', 'My Profile')}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main ref={mainRef} className="flex-1 h-screen overflow-y-auto bg-[#f8fafc] p-4 sm:p-6 lg:p-8 space-y-6 relative">
        {/* Mobile Top Navigation Bar */}
        <div className="md:hidden bg-[#16532b] text-white p-3.5 rounded-2xl flex items-center justify-between shadow-md">
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white/15 hover:bg-white/25 cursor-pointer"
              aria-label="Toggle Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="font-black text-base cursor-pointer" onClick={() => onNavigateToRole('LANDING')}>
              FarmDirect
            </span>
          </div>
          <LanguageSelector />
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-[#16532b] text-white p-3 rounded-2xl grid grid-cols-2 gap-2 shadow-lg">
            {[
              { id: 'DASHBOARD', label: t('nav.dashboard', 'Dashboard') },
              { id: 'PROFILE', label: t('nav.profile', 'My Profile') },
              { id: 'LIST_CROP', label: t('farmer.nav_list_crop', 'List Crop') },
              { id: 'LISTINGS', label: t('farmer.nav_my_listings', 'My Listings') },
              { id: 'MARKET_RATES', label: t('farmer.nav_market_rates', 'Live Rates') },
              { id: 'LOGISTICS', label: t('farmer.nav_transport', 'Transport') },
              { id: 'EARNINGS', label: t('farmer.nav_earnings', 'Earnings') },
              { id: 'SUBSIDIES', label: t('farmer.nav_govt_schemes', 'Govt Schemes') },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveNav(item.id as typeof activeNav);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-3 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                  activeNav === item.id ? 'bg-[#1d6a38] text-white border border-white/20' : 'bg-white/10 text-green-100'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateToRole('LANDING');
              }}
              className="px-3 py-2 rounded-xl bg-white/10 text-green-100 text-xs font-bold text-left cursor-pointer"
            >
              {L('Back to Home')}
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onLogout) onLogout();
                else onNavigateToRole('LANDING');
              }}
              className="px-3 py-2 rounded-xl bg-rose-900/60 text-rose-100 text-xs font-bold text-left cursor-pointer"
            >
              {t('nav.logout', 'Logout')}
            </button>
          </div>
        )}

        {/* Persistent Top-Right Language Switcher for Desktop Sub-Views */}
        {activeNav !== 'DASHBOARD' && (
          <div className="hidden md:flex items-center justify-end">
            <LanguageSelector />
          </div>
        )}
        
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
        ) : activeNav === 'CROP_ADVISOR' ? (
          <CropAdvisorView onQuickListCrop={(name, cat, price) => {
            setTitle(name);
            setCategory(cat === 'A' ? 'CAT_A' : cat === 'B' ? 'CAT_B' : 'CAT_C');
            setAskingPrice(price);
            setComputedSuggestedPrice(price);
            resetModalState();
            setActiveNav('LIST_CROP');
          }} />
        ) : activeNav === 'SOIL_GUIDANCE' ? (
          <SoilGuidanceView />
        ) : activeNav === 'DISEASE_PREDICTOR' ? (
          <DiseasePredictorView />
        ) : activeNav === 'YOLOV8_SUITE' ? (
          <Yolov8SuiteView onApplyGrade={(sample) => {
            setTitle(sample.cropName);
            setCategory(sample.category);
            setAskingPrice(sample.suggestedPrice);
            setComputedSuggestedPrice(sample.suggestedPrice);
            setComputedF0(sample.expectedF0);
            if (sample.imageUrl) setAppliedImageUrl(sample.imageUrl);
            setAiAnalyzedDone(true);
            resetModalState();
            setActiveNav('LIST_CROP');
          }} />
        ) : activeNav === 'FLOWCHART' ? (
          <CropMitigationFlowchartView
            onOpenNearbyMarkets={() => setActiveNav('NEARBY_MARKETS')}
            targetCrop={selectedMitigationCrop}
          />
        ) : activeNav === 'NEARBY_MARKETS' ? (
          <NearbyMarketsView />
        ) : activeNav === 'CHATS' ? (
          <ChatView
            messages={chatMessages || []}
            onSendMessage={onSendMessage || (() => {})}
            activeRole="FARMER"
            onNavigateBack={() => setActiveNav('DASHBOARD')}
          />
        ) : activeNav === 'SANDBOX' ? (
          <FreshnessSandbox
            onNavigateBack={() => setActiveNav('DASHBOARD')}
          />
        ) : activeNav === 'LIST_CROP' ? (
          <ListCropView
            farmer={farmer}
            mandiPrice={mandiPrice}
            initialTitle={title}
            initialVariety={variety}
            initialCategory={category}
            initialAskingPrice={askingPrice}
            initialF0={computedF0}
            initialImageUrl={appliedImageUrl}
            onCancel={() => setActiveNav('DASHBOARD')}
            onSubmit={(newCrop) => {
              onAddListing(newCrop);
              resetModalState();
              setActiveNav('LISTINGS');
            }}
            onNavigateToYoloSuite={() => setActiveNav('YOLOV8_SUITE')}
          />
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
          <div className="space-y-6 animate-fade-in pb-12">
            
            {/* 1. TOP HEADER & WELCOME STRIP */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#16532b] flex items-center justify-center shrink-0 text-3xl shadow-xs">
                  🌾
                </div>
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                      {L('Namaste')}, {farmer.name} 👋
                    </h1>
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200">
                      {L('Verified Kisan')}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    {L('Nashik District, Maharashtra')} • 5 {L('Acres Cultivation')} • {L('FarmDirect Direct-Wholesale Network')}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <button
                  onClick={() => {
                    resetModalState();
                    setActiveNav('LIST_CROP');
                  }}
                  className="bg-[#16532b] hover:bg-green-800 text-white font-black text-xs px-5 py-3 rounded-xl shadow-sm transition-all flex items-center gap-2 cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>{L('List New Harvest')}</span>
                </button>
                <LanguageSelector />
              </div>
            </div>

            {/* 2. INCOMING RING ALERT (High Priority Buy Offer) */}
            {showRingAlert && (
              <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-slate-950 p-5 rounded-2xl border-2 border-amber-300 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4 animate-bounce">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/30 backdrop-blur-sm border border-white/40 flex items-center justify-center shrink-0">
                    <PhoneCall className="w-6 h-6 text-slate-950 animate-ping" />
                  </div>
                  <div>
                    <span className="bg-slate-950 text-amber-300 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider">
                      🚨 {L('Live Wholesaler Buy Offer!')}
                    </span>
                    <h3 className="text-base font-black text-slate-950 mt-0.5">
                      {L('Wholesaler Amit Agarwal (Vashi APMC, Mumbai) sent an active buy offer!')}
                    </h3>
                    <p className="text-xs font-bold text-slate-900 mt-0.5">
                      {L('Batch: 500 kg Desi Red Tomatoes @ ₹16.00/kg • 50/50 Shared Freight Split (Village Tempo)')}
                    </p>
                  </div>
                </div>
                <button
                  onClick={onAcceptRingAlert}
                  className="bg-slate-950 hover:bg-slate-900 text-white font-black px-6 py-2.5 rounded-xl shadow-md transition-all text-xs flex items-center gap-2 shrink-0 cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 text-emerald-400" />
                  <span>{L('Accept & Open Chat')}</span>
                </button>
              </div>
            )}

            {/* 3. TOP 4 KEY OPERATIONAL METRICS */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-500 uppercase tracking-wider">{L('Total Sales (Month)')}</span>
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#16532b] flex items-center justify-center font-bold text-sm">₹</div>
                </div>
                <div className="mt-3">
                  <div className="text-2xl font-black text-slate-900 font-mono">
                    ₹{(farmerTotalSales > 0 ? farmerTotalSales : 9250).toLocaleString('en-IN')}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-bold mt-1">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>{liveEscrow.length} {L('Escrow Orders')}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-500 uppercase tracking-wider">{L('Active Harvest Lots')}</span>
                  <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-sm">
                    <Package className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <div className="text-2xl font-black text-slate-900 font-mono">{displayListings.length} {L('Active Lots')}</div>
                  <span className="text-xs text-slate-500 font-medium block mt-1">{L('Directly listed on FarmDirect')}</span>
                </div>
              </div>

              <div 
                onClick={onTriggerSimulatedAlert}
                className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs flex flex-col justify-between cursor-pointer hover:border-amber-400 transition-all"
                title={L('View incoming wholesaler offers')}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-500 uppercase tracking-wider">{L('Incoming Buyer Bids')}</span>
                  <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-sm">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                  </div>
                </div>
                <div className="mt-3">
                  <div className="text-2xl font-black text-slate-900 font-mono">{liveRequests.length} {L('Requests')}</div>
                  <span className="text-xs text-amber-700 font-bold block mt-1">{pendingBidCount} {L('price negotiation pending')}</span>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-500 uppercase tracking-wider">{L('Thermal & Transit Safety')}</span>
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#16532b] flex items-center justify-center font-bold text-sm">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <div className="text-2xl font-black text-emerald-800 font-mono">
                    {liveWeatherSummary.risk === 'LOW' ? L('Grade A Safe') : liveWeatherSummary.risk === 'MODERATE' ? L('Moderate Risk') : L('High Heat Risk')}
                  </div>
                  <span className="text-xs text-slate-500 font-medium block mt-1">{L('Nashik')}: {liveWeatherSummary.temp}°C • {liveWeatherSummary.humidity}% {L('Humidity')}</span>
                </div>
              </div>
            </div>

            {/* 4. AGRONOMY & INTELLIGENCE TOOLS STRIP (4-CARD GRID) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div 
                onClick={() => setActiveNav('MARKET_RATES')}
                className="bg-white p-5 rounded-2xl border border-slate-200/90 hover:border-emerald-600 shadow-xs hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#16532b] border border-emerald-200 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <BarChart2 className="w-5 h-5" />
                  </div>
                  <h4 className="font-black text-sm text-slate-900">{L('Live Mandi Rates')}</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium">{L('Agmarknet & eNAM official auction rates across 15 national mandis.')}</p>
                </div>
                <span className="text-xs font-black text-[#16532b] flex items-center gap-1 mt-4">
                  {L('View Rates')} &rarr;
                </span>
              </div>

              <div 
                onClick={() => setActiveNav('CROP_ADVISOR')}
                className="bg-white p-5 rounded-2xl border border-slate-200/90 hover:border-emerald-600 shadow-xs hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#16532b] border border-emerald-200 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h4 className="font-black text-sm text-slate-900">{L('AI Crop Advisor')}</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium">{L('Seasonality, soil chemistry & wholesale demand net profit projections.')}</p>
                </div>
                <span className="text-xs font-black text-[#16532b] flex items-center gap-1 mt-4">
                  {L('Launch Advisor')} &rarr;
                </span>
              </div>

              <div 
                onClick={() => setActiveNav('SOIL_GUIDANCE')}
                className="bg-white p-5 rounded-2xl border border-slate-200/90 hover:border-emerald-600 shadow-xs hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-800 border border-teal-200 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <FlaskConical className="w-5 h-5" />
                  </div>
                  <h4 className="font-black text-sm text-slate-900">{L('Soil & NPK Hub')}</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium">{L('ICAR fertilizer bag dosage calculator and boundary companion crop guide.')}</p>
                </div>
                <span className="text-xs font-black text-[#16532b] flex items-center gap-1 mt-4">
                  {L('Calculate NPK')} &rarr;
                </span>
              </div>

              <div 
                onClick={() => setActiveNav('DISEASE_PREDICTOR')}
                className="bg-white p-5 rounded-2xl border border-slate-200/90 hover:border-emerald-600 shadow-xs hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h4 className="font-black text-sm text-slate-900">{L('Disease Diagnostics')}</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium">{L('Automated leaf health scan for early blight, mildew & curative spray advice.')}</p>
                </div>
                <span className="text-xs font-black text-[#16532b] flex items-center gap-1 mt-4">
                  {L('Scan Leaf')} &rarr;
                </span>
              </div>
            </div>

            {/* 5. TWO-COLUMN OPERATIONAL WORKSPACE (7 cols listings + 5 cols bids/mitigation) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column (7 cols): My Active Harvest Listings */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-black text-slate-900">{L('My Active Harvest Listings')}</h3>
                    <span className="text-xs font-mono font-bold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full border border-slate-200">
                      {displayListings.length} {L('Lots')}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => {
                        resetModalState();
                        setActiveNav('LIST_CROP');
                      }}
                      className="text-xs font-black text-[#16532b] hover:underline cursor-pointer flex items-center gap-1"
                    >
                      <PlusCircle className="w-3.5 h-3.5" />
                      <span>{L('Add Lot')}</span>
                    </button>
                    <button
                      onClick={() => setActiveNav('LISTINGS')}
                      className="text-xs font-black text-slate-500 hover:text-slate-800 cursor-pointer"
                    >
                      {L('View All')} &rarr;
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {displayListings.map((crop) => (
                    <div key={crop.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
                      <div>
                        {/* Image Header with Badges */}
                        <div className="relative h-40 overflow-hidden bg-slate-100">
                          <img
                            src={crop.imageUrl}
                            alt={crop.title}
                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                          />
                          <div className="absolute bottom-2.5 left-2.5">
                            <span className="bg-white/95 backdrop-blur-md text-red-700 text-[10px] font-black px-2 py-0.5 rounded shadow-xs border border-slate-200">
                              {crop.category === 'CAT_A' ? L('Cat A Dry') : crop.category === 'CAT_B' ? L('Cat B Medium') : L('Cat C Perishable')}
                            </span>
                          </div>
                          <div className="absolute top-2.5 right-2.5">
                            <span className="bg-white/95 backdrop-blur-md text-emerald-800 text-[10px] font-black px-2 py-0.5 rounded shadow-xs border border-emerald-200 flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                              {crop.currentFreshnessScore}% {L('Fresh')}
                            </span>
                          </div>
                        </div>

                        {/* Card Body */}
                        <div className="p-4 space-y-3">
                          <div>
                            <h4 className="font-black text-base text-slate-900 leading-snug">{crop.title}</h4>
                            <p className="text-xs text-slate-500 font-medium">{crop.variety}</p>
                          </div>

                          {/* Dual Price Readout */}
                          <div className="bg-emerald-50/70 p-2.5 rounded-xl border border-emerald-200 flex items-center justify-between text-xs font-mono">
                            <div>
                              <span className="text-[10px] font-bold text-slate-500 block uppercase">{L('Farm-Gate')}</span>
                              <span className="text-lg font-black text-[#16532b]">₹{crop.askingPricePerKg}/{L('kg')}</span>
                            </div>
                            <div className="text-right">
                              <span className="text-[10px] font-bold text-slate-500 block uppercase">{L('Mandi Equivalent')}</span>
                              <span className="text-sm font-bold text-slate-800">₹{(crop.askingPricePerKg * 100).toLocaleString('en-IN')}/Q</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                            <span>{L('Stock')}: <strong>{crop.stockKg} {L('kg')}</strong></span>
                            <span>{crop.distanceKm} {L('km to Hub')}</span>
                          </div>
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedMitigationCrop({
                              cropName: crop.title,
                              f0Score: crop.currentFreshnessScore,
                              category: crop.category,
                              hoursSinceHarvest: crop.currentFreshnessScore < 80 ? 40 : 18
                            });
                            setActiveNav('FLOWCHART');
                          }}
                          className="flex items-center gap-1 text-[11px] font-black text-amber-800 bg-amber-50 hover:bg-amber-100 px-2.5 py-1.5 rounded-lg border border-amber-200 transition-colors cursor-pointer"
                        >
                          <GitFork className="w-3.5 h-3.5 text-amber-600" />
                          <span>{L('Alternate Routing')}</span>
                        </button>

                        <button
                          onClick={() => setActiveNav('CHATS')}
                          className="flex items-center gap-1 text-[11px] font-black text-slate-700 hover:text-slate-950 cursor-pointer"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                          <span>{crop.activeRequests || 1} {L('Bids')}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column (5 cols): Wholesaler Bids + Spoilage Mitigation */}
              <div className="lg:col-span-5 space-y-4">
                
                {/* Section A: Active Wholesaler Buy Bids */}
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3.5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse" />
                      <h4 className="font-black text-sm text-slate-900">{L('Wholesaler Buy Requests')}</h4>
                    </div>
                    <span className="text-xs font-mono font-bold bg-orange-100 text-orange-800 px-2 py-0.5 rounded-full">
                      {pendingBidCount} {L('Waiting')}
                    </span>
                  </div>

                  {liveRequests.length === 0 ? (
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500 font-semibold text-center">
                      {L('No active wholesaler buy requests yet.')}
                    </div>
                  ) : (
                    liveRequests.slice(0, 4).map((req) => (
                      <div key={req.id} className="bg-slate-50 rounded-xl p-3.5 border border-slate-200 space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-black text-sm text-slate-900">{req.wholesaler_name}</span>
                              <span className="text-[10px] font-bold text-slate-500">· {req.wholesaler_location}</span>
                            </div>
                            <p className="text-xs text-slate-600 mt-0.5 font-medium">
                              {L('Offered for')} <strong>{req.quantity_kg} kg {req.crop_name}</strong>: <span className="text-emerald-700 font-bold font-mono">₹{Number(req.offered_price).toFixed(2)}/kg</span> ({L('Asking')} ₹{Number(req.asking_price).toFixed(2)})
                            </p>
                          </div>
                          <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded border shrink-0 ${
                            req.status === 'confirmed'
                              ? 'bg-emerald-100 text-emerald-900 border-emerald-200'
                              : req.status === 'rejected'
                              ? 'bg-rose-100 text-rose-900 border-rose-200'
                              : 'bg-amber-100 text-amber-900 border-amber-200'
                          }`}>
                            {req.status === 'confirmed' ? L('Confirmed') : req.status === 'rejected' ? L('Declined') : Number(req.offered_price) >= Number(req.asking_price) ? L('Exact Match') : L('Counter Offer')}
                          </span>
                        </div>

                        <div className="flex items-center justify-end gap-2 pt-1 border-t border-slate-200/60">
                          {req.status === 'pending' && (
                            <>
                              <button
                                onClick={() => handleRequestAction(req.id, 'rejected')}
                                disabled={updatingReqId === req.id}
                                className="bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 font-bold text-xs px-3 py-1.5 rounded-lg transition-all cursor-pointer"
                              >
                                {L('Decline')}
                              </button>
                              <button
                                onClick={() => handleRequestAction(req.id, 'confirmed')}
                                disabled={updatingReqId === req.id}
                                className="bg-[#16532b] hover:bg-green-800 text-white font-black text-xs px-3.5 py-1.5 rounded-lg transition-all shadow-xs cursor-pointer"
                              >
                                {t('farmer.accept_offer', 'Accept & Lock Escrow')}
                              </button>
                            </>
                          )}
                          <button
                            onClick={() => setActiveNav('CHATS')}
                            className="bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs px-3 py-1.5 rounded-lg transition-all shadow-xs cursor-pointer"
                          >
                            {t('farmer.respond_chat', 'Respond & Chat')}
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Section B: Spoilage Mitigation Card */}
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <h4 className="font-black text-sm text-slate-900">{L('Sub-Optimal & Spoilage Safety')}</h4>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {L('Continuous monitoring prevents food loss. If produce remains unsold past its safe shelf-life window (36h for Cat C), the system automatically suggests nearby APMC mandis and processing units.')}
                  </p>

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      onClick={() => setActiveNav('FLOWCHART')}
                      className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-black border border-slate-200 transition-all cursor-pointer"
                    >
                      <GitFork className="w-3.5 h-3.5 text-emerald-700" />
                      <span>{L('View Protection Rules')}</span>
                    </button>

                    <button
                      onClick={() => setActiveNav('NEARBY_MARKETS')}
                      className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-black border border-amber-200 transition-all cursor-pointer"
                    >
                      <MapPin className="w-3.5 h-3.5 text-amber-700" />
                      <span>{L('Nearby Markets')}</span>
                    </button>
                  </div>
                </div>

              </div>

            </div>

          </div>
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
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">{L('Total Earnings')}</p>
                <div className="text-3xl font-extrabold text-green-700 mt-2">₹{farmerTotalSales.toLocaleString('en-IN')}</div>
                <p className="text-xs font-bold text-green-600 mt-2 flex items-center gap-1"><TrendingUp className="w-3 h-3"/> {liveEscrow.length} {L('Live Escrow Orders')}</p>
              </div>
              <div className="ui-card p-6 border-t-4 border-t-yellow-500 flex flex-col justify-between">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">{L('Pending in Escrow')}</p>
                <div className="text-3xl font-extrabold text-yellow-600 mt-2">₹{farmerPendingEscrow.toLocaleString('en-IN')}</div>
                <p className="text-xs font-bold text-gray-400 mt-2">{L('Awaiting Delivery')}</p>
              </div>
              <div className="ui-card p-6 border-t-4 border-t-blue-500 flex flex-col justify-between">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">{L('Next Payout')}</p>
                <div className="text-3xl font-extrabold text-blue-700 mt-2">{L('Tomorrow')}</div>
                <p className="text-xs font-bold text-gray-400 mt-2">{L('Direct to Bank')}</p>
              </div>
              <div className="ui-card p-6 border-t-4 border-t-purple-500 flex flex-col justify-between">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">{L('Platform Fees Saved')}</p>
                <div className="text-3xl font-extrabold text-purple-700 mt-2">₹{Math.round(farmerTotalSales * 0.08).toLocaleString('en-IN')}</div>
                <p className="text-xs font-bold text-gray-400 mt-2">{L('Zero Commission Model')}</p>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-extrabold text-gray-900 mb-4">{L('Recent Transactions')}</h3>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50 text-gray-500 text-xs uppercase font-extrabold border-b border-gray-100">
                        <th className="px-6 py-4">{L('Transaction ID')}</th>
                        <th className="px-6 py-4">{L('Date')}</th>
                        <th className="px-6 py-4">{L('Crop Details')}</th>
                        <th className="px-6 py-4">{L('Buyer')}</th>
                        <th className="px-6 py-4">{L('Amount')}</th>
                        <th className="px-6 py-4 text-right">{L('Status')}</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm font-semibold text-gray-700 divide-y divide-gray-100">
                      {liveEscrow.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-6 py-8 text-center text-gray-400 font-semibold">
                            {L('No escrow settlements recorded yet.')}
                          </td>
                        </tr>
                      ) : (
                        liveEscrow.map((tx) => (
                          <tr key={tx.id} className="hover:bg-gray-50/50 transition-colors">
                            <td className="px-6 py-4 font-mono text-xs text-gray-400">{tx.tx_code}</td>
                            <td className="px-6 py-4 text-gray-500">{tx.date}</td>
                            <td className="px-6 py-4"><span className="font-extrabold text-gray-900">{tx.crop_name}</span> ({tx.quantity_kg}kg)</td>
                            <td className="px-6 py-4">{tx.wholesaler_name}</td>
                            <td className="px-6 py-4 font-extrabold text-green-700">₹{Number(tx.crop_value || 0).toLocaleString('en-IN')}</td>
                            <td className="px-6 py-4 text-right">
                              <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase ${
                                String(tx.status).toLowerCase().includes('settled') || String(tx.status).toLowerCase().includes('released')
                                  ? 'bg-green-100 text-green-700'
                                  : 'bg-yellow-100 text-yellow-700'
                              }`}>
                                <Clock className="w-3 h-3" /> {tx.status}
                              </span>
                            </td>
                          </tr>
                        ))
                      )}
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
                <p className="text-sm text-gray-500 font-medium">{L('Manage your active farm-gate inventory.')}</p>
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
                      <Eye className="w-4 h-4 text-gray-400" /> {crop.views} {L('views')}
                    </span>
                    <button 
                      onClick={() => setActiveNav('CHATS')}
                      className="flex items-center gap-1.5 text-orange-600 hover:text-orange-700 font-extrabold cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" /> {crop.activeRequests} {L('requests')}
                    </button>
                  </div>
                </div>
              ))}
              
              {farmerListings.length === 0 && (
                <div className="col-span-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center text-gray-500">
                  {L('You have no active listings.')}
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
                <h2 className="text-2xl font-extrabold text-gray-900">{L('Notifications')}</h2>
                <p className="text-sm text-gray-500 font-medium">{L('Stay updated with your latest alerts and updates.')}</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center text-gray-500">
               {L('No new notifications at the moment.')}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center py-20 text-center animate-fade-in-up">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-[#16532b] mb-6 shadow-inner animate-pulse-glow">
              <Construction className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-extrabold text-gray-900 mb-2">{t('farmer.module_unlocked_title', 'Feature Coming Soon')}</h2>
            <p className="text-gray-500 max-w-md font-medium leading-relaxed">
              {t('farmer.module_unlocked_desc', { module: activeNav, defaultValue: `The ${activeNav} workspace is currently being rolled out for your district.` })}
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

      {/* Floating AI Assistant Button */}
      <button
        onClick={() => setIsAiAssistantOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-[#16532b] to-emerald-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition-transform z-40 border-2 border-white cursor-pointer"
        title="Open AI Kisan Assistant"
      >
        <Bot className="w-6 h-6 animate-pulse" />
      </button>

      {/* Ai Assistant Modal */}
      <AiAssistantModal 
        isOpen={isAiAssistantOpen} 
        onClose={() => setIsAiAssistantOpen(false)} 
        role="FARMER"
        userPhone={farmer.phoneReal || '+91 98221 45892'}
        userName={farmer.name}
        onNavigateTab={(tab) => setActiveNav(tab as typeof activeNav)}
        onOpenCropAdvisor={() => {
          setIsAiAssistantOpen(false);
          setActiveNav('CROP_ADVISOR');
        }}
        onActionExecuted={(res) => {
          if (res?.action_type === 'CREATE_CROP_LISTING') {
            setActiveNav('LISTINGS');
          }
        }}
      />

    </div>
  );
};
