import { ArrowDown, ArrowUp, Edit3, Trash2 } from 'lucide-react';
import type { SortDirection, SortField, Transaction } from '../features/transactions/types';
import { formatCurrency, formatDate } from '../utils/formatters';

interface TransactionsTableProps {
  transactions: Transaction[];
  sortField: SortField;
  sortDirection: SortDirection;
  onSortChange: (field: SortField) => void;
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
}

const columns: Array<{ key: SortField; label: string }> = [
  { key: 'date', label: 'Date' },
  { key: 'title', label: 'Title' },
  { key: 'category', label: 'Category' },
  { key: 'type', label: 'Type' },
  { key: 'amount', label: 'Amount' },
];

export function TransactionsTable({
  transactions,
  sortField,
  sortDirection,
  onSortChange,
  onEdit,
  onDelete,
}: TransactionsTableProps) {
  return (
    <section className="table-panel">
      <div className="section-heading">
        <div>
          <span>Transactions</span>
          <h2>Recent activity</h2>
        </div>
        <p>{transactions.length} records</p>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {columns.map((column) => {
                const isActive = column.key === sortField;
                const SortIcon = sortDirection === 'asc' ? ArrowUp : ArrowDown;

                return (
                  <th key={column.key}>
                    <button type="button" onClick={() => onSortChange(column.key)}>
                      {column.label}
                      {isActive && <SortIcon size={14} aria-hidden="true" />}
                    </button>
                  </th>
                );
              })}
              <th className="actions-column">Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id}>
                <td>{formatDate.format(new Date(`${transaction.date}T00:00:00`))}</td>
                <td>
                  <strong>{transaction.title}</strong>
                </td>
                <td>{transaction.category}</td>
                <td>
                  <span className={`type-pill type-pill--${transaction.type}`}>{transaction.type}</span>
                </td>
                <td className={transaction.type === 'income' ? 'amount-positive' : 'amount-negative'}>
                  {transaction.type === 'income' ? '+' : '-'}
                  {formatCurrency.format(transaction.amount)}
                </td>
                <td>
                  <div className="row-actions">
                    <button type="button" onClick={() => onEdit(transaction)} aria-label="Edit transaction">
                      <Edit3 size={16} />
                    </button>
                    <button type="button" onClick={() => onDelete(transaction.id)} aria-label="Delete transaction">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {!transactions.length && (
              <tr>
                <td className="empty-state" colSpan={6}>
                  No transactions match the current filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
