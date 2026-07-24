import React, { useState, useRef, useEffect } from 'react';
import { RefreshCw, CheckCircle2 } from 'lucide-react';

interface PullToRefreshProps {
  children: React.ReactNode;
  onRefresh: () => Promise<void> | void;
}

export const PullToRefresh: React.FC<PullToRefreshProps> = ({ children, onRefresh }) => {
  const [pullDistance, setPullDistance] = useState(0);
  const [isPulling, setIsPulling] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const startYRef = useRef<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const PULL_THRESHOLD = 55;

  const handleStart = (clientY: number) => {
    // Only pull if container or window is scrolled at the top
    const scrollTop = window.scrollY || document.documentElement.scrollTop || containerRef.current?.scrollTop || 0;
    if (scrollTop <= 2 && !isRefreshing) {
      startYRef.current = clientY;
      setIsPulling(true);
    }
  };

  const handleMove = (clientY: number) => {
    if (!isPulling || isRefreshing) return;
    const diff = clientY - startYRef.current;
    if (diff > 0) {
      // Elastic resistance calculation
      const dist = Math.min(90, Math.pow(diff, 0.85) * 2.2);
      setPullDistance(dist);
    } else {
      setPullDistance(0);
    }
  };

  const handleEnd = async () => {
    if (!isPulling) return;
    setIsPulling(false);

    if (pullDistance >= PULL_THRESHOLD && !isRefreshing) {
      setIsRefreshing(true);
      setPullDistance(50); // Hold at spinner position

      try {
        await onRefresh();
      } catch (e) {
        console.error(e);
      }

      // Keep spinner visible for realistic feel
      setTimeout(() => {
        setIsRefreshing(false);
        setPullDistance(0);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 2200);
      }, 1000);
    } else {
      setPullDistance(0);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden select-none"
      onTouchStart={(e) => handleStart(e.touches[0].clientY)}
      onTouchMove={(e) => handleMove(e.touches[0].clientY)}
      onTouchEnd={handleEnd}
      onMouseDown={(e) => handleStart(e.clientY)}
      onMouseMove={(e) => {
        if (e.buttons === 1) handleMove(e.clientY);
      }}
      onMouseUp={handleEnd}
      onMouseLeave={handleEnd}
    >
      {/* Pull Indicator Area */}
      <div
        className="flex items-center justify-center transition-all duration-150 overflow-hidden"
        style={{
          height: isRefreshing ? '52px' : `${pullDistance}px`,
          opacity: isRefreshing ? 1 : Math.min(1, pullDistance / PULL_THRESHOLD)
        }}
      >
        <div className="flex items-center gap-2 px-3 py-1.5 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md rounded-full shadow-md border border-zinc-200 dark:border-zinc-800 text-xs font-semibold">
          <RefreshCw
            className={`w-4 h-4 text-pink-500 transition-transform ${
              isRefreshing
                ? 'animate-spin'
                : ''
            }`}
            style={{
              transform: !isRefreshing ? `rotate(${pullDistance * 4}deg)` : undefined
            }}
          />
          <span className="text-zinc-700 dark:text-zinc-300">
            {isRefreshing
              ? 'Refreshing feed...'
              : pullDistance >= PULL_THRESHOLD
              ? 'Release to refresh'
              : 'Pull down to refresh'}
          </span>
        </div>
      </div>

      {/* Main Children Feed Content */}
      <div
        className="transition-transform duration-200"
        style={{
          transform: isRefreshing ? 'translateY(0px)' : `translateY(0px)`
        }}
      >
        {children}
      </div>

      {/* Floating Refresh Updated Toast Banner */}
      {showToast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2 bg-zinc-900/95 text-white dark:bg-white/95 dark:text-black rounded-full shadow-xl text-xs font-bold animate-bounce border border-zinc-700 dark:border-zinc-300">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
          <span>Feed updated!</span>
        </div>
      )}
    </div>
  );
};
