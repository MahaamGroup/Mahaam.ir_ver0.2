import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavigationProgressProps {
  isNavigating: boolean;
}

export const NavigationProgress: React.FC<NavigationProgressProps> = ({ isNavigating }) => {
  return (
    <>
      {/* 1. Sleek Top Progress Bar (NProgress / Next.js Style) */}
      <AnimatePresence>
        {isNavigating && (
          <motion.div
            key="nav-progress-bar"
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ 
              scaleX: [0, 0.35, 0.75, 0.9],
              opacity: 1 
            }}
            exit={{ 
              scaleX: 1, 
              opacity: 0,
              transition: { duration: 0.25, ease: 'easeOut' }
            }}
            transition={{ 
              duration: 0.45, 
              ease: [0.16, 1, 0.3, 1],
              times: [0, 0.25, 0.65, 1]
            }}
            style={{ transformOrigin: '0% 50%' }}
            className="fixed top-0 left-0 right-0 h-[3px] z-[9999] bg-gradient-to-r from-[#3658B6] via-[#6DA616] to-[#9FC9E8] shadow-[0_0_12px_rgba(54,88,182,0.85)] pointer-events-none"
          >
            {/* Leading Edge Glow */}
            <span className="absolute top-0 right-0 w-24 h-full bg-white/40 blur-[2px]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Subtle Skeleton Shimmer Layer during Transition */}
      <AnimatePresence>
        {isNavigating && (
          <motion.div
            key="nav-skeleton-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-x-0 top-20 bottom-0 z-30 pointer-events-none bg-[#F8F6F1]/60 backdrop-blur-[1.5px] flex flex-col items-center justify-start pt-8 sm:pt-12 px-4"
          >
            <div className="w-full max-w-4xl mx-auto space-y-5 animate-pulse">
              {/* Badge & Title Skeleton */}
              <div className="flex flex-col items-center space-y-3">
                <div className="h-4 bg-[#BAC3CE]/40 rounded-full w-36" />
                <div className="h-8 sm:h-10 bg-[#BAC3CE]/50 rounded-2xl w-3/4 sm:w-1/2" />
                <div className="h-4 bg-[#BAC3CE]/30 rounded-full w-2/3 max-w-md" />
              </div>

              {/* Cards Grid Skeleton */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <div className="h-28 rounded-2xl bg-white/70 border border-[#BAC3CE]/40 shadow-xs p-4 space-y-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#BAC3CE]/30" />
                  <div className="h-3.5 bg-[#BAC3CE]/40 rounded w-3/4" />
                  <div className="h-2.5 bg-[#BAC3CE]/20 rounded w-1/2" />
                </div>
                <div className="h-28 rounded-2xl bg-white/70 border border-[#BAC3CE]/40 shadow-xs p-4 space-y-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#BAC3CE]/30" />
                  <div className="h-3.5 bg-[#BAC3CE]/40 rounded w-3/4" />
                  <div className="h-2.5 bg-[#BAC3CE]/20 rounded w-1/2" />
                </div>
                <div className="h-28 rounded-2xl bg-white/70 border border-[#BAC3CE]/40 shadow-xs p-4 space-y-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#BAC3CE]/30" />
                  <div className="h-3.5 bg-[#BAC3CE]/40 rounded w-3/4" />
                  <div className="h-2.5 bg-[#BAC3CE]/20 rounded w-1/2" />
                </div>
              </div>

              {/* Subtle Loading Text Indicator */}
              <div className="pt-2 flex items-center justify-center gap-2 text-xs font-medium text-slate-400">
                <span className="w-2 h-2 rounded-full bg-[#3658B6] animate-ping" />
                <span>در حال آماده‌سازی صفحه...</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
