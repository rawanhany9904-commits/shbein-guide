import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Star, Compass, MapPin, Coffee, Utensils, MessageSquareCode, PlusCircle, Trash2, CheckCircle2 } from 'lucide-react';
import { HIGHLIGHTS_DATABASE } from '../data';
import { HighlightPlace } from '../types';

interface HighlightsSectionProps {
  onAskAssistant: (question: string) => void;
  userCustomPlaces: any[];
  onAddCustomPlace: (place: any) => void;
  onDeleteCustomPlace: (index: number) => void;
}

export default function HighlightsSection({ 
  onAskAssistant, 
  userCustomPlaces, 
  onAddCustomPlace,
  onDeleteCustomPlace
}: HighlightsSectionProps) {
  // Local form state for adding a custom place
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPlaceName, setNewPlaceName] = useState('');
  const [newPlaceStreet, setNewPlaceStreet] = useState('شارع الجلاء البحري');
  const [newPlaceCategory, setNewPlaceCategory] = useState('مطاعم وكافيهات');
  const [newPlaceDesc, setNewPlaceDesc] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);

  const handleSubmitCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlaceName.trim()) return;

    onAddCustomPlace({
      name: newPlaceName,
      street: newPlaceStreet,
      category: newPlaceCategory,
      description: newPlaceDesc
    });

    setNewPlaceName('');
    setNewPlaceDesc('');
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 3000);
  };

  return (
    <div className="space-y-8" id="highlights-section">
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h4 className="font-extrabold text-2xl text-slate-900 flex items-center gap-2">
            <Award className="w-7 h-7 text-sky-500" />
            ترشيحات "ابن البلد" الذهبية ⭐
          </h4>
          <p className="text-sm text-slate-500 mt-1">
            الأماكن اللي مبيختلفش عليها اتنين في المدينة.. جربها وعلى ضمانتي يا غالي!
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-sm self-start"
        >
          <PlusCircle className="w-4 h-4 text-sky-400" />
          {showAddForm ? 'إغلاق نافذة الإضافة' : 'ضيف مكان عجبك بالمدينة 💡'}
        </button>
      </div>

      {/* Add Custom Place Slide-down Form */}
      {showAddForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-white p-5 rounded-2xl border border-sky-100 shadow-md space-y-4"
        >
          <div className="border-b border-sky-50 pb-2">
            <h5 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
              <span className="p-1 bg-sky-50 rounded-lg text-sky-600 font-bold">💡</span>
              شفت مكان حلو في شبين الكوم؟ ضيفه هنا عشان المساعد يتعلمه!
            </h5>
          </div>

          <form onSubmit={handleSubmitCustom} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600 block">اسم المكان/المحل:</label>
              <input
                type="text"
                required
                value={newPlaceName}
                onChange={(e) => setNewPlaceName(e.target.value)}
                placeholder="مثال: كريب الزعيم"
                className="w-full bg-slate-50 text-slate-800 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-sky-500 focus:bg-white transition-all text-right"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600 block">مكان وجوده (الشارع):</label>
              <select
                value={newPlaceStreet}
                onChange={(e) => setNewPlaceStreet(e.target.value)}
                className="w-full bg-slate-50 text-slate-800 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-sky-500 focus:bg-white transition-all text-right"
              >
                <option value="شارع الجلاء البحري">شارع الجلاء البحري</option>
                <option value="شارع باريس">شارع باريس</option>
                <option value="شارع استراحة المحافظ">شارع استراحة المحافظ</option>
                <option value="منطقة مديرية الامن">منطقة مديرية الامن</option>
                <option value="شوارع أخرى بالمدينة">شوارع أخرى بالمدينة</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600 block">التصنيف:</label>
              <select
                value={newPlaceCategory}
                onChange={(e) => setNewPlaceCategory(e.target.value)}
                className="w-full bg-slate-50 text-slate-800 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-sky-500 focus:bg-white transition-all text-right"
              >
                <option value="مطاعم وكافيهات">مطاعم وكافيهات</option>
                <option value="ملابس نسائية">ملابس نسائية</option>
                <option value="ملابس رجالي">ملابس رجالي</option>
                <option value="شنط وأحذية نسائية">شنط وأحذية نسائية</option>
                <option value="اكسسوارات وهدايا">اكسسوارات وهدايا</option>
                <option value="اكسسوارات هواتف">اكسسوارات هواتف</option>
                <option value="لعب أطفال">لعب أطفال</option>
                <option value="صيدليات وعناية بالبشرة">صيدليات وعناية بالبشرة</option>
                <option value="أماكن أخرى مقترحة">أماكن أخرى مقترحة</option>
              </select>
            </div>

            <div className="md:col-span-3 space-y-1">
              <label className="text-xs font-bold text-slate-600 block">ايه اللي بيميز المكان ده يا غالي؟ (وصف بسيط):</label>
              <textarea
                value={newPlaceDesc}
                onChange={(e) => setNewPlaceDesc(e.target.value)}
                rows={2}
                placeholder="بيعمل كريب حكاية بجبنة زيادة، أو قعدته حلوة للمذاكرة والروقان..."
                className="w-full bg-slate-50 text-slate-800 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-sky-500 focus:bg-white transition-all text-right resize-none"
              />
            </div>

            <div className="md:col-span-3 flex justify-end gap-2 pt-2">
              <button
                type="submit"
                className="bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-all shadow-sm cursor-pointer"
              >
                حفظ المكان المقترح في دليلك المحلي 💾
              </button>
            </div>
          </form>

          {successMsg && (
            <div className="p-3 bg-green-50 border border-green-100 rounded-xl text-green-700 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span>تسلم يا غالي! تم حفظ المكان المكتوب بنجاح، ومساعدك الذكي بقى جاهز يتكلم عنه كمان! ✨</span>
            </div>
          )}
        </motion.div>
      )}

      {/* Highlights Bento-like Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {HIGHLIGHTS_DATABASE.map((place) => (
          <motion.div
            key={place.id}
            whileHover={{ y: -4 }}
            className={`p-6 rounded-2xl border flex flex-col justify-between transition-all shadow-sm ${
              place.type === 'popular_food'
                ? 'bg-gradient-to-br from-sky-500/5 via-sky-500/10 to-transparent border-sky-100'
                : 'bg-gradient-to-br from-violet-500/5 via-violet-500/10 to-transparent border-violet-100'
            }`}
          >
            <div>
              <div className="flex justify-between items-start gap-2">
                <span className={`p-2 rounded-xl text-xs font-bold flex items-center gap-1 shadow-sm ${
                  place.type === 'popular_food'
                    ? 'bg-sky-100 text-sky-800 border border-sky-200'
                    : 'bg-violet-100 text-violet-800 border border-violet-200'
                }`}>
                  {place.type === 'popular_food' ? <Utensils className="w-3.5 h-3.5" /> : <Coffee className="w-3.5 h-3.5" />}
                  {place.type === 'popular_food' ? 'أكل شعبي ووجبات' : 'خروج وقعدة رايقة'}
                </span>
                
                <div className="flex gap-1 text-yellow-500">
                  <Star className="w-4 h-4 fill-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400" />
                </div>
              </div>

              <h5 className="font-extrabold text-slate-900 text-lg mt-4 flex items-center gap-1.5">
                {place.name}
              </h5>

              <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 mt-1 font-semibold">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {place.street}
              </span>

              <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                {place.description}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200/50 flex flex-wrap gap-1.5 justify-between items-center">
              <div className="flex flex-wrap gap-1">
                {place.tags.slice(0, 2).map(tag => (
                  <span key={tag} className="text-[10px] bg-white border border-slate-200/60 px-2 py-0.5 rounded text-slate-500">
                    #{tag}
                  </span>
                ))}
              </div>

              <button
                onClick={() => onAskAssistant(`إيه رأيك في "${place.name}" اللي في ${place.street}؟ ومشهور بإيه؟`)}
                className="text-xs text-sky-600 hover:text-sky-700 font-bold flex items-center gap-1 hover:underline cursor-pointer pt-1"
              >
                <MessageSquareCode className="w-4 h-4" />
                اسأله عنه
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* User Added Places Sub-Section */}
      {userCustomPlaces.length > 0 && (
        <div className="pt-4 border-t border-slate-100">
          <h5 className="font-bold text-slate-800 text-sm mb-4 flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-sky-500 rounded-full animate-pulse" />
            أماكن مميزة مضافة بواسطة المستخدم:
          </h5>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {userCustomPlaces.map((place, idx) => (
              <div
                key={idx}
                className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start gap-2">
                    <h6 className="font-bold text-slate-900 text-sm">{place.name}</h6>
                    <button
                      onClick={() => onDeleteCustomPlace(idx)}
                      className="text-slate-400 hover:text-red-500 p-1 rounded hover:bg-red-50 transition-colors"
                      title="مسح المكان"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="inline-flex items-center gap-0.5 text-[10px] text-slate-500 mt-1 font-semibold">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    {place.street}
                  </span>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                    {place.description || 'لا يوجد وصف مضاف.'}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center">
                  <span className="text-[10px] bg-slate-50 border border-slate-100 text-slate-500 px-2 py-0.5 rounded">
                    {place.category}
                  </span>
                  <button
                    onClick={() => onAskAssistant(`قولي رأيك في المحل المقترح اللي اسمه "${place.name}" الموجود في ${place.street}`)}
                    className="text-[11px] text-sky-600 font-bold flex items-center gap-1 hover:underline cursor-pointer"
                  >
                    <MessageSquareCode className="w-3.5 h-3.5" />
                    اسأل عنه
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
