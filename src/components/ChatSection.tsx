import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Bot, User, Sparkles, MessageCircle, AlertCircle, HelpCircle } from 'lucide-react';
import { ChatMessage, HighlightPlace } from '../types';

interface ChatSectionProps {
  userCustomPlaces: any[];
}

const QUICK_QUESTIONS = [
  "فين ألاقي أحسن كريب هنا؟",
  "إيه معالم شارع باريس ومحلاته؟",
  "عاوز أشتري لبس حريمي في الجلاء البحري",
  "مين أحسن مكان للمذاكرة والهدوء؟",
  "حواوشي علاء مكانه فين ومشهور بإيه؟",
  "ايه أحسن محل موبايلات في الجلاء؟"
];

export default function ChatSection({ userCustomPlaces }: ChatSectionProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "أهلاً بك يا طيب في دليلك المحلي لشبين الكوم! أنا مساعدك الذكي ودليلك في شارع الجلاء البحري، شارع باريس، استراحة المحافظ، والبر الشرقي الجديد.\n\nعاوز تسأل عن محل أكل مميز، محلات لبس، أو كافيه رايق؟ قولي تحب تبدأ منين وأنا هساعدك فوراً وبكل أمانة!",
      timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          userCustomPlaces
        })
      });

      if (!response.ok) {
        throw new Error("حدث خطأ في الاتصال بالخادم الذكي.");
      }

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "حدث خطأ في الاتصال، مش قادر أرد عليك دلوقتي، جرب كمان شوية.");
      
      // Add a fallback helper message
      setMessages(prev => [
        ...prev,
        {
          id: `error-helper-${Date.now()}`,
          sender: 'assistant',
          text: "معلش حصلت مشكلة صغيرة في الاتصال ومسمعتكش كويس. بس متقلقش، تقدر تبص على 'دليل الأماكن' و 'ترشيحات ابن البلد' تحت وهتلاقي كل اللي بتدور عليه ومنسق بالكامل!",
          timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputText);
  };

  return (
    <div className="flex flex-col h-[600px] bg-slate-50 rounded-2xl border border-slate-100 shadow-sm overflow-hidden" id="chat-section">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-600 p-4 text-white flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-white/15 p-2 rounded-xl backdrop-blur-md border border-white/10">
            <Bot className="w-6 h-6 text-sky-100" />
          </div>
          <div>
            <h3 className="font-bold text-lg leading-tight flex items-center gap-1.5">
              مساعد ابن البلد الذكي
              <Sparkles className="w-4 h-4 text-yellow-300 fill-yellow-300 animate-pulse" />
            </h3>
            <p className="text-xs text-sky-100 font-light">دايماً جاهز يرشدك لأحسن الأماكن في شبين الكوم</p>
          </div>
        </div>
        
        {userCustomPlaces.length > 0 && (
          <div className="bg-sky-800/40 text-xs px-2.5 py-1 rounded-full border border-sky-400/20 backdrop-blur-sm hidden sm:block">
            {userCustomPlaces.length} أماكن مضافة بمعرفتك 💡
          </div>
        )}
      </div>

      {/* Messages Window */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 max-w-[85%] ${
                msg.sender === 'user' ? 'mr-auto flex-row-reverse' : 'ml-auto'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 shadow-sm border ${
                  msg.sender === 'user'
                    ? 'bg-sky-500 border-sky-400 text-white'
                    : 'bg-white border-slate-100 text-sky-600'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              
              <div className="flex flex-col space-y-1">
                <div
                  className={`p-3.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.sender === 'user'
                      ? 'bg-sky-500 text-white rounded-tr-none shadow-md shadow-sky-500/10'
                      : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none shadow-sm'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-slate-400 px-1 self-start">
                  {msg.timestamp}
                </span>
              </div>
            </motion.div>
          ))}
          
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex gap-3 ml-auto"
            >
              <div className="w-9 h-9 rounded-full bg-white border border-slate-100 flex items-center justify-center text-sky-600 shadow-sm">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-white border border-slate-100 p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center space-x-2 space-x-reverse">
                <span className="text-xs text-slate-500 font-medium">ابن البلد بيفكرلك...</span>
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-sky-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-sky-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-sky-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {error && (
          <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-red-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
            <span>{error}</span>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Questions */}
      <div className="px-4 py-2 bg-slate-100 border-t border-slate-200/50">
        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1.5 font-semibold">
          <HelpCircle className="w-3.5 h-3.5 text-sky-500" />
          <span>اسأل ابن البلد بسرعة:</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
          {QUICK_QUESTIONS.map((q, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(q)}
              disabled={isLoading}
              className="text-xs shrink-0 bg-white border border-slate-200 hover:border-sky-400 hover:text-sky-600 px-3 py-1.5 rounded-full transition-all text-slate-600 cursor-pointer disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleFormSubmit} className="p-3 bg-white border-t border-slate-100 flex gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="اكتب سؤالك هنا... (مثال: عاوز كريب في شارع استراحة المحافظ)"
          disabled={isLoading}
          className="flex-1 bg-slate-50 text-slate-800 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
        />
        <button
          type="submit"
          disabled={isLoading || !inputText.trim()}
          className="bg-sky-600 hover:bg-sky-700 text-white p-2.5 rounded-xl transition-colors shrink-0 disabled:opacity-50 disabled:hover:bg-sky-600 flex items-center justify-center cursor-pointer shadow-sm"
        >
          <Send className="w-5 h-5 rotate-180" />
        </button>
      </form>
    </div>
  );
}
