import React, { useState } from 'react';
import {
  ArrowLeft,
  Phone,
  Video,
  Image as ImageIcon,
  Heart,
  Send,
  Trash2,
  Check,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';
import { useInstagramStore } from '../../store/useInstagramStore';

export const DMChatScreen: React.FC = () => {
  const {
    dmThreads,
    activeChatThreadId,
    themeMode,
    setActiveChatThread,
    addDMMessage,
    deleteDMMessage
  } = useInstagramStore();

  const thread = dmThreads.find((t) => t.id === activeChatThreadId);

  const [inputMessage, setInputMessage] = useState('');
  const [senderType, setSenderType] = useState<'me' | 'them'>('me');
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [showImageModal, setShowImageModal] = useState(false);

  if (!thread) {
    return (
      <div className="p-8 text-center">
        <p>Chat thread not found.</p>
        <button onClick={() => setActiveChatThread(null)} className="mt-2 text-sky-500 underline">
          Back to inbox
        </button>
      </div>
    );
  }

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    addDMMessage(thread.id, {
      sender: senderType,
      type: 'text',
      content: inputMessage.trim(),
      timestamp: timeString,
      isRead: true
    });

    setInputMessage('');
  };

  const handleSendImage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrlInput.trim()) return;

    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    addDMMessage(thread.id, {
      sender: senderType,
      type: 'image',
      content: imageUrlInput.trim(),
      timestamp: timeString,
      isRead: true
    });

    setImageUrlInput('');
    setShowImageModal(false);
  };

  return (
    <div
      className={`w-full max-w-lg mx-auto h-screen flex flex-col justify-between transition-colors ${
        themeMode === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
      }`}
    >
      {/* Top Header */}
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-black/80 backdrop-blur-md sticky top-0 z-20">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={() => setActiveChatThread(null)}
            className="p-1 hover:opacity-70 transition-opacity"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>

          <div className="relative">
            <img
              src={thread.chatAvatar}
              alt={thread.chatName}
              className="w-9 h-9 rounded-full object-cover"
            />
            {thread.isOnline && (
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white dark:border-black" />
            )}
          </div>

          <div className="min-w-0 flex flex-col">
            <div className="flex items-center gap-1 font-bold text-sm leading-tight">
              <span className="truncate">{thread.chatName}</span>
              {thread.isVerified && (
                <span className="bg-sky-500 text-white rounded-full p-0.5 text-[8px]">
                  <Check className="w-2 h-2 stroke-[3]" />
                </span>
              )}
            </div>
            <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
              {thread.lastActive || 'Active now'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-1 hover:opacity-70">
            <Phone className="w-5 h-5" />
          </button>
          <button className="p-1 hover:opacity-70">
            <Video className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Messages List Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <div className="text-center my-4 space-y-1">
          <img
            src={thread.chatAvatar}
            alt={thread.chatName}
            className="w-20 h-20 rounded-full object-cover mx-auto mb-2 border border-zinc-200 dark:border-zinc-800"
          />
          <h2 className="font-bold text-base">{thread.chatName}</h2>
          <p className="text-xs text-zinc-500">Instagram · Custom Local Thread</p>
          <button className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-xs font-semibold mt-1">
            View Profile
          </button>
        </div>

        {thread.messages.map((msg) => {
          const isMe = msg.sender === 'me';

          return (
            <div
              key={msg.id}
              className={`flex flex-col group ${isMe ? 'items-end' : 'items-start'}`}
            >
              <div className="flex items-end gap-1.5 max-w-[80%]">
                {!isMe && (
                  <img
                    src={thread.chatAvatar}
                    alt={thread.chatName}
                    className="w-6 h-6 rounded-full object-cover mb-1"
                  />
                )}

                <div
                  className={`relative p-3 text-xs rounded-2xl leading-relaxed shadow-sm ${
                    isMe
                      ? 'bg-gradient-to-r from-purple-600 to-sky-500 text-white rounded-br-none'
                      : themeMode === 'dark'
                      ? 'bg-zinc-800 text-white rounded-bl-none'
                      : 'bg-zinc-100 text-black rounded-bl-none'
                  }`}
                >
                  {msg.type === 'image' ? (
                    <img
                      src={msg.content}
                      alt="Attachment"
                      className="max-w-[220px] rounded-xl object-cover my-1"
                    />
                  ) : (
                    <span>{msg.content}</span>
                  )}

                  <div className="text-[9px] opacity-70 text-right mt-1 font-mono">
                    {msg.timestamp}
                  </div>

                  {/* Delete button on hover */}
                  <button
                    onClick={() => deleteDMMessage(thread.id, msg.id)}
                    className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Delete Message"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Bottom Control & Input Bar */}
      <div className="p-3 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black sticky bottom-0 z-20 space-y-2">
        {/* Quick Sender Switcher Bar */}
        <div className="flex items-center justify-between text-xs px-2 py-1 bg-zinc-100 dark:bg-zinc-900 rounded-lg">
          <span className="text-zinc-500 font-medium">Send as:</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setSenderType('me')}
              className={`px-2.5 py-0.5 rounded-md font-bold transition-colors ${
                senderType === 'me'
                  ? 'bg-purple-600 text-white'
                  : 'text-zinc-500 hover:text-black dark:hover:text-white'
              }`}
            >
              Me (Right)
            </button>
            <button
              onClick={() => setSenderType('them')}
              className={`px-2.5 py-0.5 rounded-md font-bold transition-colors ${
                senderType === 'them'
                  ? 'bg-zinc-700 text-white'
                  : 'text-zinc-500 hover:text-black dark:hover:text-white'
              }`}
            >
              Them (Left)
            </button>
          </div>
        </div>

        {/* Message Input Form */}
        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
          <div
            className={`flex-1 flex items-center gap-2 px-3 py-2 rounded-full border ${
              themeMode === 'dark'
                ? 'bg-zinc-900 border-zinc-800 text-white'
                : 'bg-zinc-100 border-zinc-200 text-black'
            }`}
          >
            <button
              type="button"
              onClick={() => setShowImageModal(true)}
              className="text-zinc-400 hover:text-pink-500 transition-colors"
              title="Attach Photo"
            >
              <ImageIcon className="w-5 h-5" />
            </button>

            <input
              type="text"
              placeholder={`Message as ${senderType === 'me' ? 'You' : thread.chatName}...`}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              className="w-full bg-transparent focus:outline-none text-xs placeholder-zinc-400"
            />
          </div>

          <button
            type="submit"
            disabled={!inputMessage.trim()}
            className="p-2.5 bg-sky-500 text-white rounded-full disabled:opacity-40 hover:bg-sky-600 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Image Attach Modal */}
      {showImageModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div
            className={`w-full max-w-sm rounded-2xl p-4 border ${
              themeMode === 'dark' ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-zinc-200 text-black'
            }`}
          >
            <h3 className="font-bold text-sm mb-2">Attach Image Message</h3>
            <form onSubmit={handleSendImage} className="space-y-3 text-xs">
              <input
                type="text"
                placeholder="https://images.unsplash.com/..."
                value={imageUrlInput}
                onChange={(e) => setImageUrlInput(e.target.value)}
                className="w-full p-2.5 rounded-lg border bg-transparent"
                required
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowImageModal(false)}
                  className="px-3 py-1.5 rounded-lg bg-zinc-200 dark:bg-zinc-800 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-sky-500 text-white font-semibold"
                >
                  Send Image
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
