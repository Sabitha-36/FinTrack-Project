import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { TrendingUp, TrendingDown, DollarSign, Target } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function Dashboard() {
  const { totalIncome, totalExpense, totalSaved, balance, expenses, incomes, darkMode } = useFinance();

  const chartData = [...incomes, ...expenses]
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(-7)
    .map(item => ({
      name: item.title,
      Amount: parseFloat(item.amount || 0)
    }));

  const metrics = [
    { title: 'Total Income', val: totalIncome, icon: TrendingUp, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/30' },
    { title: 'Total Expenses', val: totalExpense, icon: TrendingDown, color: 'text-rose-500 bg-rose-50 dark:bg-rose-950/30' },
    { title: 'Total Savings', val: totalSaved, icon: Target, color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/30' },
    { title: 'Available Balance', val: balance, icon: DollarSign, color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950/30' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Financial Overview</h1>
        <p className="text-slate-500 dark:text-slate-400">See your money, spending, and savings trends at a glance.</p>
      </div>

      {/* Added dark:bg-slate-900 here to target metric panels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((m, i) => (
          <div key={i} className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex items-center justify-between shadow-xs transition-colors duration-300">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{m.title}</p>
              <h4 className="text-2xl font-bold mt-1 text-slate-900 dark:text-white">${m.val.toLocaleString()}</h4>
            </div>
            <div className={`p-3 rounded-xl ${m.color}`}>
              <m.icon className="w-5 h-5" />
            </div>
          </div>
        ))}
      </div>

      {/* Added dark:bg-slate-900 here for the bottom panel container */}
      <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl transition-colors duration-300">
        <h3 className="text-lg font-semibold mb-6 text-slate-900 dark:text-white">Recent Money History</h3>
        <div className="w-full h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData.length ? chartData : [{ name: 'No Data Yet', Amount: 0 }]}>
              <defs>
                <linearGradient id="chartColor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#334155' : '#e2e8f0'} />
              <XAxis dataKey="name" stroke={darkMode ? '#94a3b8' : '#64748b'} />
              <YAxis stroke={darkMode ? '#94a3b8' : '#64748b'} />
              <Tooltip contentStyle={{ backgroundColor: darkMode ? '#0f172a' : '#ffffff', borderColor: '#4f46e5', color: darkMode ? '#fff' : '#000' }} />
              <Area type="monotone" dataKey="Amount" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#chartColor)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}