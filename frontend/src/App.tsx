import React, { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { FarmerPanel } from './components/FarmerPanel';
import { WholesalerPanel } from './components/WholesalerPanel';
import { LogisticsHub } from './components/LogisticsHub';
import { FreshnessSandbox } from './components/FreshnessSandbox';
import { ChatModal } from './components/ChatModal';
import { mockFarmer, mockWholesaler, mockListings, mockTransportOptions, initialChatMessages } from './mockData';
import type { CropListing, ChatMessage } from './types';
import { Cpu, Globe } from 'lucide-react';
import './index.css';

export const App: React.FC = () => {
  const [currentRoleView, setCurrentRoleView] = useState<'LANDING' | 'FARMER' | 'WHOLESALER' | 'LOGISTICS' | 'SANDBOX'>('LANDING');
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

  const handlePlaceOrder = (listingId: string, transportId: string, qtyKg: number) => {
    const targetCrop = listings.find(l => l.id === listingId);
    if (!targetCrop) return;

    const sysMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      senderName: 'System Bot',
      senderRole: 'SYSTEM',
      text: `📦 ORDER INITIATED: Wholesaler Amit Agarwal confirmed order for ${qtyKg} kg of "${targetCrop.title}". Digital Escrow locked. Transport Model #${transportId} dispatched.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages([...chatMessages, sysMsg]);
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
          <LandingPage onSelectRole={(role) => setCurrentRoleView(role)} />
        )}

        {currentRoleView === 'FARMER' && (
          <FarmerPanel
            farmer={mockFarmer}
            listings={listings}
            onAddListing={handleAddListing}
            showRingAlert={showRingAlert}
            onAcceptRingAlert={handleAcceptRingAlert}
            onTriggerSimulatedAlert={handleTriggerSimulatedAlert}
            onNavigateToRole={(view) => setCurrentRoleView(view)}
            onOpenChats={() => {
              setChatRole('FARMER');
              setIsChatOpen(true);
            }}
          />
        )}

        {currentRoleView === 'WHOLESALER' && (
          <WholesalerPanel
            wholesaler={mockWholesaler}
            listings={listings}
            transportOptions={mockTransportOptions}
            onOpenChatWithFarmer={handleOpenChatFromWholesaler}
            onPlaceOrder={handlePlaceOrder}
            onNavigateToRole={(view) => setCurrentRoleView(view)}
          />
        )}

        {currentRoleView === 'LOGISTICS' && (
          <LogisticsHub onNavigateToRole={(view) => setCurrentRoleView(view)} />
        )}

        {currentRoleView === 'SANDBOX' && (
          <div>
            <div className="bg-slate-900 text-white py-4 px-6 flex items-center justify-between border-b border-slate-800">
              <button
                onClick={() => setCurrentRoleView('LANDING')}
                className="text-xs font-bold bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg text-slate-200"
              >
                &larr; Back to Dashboard
              </button>
              <div className="flex items-center gap-3">
                <a
                  href="/AgriConnect_Product_Blueprint.html"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-green-400 hover:underline flex items-center gap-1"
                >
                  <Globe className="w-3.5 h-3.5" /> Product Blueprint HTML
                </a>
                <a
                  href="/AgriConnect_Tech_Stack_Synopsis.html"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-blue-400 hover:underline flex items-center gap-1"
                >
                  <Cpu className="w-3.5 h-3.5" /> Tech Stack Synopsis
                </a>
              </div>
            </div>
            <FreshnessSandbox />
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
