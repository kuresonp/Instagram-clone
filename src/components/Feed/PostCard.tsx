import React, { useState, useRef, useEffect } from 'react';
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  Smile,
  Trash2,
  Check,
  Volume2,
  VolumeX,
  Play,
  Pause
} from 'lucide-react';
import { Post } from '../../types';
import { useInstagramStore } from '../../store/useInstagramStore';
import { formatNumber } from '../../utils/formatters';

interface PostCardProps {
  post: Post;
  onOpenDetail?: () => void;
}

export const PostCard: React.FC<PostCardProps> = ({ post, onOpenDetail }) => {
  const {
    themeMode,
    profile,
    toggleLikePost,
    toggleBookmarkPost,
    addComment,
    toggleLikeComment,
    deleteComment,
    deletePost
  } = useInstagramStore();

  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [commentText, setCommentText] = useState('');
  const [showHeartAnimation, setShowHeartAnimation] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showAllComments, setShowAllComments] = useState(false);

  // Video Autoplay & Audio State
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const currentMediaUrl = post.media[currentMediaIndex] || '';

  // Determine if current media is a video
  const isVideoMedia =
    !videoError &&
    (post.isVideo ||
      post.isReel ||
      /\.(mp4|webm|ogg|mov|m4v)($|\?)/i.test(currentMediaUrl) ||
      currentMediaUrl.startsWith('data:video') ||
      currentMediaUrl.includes('gtv-videos-bucket') ||
      currentMediaUrl.includes('mixkit.co'));

  // Autoplay video when scrolled into view
  useEffect(() => {
    if (!isVideoMedia) return;

    const video = videoRef.current;
    if (!video) return;

    let isSubscribed = true;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
            const playPromise = video.play();
            if (playPromise !== undefined) {
              playPromise
                .then(() => {
                  if (isSubscribed) setIsPlaying(true);
                })
                .catch(() => {
                  if (isSubscribed) setIsPlaying(false);
                });
            }
          } else {
            try {
              video.pause();
            } catch {
              // ignore pause exception during play interruption
            }
            if (isSubscribed) setIsPlaying(false);
          }
        });
      },
      { threshold: [0.1, 0.4, 0.8] }
    );

    observer.observe(video);

    return () => {
      isSubscribed = false;
      observer.disconnect();
      try {
        video.pause();
      } catch {
        // ignore
      }
    };
  }, [isVideoMedia, currentMediaIndex, currentMediaUrl]);

  const handleTogglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    } else {
      try {
        video.pause();
      } catch {
        // ignore
      }
      setIsPlaying(false);
    }
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted((prev) => !prev);
  };

  const handleDoubleTap = () => {
    if (!post.isLiked) {
      toggleLikePost(post.id);
    }
    setShowHeartAnimation(true);
    setTimeout(() => setShowHeartAnimation(false), 900);
  };

  const handleAddCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(post.id, commentText.trim());
    setCommentText('');
  };

  // Compute total comment count (or use custom post.commentsCount, or generate between 50 and 1000)
  const defaultRandomCommentsCount =
    (post.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) * 19 + 71) % 951 + 50;
  const totalCommentsCount =
    post.commentsCount !== undefined
      ? post.commentsCount
      : Math.max(post.comments.length, defaultRandomCommentsCount);

  return (
    <article
      className={`border-b transition-colors ${
        themeMode === 'dark'
          ? 'bg-black border-zinc-800 text-white'
          : 'bg-white border-zinc-200 text-black'
      }`}
    >
      {/* Post Header */}
      <div className="flex items-center justify-between px-3 py-2.5">
        <div className="flex items-center gap-2.5">
          <div className="p-0.5 rounded-full bg-gradient-to-tr from-amber-500 to-purple-600">
            <img
              src={post.userAvatar}
              alt={post.username}
              className="w-8 h-8 rounded-full object-cover border border-white dark:border-black"
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="font-semibold text-sm hover:underline cursor-pointer">
                {post.username}
              </span>
              {post.isVerified && (
                <span className="bg-sky-500 text-white rounded-full p-0.5 text-[9px] leading-none">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </span>
              )}
            </div>
            {post.subTitle ? (
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400 font-normal">
                {post.subTitle}
              </span>
            ) : (
              post.location && (
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400 font-normal">
                  {post.location}
                </span>
              )
            )}
          </div>
        </div>

        {/* Header Right: Timestamp & 3 dots menu */}
        <div className="flex items-center gap-2 relative">
          <span className="text-xs text-zinc-500 dark:text-zinc-400 font-normal">
            {post.timestamp}
          </span>
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1 hover:opacity-70 transition-opacity"
          >
            <MoreHorizontal className="w-5 h-5 text-zinc-600 dark:text-zinc-300" />
          </button>

          {showMenu && (
            <div
              className={`absolute right-0 top-8 z-20 w-44 rounded-xl shadow-xl border p-1 text-sm ${
                themeMode === 'dark' ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-zinc-200 text-black'
              }`}
            >
              <button
                onClick={() => {
                  deletePost(post.id);
                  setShowMenu(false);
                }}
                className="w-full text-left px-3 py-2 text-red-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg flex items-center gap-2 font-medium"
              >
                <Trash2 className="w-4 h-4" /> Delete Post
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Post Media (Single or Carousel) */}
      <div
        className="relative bg-zinc-900 aspect-[4/5] select-none group overflow-hidden cursor-pointer flex items-center justify-center"
        onDoubleClick={handleDoubleTap}
      >
        {isVideoMedia ? (
          <div className="relative w-full h-full flex items-center justify-center bg-black overflow-hidden">
            <video
              ref={videoRef}
              src={currentMediaUrl}
              loop
              playsInline
              muted={isMuted}
              onError={() => setVideoError(true)}
              className="w-full h-full object-cover"
              onClick={handleTogglePlay}
            />

            {/* Play/Pause state button overlay */}
            {!isPlaying && (
              <button
                onClick={handleTogglePlay}
                className="absolute inset-0 flex items-center justify-center bg-black/30 text-white transition-opacity"
              >
                <div className="p-3.5 rounded-full bg-black/60 text-white backdrop-blur-md shadow-2xl hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 fill-white ml-1" />
                </div>
              </button>
            )}

            {/* Mute / Unmute Button in bottom right */}
            <button
              onClick={handleToggleMute}
              className="absolute bottom-3 right-3 p-2 rounded-full bg-black/70 text-white hover:bg-black/90 transition-colors backdrop-blur-md z-10 shadow-lg"
              title={isMuted ? 'Unmute video' : 'Mute video'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        ) : (
          <img
            src={currentMediaUrl}
            alt={`Post by ${post.username}`}
            className="w-full h-full object-cover"
          />
        )}

        {/* Video / Reel clapper icon at top right */}
        {(post.isReel || post.isVideo || isVideoMedia) && (
          <div className="absolute top-3 right-3 text-white drop-shadow-lg z-10 pointer-events-none">
            <svg
              className="w-6 h-6 fill-white drop-shadow"
              viewBox="0 0 24 24"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
            </svg>
          </div>
        )}

        {/* White Subtitle Pill Overlay (from screenshot) */}
        {post.overlayCaption && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 max-w-[90%] px-4 py-2 bg-white text-black font-bold text-lg rounded-xl shadow-2xl tracking-tight text-center border border-zinc-200">
            {post.overlayCaption}
          </div>
        )}

        {/* Big Heart Animation on Double Tap */}
        {showHeartAnimation && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 pointer-events-none animate-ping">
            <Heart className="w-24 h-24 text-white fill-white drop-shadow-2xl scale-125 transition-all" />
          </div>
        )}

        {/* Carousel Navigation Arrows */}
        {post.media.length > 1 && (
          <>
            {currentMediaIndex > 0 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentMediaIndex((prev) => prev - 1);
                }}
                className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors shadow-md"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            {currentMediaIndex < post.media.length - 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentMediaIndex((prev) => prev + 1);
                }}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors shadow-md"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}

            {/* Carousel Index Badge */}
            <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-black/70 text-white text-xs font-semibold backdrop-blur-md">
              {currentMediaIndex + 1}/{post.media.length}
            </div>
          </>
        )}
      </div>

      {/* Carousel Dots */}
      {post.media.length > 1 && (
        <div className="flex justify-center gap-1 py-1.5">
          {post.media.map((_, idx) => (
            <span
              key={idx}
              className={`w-1.5 h-1.5 rounded-full transition-all ${
                idx === currentMediaIndex
                  ? 'bg-sky-500 scale-125'
                  : 'bg-zinc-300 dark:bg-zinc-700'
              }`}
            />
          ))}
        </div>
      )}

      {/* Action Bar */}
      <div className="flex items-center justify-between px-3 pt-2">
        <div className="flex items-center gap-4">
          <button
            onClick={() => toggleLikePost(post.id)}
            className="hover:opacity-70 transition-opacity p-0.5"
            title="Like post"
          >
            <Heart
              className={`w-6 h-6 transition-colors ${
                post.isLiked ? 'text-red-500 fill-red-500' : ''
              }`}
            />
          </button>

          <button
            onClick={() => setShowAllComments(!showAllComments)}
            className="hover:opacity-70 transition-opacity p-0.5 flex items-center gap-1.5"
            title={`${formatNumber(totalCommentsCount)} comments`}
          >
            <MessageCircle className="w-6 h-6 -scale-x-100" />
            <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
              {formatNumber(totalCommentsCount)}
            </span>
          </button>

          <button className="hover:opacity-70 transition-opacity p-0.5">
            <Send className="w-6 h-6 -rotate-12" />
          </button>
        </div>

        <button
          onClick={() => toggleBookmarkPost(post.id)}
          className="hover:opacity-70 transition-opacity p-0.5"
        >
          <Bookmark
            className={`w-6 h-6 ${post.isBookmarked ? 'fill-current' : ''}`}
          />
        </button>
      </div>

      {/* Likes & Comments Count Row */}
      <div className="px-3 pt-1.5 flex items-center justify-between font-semibold text-sm">
        <span>{formatNumber(post.likesCount)} likes</span>
        <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          {formatNumber(totalCommentsCount)} comments
        </span>
      </div>

      {/* Caption */}
      {post.caption && (
        <div className="px-3 pt-1 text-sm leading-snug">
          <span className="font-semibold mr-1.5">{post.username}</span>
          <span className="whitespace-pre-line">{post.caption}</span>
        </div>
      )}

      {/* Comments Section */}
      <div className="px-3 pt-1 space-y-1">
        <button
          onClick={() => setShowAllComments(!showAllComments)}
          className="text-xs text-zinc-500 dark:text-zinc-400 font-semibold hover:underline block pt-0.5"
        >
          {showAllComments
            ? `Hide comments (${formatNumber(totalCommentsCount)})`
            : `View all ${formatNumber(totalCommentsCount)} comments`}
        </button>

        {(showAllComments ? post.comments : post.comments.slice(0, 2)).map((c) => (
          <div key={c.id} className="flex items-center justify-between text-xs group py-0.5">
            <div className="flex-1 pr-2">
              <span className="font-semibold mr-1.5">{c.username}</span>
              <span className="text-zinc-700 dark:text-zinc-300">{c.text}</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => toggleLikeComment(post.id, c.id)}
                className="p-0.5 text-zinc-400 hover:text-red-500 transition-colors"
                title="Like comment"
              >
                <Heart className={`w-3 h-3 ${c.isLiked ? 'fill-red-500 text-red-500' : ''}`} />
              </button>
              <button
                onClick={() => deleteComment(post.id, c.id)}
                className="p-0.5 text-zinc-400 hover:text-red-500 transition-colors"
                title="Delete comment"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Relative Timestamp */}
      <div className="px-3 pt-1 pb-2">
        <span className="text-[10px] text-zinc-400 dark:text-zinc-500 uppercase tracking-wide">
          {post.timestamp}
        </span>
      </div>

      {/* Add Comment Form */}
      <form
        onSubmit={handleAddCommentSubmit}
        className={`flex items-center justify-between px-3 py-2 border-t text-xs ${
          themeMode === 'dark' ? 'border-zinc-800/80' : 'border-zinc-100'
        }`}
      >
        <div className="flex items-center gap-2 flex-1">
          <Smile className="w-4 h-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Add a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            className="w-full bg-transparent focus:outline-none placeholder-zinc-400"
          />
        </div>

        <button
          type="submit"
          disabled={!commentText.trim()}
          className="font-semibold text-sky-500 disabled:opacity-40 hover:text-sky-600 transition-colors ml-2"
        >
          Post
        </button>
      </form>
    </article>
  );
};
