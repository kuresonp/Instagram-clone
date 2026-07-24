import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Heart, Send } from 'lucide-react';
import { useInstagramStore } from '../../store/useInstagramStore';

export const StoryViewerModal: React.FC = () => {
  const { stories, profile, activeStoryIndex, closeStoryViewer, markStorySeen } = useInstagramStore();
  const [progress, setProgress] = useState(0);

  const currentStory = activeStoryIndex !== null ? stories[activeStoryIndex] : null;
  const currentStoryId = currentStory?.id;

  const handleNext = () => {
    if (activeStoryIndex !== null && activeStoryIndex < stories.length - 1) {
      useInstagramStore.getState().openStoryViewer(activeStoryIndex + 1);
    } else {
      closeStoryViewer();
    }
  };

  const handlePrev = () => {
    if (activeStoryIndex !== null && activeStoryIndex > 0) {
      useInstagramStore.getState().openStoryViewer(activeStoryIndex - 1);
    }
  };

  useEffect(() => {
    if (!currentStoryId) return;

    markStorySeen(currentStoryId);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          return 100;
        }
        return prev + 2;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [activeStoryIndex, currentStoryId]);

  useEffect(() => {
    if (progress >= 100) {
      handleNext();
    }
  }, [progress]);

  if (activeStoryIndex === null || !currentStory) return null;

  const isUserStory = currentStory.isUserStory || currentStory.username === 'Your story' || currentStory.username === profile.username;
  const displayAvatar = isUserStory ? profile.avatarUrl : currentStory.userAvatar;

  return (
    <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-0 md:p-4">
      <div className="relative w-full max-w-sm h-full md:h-[90vh] md:max-h-[750px] bg-black md:rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xl">
        {/* Top Progress Bar & Header */}
        <div className="absolute top-0 left-0 right-0 z-20 p-3 bg-gradient-to-b from-black/80 via-black/40 to-transparent">
          {/* Progress Bars */}
          <div className="flex items-center gap-1 mb-3">
            {stories.map((story, i) => (
              <div key={story.id} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white transition-all duration-100 ease-linear"
                  style={{
                    width:
                      i < activeStoryIndex
                        ? '100%'
                        : i === activeStoryIndex
                        ? `${progress}%`
                        : '0%'
                  }}
                />
              </div>
            ))}
          </div>

          {/* User Info Bar */}
          <div className="flex items-center justify-between text-white">
            <div className="flex items-center gap-2">
              <img
                src={displayAvatar}
                alt={currentStory.username}
                className="w-8 h-8 rounded-full object-cover border border-white/50"
              />
              <span className="font-semibold text-sm">{currentStory.username}</span>
              <span className="text-xs text-white/70">{currentStory.timestamp}</span>
            </div>

            <button
              onClick={closeStoryViewer}
              className="p-1 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Story Media */}
        <div className="relative w-full h-full flex items-center justify-center bg-zinc-900">
          <img
            src={currentStory.mediaUrl}
            alt="Story content"
            className="w-full h-full object-cover"
          />

          {/* Navigation Click Zones */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-16 bottom-20 w-1/3 z-10 flex items-center justify-start p-2 opacity-0 hover:opacity-100 transition-opacity text-white"
          >
            <ChevronLeft className="w-8 h-8 drop-shadow-md" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-0 top-16 bottom-20 w-1/3 z-10 flex items-center justify-end p-2 opacity-0 hover:opacity-100 transition-opacity text-white"
          >
            <ChevronRight className="w-8 h-8 drop-shadow-md" />
          </button>
        </div>

        {/* Bottom Reply Bar */}
        <div className="absolute bottom-0 left-0 right-0 z-20 p-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-center gap-2 text-white">
          <input
            type="text"
            placeholder={`Reply to ${currentStory.username}...`}
            className="flex-1 bg-zinc-800/80 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 text-xs text-white placeholder-zinc-400 focus:outline-none"
          />
          <button className="p-2 text-white hover:text-pink-400 transition-colors">
            <Heart className="w-6 h-6" />
          </button>
          <button className="p-2 text-white hover:text-sky-400 transition-colors">
            <Send className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};
