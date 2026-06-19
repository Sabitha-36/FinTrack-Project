import React, { createContext, useContext, useState, useEffect } from 'react';

const FinanceContext = createContext();

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) throw new Error('useFinance must be used within a FinanceProvider');
  return context;
};

export const FinanceProvider = ({ children }) => {
  // State Initialization from LocalStorage safely
  const [incomes, setIncomes] = useState(() => JSON.parse(localStorage.getItem('fin_incomes')) || []);
  const [expenses, setExpenses] = useState(() => JSON.parse(localStorage.getItem('fin_expenses')) || []);
  const [budgets, setBudgets] = useState(() => JSON.parse(localStorage.getItem('fin_budgets')) || {
    Food: 0, Utilities: 0, Entertainment: 0, Transport: 0
  });
  const [goals, setGoals] = useState(() => JSON.parse(localStorage.getItem('fin_goals')) || []);
  const [darkMode, setDarkMode] = useState(() => JSON.parse(localStorage.getItem('fin_dark')) || false);

  // Sync state mutations cleanly to Local Storage
  useEffect(() => localStorage.setItem('fin_incomes', JSON.stringify(incomes)), [incomes]);
  useEffect(() => localStorage.setItem('fin_expenses', JSON.stringify(expenses)), [expenses]);
  useEffect(() => localStorage.setItem('fin_budgets', JSON.stringify(budgets)), [budgets]);
  useEffect(() => localStorage.setItem('fin_goals', JSON.stringify(goals)), [goals]);
  
  // Find this block inside your FinanceContext.jsx file and replace it:
useEffect(() => {
  localStorage.setItem('fin_dark', JSON.stringify(darkMode));
  
  const root = document.documentElement;
  if (darkMode) {
    root.classList.add('dark');
    root.style.colorScheme = 'dark'; // Informs the browser engine to darken scrollbars/inputs
  } else {
    root.classList.remove('dark');
    root.style.colorScheme = 'light';
  }
}, [darkMode]);
  // --- CRUD Engine ---
  const addIncome = (inc) => setIncomes([...incomes, { ...inc, id: Date.now().toString() }]);
  const deleteIncome = (id) => setIncomes(incomes.filter(i => i.id !== id));

  const addExpense = (exp) => setExpenses([...expenses, { ...exp, id: Date.now().toString() }]);
  const deleteExpense = (id) => setExpenses(expenses.filter(e => e.id !== id));

  const updateBudget = (category, amount) => {
    setBudgets(prev => ({ ...prev, [category]: parseFloat(amount) || 0 }));
  };

  const addGoal = (goal) => setGoals([...goals, { ...goal, id: Date.now().toString(), current: 0 }]);
  const updateGoalProgress = (id, amount) => setGoals(goals.map(g => {
    if (g.id === id) {
      const updatedCurrent = Math.max(0, g.current + amount);
      return { ...g, current: Math.min(updatedCurrent, g.target) };
    }
    return g;
  }));
  const deleteGoal = (id) => setGoals(goals.filter(g => g.id !== id));

  // --- Derived Calculations ---
  const totalIncome = incomes.reduce((sum, item) => sum + parseFloat(item.amount || 0), 0);
  const totalExpense = expenses.reduce((sum, item) => sum + parseFloat(item.amount || 0), 0);
  const totalSaved = goals.reduce((sum, item) => sum + parseFloat(item.current || 0), 0);
  const balance = totalIncome - totalExpense - totalSaved;

  return (
    <FinanceContext.Provider value={{
      incomes, expenses, budgets, goals, darkMode, setDarkMode,
      addIncome, deleteIncome, addExpense, deleteExpense,
      updateBudget, addGoal, updateGoalProgress, deleteGoal,
      totalIncome, totalExpense, totalSaved, balance
    }}>
      {children}
    </FinanceContext.Provider>
  );
};