import { BookOpen } from 'lucide-react';
import { currentMonthLabel } from '../utils/format';

export default function Header() {
  return (
    <header className="border-b-2 border-ink/80 pb-4 mb-6 flex items-end justify-between flex-wrap gap-3">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-md bg-ledger text-paper flex items-center justify-center shrink-0">
          <BookOpen size={22} strokeWidth={1.8} />
        </div>
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink leading-none tracking-tight">
            The Ledger
          </h1>
          <p className="text-ink-soft/80 text-sm mt-1">A running account of where it goes.</p>
        </div>
      </div>
      <p className="font-ledger-mono text-sm text-ink-soft border border-line rounded px-3 py-1 bg-paper-dim">
        {currentMonthLabel()}
      </p>
    </header>
  );
}
