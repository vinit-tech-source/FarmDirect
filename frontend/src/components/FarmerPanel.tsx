import React, { useState } from 'react';
import type { CropListing, UserProfile, CropCategory, ChatMessage } from '../types';
import { 
  Sprout, PlusCircle, Sparkles, CheckCircle2, PhoneCall, Clock, 
  Camera, Cpu, LayoutDashboard, User, ListPlus, Package, MessageSquare, Truck, 
  Wallet, Bell, Settings, LogOut, TrendingUp, Eye, Landmark, Bot, Construction,
  AlertTriangle, AlertCircle, BarChart2, FlaskConical, ShieldCheck, GitFork, MapPin
} from 'lucide-react';
import { SubsidyWizard } from './SubsidyWizard';
import { LogisticsHub } from './LogisticsHub';
import { useTranslation } from 'react-i18next';
import { LanguageSelector } from './LanguageSelector';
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

interface FarmerPanelProps {
  farmer: UserProfile;
  listings: CropListing[];
  onAddListing: (newListing: CropListing) => void;
  showRingAlert: boolean;
  onAcceptRingAlert: () => void;
  onTriggerSimulatedAlert: () => void;
  onNavigateToRole: (view: 'LANDING' | 'FARMER' | 'WHOLESALER' | 'LOGISTICS' | 'SANDBOX' | 'MARKET') => void;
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
  onOpenChats,
  chatMessages,
  onSendMessage
}) => {
  const { t } = useTranslation();
  const [activeNav, setActiveNav] = useState<
    'DASHBOARD' | 'PROFILE' | 'LISTINGS' | 'SUBSIDIES' | 'EARNINGS' | 'NOTIFICATIONS' | 'LOGISTICS' | 'MARKET_RATES' |
    'CROP_ADVISOR' | 'SOIL_GUIDANCE' | 'DISEASE_PREDICTOR' | 'YOLOV8_SUITE' | 'FLOWCHART' | 'NEARBY_MARKETS' | 'LIST_CROP' |
    'CHATS' | 'SANDBOX'
  >('DASHBOARD');
  const [isProfileComplete, setIsProfileComplete] = useState(true);
  const [showProfileWarning, setShowProfileWarning] = useState(false);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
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
                <span>Crop Advisor</span>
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
                <span>Soil & Fertilizers</span>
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
                <span>Disease Predictor</span>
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
                <span>YOLOv8 Suite</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.5 bg-amber-400/30 text-amber-200 rounded-full font-bold">CV</span>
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
                <span>Fallback Flowchart</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.5 bg-amber-400/30 text-amber-200 rounded-full font-bold">VIVA</span>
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
      <main className="flex-1 h-screen overflow-y-auto bg-[#f8fafc] p-6 lg:p-8 space-y-6 relative">
        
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
                      Namaste, Ramesh Patel 👋
                    </h1>
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200">
                      Verified Kisan
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Nashik District, Maharashtra • 5 Acres Cultivation • FarmDirect Direct-Wholesale Network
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
                  <span>List New Harvest</span>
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
                      🚨 Live Wholesaler Buy Offer!
                    </span>
                    <h3 className="text-base font-black text-slate-950 mt-0.5">
                      Wholesaler Amit Agarwal (Vashi APMC, Mumbai) sent an active buy offer!
                    </h3>
                    <p className="text-xs font-bold text-slate-900 mt-0.5">
                      Batch: 500 kg Desi Red Tomatoes @ ₹16.00/kg • 50/50 Shared Freight Split (Model 2 Tempo)
                    </p>
                  </div>
                </div>
                <button
                  onClick={onAcceptRingAlert}
                  className="bg-slate-950 hover:bg-slate-900 text-white font-black px-6 py-2.5 rounded-xl shadow-md transition-all text-xs flex items-center gap-2 shrink-0 cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 text-emerald-400" />
                  <span>Accept & Open Chat</span>
                </button>
              </div>
            )}

            {/* 3. TOP 4 KEY OPERATIONAL METRICS */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-500 uppercase tracking-wider">Total Sales (Month)</span>
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#16532b] flex items-center justify-center font-bold text-sm">₹</div>
                </div>
                <div className="mt-3">
                  <div className="text-2xl font-black text-slate-900 font-mono">₹42,500</div>
                  <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-bold mt-1">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>+12% vs last month</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-500 uppercase tracking-wider">Active Harvest Lots</span>
                  <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-sm">
                    <Package className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <div className="text-2xl font-black text-slate-900 font-mono">{displayListings.length} Active Lots</div>
                  <span className="text-xs text-slate-500 font-medium block mt-1">Directly listed on FarmDirect</span>
                </div>
              </div>

              <div 
                onClick={onTriggerSimulatedAlert}
                className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs flex flex-col justify-between cursor-pointer hover:border-amber-400 transition-all"
                title="Click to simulate an incoming wholesaler request"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-500 uppercase tracking-wider">Incoming Buyer Bids</span>
                  <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-sm">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                  </div>
                </div>
                <div className="mt-3">
                  <div className="text-2xl font-black text-slate-900 font-mono">3 Requests</div>
                  <span className="text-xs text-amber-700 font-bold block mt-1">1 price negotiation pending</span>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-500 uppercase tracking-wider">Thermal & Transit Safety</span>
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#16532b] flex items-center justify-center font-bold text-sm">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <div className="text-2xl font-black text-emerald-800 font-mono">Grade A Safe</div>
                  <span className="text-xs text-slate-500 font-medium block mt-1">Nashik: 29°C • 62% Humidity</span>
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
                  <h4 className="font-black text-sm text-slate-900">Live Mandi Rates</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium">Agmarknet & eNAM official auction rates across 15 national mandis.</p>
                </div>
                <span className="text-xs font-black text-[#16532b] flex items-center gap-1 mt-4">
                  View Rates &rarr;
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
                  <h4 className="font-black text-sm text-slate-900">AI Crop Advisor</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium">Seasonality, soil chemistry & wholesale demand net profit projections.</p>
                </div>
                <span className="text-xs font-black text-[#16532b] flex items-center gap-1 mt-4">
                  Launch Advisor &rarr;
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
                  <h4 className="font-black text-sm text-slate-900">Soil & NPK Hub</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium">ICAR fertilizer bag dosage calculator and boundary companion crop guide.</p>
                </div>
                <span className="text-xs font-black text-[#16532b] flex items-center gap-1 mt-4">
                  Calculate NPK &rarr;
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
                  <h4 className="font-black text-sm text-slate-900">Disease Diagnostics</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium">Computer vision leaf scan for early blight, mildew & curative spray prescription.</p>
                </div>
                <span className="text-xs font-black text-[#16532b] flex items-center gap-1 mt-4">
                  Scan Leaf &rarr;
                </span>
              </div>
            </div>

            {/* 5. TWO-COLUMN OPERATIONAL WORKSPACE (7 cols listings + 5 cols bids/mitigation) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column (7 cols): My Active Harvest Listings */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-black text-slate-900">My Active Harvest Listings</h3>
                    <span className="text-xs font-mono font-bold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full border border-slate-200">
                      {displayListings.length} Lots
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
                      <span>Add Lot</span>
                    </button>
                    <button
                      onClick={() => setActiveNav('LISTINGS')}
                      className="text-xs font-black text-slate-500 hover:text-slate-800 cursor-pointer"
                    >
                      View All &rarr;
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
                              {crop.category === 'CAT_A' ? 'Cat A Dry' : crop.category === 'CAT_B' ? 'Cat B Medium' : 'Cat C Perishable'}
                            </span>
                          </div>
                          <div className="absolute top-2.5 right-2.5">
                            <span className="bg-white/95 backdrop-blur-md text-emerald-800 text-[10px] font-black px-2 py-0.5 rounded shadow-xs border border-emerald-200 flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                              {crop.currentFreshnessScore}% Fresh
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
                              <span className="text-[10px] font-bold text-slate-500 block uppercase">Farm-Gate</span>
                              <span className="text-lg font-black text-[#16532b]">₹{crop.askingPricePerKg}/kg</span>
                            </div>
                            <div className="text-right">
                              <span className="text-[10px] font-bold text-slate-500 block uppercase">Mandi Equivalent</span>
                              <span className="text-sm font-bold text-slate-800">₹{(crop.askingPricePerKg * 100).toLocaleString('en-IN')}/Q</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                            <span>Stock: <strong>{crop.stockKg} kg</strong></span>
                            <span>{crop.distanceKm} km to Hub</span>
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
                          <span>Fallback Routing</span>
                        </button>

                        <button
                          onClick={() => setActiveNav('CHATS')}
                          className="flex items-center gap-1 text-[11px] font-black text-slate-700 hover:text-slate-950 cursor-pointer"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                          <span>{crop.activeRequests || 1} Bids</span>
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
                      <h4 className="font-black text-sm text-slate-900">Wholesaler Buy Requests</h4>
                    </div>
                    <span className="text-xs font-mono font-bold bg-orange-100 text-orange-800 px-2 py-0.5 rounded-full">
                      2 Waiting
                    </span>
                  </div>

                  {/* Bid Card 1 */}
                  <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-black text-sm text-slate-900">Amit Agarwal</span>
                          <span className="text-[10px] font-bold text-slate-500">· Vashi APMC</span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5 font-medium">
                          Offered for <strong>500 kg Desi Tomatoes</strong>: <span className="text-emerald-700 font-bold font-mono">₹16.00/kg</span> (Asking ₹16.50)
                        </p>
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-wider bg-amber-100 text-amber-900 px-2 py-0.5 rounded border border-amber-200 shrink-0">
                        Counter Offer
                      </span>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-1 border-t border-slate-200/60">
                      <button
                        onClick={() => setActiveNav('CHATS')}
                        className="bg-[#16532b] hover:bg-green-800 text-white font-black text-xs px-3.5 py-1.5 rounded-lg transition-all shadow-xs cursor-pointer"
                      >
                        Respond & Chat
                      </button>
                    </div>
                  </div>

                  {/* Bid Card 2 */}
                  <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-black text-sm text-slate-900">Rohan Varma</span>
                          <span className="text-[10px] font-bold text-slate-500">· Pune Gultekdi</span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5 font-medium">
                          Offered for <strong>20 Quintal Red Onions</strong>: <span className="text-emerald-700 font-bold font-mono">₹25.00/kg</span> (Matches Asking)
                        </p>
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded border border-emerald-200 shrink-0">
                        Exact Match
                      </span>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-1 border-t border-slate-200/60">
                      <button
                        onClick={() => setActiveNav('CHATS')}
                        className="bg-[#16532b] hover:bg-green-800 text-white font-black text-xs px-3.5 py-1.5 rounded-lg transition-all shadow-xs cursor-pointer"
                      >
                        Accept & Lock Escrow
                      </button>
                    </div>
                  </div>
                </div>

                {/* Section B: Algorithmic Spoilage Mitigation Card */}
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <h4 className="font-black text-sm text-slate-900">Sub-Optimal & Spoilage Safety</h4>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    Continuous monitoring prevents food loss. If produce remains unsold past its safe shelf-life window (36h for Cat C), the system automatically suggests fallback local APMC mandis and processing units.
                  </p>

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      onClick={() => setActiveNav('FLOWCHART')}
                      className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-black border border-slate-200 transition-all cursor-pointer"
                    >
                      <GitFork className="w-3.5 h-3.5 text-emerald-700" />
                      <span>View Flowchart</span>
                    </button>

                    <button
                      onClick={() => setActiveNav('NEARBY_MARKETS')}
                      className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-black border border-amber-200 transition-all cursor-pointer"
                    >
                      <MapPin className="w-3.5 h-3.5 text-amber-700" />
                      <span>Nearby Markets</span>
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
                      onClick={() => setActiveNav('CHATS')}
                      className="flex items-center gap-1.5 text-orange-600 hover:text-orange-700 font-extrabold cursor-pointer"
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
        onOpenCropAdvisor={() => {
          setIsAiAssistantOpen(false);
          setActiveNav('CROP_ADVISOR');
        }}
      />

    </div>
  );
};
