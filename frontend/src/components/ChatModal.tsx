import React, { useState } from 'react';
import type { ChatMessage } from '../types';
import { Send, Lock, Unlock } from 'lucide-react';

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  messages: ChatMessage[];
  onSendMessage: (text: string, role: 'FARMER' | 'WHOLESALER' | 'SYSTEM') => void;
  activeRole: 'FARMER' | 'WHOLESALER';
}

export const ChatModal: React.FC<ChatModalProps> = ({
  isOpen,
  onClose,
  messages,
  onSendMessage,
  activeRole
}) => {
  const [inputText, setInputText] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);

  if (!isOpen) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText, activeRole);
    setInputText('');
  };

  const handleQuickChip = (text: string) => {
    onSendMessage(text, activeRole);
  };

  const handleUnlockDeal = () => {
    setIsUnlocked(true);
    onSendMessage('🤝 DEAL CONFIRMED! Digital Escrow locked. Personal contact numbers and pickup address are now unlocked for both parties.', 'SYSTEM');
  };

  return (
    <div className="modal-overlay !p-0 flex items-center justify-center backdrop-blur-md">
      <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden animate-fade-in-up">
        
        {/* Chat Header */}
        <div className="p-4 md:p-5 bg-gradient-to-r from-slate-900 to-slate-800 text-white flex items-center justify-between border-b border-slate-700">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full bg-green-600/30 border border-green-500 flex items-center justify-center text-xl">
              🤝
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base text-white">Live Negotiation Room #AG-ROOM-101</h3>
                <span className="bg-green-500 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                  WebSocket Active
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Participants: Ramesh Patel (`Farmer - Nashik`) & Amit Agarwal (`Wholesaler - Mumbai`)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white font-extrabold text-lg p-1"
          >
            ✕
          </button>
        </div>

        {/* Privacy Proxy Banner */}
        <div className={`p-4 px-6 text-sm font-bold flex items-center justify-center gap-6 transition-colors shadow-sm z-10 ${
          isUnlocked ? 'bg-green-100 text-green-900 border-b border-green-300' : 'bg-amber-100 text-amber-900 border-b border-amber-300'
        }`}>
          <div className="flex items-center gap-2">
            {isUnlocked ? <Unlock className="w-4 h-4 text-green-700" /> : <Lock className="w-4 h-4 text-amber-700" />}
            <span>
              {isUnlocked
                ? 'Contacts Unlocked: Farmer Ramesh (+91 98221 45892) & Wholesaler Amit (+91 91673 89210)'
                : '🔒 Privacy Proxy Active: Contact numbers (+91 98XXX XXXXX) are masked until deal confirmation.'}
            </span>
          </div>
          {!isUnlocked && (
            <button
              onClick={handleUnlockDeal}
              className="bg-amber-800 text-white px-3 py-1 rounded-lg hover:bg-amber-900 transition-colors text-[11px] shadow-sm whitespace-nowrap"
            >
              Confirm Deal & Unlock
            </button>
          )}
        </div>

        {/* Center Chat Layout */}
        <div className="flex-1 flex justify-center overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-opacity-50">
          <div className="w-full max-w-5xl flex flex-col bg-white/90 backdrop-blur-3xl shadow-[0_0_40px_-15px_rgba(0,0,0,0.1)] border-x border-white/50 relative">
            
            {/* Message Feed */}
            <div className="flex-1 p-6 overflow-y-auto space-y-6">
          {messages.map((msg) => {
            const isSystem = msg.senderRole === 'SYSTEM';
            const isMe = msg.senderRole === activeRole;

            if (isSystem) {
              return (
                <div key={msg.id} className="text-center my-4">
                  <span className="inline-block bg-slate-200/90 text-slate-800 text-sm font-bold px-5 py-2.5 rounded-xl max-w-lg border border-slate-300 shadow-sm">
                    {msg.text}
                  </span>
                </div>
              );
            }

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
              >
                <div className="flex items-center gap-2 px-1 mb-1.5">
                  <span className="text-xs font-extrabold text-gray-700">
                    {msg.senderName}
                  </span>
                  <span className="text-[11px] font-bold text-gray-400">{msg.timestamp}</span>
                </div>
                <div
                  className={`px-5 py-3.5 rounded-2xl max-w-2xl text-base font-medium leading-relaxed shadow-sm ${
                    isMe
                      ? 'bg-green-700 text-white rounded-br-sm'
                      : 'bg-white text-gray-800 rounded-bl-sm border border-gray-200 shadow-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            );
          })}
        </div>
    
            {/* Quick Suggestion Chips */}
            <div className="px-6 py-3 bg-gray-50/80 backdrop-blur-md border-t border-gray-200 flex items-center gap-3 overflow-x-auto">
              <span className="text-xs font-extrabold text-gray-500 whitespace-nowrap uppercase tracking-wider">Quick Reply:</span>
              {activeRole === 'WHOLESALER' ? (
                <>
                  <button
                    onClick={() => handleQuickChip('Bhaiya 500 kg tamatar chahiye, ₹16.00/kg rate final karein?')}
                    className="bg-white hover:bg-blue-50 text-blue-800 text-sm font-bold px-4 py-2 rounded-full border border-blue-200 whitespace-nowrap shadow-sm transition-transform hover:scale-105"
                  >
                    Bhaiya 500 kg tamatar @ ₹16/kg?
                  </button>
                  <button
                    onClick={() => handleQuickChip('Let us use your local driver Santosh with 50/50 transport split.')}
                    className="bg-white hover:bg-blue-50 text-blue-800 text-sm font-bold px-4 py-2 rounded-full border border-blue-200 whitespace-nowrap shadow-sm transition-transform hover:scale-105"
                  >
                    Use local driver Santosh (Model 2)
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => handleQuickChip('Theek hai Amit ji, ₹16.20/kg final rate pahauncha deta hu.')}
                    className="bg-white hover:bg-green-50 text-green-800 text-sm font-bold px-4 py-2 rounded-full border border-green-200 whitespace-nowrap shadow-sm transition-transform hover:scale-105"
                  >
                    Theek hai ₹16.20/kg final rate
                  </button>
                  <button
                    onClick={() => handleQuickChip('Yes, Santosh bhaiya ka tempo abhi ready hai Nashik me.')}
                    className="bg-white hover:bg-green-50 text-green-800 text-sm font-bold px-4 py-2 rounded-full border border-green-200 whitespace-nowrap shadow-sm transition-transform hover:scale-105"
                  >
                    Santosh tempo is ready in Nashik
                  </button>
                </>
              )}
            </div>
    
            {/* Message Input Box */}
            <form onSubmit={handleSend} className="p-4 md:p-6 bg-white border-t border-gray-200 flex flex-wrap md:flex-nowrap items-center gap-3">
              <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-xl text-sm font-bold text-gray-600 border border-gray-200">
                <span>Replying as:</span>
                <select
                  value={activeRole}
                  onChange={() => {}}
                  disabled
                  className="bg-transparent font-extrabold text-green-800 outline-none cursor-not-allowed"
                >
                  <option value={activeRole}>{activeRole === 'FARMER' ? '🧑‍🌾 Ramesh Patel (Farmer)' : '🏢 Amit Agarwal (Wholesaler)'}</option>
                </select>
              </div>
              
              <input
                type="text"
                placeholder={`Type message to ${activeRole === 'FARMER' ? 'Amit Agarwal' : 'Ramesh Patel'}...`}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 w-full md:w-auto px-5 py-3.5 border border-gray-300 rounded-xl text-base font-medium outline-none focus:ring-2 focus:ring-green-600 shadow-inner"
              />

              <button
                type="submit"
                className="btn-pill-green px-8 py-3.5 text-base flex items-center justify-center gap-2 w-full md:w-auto"
              >
                <span>Send</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
