import React from 'react';
import { Home, Search, PlusSquare, Clapperboard, User } from 'lucide-react';
import { useInstagramStore } from '../../store/useInstagramStore';

export const BottomNav: React.FC = () => {
  const { activeTab, themeMode, profile, notifications, setActiveTab } = useInstagramStore();

  const unreadNotifs = notifications.filter((n) => !n.isRead).length;

  return (
    <nav
      className={`sticky bottom-0 z-30 flex items-center justify-around py-2.5 px-3 border-t transition-colors duration-200 ${
        themeMode === 'dark'
          ? 'bg-black border-zinc-800 text-white'
          : 'bg-white border-zinc-200 text-black'
      }`}
    >
      {/* 1. Home Tab */}
      <button
        onClick={() => setActiveTab('home')}
        className="p-1 hover:opacity-80 transition-opacity relative"
        title="Home"
      >
        <Home className={`w-6 h-6 ${activeTab === 'home' ? 'fill-current stroke-[2.5]' : 'stroke-[1.75]'}`} />
      </button>

      {/* 2. Search / Explore Tab */}
      <button
        onClick={() => setActiveTab('search')}
        className="p-1 hover:opacity-80 transition-opacity relative"
        title="Search"
      >
        <Search className={`w-6 h-6 ${activeTab === 'search' ? 'stroke-[3]' : 'stroke-[1.75]'}`} />
      </button>

      {/* 3. Create / Add Post Tab */}
      <button
        onClick={() => setActiveTab('dashboard')}
        className="p-1 hover:opacity-80 transition-opacity"
        title="Create / Add Post"
      >
        <PlusSquare className="w-6 h-6 stroke-[1.75]" />
      </button>

      {/* 4. Reels Tab */}
      <button
        onClick={() => setActiveTab('reels')}
        className="p-1 hover:opacity-80 transition-opacity relative"
        title="Reels"
      >
        <Clapperboard className={`w-6 h-6 ${activeTab === 'reels' ? 'fill-current stroke-[2]' : 'stroke-[1.75]'}`} />
      </button>

      {/* 5. Profile Tab */}
      <button
        onClick={() => setActiveTab('profile')}
        onContextMenu={(e) => {
          e.preventDefault();
          setActiveTab('dashboard'); // Long press / right click gesture for Dashboard
        }}
        className={`relative p-0.5 rounded-full transition-transform ${
          activeTab === 'profile'
            ? 'ring-2 ring-black dark:ring-white scale-105'
            : 'hover:opacity-80'
        }`}
        title="Profile"
      >
        <img
          src={profile.avatarUrl}
          alt={profile.username}
          className="w-6 h-6 rounded-full object-cover"
        />
        
        {/* Red notification dot indicator */}
        {unreadNotifs > 0 && (
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-black" />
        )}
      </button>
    </nav>
  );
};
