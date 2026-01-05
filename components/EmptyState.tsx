
import React from 'react';

export const EmptyState: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-slate-50 text-slate-400 px-6 text-center">
      <div className="w-24 h-24 bg-white rounded-3xl shadow-sm flex items-center justify-center mb-6">
        <svg className="w-10 h-10 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
      </div>
      <h2 className="text-xl font-bold text-slate-800 mb-2">Welcome to Nexus</h2>
      <p className="max-w-xs text-sm leading-relaxed mb-8">
        Select a conversation or explore a point of interest from the sidebar to get started.
      </p>
      <div className="flex gap-4">
        <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center animate-pulse"></div>
            <span className="text-[10px] font-bold uppercase tracking-tighter">Connect</span>
        </div>
        <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center animate-pulse [animation-delay:0.2s]"></div>
            <span className="text-[10px] font-bold uppercase tracking-tighter">Chat</span>
        </div>
        <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center animate-pulse [animation-delay:0.4s]"></div>
            <span className="text-[10px] font-bold uppercase tracking-tighter">Explore</span>
        </div>
      </div>
    </div>
  );
};
