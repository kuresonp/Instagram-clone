import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  UserProfile,
  Post,
  Story,
  DMThread,
  NotificationItem,
  ExploreItem,
  ThemeMode,
  ActiveTab,
  DirectMessage
} from '../types';
import {
  initialProfile,
  initialProfiles,
  initialPosts,
  initialStories,
  initialDMThreads,
  initialNotifications,
  initialExploreGrid,
  ALL_POST_POOL
} from '../data/seedData';

interface InstagramState {
  // Data
  profile: UserProfile;
  profiles: UserProfile[];
  activeProfileId: string;
  showAccountSwitcherModal: boolean;
  showAddProfileModal: boolean;

  posts: Post[];
  stories: Story[];
  dmThreads: DMThread[];
  notifications: NotificationItem[];
  exploreGrid: ExploreItem[];

  // App Configuration
  appName: string;
  themeMode: ThemeMode;
  viewMode: 'mobile' | 'responsive';
  activeTab: ActiveTab;
  activeChatThreadId: string | null;
  activeStoryIndex: number | null;
  activePostModalId: string | null;

  // DM Header customization state
  dmUsername: string;
  dmUserNote: string;
  dmRequestsText: string;

  // Actions - Profile & Multi-Account
  updateProfile: (profile: Partial<UserProfile>) => void;
  switchProfile: (profileId: string) => void;
  addProfileAccount: (newProfile: Partial<UserProfile>) => void;
  deleteProfileAccount: (profileId: string) => void;
  setShowAccountSwitcherModal: (show: boolean) => void;
  setShowAddProfileModal: (show: boolean) => void;

  // Actions - Posts
  addPost: (post: Omit<Post, 'id'>) => void;
  updatePost: (id: string, updatedPost: Partial<Post>) => void;
  deletePost: (id: string) => void;
  toggleLikePost: (id: string) => void;
  toggleBookmarkPost: (id: string) => void;
  addComment: (postId: string, text: string, username?: string, avatar?: string) => void;
  deleteComment: (postId: string, commentId: string) => void;
  toggleLikeComment: (postId: string, commentId: string) => void;
  shuffleAndRefreshFeed: () => void;

  // Actions - Stories
  addStory: (story: Omit<Story, 'id'>) => void;
  deleteStory: (id: string) => void;
  markStorySeen: (id: string) => void;
  openStoryViewer: (index: number) => void;
  closeStoryViewer: () => void;

  // Actions - DMs
  createDMThread: (chatName: string, chatAvatar: string, isVerified?: boolean) => string;
  updateDMThread: (id: string, updatedThread: Partial<DMThread>) => void;
  deleteDMThread: (id: string) => void;
  addDMMessage: (threadId: string, message: Omit<DirectMessage, 'id'>) => void;
  deleteDMMessage: (threadId: string, messageId: string) => void;
  setActiveChatThread: (id: string | null) => void;
  updateDMHeaderSettings: (settings: { dmUsername?: string; dmUserNote?: string; dmRequestsText?: string }) => void;

  // Actions - Notifications
  addNotification: (notif: Omit<NotificationItem, 'id'>) => void;
  deleteNotification: (id: string) => void;
  toggleFollowBack: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Actions - App Settings & Nav
  setAppName: (name: string) => void;
  setThemeMode: (mode: ThemeMode) => void;
  setViewMode: (mode: 'mobile' | 'responsive') => void;
  setActiveTab: (tab: ActiveTab) => void;
  setActivePostModalId: (id: string | null) => void;
  resetToDefaults: () => void;
  applyPresetProfile: (presetProfile: UserProfile) => void;
}

export const useInstagramStore = create<InstagramState>()(
  persist(
    (set, get) => ({
      profile: initialProfile,
      profiles: initialProfiles,
      activeProfileId: initialProfile.id,
      showAccountSwitcherModal: false,
      showAddProfileModal: false,

      posts: initialPosts,
      stories: initialStories,
      dmThreads: initialDMThreads,
      notifications: initialNotifications,
      exploreGrid: initialExploreGrid,

      appName: 'Instagram',
      themeMode: 'light',
      viewMode: 'responsive',
      activeTab: 'home',
      activeChatThreadId: null,
      activeStoryIndex: null,
      activePostModalId: null,

      dmUsername: initialProfile.username,
      dmUserNote: 'Note...',
      dmRequestsText: '1 Request',

      // Profile
      updateProfile: (updated) =>
        set((state) => {
          const newAvatar = updated.avatarUrl ?? state.profile.avatarUrl;
          const newUsername = updated.username ?? state.profile.username;
          const updatedActiveProfile = { ...state.profile, ...updated };

          return {
            profile: updatedActiveProfile,
            profiles: state.profiles.map((p) =>
              p.id === updatedActiveProfile.id ? updatedActiveProfile : p
            ),
            // Also update the posts user avatar & username if owner info changed
            posts: state.posts.map((post) =>
              post.username === state.profile.username
                ? {
                    ...post,
                    username: newUsername,
                    userAvatar: newAvatar,
                    isVerified: updated.isVerified ?? post.isVerified
                  }
                : post
            ),
            // Always keep 'Your story' avatar in sync with profile.avatarUrl
            stories: state.stories.map((story) =>
              story.isUserStory || story.username === state.profile.username || story.username === 'Your story'
                ? {
                    ...story,
                    userAvatar: newAvatar,
                    isUserStory: true
                  }
                : story
            )
          };
        }),

      switchProfile: (profileId) =>
        set((state) => {
          const target = state.profiles.find((p) => p.id === profileId);
          if (!target) return {};
          return {
            profile: target,
            activeProfileId: target.id,
            dmUsername: target.username,
            showAccountSwitcherModal: false
          };
        }),

      addProfileAccount: (newProfileData) =>
        set((state) => {
          const id = `user_${Date.now()}`;
          const created: UserProfile = {
            id,
            username: newProfileData.username || `user_${Math.floor(Math.random() * 8999 + 1000)}`,
            displayName: newProfileData.displayName || 'New Account',
            avatarUrl: newProfileData.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=600',
            bio: newProfileData.bio || '✨ Welcome to my page!',
            website: newProfileData.website || '',
            postsCount: newProfileData.postsCount ?? 0,
            followersCount: newProfileData.followersCount ?? 150,
            followingCount: newProfileData.followingCount ?? 90,
            isVerified: newProfileData.isVerified ?? false,
            category: newProfileData.category || 'Creator'
          };
          return {
            profiles: [...state.profiles, created],
            profile: created,
            activeProfileId: created.id,
            dmUsername: created.username,
            showAccountSwitcherModal: false,
            showAddProfileModal: false
          };
        }),

      deleteProfileAccount: (profileId) =>
        set((state) => {
          if (state.profiles.length <= 1) return {};
          const updatedList = state.profiles.filter((p) => p.id !== profileId);
          const isDeletingActive = state.profile.id === profileId;
          const nextActive = isDeletingActive ? updatedList[0] : state.profile;
          return {
            profiles: updatedList,
            profile: nextActive,
            activeProfileId: nextActive.id,
            dmUsername: nextActive.username
          };
        }),

      setShowAccountSwitcherModal: (show) => set({ showAccountSwitcherModal: show }),
      setShowAddProfileModal: (show) => set({ showAddProfileModal: show }),

      // Posts
      addPost: (newPostData) =>
        set((state) => {
          const newPost: Post = {
            id: `post_${Date.now()}`,
            username: newPostData.username || state.profile.username,
            userAvatar: newPostData.userAvatar || state.profile.avatarUrl,
            isVerified: newPostData.isVerified ?? state.profile.isVerified,
            location: newPostData.location || '',
            media: newPostData.media.length > 0 ? newPostData.media : ['https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1080'],
            likesCount: newPostData.likesCount ?? 0,
            isLiked: false,
            caption: newPostData.caption || '',
            comments: newPostData.comments || [],
            timestamp: newPostData.timestamp || 'JUST NOW',
            isBookmarked: false
          };
          return {
            posts: [newPost, ...state.posts],
            profile: {
              ...state.profile,
              postsCount: state.profile.postsCount + 1
            }
          };
        }),

      updatePost: (id, updatedPost) =>
        set((state) => ({
          posts: state.posts.map((post) =>
            post.id === id ? { ...post, ...updatedPost } : post
          )
        })),

      deletePost: (id) =>
        set((state) => ({
          posts: state.posts.filter((p) => p.id !== id),
          profile: {
            ...state.profile,
            postsCount: Math.max(0, state.profile.postsCount - 1)
          }
        })),

      toggleLikePost: (id) =>
        set((state) => ({
          posts: state.posts.map((p) => {
            if (p.id === id) {
              const newLiked = !p.isLiked;
              return {
                ...p,
                isLiked: newLiked,
                likesCount: newLiked ? p.likesCount + 1 : Math.max(0, p.likesCount - 1)
              };
            }
            return p;
          })
        })),

      toggleBookmarkPost: (id) =>
        set((state) => ({
          posts: state.posts.map((p) =>
            p.id === id ? { ...p, isBookmarked: !p.isBookmarked } : p
          )
        })),

      addComment: (postId, text, username, avatar) =>
        set((state) => ({
          posts: state.posts.map((p) => {
            if (p.id === postId) {
              const newComment = {
                id: `comment_${Date.now()}`,
                username: username || state.profile.username,
                userAvatar: avatar || state.profile.avatarUrl,
                text,
                timestamp: 'Just now',
                likesCount: 0,
                isLiked: false
              };
              return {
                ...p,
                comments: [...p.comments, newComment]
              };
            }
            return p;
          })
        })),

      deleteComment: (postId, commentId) =>
        set((state) => ({
          posts: state.posts.map((p) => {
            if (p.id === postId) {
              return {
                ...p,
                comments: p.comments.filter((c) => c.id !== commentId)
              };
            }
            return p;
          })
        })),

      toggleLikeComment: (postId, commentId) =>
        set((state) => ({
          posts: state.posts.map((p) => {
            if (p.id === postId) {
              return {
                ...p,
                comments: p.comments.map((c) => {
                  if (c.id === commentId) {
                    const newLiked = !c.isLiked;
                    return {
                      ...c,
                      isLiked: newLiked,
                      likesCount: newLiked ? (c.likesCount || 0) + 1 : Math.max(0, (c.likesCount || 0) - 1)
                    };
                  }
                  return c;
                })
              };
            }
            return p;
          })
        })),

      shuffleAndRefreshFeed: () =>
        set((state) => {
          const freshPhotoPool = [
            'https://images.unsplash.com/photo-1682687220063-4742bd7fd538?auto=format&fit=crop&q=80&w=1080',
            'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1080',
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1080',
            'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=1080',
            'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=1080',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1080',
            'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&q=80&w=1080',
            'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=1080',
            'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1080',
            'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=1080',
            'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1080',
            'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=1080',
            'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1080',
            'https://images.unsplash.com/photo-1511765224389-37f0e77cf0eb?auto=format&fit=crop&q=80&w=1080',
            'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=1080',
            'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&q=80&w=1080',
            'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=1080',
            'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=1080',
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1080',
            'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=1080',
            'https://images.unsplash.com/photo-1528164344705-47542687990d?auto=format&fit=crop&q=80&w=1080',
            'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&q=80&w=1080'
          ];

          // Shuffle photo pool
          const shuffledPhotos = [...freshPhotoPool];
          for (let i = shuffledPhotos.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffledPhotos[i], shuffledPhotos[j]] = [shuffledPhotos[j], shuffledPhotos[i]];
          }

          // Shuffle posts
          const poolCopy = [...ALL_POST_POOL];
          for (let i = poolCopy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [poolCopy[i], poolCopy[j]] = [poolCopy[j], poolCopy[i]];
          }

          // Swap media in all posts with fresh swapped photos from pool
          const updatedPosts = poolCopy.map((post, index) => {
            const swappedMediaUrl = shuffledPhotos[index % shuffledPhotos.length];
            return {
              ...post,
              media: [swappedMediaUrl],
              isVideo: false // Render as photo image
            };
          });

          const userCreatedPosts = state.posts
            .filter((p) => !ALL_POST_POOL.some((poolP) => poolP.id === p.id))
            .map((post, index) => ({
              ...post,
              media: [shuffledPhotos[(index + updatedPosts.length) % shuffledPhotos.length]]
            }));

          return {
            posts: [...userCreatedPosts, ...updatedPosts.slice(0, 15)]
          };
        }),

      // Stories
      addStory: (newStoryData) =>
        set((state) => {
          const isUser =
            newStoryData.isUserStory ||
            newStoryData.username === state.profile.username ||
            newStoryData.username?.toLowerCase() === 'your story' ||
            newStoryData.username?.toLowerCase() === 'yourstory';

          const newStory: Story = {
            id: `story_${Date.now()}`,
            username: isUser ? 'Your story' : (newStoryData.username || state.profile.username),
            userAvatar: isUser ? state.profile.avatarUrl : (newStoryData.userAvatar || state.profile.avatarUrl),
            mediaUrl: newStoryData.mediaUrl,
            timestamp: newStoryData.timestamp || 'Just now',
            hasUnseen: true,
            isUserStory: isUser
          };
          return { stories: [newStory, ...state.stories] };
        }),

      deleteStory: (id) =>
        set((state) => ({
          stories: state.stories.filter((s) => s.id !== id)
        })),

      markStorySeen: (id) =>
        set((state) => ({
          stories: state.stories.map((s) =>
            s.id === id ? { ...s, hasUnseen: false } : s
          )
        })),

      openStoryViewer: (index) => set({ activeStoryIndex: index }),
      closeStoryViewer: () => set({ activeStoryIndex: null }),

      // DMs
      createDMThread: (chatName, chatAvatar, isVerified = false) => {
        const id = `chat_${Date.now()}`;
        const newThread: DMThread = {
          id,
          chatName,
          chatAvatar: chatAvatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
          isVerified,
          isOnline: true,
          lastActive: 'Active now',
          messages: []
        };
        set((state) => ({ dmThreads: [newThread, ...state.dmThreads] }));
        return id;
      },

      updateDMThread: (id, updated) =>
        set((state) => ({
          dmThreads: state.dmThreads.map((t) => (t.id === id ? { ...t, ...updated } : t))
        })),

      updateDMHeaderSettings: (settings) =>
        set((state) => ({
          dmUsername: settings.dmUsername !== undefined ? settings.dmUsername : state.dmUsername,
          dmUserNote: settings.dmUserNote !== undefined ? settings.dmUserNote : state.dmUserNote,
          dmRequestsText: settings.dmRequestsText !== undefined ? settings.dmRequestsText : state.dmRequestsText
        })),

      deleteDMThread: (id) =>
        set((state) => ({
          dmThreads: state.dmThreads.filter((t) => t.id !== id),
          activeChatThreadId: state.activeChatThreadId === id ? null : state.activeChatThreadId
        })),

      addDMMessage: (threadId, msg) =>
        set((state) => ({
          dmThreads: state.dmThreads.map((t) => {
            if (t.id === threadId) {
              const newMsg: DirectMessage = {
                id: `m_${Date.now()}`,
                ...msg
              };
              return {
                ...t,
                messages: [...t.messages, newMsg]
              };
            }
            return t;
          })
        })),

      deleteDMMessage: (threadId, messageId) =>
        set((state) => ({
          dmThreads: state.dmThreads.map((t) => {
            if (t.id === threadId) {
              return {
                ...t,
                messages: t.messages.filter((m) => m.id !== messageId)
              };
            }
            return t;
          })
        })),

      setActiveChatThread: (id) => set({ activeChatThreadId: id }),

      // Notifications
      addNotification: (notif) =>
        set((state) => {
          const newNotif: NotificationItem = {
            id: `notif_${Date.now()}`,
            ...notif,
            isRead: false
          };
          return { notifications: [newNotif, ...state.notifications] };
        }),

      deleteNotification: (id) =>
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id)
        })),

      toggleFollowBack: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, isFollowingBack: !n.isFollowingBack } : n
          )
        })),

      markAllNotificationsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, isRead: true }))
        })),

      // App settings
      setAppName: (name) => set({ appName: name }),
      setThemeMode: (mode) => set({ themeMode: mode }),
      setViewMode: (mode) => set({ viewMode: mode }),
      setActiveTab: (tab) => set({ activeTab: tab }),
      setActivePostModalId: (id) => set({ activePostModalId: id }),

      resetToDefaults: () =>
        set({
          profile: initialProfile,
          profiles: initialProfiles,
          activeProfileId: initialProfile.id,
          showAccountSwitcherModal: false,
          showAddProfileModal: false,
          posts: initialPosts,
          stories: initialStories,
          dmThreads: initialDMThreads,
          notifications: initialNotifications,
          exploreGrid: initialExploreGrid,
          appName: 'Instagram',
          themeMode: 'light',
          activeTab: 'home',
          activeChatThreadId: null,
          activeStoryIndex: null,
          activePostModalId: null
        }),

      applyPresetProfile: (presetProfile) =>
        set((state) => ({
          profile: { ...state.profile, ...presetProfile },
          posts: state.posts.map((post) =>
            post.username === state.profile.username
              ? {
                  ...post,
                  username: presetProfile.username,
                  userAvatar: presetProfile.avatarUrl,
                  isVerified: presetProfile.isVerified
                }
              : post
          ),
          stories: state.stories.map((story) =>
            story.isUserStory || story.username === state.profile.username || story.username === 'Your story'
              ? {
                  ...story,
                  userAvatar: presetProfile.avatarUrl,
                  isUserStory: true
                }
              : story
          )
        }))
    }),
    {
      name: 'instagram_clone_local_storage',
      partialize: (state) => ({
        profile: state.profile,
        profiles: state.profiles,
        activeProfileId: state.activeProfileId,
        posts: state.posts,
        stories: state.stories,
        dmThreads: state.dmThreads,
        notifications: state.notifications,
        exploreGrid: state.exploreGrid,
        appName: state.appName,
        themeMode: state.themeMode,
        viewMode: state.viewMode
      })
    }
  )
);
