import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Sliders } from 'lucide-react';

export default function Budget() {
  const { budgets, updateBudget, expenses } = useFinance();
  const categories = ['Food', 'Utilities', 'Entertainment', 'Transport'];
  const [selectedCat, setSelectedCat] = useState('Food');
  const [limitInput, setLimitInput] = useState('');

  const computeSpent = (cat) => expenses.filter(e => e.category === cat).reduce((s, e) => s + e.amount, 0);

  const handleSave = (e) => {
    e.preventDefault();
    updateBudget(selectedCat, limitInput);
    setLimitInput('');
  };

  return (
    <div className="space-y-8">
      <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-xl">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Sliders className="text-indigo-500 w-5 h-5"/>Set Monthly Limits
        </h2>
        <form onSubmit={handleSave} className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="text-xs font-semibold text-slate-400 uppercase">Category</label>
            <select value={selectedCat} onChange={e => setSelectedCat(e.target.value)} className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none">
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase">Max Budget ($)</label>
            <input type="number" value={limitInput} onChange={e => setLimitInput(e.target.value)} placeholder="e.g., 500" className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none"/>
          </div>
          <button type="submit" className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition cursor-pointer">Save Limit</button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map(cat => {
          const cap = budgets[cat] || 0;
          const spent = computeSpent(cat);
          const percent = cap > 0 ? Math.min((spent / cap) * 100, 100) : 0;
          const delta = cap - spent;

          return (
            <div key={cat} className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-bold text-lg">{cat}</h4>
                <span className="text-xs text-slate-400">Budget Limit: ${cap}</span>
              </div>
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-3">
                <div className={`h-full rounded-full transition-all duration-500 ${percent >= 90 ? 'bg-rose-500' : percent >= 65 ? 'bg-amber-500' : 'bg-emerald-500'}`} style={{ width: `${percent}%` }} />
              </div>
              <div className="flex justify-between text-xs font-medium">
                <span className="text-slate-500">Spent: ${spent}</span>
                <span className={delta >= 0 ? 'text-emerald-500' : 'text-rose-500'}>
                  {delta >= 0 ? `Left: $${delta}` : `Over Budget: $${Math.abs(delta)}`}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
