import { useMemo, useState } from 'react';
import { Trash2, Pencil, Check, X } from 'lucide-react';
import { useBudget } from '../context/BudgetContext';
import { formatAmount, formatDate } from '../utils/format';

export default function ExpenseRegister() {
  const { state, actions } = useBudget();
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');
  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState(null);

  const categoryById = useMemo(() => {
    const map = {};
    state.categories.forEach((c) => (map[c.id] = c));
    return map;
  }, [state.categories]);

  const visibleExpenses = useMemo(() => {
    let list = state.expenses;
    if (filterCategory !== 'all') {
      list = list.filter((e) => e.categoryId === filterCategory);
    }
    const sorted = [...list];
    switch (sortBy) {
      case 'date-asc':
        sorted.sort((a, b) => a.date.localeCompare(b.date));
        break;
      case 'amount-desc':
        sorted.sort((a, b) => b.amount - a.amount);
        break;
      case 'amount-asc':
        sorted.sort((a, b) => a.amount - b.amount);
        break;
      default:
        sorted.sort((a, b) => b.date.localeCompare(a.date));
    }
    return sorted;
  }, [state.expenses, filterCategory, sortBy]);

  function startEdit(exp) {
    setEditingId(exp.id);
    setEditDraft({ ...exp });
  }

  function saveEdit() {
    if (!editDraft.description.trim() || Number(editDraft.amount) <= 0) return;
    actions.updateExpense(editingId, {
      date: editDraft.date,
      categoryId: editDraft.categoryId,
      description: editDraft.description.trim(),
      amount: Number(editDraft.amount),
    });
    setEditingId(null);
    setEditDraft(null);
  }

  function cancelEdit() {
    setEditingId(null);
    setEditDraft(null);
  }

  return (
    <div className="bg-white/40 border border-line rounded-lg p-5">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
        <h2 className="font-display text-lg font-semibold text-ink">Register</h2>
        <div className="flex gap-2 text-sm">
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="bg-paper border border-line rounded px-2 py-1.5 text-ink"
          >
            <option value="all">All categories</option>
            {state.categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-paper border border-line rounded px-2 py-1.5 text-ink"
          >
            <option value="date-desc">Newest first</option>
            <option value="date-asc">Oldest first</option>
            <option value="amount-desc">Highest amount</option>
            <option value="amount-asc">Lowest amount</option>
          </select>
        </div>
      </div>

      {visibleExpenses.length === 0 ? (
        <p className="text-sm text-ink-soft/70 italic py-6 text-center">
          No entries yet. Add one above to start the register.
        </p>
      ) : (
        <div className="max-h-[480px] overflow-y-auto register-scroll -mx-1">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-ink-soft/70 border-b-2 border-ink/30">
                <th className="py-2 px-1 font-medium">Date</th>
                <th className="py-2 px-1 font-medium">Category</th>
                <th className="py-2 px-1 font-medium">Description</th>
                <th className="py-2 px-1 font-medium text-right">Amount</th>
                <th className="py-2 px-1 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visibleExpenses.map((exp) => {
                const cat = categoryById[exp.categoryId];
                const isEditing = editingId === exp.id;

                if (isEditing) {
                  return (
                    <tr key={exp.id} className="border-b border-line/60 bg-paper-dim/60">
                      <td className="py-2 px-1">
                        <input
                          type="date"
                          value={editDraft.date}
                          onChange={(e) => setEditDraft((d) => ({ ...d, date: e.target.value }))}
                          className="font-ledger-mono text-xs bg-paper border border-line rounded px-1.5 py-1 w-full"
                        />
                      </td>
                      <td className="py-2 px-1">
                        <select
                          value={editDraft.categoryId}
                          onChange={(e) =>
                            setEditDraft((d) => ({ ...d, categoryId: e.target.value }))
                          }
                          className="text-xs bg-paper border border-line rounded px-1.5 py-1 w-full"
                        >
                          {state.categories.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="text"
                          value={editDraft.description}
                          onChange={(e) =>
                            setEditDraft((d) => ({ ...d, description: e.target.value }))
                          }
                          className="text-xs bg-paper border border-line rounded px-1.5 py-1 w-full"
                        />
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          value={editDraft.amount}
                          onChange={(e) =>
                            setEditDraft((d) => ({ ...d, amount: e.target.value }))
                          }
                          className="font-ledger-mono text-xs bg-paper border border-line rounded px-1.5 py-1 w-full text-right"
                        />
                      </td>
                      <td className="py-2 px-1 text-right whitespace-nowrap">
                        <button
                          onClick={saveEdit}
                          aria-label="Save entry"
                          className="text-ledger hover:text-ledger-light mr-2"
                        >
                          <Check size={16} />
                        </button>
                        <button
                          onClick={cancelEdit}
                          aria-label="Cancel edit"
                          className="text-ink-soft/60 hover:text-rust"
                        >
                          <X size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                }

                return (
                  <tr key={exp.id} className="border-b border-line/60 hover:bg-paper-dim/40">
                    <td className="py-2.5 px-1 font-ledger-mono text-xs text-ink-soft whitespace-nowrap">
                      {formatDate(exp.date)}
                    </td>
                    <td className="py-2.5 px-1">
                      <span className="inline-flex items-center gap-1.5 text-xs">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: cat?.color || '#999' }}
                          aria-hidden
                        />
                        {cat?.name || 'Uncategorised'}
                      </span>
                    </td>
                    <td className="py-2.5 px-1 text-ink">{exp.description}</td>
                    <td className="py-2.5 px-1 font-ledger-mono text-right text-ink whitespace-nowrap">
                      {formatAmount(exp.amount, state.currency)}
                    </td>
                    <td className="py-2.5 px-1 text-right whitespace-nowrap">
                      <button
                        onClick={() => startEdit(exp)}
                        aria-label="Edit entry"
                        className="text-ink-soft/60 hover:text-ledger mr-2"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={() => actions.deleteExpense(exp.id)}
                        aria-label="Delete entry"
                        className="text-ink-soft/60 hover:text-rust"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
