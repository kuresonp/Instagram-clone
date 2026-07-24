import React, { useState } from 'react';
import { Search, Heart, MessageCircle, Film } from 'lucide-react';
import { useInstagramStore } from '../../store/useInstagramStore';
import { formatNumber } from '../../utils/formatters';

export const ExploreScreen: React.FC = () => {
  const { exploreGrid, themeMode, setActivePostModalId } = useInstagramStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Travel ✈️', 'Style 🧥', 'Architecture 🏛️', 'Art 🎨', 'Food 🍣'];

  return (
    <div
      className={`w-full max-w-lg mx-auto min-h-screen pb-12 transition-colors ${
        themeMode === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
      }`}
    >
      {/* Search Header */}
      <div className="p-3 sticky top-0 z-20 bg-white/90 dark:bg-black/90 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 space-y-2">
        <div
          className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs ${
            themeMode === 'dark' ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-black'
          }`}
        >
          <Search className="w-4 h-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Search accounts or tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent focus:outline-none placeholder-zinc-400"
          />
        </div>

        {/* Categories Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                activeCategory === cat
                  ? 'bg-black text-white dark:bg-white dark:text-black'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Explore Grid */}
      <div className="grid grid-cols-3 gap-0.5 bg-zinc-200 dark:bg-zinc-800 p-0.5">
        {exploreGrid.map((item, idx) => {
          const isReel = item.type === 'reel';

          return (
            <div
              key={item.id}
              onClick={() => setActivePostModalId(`explore_${item.id}`)}
              className={`relative bg-zinc-900 cursor-pointer overflow-hidden group ${
                isReel && idx % 3 === 1 ? 'row-span-2 aspect-[1/2]' : 'aspect-square'
              }`}
            >
              <img
                src={item.mediaUrl}
                alt="Explore item"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />

              {isReel && (
                <div className="absolute top-2 right-2 text-white drop-shadow-lg">
                  <Film className="w-4 h-4" />
                </div>
              )}

              {/* Hover Stats Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 text-white font-bold text-xs">
                <div className="flex items-center gap-1">
                  <Heart className="w-4 h-4 fill-white" />
                  <span>{formatNumber(item.likesCount)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MessageCircle className="w-4 h-4 fill-white -scale-x-100" />
                  <span>{item.commentsCount}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
