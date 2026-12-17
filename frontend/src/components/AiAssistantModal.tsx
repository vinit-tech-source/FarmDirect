import React, { useState, useRef, useEffect } from 'react';
import {
  Bot, X, Send, Camera, Sparkles, CheckCircle2,
  Database, Zap, Trash2, ArrowRight, Loader2, ShieldCheck
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { api } from '../api';

export interface AssistantActionPayload {
  action_type: string;
  title: string;
  summary: string;
  params: Record<string, any>;
}

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  role?: 'FARMER' | 'WHOLESALER' | 'LOGISTICS';
  userPhone?: string;
  userName?: string;
  onNavigateTab?: (tab: string) => void;
  onOpenCropAdvisor?: () => void;
  onActionExecuted?: (result: any) => void;
}

type Message = {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  imagePreview?: string;
  level_used?: string;
  highlights?: string[];
  action?: AssistantActionPayload | null;
  actionExecuted?: boolean;
  actionResultText?: string;
};

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({
  isOpen,
  onClose,
  role = 'FARMER',
  userPhone = '',
  userName = '',
  onNavigateTab,
  onOpenCropAdvisor,
  onActionExecuted,
}) => {
  const { i18n } = useTranslation();
  const activeLang = (i18n.language || 'en').slice(0, 2);

  const getInitialGreeting = (lang: string): string => {
    if (role === 'LOGISTICS') {
      if (lang === 'mr') return 'नमस्कार! 🚚 मी तुमचा ट्रान्सपोर्ट सहाय्यक आहे. मी तुमची ड्युटी स्थिती, उपलब्ध लोड्स आणि मार्गांची थेट माहिती देऊ शकतो व ड्युटी स्थिती बदलू शकतो.';
      if (lang === 'hi') return 'नमस्ते! 🚚 मैं आपका ट्रांसपोर्ट सहायक हूँ। मैं आपकी ड्यूटी स्थिति, उपलब्ध लोड और मार्ग की लाइव जानकारी दे सकता हूँ और ड्यूटी स्टेटस अपडेट कर सकता हूँ।';
      return 'Namaste! 🚚 I am your Fleet Assistant. I can check your live duty status, matching farm-gate loads, corridor weather, or update your duty status directly.';
    }
    if (role === 'WHOLESALER') {
      if (lang === 'mr') return 'नमस्कार! 🏢 मी तुमचा घाऊक सहाय्यक आहे. मी थेट बाजारभाव, ताज्या पिकांची यादी तपासू शकतो आणि तुमच्यासाठी खरेदी प्रस्ताव पाठवू शकतो.';
      if (lang === 'hi') return 'नमस्ते! 🏢 मैं आपका थोक सहायक हूँ। मैं लाइव मंडी भाव, उपलब्ध ग्रेड A फसलें जांच सकता हूँ और आपके लिए खरीद प्रस्ताव भेज सकता हूँ।';
      return 'Namaste! 🏢 I am your Wholesaler Assistant. I can check live crop lots, APMC mandi rates, or prepare and submit verified buy offers for you.';
    }
    if (lang === 'mr') return 'रामराम! 🌾 मी तुमचा शेतकरी सहाय्यक आहे. मी तुमचे पीक लॉट, थेट बाजारभाव, हवामान, फोटो तपासणी आणि नवीन पीक नोंदणी करू शकतो.';
    if (lang === 'hi') return 'नमस्कार! 🌾 मैं आपका किसान सहायक हूँ। मैं आपके लाइव फसल लॉट, मंडी भाव, मौसम, फसल/पत्ती फोटो जांच और नई फसल सूची बनाने में मदद कर सकता हूँ।';
    return 'Namaskar! 🌾 I am your FarmDirect Assistant. I can check your live crop lots and buyer offers, analyze crop/leaf photos, check mandi rates, and draft new listings for you.';
  };

  const [messages, setMessages] = useState<Message[]>([
    { id: 'greeting', sender: 'bot', text: getInitialGreeting(activeLang), level_used: 'L1_GENERAL' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [executingId, setExecutingId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const effectivePhone =
    userPhone || (role === 'LOGISTICS' ? '+91 94220 81234' : role === 'WHOLESALER' ? '+91 91673 89210' : '+91 98221 45892');

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    (async () => {
      try {
        const hist = await api.getAssistantHistory(role, effectivePhone);
        if (!active) return;
        if (Array.isArray(hist) && hist.length > 0) {
          setMessages(
            hist.map((m: any) => ({
              id: String(m.id),
              sender: m.sender,
              text: m.text,
              level_used: m.level_used,
              highlights: m.highlights,
              action: m.action,
            }))
          );
        } else {
          setMessages([{ id: 'greeting', sender: 'bot', text: getInitialGreeting(activeLang), level_used: 'L1_GENERAL' }]);
        }
      } catch {
        setMessages([{ id: 'greeting', sender: 'bot', text: getInitialGreeting(activeLang), level_used: 'L1_GENERAL' }]);
      }
    })();
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, role, effectivePhone]);

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    setMessages((prev) => [
      ...prev,
      { id: `sys_${Date.now()}`, sender: 'bot', text: getInitialGreeting(lang), level_used: 'L1_GENERAL' }
    ]);
  };

  if (!isOpen) return null;

  const sendMessageToBackend = async (textToSend: string, file?: File | null) => {
    if (!textToSend.trim() && !file) return;
    const preview = file ? URL.createObjectURL(file) : undefined;
    const userMsg: Message = {
      id: `u_${Date.now()}`,
      sender: 'user',
      text: textToSend.trim() || (activeLang === 'mr' ? 'फोटो अपलोड केला' : activeLang === 'hi' ? 'फोटो अपलोड किया' : 'Uploaded photo for AI inspection'),
      imagePreview: preview,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    try {
      const res = await api.assistantChat({
        role,
        userPhone: effectivePhone,
        userName,
        message: textToSend.trim(),
        language: activeLang,
        file,
      });
      setMessages((prev) => [
        ...prev,
        {
          id: `b_${Date.now()}`,
          sender: 'bot',
          text: res.reply,
          level_used: res.level_used,
          highlights: res.highlights || [],
          action: res.action || null,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          sender: 'bot',
          text:
            activeLang === 'mr'
              ? 'सर्व्हरशी संपर्क होऊ शकला नाही. कृपया पुन्हा प्रयत्न करा.'
              : activeLang === 'hi'
              ? 'सर्वर से संपर्क नहीं हो पाया। कृपया पुनः प्रयास करें।'
              : 'Could not reach the backend assistant service. Please check your connection and try again.',
          level_used: 'L1_GENERAL',
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleConfirmAction = async (msgId: string, action: AssistantActionPayload) => {
    if (action.action_type === 'OPEN_PORTAL_TAB') {
      const tab = action.params?.tab;
      if (tab === 'CROP_ADVISOR' && onOpenCropAdvisor) {
        onOpenCropAdvisor();
        return;
      }
      if (onNavigateTab && tab) {
        onNavigateTab(tab);
        onClose();
        return;
      }
    }

    setExecutingId(msgId);
    try {
      const res = await api.assistantExecuteAction({
        role,
        user_phone: effectivePhone,
        user_name: userName,
        action_type: action.action_type,
        params: action.params,
        language: activeLang,
      });
      setMessages((prev) =>
        prev.map((m) =>
          m.id === msgId
            ? { ...m, actionExecuted: true, actionResultText: res.message }
            : m
        )
      );
      if (onActionExecuted) onActionExecuted(res);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: `aerr_${Date.now()}`,
          sender: 'bot',
          text: err?.response?.data?.detail || 'Action authorization failed.',
          level_used: 'L3_ACTION',
        },
      ]);
    } finally {
      setExecutingId(null);
    }
  };

  const handleClearHistory = async () => {
    try {
      await api.clearAssistantHistory(role, effectivePhone);
    } catch {
      // ignore
    }
    setMessages([{ id: 'greeting', sender: 'bot', text: getInitialGreeting(activeLang), level_used: 'L1_GENERAL' }]);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessageToBackend(inputText);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    sendMessageToBackend(inputText || 'Inspect this crop/leaf image', file);
    e.target.value = '';
  };

  const getLevelBadge = (level?: string) => {
    switch (level) {
      case 'L2_DATABASE':
        return { label: 'Live Account Data', cls: 'bg-blue-50 text-blue-700 border-blue-200' };
      case 'L3_ACTION':
        return { label: 'Quick Action', cls: 'bg-amber-50 text-amber-800 border-amber-200' };
      case 'VISION':
        return { label: 'Crop Vision Scan', cls: 'bg-purple-50 text-purple-700 border-purple-200' };
      default:
        return { label: 'Agri Advisor', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
    }
  };

  const getChips = (): { label: string; prompt: string }[] => {
    if (role === 'LOGISTICS') {
      if (activeLang === 'mr') {
        return [
          { label: '🚚 माझी ड्युटी स्थिती', prompt: 'माझी सध्याची ड्युटी स्थिती आणि उपलब्ध लोड्स दाखवा' },
          { label: '📍 मुंबई हवामान', prompt: 'मुंबई वाशी हवामान आणि वाहतूक सल्ला सांगा' },
          { label: '✅ ड्युटी ऑन करा', prompt: 'माझी ड्युटी AVAILABLE करा' },
        ];
      }
      if (activeLang === 'hi') {
        return [
          { label: '🚚 मेरी ड्यूटी स्थिति', prompt: 'मेरी वर्तमान ड्यूटी स्थिति और उपलब्ध लोड दिखाएं' },
          { label: '📍 मुंबई मौसम', prompt: 'मुंबई वाशी मौसम और परिवहन सलाह बताएं' },
          { label: '✅ ड्यूटी उपलब्ध करें', prompt: 'मेरी ड्यूटी AVAILABLE करें' },
        ];
      }
      return [
        { label: '🚚 Duty & Loads', prompt: 'Show my current duty status and available harvest loads' },
        { label: '📍 Coastal Weather', prompt: 'Check Mumbai Vashi weather advisory for transit' },
        { label: '✅ Set Duty Available', prompt: 'Update my duty status to AVAILABLE' },
      ];
    }

    if (role === 'WHOLESALER') {
      if (activeLang === 'mr') {
        return [
          { label: '🍅 उपलब्ध ताजा माल', prompt: 'डेटाबेसमध्ये उपलब्ध ताजी पिके दाखवा' },
          { label: '📊 आजचे मंडी भाव', prompt: 'आजचे थेट बाजारभाव सांगा' },
          { label: '🤝 खरेदी प्रस्ताव पाठवा', prompt: '300 kg टोमॅटो खरेदी प्रस्ताव पाठवा' },
        ];
      }
      if (activeLang === 'hi') {
        return [
          { label: '🍅 उपलब्ध ताज़ा स्टॉक', prompt: 'डेटाबेस में उपलब्ध ताज़ी फसलें दिखाएं' },
          { label: '📊 आज के मंडी भाव', prompt: 'आज के लाइव मंडी भाव बताएं' },
          { label: '🤝 खरीद प्रस्ताव भेजें', prompt: '300 kg टमाटर का खरीद प्रस्ताव भेजें' },
        ];
      }
      return [
        { label: '🍅 Available Lots', prompt: 'Show active verified crop lots from database' },
        { label: '📊 Mandi Rates', prompt: 'What are today live APMC mandi prices?' },
        { label: '🤝 Send Buy Offer', prompt: 'Send a buy offer for 300 kg Tomatoes' },
      ];
    }

    if (activeLang === 'mr') {
      return [
        { label: '🌾 माझे पीक लॉट्स', prompt: 'माझ्या सध्याच्या पीक नोंदी आणि खरेदी प्रस्ताव दाखवा' },
        { label: '📊 आजचे बाजारभाव', prompt: 'आजचे थेट APMC बाजारभाव सांगा' },
        { label: '⛅ नाशिक हवामान', prompt: 'नाशिक आजचे हवामान आणि तोडणी सल्ला सांगा' },
        { label: '➕ नवीन पीक नोंदवा', prompt: '500 kg टोमॅटो @ ₹18 विक्रीसाठी नोंदवा' },
      ];
    }
    if (activeLang === 'hi') {
      return [
        { label: '🌾 मेरे फसल लॉट', prompt: 'मेरे लाइव फसल लॉट और खरीदार प्रस्ताव दिखाएं' },
        { label: '📊 आज के मंडी भाव', prompt: 'आज के लाइव मंडी भाव बताएं' },
        { label: '⛅ नासिक मौसम', prompt: 'नासिक आज का मौसम और कटाई सलाह बताएं' },
        { label: '➕ नई फसल सूची बनाएं', prompt: '500 kg टमाटर @ ₹18 बेचने के लिए सूची बनाएं' },
      ];
    }
    return [
      { label: '🌾 My Crops & Bids', prompt: 'Show my active crop listings and buyer offers' },
      { label: '📊 Live Mandi Rates', prompt: 'What are live Agmarknet prices today?' },
      { label: '⛅ Nashik Weather', prompt: 'Check Nashik weather and harvest advisory' },
      { label: '➕ Create Listing', prompt: 'List 500 kg Tomatoes @ ₹18 for sale' },
    ];
  };

  const roleHeaderColor =
    role === 'LOGISTICS'
      ? 'from-slate-900 via-blue-900 to-indigo-900'
      : role === 'WHOLESALER'
      ? 'from-[#c2410c] via-[#ea580c] to-[#f97316]'
      : 'from-[#16532b] via-[#1d6a38] to-[#1e7a3f]';

  const roleBadgeLabel =
    role === 'LOGISTICS' ? 'Transporter Scope' : role === 'WHOLESALER' ? 'Wholesaler Scope' : 'Farmer Scope';

  return (
    <div className="fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] sm:w-[410px] h-[610px] max-h-[86vh] flex flex-col animate-fade-in">
      <div className="bg-white rounded-3xl w-full h-full shadow-[0_20px_50px_rgba(0,0,0,0.22)] flex flex-col overflow-hidden border border-slate-200">
        {/* Header */}
        <div className={`bg-gradient-to-r ${roleHeaderColor} p-3.5 flex items-center justify-between text-white shrink-0`}>
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center border border-white/30 backdrop-blur-sm relative shrink-0">
              <Bot className="w-5 h-5 text-white" />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-slate-900 rounded-full" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h3 className="font-extrabold text-sm truncate">FarmDirect Assistant</h3>
                <span className="text-[9px] font-bold bg-white/20 px-1.5 py-0.5 rounded-full border border-white/20 inline-flex items-center gap-1">
                  <ShieldCheck className="w-2.5 h-2.5" />
                  {roleBadgeLabel}
                </span>
              </div>
              <p className="text-[10px] text-white/80 font-medium truncate">
                Live Market Data • Photo Inspection • Quick Actions
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <div className="bg-black/20 rounded-lg p-0.5 flex items-center border border-white/15">
              {(['mr', 'hi', 'en'] as const).map((lng) => (
                <button
                  key={lng}
                  type="button"
                  onClick={() => changeLanguage(lng)}
                  className={`px-1.5 py-0.5 rounded text-[10px] font-extrabold uppercase cursor-pointer ${
                    activeLang === lng ? 'bg-white text-slate-900 shadow-xs' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {lng === 'mr' ? 'म' : lng === 'hi' ? 'हि' : 'EN'}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={handleClearHistory}
              title="Clear Chat History"
              className="text-white/80 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-slate-50 text-slate-700 text-[11px] py-2 px-4 flex items-center justify-between font-semibold border-b border-slate-200 shrink-0">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>
              {activeLang === 'mr'
                ? 'थेट माहिती • फोटो तपासणी • झटपट कृती'
                : activeLang === 'hi'
                ? 'लाइव जानकारी • फोटो जांच • त्वरित कार्य'
                : 'Live Data • Crop Photo Check • Instant Actions'}
            </span>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-gray-50/70">
          {messages.map((msg) => {
            const badge = msg.sender === 'bot' ? getLevelBadge(msg.level_used) : null;
            return (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-3 shadow-xs text-xs leading-relaxed space-y-2 ${
                    msg.sender === 'user'
                      ? 'bg-[#16532b] text-white rounded-tr-sm font-medium'
                      : 'bg-white border border-gray-200 text-gray-800 rounded-tl-sm'
                  }`}
                >
                  {badge && (
                    <div className="flex items-center justify-between gap-2 pb-1 border-b border-gray-100">
                      <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border inline-flex items-center gap-1 ${badge.cls}`}>
                        {msg.level_used === 'L2_DATABASE' ? <Database className="w-2.5 h-2.5" /> : <Zap className="w-2.5 h-2.5" />}
                        {badge.label}
                      </span>
                    </div>
                  )}

                  {msg.imagePreview && (
                    <img
                      src={msg.imagePreview}
                      alt="Uploaded sample"
                      className="w-44 h-44 object-cover rounded-xl border border-white/30 shadow-xs"
                    />
                  )}

                  <p className="whitespace-pre-line">{msg.text}</p>

                  {msg.highlights && msg.highlights.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {msg.highlights.map((h, i) => (
                        <span key={i} className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md border border-slate-200">
                          {h}
                        </span>
                      ))}
                    </div>
                  )}

                  {msg.action && (
                    <div className="mt-2 p-2.5 rounded-xl bg-amber-50 border border-amber-200 space-y-2">
                      <div className="font-black text-amber-950 text-[11px]">{msg.action.title}</div>
                      <div className="text-[11px] text-amber-800 font-semibold">{msg.action.summary}</div>
                      {msg.actionExecuted ? (
                        <div className="flex items-center gap-1.5 text-emerald-700 font-extrabold text-[11px]">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{msg.actionResultText || 'Executed in Supabase!'}</span>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={executingId === msg.id}
                          onClick={() => handleConfirmAction(msg.id, msg.action!)}
                          className="w-full py-2 px-3 rounded-lg bg-[#16532b] hover:bg-green-800 text-white font-black text-[11px] flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                        >
                          {executingId === msg.id ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <ArrowRight className="w-3.5 h-3.5" />
                          )}
                          <span>
                            {activeLang === 'mr' ? 'पुष्टी करा आणि कार्यान्वित करा' : activeLang === 'hi' ? 'पुष्टि करें और लागू करें' : 'Confirm & Execute'}
                          </span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-4 py-2.5 shadow-xs flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }} />
                <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggestion Chips */}
        <div className="px-3 py-2 flex gap-1.5 overflow-x-auto shrink-0 no-scrollbar border-t border-gray-100 bg-white">
          {getChips().map((chip, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => sendMessageToBackend(chip.prompt)}
              className="whitespace-nowrap text-[11px] font-bold bg-slate-50 text-slate-800 hover:bg-emerald-50 hover:text-[#16532b] px-3 py-1.5 rounded-full border border-slate-200 transition-colors cursor-pointer"
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-200 flex items-center gap-2 shrink-0">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            accept="image/*"
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer shrink-0"
            title="Upload crop or leaf photo for live analysis"
          >
            <Camera className="w-5 h-5" />
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={
              activeLang === 'mr'
                ? 'तुमचा प्रश्न किंवा कृती येथे लिहा...'
                : activeLang === 'hi'
                ? 'अपना प्रश्न या अनुरोध यहाँ लिखें...'
                : 'Ask about live data, weather, rates, or an action...'
            }
            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-medium text-slate-900 focus:outline-none focus:border-[#16532b]"
          />

          <button
            type="submit"
            disabled={!inputText.trim() || isTyping}
            className="p-2.5 rounded-xl bg-[#16532b] hover:bg-green-800 text-white disabled:opacity-50 transition-colors cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
