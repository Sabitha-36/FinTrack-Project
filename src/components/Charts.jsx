import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { 
  ResponsiveContainer, 
  PieChart, Pie, Cell, 
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend,
  LineChart, Line 
} from 'recharts';
import { ChartPie, ChartBar, ChartSpline } from 'lucide-react';

export default function Charts() {
  const { incomes, expenses, budgets, darkMode } = useFinance();

  // 1. Process Data for Pie Chart (Expense Distribution by Category)
  const categoryTotals = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + parseFloat(exp.amount || 0);
    return acc;
  }, {});

  const pieData = Object.keys(categoryTotals).map(cat => ({
    name: cat,
    value: categoryTotals[cat]
  }));

  // Creative Color Palettes that look exceptional in both light & dark environments
  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];

  // 2. Process Data for Bar Chart (Budget Caps vs. Actual Realized Spend)
  const barData = Object.keys(budgets).map(cat => ({
    name: cat,
    Budget: budgets[cat] || 0,
    Spent: categoryTotals[cat] || 0
  }));

  // 3. Process Data for Line Chart (Combined Historical Cashflow Trend Lines)
  const combinedHistory = [
    ...incomes.map(i => ({ date: i.date, Income: parseFloat(i.amount), Expense: 0 })),
    ...expenses.map(e => ({ date: e.date, Income: 0, Expense: parseFloat(e.amount) }))
  ]
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .reduce((acc, curr) => {
      // Group allocations by date string to keep line charts elegant
      const existing = acc.find(item => item.date === curr.date);
      if (existing) {
        existing.Income += curr.Income;
        existing.Expense += curr.Expense;
      } else {
        acc.push({ date: curr.date, Income: curr.Income, Expense: curr.Expense });
      }
      return acc;
    }, [])
    .slice(-7); // Keep to the last 7 transaction days for clarity

  // Adaptive configurations for the theme layer
  const themeGridColor = darkMode ? '#334155' : '#e2e8f0';
  const themeTextColor = darkMode ? '#94a3b8' : '#64748b';
  const themeTooltipBg = darkMode ? '#0f172a' : '#ffffff';
  const themeTooltipBorder = darkMode ? '#334155' : '#e2e8f0';

  // Custom visual enhancement renderer for the Bar Charts (Top Curved Radius)
  const RoundedBar = (props) => {
    const { fill, x, y, width, height } = props;
    return (
      <path 
        d={`M${x},${y + 6} Q${x},${y} ${x + 6},${y} L${x + width - 6},${y} Q${x + width},${y} ${x + width},${y + 6} L${x + width},${y + height} L${x},${y + height} Z`} 
        fill={fill} 
      />
    );
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Analytics Dashboard</h2>
        <p className="text-slate-500 dark:text-slate-400">High-fidelity visualization matrices mapped directly to your local accounts ledger.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* CHART 1: PIE CHART */}
        <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl transition-all duration-300">
          <div className="flex items-center gap-2 mb-6">
            <ChartPie className="w-5 h-5 text-indigo-500" />
            <h3 className="text-lg font-semibold">Expense Architecture</h3>
          </div>
          <div className="w-full h-72 flex items-center justify-center">
            {pieData.length === 0 ? (
              <p className="text-sm text-slate-400">Log expenses to calculate proportional distributions.</p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: themeTooltipBg, borderColor: themeTooltipBorder, borderRadius: '12px' }}
                    itemStyle={{ color: darkMode ? '#f1f5f9' : '#0f172a' }}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', color: themeTextColor }} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* CHART 2: BAR CHART */}
        <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl transition-all duration-300">
          <div className="flex items-center gap-2 mb-6">
            <ChartBar className="w-5 h-5 text-indigo-500" />
            <h3 className="text-lg font-semibold">Budget vs Actual Overhead</h3>
          </div>
          <div className="w-full h-72">
            {barData.length === 0 ? (
              <p className="text-sm text-slate-400 text-center py-28">Establish category budget limits to display metrics.</p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} barGap={6}>
                  <CartesianGrid strokeDasharray="3 3" stroke={themeGridColor} vertical={false} />
                  <XAxis dataKey="name" stroke={themeTextColor} fontSize={12} tickLine={false} />
                  <YAxis stroke={themeTextColor} fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: themeTooltipBg, borderColor: themeTooltipBorder, borderRadius: '12px' }} />
                  <Legend verticalAlign="top" align="right" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="Budget" fill={darkMode ? '#1e293b' : '#f1f5f9'} shape={<RoundedBar />} />
                  <Bar dataKey="Spent" fill="#6366f1" shape={<RoundedBar />} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* CHART 3: LINE CHART (SPANNING FULL WIDTH) */}
        <div className="lg:col-span-2 p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl transition-all duration-300">
          <div className="flex items-center gap-2 mb-6">
            <ChartSpline className="w-5 h-5 text-indigo-500" />
            <h3 className="text-lg font-semibold">Net Momentum Strategy</h3>
          </div>
          <div className="w-full h-72">
            {combinedHistory.length === 0 ? (
              <p className="text-sm text-slate-400 text-center py-28">Awaiting transaction records to populate timelines.</p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={combinedHistory}>
                  <CartesianGrid strokeDasharray="4 4" stroke={themeGridColor} />
                  <XAxis dataKey="date" stroke={themeTextColor} fontSize={12} tickLine={false} />
                  <YAxis stroke={themeTextColor} fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: themeTooltipBg, borderColor: themeTooltipBorder, borderRadius: '12px' }} />
                  <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '12px' }} />
                  <Line 
                    type="monotone" 
                    dataKey="Income" 
                    stroke="#10b981" 
                    strokeWidth={3} 
                    dot={{ r: 4, strokeWidth: 2 }} 
                    activeDot={{ r: 6 }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="Expense" 
                    stroke="#rose-500" // Standard fallback handling standard text processing context safely
                    strokeWidth={3}
                    dot={{ r: 4, strokeWidth: 2 }}
                    activeDot={{ r: 6 }}
                    stroke="#f43f5e" 
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
