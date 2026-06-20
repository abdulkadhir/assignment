import { useMemo, useState } from 'react';
import type { ChartConfiguration } from 'chart.js';
import { ChartCard } from '../components/ChartCard';
import { SummaryCards } from '../components/SummaryCards';
import { TransactionFilters, defaultFilters } from '../components/TransactionFilters';
import { TransactionForm } from '../components/TransactionForm';
import { TransactionsTable } from '../components/TransactionsTable';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  filterTransactions,
  getCategories,
  getExpenseDistribution,
  getMonthlyTrend,
  getTransactionSummary,
  sortTransactions,
} from '../features/transactions/selectors';
import {
  addTransaction,
  deleteTransaction,
  updateTransaction,
} from '../features/transactions/transactionsSlice';
import type {
  SortDirection,
  SortField,
  Transaction,
  TransactionDraft,
} from '../features/transactions/types';

export function DashboardPage() {
  const dispatch = useAppDispatch();
  const transactions = useAppSelector((state) => state.transactions.items);
  const [filters, setFilters] = useState(defaultFilters);
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  const summary = useMemo(() => getTransactionSummary(transactions), [transactions]);
  const categories = useMemo(() => getCategories(transactions), [transactions]);
  const visibleTransactions = useMemo(() => {
    const filtered = filterTransactions(transactions, filters);
    return sortTransactions(filtered, sortField, sortDirection);
  }, [filters, sortDirection, sortField, transactions]);

  const expenseDistribution = useMemo(() => getExpenseDistribution(transactions), [transactions]);
  const monthlyTrend = useMemo(() => getMonthlyTrend(transactions), [transactions]);

  const expenseChartConfig = useMemo<ChartConfiguration>(
    () => ({
      type: 'doughnut',
      data: {
        labels: expenseDistribution.map((item) => item.category),
        datasets: [
          {
            data: expenseDistribution.map((item) => item.amount),
            backgroundColor: ['#2563eb', '#f97316', '#10b981', '#e11d48', '#7c3aed', '#0891b2'],
            borderColor: '#ffffff',
            borderWidth: 3,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              boxWidth: 12,
              usePointStyle: true,
            },
          },
        },
      },
    }),
    [expenseDistribution],
  );

  const trendChartConfig = useMemo<ChartConfiguration>(
    () => ({
      type: 'bar',
      data: {
        labels: monthlyTrend.map((item) => item.label),
        datasets: [
          {
            type: 'line',
            label: 'Income',
            data: monthlyTrend.map((item) => item.income),
            borderColor: '#0f9f6e',
            backgroundColor: '#0f9f6e',
            tension: 0.35,
          },
          {
            label: 'Expense',
            data: monthlyTrend.map((item) => item.expense),
            backgroundColor: '#f97316',
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: '#e5e7eb',
            },
          },
          x: {
            grid: {
              display: false,
            },
          },
        },
        plugins: {
          legend: {
            position: 'bottom',
          },
        },
      },
    }),
    [monthlyTrend],
  );

  function handleSubmit(draft: TransactionDraft, id?: string) {
    if (id) {
      dispatch(updateTransaction({ ...draft, id }));
      setEditingTransaction(null);
      return;
    }

    dispatch(addTransaction(draft));
  }

  function handleSortChange(field: SortField) {
    if (field === sortField) {
      setSortDirection((current) => (current === 'asc' ? 'desc' : 'asc'));
      return;
    }

    setSortField(field);
    setSortDirection('asc');
  }

  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <div>
          <span>Personal finance</span>
          <h1>Expense Tracker Dashboard</h1>
          <p>Track income, control spending, and keep daily cash flow easy to read.</p>
        </div>
      </header>

      <SummaryCards {...summary} />

      <section className="workspace-grid">
        <TransactionForm
          editingTransaction={editingTransaction}
          onSubmit={handleSubmit}
          onCancelEdit={() => setEditingTransaction(null)}
        />

        <div className="insights-grid">
          <ChartCard
            eyebrow="Expenses"
            title="Category distribution"
            config={expenseChartConfig}
          />
          <ChartCard
            eyebrow="Trend"
            title="Income vs expense"
            config={trendChartConfig}
          />
        </div>
      </section>

      <TransactionFilters categories={categories} filters={filters} onChange={setFilters} />

      <TransactionsTable
        transactions={visibleTransactions}
        sortField={sortField}
        sortDirection={sortDirection}
        onSortChange={handleSortChange}
        onEdit={setEditingTransaction}
        onDelete={(id) => {
          dispatch(deleteTransaction(id));
          if (editingTransaction?.id === id) {
            setEditingTransaction(null);
          }
        }}
      />
    </main>
  );
}
