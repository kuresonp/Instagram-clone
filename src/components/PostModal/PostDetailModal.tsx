import React from 'react';
import { X } from 'lucide-react';
import { useInstagramStore } from '../../store/useInstagramStore';
import { PostCard } from '../Feed/PostCard';

export const PostDetailModal: React.FC = () => {
  const { activePostModalId, posts, exploreGrid, setActivePostModalId, themeMode } = useInstagramStore();

  if (!activePostModalId) return null;

  // Check if it's a feed post or explore item
  let matchedPost = posts.find((p) => p.id === activePostModalId);

  if (!matchedPost && activePostModalId.startsWith('explore_')) {
    const expId = activePostModalId.replace('explore_', '');
    const expItem = exploreGrid.find((e) => e.id === expId);
    if (expItem) {
      matchedPost = {
        id: `exp_post_${expItem.id}`,
        username: 'explore_feature',
        userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
        media: [expItem.mediaUrl],
        likesCount: expItem.likesCount,
        isLiked: false,
        caption: 'Featured on Explore page ✨',
        comments: [],
        timestamp: '1 DAY AGO',
        isVerified: true
      };
    }
  }

  if (!matchedPost) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-3 md:p-6 backdrop-blur-sm">
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl">
        <button
          onClick={() => setActivePostModalId(null)}
          className="absolute top-3 right-3 z-30 p-1.5 rounded-full bg-black/60 text-white hover:bg-black transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <PostCard post={matchedPost} />
      </div>
    </div>
  );
};
