import React from 'react';

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="w-full space-y-3.5 animate-pulse">
      {/* 5 Shimmer User Accordion Cards */}
      {[1, 2, 3, 4, 5].map((item) => (
        <div
          key={item}
          className="w-full p-4 rounded-2xl glass-panel border border-slate-800/80 flex items-center justify-between"
        >
          <div className="flex items-center space-x-3.5">
            {/* Avatar circle skeleton */}
            <div className="w-11 h-11 rounded-full bg-slate-800" />

            {/* Username & type lines skeleton */}
            <div className="space-y-2">
              <div className="h-4 w-32 bg-slate-800 rounded-md" />
              <div className="h-3 w-20 bg-slate-800/60 rounded-md" />
            </div>
          </div>

          {/* Chevron icon skeleton */}
          <div className="w-8 h-8 rounded-xl bg-slate-800" />
        </div>
      ))}
    </div>
  );
};
