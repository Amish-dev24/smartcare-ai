
import React from 'react';
import { Send, Mic, AlertCircle, RefreshCw, Languages, Info, Sparkles, MessageSquareText } from 'lucide-react';
import { getAIResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

const ChatAssistant: React.FC = () => {
  const [messages, setMessages] = React.useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'bot',
      text: "Hello! I am SmartCare AI Assistant. How can I help you today? You can describe your symptoms, and I will help with a preliminary analysis. (English/Urdu support)",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [language, setLanguage] = React.useState<'en' | 'ur'>('en');
  const chatEndRef = React.useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  React.useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const aiResponse = await getAIResponse(input, language);
    
    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      sender: 'bot',
      text: aiResponse || "I'm sorry, I couldn't process that.",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMsg]);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 h-[calc(100vh-160px)] flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg">
            <MessageSquareText size={20} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">SmartCare AI Assistant</h2>
            <p className="text-xs text-green-500 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Online & Ready
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setLanguage(l => l === 'en' ? 'ur' : 'en')}
            className="px-3 py-1.5 bg-gray-50 text-gray-700 rounded-lg text-sm font-medium border border-gray-200 hover:bg-gray-100 flex items-center gap-2"
          >
            <Languages size={16} />
            {language === 'en' ? 'Urdu Support' : 'English Support'}
          </button>
          <button 
            onClick={() => setMessages([messages[0]])}
            className="p-2 bg-gray-50 text-gray-500 rounded-lg border border-gray-200 hover:bg-gray-100"
          >
            <RefreshCw size={18} />
          </button>
        </div>
      </div>

      {/* Warning Banner */}
      <div className="bg-amber-50 border border-amber-100 p-3 rounded-xl mb-4 flex gap-3 items-start">
        <AlertCircle className="text-amber-500 flex-shrink-0 mt-0.5" size={18} />
        <p className="text-xs text-amber-800 leading-relaxed">
          <span className="font-bold">Important:</span> SmartCare AI provides suggestions, not medical diagnoses. If you have severe pain, difficulty breathing, or bleeding, please call emergency services immediately.
        </p>
      </div>

      {/* Chat area */}
      <div className="flex-grow overflow-y-auto space-y-4 mb-6 pr-2 scrollbar-thin">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] rounded-2xl p-4 shadow-sm ${
              msg.sender === 'user' 
                ? 'bg-blue-600 text-white rounded-br-none' 
                : 'bg-white border border-gray-100 text-gray-800 rounded-bl-none'
            }`}>
              <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.text}</p>
              <p className={`text-[10px] mt-2 ${msg.sender === 'user' ? 'text-blue-100' : 'text-gray-400'}`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex items-center gap-2">
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
              <span className="text-xs text-gray-400">Analyzing symptoms...</span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input area */}
      <div className="relative">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-2 flex items-center gap-2">
          <button className="p-3 text-gray-400 hover:text-blue-600 transition-colors">
            <Mic size={22} />
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={language === 'en' ? "Describe your symptoms or how you feel..." : "اپنی علامات بیان کریں..."}
            className="flex-grow py-3 px-2 bg-transparent focus:outline-none text-sm"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className={`p-3 rounded-xl transition-all ${
              !input.trim() || loading ? 'bg-gray-100 text-gray-400' : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            <Send size={20} />
          </button>
        </div>
        
        {/* Quick Suggestions */}
        <div className="flex flex-wrap gap-2 mt-4">
          {[
            "I have a severe headache",
            "Frequent stomach pain",
            "Feeling anxious today",
            "Need a mental health talk"
          ].map((suggestion, idx) => (
            <button
              key={idx}
              onClick={() => setInput(suggestion)}
              className="text-xs px-3 py-1.5 bg-white border border-gray-200 text-gray-600 rounded-full hover:border-blue-400 hover:text-blue-600 transition-all shadow-sm"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChatAssistant;
