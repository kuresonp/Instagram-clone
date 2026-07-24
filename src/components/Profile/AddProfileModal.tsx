import React, { useState } from 'react';
import { X, Check, Upload, UserPlus, Sparkles, ShieldCheck } from 'lucide-react';
import { useInstagramStore } from '../../store/useInstagramStore';

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600'
];

const PRESET_TEMPLATES = [
  {
    label: '🎮 Gamer / Streamer',
    username: 'apex_legend_99',
    displayName: 'Aero Gaming',
    category: 'Gamer',
    bio: '🔴 Streaming live every day at 8PM\nPro FPS Player & Content Creator 🏆\nDiscord server in bio ⬇️',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600',
    isVerified: true
  },
  {
    label: '🌿 Lifestyle Vlogger',
    username: 'clara_mindful',
    displayName: 'Clara Wellness',
    category: 'Health/Beauty',
    bio: 'Mindful living & plant-based recipes 🧘‍♀️🌱\nSelf-care & daily routine inspo ✨',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600',
    isVerified: false
  },
  {
    label: '🚀 Tech Founder',
    username: 'dev_samantha',
    displayName: 'Samantha Chen',
    category: 'Entrepreneur',
    bio: 'Building the future of AI & Web apps ⚡️\nEx-Google | Angel Investor 💼',
    avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=600',
    isVerified: true
  }
];

export const AddProfileModal: React.FC = () => {
  const { showAddProfileModal, setShowAddProfileModal, addProfileAccount, themeMode } =
    useInstagramStore();

  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [category, setCategory] = useState('Digital Creator');
  const [bio, setBio] = useState('');
  const [website, setWebsite] = useState('');
  const [avatarUrl, setAvatarUrl] = useState(PRESET_AVATARS[0]);
  const [customAvatarInput, setCustomAvatarInput] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [followersCount, setFollowersCount] = useState('1250');
  const [followingCount, setFollowingCount] = useState('320');

  if (!showAddProfileModal) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          setAvatarUrl(uploadEvent.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleApplyTemplate = (tpl: typeof PRESET_TEMPLATES[0]) => {
    setUsername(tpl.username);
    setDisplayName(tpl.displayName);
    setCategory(tpl.category);
    setBio(tpl.bio);
    setAvatarUrl(tpl.avatarUrl);
    setIsVerified(tpl.isVerified);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalAvatar = customAvatarInput.trim() || avatarUrl;
    const finalUsername = username.trim().toLowerCase().replace(/\s+/g, '_') || `user_${Date.now()}`;

    addProfileAccount({
      username: finalUsername,
      displayName: displayName.trim() || 'New Account',
      category: category.trim(),
      bio: bio.trim(),
      website: website.trim(),
      avatarUrl: finalAvatar,
      isVerified,
      followersCount: parseInt(followersCount, 10) || 0,
      followingCount: parseInt(followingCount, 10) || 0,
      postsCount: 0
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 md:p-6 overflow-y-auto">
      <div
        className={`w-full max-w-lg rounded-2xl shadow-2xl border transition-colors my-auto max-h-[90vh] flex flex-col ${
          themeMode === 'dark'
            ? 'bg-zinc-900 border-zinc-800 text-white'
            : 'bg-white border-zinc-200 text-zinc-900'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-sky-500" />
            <h2 className="text-lg font-bold">Add New Instagram Profile</h2>
          </div>
          <button
            onClick={() => setShowAddProfileModal(false)}
            className="p-1 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Content */}
        <form onSubmit={handleSubmit} className="p-4 space-y-4 overflow-y-auto flex-1">
          {/* Quick Preset Templates */}
          <div>
            <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1.5 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Quick Fill Presets
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {PRESET_TEMPLATES.map((tpl, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleApplyTemplate(tpl)}
                  className="px-2.5 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/60 hover:border-sky-500 text-left text-xs font-medium transition-all"
                >
                  {tpl.label}
                </button>
              ))}
            </div>
          </div>

          {/* Avatar Selection */}
          <div>
            <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-2">
              Profile Photo
            </label>

            <div className="flex items-center gap-4 mb-3">
              <img
                src={customAvatarInput.trim() || avatarUrl}
                alt="Selected preview"
                className="w-16 h-16 rounded-full object-cover border-2 border-sky-500 shadow-md"
              />

              <div className="flex-1 space-y-1.5">
                <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-sky-500 text-white text-xs font-semibold cursor-pointer hover:bg-sky-600 transition-colors">
                  <Upload className="w-3.5 h-3.5" />
                  Upload Photo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
                <div className="text-[11px] text-zinc-500">Or pick a preset below:</div>
              </div>
            </div>

            {/* Presets Grid */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {PRESET_AVATARS.map((url, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => {
                    setAvatarUrl(url);
                    setCustomAvatarInput('');
                  }}
                  className={`relative rounded-full p-0.5 flex-shrink-0 transition-transform ${
                    avatarUrl === url && !customAvatarInput ? 'ring-2 ring-sky-500 scale-105' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={url} alt={`Preset ${index}`} className="w-10 h-10 rounded-full object-cover" />
                </button>
              ))}
            </div>

            {/* Direct Avatar Image URL */}
            <input
              type="text"
              placeholder="Or paste image URL..."
              value={customAvatarInput}
              onChange={(e) => setCustomAvatarInput(e.target.value)}
              className="mt-2 w-full px-3 py-1.5 rounded-xl text-xs border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800 focus:outline-none focus:ring-1 focus:ring-sky-500"
            />
          </div>

          {/* Username & Display Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">
                Username (@)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-zinc-400 font-semibold text-xs">@</span>
                <input
                  type="text"
                  required
                  placeholder="creative_artist"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-7 pr-3 py-2 rounded-xl text-xs font-semibold border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800 focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">
                Display Name
              </label>
              <input
                type="text"
                required
                placeholder="Creative Studio"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs font-semibold border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800 focus:outline-none focus:ring-1 focus:ring-sky-500"
              />
            </div>
          </div>

          {/* Category & Verified Toggle */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
            <div>
              <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">
                Category
              </label>
              <input
                type="text"
                placeholder="Digital Creator, Photographer..."
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800 focus:outline-none focus:ring-1 focus:ring-sky-500"
              />
            </div>

            <div className="flex items-center justify-between p-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50">
              <span className="text-xs font-semibold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-sky-500" />
                Verified Badge
              </span>
              <button
                type="button"
                onClick={() => setIsVerified(!isVerified)}
                className={`w-10 h-6 rounded-full transition-colors relative ${
                  isVerified ? 'bg-sky-500' : 'bg-zinc-300 dark:bg-zinc-700'
                }`}
              >
                <span
                  className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${
                    isVerified ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Bio */}
          <div>
            <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">
              Bio
            </label>
            <textarea
              rows={3}
              placeholder="Write a brief bio..."
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800 focus:outline-none focus:ring-1 focus:ring-sky-500"
            />
          </div>

          {/* Website Link */}
          <div>
            <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">
              Website URL
            </label>
            <input
              type="url"
              placeholder="https://mywebsite.com"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800 focus:outline-none focus:ring-1 focus:ring-sky-500"
            />
          </div>

          {/* Initial Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">
                Followers Count
              </label>
              <input
                type="number"
                value={followersCount}
                onChange={(e) => setFollowersCount(e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800 focus:outline-none focus:ring-1 focus:ring-sky-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">
                Following Count
              </label>
              <input
                type="number"
                value={followingCount}
                onChange={(e) => setFollowingCount(e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800 focus:outline-none focus:ring-1 focus:ring-sky-500"
              />
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-2 flex gap-2">
            <button
              type="button"
              onClick={() => setShowAddProfileModal(false)}
              className="flex-1 py-2.5 rounded-xl text-xs font-semibold border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-sky-500 text-white hover:bg-sky-600 transition-colors shadow-lg shadow-sky-500/25 flex items-center justify-center gap-1.5"
            >
              <Check className="w-4 h-4 stroke-[2.5]" />
              Create & Switch Account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
