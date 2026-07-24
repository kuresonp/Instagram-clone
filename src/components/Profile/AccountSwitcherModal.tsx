import React from 'react';
import { X, Check, Plus, Trash2, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useInstagramStore } from '../../store/useInstagramStore';
import { formatNumber } from '../../utils/formatters';

export const AccountSwitcherModal: React.FC = () => {
  const {
    showAccountSwitcherModal,
    setShowAccountSwitcherModal,
    setShowAddProfileModal,
    profile,
    profiles,
    switchProfile,
    deleteProfileAccount,
    themeMode
  } = useInstagramStore();

  if (!showAccountSwitcherModal) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div
        className={`w-full max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl border transition-colors overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-6 duration-200 ${
          themeMode === 'dark'
            ? 'bg-zinc-900 border-zinc-800 text-white'
            : 'bg-white border-zinc-200 text-zinc-900'
        }`}
      >
        {/* Handle bar for mobile sheet feel */}
        <div className="w-12 h-1.5 bg-zinc-300 dark:bg-zinc-700 rounded-full mx-auto mt-2.5 sm:hidden" />

        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-200 dark:border-zinc-800">
          <h2 className="text-base font-bold tracking-tight">Switch Accounts</h2>
          <button
            onClick={() => setShowAccountSwitcherModal(false)}
            className="p-1 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-zinc-500 dark:text-zinc-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Accounts List */}
        <div className="p-3 space-y-2 max-h-[60vh] overflow-y-auto">
          {profiles.map((acc) => {
            const isActive = acc.id === profile.id;
            return (
              <div
                key={acc.id}
                onClick={() => switchProfile(acc.id)}
                className={`group flex items-center justify-between p-3 rounded-2xl cursor-pointer transition-all border ${
                  isActive
                    ? 'bg-sky-50 dark:bg-sky-950/30 border-sky-300 dark:border-sky-800 shadow-sm'
                    : 'bg-zinc-50/60 dark:bg-zinc-800/40 border-transparent hover:border-zinc-200 dark:hover:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={acc.avatarUrl}
                      alt={acc.username}
                      className="w-12 h-12 rounded-full object-cover border border-zinc-200 dark:border-zinc-700"
                    />
                    {isActive && (
                      <div className="absolute -bottom-1 -right-1 bg-sky-500 text-white rounded-full p-0.5 border-2 border-white dark:border-zinc-900">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-1 font-bold text-sm">
                      <span>@{acc.username}</span>
                      {acc.isVerified && (
                        <span className="bg-sky-500 text-white rounded-full p-0.5 text-[9px]">
                          <Check className="w-2 h-2 stroke-[3]" />
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                      {acc.displayName} • {formatNumber(acc.followersCount)} followers
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                  {isActive ? (
                    <span className="text-xs font-bold text-sky-600 dark:text-sky-400 bg-sky-100 dark:bg-sky-900/50 px-2.5 py-1 rounded-full flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Active
                    </span>
                  ) : (
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => switchProfile(acc.id)}
                        className="px-3 py-1.5 bg-sky-500 text-white text-xs font-semibold rounded-xl hover:bg-sky-600 transition-colors shadow-sm"
                      >
                        Switch
                      </button>
                      {profiles.length > 1 && (
                        <button
                          onClick={() => deleteProfileAccount(acc.id)}
                          className="p-1.5 text-zinc-400 hover:text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/50 transition-colors"
                          title="Remove Account"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Add Account Option */}
        <div className="p-3 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
          <button
            onClick={() => {
              setShowAccountSwitcherModal(false);
              setShowAddProfileModal(true);
            }}
            className="w-full py-3 px-4 rounded-2xl border border-dashed border-sky-400 dark:border-sky-600 bg-sky-500/10 hover:bg-sky-500/20 text-sky-600 dark:text-sky-400 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            Add Existing or New Instagram Account
          </button>
        </div>
      </div>
    </div>
  );
};
