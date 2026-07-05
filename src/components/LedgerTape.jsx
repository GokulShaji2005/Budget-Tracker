import { useBudget } from '../context/BudgetContext';
import { formatAmount } from '../utils/format';

export default function LedgerTape() {
  const { state, derived } = useBudget();
  const { totalSpent, remaining } = derived;
  const inTheBlack = remaining >= 0;

  const stats = [
    { label: 'Total budget', value: state.totalBudget },
    { label: 'Spent to date', value: totalSpent },
    { label: inTheBlack ? 'Remaining' : 'Over budget', value: Math.abs(remaining) },
  ];

  return (
    <div className="bg-ink text-paper rounded-lg px-5 py-4 sm:px-6 sm:py-5 flex flex-wrap items-center gap-6 sm:gap-10 relative overflow-hidden">
      {stats.map((s, i) => (
        <div key={s.label} className="flex flex-col">
          <span className="text-[11px] uppercase tracking-widest text-paper/60 font-medium mb-1">
            {s.label}
          </span>
          <span
            className={`font-ledger-mono text-xl sm:text-2xl ${
              i === 2 && !inTheBlack ? 'text-rust-light' : 'text-paper'
            }`}
          >
            {formatAmount(s.value, state.currency)}
          </span>
        </div>
      ))}

      <div className="ml-auto">
        <span
          key={inTheBlack ? 'black' : 'red'}
          className={`stamp font-display font-semibold text-xs sm:text-sm uppercase inline-block animate-stamp ${
            inTheBlack ? 'text-ledger-light' : 'text-rust-light'
          }`}
        >
          {inTheBlack ? 'In the black' : 'In the red'}
        </span>
      </div>
    </div>
  );
}
