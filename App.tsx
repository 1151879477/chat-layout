
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatView } from './components/ChatView';
import { POIView } from './components/POIView';
import { EmptyState } from './components/EmptyState';
import { MOCK_GROUPS } from './constants';
import { ChatItem, ChatType } from './types';

const App: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<ChatItem | null>(null);

  const renderContent = () => {
    if (!selectedItem) {
      return <EmptyState />;
    }

    switch (selectedItem.type) {
      case ChatType.SINGLE:
      case ChatType.GROUP:
        return <ChatView key={selectedItem.id} chat={selectedItem} />;
      case ChatType.POI:
        return <POIView key={selectedItem.id} poi={selectedItem} />;
      default:
        return <EmptyState />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-white text-slate-900 overflow-hidden font-sans">
      {/* Global Navigation - Minimal Left Rail */}
      <nav className="w-20 bg-slate-900 flex flex-col items-center py-6 gap-6 z-20 shadow-2xl">
        <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center mb-4 cursor-pointer hover:bg-indigo-400 transition-colors">
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </div>
        
        <div className="flex-1 flex flex-col gap-4">
            <button className="w-10 h-10 text-slate-500 hover:text-white transition-colors relative group">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">Home</span>
            </button>
            <button className="w-10 h-10 text-white bg-slate-800 rounded-xl flex items-center justify-center relative group">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
                <div className="absolute top-0 right-0 w-2 h-2 bg-indigo-500 rounded-full"></div>
            </button>
            <button className="w-10 h-10 text-slate-500 hover:text-white transition-colors relative group">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">Maps</span>
            </button>
        </div>

        <button className="w-10 h-10 text-slate-500 hover:text-white transition-colors relative group">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
      </nav>

      {/* Primary Sidebar */}
      <Sidebar 
        groups={MOCK_GROUPS} 
        selectedId={selectedItem?.id} 
        onSelect={(item) => setSelectedItem(item)} 
      />

      {/* Dynamic Content Area */}
      <main className="flex-1 overflow-hidden">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
