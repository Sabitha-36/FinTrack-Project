import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Trash2, Plus, Calendar, Tag, AlertTriangle } from 'lucide-react';

export default function Expenses() {
  const { expenses, addExpense, deleteExpense, budgets } = useFinance();
  const [form, setForm] = useState({ title: '', amount: '', category: 'Food', date: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.amount || !form.date) {
      setError('Please fill out all layout fields before saving.');
      return;
    }
    setError('');
    addExpense({ ...form, amount: parseFloat(form.amount) });
    setForm({ title: '', amount: '', category: 'Food', date: '' });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl h-fit">
        <h2 className="text-xl font-bold mb-4">Add New Expense</h2>
        {error && <p className="text-rose-500 text-sm mb-3">{error}</p>}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold uppercase text-slate-400">What did you buy?</label>
            <input 
              type="text" value={form.title} onChange={e => setForm({...form, title: e.target.value})}
              className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none"
              placeholder="e.g., Grocery shopping, Electricity bill..."
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold uppercase text-slate-400">Cost ($)</label>
              <input 
                type="number" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})}
                className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase text-slate-400">Category</label>
              <select 
                value={form.category} onChange={e => setForm({...form, category: e.target.value})}
                className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none"
              >
                <option value="Food">Food</option>
                <option value="Utilities">Utilities</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Transport">Transport</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase text-slate-400">Date Paid</label>
            <input 
              type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})}
              className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none"
            />
          </div>
          <button type="submit" className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl flex items-center justify-center gap-2 cursor-pointer transition">
            <Plus className="w-4 h-4" /> Save Expense
          </button>
        </form>
      </div>

      <div className="lg:col-span-2 p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
        <h2 className="text-xl font-bold mb-4">Expense Log</h2>
        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
          {expenses.length === 0 ? (
            <p className="text-slate-400 text-center py-8 text-sm">No expenses recorded yet.</p>
          ) : (
            expenses.map(exp => {
              const capLimit = budgets[exp.category] || 0;
              const isOverCap = capLimit > 0 && exp.amount > capLimit;

              return (
                <div key={exp.id} className={`p-4 border rounded-xl flex items-center justify-between transition ${isOverCap ? 'border-rose-400 bg-rose-50/10 dark:bg-rose-950/10' : 'border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30'}`}>
                  <div>
                    <h4 className="font-semibold flex items-center gap-2">
                      {exp.title}
                      {isOverCap && <AlertTriangle className="w-4 h-4 text-rose-500" title="Exceeds your category budget limit!" />}
                    </h4>
                    <div className="flex gap-3 mt-1 text-xs text-slate-400">
                      <span className="flex items-center gap-1"><Tag className="w-3 h-3"/> {exp.category}</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3"/> {exp.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-rose-500">-${exp.amount}</span>
                    <button onClick={() => deleteExpense(exp.id)} className="p-2 text-slate-400 hover:text-rose-500 transition cursor-pointer">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}