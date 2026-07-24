import React, { useState } from 'react';
import {
  Settings,
  User,
  Image as ImageIcon,
  Video,
  MessageCircle,
  Bell,
  RefreshCw,
  Plus,
  Trash2,
  Check,
  Sparkles,
  ArrowLeft,
  X,
  Sliders,
  Copy,
  Upload,
  FileImage,
  UserCheck,
  UserPlus,
  ChevronDown
} from 'lucide-react';
import { useInstagramStore } from '../../store/useInstagramStore';
import { PRESET_PROFILES } from '../../data/seedData';
import { Post, Comment, Story, DirectMessage } from '../../types';

export const DashboardModal: React.FC = () => {
  const {
    profile,
    profiles,
    switchProfile,
    setShowAccountSwitcherModal,
    setShowAddProfileModal,
    posts,
    stories,
    dmThreads,
    notifications,
    appName,
    themeMode,
    updateProfile,
    addPost,
    updatePost,
    deletePost,
    deleteComment,
    addStory,
    deleteStory,
    createDMThread,
    deleteDMThread,
    addDMMessage,
    deleteDMMessage,
    addNotification,
    deleteNotification,
    setAppName,
    setThemeMode,
    resetToDefaults,
    applyPresetProfile,
    setActiveTab
  } = useInstagramStore();

  const [activeTab, setActiveDashboardTab] = useState<
    'profile' | 'posts' | 'stories' | 'dms' | 'notifications' | 'presets'
  >('profile');

  // --- Profile State Forms ---
  const [profForm, setProfForm] = useState({ ...profile });

  // File upload helper function
  const readFilesAsDataURLs = (
    files: FileList | null,
    onSuccess: (dataUrls: string[]) => void
  ) => {
    if (!files || files.length === 0) return;
    const fileList = Array.from(files);
    const promises = fileList.map((file) => {
      return new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          if (e.target?.result) {
            resolve(e.target.result as string);
          } else {
            reject('Failed to read file');
          }
        };
        reader.onerror = () => reject('Error reading file');
        reader.readAsDataURL(file);
      });
    });

    Promise.all(promises)
      .then((urls) => onSuccess(urls))
      .catch((err) => console.error(err));
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(profForm);
    alert('Profile updated successfully!');
  };

  // --- Add Post State ---
  const [showAddPost, setShowAddPost] = useState(false);
  const [newPostMediaType, setNewPostMediaType] = useState<'photo' | 'video'>('photo');
  const [newPostMediaStr, setNewPostMediaStr] = useState('');
  const [uploadedPostMedia, setUploadedPostMedia] = useState<string[]>([]);
  const [newPostCaption, setNewPostCaption] = useState('');
  const [newPostLocation, setNewPostLocation] = useState('');
  const [newPostLikes, setNewPostLikes] = useState(1250);
  const [newPostTime, setNewPostTime] = useState('2 HOURS AGO');
  const [newPostComments, setNewPostComments] = useState<{ username: string; text: string }[]>([]);
  const [tempCommentUser, setTempCommentUser] = useState('');
  const [tempCommentText, setTempCommentText] = useState('');

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    const urlMedia = newPostMediaStr
      .split('\n')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const allMedia = [...uploadedPostMedia, ...urlMedia];
    const isVideoPost =
      newPostMediaType === 'video' ||
      allMedia.some((m) =>
        /\.(mp4|webm|ogg|mov|m4v)($|\?)/i.test(m) || m.startsWith('data:video') || m.includes('gtv-videos-bucket')
      );

    const defaultFallbackMedia = isVideoPost
      ? ['https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4']
      : ['https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1080'];

    addPost({
      username: profile.username,
      userAvatar: profile.avatarUrl,
      isVerified: profile.isVerified,
      location: newPostLocation,
      media: allMedia.length > 0 ? allMedia : defaultFallbackMedia,
      isVideo: isVideoPost,
      isReel: isVideoPost,
      likesCount: Number(newPostLikes),
      isLiked: false,
      caption: newPostCaption,
      comments: newPostComments.map((c, i) => ({
        id: `c_new_${i}`,
        username: c.username,
        text: c.text,
        timestamp: '1h',
        likesCount: 5,
        isLiked: false
      })),
      timestamp: newPostTime || 'JUST NOW'
    });

    setShowAddPost(false);
    setNewPostMediaType('photo');
    setNewPostMediaStr('');
    setUploadedPostMedia([]);
    setNewPostCaption('');
    setNewPostLocation('');
    setNewPostComments([]);
  };

  // --- Add Story State ---
  const [newStoryUser, setNewStoryUser] = useState(profile.username);
  const [newStoryMedia, setNewStoryMedia] = useState('');

  const handleCreateStory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStoryMedia.trim()) return;
    addStory({
      username: newStoryUser || profile.username,
      userAvatar: profile.avatarUrl,
      mediaUrl: newStoryMedia.trim(),
      timestamp: 'Just now',
      hasUnseen: true,
      isUserStory: newStoryUser === profile.username
    });
    setNewStoryMedia('');
  };

  // --- DM Manager State ---
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [newDMText, setNewDMText] = useState('');
  const [newDMSender, setNewDMSender] = useState<'me' | 'them'>('me');

  const selectedThread = dmThreads.find((t) => t.id === selectedThreadId);

  const handleAddDMInDashboard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedThread || !newDMText.trim()) return;
    addDMMessage(selectedThread.id, {
      sender: newDMSender,
      type: 'text',
      content: newDMText.trim(),
      timestamp: 'Just now',
      isRead: true
    });
    setNewDMText('');
  };

  // --- Add Notification State ---
  const [notifActorUser, setNotifActorUser] = useState('kai_travels');
  const [notifActorAvatar, setNotifActorAvatar] = useState('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200');
  const [notifType, setNotifType] = useState<'like' | 'comment' | 'follow' | 'mention'>('like');
  const [notifMessage, setNotifMessage] = useState('liked your post.');
  const [notifTargetMedia, setNotifTargetMedia] = useState('');

  const handleAddNotif = (e: React.FormEvent) => {
    e.preventDefault();
    addNotification({
      type: notifType,
      actorUsername: notifActorUser,
      actorAvatar: notifActorAvatar,
      message: notifMessage,
      targetMediaUrl: notifTargetMedia,
      timestamp: 'Just now',
      isFollowingBack: false,
      isRead: false
    });
  };

  return (
    <div
      className={`w-full max-w-2xl mx-auto min-h-screen p-4 pb-20 transition-colors ${
        themeMode === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
      }`}
    >
      {/* Top Header */}
      <div className="flex items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <Settings className="w-6 h-6 text-pink-500 animate-spin-slow" />
          <div>
            <h1 className="text-xl font-bold tracking-tight">Customization Dashboard</h1>
            <p className="text-xs text-zinc-500">
              Configure profile, posts, stories, DMs, & notifications in real-time.
            </p>
          </div>
        </div>

        <button
          onClick={() => setActiveTab('profile')}
          className="px-3 py-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-xs font-semibold hover:bg-zinc-200"
        >
          Close Dashboard
        </button>
      </div>

      {/* Dashboard Sub Navigation Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar py-3 border-b border-zinc-200 dark:border-zinc-800">
        {[
          { id: 'profile', label: 'Profile', icon: User },
          { id: 'posts', label: 'Posts', icon: ImageIcon },
          { id: 'stories', label: 'Stories', icon: RefreshCw },
          { id: 'dms', label: 'Direct Messages', icon: MessageCircle },
          { id: 'notifications', label: 'Notifications', icon: Bell },
          { id: 'presets', label: 'Presets & App', icon: Sparkles }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveDashboardTab(tab.id as any)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT */}
      <div className="pt-4">
        {/* ================= PROFILE MANAGER ================= */}
        {activeTab === 'profile' && (
          <div className="space-y-4">
            {/* Multi-Account Switching Card */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-sky-500/10 via-purple-500/10 to-pink-500/10 border border-sky-200 dark:border-sky-800 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-sky-500" />
                  <div>
                    <h3 className="font-bold text-sm">Account Switcher ({profiles.length} Accounts)</h3>
                    <p className="text-xs text-zinc-500">Currently active: <span className="font-bold text-sky-600 dark:text-sky-400">@{profile.username}</span></p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAccountSwitcherModal(true)}
                    className="px-3 py-1.5 rounded-xl bg-sky-500 text-white text-xs font-bold shadow hover:bg-sky-600 transition-colors flex items-center gap-1"
                  >
                    <ChevronDown className="w-4 h-4" /> Switch Account
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddProfileModal(true)}
                    className="px-3 py-1.5 rounded-xl bg-purple-600 text-white text-xs font-bold shadow hover:bg-purple-700 transition-colors flex items-center gap-1"
                  >
                    <UserPlus className="w-4 h-4" /> Add Profile
                  </button>
                </div>
              </div>

              {/* Quick Profile Chips */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                {profiles.map((p) => {
                  const isActive = p.id === profile.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        switchProfile(p.id);
                        setProfForm({ ...p });
                      }}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition-all ${
                        isActive
                          ? 'bg-sky-500 text-white border-sky-500 shadow'
                          : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 border-zinc-200 dark:border-zinc-700 hover:border-sky-400'
                      }`}
                    >
                      <img src={p.avatarUrl} alt={p.username} className="w-5 h-5 rounded-full object-cover" />
                      <span>@{p.username}</span>
                      {isActive && <Check className="w-3.5 h-3.5" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleProfileSave} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-zinc-500 mb-1">Username (@)</label>
                <input
                  type="text"
                  value={profForm.username}
                  onChange={(e) => setProfForm({ ...profForm, username: e.target.value })}
                  className="w-full p-2.5 rounded-xl border bg-transparent"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-zinc-500 mb-1">Display Name</label>
                <input
                  type="text"
                  value={profForm.displayName}
                  onChange={(e) => setProfForm({ ...profForm, displayName: e.target.value })}
                  className="w-full p-2.5 rounded-xl border bg-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block font-semibold text-zinc-500">Avatar Image</label>
                <label className="cursor-pointer text-xs text-sky-500 hover:text-sky-600 font-semibold flex items-center gap-1 bg-sky-50 dark:bg-sky-950/40 px-2.5 py-1 rounded-lg border border-sky-200 dark:border-sky-800">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Choose File from Device</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      readFilesAsDataURLs(e.target.files, (urls) => {
                        if (urls.length > 0) {
                          setProfForm({ ...profForm, avatarUrl: urls[0] });
                        }
                      });
                    }}
                  />
                </label>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={profForm.avatarUrl}
                  onChange={(e) => setProfForm({ ...profForm, avatarUrl: e.target.value })}
                  className="flex-1 p-2.5 rounded-xl border bg-transparent"
                  placeholder="Paste image URL or choose file above..."
                  required
                />
                <img
                  src={profForm.avatarUrl}
                  alt="Preview"
                  className="w-10 h-10 rounded-full object-cover border"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-zinc-500 mb-1">Bio (Multi-line text)</label>
              <textarea
                rows={3}
                value={profForm.bio}
                onChange={(e) => setProfForm({ ...profForm, bio: e.target.value })}
                className="w-full p-2.5 rounded-xl border bg-transparent"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-zinc-500 mb-1">Website Link</label>
                <input
                  type="text"
                  value={profForm.website}
                  onChange={(e) => setProfForm({ ...profForm, website: e.target.value })}
                  className="w-full p-2.5 rounded-xl border bg-transparent"
                />
              </div>

              <div>
                <label className="block font-semibold text-zinc-500 mb-1">Category Badge</label>
                <input
                  type="text"
                  value={profForm.category || ''}
                  onChange={(e) => setProfForm({ ...profForm, category: e.target.value })}
                  className="w-full p-2.5 rounded-xl border bg-transparent"
                  placeholder="e.g. Photographer"
                />
              </div>
            </div>

            {/* Integer Stats Inputs */}
            <div className="p-3 bg-zinc-50 dark:bg-zinc-900 rounded-xl space-y-3 border border-zinc-200 dark:border-zinc-800">
              <h3 className="font-bold text-sm text-pink-600 dark:text-pink-400">
                Stats (Integer Inputs)
              </h3>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-zinc-500 mb-1">Posts Count</label>
                  <input
                    type="number"
                    value={profForm.postsCount}
                    onChange={(e) =>
                      setProfForm({ ...profForm, postsCount: parseInt(e.target.value) || 0 })
                    }
                    className="w-full p-2 rounded-lg border bg-transparent font-bold text-center"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-zinc-500 mb-1">Followers Count</label>
                  <input
                    type="number"
                    value={profForm.followersCount}
                    onChange={(e) =>
                      setProfForm({ ...profForm, followersCount: parseInt(e.target.value) || 0 })
                    }
                    className="w-full p-2 rounded-lg border bg-transparent font-bold text-center"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-zinc-500 mb-1">Following Count</label>
                  <input
                    type="number"
                    value={profForm.followingCount}
                    onChange={(e) =>
                      setProfForm({ ...profForm, followingCount: parseInt(e.target.value) || 0 })
                    }
                    className="w-full p-2 rounded-lg border bg-transparent font-bold text-center"
                  />
                </div>
              </div>
            </div>

            {/* Verification Badge Toggle */}
            <div className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800">
              <div>
                <span className="font-bold text-sm block">Verification Badge (Blue Check)</span>
                <span className="text-zinc-500">Display blue checkmark next to username</span>
              </div>
              <input
                type="checkbox"
                checked={profForm.isVerified}
                onChange={(e) => setProfForm({ ...profForm, isVerified: e.target.checked })}
                className="w-5 h-5 accent-sky-500 cursor-pointer"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl shadow-lg hover:opacity-90 transition-opacity text-sm"
            >
              Save Profile Changes
            </button>
          </form>
        </div>
        )}

        {/* ================= POSTS MANAGER ================= */}
        {activeTab === 'posts' && (
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-base">Feed Posts ({posts.length})</h2>
              <button
                onClick={() => setShowAddPost(true)}
                className="px-3 py-1.5 bg-sky-500 text-white font-semibold rounded-lg flex items-center gap-1 hover:bg-sky-600"
              >
                <Plus className="w-4 h-4" /> Add New Post
              </button>
            </div>

            {/* Add Post Form Modal / Section */}
            {showAddPost && (
              <form
                onSubmit={handleCreatePost}
                className="p-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl space-y-3"
              >
                <div className="flex items-center justify-between border-b pb-2">
                  <h3 className="font-bold text-sm text-pink-500">Create Custom Post</h3>
                  <button type="button" onClick={() => setShowAddPost(false)}>
                    ✕
                  </button>
                </div>

                {/* Media Type Selector */}
                <div>
                  <label className="block font-semibold text-zinc-500 mb-1">Post Format</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setNewPostMediaType('photo')}
                      className={`py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all border ${
                        newPostMediaType === 'photo'
                          ? 'bg-sky-500 text-white border-sky-500 shadow'
                          : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700'
                      }`}
                    >
                      <ImageIcon className="w-4 h-4" /> Photo Post
                    </button>
                    <button
                      type="button"
                      onClick={() => setNewPostMediaType('video')}
                      className={`py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all border ${
                        newPostMediaType === 'video'
                          ? 'bg-purple-600 text-white border-purple-600 shadow'
                          : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700'
                      }`}
                    >
                      <Video className="w-4 h-4" /> Video / Reel (Auto-plays)
                    </button>
                  </div>
                </div>

                {/* Quick Sample Video Presets if Video selected */}
                {newPostMediaType === 'video' && (
                  <div className="p-2.5 bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-xl space-y-1.5">
                    <span className="text-xs font-bold text-purple-700 dark:text-purple-300 block">
                      📹 Quick Preset Videos (Auto-plays on scroll):
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setNewPostMediaStr(
                            'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4'
                          )
                        }
                        className="px-2.5 py-1 bg-white dark:bg-zinc-800 text-purple-800 dark:text-purple-200 rounded-lg text-[11px] font-medium border hover:border-purple-500"
                      >
                        🌊 Coastal Escapes
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setNewPostMediaStr(
                            'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'
                          )
                        }
                        className="px-2.5 py-1 bg-white dark:bg-zinc-800 text-purple-800 dark:text-purple-200 rounded-lg text-[11px] font-medium border hover:border-purple-500"
                      >
                        🔥 Fire & Motion
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setNewPostMediaStr(
                            'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4'
                          )
                        }
                        className="px-2.5 py-1 bg-white dark:bg-zinc-800 text-purple-800 dark:text-purple-200 rounded-lg text-[11px] font-medium border hover:border-purple-500"
                      >
                        🏎️ City Joyride
                      </button>
                    </div>
                  </div>
                )}

                {/* Upload Image/Video from File option */}
                <div className="space-y-2">
                  <label className="block font-semibold text-zinc-500">
                    Upload Photos or Videos from Device
                  </label>

                  <label className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-zinc-300 dark:border-zinc-700 hover:border-sky-500 dark:hover:border-sky-500 rounded-2xl cursor-pointer bg-white/50 dark:bg-black/50 transition-colors">
                    <div className="p-2 bg-sky-50 dark:bg-sky-950/50 rounded-full text-sky-500 mb-1">
                      <Upload className="w-6 h-6" />
                    </div>
                    <span className="font-semibold text-sm text-zinc-800 dark:text-zinc-200">
                      Click to choose image or video files from device
                    </span>
                    <span className="text-[11px] text-zinc-500 mt-0.5">
                      Supports JPG, PNG, GIF, MP4 (Multiple selection allowed)
                    </span>
                    <input
                      type="file"
                      accept="image/*,video/*"
                      multiple
                      className="hidden"
                      onChange={(e) => {
                        readFilesAsDataURLs(e.target.files, (urls) => {
                          setUploadedPostMedia((prev) => [...prev, ...urls]);
                        });
                      }}
                    />
                  </label>

                  {/* Thumbnail Previews of Uploaded Files */}
                  {uploadedPostMedia.length > 0 && (
                    <div className="flex gap-2 overflow-x-auto py-2">
                      {uploadedPostMedia.map((url, i) => (
                        <div key={i} className="relative w-16 h-16 rounded-xl overflow-hidden group border border-zinc-300 dark:border-zinc-700 shrink-0">
                          <img src={url} alt={`Upload ${i}`} className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => setUploadedPostMedia(uploadedPostMedia.filter((_, idx) => idx !== i))}
                            className="absolute top-0.5 right-0.5 bg-black/70 text-white rounded-full p-0.5 hover:bg-red-600"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="relative flex py-1 items-center">
                    <div className="flex-grow border-t border-zinc-200 dark:border-zinc-800"></div>
                    <span className="flex-shrink mx-2 text-zinc-400 text-[10px] uppercase font-bold">Or enter Image URL links</span>
                    <div className="flex-grow border-t border-zinc-200 dark:border-zinc-800"></div>
                  </div>

                  <textarea
                    rows={2}
                    placeholder="https://images.unsplash.com/photo-1... (1 link per line)"
                    value={newPostMediaStr}
                    onChange={(e) => setNewPostMediaStr(e.target.value)}
                    className="w-full p-2.5 rounded-xl border bg-transparent font-mono text-[11px]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-zinc-500 mb-1">Caption</label>
                  <textarea
                    rows={2}
                    placeholder="Write caption..."
                    value={newPostCaption}
                    onChange={(e) => setNewPostCaption(e.target.value)}
                    className="w-full p-2.5 rounded-xl border bg-transparent"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block font-semibold text-zinc-500 mb-1">Location</label>
                    <input
                      type="text"
                      placeholder="e.g. Kyoto, Japan"
                      value={newPostLocation}
                      onChange={(e) => setNewPostLocation(e.target.value)}
                      className="w-full p-2 rounded-lg border bg-transparent"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-zinc-500 mb-1">Likes Count</label>
                    <input
                      type="number"
                      value={newPostLikes}
                      onChange={(e) => setNewPostLikes(parseInt(e.target.value) || 0)}
                      className="w-full p-2 rounded-lg border bg-transparent"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-zinc-500 mb-1">Timestamp</label>
                    <input
                      type="text"
                      placeholder="e.g. 2 HOURS AGO"
                      value={newPostTime}
                      onChange={(e) => setNewPostTime(e.target.value)}
                      className="w-full p-2 rounded-lg border bg-transparent"
                    />
                  </div>
                </div>

                {/* Add Fake Comments to this Post */}
                <div className="p-3 bg-zinc-200/50 dark:bg-zinc-800/50 rounded-xl space-y-2">
                  <span className="font-semibold block">Add Preset Comments</span>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Username"
                      value={tempCommentUser}
                      onChange={(e) => setTempCommentUser(e.target.value)}
                      className="w-1/3 p-2 rounded-lg border bg-transparent"
                    />
                    <input
                      type="text"
                      placeholder="Comment text"
                      value={tempCommentText}
                      onChange={(e) => setTempCommentText(e.target.value)}
                      className="flex-1 p-2 rounded-lg border bg-transparent"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (tempCommentUser && tempCommentText) {
                          setNewPostComments([
                            ...newPostComments,
                            { username: tempCommentUser, text: tempCommentText }
                          ]);
                          setTempCommentUser('');
                          setTempCommentText('');
                        }
                      }}
                      className="px-3 py-2 bg-zinc-800 text-white dark:bg-zinc-200 dark:text-black rounded-lg font-bold"
                    >
                      + Comment
                    </button>
                  </div>

                  {newPostComments.map((c, i) => (
                    <div key={i} className="text-xs bg-white dark:bg-black p-2 rounded-lg">
                      <span className="font-bold mr-1">{c.username}:</span>
                      <span>{c.text}</span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddPost(false)}
                    className="px-4 py-2 bg-zinc-200 dark:bg-zinc-800 rounded-xl font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-sky-500 text-white rounded-xl font-semibold hover:bg-sky-600"
                  >
                    Publish Custom Post
                  </button>
                </div>
              </form>
            )}

            {/* List Existing Posts */}
            <div className="space-y-3">
              <span className="font-bold text-sm block">Manage Existing Posts ({posts.length})</span>
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="p-3 border border-zinc-200 dark:border-zinc-800 rounded-2xl space-y-2 bg-white/50 dark:bg-black/50"
                >
                  <div className="flex items-center justify-between gap-3">
                    <img
                      src={post.media[0]}
                      alt="Post thumbnail"
                      className="w-14 h-14 rounded-xl object-cover shrink-0"
                    />

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="font-bold truncate">{post.caption || 'No caption'}</div>
                      <div className="flex items-center gap-2 text-zinc-500 text-[11px] font-medium">
                        <label className="flex items-center gap-1">
                          <span>Likes:</span>
                          <input
                            type="number"
                            value={post.likesCount}
                            onChange={(e) =>
                              updatePost(post.id, { likesCount: parseInt(e.target.value) || 0 })
                            }
                            className="w-16 px-1.5 py-0.5 rounded border border-zinc-300 dark:border-zinc-700 bg-transparent text-xs font-bold"
                          />
                        </label>
                        <label className="flex items-center gap-1">
                          <span>Comments:</span>
                          <input
                            type="number"
                            value={
                              post.commentsCount !== undefined
                                ? post.commentsCount
                                : Math.max(
                                    post.comments.length,
                                    (post.id.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) * 19 + 71) % 951 + 50
                                  )
                            }
                            onChange={(e) =>
                              updatePost(post.id, { commentsCount: parseInt(e.target.value) || 0 })
                            }
                            className="w-16 px-1.5 py-0.5 rounded border border-zinc-300 dark:border-zinc-700 bg-transparent text-xs font-bold"
                          />
                        </label>
                        <span>· {post.timestamp}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => deletePost(post.id)}
                      className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg shrink-0"
                      title="Delete Post"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Inline Comments Section for this Post */}
                  <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-bold text-purple-600 dark:text-purple-400">
                      <span>Comments on this Post ({post.comments.length})</span>
                    </div>

                    {/* Add Comment to Post */}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Author"
                        id={`c_user_${post.id}`}
                        className="w-1/3 p-2 rounded-lg border bg-transparent text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Write a comment..."
                        id={`c_text_${post.id}`}
                        className="flex-1 p-2 rounded-lg border bg-transparent text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const userEl = document.getElementById(`c_user_${post.id}`) as HTMLInputElement;
                          const textEl = document.getElementById(`c_text_${post.id}`) as HTMLInputElement;
                          if (textEl?.value.trim()) {
                            useInstagramStore.getState().addComment(post.id, textEl.value.trim());
                            textEl.value = '';
                          }
                        }}
                        className="px-3 py-1.5 bg-sky-500 text-white rounded-lg text-xs font-bold hover:bg-sky-600 shrink-0"
                      >
                        + Add
                      </button>
                    </div>

                    {/* List Written Comments */}
                    {post.comments.length > 0 && (
                      <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                        {post.comments.map((comment) => (
                          <div
                            key={comment.id}
                            className="flex items-center justify-between p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-xs"
                          >
                            <div className="min-w-0 flex-1 mr-2">
                              <span className="font-bold mr-1">{comment.username}:</span>
                              <span className="text-zinc-700 dark:text-zinc-300">{comment.text}</span>
                            </div>
                            <button
                              onClick={() => deleteComment(post.id, comment.id)}
                              className="text-red-400 hover:text-red-600 p-0.5 shrink-0"
                              title="Delete comment"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= STORIES MANAGER ================= */}
        {activeTab === 'stories' && (
          <div className="space-y-4 text-xs">
            <h2 className="font-bold text-base">Stories Manager</h2>

            <form
              onSubmit={handleCreateStory}
              className="p-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl space-y-3"
            >
              <h3 className="font-bold text-sm text-pink-500">Upload New Story</h3>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-zinc-500 mb-1">Story Username</label>
                  <input
                    type="text"
                    value={newStoryUser}
                    onChange={(e) => setNewStoryUser(e.target.value)}
                    className="w-full p-2.5 rounded-xl border bg-transparent"
                    placeholder="e.g. Your Story or kai_travels"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block font-semibold text-zinc-500">Story Image</label>
                    <label className="cursor-pointer text-[11px] text-sky-500 hover:text-sky-600 font-semibold flex items-center gap-1 bg-sky-50 dark:bg-sky-950/40 px-2 py-0.5 rounded-lg border border-sky-200 dark:border-sky-800">
                      <Upload className="w-3 h-3" />
                      <span>Choose File</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          readFilesAsDataURLs(e.target.files, (urls) => {
                            if (urls.length > 0) setNewStoryMedia(urls[0]);
                          });
                        }}
                      />
                    </label>
                  </div>
                  <input
                    type="text"
                    value={newStoryMedia}
                    onChange={(e) => setNewStoryMedia(e.target.value)}
                    className="w-full p-2.5 rounded-xl border bg-transparent"
                    placeholder="Paste URL or choose file..."
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-sky-500 text-white font-bold rounded-xl hover:bg-sky-600"
              >
                + Add Story Ring
              </button>
            </form>

            <div className="space-y-2">
              <span className="font-bold text-sm">Active Stories ({stories.length})</span>
              {stories.map((story) => (
                <div
                  key={story.id}
                  className="flex items-center justify-between p-2.5 border border-zinc-200 dark:border-zinc-800 rounded-xl"
                >
                  <div className="flex items-center gap-2">
                    <img
                      src={
                        story.isUserStory || story.username === 'Your story' || story.username === profile.username
                          ? profile.avatarUrl
                          : story.userAvatar || story.mediaUrl
                      }
                      alt={story.username}
                      className="w-10 h-10 rounded-full object-cover border border-zinc-200 dark:border-zinc-800"
                    />
                    <div>
                      <span className="font-bold block">{story.username}</span>
                      <span className="text-zinc-500 text-[10px]">{story.timestamp}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => deleteStory(story.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= DMs MANAGER ================= */}
        {activeTab === 'dms' && (
          <div className="space-y-6 text-xs">
            <h2 className="font-bold text-base text-pink-600 dark:text-pink-400">
              Direct Messages & Chat Customization Engine
            </h2>

            {/* 1. Header & Top Bar Customization */}
            <div className="p-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl space-y-3">
              <h3 className="font-bold text-sm text-purple-600 dark:text-purple-400">
                1. DM Inbox Header & Note Settings
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-zinc-500 mb-1">
                    Inbox Handle / Username
                  </label>
                  <input
                    type="text"
                    value={useInstagramStore.getState().dmUsername}
                    onChange={(e) =>
                      useInstagramStore
                        .getState()
                        .updateDMHeaderSettings({ dmUsername: e.target.value })
                    }
                    className="w-full p-2.5 rounded-xl border bg-transparent font-bold"
                    placeholder="e.g. anababy01237"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-zinc-500 mb-1">
                    Your Note Text Bubble
                  </label>
                  <input
                    type="text"
                    value={useInstagramStore.getState().dmUserNote}
                    onChange={(e) =>
                      useInstagramStore
                        .getState()
                        .updateDMHeaderSettings({ dmUserNote: e.target.value })
                    }
                    className="w-full p-2.5 rounded-xl border bg-transparent font-bold"
                    placeholder="e.g. Note..."
                  />
                </div>

                <div>
                  <label className="block font-semibold text-zinc-500 mb-1">
                    Requests Link Label
                  </label>
                  <input
                    type="text"
                    value={useInstagramStore.getState().dmRequestsText}
                    onChange={(e) =>
                      useInstagramStore
                        .getState()
                        .updateDMHeaderSettings({ dmRequestsText: e.target.value })
                    }
                    className="w-full p-2.5 rounded-xl border bg-transparent font-bold"
                    placeholder="e.g. 1 Request"
                  />
                </div>
              </div>
            </div>

            {/* 2. Chat Threads Profile Customization & Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* List & Select Threads */}
              <div className="space-y-3 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 bg-zinc-50/50 dark:bg-zinc-900/50">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm">User Chat Profiles ({dmThreads.length})</span>
                  <button
                    onClick={() => {
                      const newId = createDMThread(
                        'New User',
                        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
                        false
                      );
                      setSelectedThreadId(newId);
                    }}
                    className="px-2.5 py-1 bg-sky-500 text-white rounded-lg text-xs font-semibold hover:bg-sky-600 flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> New Profile
                  </button>
                </div>

                <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                  {dmThreads.map((thread) => (
                    <div
                      key={thread.id}
                      onClick={() => setSelectedThreadId(thread.id)}
                      className={`p-3 rounded-xl flex items-center justify-between cursor-pointer border transition-all ${
                        selectedThreadId === thread.id
                          ? 'border-pink-500 bg-pink-50/30 dark:bg-pink-950/20 shadow-sm'
                          : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black hover:border-zinc-400'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={thread.chatAvatar}
                          alt={thread.chatName}
                          className="w-10 h-10 rounded-full object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1 font-bold">
                            <span className="truncate">{thread.chatName}</span>
                            {thread.isVerified && (
                              <span className="bg-sky-500 text-white rounded-full p-0.5 text-[8px]">
                                <Check className="w-2 h-2 stroke-[3]" />
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-zinc-500 truncate">
                            {thread.subtext || `${thread.messages.length} messages`}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteDMThread(thread.id);
                        }}
                        className="p-1.5 text-zinc-400 hover:text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30"
                        title="Delete Thread"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Edit Selected Profile Details */}
              <div className="border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 bg-zinc-50/50 dark:bg-zinc-900/50 space-y-3">
                {selectedThread ? (
                  <>
                    <h3 className="font-bold text-sm text-purple-600 dark:text-purple-400">
                      2. Edit Profile: {selectedThread.chatName}
                    </h3>

                    <div className="space-y-3">
                      <div>
                        <label className="block font-semibold text-zinc-500 mb-1">
                          Display Profile Name
                        </label>
                        <input
                          type="text"
                          value={selectedThread.chatName}
                          onChange={(e) =>
                            useInstagramStore
                              .getState()
                              .updateDMThread(selectedThread.id, { chatName: e.target.value })
                          }
                          className="w-full p-2.5 rounded-xl border bg-transparent font-bold"
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="block font-semibold text-zinc-500">Avatar Image</label>
                          <label className="cursor-pointer text-[11px] text-sky-500 hover:text-sky-600 font-semibold flex items-center gap-1 bg-sky-50 dark:bg-sky-950/40 px-2 py-0.5 rounded-lg border border-sky-200 dark:border-sky-800">
                            <Upload className="w-3 h-3" />
                            <span>Choose File</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                readFilesAsDataURLs(e.target.files, (urls) => {
                                  if (urls.length > 0) {
                                    useInstagramStore
                                      .getState()
                                      .updateDMThread(selectedThread.id, { chatAvatar: urls[0] });
                                  }
                                });
                              }}
                            />
                          </label>
                        </div>
                        <div className="flex gap-2 items-center">
                          <input
                            type="text"
                            value={selectedThread.chatAvatar}
                            onChange={(e) =>
                              useInstagramStore
                                .getState()
                                .updateDMThread(selectedThread.id, { chatAvatar: e.target.value })
                            }
                            className="flex-1 p-2 rounded-xl border bg-transparent text-xs"
                          />
                          <img
                            src={selectedThread.chatAvatar}
                            alt="Preview"
                            className="w-8 h-8 rounded-full object-cover shrink-0 border"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-semibold text-zinc-500 mb-1">
                          Status Subtext (e.g. "Sent a message • 3w", "Active today")
                        </label>
                        <input
                          type="text"
                          value={selectedThread.subtext || ''}
                          onChange={(e) =>
                            useInstagramStore
                              .getState()
                              .updateDMThread(selectedThread.id, { subtext: e.target.value })
                          }
                          className="w-full p-2.5 rounded-xl border bg-transparent"
                          placeholder="e.g. Sent a message • 3w"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <label className="flex items-center gap-2 p-2 bg-white dark:bg-black rounded-xl border border-zinc-200 dark:border-zinc-800 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={!!selectedThread.isVerified}
                            onChange={(e) =>
                              useInstagramStore
                                .getState()
                                .updateDMThread(selectedThread.id, { isVerified: e.target.checked })
                            }
                            className="accent-sky-500 w-4 h-4"
                          />
                          <span className="font-semibold text-xs">Verified Checkmark</span>
                        </label>

                        <label className="flex items-center gap-2 p-2 bg-white dark:bg-black rounded-xl border border-zinc-200 dark:border-zinc-800 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={!!selectedThread.isOnline}
                            onChange={(e) =>
                              useInstagramStore
                                .getState()
                                .updateDMThread(selectedThread.id, { isOnline: e.target.checked })
                            }
                            className="accent-green-500 w-4 h-4"
                          />
                          <span className="font-semibold text-xs">Online Badge</span>
                        </label>
                      </div>
                    </div>
                  </>
                  ) : (
                    <div className="p-8 text-center text-zinc-400">
                      Select a chat thread on the left to edit its profile settings
                    </div>
                  )}
                </div>
              </div>

            {/* 3. Chatting Section (Messages Editor) */}
            {selectedThread && (
              <div className="p-4 border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-zinc-50/50 dark:bg-zinc-900/50 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-purple-600 dark:text-purple-400">
                    3. Chatting Section Editor: {selectedThread.chatName}
                  </h3>
                  <button
                    onClick={() => {
                      setActiveTab('dms');
                      useInstagramStore.getState().setActiveChatThread(selectedThread.id);
                    }}
                    className="px-3 py-1 bg-purple-600 text-white rounded-lg text-xs font-semibold hover:bg-purple-700"
                  >
                    Open Live Chatting View ➔
                  </button>
                </div>

                <form onSubmit={handleAddDMInDashboard} className="space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    <div>
                      <label className="block font-semibold text-zinc-500 mb-1">Sender Role</label>
                      <select
                        value={newDMSender}
                        onChange={(e) => setNewDMSender(e.target.value as any)}
                        className="w-full p-2.5 rounded-xl border bg-white dark:bg-black font-bold"
                      >
                        <option value="me">Me (Right / Sent by you)</option>
                        <option value="them">Them (Left / Sent by user)</option>
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block font-semibold text-zinc-500 mb-1">Message Content</label>
                      <input
                        type="text"
                        placeholder="Type chat message..."
                        value={newDMText}
                        onChange={(e) => setNewDMText(e.target.value)}
                        className="w-full p-2.5 rounded-xl border bg-white dark:bg-black"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-sky-500 text-white font-bold rounded-xl shadow-md hover:opacity-90"
                  >
                    + Add Message to Conversation
                  </button>
                </form>

                {/* Messages List */}
                <div className="max-h-64 overflow-y-auto space-y-2 p-3 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl">
                  {selectedThread.messages.length === 0 ? (
                    <p className="text-zinc-400 text-center py-4">No messages in this chat yet</p>
                  ) : (
                    selectedThread.messages.map((m) => (
                      <div
                        key={m.id}
                        className={`p-2.5 rounded-xl flex items-center justify-between text-xs shadow-sm ${
                          m.sender === 'me'
                            ? 'bg-purple-600 text-white ml-8'
                            : 'bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white mr-8'
                        }`}
                      >
                        <div>
                          <span className="font-bold block text-[10px] opacity-80 mb-0.5">
                            {m.sender === 'me' ? 'You' : selectedThread.chatName} ({m.timestamp})
                          </span>
                          <span>{m.content}</span>
                        </div>
                        <button
                          onClick={() => deleteDMMessage(selectedThread.id, m.id)}
                          className="p-1 hover:text-red-300 ml-2 font-bold"
                          title="Delete message"
                        >
                          ✕
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= NOTIFICATIONS MANAGER ================= */}
        {activeTab === 'notifications' && (
          <div className="space-y-4 text-xs">
            <h2 className="font-bold text-base">Notifications Manager</h2>

            <form
              onSubmit={handleAddNotif}
              className="p-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl space-y-3"
            >
              <h3 className="font-bold text-sm text-pink-500">Inject Custom Notification</h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-zinc-500 mb-1">Actor Username</label>
                  <input
                    type="text"
                    value={notifActorUser}
                    onChange={(e) => setNotifActorUser(e.target.value)}
                    className="w-full p-2 rounded-lg border bg-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block font-semibold text-zinc-500 mb-1">Notification Type</label>
                  <select
                    value={notifType}
                    onChange={(e) => setNotifType(e.target.value as any)}
                    className="w-full p-2 rounded-lg border bg-transparent"
                  >
                    <option value="like">Like</option>
                    <option value="comment">Comment</option>
                    <option value="follow">Follow</option>
                    <option value="mention">Mention</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-zinc-500 mb-1">Message Text</label>
                <input
                  type="text"
                  value={notifMessage}
                  onChange={(e) => setNotifMessage(e.target.value)}
                  className="w-full p-2 rounded-lg border bg-transparent"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-sky-500 text-white font-bold rounded-xl hover:bg-sky-600"
              >
                + Inject Notification
              </button>
            </form>

            <div className="space-y-2">
              <span className="font-bold text-sm">Notification Items ({notifications.length})</span>
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className="flex items-center justify-between p-2.5 border border-zinc-200 dark:border-zinc-800 rounded-xl"
                >
                  <div className="flex items-center gap-2">
                    <img
                      src={n.actorAvatar}
                      alt={n.actorUsername}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div>
                      <span className="font-bold mr-1">{n.actorUsername}</span>
                      <span className="text-zinc-600 dark:text-zinc-400">{n.message}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => deleteNotification(n.id)}
                    className="p-1.5 text-red-500 hover:bg-red-50 rounded"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= PRESETS & GENERAL ================= */}
        {activeTab === 'presets' && (
          <div className="space-y-6 text-xs">
            {/* General App Title & Settings */}
            <div className="p-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl space-y-3">
              <h3 className="font-bold text-sm text-pink-500">General App Settings</h3>

              <div>
                <label className="block font-semibold text-zinc-500 mb-1">App Title (Top Bar)</label>
                <input
                  type="text"
                  value={appName}
                  onChange={(e) => setAppName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border bg-transparent font-serif font-bold text-base"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="font-semibold">Reset All App Data to Defaults</span>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm('Are you sure you want to reset all profile, posts, and DMs data?')) {
                      resetToDefaults();
                      alert('Reset complete!');
                    }
                  }}
                  className="px-4 py-2 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600"
                >
                  Reset Defaults
                </button>
              </div>
            </div>

            {/* Preset Profile Selector */}
            <div className="space-y-3">
              <h3 className="font-bold text-sm">1-Click Preset Profile Transformations</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {PRESET_PROFILES.map((preset, idx) => (
                  <div
                    key={idx}
                    className="p-3 border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-zinc-50/50 dark:bg-zinc-900/50 flex flex-col justify-between space-y-3"
                  >
                    <div className="flex items-center gap-2">
                      <img
                        src={preset.profile.avatarUrl}
                        alt={preset.profile.username}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <span className="font-bold block text-sm">{preset.name}</span>
                        <span className="text-zinc-500 text-[11px]">@{preset.profile.username}</span>
                      </div>
                    </div>

                    <p className="text-zinc-600 dark:text-zinc-400 text-[11px] line-clamp-2">
                      {preset.profile.bio}
                    </p>

                    <button
                      onClick={() => {
                        applyPresetProfile(preset.profile as any);
                        alert(`Applied preset: ${preset.name}`);
                      }}
                      className="w-full py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl shadow-md hover:opacity-90 transition-opacity"
                    >
                      Apply Preset
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
