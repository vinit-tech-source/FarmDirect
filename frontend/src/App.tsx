import React, { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { FarmerPanel } from './components/FarmerPanel';
import { WholesalerPanel } from './components/WholesalerPanel';
import { LogisticsHub } from './components/LogisticsHub';
import { FreshnessSandbox } from './components/FreshnessSandbox';
import { ChatModal } from './components/ChatModal';
import { MarketRatesDashboard } from './components/MarketRatesDashboard';
import { mockFarmer, mockWholesaler, mockListings, mockTransportOptions, initialChatMessages } from './mockData';
import type { CropListing, ChatMessage } from './types';
import { Cpu, Globe } from 'lucide-react';
import './index.css';
import { api } from './api';

export const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<{
    name: string;
    phone: string;
    role: 'FARMER' | 'WHOLESALER' | 'LOGISTICS';
    location: string;
  } | null>(() => {
    try {
      const saved = sessionStorage.getItem('farmdirect_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [authInitialRole, setAuthInitialRole] = useState<'FARMER' | 'WHOLESALER' | 'LOGISTICS'>('FARMER');
  const [authInitialMode, setAuthInitialMode] = useState<'LOGIN' | 'SIGNUP'>('LOGIN');

  const [currentRoleView, setCurrentRoleView] = useState<'LANDING' | 'AUTH' | 'FARMER' | 'WHOLESALER' | 'LOGISTICS' | 'SANDBOX' | 'MARKET'>('LANDING');
  const [previousRoleView, setPreviousRoleView] = useState<'LANDING' | 'FARMER' | 'WHOLESALER' | 'LOGISTICS' | 'SANDBOX'>('FARMER');

  const handleOpenAuth = (role: 'FARMER' | 'WHOLESALER' | 'LOGISTICS' = 'FARMER', mode: 'LOGIN' | 'SIGNUP' = 'LOGIN') => {
    setAuthInitialRole(role);
    setAuthInitialMode(mode);
    setCurrentRoleView('AUTH');
  };

  const handleLoginSuccess = (user: {
    name: string;
    phone: string;
    role: 'FARMER' | 'WHOLESALER' | 'LOGISTICS';
    location: string;
  }) => {
    setCurrentUser(user);
    try {
      sessionStorage.setItem('farmdirect_user', JSON.stringify(user));
    } catch (e) {
      console.error(e);
    }
    setCurrentRoleView(user.role);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      sessionStorage.removeItem('farmdirect_user');
    } catch (e) {
      console.error(e);
    }
    setCurrentRoleView('LANDING');
  };

  const handleNavigateToRole = (view: 'LANDING' | 'AUTH' | 'FARMER' | 'WHOLESALER' | 'LOGISTICS' | 'SANDBOX' | 'MARKET') => {
    if (view === 'LANDING') {
      setCurrentRoleView('LANDING');
      return;
    }

    // Block entry without login for protected portals
    if (view === 'FARMER' || view === 'WHOLESALER' || view === 'LOGISTICS') {
      if (!currentUser) {
        handleOpenAuth(view, 'LOGIN');
        return;
      }
    }

    if (view === 'MARKET' || view === 'SANDBOX') {
      if (currentRoleView !== 'MARKET' && currentRoleView !== 'SANDBOX') {
        setPreviousRoleView(currentRoleView === 'LANDING' ? 'FARMER' : currentRoleView);
      }
    }
    setCurrentRoleView(view);
  };
  const [listings, setListings] = useState<CropListing[]>(mockListings);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initialChatMessages);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatRole, setChatRole] = useState<'FARMER' | 'WHOLESALER'>('FARMER');
  const [showRingAlert, setShowRingAlert] = useState(false);

  const handleAddListing = (newCrop: CropListing) => {
    setListings([newCrop, ...listings]);
  };

  const handleSendMessage = (text: string, role: 'FARMER' | 'WHOLESALER' | 'SYSTEM') => {
    const newMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      senderName: role === 'FARMER' ? 'Ramesh Patel (Farmer)' : role === 'WHOLESALER' ? 'Amit Agarwal (Wholesaler)' : 'System Bot',
      senderRole: role,
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages([...chatMessages, newMsg]);
  };

  useEffect(() => {
    const fetchCrops = async () => {
      try {
        const data = await api.getCrops(2);
        if (data && data.length > 0) {
          setListings(data.map((c: any) => ({
            id: `crop_${c.id}`,
            farmerId: `f${c.farmer_id}`,
            farmerName: 'Farmer', 
            farmerLocation: 'Remote Farm',
            distanceKm: c.distance_km || 0,
            title: c.name,
            variety: c.variety || '',
            category: c.category,
            stockKg: c.quantity_kg,
            askingPricePerKg: c.farmer_asking_price,
            mandiBenchmarkPrice: 15,
            aiSuggestedPrice: c.suggested_price || c.farmer_asking_price,
            harvestTimestamp: c.harvest_datetime,
            initialQualityF0: c.f0_score,
            currentFreshnessScore: c.freshness_score,
            predictedShelfLifeHours: 48,
            conditionLabel: c.condition,
            grade: `Grade ${c.f0_score >= 80 ? 'A' : 'B'}`,
            imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80',
            views: Math.floor(Math.random() * 50),
            activeRequests: 0
          })));
        }
      } catch (err) {
        console.error(err);
      }
    };
    if (currentRoleView === 'WHOLESALER' || currentRoleView === 'FARMER') {
      fetchCrops();
    }
  }, [currentRoleView]);

  const handlePlaceOrder = async (listingId: string, transportId: string, qtyKg: number) => {
    try {
      const targetCrop = listings.find(l => l.id === listingId);
      if (!targetCrop) return;
      
      const dbCropId = parseInt(listingId.replace('crop_', ''), 10);
      if (!isNaN(dbCropId)) {
        const buyRes = await api.createBuyRequest(dbCropId, 2, qtyKg, targetCrop.askingPricePerKg);
        const freightCost = 1500;
        await api.createEscrow(buyRes.request_id, freightCost);
      }
      
      const sysMsg: ChatMessage = {
        id: `msg_${Date.now()}`,
        senderName: 'System Bot',
        senderRole: 'SYSTEM',
        text: `📦 ORDER INITIATED: Wholesaler confirmed order for ${qtyKg} kg of "${targetCrop.title}". Digital Escrow locked (Freight split 50/50). Transport Model #${transportId} dispatched.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages([...chatMessages, sysMsg]);
    } catch (e) {
      console.error(e);
    }
  };

  const handleTriggerSimulatedAlert = () => {
    setShowRingAlert(true);
    if (currentRoleView === 'LANDING' || currentRoleView === 'WHOLESALER') {
      setCurrentRoleView('FARMER');
    }
  };

  const handleAcceptRingAlert = () => {
    setShowRingAlert(false);
    setChatRole('FARMER');
    setIsChatOpen(true);
  };

  const handleOpenChatFromWholesaler = (_farmerName: string) => {
    setChatRole('WHOLESALER');
    setIsChatOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc]">
      
      {/* Main View Orchestration */}
      <div className="flex-1">
        {currentRoleView === 'LANDING' && (
          <LandingPage 
            onOpenAuth={handleOpenAuth}
            onSelectRole={handleNavigateToRole}
            currentUser={currentUser}
            onLogout={handleLogout}
          />
        )}

        {currentRoleView === 'AUTH' && (
          <AuthPage
            initialRole={authInitialRole}
            initialMode={authInitialMode}
            onBackToHome={() => setCurrentRoleView('LANDING')}
            onLoginSuccess={handleLoginSuccess}
          />
        )}

        {currentRoleView === 'FARMER' && (
          <FarmerPanel
            farmer={currentUser && currentUser.role === 'FARMER' ? {
              ...mockFarmer,
              name: currentUser.name,
              phone: currentUser.phone,
              location: currentUser.location || mockFarmer.location
            } : mockFarmer}
            listings={listings}
            onAddListing={handleAddListing}
            showRingAlert={showRingAlert}
            onAcceptRingAlert={handleAcceptRingAlert}
            onTriggerSimulatedAlert={handleTriggerSimulatedAlert}
            onNavigateToRole={(role) => {
              if (role === 'LANDING') handleLogout();
              else handleNavigateToRole(role);
            }}
            onOpenChats={() => {
              setChatRole('FARMER');
              setIsChatOpen(true);
            }}
            chatMessages={chatMessages}
            onSendMessage={handleSendMessage}
          />
        )}

        {currentRoleView === 'WHOLESALER' && (
          <WholesalerPanel
            wholesaler={currentUser && currentUser.role === 'WHOLESALER' ? {
              ...mockWholesaler,
              name: currentUser.name,
              phone: currentUser.phone,
              location: currentUser.location || mockWholesaler.location
            } : mockWholesaler}
            listings={listings}
            transportOptions={mockTransportOptions}
            onOpenChatWithFarmer={handleOpenChatFromWholesaler}
            onPlaceOrder={handlePlaceOrder}
            onNavigateToRole={(role) => {
              if (role === 'LANDING') handleLogout();
              else handleNavigateToRole(role);
            }}
          />
        )}

        {currentRoleView === 'LOGISTICS' && (
          <div className="min-h-screen bg-[#f8fafc]">
            <header className="sticky top-0 z-40 bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between shadow-xs">
              <button
                onClick={() => setCurrentRoleView(previousRoleView === 'LANDING' ? 'LANDING' : previousRoleView)}
                className="text-xs font-black bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-xl text-slate-800 border border-slate-200 transition-colors cursor-pointer"
              >
                &larr; Back to {previousRoleView === 'LANDING' ? 'Home' : previousRoleView === 'WHOLESALER' ? 'Wholesaler Panel' : 'Farmer Panel'}
              </button>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-500">FarmDirect Transport Network</span>
              </div>
            </header>
            <div className="p-6 max-w-7xl mx-auto">
              <LogisticsHub onNavigateToRole={handleNavigateToRole} isEmbedded={true} />
            </div>
          </div>
        )}

        {currentRoleView === 'MARKET' && (
          <MarketRatesDashboard
            onNavigateBack={() => setCurrentRoleView(previousRoleView === 'LANDING' ? 'FARMER' : previousRoleView)}
            onNavigateToRole={handleNavigateToRole}
            previousRole={previousRoleView}
          />
        )}

        {currentRoleView === 'SANDBOX' && (
          <div className="min-h-screen bg-[#f8fafc]">
            <div className="bg-white text-slate-800 py-3.5 px-6 flex items-center justify-between border-b border-slate-200 shadow-xs">
              <button
                onClick={() => setCurrentRoleView(previousRoleView === 'LANDING' ? 'FARMER' : previousRoleView)}
                className="text-xs font-black bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-xl text-slate-800 border border-slate-200 transition-colors cursor-pointer"
              >
                &larr; Back to {previousRoleView === 'WHOLESALER' ? 'Wholesaler Panel' : 'Farmer Panel'}
              </button>
              <div className="flex items-center gap-3">
                <a
                  href="/AgriConnect_Product_Blueprint.html"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200"
                >
                  <Globe className="w-3.5 h-3.5 text-[#16532b]" /> Product Blueprint HTML
                </a>
                <a
                  href="/AgriConnect_Tech_Stack_Synopsis.html"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-blue-700 hover:underline flex items-center gap-1 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-200"
                >
                  <Cpu className="w-3.5 h-3.5 text-blue-600" /> Tech Stack Synopsis
                </a>
              </div>
            </div>
            <div className="p-6 max-w-7xl mx-auto">
              <FreshnessSandbox
                onNavigateBack={() => setCurrentRoleView(previousRoleView === 'LANDING' ? 'FARMER' : previousRoleView)}
              />
            </div>
          </div>
        )}
      </div>

      {/* Built-in Private Negotiation Room Modal */}
      <ChatModal
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        messages={chatMessages}
        onSendMessage={handleSendMessage}
        activeRole={chatRole}
      />

    </div>
  );
};

export default App;
