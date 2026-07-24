export interface UserProfile {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
  website: string;
  postsCount: number;
  followersCount: number;
  followingCount: number;
  isVerified: boolean;
  category?: string;
}

export interface Comment {
  id: string;
  username: string;
  userAvatar?: string;
  text: string;
  timestamp: string;
  likesCount?: number;
  isLiked?: boolean;
}

export interface Post {
  id: string;
  username: string;
  userAvatar: string;
  isVerified?: boolean;
  location?: string;
  subTitle?: string; // e.g. "AI info" or music/location title
  media: string[]; // 1 for single image, multiple for carousel
  isVideo?: boolean;
  isReel?: boolean;
  overlayCaption?: string; // white pill subtitle over media like "here is why question No. 1"
  likesCount: number;
  isLiked: boolean;
  caption: string;
  comments: Comment[];
  commentsCount?: number;
  timestamp: string;
  isBookmarked?: boolean;
}

export interface Story {
  id: string;
  username: string;
  userAvatar: string;
  mediaUrl: string;
  timestamp: string;
  hasUnseen: boolean;
  isUserStory?: boolean;
  badgeType?: 'note' | 'user' | 'play' | 'none';
  noteText?: string;
}

export interface DirectMessage {
  id: string;
  sender: 'me' | 'them';
  type: 'text' | 'image' | 'like';
  content: string;
  timestamp: string;
  isRead?: boolean;
}

export interface DMThread {
  id: string;
  chatName: string;
  chatAvatar: string;
  isVerified?: boolean;
  isOnline?: boolean;
  lastActive?: string;
  subtext?: string;
  messages: DirectMessage[];
}

export interface NotificationItem {
  id: string;
  type: 'like' | 'follow' | 'comment' | 'mention';
  actorUsername: string;
  actorAvatar: string;
  message: string;
  targetMediaUrl?: string;
  timestamp: string;
  isFollowingBack?: boolean;
  isRead?: boolean;
}

export interface ExploreItem {
  id: string;
  mediaUrl: string;
  type: 'image' | 'reel';
  likesCount: number;
  commentsCount: number;
}

export type ThemeMode = 'light' | 'dark';
export type ActiveTab = 'home' | 'search' | 'reels' | 'notifications' | 'profile' | 'dashboard' | 'dms';
