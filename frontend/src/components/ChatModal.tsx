import React, { useState } from 'react';
import type { ChatMessage } from '../types';
import { Send, Lock, Unlock, MessageSquare, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { useAppText } from '../locales/useAppText';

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
  const { L } = useAppText();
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
    onSendMessage(
      '🤝 DEAL CONFIRMED! Digital Escrow locked. Personal contact numbers and pickup address are now unlocked for both parties.',
      'SYSTEM'
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="w-full max-w-4xl h-[85vh] flex flex-col bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-fade-in-up">
        
        {/* Chat Header */}
        <div className="p-4 md:p-5 bg-white text-slate-900 flex items-center justify-between border-b border-slate-200">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#16532b] flex items-center justify-center text-xl shrink-0">
              🤝
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-base text-slate-900">{L('Live Negotiation Room #AG-ROOM-101')}</h3>
                <span className="bg-emerald-100 text-emerald-900 text-[10px] font-black px-2 py-0.5 rounded-full uppercase border border-emerald-300 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                  WebSocket Active
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Participants: <strong>Ramesh Patel</strong> (Farmer · Nashik) & <strong>Amit Agarwal</strong> (Wholesaler · Vashi APMC)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            title="Close Chat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Privacy Proxy Banner */}
        <div className={`p-3 px-6 text-xs font-bold flex flex-col sm:flex-row items-center justify-between gap-3 transition-colors border-b shadow-xs z-10 ${
          isUnlocked 
            ? 'bg-emerald-50 text-emerald-900 border-emerald-200' 
            : 'bg-amber-50 text-amber-900 border-amber-200'
        }`}>
          <div className="flex items-center gap-2">
            {isUnlocked ? <Unlock className="w-4 h-4 text-emerald-700" /> : <Lock className="w-4 h-4 text-amber-700" />}
            <span>
              {isUnlocked
                ? '✅ Contacts Unlocked: Farmer Ramesh (+91 98221 45892) & Wholesaler Amit (+91 91673 89210) — Escrow Locked.'
                : '🔒 Privacy Proxy Active: Contact numbers (+91 98XXX XXXXX) are masked until deal confirmation.'}
            </span>
          </div>
          {!isUnlocked && (
            <button
              onClick={handleUnlockDeal}
              className="bg-[#16532b] hover:bg-green-800 text-white px-3 py-1.5 rounded-xl font-black text-xs transition-colors shadow-xs whitespace-nowrap cursor-pointer flex items-center gap-1"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Confirm Deal & Unlock</span>
            </button>
          )}
        </div>

        {/* Message Feed */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-50/50">
          {messages.map((msg) => {
            const isSystem = msg.senderRole === 'SYSTEM';
            const isMe = msg.senderRole === activeRole;

            if (isSystem) {
              return (
                <div key={msg.id} className="text-center my-3">
                  <span className="inline-block bg-emerald-50 text-emerald-900 text-xs font-bold px-4 py-2 rounded-xl border border-emerald-200 shadow-xs max-w-xl">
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
                <div className="flex items-center gap-2 px-1 mb-1">
                  <span className="text-[11px] font-black text-slate-700">
                    {msg.senderName}
                  </span>
                  <span className="text-[10px] font-medium text-slate-400">{msg.timestamp}</span>
                </div>
                <div
                  className={`px-4 py-3 rounded-2xl max-w-lg text-sm font-medium leading-relaxed shadow-xs ${
                    isMe
                      ? 'bg-[#16532b] text-white rounded-br-sm'
                      : 'bg-white text-slate-800 rounded-bl-sm border border-slate-200 shadow-xs'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-5 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center gap-2.5 overflow-x-auto no-scrollbar">
          <span className="text-[11px] font-black text-slate-500 whitespace-nowrap uppercase tracking-wider">
            Quick Reply:
          </span>
          {activeRole === 'WHOLESALER' ? (
            <>
              <button
                onClick={() => handleQuickChip('Bhaiya 500 kg tamatar chahiye, ₹16.00/kg rate final karein?')}
                className="bg-white hover:bg-emerald-50 text-slate-800 text-xs font-bold px-3 py-1.5 rounded-full border border-slate-200 whitespace-nowrap shadow-2xs transition-all cursor-pointer"
              >
                Bhaiya 500 kg tamatar @ ₹16/kg?
              </button>
              <button
                onClick={() => handleQuickChip('Let us use your local driver Santosh with 50/50 transport split.')}
                className="bg-white hover:bg-emerald-50 text-slate-800 text-xs font-bold px-3 py-1.5 rounded-full border border-slate-200 whitespace-nowrap shadow-2xs transition-all cursor-pointer"
              >
                Book local driver Santosh (Village Tempo)
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => handleQuickChip('Theek hai Amit ji, ₹16.20/kg final rate pahauncha deta hu.')}
                className="bg-white hover:bg-emerald-50 text-[#16532b] text-xs font-bold px-3.5 py-1.5 rounded-full border border-emerald-300 whitespace-nowrap shadow-2xs transition-all cursor-pointer"
              >
                Theek hai ₹16.20/kg final rate
              </button>
              <button
                onClick={() => handleQuickChip('Yes, Santosh bhaiya ka tempo abhi ready hai Nashik me.')}
                className="bg-white hover:bg-emerald-50 text-[#16532b] text-xs font-bold px-3.5 py-1.5 rounded-full border border-emerald-300 whitespace-nowrap shadow-2xs transition-all cursor-pointer"
              >
                Santosh tempo is ready in Nashik
              </button>
            </>
          )}
        </div>

        {/* Message Input Box */}
        <form onSubmit={handleSend} className="p-4 bg-white border-t border-slate-200 flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 bg-slate-50 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-600 border border-slate-200 shrink-0">
            <span>Replying as:</span>
            <span className="font-black text-[#16532b]">
              {activeRole === 'FARMER' ? '🧑‍🌾 Ramesh Patel (Farmer)' : '🏢 Amit Agarwal (Wholesaler)'}
            </span>
          </div>
          
          <input
            type="text"
            placeholder={`Type message to ${activeRole === 'FARMER' ? 'Amit Agarwal' : 'Ramesh Patel'}...`}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 outline-none focus:ring-2 focus:ring-[#16532b] focus:border-[#16532b] bg-slate-50/50"
          />

          <button
            type="submit"
            className="bg-[#16532b] hover:bg-green-800 text-white px-5 py-2.5 rounded-xl text-xs font-black transition-all shadow-xs flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <span>Send</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>

      </div>
    </div>
  );
};
