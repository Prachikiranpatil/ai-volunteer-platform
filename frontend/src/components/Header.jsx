import React from 'react';
import { Menu, Bell, Search, UserCircle } from 'lucide-react';

const Header = ({ toggleSidebar }) => {
  return (
    <header className="h-20 border-b border-white/5 bg-[#111111]/60 backdrop-blur-md flex items-center justify-between px-6 z-20 shrink-0 sticky top-0">
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
          aria-label="Toggle Sidebar"
        >
          <Menu size={24} />
        </button>

        <div className="hidden md:flex items-center gap-2 bg-[#1A1A1A] rounded-full px-4 py-2 border border-white/5 focus-within:border-indigo-500/50 focus-within:ring-1 focus-within:ring-indigo-500/50 transition-all shadow-inner">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search areas, volunteers..."
            className="bg-transparent border-none text-sm text-gray-200 placeholder-gray-600 focus:outline-none w-64"
          />
        </div>
      </div>

      <div className="flex items-center gap-5">
        <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-pink-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(236,72,153,0.8)]"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-5 border-l border-white/10 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-gray-200 group-hover:text-white transition-colors">NGO Admin</p>
            <p className="text-xs text-gray-500">Relief Coordinator</p>
          </div>
          <UserCircle size={36} className="text-gray-400 group-hover:text-indigo-400 transition-colors" />
        </div>
      </div>
    </header>
  );
};

export default Header;
