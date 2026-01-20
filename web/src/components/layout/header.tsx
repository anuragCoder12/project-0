
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between sticky top-0 z-30 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-[#283039] px-4 sm:px-8 py-4">
      <div className="flex items-center gap-4 sm:gap-8 flex-1">
        <div className="flex items-center gap-2 shrink-0">
          <span className="material-symbols-outlined text-primary">explore</span>
          <h2 className="text-slate-900 dark:text-white text-lg font-bold tracking-tight">Groups</h2>
        </div>
        <label className="flex items-center bg-slate-100 dark:bg-[#283039] rounded-lg px-4 py-2 w-full max-w-md">
          <span className="material-symbols-outlined text-slate-400 dark:text-[#9dabb9] text-[20px]">search</span>
          <input 
            className="bg-transparent border-none focus:ring-0 text-sm placeholder:text-slate-500 dark:placeholder:text-[#9dabb9] w-full" 
            placeholder="Search communities..." 
            type="text"
          />
        </label>
      </div>

      <div className="flex items-center gap-6 ml-4">
        <nav className="hidden xl:flex items-center gap-6 shrink-0">
          <a className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-white text-sm font-medium transition-colors" href="#">My Groups</a>
          <a className="text-primary text-sm font-bold" href="#">Discover</a>
          <a className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-white text-sm font-medium transition-colors" href="#">Invitations</a>
          <a className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-white text-sm font-medium transition-colors" href="#">Events</a>
        </nav>
        <div className="flex items-center gap-2 border-l border-slate-200 dark:border-slate-800 pl-6">
          <button className="p-2 rounded-lg bg-slate-100 dark:bg-[#283039] text-slate-600 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
            <span className="material-symbols-outlined text-[20px]">notifications</span>
          </button>
          <button className="p-2 rounded-lg bg-slate-100 dark:bg-[#283039] text-slate-600 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
            <span className="material-symbols-outlined text-[20px]">settings</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
