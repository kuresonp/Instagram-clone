import React from 'react';
import { StoryBar } from './StoryBar';
import { PostCard } from './PostCard';
import { PullToRefresh } from './PullToRefresh';
import { useInstagramStore } from '../../store/useInstagramStore';
import { PlusCircle, RefreshCw } from 'lucide-react';

export const HomeFeed: React.FC = () => {
  const { posts, profile, setActiveTab, shuffleAndRefreshFeed } = useInstagramStore();
  const [isRefreshing, setIsRefreshing] = React.useState(false);

  const handleRefreshFeed = async () => {
    setIsRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    shuffleAndRefreshFeed();
    setIsRefreshing(false);
  };

  // Exclude pictures/posts uploaded on user's own profile page
  const homeFeedPosts = posts.filter((post) => post.username !== profile.username);

  return (
    <PullToRefresh onRefresh={handleRefreshFeed}>
      <div className="w-full max-w-lg mx-auto pb-6">
        {/* Quick Refresh & Photo Swap Bar */}
        <div className="flex items-center justify-between px-4 py-2 bg-zinc-50 dark:bg-zinc-900/60 border-b border-zinc-200/70 dark:border-zinc-800/70 text-xs text-zinc-500">
          <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
            Pull down to refresh feed photos
          </span>
          <button
            onClick={handleRefreshFeed}
            disabled={isRefreshing}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-200/80 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-semibold text-[11px] hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-all active:scale-95 disabled:opacity-50"
          >
            <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin text-pink-500' : ''}`} />
            <span>{isRefreshing ? 'Swapping...' : 'Swap Photos'}</span>
          </button>
        </div>

        {/* Stories Tray */}
        <StoryBar />

        {/* Posts Feed */}
        {homeFeedPosts.length > 0 ? (
          <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {homeFeedPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center p-12 text-center text-zinc-500">
            <PlusCircle className="w-12 h-12 mb-3 stroke-1 text-pink-500" />
            <p className="font-semibold text-lg text-black dark:text-white">No Posts Yet</p>
            <p className="text-xs max-w-xs mt-1 mb-4">
              Use the Customization Dashboard to add, edit, or customize feed posts instantly!
            </p>
            <button
              onClick={() => setActiveTab('dashboard')}
              className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl text-xs font-semibold shadow-md hover:opacity-90 transition-opacity"
            >
              Open Dashboard
            </button>
          </div>
        )}
      </div>
    </PullToRefresh>
  );
};
