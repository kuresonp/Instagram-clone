import React from 'react';
import { Plus, UserPlus, Play } from 'lucide-react';
import { useInstagramStore } from '../../store/useInstagramStore';

export const StoryBar: React.FC = () => {
  const { stories, profile, themeMode, openStoryViewer, setActiveTab } = useInstagramStore();

  return (
    <div
      className={`py-3 px-3 border-b flex items-center gap-4 overflow-x-auto no-scrollbar transition-colors ${
        themeMode === 'dark' ? 'border-zinc-800 bg-black text-white' : 'border-zinc-200 bg-white text-black'
      }`}
    >
      {/* Add Story / Your Story */}
      <div className="flex flex-col items-center gap-1.5 cursor-pointer min-w-[72px]" onClick={() => setActiveTab('dashboard')}>
        <div className="relative">
          <img
            src={profile.avatarUrl}
            alt="Your story"
            className="w-[68px] h-[68px] rounded-full object-cover border border-zinc-200 dark:border-zinc-800 p-0.5"
          />
          <div className="absolute bottom-0 right-0 bg-sky-500 text-white rounded-full p-1 border-2 border-white dark:border-black shadow-sm">
            <Plus className="w-3.5 h-3.5 stroke-[3]" />
          </div>
        </div>
        <span className="text-[12px] font-normal truncate max-w-[72px] text-zinc-700 dark:text-zinc-300">
          Your story
        </span>
      </div>

      {/* Story List */}
      {stories.map((story, index) => {
        const isUser = story.isUserStory || story.username === 'Your story' || story.username === profile.username;
        const avatarUrl = isUser ? profile.avatarUrl : story.userAvatar;

        return (
          <div
            key={story.id}
            onClick={() => openStoryViewer(index)}
            className="flex flex-col items-center gap-1.5 cursor-pointer min-w-[72px] group"
          >
            <div className="relative">
              <div
                className={`p-[2.5px] rounded-full transition-transform group-hover:scale-105 ${
                  story.hasUnseen
                    ? 'bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600'
                    : 'bg-zinc-300 dark:bg-zinc-700'
                }`}
              >
                <div className="p-0.5 bg-white dark:bg-black rounded-full relative">
                  <img
                    src={avatarUrl}
                    alt={story.username}
                    className="w-[62px] h-[62px] rounded-full object-cover"
                  />
                  {story.badgeType === 'play' && (
                    <div className="absolute inset-0 m-auto w-6 h-6 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center text-white">
                      <Play className="w-3 h-3 fill-white ml-0.5" />
                    </div>
                  )}
                </div>
              </div>

              {/* Story Badge Icon (e.g., user add icon badge like in screenshot) */}
              {story.badgeType === 'user' && (
                <div className="absolute bottom-0 right-1 bg-white dark:bg-zinc-900 text-black dark:text-white rounded-full p-1 border border-zinc-300 dark:border-zinc-700 shadow-md">
                  <UserPlus className="w-3 h-3 stroke-[2.5]" />
                </div>
              )}
            </div>

            <span className="text-[12px] font-normal truncate max-w-[74px] tracking-tight">
              {story.username}
            </span>
          </div>
        );
      })}
    </div>
  );
};
