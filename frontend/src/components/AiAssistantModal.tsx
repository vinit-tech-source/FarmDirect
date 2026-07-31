import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Camera, Info } from 'lucide-react';

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  role?: 'FARMER' | 'WHOLESALER';
}

type Message = {
  id: string;
  sender: 'bot' | 'user';
  text: React.ReactNode;
  isImage?: boolean;
};

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({ isOpen, onClose, role = 'FARMER' }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg_1',
      sender: 'bot',
      text: role === 'WHOLESALER'
        ? 'Namaste Amit! 🏢 I am your Wholesaler Assistant. I can help you analyze market trends, find the best logistics routes, or check the freshness scores of arriving crops. How can I assist?'
        : 'Namaskar Ramesh! 🌾 I am your AgriConnect Assistant. I can help you check live Mandi rates, diagnose crop diseases from photos, or answer questions about government subsidies. How can I help you today?'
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

  if (!isOpen) return null;

  const simulateBotResponse = (userText: string) => {
    setIsTyping(true);
    
    setTimeout(() => {
      let botResponse: React.ReactNode = role === 'WHOLESALER'
        ? "I'm sorry, I didn't quite catch that. Can you try asking about price trends or logistics tracking?"
        : "I'm sorry, I didn't quite catch that. Can you try asking about Mandi rates or upload a photo of a sick plant?";
      
      const lowerText = userText.toLowerCase();
      
      if (role === 'FARMER') {
        if (lowerText.includes('rate') || lowerText.includes('price') || lowerText.includes('tomato')) {
          botResponse = (
            <div>
              <strong>Live Agmarknet Data:</strong> Desi Tomatoes in Nashik APMC are trading between ₹15-₹17/kg today.<br/><br/>
              💡 <em>Tip: On FarmDirect, Wholesaler Amit Agarwal is currently bidding up to ₹16.50/kg! You should list your crop now.</em>
            </div>
          );
        } else if (lowerText.includes('disease') || lowerText.includes('sick') || lowerText.includes('blight')) {
          botResponse = "Please upload a clear photo of the affected leaf or fruit, and I will analyze it instantly using our AI disease model.";
        }
      } else {
        if (lowerText.includes('trend') || lowerText.includes('price') || lowerText.includes('analyze')) {
          botResponse = (
            <div>
              <strong>Price Trend Alert:</strong> Tomato prices in Mumbai are expected to rise by 12% next week due to heavy rains in Nashik.<br/><br/>
              💡 <em>Tip: Lock in orders now to secure the best margins!</em>
            </div>
          );
        } else if (lowerText.includes('logistic') || lowerText.includes('track') || lowerText.includes('shipment')) {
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
    }, 1500);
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

    // Simulate sending image
    const imageUrl = URL.createObjectURL(file);
    setMessages(prev => [...prev, { 
      id: `img_${Date.now()}`, 
      sender: 'user', 
      text: <img src={imageUrl} alt="Uploaded crop" className="w-48 h-48 object-cover rounded-lg" />,
      isImage: true
    }]);

    setIsTyping(true);

    // Simulate AI diagnosis
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: `msg_${Date.now()}`,
        sender: 'bot',
        text: (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-red-600 font-bold border-b border-red-100 pb-1">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              Pathogen Detected: Early Blight
            </div>
            <p className="text-sm">Confidence Score: <strong>94.2%</strong></p>
            <div className="bg-red-50 p-2 rounded border border-red-100 text-sm mt-2">
              <strong>Recommendation:</strong> Apply a Copper-based fungicide spray (e.g., Copper Oxychloride) immediately. Avoid overhead watering to prevent spore spread.
            </div>
          </div>
        )
      }]);
      setIsTyping(false);
    }, 3000);
  };

  return (
    <div className="modal-overlay">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl flex flex-col h-[600px] max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#16532b] to-[#1e7a3f] p-4 flex items-center justify-between text-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center border border-white/30 backdrop-blur-sm shadow-sm relative">
              <Bot className="w-5 h-5 text-white" />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 border-2 border-[#16532b] rounded-full"></span>
            </div>
            <div>
              <h3 className="font-extrabold text-lg flex items-center gap-2">
                AgriConnect <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded text-white font-bold tracking-widest uppercase">Beta</span>
              </h3>
              <p className="text-xs text-green-100 font-medium">Multilingual Assistant & Disease Diagnosis</p>
            </div>
          </div>
          <button onClick={onClose} className="text-green-100 hover:text-white p-1 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-50 text-blue-800 text-xs py-2 px-4 flex items-center gap-2 font-medium border-b border-blue-100 shrink-0">
          <Info className="w-4 h-4 text-blue-500" />
          Supports Voice & Text in Hindi, Marathi, Telugu, and English.
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div 
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 shadow-sm text-sm ${
                  msg.sender === 'user' 
                    ? 'bg-[#16532b] text-white rounded-tr-sm' 
                    : 'bg-white border border-gray-200 text-gray-800 rounded-tl-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm flex gap-1.5">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggestion Chips */}
        <div className="px-4 pb-2 pt-2 flex gap-2 overflow-x-auto shrink-0 no-scrollbar border-t border-gray-100 bg-white">
          {role === 'FARMER' ? (
            <>
              <button 
                onClick={() => handleSuggestionClick("What is today's Tomato mandi rate?")}
                className="whitespace-nowrap text-xs font-bold bg-green-50 text-green-700 hover:bg-green-100 px-3 py-1.5 rounded-full border border-green-200 transition-colors"
              >
                🍅 Check Tomato Rates
              </button>
              <button 
                onClick={() => handleSuggestionClick("I need to diagnose a leaf disease.")}
                className="whitespace-nowrap text-xs font-bold bg-blue-50 text-blue-700 hover:bg-blue-100 px-3 py-1.5 rounded-full border border-blue-200 transition-colors"
              >
                🍂 Diagnose Leaf Disease
              </button>
            </>
          ) : (
            <>
              <button 
                onClick={() => handleSuggestionClick("Analyze current price trends.")}
                className="whitespace-nowrap text-xs font-bold bg-orange-50 text-orange-700 hover:bg-orange-100 px-3 py-1.5 rounded-full border border-orange-200 transition-colors"
              >
                📈 Analyze Price Trends
              </button>
              <button 
                onClick={() => handleSuggestionClick("Track my active logistics.")}
                className="whitespace-nowrap text-xs font-bold bg-blue-50 text-blue-700 hover:bg-blue-100 px-3 py-1.5 rounded-full border border-blue-200 transition-colors"
              >
                🚚 Track Logistics
              </button>
            </>
          )}
        </div>

        {/* Input Area */}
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
              className="text-gray-400 hover:text-[#16532b] p-2 transition-colors bg-gray-50 hover:bg-green-50 rounded-full border border-gray-200"
              title="Upload Crop Photo for AI Analysis"
            >
              <Camera className="w-5 h-5" />
            </button>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 bg-gray-100 border-none rounded-full px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#16532b]/30 transition-all font-medium"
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
