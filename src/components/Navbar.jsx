import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { Sun, Moon, Wallet } from 'lucide-react';

export default function Navbar() {
  const { darkMode, setDarkMode, balance } = useFinance();

  return (
    <nav className="h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 shadow-sm flex items-center justify-between px-6 sticky top-0 z-40 transition-colors">
      <div className="flex items-center gap-2 font-bold text-xl text-indigo-600 dark:text-indigo-400">
        <Wallet className="w-6 h-6" />
        <span>FinTrack</span>
      </div>

      <div className="flex items-center gap-6">
        <div className="text-right hidden sm:block">
          <p className="text-xs text-slate-400">Net Portfolio Balance</p>
          <p className={`text-sm font-semibold ${balance >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
            ${balance.toLocaleString()}
          </p>
        </div>

        <button 
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:ring-2 hover:ring-indigo-400 transition cursor-pointer"
          aria-label="Toggle Theme Mode"
        >
          {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
        </button>
      </div>
    </nav>
  );
}