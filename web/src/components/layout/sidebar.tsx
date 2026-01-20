
import React from 'react';

export const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 border-r border-slate-200 dark:border-slate-800 flex flex-col h-screen sticky top-0 bg-background-light dark:bg-background-dark hidden md:flex">
      <div className="p-6 flex flex-col gap-8 h-full">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-primary rounded-lg p-2 flex items-center justify-center">
            <span className="material-symbols-outlined text-white">hub</span>
          </div>
          <div className="flex flex-col">
            <h1 className="text-slate-900 dark:text-white text-base font-bold leading-tight tracking-tight">Discovery Hub</h1>
            <p className="text-slate-500 dark:text-[#9dabb9] text-xs font-normal">Global Platform</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-2 flex-1">
          <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-[#9dabb9] hover:bg-slate-100 dark:hover:bg-[#283039] transition-colors" href="#">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>article</span>
            <p className="text-sm font-medium">Blogging</p>
          </a>
          <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 text-primary" href="#">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>group</span>
            <p className="text-sm font-medium">Groups</p>
          </a>
          <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-[#9dabb9] hover:bg-slate-100 dark:hover:bg-[#283039] transition-colors" href="#">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>chat_bubble</span>
            <p className="text-sm font-medium">Chat</p>
          </a>
          <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-[#9dabb9] hover:bg-slate-100 dark:hover:bg-[#283039] transition-colors" href="#">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>mail</span>
            <p className="text-sm font-medium">Messages</p>
          </a>
        </nav>

        {/* User Profile */}
        <div className="mt-auto pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3 px-3 py-2">
            <div 
              className="size-10 rounded-full bg-cover bg-center shrink-0" 
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDFBFKevO_SppZifWf6UzrJyFnLl1AcqQ_EsqEZpSUS3Bsu2DB4-6yLmNDzx788e1sRk7yqD1XPfWATH47RL-Sto6MdbcjhiP4TbkQaTNiKsWC1lkEpyIDvwXpoxaLyph2P7sJRl0xnVGZPNBGFIJbS4Bh9wPtFoahdhVh5jXSOizAJjW1IyU59azCyL1Jb8C9iUbjk9yTHd3zfpXDMmhQEoKik8S1q1cB8zGIQqlPKeEKTpyQZelBEJnmwG4OUlbnspItIobAL9r7N')" }}
            ></div>
            <div className="flex flex-col overflow-hidden">
              <p className="text-sm font-bold truncate">Alex Rivera</p>
              <p className="text-xs text-slate-500 dark:text-[#9dabb9] truncate">Pro Member</p>
            </div>
            <button className="ml-auto text-slate-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-sm">settings</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

