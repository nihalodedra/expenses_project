import React from 'react';
import { Bell, Search, Mic } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TopNav() {
  return (
    <header className="h-20 px-8 flex items-center justify-between glass-panel border-x-0 border-t-0 rounded-none z-40 sticky top-0 bg-background/50 backdrop-blur-xl">
      
      {/* Search Bar */}
      <div className="relative w-96">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Ask AI or search transactions..."
          className="glass-input pl-11 pr-12 w-full rounded-full bg-white/5 border-white/10 focus:border-neonPurple/50 focus:ring-neonPurple/50"
        />
        <button className="absolute inset-y-0 right-2 flex items-center px-2 hover:text-neonBlue transition-colors group">
          <Mic className="h-5 w-5 text-gray-400 group-hover:text-neonBlue" />
        </button>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-6">
        <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
          <Bell className="w-6 h-6" />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-neonBlue rounded-full shadow-[0_0_8px_rgba(0,240,255,0.8)] animate-pulse"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-6 border-l border-white/10">
          <div className="text-right hidden md:block">
            <p className="text-sm font-medium text-white">Alex Mercer</p>
            <p className="text-xs text-neonBlue">Pro Member</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-neonPurple to-neonBlue p-[2px]">
            <img 
              src="https://i.pravatar.cc/150?img=11" 
              alt="Profile" 
              className="w-full h-full rounded-full object-cover border-2 border-background"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
