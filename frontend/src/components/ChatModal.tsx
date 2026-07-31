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
    <div className="modal-overlay">
      <div className="card max-w-2xl w-full flex flex-col h-[620px] bg-white overflow-hidden shadow-2xl">
        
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
        <div className={`p-3 px-4 text-xs font-bold flex items-center justify-between transition-colors ${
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

        {/* Message Feed */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/70">
          {messages.map((msg) => {
            const isSystem = msg.senderRole === 'SYSTEM';
            const isMe = msg.senderRole === activeRole;

            if (isSystem) {
              return (
                <div key={msg.id} className="text-center my-3">
                  <span className="inline-block bg-slate-200/90 text-slate-800 text-xs font-bold px-4 py-2 rounded-xl max-w-lg border border-slate-300 shadow-sm">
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
                <div className="flex items-center gap-1.5 px-1 mb-1">
                  <span className="text-[11px] font-extrabold text-gray-700">
                    {msg.senderName}
                  </span>
                  <span className="text-[10px] text-gray-400">{msg.timestamp}</span>
                </div>
                <div
                  className={`px-4 py-2.5 rounded-2xl max-w-md text-sm leading-relaxed shadow-sm ${
                    isMe
                      ? 'bg-green-700 text-white rounded-br-none'
                      : 'bg-white text-gray-800 rounded-bl-none border border-gray-200'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-4 py-2 bg-gray-100 border-t border-gray-200 flex items-center gap-2 overflow-x-auto">
          <span className="text-[11px] font-bold text-gray-500 whitespace-nowrap">Quick Reply:</span>
          {activeRole === 'WHOLESALER' ? (
            <>
              <button
                onClick={() => handleQuickChip('Bhaiya 500 kg tamatar chahiye, ₹16.00/kg rate final karein?')}
                className="bg-white hover:bg-blue-50 text-blue-800 text-xs font-bold px-3 py-1 rounded-full border border-blue-200 whitespace-nowrap shadow-sm"
              >
                Bhaiya 500 kg tamatar @ ₹16/kg?
              </button>
              <button
                onClick={() => handleQuickChip('Let us use your local driver Santosh with 50/50 transport split.')}
                className="bg-white hover:bg-blue-50 text-blue-800 text-xs font-bold px-3 py-1 rounded-full border border-blue-200 whitespace-nowrap shadow-sm"
              >
                Use local driver Santosh (Model 2)
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => handleQuickChip('Theek hai Amit ji, ₹16.20/kg final rate pahauncha deta hu.')}
                className="bg-white hover:bg-green-50 text-green-800 text-xs font-bold px-3 py-1 rounded-full border border-green-200 whitespace-nowrap shadow-sm"
              >
                Theek hai ₹16.20/kg final rate
              </button>
              <button
                onClick={() => handleQuickChip('Yes, Santosh bhaiya ka tempo abhi ready hai Nashik me.')}
                className="bg-white hover:bg-green-50 text-green-800 text-xs font-bold px-3 py-1 rounded-full border border-green-200 whitespace-nowrap shadow-sm"
              >
                Santosh tempo is ready in Nashik
              </button>
            </>
          )}
        </div>

        {/* Message Input Box */}
        <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-200 flex items-center gap-2">
          <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-xl text-xs font-bold text-gray-600">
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
            className="flex-1 px-4 py-2.5 border border-gray-300 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-green-600"
          />

          <button
            type="submit"
            className="btn-primary px-5 py-2.5 rounded-xl shadow-md text-sm flex items-center gap-1.5"
          >
            <span>Send</span>
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
