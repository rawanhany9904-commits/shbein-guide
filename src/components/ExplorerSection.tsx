import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Store, Tag, Compass, MessageSquareCode, Sparkles, Filter } from 'lucide-react';
import { STREETS_DATABASE } from '../data';
import { ShopItem, StreetData } from '../types';

interface ExplorerSectionProps {
  onAskAssistant: (question: string) => void;
  userCustomPlaces: any[];
}

export default function ExplorerSection({ onAskAssistant, userCustomPlaces }: ExplorerSectionProps) {
  const [selectedStreetId, setSelectedStreetId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Combine default street database with any user custom places belonging to these streets
  const streetsData = useMemo(() => {
    return STREETS_DATABASE.map(street => {
      const customShops = userCustomPlaces
        .filter(place => place.street === street.name)
        .map(place => ({
          name: place.name,
          category: place.category || 'أماكن أخرى مقترحة',
          subCategory: place.description || 'مكان ضافه أحد مستخدمي الدليل'
        }));
      
      return {
        ...street,
        shops: [...street.shops, ...customShops]
      };
    });
  }, [userCustomPlaces]);

  // Extract all unique categories
  const categories = useMemo(() => {
    const cats = new Set<string>();
    streetsData.forEach(street => {
      street.shops.forEach(shop => {
        cats.add(shop.category);
      });
    });
    return ['all', ...Array.from(cats)];
  }, [streetsData]);

  // Filtered list of items
  const filteredData = useMemo(() => {
    return streetsData.map(street => {
      // If we filtered by a specific street and this isn't it, return empty shops list
      if (selectedStreetId !== 'all' && street.id !== selectedStreetId) {
        return { ...street, shops: [] };
      }

      const filteredShops = street.shops.filter(shop => {
        // Filter by category
        if (selectedCategory !== 'all' && shop.category !== selectedCategory) {
          return false;
        }

        // Filter by search query
        if (searchQuery.trim() !== '') {
          const query = searchQuery.toLowerCase();
          const nameMatch = shop.name.toLowerCase().includes(query);
          const catMatch = shop.category.toLowerCase().includes(query);
          const subMatch = (shop.subCategory || '').toLowerCase().includes(query);
          return nameMatch || catMatch || subMatch;
        }

        return true;
      });

      return {
        ...street,
        shops: filteredShops
      };
    }).filter(street => street.shops.length > 0);
  }, [streetsData, selectedStreetId, selectedCategory, searchQuery]);

  return (
    <div className="space-y-6" id="explorer-section">
      {/* Search and Filters Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-4">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث عن محل، أكلة، كريب، لبس، أو صيدلية... 🔍"
            className="w-full bg-slate-50 text-slate-800 border border-slate-200 rounded-xl pr-11 pl-4 py-3 text-sm focus:outline-none focus:border-sky-500 focus:bg-white transition-all text-right"
          />
          <Search className="w-5 h-5 text-slate-400 absolute right-4 top-3.5" />
        </div>

        {/* Street Filters */}
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-xs text-slate-500 font-bold ml-2 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-violet-500" />
            الشوارع:
          </span>
          <button
            onClick={() => setSelectedStreetId('all')}
            className={`text-xs px-3.5 py-1.5 rounded-full border transition-all cursor-pointer ${
              selectedStreetId === 'all'
                ? 'bg-violet-600 border-violet-500 text-white font-bold'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600'
            }`}
          >
            الكل
          </button>
          {STREETS_DATABASE.map(street => (
            <button
              key={street.id}
              onClick={() => setSelectedStreetId(street.id)}
              className={`text-xs px-3.5 py-1.5 rounded-full border transition-all cursor-pointer flex items-center gap-1 ${
                selectedStreetId === street.id
                  ? 'bg-violet-600 border-violet-500 text-white font-bold'
                  : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600'
              }`}
            >
              <MapPin className="w-3 h-3" />
              {street.name}
            </button>
          ))}
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 items-center border-t border-slate-100 pt-3">
          <span className="text-xs text-slate-500 font-bold ml-2 flex items-center gap-1">
            <Tag className="w-3.5 h-3.5 text-sky-500" />
            التصنيفات:
          </span>
          <button
            onClick={() => setSelectedCategory('all')}
            className={`text-xs px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-sky-600 border-sky-600 text-white font-semibold'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600'
            }`}
          >
            الكل
          </button>
          {categories.filter(c => c !== 'all').map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-sky-600 border-sky-600 text-white font-semibold'
                  : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Street Results List */}
      <div className="space-y-6">
        {filteredData.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl border border-slate-100 text-center shadow-sm">
            <p className="text-slate-500 text-sm">مفيش أي محل متطابق مع بحثك دلوقتي يا غالي في الدليل.</p>
            <p className="text-sky-600 text-xs mt-1">جرب تبحث بكلمة تانية أو اسأل المساعد الذكي فوق!</p>
          </div>
        ) : (
          filteredData.map(street => (
            <div key={street.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              {/* Street Card Header */}
              <div className="bg-slate-900 text-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1 text-[11px] bg-sky-500 text-slate-950 font-bold px-2.5 py-0.5 rounded-full">
                    <Compass className="w-3.5 h-3.5" />
                    شريان رئيسي بالمدينة
                  </span>
                  <h4 className="font-bold text-xl text-sky-400">{street.name}</h4>
                </div>
                
                {/* Main Landmark Badge */}
                <div className="bg-white/10 p-3 rounded-xl border border-white/5 flex items-start gap-2.5 max-w-sm">
                  <Sparkles className="w-5 h-5 text-sky-300 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-slate-300 block font-light leading-none">أهم مَعلَم في الشارع</span>
                    <span className="text-xs font-bold text-white leading-normal block mt-1">{street.landmark}</span>
                  </div>
                </div>
              </div>

              {/* Shops Grid inside Street */}
              <div className="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {street.shops.map((shop, idx) => (
                  <motion.div
                    key={`${shop.name}-${idx}`}
                    whileHover={{ y: -2 }}
                    className="p-4 bg-slate-50 hover:bg-sky-50/40 rounded-xl border border-slate-100 hover:border-sky-200/50 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h5 className="font-bold text-slate-800 text-base flex items-center gap-1.5">
                          <Store className="w-4 h-4 text-sky-500 shrink-0" />
                          {shop.name}
                        </h5>
                        <span className="text-[10px] bg-white border border-slate-200 text-slate-500 px-2 py-0.5 rounded-md shrink-0">
                          {shop.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                        {shop.subCategory || 'دليل المحلات التجارية'}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-200/50 flex items-center justify-between">
                      <span className="text-[10px] text-slate-400 flex items-center gap-0.5">
                        <MapPin className="w-3 h-3 text-slate-300" />
                        {street.name}
                      </span>
                      <button
                        onClick={() => onAskAssistant(`كلمني عن محل "${shop.name}" الموجود في ${street.name}`)}
                        className="text-[11px] text-sky-600 hover:text-sky-700 font-bold flex items-center gap-1 hover:underline cursor-pointer"
                      >
                        <MessageSquareCode className="w-3.5 h-3.5" />
                        اسأل المساعد عنه
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
