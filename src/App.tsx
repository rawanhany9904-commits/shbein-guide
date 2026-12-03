import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bot, 
  Map, 
  Compass, 
  MapPin, 
  Sparkles, 
  Star, 
  Info, 
  Share2, 
  Heart,
  HelpCircle,
  CheckCircle2,
  ListFilter
} from 'lucide-react';
import ChatSection from './components/ChatSection';
import ExplorerSection from './components/ExplorerSection';
import HighlightsSection from './components/HighlightsSection';

export default function App() {
  const [activeTab, setActiveTab] = useState<'assistant' | 'explorer' | 'highlights'>('assistant');
  const [userCustomPlaces, setUserCustomPlaces] = useState<any[]>([]);
  const [notifText, setNotifText] = useState<string | null>(null);

  // Load user custom places from localStorage on initial render
  useEffect(() => {
    const stored = localStorage.getItem('local_guide_custom_places');
    if (stored) {
      try {
        setUserCustomPlaces(JSON.parse(stored));
      } catch (e) {
        console.error("Error parsing stored custom places:", e);
      }
    }
  }, []);

  const handleAddCustomPlace = (newPlace: any) => {
    const updated = [newPlace, ...userCustomPlaces];
    setUserCustomPlaces(updated);
    localStorage.setItem('local_guide_custom_places', JSON.stringify(updated));
    triggerNotification(`تم إضافة "${newPlace.name}" لدليلك المحلي بنجاح يا غالي! ✨`);
  };

  const handleDeleteCustomPlace = (index: number) => {
    const updated = userCustomPlaces.filter((_, idx) => idx !== index);
    setUserCustomPlaces(updated);
    localStorage.setItem('local_guide_custom_places', JSON.stringify(updated));
    triggerNotification('تم حذف المكان المقترح بنجاح.');
  };

  const triggerNotification = (text: string) => {
    setNotifText(text);
    setTimeout(() => {
      setNotifText(null);
    }, 4000);
  };

  // Allow other components to send a pre-filled question to the chatbot
  const askAssistant = (question: string) => {
    setActiveTab('assistant');
    // We scroll to the chat input and can let the user trigger the action
    setTimeout(() => {
      const chatElement = document.getElementById('chat-section');
      if (chatElement) {
        chatElement.scrollIntoView({ behavior: 'smooth' });
        // Find input inside chat-section
        const input = chatElement.querySelector('input');
        if (input) {
          input.value = question;
          input.focus();
          // Programmatically dispatch change event to make React happy
          const valueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
          const prototype = Object.getPrototypeOf(input);
          const prototypeValueSetter = Object.getOwnPropertyDescriptor(prototype, 'value')?.set;
          
          if (prototypeValueSetter && prototypeValueSetter !== valueSetter) {
            prototypeValueSetter.call(input, question);
          } else if (valueSetter) {
            valueSetter.call(input, question);
          }
          input.dispatchEvent(new Event('input', { bubbles: true }));
        }
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-slate-100/60 font-sans text-slate-800 pb-16 selection:bg-sky-500 selection:text-white" dir="rtl">
      {/* Toast Notification */}
      <AnimatePresence>
        {notifText && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-sky-300 font-bold px-5 py-3 rounded-xl border border-sky-500/30 shadow-2xl flex items-center gap-2.5 text-xs sm:text-sm max-w-sm"
          >
            <CheckCircle2 className="w-5 h-5 text-sky-500 shrink-0" />
            <span>{notifText}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Banner Header */}
      <header className="relative bg-gradient-to-b from-slate-900 to-slate-950 text-white overflow-hidden border-b-4 border-sky-500">
        {/* Subtle Decorative Background Lines */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="max-w-6xl mx-auto px-4 py-8 sm:py-12 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 bg-sky-500 text-slate-950 font-extrabold text-[11px] px-3 py-1 rounded-full shadow-sm">
                  <Star className="w-3.5 h-3.5 fill-slate-950" />
                  أهلاً بيك في دليلك المحلي
                </span>
                <span className="inline-flex items-center gap-1 bg-white/10 text-slate-300 font-medium text-[11px] px-2.5 py-1 rounded-full border border-white/5">
                  <MapPin className="w-3 h-3 text-sky-400" />
                  شبين الكوم ومحيطها
                </span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-none text-white font-sans">
                دليل <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-violet-400">ابن البلد</span> الذكي 🗺️
              </h1>
              
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
                دليلك التفاعلي لشارع <strong className="text-white font-semibold">الجلاء البحري</strong> وشارع <strong className="text-white font-semibold">باريس</strong> وكل ترشيحات الأكل الشعبي والكافيهات المعتمدة. اسأل المساعد الذكي "ابن البلد" وهو هيدلك بلهجته الجدعة وصداقته المعهودة!
              </p>
            </div>

            {/* Quick Stats Panel */}
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10 flex flex-wrap gap-4 sm:gap-6 justify-between lg:w-80 shrink-0">
              <div className="space-y-0.5">
                <span className="text-[10px] text-slate-400 block">الشوارع المعتمدة</span>
                <span className="text-xl font-black text-sky-400">4 مناطق</span>
              </div>
              <div className="w-px bg-white/10 self-stretch"></div>
              <div className="space-y-0.5">
                <span className="text-[10px] text-slate-400 block">المحلات والخدمات</span>
                <span className="text-xl font-black text-sky-400">35+ مكان</span>
              </div>
              <div className="w-px bg-white/10 self-stretch"></div>
              <div className="space-y-0.5">
                <span className="text-[10px] text-slate-400 block">مقترحاتك المضافة</span>
                <span className="text-xl font-black text-sky-400">{userCustomPlaces.length} أماكن</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 mt-8 space-y-8">
        {/* Navigation Tabs Bar */}
        <div className="bg-white p-2 rounded-2xl border border-slate-100 shadow-sm flex flex-col sm:flex-row gap-2" id="navigation-tabs">
          <button
            onClick={() => setActiveTab('assistant')}
            className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'assistant'
                ? 'bg-gradient-to-r from-sky-400 to-violet-400 text-slate-950 shadow-md shadow-sky-400/10'
                : 'bg-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Bot className="w-4.5 h-4.5" />
            مساعد ابن البلد الذكي (محادثة ذكية)
          </button>
          
          <button
            onClick={() => setActiveTab('explorer')}
            className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'explorer'
                ? 'bg-gradient-to-r from-sky-400 to-violet-400 text-slate-950 shadow-md shadow-sky-400/10'
                : 'bg-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Map className="w-4.5 h-4.5" />
            دليل الأماكن والشوارع التفاعلي
          </button>

          <button
            onClick={() => setActiveTab('highlights')}
            className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'highlights'
                ? 'bg-gradient-to-r from-sky-400 to-violet-400 text-slate-950 shadow-md shadow-sky-400/10'
                : 'bg-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Sparkles className="w-4.5 h-4.5" />
            ترشيحات ابن البلد الذهبية المقترحة
          </button>
        </div>

        {/* Dynamic Section Render */}
        <div className="transition-all duration-300">
          {activeTab === 'assistant' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              <div className="lg:col-span-2">
                <ChatSection userCustomPlaces={userCustomPlaces} />
              </div>
              
              <div className="space-y-6">
                {/* Information Card */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                  <div className="flex items-center gap-2 text-sky-600">
                    <Info className="w-5 h-5" />
                    <h4 className="font-extrabold text-sm">إرشادات وقواعد المساعد الذكي</h4>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    مساعدك الذكي دايماً صريح وجدع معاك، هو عارف كل حاجة عن الشوارع والمعالم المذكورة في الدليل فقط. لو سألته عن حاجة تانية هيعتذرلك بكل احترام عشان مبيحبش يقول معلومات مش متأكد منها!
                  </p>
                  
                  <div className="space-y-2 pt-2 border-t border-slate-100 text-[11px] text-slate-600">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-violet-400 rounded-full" />
                      <span><strong>الجلاء البحري:</strong> محلات اللبس، الكافيهات، والشنط واللعب.</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-violet-400 rounded-full" />
                      <span><strong>شارع باريس:</strong> شاورما شامينا والدمشقي ودون فيتو وسبيس مول.</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-violet-400 rounded-full" />
                      <span><strong>الأماكن التانية المعتمدة:</strong> داندورما، حواوشي علاء، وكيك اند شيك.</span>
                    </div>
                  </div>
                </div>

                {/* Friendly local advice box */}
                <div className="bg-sky-50/50 p-5 rounded-2xl border border-sky-100/60 space-y-3">
                  <div className="flex items-center gap-2 text-sky-700">
                    <Heart className="w-5 h-5 fill-sky-500/10 text-sky-600" />
                    <h4 className="font-extrabold text-sm">نصيحة "ابن البلد" السريعة</h4>
                  </div>
                  <p className="text-xs text-sky-800 leading-relaxed font-medium">
                    "لو محتار تاكل إيه في استراحة المحافظ، روح داندورما وجرب الكريب المخصوص بتاعه، أو اطلب حواوشي علاء البلدي من منطقة مديرية الأمن ومش هتندم أبداً.. قولي كدة تحب تروح فين الأول؟"
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'explorer' && (
            <ExplorerSection 
              onAskAssistant={askAssistant} 
              userCustomPlaces={userCustomPlaces}
            />
          )}

          {activeTab === 'highlights' && (
            <HighlightsSection 
              onAskAssistant={askAssistant}
              userCustomPlaces={userCustomPlaces}
              onAddCustomPlace={handleAddCustomPlace}
              onDeleteCustomPlace={handleDeleteCustomPlace}
            />
          )}
        </div>
      </main>

      {/* Footer Branding */}
      <footer className="mt-16 border-t border-slate-200 bg-white py-8 text-center text-slate-400 text-xs font-medium">
        <div className="max-w-6xl mx-auto px-4 space-y-2">
          <p>تم التطوير بكل الحب لخدمة أهل شبين الكوم الكرام ❤️</p>
          <p className="text-[10px] text-slate-300">دليل ابن البلد الذكي - ٢٠٢٦ © جميع الحقوق محفوظة</p>
        </div>
      </footer>
    </div>
  );
}
