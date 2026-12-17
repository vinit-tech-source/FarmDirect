import React, { useState } from 'react';
import type { ChatMessage } from '../types';
import { Send, Lock, Unlock, ArrowLeft, MessageSquare, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useAppText } from '../locales/useAppText';

interface ChatViewProps {
  messages: ChatMessage[];
  onSendMessage: (text: string, role: 'FARMER' | 'WHOLESALER' | 'SYSTEM') => void;
  activeRole?: 'FARMER' | 'WHOLESALER';
  onNavigateBack?: () => void;
}

export const ChatView: React.FC<ChatViewProps> = ({
  messages,
  onSendMessage,
  activeRole = 'FARMER',
  onNavigateBack
}) => {
  const { L } = useAppText();
  const [inputText, setInputText] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);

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
    <div className="space-y-4 animate-fade-in pb-12">
      
      {/* 1. Header Banner */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {onNavigateBack && (
            <button
              onClick={onNavigateBack}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
              title="Return to Dashboard"
            >
              <ArrowLeft className="w-5 h-5 text-[#16532b]" />
            </button>
          )}
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#16532b] flex items-center justify-center shrink-0 shadow-sm">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="text-xl font-black text-slate-900 tracking-tight">
                {L('Live Negotiation Room #AG-ROOM-101')}
              </h2>
              <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                WebSocket Active
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Direct Negotiation Channel: <strong>Ramesh Patel</strong> (Farmer · Nashik) ↔ <strong>Amit Agarwal</strong> (Wholesaler · Vashi APMC)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200">
          <ShieldCheck className="w-4 h-4 text-[#16532b]" />
          <span>FarmDirect Encrypted Escrow Room</span>
        </div>
      </div>

      {/* 2. Privacy Proxy & Escrow Banner */}
      <div className={`p-3.5 px-5 rounded-2xl text-xs font-bold flex flex-col sm:flex-row items-center justify-between gap-3 border shadow-xs transition-colors ${
        isUnlocked 
          ? 'bg-emerald-50 text-emerald-900 border-emerald-200' 
          : 'bg-amber-50 text-amber-900 border-amber-200'
      }`}>
        <div className="flex items-center gap-2.5">
          {isUnlocked ? (
            <Unlock className="w-4 h-4 text-emerald-700 shrink-0" />
          ) : (
            <Lock className="w-4 h-4 text-amber-700 shrink-0" />
          )}
          <span>
            {isUnlocked
              ? '✅ Contacts Unlocked: Farmer Ramesh (+91 98221 45892) & Wholesaler Amit (+91 91673 89210) — Escrow Locked.'
              : '🔒 Privacy Proxy Active: Personal contact numbers (+91 98XXX XXXXX) are securely masked until deal confirmation.'}
          </span>
        </div>

        {!isUnlocked && (
          <button
            onClick={handleUnlockDeal}
            className="bg-[#16532b] hover:bg-green-800 text-white px-3.5 py-1.5 rounded-xl font-black text-xs transition-all shadow-xs shrink-0 cursor-pointer flex items-center gap-1.5"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Confirm Deal & Unlock Contacts</span>
          </button>
        )}
      </div>

      {/* 3. Main Chat Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[520px]">
        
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
            Quick Counter / Reply:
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
                onClick={() => handleQuickChip('Let us use local driver Santosh with 50/50 transport split.')}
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
              <button
                onClick={() => handleQuickChip('Desi tomato Grade A freshness score is 96.5% certified.')}
                className="bg-white hover:bg-emerald-50 text-slate-800 text-xs font-bold px-3.5 py-1.5 rounded-full border border-slate-200 whitespace-nowrap shadow-2xs transition-all cursor-pointer"
              >
                Grade A freshness 96.5% certified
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
            placeholder={`Type message to ${activeRole === 'FARMER' ? 'Amit Agarwal (Wholesaler)' : 'Ramesh Patel (Farmer)'}...`}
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

