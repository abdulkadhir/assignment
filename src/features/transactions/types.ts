export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  category: string;
  type: TransactionType;
  date: string;
}

export interface TransactionDraft {
  title: string;
  amount: number;
  category: string;
  type: TransactionType;
  date: string;
}

export type SortField = 'date' | 'title' | 'category' | 'type' | 'amount';
export type SortDirection = 'asc' | 'desc';

export interface TransactionFilters {
  query: string;
  category: string;
  type: 'all' | TransactionType;
  fromDate: string;
  toDate: string;
}
