const LOCALE_BY_SYMBOL = {
  '₹': 'en-IN',
  '$': 'en-US',
  '€': 'de-DE',
  '£': 'en-GB',
};

export function formatAmount(value, symbol = '₹') {
  const n = Number(value) || 0;
  const locale = LOCALE_BY_SYMBOL[symbol] || 'en-US';
  const formatted = n.toLocaleString(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${symbol}${formatted}`;
}

export function formatDate(isoDate) {
  if (!isoDate) return '';
  const d = new Date(isoDate + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function todayISO() {
  const d = new Date();
  const offset = d.getTimezoneOffset();
  const local = new Date(d.getTime() - offset * 60000);
  return local.toISOString().slice(0, 10);
}

export function currentMonthLabel() {
  return new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
}
