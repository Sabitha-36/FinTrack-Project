import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Target, Plus, Trash2, CheckCircle, ChevronRight } from 'lucide-react';

export default function Savings() {
  const { goals, addGoal, updateGoalProgress, deleteGoal, balance } = useFinance();
  const [form, setForm] = useState({ title: '', target: '', category: 'Emergency Fund' });
  const [fundAmount, setFundAmount] = useState({});
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.target) {
      setError('Please type a goal name and target amount.');
      return;
    }
    setError('');
    addGoal({ title: form.title, target: parseFloat(form.target), category: form.category });
    setForm({ title: '', target: '', category: 'Emergency Fund' });
  };

  const handleFund = (id) => {
    const allocation = parseFloat(fundAmount[id]) || 0;
    if (allocation <= 0) return;
    if (allocation > balance) {
      alert("You don't have enough money left in your available balance!");
      return;
    }
    updateGoalProgress(id, allocation);
    setFundAmount(prev => ({ ...prev, [id]: '' }));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl h-fit">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Target className="w-5 h-5 text-indigo-500"/>Create a Savings Goal</h2>
          {error && <p className="text-rose-500 text-sm mb-3">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold uppercase text-slate-400">What are you saving for?</label>
              <input type="text" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none" placeholder="e.g., New Laptop, Vacation fund..."/>
            </div>
            <div>
              <label className="text-xs font-semibold uppercase text-slate-400">Target Goal Amount ($)</label>
              <input type="number" value={form.target} onChange={e => setForm({...form, target: e.target.value})} className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none" placeholder="0.00"/>
            </div>
            <button type="submit" className="w-full py-3 bg-indigo-600 text-white font-medium rounded-xl flex items-center justify-center gap-2 cursor-pointer">
              <Plus className="w-4 h-4" /> Start Saving
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-bold">My Savings Goals</h2>
          {goals.length === 0 ? (
            <p className="text-slate-400 text-sm">You haven't set any goals yet.</p>
          ) : (
            goals.map(goal => {
              const percent = goal.target > 0 ? Math.min(Math.round((goal.current / goal.target) * 100), 100) : 0;
              const isCompleted = percent >= 100;

              return (
                <div key={goal.id} className={`p-5 bg-white dark:bg-slate-900 border rounded-2xl ${isCompleted ? 'border-emerald-500' : 'border-slate-200 dark:border-slate-800'}`}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-bold text-lg flex items-center gap-2">
                        {goal.title} {isCompleted && <CheckCircle className="w-4 h-4 text-emerald-500" />}
                      </h4>
                      <p className="text-xs text-slate-400">Saved: ${goal.current.toLocaleString()} out of ${goal.target.toLocaleString()} ({percent}%)</p>
                    </div>
                    <button onClick={() => deleteGoal(goal.id)} className="p-1.5 text-slate-400 hover:text-rose-500 cursor-pointer"><Trash2 className="w-4 h-4"/></button>
                  </div>
                  <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-3">
                    <div className="h-full bg-indigo-500 transition-all duration-500" style={{ width: `${percent}%` }} />
                  </div>
                  {!isCompleted && (
                    <div className="flex gap-2">
                      <input type="number" placeholder="Add money to this goal" value={fundAmount[goal.id] || ''} onChange={e => setFundAmount({...fundAmount, [goal.id]: e.target.value})} className="p-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none w-full"/>
                      <button onClick={() => handleFund(goal.id)} className="px-3 bg-indigo-600 text-white rounded-xl text-xs flex items-center cursor-pointer hover:bg-indigo-700 transition">Add</button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}