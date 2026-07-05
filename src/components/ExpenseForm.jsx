import { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { useBudget } from '../context/BudgetContext';
import { todayISO } from '../utils/format';

export default function ExpenseForm() {
  const { state, actions } = useBudget();
  const [form, setForm] = useState({
    date: todayISO(),
    categoryId: state.categories[0]?.id || '',
    description: '',
    amount: '',
  });
  const [error, setError] = useState('');

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.categoryId) {
      setError('Add a category first.');
      return;
    }
    if (!form.amount || Number(form.amount) <= 0) {
      setError('Enter an amount greater than zero.');
      return;
    }
    if (!form.description.trim()) {
      setError('Give the entry a short description.');
      return;
    }
    setError('');
    actions.addExpense({
      date: form.date,
      categoryId: form.categoryId,
      description: form.description.trim(),
      amount: Number(form.amount),
    });
    setForm((f) => ({ ...f, description: '', amount: '' }));
  }

  return (
    <div className="bg-white/40 border border-line rounded-lg p-5">
      <h2 className="font-display text-lg font-semibold text-ink mb-4">New entry</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <div className="sm:col-span-1">
          <label className="block text-xs uppercase tracking-wide text-ink-soft/70 mb-1">Date</label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => update('date', e.target.value)}
            className="w-full font-ledger-mono text-sm bg-paper border border-line rounded px-3 py-2 text-ink"
          />
        </div>

        <div className="sm:col-span-1">
          <label className="block text-xs uppercase tracking-wide text-ink-soft/70 mb-1">Category</label>
          <select
            value={form.categoryId}
            onChange={(e) => update('categoryId', e.target.value)}
            className="w-full text-sm bg-paper border border-line rounded px-3 py-2 text-ink"
          >
            {state.categories.length === 0 && <option value="">No categories</option>}
            {state.categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-1">
          <label className="block text-xs uppercase tracking-wide text-ink-soft/70 mb-1">
            Amount ({state.currency})
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={form.amount}
            onChange={(e) => update('amount', e.target.value)}
            className="w-full font-ledger-mono text-sm bg-paper border border-line rounded px-3 py-2 text-ink"
          />
        </div>

        <div className="sm:col-span-1 flex flex-col">
          <label className="block text-xs uppercase tracking-wide text-ink-soft/70 mb-1">&nbsp;</label>
          <button
            type="submit"
            className="flex items-center justify-center gap-1.5 bg-ledger text-paper text-sm font-medium px-3 py-2 rounded hover:bg-ledger-light transition-colors h-[38px]"
          >
            <PlusCircle size={16} />
            Add
          </button>
        </div>

        <div className="sm:col-span-4">
          <label className="block text-xs uppercase tracking-wide text-ink-soft/70 mb-1">Description</label>
          <input
            type="text"
            placeholder="What was it for?"
            value={form.description}
            onChange={(e) => update('description', e.target.value)}
            className="w-full text-sm bg-paper border border-line rounded px-3 py-2 text-ink"
          />
        </div>

        {error && (
          <p className="sm:col-span-4 text-rust text-sm font-medium -mt-1">{error}</p>
        )}
      </form>
    </div>
  );
}
