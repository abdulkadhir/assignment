import { RotateCcw, Search } from 'lucide-react';
import type { TransactionFilters as Filters } from '../features/transactions/types';

interface TransactionFiltersProps {
  categories: string[];
  filters: Filters;
  onChange: (filters: Filters) => void;
}

export const defaultFilters: Filters = {
  query: '',
  category: 'all',
  type: 'all',
  fromDate: '',
  toDate: '',
};

export function TransactionFilters({ categories, filters, onChange }: TransactionFiltersProps) {
  return (
    <section className="filters-panel" aria-label="Transaction filters">
      <div className="search-field">
        <Search size={18} aria-hidden="true" />
        <input
          value={filters.query}
          onChange={(event) => onChange({ ...filters, query: event.target.value })}
          placeholder="Search by title or category"
        />
      </div>

      <select
        value={filters.category}
        onChange={(event) => onChange({ ...filters, category: event.target.value })}
        aria-label="Filter by category"
      >
        <option value="all">All categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <select
        value={filters.type}
        onChange={(event) => onChange({ ...filters, type: event.target.value as Filters['type'] })}
        aria-label="Filter by type"
      >
        <option value="all">All types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <input
        type="date"
        value={filters.fromDate}
        onChange={(event) => onChange({ ...filters, fromDate: event.target.value })}
        aria-label="From date"
      />

      <input
        type="date"
        value={filters.toDate}
        onChange={(event) => onChange({ ...filters, toDate: event.target.value })}
        aria-label="To date"
      />

      <button className="secondary-button" type="button" onClick={() => onChange(defaultFilters)}>
        <RotateCcw size={16} />
        Reset
      </button>
    </section>
  );
}
