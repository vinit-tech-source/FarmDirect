import React from 'react';
import { Sprout, Store, Truck, Activity, FileText, ExternalLink, ShieldCheck } from 'lucide-react';

export type ActiveTab = 'FARMER' | 'WHOLESALER' | 'LOGISTICS' | 'SANDBOX';

interface NavigationProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  incomingAlertCount: number;
  openChatModal: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  setActiveTab,
  incomingAlertCount,
  openChatModal
}) => {
  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Branding */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-700 to-green-900 flex items-center justify-center text-white shadow-md">
              <Sprout className="w-7 h-7 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold tracking-tight text-gray-900">
                  AgriConnect <span className="text-green-700">AI</span>
                </h1>
                <span className="bg-green-100 text-green-800 text-xs px-2.5 py-0.5 rounded-full font-bold border border-green-300">
                  B.Tech Major Demo v2.4
                </span>
              </div>
              <p className="text-xs text-gray-500 font-medium">
                Direct Farm-to-Wholesaler Marketplace & AI Freshness Engine
              </p>
            </div>
          </div>

          {/* Main Role & View Tabs */}
          <nav className="hidden md:flex items-center gap-2 bg-gray-100/80 p-1.5 rounded-2xl border border-gray-200">
            <button
              onClick={() => setActiveTab('FARMER')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'FARMER'
                  ? 'bg-white text-green-800 shadow-md border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/50'
              }`}
            >
              <Sprout className="w-4 h-4 text-green-600" />
              Farmer Panel
              {incomingAlertCount > 0 && (
                <span className="bg-orange-600 text-white text-xs px-1.5 py-0.2 rounded-full ring-alert">
                  {incomingAlertCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('WHOLESALER')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'WHOLESALER'
                  ? 'bg-white text-blue-800 shadow-md border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/50'
              }`}
            >
              <Store className="w-4 h-4 text-blue-600" />
              Wholesaler Market
            </button>

            <button
              onClick={() => setActiveTab('LOGISTICS')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'LOGISTICS'
                  ? 'bg-white text-orange-800 shadow-md border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/50'
              }`}
            >
              <Truck className="w-4 h-4 text-orange-600" />
              50/50 Logistics Hub
            </button>

            <button
              onClick={() => setActiveTab('SANDBOX')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'SANDBOX'
                  ? 'bg-white text-purple-800 shadow-md border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/50'
              }`}
            >
              <Activity className="w-4 h-4 text-purple-600" />
              AI Spoilage Sandbox
            </button>
          </nav>

          {/* Academic Documents & Actions */}
          <div className="flex items-center gap-3">
            <a
              href="/AgriConnect_Product_Blueprint.html"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-xs hidden lg:flex py-2 px-3 border-gray-300 shadow-sm"
              title="Open Complete Product Blueprint HTML in New Tab"
            >
              <FileText className="w-3.5 h-3.5 text-green-700" />
              Product Blueprint
              <ExternalLink className="w-3 h-3 text-gray-400" />
            </a>

            <a
              href="/AgriConnect_Tech_Stack_Synopsis.html"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-xs hidden lg:flex py-2 px-3 border-gray-300 shadow-sm"
              title="Open Tech Stack & Architecture HTML in New Tab"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-blue-700" />
              Tech Synopsis
              <ExternalLink className="w-3 h-3 text-gray-400" />
            </a>

            <button
              onClick={openChatModal}
              className="btn-accent text-xs px-4 py-2.5 shadow-md flex items-center gap-2 font-bold"
            >
              <span>Live Negotiation Chat</span>
              <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
            </button>
          </div>

        </div>

        {/* Mobile Sub-Navbar */}
        <div className="flex md:hidden items-center justify-between py-3 border-t border-gray-200 overflow-x-auto gap-2">
          <button
            onClick={() => setActiveTab('FARMER')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap ${
              activeTab === 'FARMER' ? 'bg-green-700 text-white' : 'bg-gray-100 text-gray-700'
            }`}
          >
            🧑‍🌾 Farmer Panel
          </button>
          <button
            onClick={() => setActiveTab('WHOLESALER')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap ${
              activeTab === 'WHOLESALER' ? 'bg-blue-700 text-white' : 'bg-gray-100 text-gray-700'
            }`}
          >
            🏢 Wholesaler Market
          </button>
          <button
            onClick={() => setActiveTab('LOGISTICS')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap ${
              activeTab === 'LOGISTICS' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700'
            }`}
          >
            🚚 Logistics Hub
          </button>
          <button
            onClick={() => setActiveTab('SANDBOX')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap ${
              activeTab === 'SANDBOX' ? 'bg-purple-700 text-white' : 'bg-gray-100 text-gray-700'
            }`}
          >
            🧠 AI Sandbox
          </button>
        </div>

      </div>
    </header>
  );
};
