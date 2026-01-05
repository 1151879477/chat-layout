
import React from 'react';
import { ChatItem } from '../types';

interface POIViewProps {
  poi: ChatItem;
}

export const POIView: React.FC<POIViewProps> = ({ poi }) => {
  return (
    <div className="flex-1 h-full overflow-y-auto bg-slate-50 custom-scrollbar">
      {/* Hero Section */}
      <div className="relative h-72 w-full overflow-hidden">
        <img 
          src={poi.avatar.replace('100/100', '1200/600')} 
          className="w-full h-full object-cover"
          alt={poi.name} 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-6 left-8">
          <span className="bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-md mb-2 inline-block">
            Featured Location
          </span>
          <h1 className="text-4xl font-bold text-white mb-2">{poi.name}</h1>
          <div className="flex items-center gap-4 text-white/90">
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-sm font-semibold">{poi.rating} Rating</span>
            </div>
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-sm font-medium">{poi.location}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-8 py-10 grid grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="col-span-2 space-y-8">
          <section className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-4">About this place</h3>
            <p className="text-slate-600 leading-relaxed">
              {poi.description || "Discover the magic of this unique location. Perfect for meetings, focused work, or just relaxing with the finest offerings in the district."}
              {" "}Located in the vibrant {poi.location}, this spot has become a local favorite for its atmosphere and exceptional quality.
            </p>
          </section>

          <section className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Gallery</h3>
            <div className="grid grid-cols-2 gap-4">
              <img src={`https://picsum.photos/seed/${poi.id}a/400/300`} className="rounded-xl w-full h-48 object-cover hover:opacity-90 transition-opacity cursor-pointer" alt="" />
              <img src={`https://picsum.photos/seed/${poi.id}b/400/300`} className="rounded-xl w-full h-48 object-cover hover:opacity-90 transition-opacity cursor-pointer" alt="" />
            </div>
          </section>

          <section className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Reviews</h3>
            <div className="space-y-6">
              {[1, 2].map((i) => (
                <div key={i} className="flex gap-4">
                  <img src={`https://picsum.photos/seed/reviewer${i}/100/100`} className="w-10 h-10 rounded-full" alt="" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-bold text-slate-800">User_{i}</h4>
                      <span className="text-xs text-slate-400">2 days ago</span>
                    </div>
                    <p className="text-sm text-slate-600 italic">"Absolutely fantastic vibe here. Best {poi.name.split(' ').pop()?.toLowerCase()} in town!"</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm space-y-6">
            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-indigo-100 transition-all flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Book a Visit
            </button>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span>Open: 08:00 - 22:00</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <span>+1 234 567 890</span>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-200 aspect-square rounded-2xl overflow-hidden relative shadow-inner">
             {/* Map Placeholder */}
             <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 p-6 text-center">
                <svg className="w-10 h-10 mb-2 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m6 13l5.447-2.724a1 1 0 00.553-.894V5.618a1 1 0 00-1.447-.894L15 7m-6 13V7m6 10V7" />
                </svg>
                <p className="text-xs font-semibold uppercase">Interactive Map</p>
                <p className="text-[10px] mt-1">Requires location services</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
