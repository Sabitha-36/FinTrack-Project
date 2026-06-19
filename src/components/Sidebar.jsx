import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ArrowUpCircle, ArrowDownCircle, PieChart, Target, FileText } from 'lucide-react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/income', label: 'Income', icon: ArrowUpCircle },
  { path: '/expenses', label: 'Expenses', icon: ArrowDownCircle },
  { path: '/budget', label: 'Budgets', icon: PieChart },
  { path: '/savings', label: 'Savings Goals', icon: Target },
  { path: '/reports', label: 'Reports', icon: FileText },
];

export default function Sidebar() {
  return (
    <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 min-h-[calc(100vh-4rem)] p-4 flex flex-col gap-1 transition-colors duration-300 hidden md:flex">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) => `
            flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200
            ${isActive 
              ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400 shadow-xs' 
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40'}
          `}
        >
          <item.icon className="w-5 h-5" />
          <span>{item.label}</span>
        </NavLink>
      ))}
    </aside>
  );
}