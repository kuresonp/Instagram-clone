import React from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';
import { useInstagramStore } from '../../store/useInstagramStore';

interface MobileFrameProps {
  children: React.ReactNode;
}

export const MobileFrame: React.FC<MobileFrameProps> = ({ children }) => {
  const { viewMode, themeMode } = useInstagramStore();

  if (viewMode === 'responsive') {
    return <div className="w-full min-h-screen">{children}</div>;
  }

  // Mobile Device Mockup Frame Mode
  return (
    <div className="min-h-screen py-8 px-2 flex items-center justify-center bg-zinc-100 dark:bg-zinc-950 transition-colors">
      <div className="relative w-full max-w-[420px] h-[860px] bg-black rounded-[50px] shadow-2xl p-3 border-[6px] border-zinc-800 ring-1 ring-zinc-700/50 flex flex-col justify-between overflow-hidden">
        {/* Dynamic Notch / Island */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 z-40 w-32 h-6 bg-black rounded-b-2xl flex items-center justify-center">
          <div className="w-3 h-3 bg-zinc-900 rounded-full border border-zinc-800" />
        </div>

        {/* Mobile Status Bar */}
        <div className="relative z-30 flex items-center justify-between px-6 pt-2 pb-1 text-xs font-semibold text-white">
          <span className="font-semibold tracking-tight">08:53</span>
          <div className="flex items-center gap-1.5 text-[11px]">
            <Signal className="w-3.5 h-3.5 fill-current" />
            <Wifi className="w-3.5 h-3.5" />
            <span className="font-semibold text-[10px] ml-0.5">4G</span>
            <div className="flex items-center gap-0.5 bg-amber-400 text-black px-1 rounded text-[9px] font-bold">
              69
            </div>
            <Battery className="w-4 h-4 fill-current" />
          </div>
        </div>

        {/* Screen Viewport */}
        <div
          className={`flex-1 overflow-y-auto rounded-t-[32px] rounded-b-[36px] relative no-scrollbar ${
            themeMode === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
          }`}
        >
          {children}
        </div>

        {/* Home Bar Indicator */}
        <div className="relative z-30 pt-1 pb-0.5 flex justify-center">
          <div className="w-32 h-1 bg-zinc-500 rounded-full" />
        </div>
      </div>
    </div>
  );
};
