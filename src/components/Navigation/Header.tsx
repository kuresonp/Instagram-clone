import React from 'react';
import {
  Heart,
  Send,
  PlusSquare,
  Settings,
  Monitor,
  Smartphone,
  Sun,
  Moon
} from 'lucide-react';
import { useInstagramStore } from '../../store/useInstagramStore';

export const Header: React.FC = () => {
  const {
    appName,
    themeMode,
    viewMode,
    activeTab,
    dmThreads,
    notifications,
    profile,
    setThemeMode,
    setViewMode,
    setActiveTab,
    shuffleAndRefreshFeed
  } = useInstagramStore();

  const unreadDMs = dmThreads.reduce((acc, thread) => {
    return acc + thread.messages.filter((m) => !m.isRead && m.sender === 'them').length;
  }, 0);

  const unreadNotifs = notifications.filter((n) => !n.isRead).length;

  return (
    <header
      className={`sticky top-0 z-30 flex items-center justify-between px-4 py-2.5 border-b transition-colors duration-200 ${
        themeMode === 'dark'
          ? 'bg-black border-zinc-800 text-white'
          : 'bg-white border-zinc-200 text-black'
      }`}
    >
      {/* Left side: Logo or Title */}
      <div className="flex items-center gap-1.5">
        {activeTab === 'home' && (
          <div
            className="flex items-center gap-1.5 cursor-pointer active:scale-95 transition-transform"
            onClick={() => {
              setActiveTab('home');
              shuffleAndRefreshFeed();
            }}
            title="Refresh Feed & Swap Photos"
          >
            <span className="font-serif text-2xl font-semibold tracking-normal select-none italic">
              {appName}
            </span>
          </div>
        )}

        {activeTab === 'search' && (
          <h1 className="text-xl font-bold tracking-tight">Explore</h1>
        )}

        {activeTab === 'reels' && (
          <h1 className="text-xl font-bold tracking-tight">Reels</h1>
        )}

        {activeTab === 'notifications' && (
          <h1 className="text-xl font-bold tracking-tight">Notifications</h1>
        )}

        {activeTab === 'profile' && (
          <div className="flex items-center gap-1.5 font-bold text-lg">
            <span>@{profile.username}</span>
            {profile.isVerified && (
              <span className="bg-sky-500 text-white rounded-full p-0.5 text-[10px]">✓</span>
            )}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="flex items-center gap-2 font-bold text-lg text-pink-600 dark:text-pink-400">
            <Settings className="w-5 h-5" />
            <span>Customization Dashboard</span>
          </div>
        )}
      </div>

      {/* Right side icons */}
      <div className="flex items-center gap-3">
        {/* View Mode Toggle */}
        <button
          onClick={() => setViewMode(viewMode === 'mobile' ? 'responsive' : 'mobile')}
          className={`p-1 rounded-lg transition-colors hidden sm:block ${
            themeMode === 'dark' ? 'hover:bg-zinc-800 text-zinc-300' : 'hover:bg-zinc-100 text-zinc-600'
          }`}
          title={viewMode === 'mobile' ? 'Switch to Full Screen' : 'Switch to Mobile Device Frame'}
        >
          {viewMode === 'mobile' ? <Monitor className="w-5 h-5" /> : <Smartphone className="w-5 h-5" />}
        </button>

        {/* Theme Toggle */}
        <button
          onClick={() => setThemeMode(themeMode === 'dark' ? 'light' : 'dark')}
          className="p-1 rounded-lg transition-colors hidden sm:block"
          title="Toggle Theme"
        >
          {themeMode === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* Create Post shortcut */}
        <button
          onClick={() => setActiveTab('dashboard')}
          className="p-0.5 hover:opacity-70 transition-opacity"
          title="Add Post"
        >
          <PlusSquare className="w-6 h-6 stroke-[1.8]" />
        </button>

        {/* Notifications Heart Icon */}
        <button
          onClick={() => setActiveTab('notifications')}
          className="relative p-0.5 hover:opacity-70 transition-opacity"
          title="Notifications"
        >
          <Heart className={`w-6 h-6 stroke-[1.8] ${activeTab === 'notifications' ? 'fill-current' : ''}`} />
          {unreadNotifs > 0 && (
            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-black" />
          )}
        </button>

        {/* DMs Icon (Paper Airplane / Messenger) */}
        <button
          onClick={() => setActiveTab('dms')}
          className="relative p-0.5 hover:opacity-70 transition-opacity"
          title="Direct Messages"
        >
          <Send className="w-6 h-6 stroke-[1.8] -rotate-12" />
          {unreadDMs > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
              {unreadDMs}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
