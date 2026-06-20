import { seedTransactions } from '../../data/seedTransactions';
import type { Transaction } from './types';

const STORAGE_KEY = 'expense-tracker-transactions';

export function loadTransactions(): Transaction[] {
  const storedValue = localStorage.getItem(STORAGE_KEY);

  if (!storedValue) {
    return seedTransactions;
  }

  try {
    const parsed = JSON.parse(storedValue) as Transaction[];
    return Array.isArray(parsed) ? parsed : seedTransactions;
  } catch {
    return seedTransactions;
  }
}

export function saveTransactions(transactions: Transaction[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}
