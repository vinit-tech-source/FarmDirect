import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Camera, Info, Globe, Sparkles, CloudSun, Sprout, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  role?: 'FARMER' | 'WHOLESALER';
  onOpenCropAdvisor?: () => void;
}

type Message = {
  id: string;
  sender: 'bot' | 'user';
  text: React.ReactNode;
  isImage?: boolean;
};

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({ 
  isOpen, 
  onClose, 
  role = 'FARMER',
  onOpenCropAdvisor
}) => {
  const { t, i18n } = useTranslation();
  const activeLang = i18n.language || 'en';

  const getInitialGreeting = (lang: string) => {
    if (role === 'WHOLESALER') {
      if (lang === 'mr') return 'नमस्कार अमित! 🏢 मी तुमचा घाऊक सहाय्यक आहे. मी बाजारभाव, वाहतूक मार्ग आणि फळे-भाज्यांच्या ताजेपणाचे विश्लेषण करू शकतो.';
      if (lang === 'hi') return 'नमस्ते अमित! 🏢 मैं आपका थोक सहायक हूँ। मैं बाज़ार के रुझान, परिवहन रूट और फसल की ताजगी के स्कोर का विश्लेषण करने में मदद कर सकता हूँ।';
      return 'Namaste Amit! 🏢 I am your Wholesaler Assistant. I can help you analyze market trends, find the best logistics routes, or check the freshness scores of arriving crops.';
    } else {
      if (lang === 'mr') return 'रामराम रमेशजी! 🌾 मी तुमचा ॲग्रीकनेक्ट एआय सहाय्यक आहे. मी आजचे थेट बाजारभाव, हवामान सल्ला, खत शिफारस आणि रोगाचे निदान करण्यात मदत करू शकतो.';
      if (lang === 'hi') return 'राम-राम रमेशजी! 🌾 मैं आपका एग्रीकनेक्ट एआई सहायक हूँ। मैं आपको आज के लाइव मंडी भाव, मौसम की सलाह, रोग निदान और फसल सुझाव में मदद कर सकता हूँ।';
      return 'Namaskar Ramesh! 🌾 I am your AgriConnect Assistant. I can help you check live Mandi rates, weather impacts, diagnose crop diseases from photos, or recommend best crops.';
    }
  };

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg_1',
      sender: 'bot',
      text: getInitialGreeting(activeLang)
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    setMessages(prev => [
      ...prev,
      {
        id: `sys_${Date.now()}`,
        sender: 'bot',
        text: getInitialGreeting(lang)
      }
    ]);
  };

  if (!isOpen) return null;

  const simulateBotResponse = (userText: string) => {
    setIsTyping(true);
    
    setTimeout(() => {
      const lowerText = userText.toLowerCase();
      let botResponse: React.ReactNode = "";

      if (role === 'FARMER') {
        // 1. Weather / Climate queries
        if (lowerText.includes('weather') || lowerText.includes('हवामान') || lowerText.includes('मौसम') || lowerText.includes('rain') || lowerText.includes('पाऊस') || lowerText.includes('बारिश')) {
          if (activeLang === 'mr') {
            botResponse = (
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-emerald-800 font-bold border-b border-emerald-100 pb-1">
                  <CloudSun className="w-4 h-4 text-emerald-600" />
                  नाशिक आजचे हवामान सल्ला:
                </div>
                <p>तापमान <strong>२९°C</strong>, आर्द्रता <strong>६२%</strong> आहे. हवामान अंशतः ढगाळ आहे.</p>
                <div className="bg-emerald-50 p-2.5 rounded-lg border border-emerald-200 text-xs text-emerald-900 mt-1">
                  💡 <strong>तोडणी सल्ला:</strong> टोमॅटो आणि पालेभाज्यांची तोडणी सकाळी १०:३० पूर्वी करा, ज्यामुळे वाहतुकीत उष्णतेमुळे प्रतवारी (F₀) घसरणार नाही. शुक्रवारी ६५% पावसाची शक्यता आहे.
                </div>
              </div>
            );
          } else if (activeLang === 'hi') {
            botResponse = (
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-emerald-800 font-bold border-b border-emerald-100 pb-1">
                  <CloudSun className="w-4 h-4 text-emerald-600" />
                  नासिक आज का मौसम पूर्वानुमान:
                </div>
                <p>तापमान <strong>29°C</strong>, आर्द्रता <strong>62%</strong> है। मौसम आंशिक रूप से बादल छाए रहने का है।</p>
                <div className="bg-emerald-50 p-2.5 rounded-lg border border-emerald-200 text-xs text-emerald-900 mt-1">
                  💡 <strong>कटाई सुझाव:</strong> टमाटर की तुड़ाई सुबह 10:30 बजे से पहले कर लें ताकि मुंबई/वाशी परिवहन के दौरान तापमान से खराबी न हो। शुक्रवार को बारिश का अलर्ट है।
                </div>
              </div>
            );
          } else {
            botResponse = (
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-emerald-800 font-bold border-b border-emerald-100 pb-1">
                  <CloudSun className="w-4 h-4 text-emerald-600" />
                  Nashik Weather Advisory:
                </div>
                <p>Current: <strong>29°C</strong>, Humidity <strong>62%</strong>, Partly Cloudy.</p>
                <div className="bg-emerald-50 p-2.5 rounded-lg border border-emerald-200 text-xs text-emerald-900 mt-1">
                  💡 <strong>Harvest Tip:</strong> Complete tomato harvesting before 10:30 AM to prevent thermal shock in transit. Rain risk increases to 65% by Friday.
                </div>
              </div>
            );
          }
        } 
        // 2. Crop Recommendation queries
        else if (lowerText.includes('crop') || lowerText.includes('recommend') || lowerText.includes('पीक') || lowerText.includes('फसल') || lowerText.includes('kharif') || lowerText.includes('खरीप') || lowerText.includes('खरीफ')) {
          if (activeLang === 'mr') {
            botResponse = (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#16532b] font-bold border-b border-green-100 pb-1">
                  <Sprout className="w-4 h-4 text-[#16532b]" />
                  खरीप हंगामासाठी शिफारस:
                </div>
                <p>काळी कसदार जमीन आणि ठिबक सिंचनासाठी <strong>हायब्रिड देशी टोमॅटो (अभिनव)</strong> आणि <strong>लाल कांदा (N-53)</strong> हे सर्वोत्तम आहेत.</p>
                <div className="bg-green-50 p-2.5 rounded-lg border border-green-200 text-xs text-green-900">
                  💰 <strong>अपेक्षित नफा:</strong> ₹१,४५,०००/एकर (थेट फार्मडायरेक्टवर १५% जादा दर)<br/>
                  🌿 <strong>बांधावर पीक:</strong> झेंडूची झाडे लावा, ज्यामुळे कीटकांचा प्रादुर्भाव रोखला जातो.
                </div>
                {onOpenCropAdvisor && (
                  <button 
                    onClick={onOpenCropAdvisor}
                    className="mt-1 w-full py-1.5 px-3 bg-[#16532b] text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 hover:bg-green-800 transition-colors"
                  >
                    <span>एआय पीक सल्लागार टूल उघडा</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          } else if (activeLang === 'hi') {
            botResponse = (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#16532b] font-bold border-b border-green-100 pb-1">
                  <Sprout className="w-4 h-4 text-[#16532b]" />
                  खरीफ मौसम के लिए सर्वोत्तम फसल सुझाव:
                </div>
                <p>काली मिट्टी और ड्रिप सिंचाई के लिए <strong>हाइब्रिड देसी टमाटर</strong> और <strong>नासिक लाल प्याज</strong> सबसे अधिक लाभदायक हैं।</p>
                <div className="bg-green-50 p-2.5 rounded-lg border border-green-200 text-xs text-green-900">
                  💰 <strong>अनुमानित लाभ:</strong> ₹1,45,000 प्रति एकड़ (मंडी से 12% अधिक शुद्ध आय)<br/>
                  🌿 <strong>मेड़/बाउंड्री पर:</strong> गेंदा (Marigold) लगाएं जो कीटों को आकर्षित करके फसल की रक्षा करता है।
                </div>
                {onOpenCropAdvisor && (
                  <button 
                    onClick={onOpenCropAdvisor}
                    className="mt-1 w-full py-1.5 px-3 bg-[#16532b] text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 hover:bg-green-800 transition-colors"
                  >
                    <span>एआई फसल सलाहकार टूल खोलें</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          } else {
            botResponse = (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#16532b] font-bold border-b border-green-100 pb-1">
                  <Sprout className="w-4 h-4 text-[#16532b]" />
                  Kharif Crop Recommendations:
                </div>
                <p>For Black Cotton soil with Drip irrigation, top matches are <strong>Hybrid Desi Tomatoes (Abhinav)</strong> and <strong>Nashik Red Onions (N-53)</strong>.</p>
                <div className="bg-green-50 p-2.5 rounded-lg border border-green-200 text-xs text-green-900">
                  💰 <strong>Projected Net Profit:</strong> ₹1,45,000/acre via FarmDirect direct wholesale.<br/>
                  🌿 <strong>Boundary Companion:</strong> Plant African Marigolds on perimeter to trap pests.
                </div>
                {onOpenCropAdvisor && (
                  <button 
                    onClick={onOpenCropAdvisor}
                    className="mt-1 w-full py-1.5 px-3 bg-[#16532b] text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 hover:bg-green-800 transition-colors"
                  >
                    <span>Launch AI Crop Recommendation Engine</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          }
        }
        // 3. Rate / Price queries
        else if (lowerText.includes('rate') || lowerText.includes('price') || lowerText.includes('tomato') || lowerText.includes('भाव') || lowerText.includes('दाम') || lowerText.includes('कांदा') || lowerText.includes('प्याज')) {
          if (activeLang === 'mr') {
            botResponse = (
              <div>
                <strong>थेट ॲगमार्कनेट बाजारभाव:</strong> नाशिक एपीएमसीमध्ये आज देशी टोमॅटो <strong>₹१५ - ₹१७/किलो</strong> दराने विकले जात आहेत.<br/><br/>
                💡 <em>फायदा: फार्मडायरेक्टवर वाशी एपीएमसीचे अमित अग्रवाल ₹१८.००/किलो दराने ५०० किलोची थेट खरेदी करण्यास तयार आहेत! मध्यस्थांची दलाली शून्य!</em>
              </div>
            );
          } else if (activeLang === 'hi') {
            botResponse = (
              <div>
                <strong>लाइव एगमार्कनेट मंडी भाव:</strong> नासिक एपीएमसी में आज टमाटर <strong>₹15 - ₹17/किग्रा</strong> पर बिक रहा है।<br/><br/>
                💡 <em>फायदा: फार्मडायरेक्ट पर मुंबई के थोक व्यापारी अमित अग्रवाल ₹18.00/किग्रा पर तुरंत आर्डर देने को तैयार हैं! बिचौलियों की कोई कमीशन नहीं।</em>
              </div>
            );
          } else {
            botResponse = (
              <div>
                <strong>Live Agmarknet Data:</strong> Desi Tomatoes in Nashik APMC are trading between ₹15-₹17/kg today.<br/><br/>
                💡 <em>Tip: On FarmDirect, Wholesaler Amit Agarwal is currently bidding up to ₹18.00/kg! You should list your crop now with zero commission.</em>
              </div>
            );
          }
        }
        // 4. Disease queries
        else if (lowerText.includes('disease') || lowerText.includes('sick') || lowerText.includes('blight') || lowerText.includes('रोग') || lowerText.includes('किड') || lowerText.includes('बीमारी')) {
          if (activeLang === 'mr') {
            botResponse = "कृपया खालील कॅमेरा चिन्हावर क्लिक करून बाधित पानाचा किंवा फळाचा स्पष्ट फोटो अपलोड करा. आमचे एआय मॉडेल त्वरित रोगाचे निदान करून औषधाची शिफारस करेल.";
          } else if (activeLang === 'hi') {
            botResponse = "कृपया नीचे कैमरा बटन दबाकर प्रभावित पत्ती या फल की तस्वीर अपलोड करें। हमारा एआई मॉडल तुरंत रोग की पहचान कर दवा का सुझाव देगा।";
          } else {
            botResponse = "Please upload a clear photo of the affected leaf or fruit using the camera button below, and our edge AI model will diagnose the pathogen instantly.";
          }
        }
        // Default Farmer response
        else {
          if (activeLang === 'mr') {
            botResponse = "मी नाशिक मंडीचे थेट भाव, आजचा हवामान प्रभाव किंवा पानांच्या रोगाचे निदान करू शकतो. कृपया वरील त्वरित पर्याय निवडा!";
          } else if (activeLang === 'hi') {
            botResponse = "मैं आपको नासिक के मंडी भाव, मौसम की जानकारी या फसल रोग निदान में मदद कर सकता हूँ। कृपया ऊपर दिए गए सुझाव विकल्पों पर क्लिक करें!";
          } else {
            botResponse = "I can help you check live Mandi rates, analyze weather impacts on your harvest, or diagnose crop diseases. Feel free to try the quick suggestions above!";
          }
        }
      } else {
        // Wholesaler responses
        if (lowerText.includes('trend') || lowerText.includes('price') || lowerText.includes('analyze')) {
          botResponse = (
            <div>
              <strong>Price Trend Alert:</strong> Tomato prices in Mumbai are expected to rise by 12% next week due to heavy rains in Nashik.<br/><br/>
              💡 <em>Tip: Lock in direct orders with Nashik farmers now to secure the best margins!</em>
            </div>
          );
        } else {
          botResponse = (
            <div>
              Your shipment from <strong>Farmer Ramesh</strong> is currently in transit.<br/><br/>
              📍 <strong>Status:</strong> Crossed Thane Toll Plaza<br/>
              🕒 <strong>Estimated Arrival:</strong> 4:30 PM today<br/>
              🟢 <strong>Freshness Score:</strong> Maintained at 94%
            </div>
          );
        }
      }

      setMessages(prev => [...prev, { id: `msg_${Date.now()}`, sender: 'bot', text: botResponse }]);
      setIsTyping(false);
    }, 1200);
  };

  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg = inputText.trim();
    setMessages(prev => [...prev, { id: `msg_${Date.now()}`, sender: 'user', text: userMsg }]);
    setInputText('');
    simulateBotResponse(userMsg);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setMessages(prev => [...prev, { id: `msg_${Date.now()}`, sender: 'user', text: suggestion }]);
    simulateBotResponse(suggestion);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    setMessages(prev => [...prev, { 
      id: `img_${Date.now()}`, 
      sender: 'user', 
      text: <img src={imageUrl} alt="Uploaded crop" className="w-48 h-48 object-cover rounded-xl shadow-md border-2 border-emerald-500" />,
      isImage: true
    }]);

    setIsTyping(true);

    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: `msg_${Date.now()}`,
        sender: 'bot',
        text: (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-rose-700 font-black border-b border-rose-100 pb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"></span>
              {activeLang === 'mr' ? 'रोग निदान: अर्ली ब्लाइट (करपा रोग)' : activeLang === 'hi' ? 'रोग पहचान: अगेती झुलसा (Early Blight)' : 'Pathogen Detected: Early Blight (Alternaria solani)'}
            </div>
            <p className="text-xs text-gray-700">Confidence Score: <strong className="text-emerald-700">95.4% (YOLOv8 Edge Model)</strong></p>
            <div className="bg-rose-50 p-2.5 rounded-xl border border-rose-100 text-xs text-rose-900 mt-2 space-y-1">
              <strong>{activeLang === 'mr' ? 'शिफारस केलेली औषधे:' : activeLang === 'hi' ? 'उपचार सुझाव:' : 'Curative Treatment:'}</strong>
              <p>• {activeLang === 'mr' ? 'कॉपर ऑक्सिक्लोराईड (२.५ ग्रॅम/लिटर) किंवा मॅन्कोझेब फवारावे.' : activeLang === 'hi' ? 'कॉपर ऑक्सीक्लोराइड (2.5 ग्राम/लीटर) या मैंकोजेब का छिड़काव करें।' : 'Spray Copper Oxychloride (2.5g/L) or Mancozeb immediately.'}</p>
              <p>• {activeLang === 'mr' ? 'जादा पाणी देणे टाळा व प्रभावित पाने काढून टाका.' : activeLang === 'hi' ? 'ज्यादा पानी न दें और संक्रमित पत्तों को तुरंत नष्ट करें।' : 'Avoid sprinkler irrigation to prevent spore transmission.'}</p>
            </div>
          </div>
        )
      }]);
      setIsTyping(false);
    }, 2500);
  };

  return (
    <div className="modal-overlay">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl flex flex-col h-[630px] max-h-[92vh] overflow-hidden border border-gray-100">
        
        {/* Header with Multilingual Switcher */}
        <div className="bg-gradient-to-r from-[#16532b] via-[#1d6a38] to-[#1e7a3f] p-4 flex items-center justify-between text-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center border border-white/30 backdrop-blur-sm shadow-sm relative">
              <Bot className="w-5 h-5 text-white" />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-[#16532b] rounded-full"></span>
            </div>
            <div>
              <h3 className="font-extrabold text-base flex items-center gap-1.5">
                AgriConnect AI
                <span className="text-[9px] bg-emerald-400/30 text-emerald-200 px-1.5 py-0.5 rounded-full font-black uppercase tracking-wider">
                  Edge v2
                </span>
              </h3>
              <p className="text-[11px] text-green-100 font-medium">Multilingual Agricultural Advisor</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Language Switcher Chips */}
            <div className="flex items-center bg-black/20 rounded-lg p-0.5 border border-white/10">
              <button
                onClick={() => changeLanguage('mr')}
                className={`px-2 py-0.5 rounded text-[11px] font-extrabold transition-all ${
                  activeLang === 'mr' ? 'bg-white text-[#16532b] shadow-sm' : 'text-green-100 hover:text-white'
                }`}
                title="मराठी"
              >
                मराठी
              </button>
              <button
                onClick={() => changeLanguage('hi')}
                className={`px-2 py-0.5 rounded text-[11px] font-extrabold transition-all ${
                  activeLang === 'hi' ? 'bg-white text-[#16532b] shadow-sm' : 'text-green-100 hover:text-white'
                }`}
                title="हिंदी"
              >
                हिंदी
              </button>
              <button
                onClick={() => changeLanguage('en')}
                className={`px-2 py-0.5 rounded text-[11px] font-extrabold transition-all ${
                  activeLang === 'en' ? 'bg-white text-[#16532b] shadow-sm' : 'text-green-100 hover:text-white'
                }`}
                title="English"
              >
                EN
              </button>
            </div>

            <button onClick={onClose} className="text-green-100 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-emerald-50 text-emerald-900 text-xs py-2 px-4 flex items-center justify-between font-semibold border-b border-emerald-100 shrink-0">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>
              {activeLang === 'mr' ? 'स्थानिक भाषेत बोला किंवा लिहा • रोग निदान सक्षम' : activeLang === 'hi' ? 'स्थानीय भाषा में पूछें • रोग निदान सक्षम' : 'Speak or type in regional languages • Disease AI ready'}
            </span>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-gray-50/60">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div 
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 shadow-sm text-xs leading-relaxed ${
                  msg.sender === 'user' 
                    ? 'bg-[#16532b] text-white rounded-tr-sm font-medium' 
                    : 'bg-white border border-gray-200 text-gray-800 rounded-tl-sm font-normal'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-4 py-2.5 shadow-sm flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Localized Suggestion Chips */}
        <div className="px-3 py-2 flex gap-1.5 overflow-x-auto shrink-0 no-scrollbar border-t border-gray-100 bg-white">
          {activeLang === 'mr' ? (
            <>
              <button 
                onClick={() => handleSuggestionClick("नाशिकमध्ये आज टोमॅटोचे बाजारभाव काय आहेत?")}
                className="whitespace-nowrap text-[11px] font-bold bg-green-50 text-green-800 hover:bg-green-100 px-3 py-1.5 rounded-full border border-green-200 transition-colors"
              >
                🍅 टोमॅटो भाव
              </button>
              <button 
                onClick={() => handleSuggestionClick("आजच्या हवामानाचा पिकावर काय परिणाम होईल?")}
                className="whitespace-nowrap text-[11px] font-bold bg-emerald-50 text-emerald-800 hover:bg-emerald-100 px-3 py-1.5 rounded-full border border-emerald-200 transition-colors"
              >
                ⛅ हवामान सल्ला
              </button>
              <button 
                onClick={() => handleSuggestionClick("खरीप हंगामासाठी कोणती पिके निवडावीत?")}
                className="whitespace-nowrap text-[11px] font-bold bg-amber-50 text-amber-800 hover:bg-amber-100 px-3 py-1.5 rounded-full border border-amber-200 transition-colors"
              >
                🌱 खरीप पीक निवड
              </button>
              <button 
                onClick={() => handleSuggestionClick("पानावरील रोगाचे निदान कसे करावे?")}
                className="whitespace-nowrap text-[11px] font-bold bg-rose-50 text-rose-800 hover:bg-rose-100 px-3 py-1.5 rounded-full border border-rose-200 transition-colors"
              >
                🍂 रोग निदान
              </button>
            </>
          ) : activeLang === 'hi' ? (
            <>
              <button 
                onClick={() => handleSuggestionClick("नासिक मंडी में आज टमाटर का भाव क्या है?")}
                className="whitespace-nowrap text-[11px] font-bold bg-green-50 text-green-800 hover:bg-green-100 px-3 py-1.5 rounded-full border border-green-200 transition-colors"
              >
                🍅 टमाटर भाव
              </button>
              <button 
                onClick={() => handleSuggestionClick("आज के मौसम का फसल पर क्या प्रभाव पड़ेगा?")}
                className="whitespace-nowrap text-[11px] font-bold bg-emerald-50 text-emerald-800 hover:bg-emerald-100 px-3 py-1.5 rounded-full border border-emerald-200 transition-colors"
              >
                ⛅ मौसम प्रभाव
              </button>
              <button 
                onClick={() => handleSuggestionClick("खरीफ के लिए सबसे अच्छी फसल कौन सी है?")}
                className="whitespace-nowrap text-[11px] font-bold bg-amber-50 text-amber-800 hover:bg-amber-100 px-3 py-1.5 rounded-full border border-amber-200 transition-colors"
              >
                🌱 खरीफ फसल सुझाव
              </button>
              <button 
                onClick={() => handleSuggestionClick("पत्ती के रोग की पहचान करें")}
                className="whitespace-nowrap text-[11px] font-bold bg-rose-50 text-rose-800 hover:bg-rose-100 px-3 py-1.5 rounded-full border border-rose-200 transition-colors"
              >
                🍂 रोग निदान
              </button>
            </>
          ) : (
            <>
              <button 
                onClick={() => handleSuggestionClick("What is today's Tomato mandi rate in Nashik?")}
                className="whitespace-nowrap text-[11px] font-bold bg-green-50 text-green-800 hover:bg-green-100 px-3 py-1.5 rounded-full border border-green-200 transition-colors"
              >
                🍅 Tomato Rates
              </button>
              <button 
                onClick={() => handleSuggestionClick("What is the weather impact on crop harvest today?")}
                className="whitespace-nowrap text-[11px] font-bold bg-emerald-50 text-emerald-800 hover:bg-emerald-100 px-3 py-1.5 rounded-full border border-emerald-200 transition-colors"
              >
                ⛅ Weather Impact
              </button>
              <button 
                onClick={() => handleSuggestionClick("Recommend best crops for Kharif season")}
                className="whitespace-nowrap text-[11px] font-bold bg-amber-50 text-amber-800 hover:bg-amber-100 px-3 py-1.5 rounded-full border border-amber-200 transition-colors"
              >
                🌱 Crop Advice
              </button>
              <button 
                onClick={() => handleSuggestionClick("How do I diagnose leaf blight?")}
                className="whitespace-nowrap text-[11px] font-bold bg-rose-50 text-rose-800 hover:bg-rose-100 px-3 py-1.5 rounded-full border border-rose-200 transition-colors"
              >
                🍂 Disease Diagnosis
              </button>
            </>
          )}
        </div>

        {/* Input Form */}
        <div className="p-3 bg-white border-t border-gray-200 shrink-0">
          <form onSubmit={handleSendText} className="flex items-center gap-2">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              ref={fileInputRef}
              onChange={handleImageUpload}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-gray-500 hover:text-[#16532b] p-2 transition-colors bg-gray-50 hover:bg-emerald-50 rounded-full border border-gray-200"
              title="Upload Plant / Leaf Photo for AI Disease Diagnosis"
            >
              <Camera className="w-5 h-5 text-emerald-700" />
            </button>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                activeLang === 'mr' ? 'संदेश टाईप करा (उदा. टोमॅटो भाव, हवामान)...' :
                activeLang === 'hi' ? 'संदेश लिखें (उदा. टमाटर भाव, मौसम)...' :
                'Type your question (e.g. Mandi rates, weather)...'
              }
              className="flex-1 bg-gray-100 border-none rounded-full px-4 py-2.5 text-xs outline-none focus:ring-2 focus:ring-[#16532b]/30 transition-all font-medium"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className={`p-2.5 rounded-full flex items-center justify-center transition-all ${
                inputText.trim() 
                  ? 'bg-[#16532b] text-white hover:bg-green-800 shadow-md transform hover:scale-105' 
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
