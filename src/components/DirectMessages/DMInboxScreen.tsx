import React, { useState } from 'react';
import { Search, Edit, Check, Plus, Trash2, ArrowLeft, ChevronDown } from 'lucide-react';
import { useInstagramStore } from '../../store/useInstagramStore';
import { DMChatScreen } from './DMChatScreen';

export const DMInboxScreen: React.FC = () => {
  const {
    dmThreads,
    activeChatThreadId,
    themeMode,
    profile,
    dmUsername,
    dmUserNote,
    dmRequestsText,
    setActiveChatThread,
    createDMThread,
    deleteDMThread,
    setActiveTab
  } = useInstagramStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [showNewThreadModal, setShowNewThreadModal] = useState(false);
  const [newChatName, setNewChatName] = useState('');
  const [newChatAvatar, setNewChatAvatar] = useState('');
  const [newChatSubtext, setNewChatSubtext] = useState('');

  if (activeChatThreadId) {
    return <DMChatScreen />;
  }

  const filteredThreads = dmThreads.filter((t) =>
    t.chatName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateThreadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChatName.trim()) return;
    const threadId = createDMThread(
      newChatName.trim(),
      newChatAvatar.trim() || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
      true
    );
    if (newChatSubtext.trim()) {
      useInstagramStore.getState().updateDMThread(threadId, { subtext: newChatSubtext.trim() });
    }
    setNewChatName('');
    setNewChatAvatar('');
    setNewChatSubtext('');
    setShowNewThreadModal(false);
    setActiveChatThread(threadId);
  };

  return (
    <div
      className={`w-full max-w-lg mx-auto min-h-screen pb-16 transition-colors ${
        themeMode === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
      }`}
    >
      {/* Top Header matching exact screenshot */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-20 bg-white/90 dark:bg-black/90 backdrop-blur-md">
        <button
          onClick={() => setActiveTab('home')}
          className="p-1 -ml-1 hover:opacity-70 transition-opacity"
          title="Back to Home"
        >
          <ArrowLeft className="w-6 h-6 stroke-[2]" />
        </button>

        <div
          onClick={() => setActiveTab('dashboard')}
          className="flex items-center gap-1.5 cursor-pointer font-bold text-lg hover:opacity-80 transition-opacity"
          title="Click to customize username & DMs"
        >
          <span>{dmUsername || 'anababy01237'}</span>
          <ChevronDown className="w-4 h-4 text-zinc-500" />
          <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
        </div>

        <button
          onClick={() => setShowNewThreadModal(true)}
          className="p-1 -mr-1 hover:opacity-70 transition-opacity"
          title="New Chat"
        >
          <Edit className="w-6 h-6 stroke-[2]" />
        </button>
      </div>

      {/* Search Bar */}
      <div className="p-3">
        <div
          className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs ${
            themeMode === 'dark' ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-black'
          }`}
        >
          <Search className="w-4 h-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent focus:outline-none placeholder-zinc-400 text-xs"
          />
        </div>
      </div>

      {/* Notes Row */}
      <div className="px-4 py-2 flex items-center gap-5 overflow-x-auto no-scrollbar border-b border-zinc-100 dark:border-zinc-900">
        <div
          onClick={() => setActiveTab('dashboard')}
          className="flex flex-col items-center gap-1 min-w-[68px] cursor-pointer group"
          title="Customize Your Note"
        >
          <div className="relative mt-2">
            <img
              src={profile.avatarUrl}
              alt="Your note"
              className="w-16 h-16 rounded-full object-cover border border-zinc-200 dark:border-zinc-800 group-hover:scale-105 transition-transform"
            />
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white dark:bg-zinc-800 text-[11px] px-2.5 py-0.5 rounded-full border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 font-medium whitespace-nowrap shadow-sm">
              {dmUserNote || 'Note...'}
            </div>
          </div>
          <span className="text-[11px] text-zinc-500 mt-1 font-medium">Your note</span>
        </div>

        {dmThreads.slice(0, 4).map((thread) => (
          <div
            key={thread.id}
            onClick={() => setActiveChatThread(thread.id)}
            className="flex flex-col items-center gap-1 min-w-[68px] cursor-pointer group"
          >
            <div className="relative mt-2">
              <img
                src={thread.chatAvatar}
                alt={thread.chatName}
                className="w-16 h-16 rounded-full object-cover border border-zinc-200 dark:border-zinc-800 group-hover:scale-105 transition-transform"
              />
              {thread.isOnline && (
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white dark:border-black" />
              )}
            </div>
            <span className="text-[11px] text-zinc-700 dark:text-zinc-300 truncate max-w-[68px]">
              {thread.chatName.split(' ')[0]}
            </span>
          </div>
        ))}
      </div>

      {/* Messages Header Row matching screenshot */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <span className="font-bold text-base text-black dark:text-white">Messages</span>
        <button
          onClick={() => setActiveTab('dashboard')}
          className="text-sm font-semibold text-sky-500 hover:underline"
        >
          {dmRequestsText || '1 Request'}
        </button>
      </div>

      {/* Chat Thread List */}
      <div className="divide-y divide-zinc-100 dark:divide-zinc-900">
        {filteredThreads.map((thread) => {
          const lastMsg = thread.messages[thread.messages.length - 1];
          const hasUnread = thread.messages.some((m) => !m.isRead && m.sender === 'them');

          return (
            <div
              key={thread.id}
              onClick={() => setActiveChatThread(thread.id)}
              className="flex items-center justify-between px-4 py-3.5 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 cursor-pointer transition-colors group"
            >
              <div className="flex items-center gap-3.5 min-w-0 flex-1">
                <div className="relative shrink-0">
                  <img
                    src={thread.chatAvatar}
                    alt={thread.chatName}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  {thread.isOnline && (
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white dark:border-black" />
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex items-center gap-1 font-semibold text-sm">
                    <span className="truncate">{thread.chatName}</span>
                    {thread.isVerified && (
                      <span className="bg-sky-500 text-white rounded-full p-0.5 text-[8px] inline-flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                    )}
                  </div>

                  <p
                    className={`text-xs truncate ${
                      hasUnread
                        ? 'font-bold text-black dark:text-white'
                        : 'text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    {thread.subtext ? (
                      thread.subtext
                    ) : lastMsg ? (
                      lastMsg.type === 'image' ? (
                        'Sent a photo'
                      ) : (
                        `${lastMsg.sender === 'me' ? 'You: ' : ''}${lastMsg.content}`
                      )
                    ) : (
                      'No messages yet'
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 pl-2">
                {hasUnread && <span className="w-2.5 h-2.5 bg-sky-500 rounded-full" />}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteDMThread(thread.id);
                  }}
                  className="p-1 opacity-0 group-hover:opacity-100 text-zinc-400 hover:text-red-500 transition-opacity"
                  title="Delete Thread"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* New Thread Modal */}
      {showNewThreadModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div
            className={`w-full max-w-sm rounded-2xl p-4 shadow-2xl border ${
              themeMode === 'dark'
                ? 'bg-zinc-900 border-zinc-800 text-white'
                : 'bg-white border-zinc-200 text-black'
            }`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
              <h3 className="font-bold text-base">Create New Chat Thread</h3>
              <button
                onClick={() => setShowNewThreadModal(false)}
                className="text-zinc-400 hover:text-black dark:hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateThreadSubmit} className="space-y-3 mt-3 text-xs">
              <div>
                <label className="block text-zinc-500 mb-1 font-semibold">User Profile Name</label>
                <input
                  type="text"
                  placeholder="e.g. Devin Jatho"
                  value={newChatName}
                  onChange={(e) => setNewChatName(e.target.value)}
                  className={`w-full p-2.5 rounded-lg border focus:outline-none ${
                    themeMode === 'dark'
                      ? 'bg-black border-zinc-700 text-white'
                      : 'bg-zinc-50 border-zinc-200 text-black'
                  }`}
                  required
                />
              </div>

              <div>
                <label className="block text-zinc-500 mb-1 font-semibold">Status / Subtext</label>
                <input
                  type="text"
                  placeholder="e.g. Sent a message • 3w"
                  value={newChatSubtext}
                  onChange={(e) => setNewChatSubtext(e.target.value)}
                  className={`w-full p-2.5 rounded-lg border focus:outline-none ${
                    themeMode === 'dark'
                      ? 'bg-black border-zinc-700 text-white'
                      : 'bg-zinc-50 border-zinc-200 text-black'
                  }`}
                />
              </div>

              <div>
                <label className="block text-zinc-500 mb-1 font-semibold">Avatar Image URL (optional)</label>
                <input
                  type="text"
                  placeholder="https://images.unsplash.com/..."
                  value={newChatAvatar}
                  onChange={(e) => setNewChatAvatar(e.target.value)}
                  className={`w-full p-2.5 rounded-lg border focus:outline-none ${
                    themeMode === 'dark'
                      ? 'bg-black border-zinc-700 text-white'
                      : 'bg-zinc-50 border-zinc-200 text-black'
                  }`}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewThreadModal(false)}
                  className="px-3 py-2 rounded-lg bg-zinc-200 dark:bg-zinc-800 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-sky-500 text-white font-semibold hover:bg-sky-600"
                >
                  Create Chat
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
