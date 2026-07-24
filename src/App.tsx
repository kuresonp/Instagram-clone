import React, { useEffect } from 'react';
import { useInstagramStore } from './store/useInstagramStore';
import { Header } from './components/Navigation/Header';
import { BottomNav } from './components/Navigation/BottomNav';
import { MobileFrame } from './components/Navigation/MobileFrame';
import { HomeFeed } from './components/Feed/HomeFeed';
import { ProfileScreen } from './components/Profile/ProfileScreen';
import { DMInboxScreen } from './components/DirectMessages/DMInboxScreen';
import { NotificationsScreen } from './components/Notifications/NotificationsScreen';
import { ExploreScreen } from './components/Explore/ExploreScreen';
import { DashboardModal } from './components/CustomizationDashboard/DashboardModal';
import { StoryViewerModal } from './components/Story/StoryViewerModal';
import { PostDetailModal } from './components/PostModal/PostDetailModal';
import { AccountSwitcherModal } from './components/Profile/AccountSwitcherModal';
import { AddProfileModal } from './components/Profile/AddProfileModal';

export default function App() {
  const { activeTab, themeMode } = useInstagramStore();

  useEffect(() => {
    // Apply theme mode to document HTML element
    if (themeMode === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [themeMode]);

  return (
    <MobileFrame>
      <div
        className={`min-h-screen flex flex-col justify-between selection:bg-pink-500 selection:text-white transition-colors duration-200 ${
          themeMode === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
        }`}
      >
        {/* Header Bar */}
        {activeTab !== 'dms' && <Header />}

        {/* Main View Area */}
        <main className="flex-1 w-full relative">
          {activeTab === 'home' && <HomeFeed />}
          {activeTab === 'search' && <ExploreScreen />}
          {activeTab === 'reels' && <ExploreScreen />}
          {activeTab === 'notifications' && <NotificationsScreen />}
          {activeTab === 'profile' && <ProfileScreen />}
          {activeTab === 'dms' && <DMInboxScreen />}
          {activeTab === 'dashboard' && <DashboardModal />}
        </main>

        {/* Bottom Tab Bar (shown unless in dashboard or story viewer) */}
        {activeTab !== 'dashboard' && <BottomNav />}

        {/* Modals */}
        <StoryViewerModal />
        <PostDetailModal />
        <AccountSwitcherModal />
        <AddProfileModal />
      </div>
    </MobileFrame>
  );
}
