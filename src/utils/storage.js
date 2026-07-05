const KEY = 'ledger.budget.v1';

const DEFAULT_STATE = {
  currency: '₹',
  totalBudget: 30000,
  categories: [
    { id: 'cat-groceries', name: 'Groceries', allocated: 8000, color: '#43704A' },
    { id: 'cat-transport', name: 'Transport', allocated: 3000, color: '#B8912F' },
    { id: 'cat-rent', name: 'Rent & Bills', allocated: 12000, color: '#2F5233' },
    { id: 'cat-leisure', name: 'Leisure', allocated: 3000, color: '#B54834' },
    { id: 'cat-other', name: 'Other', allocated: 4000, color: '#5B6470' },
  ],
  expenses: [],
};

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // storage unavailable (private mode, quota) — fail silently
  }
}

export function uid(prefix = 'id') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
