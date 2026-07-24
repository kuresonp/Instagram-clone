import React from 'react';
import { Heart, MessageCircle, UserPlus, AtSign, Trash2, Settings } from 'lucide-react';
import { useInstagramStore } from '../../store/useInstagramStore';

export const NotificationsScreen: React.FC = () => {
  const {
    notifications,
    themeMode,
    deleteNotification,
    toggleFollowBack,
    markAllNotificationsRead,
    setActiveTab
  } = useInstagramStore();

  return (
    <div
      className={`w-full max-w-lg mx-auto min-h-screen pb-12 transition-colors ${
        themeMode === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
      }`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-200 dark:border-zinc-800">
        <h1 className="text-xl font-bold tracking-tight">Notifications</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={markAllNotificationsRead}
            className="text-xs font-semibold text-sky-500 hover:underline"
          >
            Mark all read
          </button>
          <button
            onClick={() => setActiveTab('dashboard')}
            className="p-1 hover:opacity-70 text-pink-600 dark:text-pink-400"
            title="Manage Notifications in Dashboard"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="divide-y divide-zinc-100 dark:divide-zinc-900">
        {notifications.length > 0 ? (
          notifications.map((notif) => (
            <div
              key={notif.id}
              className={`flex items-center justify-between p-3.5 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors group ${
                !notif.isRead ? 'bg-sky-50/50 dark:bg-sky-950/20' : ''
              }`}
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="relative">
                  <img
                    src={notif.actorAvatar}
                    alt={notif.actorUsername}
                    className="w-11 h-11 rounded-full object-cover"
                  />
                  <div className="absolute -bottom-1 -right-1 p-0.5 rounded-full bg-black text-white text-[10px]">
                    {notif.type === 'like' && <Heart className="w-3 h-3 text-red-500 fill-red-500" />}
                    {notif.type === 'comment' && <MessageCircle className="w-3 h-3 text-sky-400" />}
                    {notif.type === 'follow' && <UserPlus className="w-3 h-3 text-indigo-400" />}
                    {notif.type === 'mention' && <AtSign className="w-3 h-3 text-amber-400" />}
                  </div>
                </div>

                <div className="text-xs leading-snug min-w-0 flex-1">
                  <span className="font-bold mr-1 hover:underline cursor-pointer">
                    {notif.actorUsername}
                  </span>
                  <span className="text-zinc-700 dark:text-zinc-300">{notif.message}</span>
                  <span className="text-zinc-400 text-[10px] ml-1.5">{notif.timestamp}</span>
                </div>
              </div>

              {/* Action item on right: Target media or Follow button */}
              <div className="flex items-center gap-2 ml-2">
                {notif.type === 'follow' ? (
                  <button
                    onClick={() => toggleFollowBack(notif.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      notif.isFollowingBack
                        ? 'bg-zinc-200 dark:bg-zinc-800 text-black dark:text-white'
                        : 'bg-sky-500 hover:bg-sky-600 text-white'
                    }`}
                  >
                    {notif.isFollowingBack ? 'Following' : 'Follow'}
                  </button>
                ) : notif.targetMediaUrl ? (
                  <img
                    src={notif.targetMediaUrl}
                    alt="Target preview"
                    className="w-11 h-11 rounded-lg object-cover border border-zinc-200 dark:border-zinc-800"
                  />
                ) : null}

                <button
                  onClick={() => deleteNotification(notif.id)}
                  className="p-1 opacity-0 group-hover:opacity-100 text-zinc-400 hover:text-red-500 transition-opacity"
                  title="Delete Notification"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="p-12 text-center text-zinc-500">
            <p className="font-semibold text-base mb-1">No Notifications</p>
            <p className="text-xs">Add custom notifications in the Dashboard!</p>
          </div>
        )}
      </div>
    </div>
  );
};
