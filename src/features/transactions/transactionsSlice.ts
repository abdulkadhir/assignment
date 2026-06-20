import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit';
import { loadTransactions, saveTransactions } from './storage';
import type { Transaction, TransactionDraft } from './types';

interface TransactionsState {
  items: Transaction[];
}

const initialState: TransactionsState = {
  items: loadTransactions(),
};

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    addTransaction: {
      reducer(state, action: PayloadAction<Transaction>) {
        state.items.unshift(action.payload);
        saveTransactions(state.items);
      },
      prepare(draft: TransactionDraft) {
        return {
          payload: {
            ...draft,
            id: nanoid(),
          },
        };
      },
    },
    updateTransaction(state, action: PayloadAction<Transaction>) {
      const index = state.items.findIndex((transaction) => transaction.id === action.payload.id);

      if (index >= 0) {
        state.items[index] = action.payload;
        saveTransactions(state.items);
      }
    },
    deleteTransaction(state, action: PayloadAction<string>) {
      state.items = state.items.filter((transaction) => transaction.id !== action.payload);
      saveTransactions(state.items);
    },
  },
});

export const { addTransaction, updateTransaction, deleteTransaction } = transactionsSlice.actions;
export default transactionsSlice.reducer;
