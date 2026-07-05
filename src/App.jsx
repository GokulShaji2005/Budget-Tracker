import { BudgetProvider } from './context/BudgetContext';
import Header from './components/Header';
import LedgerTape from './components/LedgerTape';
import BudgetSetup from './components/BudgetSetup';
import CategoryLedger from './components/CategoryLedger';
import ExpenseForm from './components/ExpenseForm';
import ExpenseRegister from './components/ExpenseRegister';

function AppShell() {
  return (
    <div className="min-h-screen px-4 py-6 sm:px-8 sm:py-10">
      <div className="max-w-6xl mx-auto">
        <Header />

        <div className="mb-6">
          <LedgerTape />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 flex flex-col gap-6">
            <BudgetSetup />
            <CategoryLedger />
          </div>

          <div className="lg:col-span-2 flex flex-col gap-6">
            <ExpenseForm />
            <ExpenseRegister />
          </div>
        </div>

        <footer className="mt-10 text-center text-xs text-ink-soft/50 font-ledger-mono">
          Every entry, accounted for.
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BudgetProvider>
      <AppShell />
    </BudgetProvider>
  );
}
