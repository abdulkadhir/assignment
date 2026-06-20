import type { Transaction, TransactionFilters, SortDirection, SortField } from './types';

export function getTransactionSummary(transactions: Transaction[]) {
  const totalIncome = transactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const totalExpenses = transactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  return {
    totalIncome,
    totalExpenses,
    balance: totalIncome - totalExpenses,
    totalTransactions: transactions.length,
  };
}

export function getCategories(transactions: Transaction[]) {
  return Array.from(new Set(transactions.map((transaction) => transaction.category))).sort();
}

export function filterTransactions(transactions: Transaction[], filters: TransactionFilters) {
  const query = filters.query.trim().toLowerCase();

  return transactions.filter((transaction) => {
    const matchesQuery =
      !query ||
      transaction.title.toLowerCase().includes(query) ||
      transaction.category.toLowerCase().includes(query);
    const matchesCategory = filters.category === 'all' || transaction.category === filters.category;
    const matchesType = filters.type === 'all' || transaction.type === filters.type;
    const matchesFromDate = !filters.fromDate || transaction.date >= filters.fromDate;
    const matchesToDate = !filters.toDate || transaction.date <= filters.toDate;

    return matchesQuery && matchesCategory && matchesType && matchesFromDate && matchesToDate;
  });
}

export function sortTransactions(
  transactions: Transaction[],
  field: SortField,
  direction: SortDirection,
) {
  return [...transactions].sort((a, b) => {
    const modifier = direction === 'asc' ? 1 : -1;

    if (field === 'amount') {
      return (a.amount - b.amount) * modifier;
    }

    return String(a[field]).localeCompare(String(b[field])) * modifier;
  });
}

export function getExpenseDistribution(transactions: Transaction[]) {
  const totals = new Map<string, number>();

  transactions
    .filter((transaction) => transaction.type === 'expense')
    .forEach((transaction) => {
      totals.set(transaction.category, (totals.get(transaction.category) ?? 0) + transaction.amount);
    });

  return Array.from(totals.entries())
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);
}

export function getMonthlyTrend(transactions: Transaction[]) {
  const monthLabels = new Intl.DateTimeFormat('en', { month: 'short', year: '2-digit' });
  const monthlyTotals = new Map<string, { label: string; income: number; expense: number }>();

  transactions.forEach((transaction) => {
    const monthKey = transaction.date.slice(0, 7);
    const label = monthLabels.format(new Date(`${monthKey}-01T00:00:00`));
    const existing = monthlyTotals.get(monthKey) ?? { label, income: 0, expense: 0 };

    existing[transaction.type] += transaction.amount;
    monthlyTotals.set(monthKey, existing);
  });

  return Array.from(monthlyTotals.entries())
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([, value]) => value);
}
