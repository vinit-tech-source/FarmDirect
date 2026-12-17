import React, { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { FarmerPanel } from './components/FarmerPanel';
import { WholesalerPanel } from './components/WholesalerPanel';
import { LogisticsHub } from './components/LogisticsHub';
import { TransporterPanel } from './components/TransporterPanel';
import { FreshnessSandbox } from './components/FreshnessSandbox';
import { LanguageSelector } from './components/LanguageSelector';
import { ChatModal } from './components/ChatModal';
import { MarketRatesDashboard } from './components/MarketRatesDashboard';
import { mockFarmer, mockWholesaler, mockListings, mockTransportOptions, initialChatMessages } from './mockData';
import type { CropListing, ChatMessage } from './types';
import { Cpu, Globe } from 'lucide-react';
import './index.css';
import { api } from './api';

export const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<{
    userId?: number;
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
  const [authLockRole, setAuthLockRole] = useState<boolean>(false);

  const [currentRoleView, setCurrentRoleView] = useState<'LANDING' | 'AUTH' | 'FARMER' | 'WHOLESALER' | 'LOGISTICS' | 'SANDBOX' | 'MARKET'>('LANDING');
  const [previousRoleView, setPreviousRoleView] = useState<'LANDING' | 'FARMER' | 'WHOLESALER' | 'LOGISTICS' | 'SANDBOX'>('LANDING');

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [currentRoleView]);

  const handleOpenAuth = (
    role: 'FARMER' | 'WHOLESALER' | 'LOGISTICS' = 'FARMER',
    mode: 'LOGIN' | 'SIGNUP' = 'LOGIN',
    lockRole: boolean = false
  ) => {
    setAuthInitialRole(role);
    setAuthInitialMode(mode);
    setAuthLockRole(lockRole);
    setCurrentRoleView('AUTH');
  };

  const handleLoginSuccess = (user: {
    userId?: number;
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
        handleOpenAuth(view, 'LOGIN', true);
        return;
      }
    }

    if (view === 'MARKET' || view === 'SANDBOX') {
      if (currentRoleView !== 'MARKET' && currentRoleView !== 'SANDBOX' && currentRoleView !== 'AUTH') {
        setPreviousRoleView(currentRoleView);
      }
    }
    setCurrentRoleView(view);
  };
  const [listings, setListings] = useState<CropListing[]>(mockListings);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initialChatMessages);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatRole, setChatRole] = useState<'FARMER' | 'WHOLESALER'>('FARMER');
  const [showRingAlert, setShowRingAlert] = useState(false);

  const handleAddListing = async (newCrop: CropListing) => {
    setListings(prev => [newCrop, ...prev]);
    try {
      const fId = currentUser?.userId && currentUser.role === 'FARMER' ? currentUser.userId : 1;
      const res = await api.createCrop(
        {
          name: newCrop.title,
          variety: newCrop.variety,
          category: newCrop.category,
          shelf_life_category: newCrop.category,
          f0_score: newCrop.initialQualityF0,
          quantity_kg: newCrop.stockKg,
          harvest_datetime: new Date().toISOString(),
          farmer_asking_price: newCrop.askingPricePerKg,
          min_acceptable_price: +(newCrop.askingPricePerKg * 0.88).toFixed(2),
          image_url: newCrop.imageUrl,
          grade: newCrop.grade
        },
        fId
      );
      if (res?.listing) {
        setListings(prev => [res.listing, ...prev.filter(item => item.id !== newCrop.id)]);
      }
    } catch (e) {
      console.error('Failed to persist listing to Supabase:', e);
    }
  };

  const handleSendMessage = async (text: string, role: 'FARMER' | 'WHOLESALER' | 'SYSTEM') => {
    const newMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      senderName: role === 'FARMER' ? `${currentUser?.name || 'Ramesh Patel'} (Farmer)` : role === 'WHOLESALER' ? `${currentUser?.name || 'Amit Agarwal'} (Wholesaler)` : 'System Bot',
      senderRole: role,
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages(prev => [...prev, newMsg]);
    try {
      const senderId = role === 'FARMER' ? 1 : 2;
      const receiverId = role === 'FARMER' ? 2 : 1;
      await api.sendChat(senderId, receiverId, text);
    } catch (e) {
      console.error('Chat persistence failed:', e);
    }
  };

  const refreshMarketplaceData = async () => {
    try {
      const [feedData, chatData] = await Promise.all([
        api.getCropsFeed().catch(() => null),
        api.getChats(1, 2).catch(() => null)
      ]);
      if (Array.isArray(feedData) && feedData.length > 0) {
        setListings(feedData);
      }
      if (Array.isArray(chatData) && chatData.length > 0) {
        setChatMessages(
          chatData.map((m: any) => ({
            id: `chat_${m.id}`,
            senderName: m.sender_id === 1 ? 'Ramesh Patel (Farmer)' : m.sender_id === 2 ? 'Amit Agarwal (Wholesaler)' : 'System Bot',
            senderRole: m.sender_id === 1 ? 'FARMER' : m.sender_id === 2 ? 'WHOLESALER' : 'SYSTEM',
            text: m.message,
            timestamp: m.timestamp
              ? new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
              : 'Today'
          }))
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    refreshMarketplaceData();
  }, [currentRoleView]);

  const handlePlaceOrder = async (listingId: string, transportId: string, qtyKg: number) => {
    try {
      const targetCrop = listings.find(l => l.id === listingId);
      if (!targetCrop) return;

      const rawId = String((targetCrop as any).db_id || listingId).replace('crop_', '');
      const dbCropId = parseInt(rawId, 10);
      const wholesalerId = currentUser?.userId && currentUser.role === 'WHOLESALER' ? currentUser.userId : 2;
      if (!isNaN(dbCropId)) {
        const buyRes = await api.createBuyRequest(dbCropId, wholesalerId, qtyKg, targetCrop.askingPricePerKg);
        const freightCost = transportId === 'trans_01' ? 1200 : transportId === 'trans_03' ? 2800 : 1500;
        await api.createEscrow(buyRes.request_id, freightCost);
      }

      const orderSummary = `ORDER INITIATED: ${qtyKg} kg of "${targetCrop.title}" @ ₹${targetCrop.askingPricePerKg}/kg. Digital Escrow locked (50/50 split) via ${transportId}.`;
      try {
        await api.sendChat(wholesalerId, 1, orderSummary);
      } catch {
        // non-blocking
      }

      const sysMsg: ChatMessage = {
        id: `msg_${Date.now()}`,
        senderName: 'System Bot',
        senderRole: 'SYSTEM',
        text: orderSummary,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, sysMsg]);
      refreshMarketplaceData();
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
            lockRole={authLockRole}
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
              if (role === 'LANDING') setCurrentRoleView('LANDING');
              else handleNavigateToRole(role);
            }}
            onLogout={handleLogout}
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
              if (role === 'LANDING') setCurrentRoleView('LANDING');
              else handleNavigateToRole(role);
            }}
            onLogout={handleLogout}
          />
        )}

        {currentRoleView === 'LOGISTICS' && (
          <TransporterPanel
            user={currentUser}
            listings={listings}
            onNavigateToRole={(role) => {
              if (role === 'LANDING') setCurrentRoleView('LANDING');
              else handleNavigateToRole(role);
            }}
            onLogout={handleLogout}
          />
        )}

        {currentRoleView === 'MARKET' && (
          <MarketRatesDashboard
            onNavigateBack={() => {
              if (previousRoleView !== 'LANDING' && !currentUser) {
                setCurrentRoleView('LANDING');
              } else {
                setCurrentRoleView(previousRoleView);
              }
            }}
            onNavigateToRole={handleNavigateToRole}
            previousRole={previousRoleView}
          />
        )}

        {currentRoleView === 'SANDBOX' && (
          <div className="min-h-screen bg-[#f8fafc]">
            <div className="bg-white text-slate-800 py-3.5 px-6 flex items-center justify-between border-b border-slate-200 shadow-xs">
              <button
                onClick={() => {
                  if (previousRoleView !== 'LANDING' && !currentUser) {
                    setCurrentRoleView('LANDING');
                  } else {
                    setCurrentRoleView(previousRoleView);
                  }
                }}
                className="text-xs font-black bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-xl text-slate-800 border border-slate-200 transition-colors cursor-pointer"
              >
                &larr; {previousRoleView === 'WHOLESALER' ? 'Back to Wholesaler Panel' : previousRoleView === 'LOGISTICS' ? 'Back to Transporter Portal' : previousRoleView === 'FARMER' ? 'Back to Farmer Panel' : 'Back to Home'}
              </button>
              <div className="flex items-center gap-4">
                <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-slate-500">
                  <Cpu className="w-4 h-4 text-[#16532b]" />
                  <span>FarmDirect Freshness & Route Planner</span>
                </div>
                <LanguageSelector />
              </div>
            </div>
            <div className="p-6 max-w-7xl mx-auto">
              <FreshnessSandbox
                onNavigateBack={() => {
                  if (previousRoleView !== 'LANDING' && !currentUser) {
                    setCurrentRoleView('LANDING');
                  } else {
                    setCurrentRoleView(previousRoleView);
                  }
                }}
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
