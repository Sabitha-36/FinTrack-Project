import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Trash2, Plus, Calendar, Tag } from 'lucide-react';

export default function Income() {
  const { incomes, addIncome, deleteIncome } = useFinance();
  const [form, setForm] = useState({ title: '', amount: '', category: 'Salary', date: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.amount || !form.date) {
      setError('Please fill out all information fields before saving.');
      return;
    }
    setError('');
    addIncome({ ...form, amount: parseFloat(form.amount) });
    setForm({ title: '', amount: '', category: 'Salary', date: '' });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl h-fit">
        <h2 className="text-xl font-bold mb-4">Add Income</h2>
        {error && <p className="text-rose-500 text-sm mb-3">{error}</p>}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold uppercase text-slate-400">Description</label>
            <input 
              type="text" value={form.title} onChange={e => setForm({...form, title: e.target.value})}
              className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-indigo-500"
              placeholder="e.g., Monthly salary, Freelance design..."
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold uppercase text-slate-400">Amount ($)</label>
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
                <option value="Salary">Salary</option>
                <option value="Freelance">Freelance</option>
                <option value="Investments">Investments</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase text-slate-400">Date Received</label>
            <input 
              type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})}
              className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none"
            />
          </div>
          <button type="submit" className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl flex items-center justify-center gap-2 cursor-pointer transition">
            <Plus className="w-4 h-4" /> Save Income
          </button>
        </form>
      </div>

      <div className="lg:col-span-2 p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
        <h2 className="text-xl font-bold mb-4">Income History</h2>
        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
          {incomes.length === 0 ? (
            <p className="text-slate-400 text-center py-8 text-sm">You haven't added any income records yet.</p>
          ) : (
            incomes.map(inc => (
              <div key={inc.id} className="p-4 border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 rounded-xl flex items-center justify-between">
                <div>
                  <h4 className="font-semibold">{inc.title}</h4>
                  <div className="flex gap-3 mt-1 text-xs text-slate-400">
                    <span className="flex items-center gap-1"><Tag className="w-3 h-3"/> {inc.category}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3"/> {inc.date}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-bold text-emerald-500">+${inc.amount}</span>
                  <button onClick={() => deleteIncome(inc.id)} className="p-2 text-slate-400 hover:text-rose-500 transition cursor-pointer">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}