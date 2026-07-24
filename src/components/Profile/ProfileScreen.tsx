import React, { useState } from 'react';
import {
  Grid,
  Film,
  Bookmark,
  Globe,
  Settings,
  Plus,
  Heart,
  MessageCircle,
  Check,
  UserPlus
} from 'lucide-react';
import { useInstagramStore } from '../../store/useInstagramStore';
import { formatNumber } from '../../utils/formatters';

export const ProfileScreen: React.FC = () => {
  const {
    profile,
    posts,
    themeMode,
    setActiveTab,
    setActivePostModalId,
    setShowAccountSwitcherModal,
    setShowAddProfileModal
  } = useInstagramStore();
  const [activeTabGrid, setActiveTabGrid] = useState<'posts' | 'reels' | 'saved'>('posts');
  const [copiedShare, setCopiedShare] = useState(false);

  // Filter posts belonging to profile
  const userPosts = posts.filter((p) => p.username === profile.username);

  const handleShareProfile = () => {
    navigator.clipboard.writeText(`https://instagram.com/${profile.username}`);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  return (
    <div
      className={`w-full max-w-lg mx-auto pb-12 transition-colors ${
        themeMode === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
      }`}
    >
      {/* Top Header Bar for Profile */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-1.5 font-bold text-lg">
          <span>{profile.username}</span>
          {profile.isVerified && (
            <span className="bg-sky-500 text-white rounded-full p-0.5 text-[10px]">
              <Check className="w-2.5 h-2.5 stroke-[3]" />
            </span>
          )}
        </div>

        <button
          onClick={() => setActiveTab('dashboard')}
          className="p-1 hover:opacity-70 transition-opacity text-pink-600 dark:text-pink-400"
          title="Customization Dashboard"
        >
          <Settings className="w-6 h-6" />
        </button>
      </div>

      {/* Main Profile Info Header */}
      <div className="p-4">
        <div className="flex items-center justify-between gap-4 mb-4">
          {/* Avatar with Story Ring */}
          <div className="flex flex-col items-center gap-1.5">
            <div
              className="relative cursor-pointer group"
              onClick={() => setActiveTab('dashboard')}
              title="Change Avatar in Dashboard"
            >
              <div className="p-1 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600">
                <img
                  src={profile.avatarUrl}
                  alt={profile.displayName}
                  className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-2 border-white dark:border-black"
                />
              </div>
              <div className="absolute bottom-0 right-0 bg-sky-500 text-white p-1 rounded-full border-2 border-white dark:border-black">
                <Plus className="w-3.5 h-3.5 stroke-[3]" />
              </div>
            </div>

            {/* Tiny profile matching main profile picture */}
            <div className="flex items-center gap-1 mt-0.5 px-1.5 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700/60">
              <img
                src={profile.avatarUrl}
                alt={profile.displayName}
                className="w-4 h-4 rounded-full object-cover"
              />
              <span className="text-[10px] font-medium text-zinc-600 dark:text-zinc-300 max-w-[70px] truncate">
                @{profile.username}
              </span>
            </div>
          </div>

          {/* Stats Column */}
          <div className="flex-1 flex justify-around text-center">
            <div className="flex flex-col">
              <span className="font-bold text-base md:text-lg">
                {formatNumber(profile.postsCount)}
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">Posts</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base md:text-lg">
                {formatNumber(profile.followersCount)}
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">Followers</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base md:text-lg">
                {formatNumber(profile.followingCount)}
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">Following</span>
            </div>
          </div>
        </div>

        {/* Name, Category & Bio */}
        <div className="space-y-1 text-sm mb-4">
          <div className="font-bold text-base">{profile.displayName}</div>
          {profile.category && (
            <div className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
              {profile.category}
            </div>
          )}
          <p className="whitespace-pre-line text-zinc-800 dark:text-zinc-200 leading-snug">
            {profile.bio}
          </p>
          {profile.website && (
            <a
              href={profile.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 font-semibold text-sky-600 dark:text-sky-400 hover:underline text-xs"
            >
              <Globe className="w-3.5 h-3.5" />
              {profile.website.replace(/^https?:\/\//, '')}
            </a>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold border transition-colors ${
              themeMode === 'dark'
                ? 'bg-zinc-800 border-zinc-700 text-white hover:bg-zinc-700'
                : 'bg-zinc-100 border-zinc-200 text-black hover:bg-zinc-200'
            }`}
          >
            Edit Profile
          </button>

          <button
            onClick={handleShareProfile}
            className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold border transition-colors ${
              themeMode === 'dark'
                ? 'bg-zinc-800 border-zinc-700 text-white hover:bg-zinc-700'
                : 'bg-zinc-100 border-zinc-200 text-black hover:bg-zinc-200'
            }`}
          >
            {copiedShare ? 'Copied Link!' : 'Share Profile'}
          </button>

          <button
            onClick={() => setActiveTab('dashboard')}
            className={`p-1.5 rounded-lg border transition-colors ${
              themeMode === 'dark'
                ? 'bg-zinc-800 border-zinc-700 text-white hover:bg-zinc-700'
                : 'bg-zinc-100 border-zinc-200 text-black hover:bg-zinc-200'
            }`}
            title="Customization Options"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>

        {/* Story Highlights Row */}
        <div className="flex items-center gap-4 overflow-x-auto no-scrollbar pb-2 mb-4">
          <div className="flex flex-col items-center gap-1 min-w-[64px]" onClick={() => setActiveTab('dashboard')}>
            <div className="w-14 h-14 rounded-full border border-dashed border-zinc-400 dark:border-zinc-600 flex items-center justify-center cursor-pointer hover:border-pink-500">
              <Plus className="w-5 h-5 text-zinc-500" />
            </div>
            <span className="text-[11px] text-zinc-500">New</span>
          </div>

          {['Kyoto ⛩️', 'NYC 🏙️', 'Alps 🏔️', 'Paris ☕'].map((highlight, idx) => (
            <div key={idx} className="flex flex-col items-center gap-1 min-w-[64px]">
              <div className="p-0.5 rounded-full border border-zinc-300 dark:border-zinc-700">
                <img
                  src={
                    posts[idx]?.media[0] ||
                    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=200'
                  }
                  alt={highlight}
                  className="w-14 h-14 rounded-full object-cover"
                />
              </div>
              <span className="text-[11px] font-medium truncate max-w-[64px]">
                {highlight}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Grid View Selector Tabs */}
      <div className="flex border-t border-zinc-200 dark:border-zinc-800">
        <button
          onClick={() => setActiveTabGrid('posts')}
          className={`flex-1 py-3 flex justify-center items-center gap-2 border-b-2 transition-colors ${
            activeTabGrid === 'posts'
              ? 'border-black dark:border-white text-black dark:text-white'
              : 'border-transparent text-zinc-400'
          }`}
        >
          <Grid className="w-5 h-5" />
        </button>

        <button
          onClick={() => setActiveTabGrid('reels')}
          className={`flex-1 py-3 flex justify-center items-center gap-2 border-b-2 transition-colors ${
            activeTabGrid === 'reels'
              ? 'border-black dark:border-white text-black dark:text-white'
              : 'border-transparent text-zinc-400'
          }`}
        >
          <Film className="w-5 h-5" />
        </button>

        <button
          onClick={() => setActiveTabGrid('saved')}
          className={`flex-1 py-3 flex justify-center items-center gap-2 border-b-2 transition-colors ${
            activeTabGrid === 'saved'
              ? 'border-black dark:border-white text-black dark:text-white'
              : 'border-transparent text-zinc-400'
          }`}
        >
          <Bookmark className="w-5 h-5" />
        </button>
      </div>

      {/* 3-Column Post Grid */}
      <div className="grid grid-cols-3 gap-0.5 bg-zinc-200 dark:bg-zinc-800">
        {userPosts.map((post) => (
          <div
            key={post.id}
            onClick={() => setActivePostModalId(post.id)}
            className="relative aspect-square bg-zinc-900 cursor-pointer overflow-hidden group"
          >
            <img
              src={post.media[0]}
              alt="Grid item"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />

            {/* Carousel indicator badge */}
            {post.media.length > 1 && (
              <div className="absolute top-1.5 right-1.5 text-white drop-shadow-md">
                <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z" />
                </svg>
              </div>
            )}

            {/* Hover overlay with likes and comments */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 text-white font-bold text-sm">
              <div className="flex items-center gap-1">
                <Heart className="w-4 h-4 fill-white" />
                <span>{formatNumber(post.likesCount)}</span>
              </div>
              <div className="flex items-center gap-1">
                <MessageCircle className="w-4 h-4 fill-white -scale-x-100" />
                <span>{post.comments.length}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
