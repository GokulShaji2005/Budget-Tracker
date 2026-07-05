import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { loadState, saveState, uid } from '../utils/storage';

const BudgetContext = createContext(null);

export function BudgetProvider({ children }) {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const actions = useMemo(
    () => ({
      setCurrency: (currency) => setState((s) => ({ ...s, currency })),

      setTotalBudget: (totalBudget) =>
        setState((s) => ({ ...s, totalBudget: Number(totalBudget) || 0 })),

      addCategory: (name, allocated, color) =>
        setState((s) => ({
          ...s,
          categories: [
            ...s.categories,
            { id: uid('cat'), name, allocated: Number(allocated) || 0, color },
          ],
        })),

      updateCategory: (id, patch) =>
        setState((s) => ({
          ...s,
          categories: s.categories.map((c) => (c.id === id ? { ...c, ...patch } : c)),
        })),

      deleteCategory: (id) =>
        setState((s) => ({
          ...s,
          categories: s.categories.filter((c) => c.id !== id),
          expenses: s.expenses.filter((e) => e.categoryId !== id),
        })),

      addExpense: (expense) =>
        setState((s) => ({
          ...s,
          expenses: [{ id: uid('exp'), ...expense }, ...s.expenses],
        })),

      updateExpense: (id, patch) =>
        setState((s) => ({
          ...s,
          expenses: s.expenses.map((e) => (e.id === id ? { ...e, ...patch } : e)),
        })),

      deleteExpense: (id) =>
        setState((s) => ({
          ...s,
          expenses: s.expenses.filter((e) => e.id !== id),
        })),
    }),
    []
  );

  const derived = useMemo(() => {
    const totalSpent = state.expenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
    const totalAllocated = state.categories.reduce((sum, c) => sum + (Number(c.allocated) || 0), 0);
    const remaining = state.totalBudget - totalSpent;

    const byCategory = state.categories.map((cat) => {
      const spent = state.expenses
        .filter((e) => e.categoryId === cat.id)
        .reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
      const pct = cat.allocated > 0 ? (spent / cat.allocated) * 100 : spent > 0 ? 100 : 0;
      return { ...cat, spent, pct: Math.min(pct, 999) };
    });

    return { totalSpent, totalAllocated, remaining, byCategory };
  }, [state]);

  const value = { state, actions, derived };

  return <BudgetContext.Provider value={value}>{children}</BudgetContext.Provider>;
}

export function useBudget() {
  const ctx = useContext(BudgetContext);
  if (!ctx) throw new Error('useBudget must be used within BudgetProvider');
  return ctx;
}
