import { useBudget } from '../context/BudgetContext';
import { formatAmount } from '../utils/format';

function statusColor(pct) {
  if (pct >= 100) return 'var(--color-rust)';
  if (pct >= 80) return 'var(--color-gold)';
  return 'var(--color-ledger)';
}

export default function CategoryLedger() {
  const { state, derived } = useBudget();

  if (derived.byCategory.length === 0) {
    return null;
  }

  return (
    <div className="bg-white/40 border border-line rounded-lg p-5">
      <h2 className="font-display text-lg font-semibold text-ink mb-4">By category</h2>
      <ul className="space-y-4">
        {derived.byCategory.map((cat) => {
          const over = cat.spent > cat.allocated;
          return (
            <li key={cat.id}>
              <div className="flex items-baseline text-sm mb-1.5">
                <span className="flex items-center gap-2 text-ink font-medium">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: cat.color }}
                    aria-hidden
                  />
                  {cat.name}
                </span>
                <span className="leader" aria-hidden />
                <span className="font-ledger-mono text-xs sm:text-sm text-ink-soft whitespace-nowrap">
                  {formatAmount(cat.spent, state.currency)} / {formatAmount(cat.allocated, state.currency)}
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-paper-dim overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.min(cat.pct, 100)}%`,
                    backgroundColor: statusColor(cat.pct),
                  }}
                />
              </div>
              {over && (
                <p className="font-ledger-mono text-xs text-rust mt-1">
                  {formatAmount(cat.spent - cat.allocated, state.currency)} over allocation
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
