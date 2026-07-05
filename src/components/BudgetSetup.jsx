import { useState } from 'react';
import { Plus, Trash2, Pencil } from 'lucide-react';
import { useBudget } from '../context/BudgetContext';
import { formatAmount } from '../utils/format';

const PALETTE = ['#2F5233', '#43704A', '#B8912F', '#B54834', '#5B6470', '#7A5C8E'];

export default function BudgetSetup() {
  const { state, actions } = useBudget();
  const [budgetInput, setBudgetInput] = useState(state.totalBudget);
  const [name, setName] = useState('');
  const [allocated, setAllocated] = useState('');
  const [editingId, setEditingId] = useState(null);

  function handleBudgetSave(e) {
    e.preventDefault();
    actions.setTotalBudget(budgetInput);
  }

  function handleCategorySubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    if (editingId) {
      actions.updateCategory(editingId, { name: name.trim(), allocated: Number(allocated) || 0 });
      setEditingId(null);
    } else {
      const color = PALETTE[state.categories.length % PALETTE.length];
      actions.addCategory(name.trim(), Number(allocated) || 0, color);
    }
    setName('');
    setAllocated('');
  }

  function startEdit(cat) {
    setEditingId(cat.id);
    setName(cat.name);
    setAllocated(String(cat.allocated));
  }

  function cancelEdit() {
    setEditingId(null);
    setName('');
    setAllocated('');
  }

  return (
    <div className="bg-white/40 border border-line rounded-lg p-5">
      <h2 className="font-display text-lg font-semibold text-ink mb-4">Set the budget</h2>

      <form onSubmit={handleBudgetSave} className="flex items-end gap-2 mb-6">
        <div className="flex-1">
          <label className="block text-xs uppercase tracking-wide text-ink-soft/70 mb-1">
            Monthly budget ({state.currency})
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={budgetInput}
            onChange={(e) => setBudgetInput(e.target.value)}
            className="w-full font-ledger-mono bg-paper border border-line rounded px-3 py-2 text-ink"
          />
        </div>
        <button
          type="submit"
          className="bg-ledger text-paper text-sm font-medium px-4 py-2 rounded hover:bg-ledger-light transition-colors"
        >
          Save
        </button>
      </form>

      <h3 className="font-display text-base font-semibold text-ink mb-3">Categories</h3>

      <ul className="space-y-2 mb-4">
        {state.categories.map((cat) => (
          <li
            key={cat.id}
            className="flex items-center gap-2 text-sm border-b border-line/60 pb-2"
          >
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: cat.color }}
              aria-hidden
            />
            <span className="text-ink flex-1 truncate">{cat.name}</span>
            <span className="font-ledger-mono text-ink-soft text-xs">
              {formatAmount(cat.allocated, state.currency)}
            </span>
            <button
              onClick={() => startEdit(cat)}
              aria-label={`Edit ${cat.name}`}
              className="text-ink-soft/60 hover:text-ledger transition-colors"
            >
              <Pencil size={14} />
            </button>
            <button
              onClick={() => actions.deleteCategory(cat.id)}
              aria-label={`Delete ${cat.name}`}
              className="text-ink-soft/60 hover:text-rust transition-colors"
            >
              <Trash2 size={14} />
            </button>
          </li>
        ))}
        {state.categories.length === 0 && (
          <li className="text-sm text-ink-soft/70 italic">No categories yet — add one below.</li>
        )}
      </ul>

      <form onSubmit={handleCategorySubmit} className="flex flex-col gap-2">
        <input
          type="text"
          placeholder="Category name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="bg-paper border border-line rounded px-3 py-2 text-sm text-ink"
        />
        <div className="flex gap-2">
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="Allocated amount"
            value={allocated}
            onChange={(e) => setAllocated(e.target.value)}
            className="flex-1 font-ledger-mono bg-paper border border-line rounded px-3 py-2 text-sm text-ink"
          />
          <button
            type="submit"
            className="flex items-center gap-1 bg-ink text-paper text-sm font-medium px-3 py-2 rounded hover:bg-ink-soft transition-colors shrink-0"
          >
            <Plus size={15} />
            {editingId ? 'Update' : 'Add'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              className="text-sm text-ink-soft/70 px-2 hover:text-ink"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
