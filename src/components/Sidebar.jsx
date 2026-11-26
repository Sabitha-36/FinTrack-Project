
import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ArrowUpCircle,
  ArrowDownCircle,
  PieChart,
  Target,
  FileText
} from 'lucide-react';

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
    <aside className="
      w-full md:w-64 md:shrink-0
      border-b md:border-b-0 md:border-r
      border-slate-200 dark:border-slate-800
      bg-white dark:bg-slate-900
      p-2 md:p-4
      flex flex-row md:flex-col
      gap-1
      overflow-x-auto md:overflow-visible
      min-h-0 md:min-h-[calc(100vh-4rem)]
      transition-colors duration-300
    ">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) => `
            flex shrink-0 md:shrink-1
            flex-col md:flex-row
            items-center justify-center md:justify-start
            gap-1 md:gap-3
            px-3 md:px-4 py-2 md:py-3
            rounded-xl font-medium text-xs md:text-base
            whitespace-nowrap
            transition-all duration-200
            ${
              isActive
                ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40'
            }
          `}
        >
          <item.icon className="w-5 h-5" />
          <span>{item.label}</span>
        </NavLink>
      ))}
    </aside>
  );
}
