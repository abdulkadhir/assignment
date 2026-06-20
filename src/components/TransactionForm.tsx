import { FormEvent, useEffect, useState } from 'react';
import { Save, X } from 'lucide-react';
import type { Transaction, TransactionDraft, TransactionType } from '../features/transactions/types';

interface TransactionFormProps {
  editingTransaction: Transaction | null;
  onSubmit: (draft: TransactionDraft, id?: string) => void;
  onCancelEdit: () => void;
}

const today = new Date().toISOString().slice(0, 10);
const emptyDraft: TransactionDraft = {
  title: '',
  amount: 0,
  category: '',
  type: 'expense',
  date: today,
};

export function TransactionForm({ editingTransaction, onSubmit, onCancelEdit }: TransactionFormProps) {
  const [draft, setDraft] = useState<TransactionDraft>(emptyDraft);

  useEffect(() => {
    if (editingTransaction) {
      const { id: _id, ...transactionDraft } = editingTransaction;
      setDraft(transactionDraft);
      return;
    }

    setDraft(emptyDraft);
  }, [editingTransaction]);

  function updateField<Key extends keyof TransactionDraft>(key: Key, value: TransactionDraft[Key]) {
    setDraft((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cleanedDraft = {
      ...draft,
      title: draft.title.trim(),
      category: draft.category.trim(),
      amount: Number(draft.amount),
    };

    if (!cleanedDraft.title || !cleanedDraft.category || cleanedDraft.amount <= 0) {
      return;
    }

    onSubmit(cleanedDraft, editingTransaction?.id);
    setDraft(emptyDraft);
  }

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <div className="section-heading">
        <div>
          <span>Transaction</span>
          <h2>{editingTransaction ? 'Edit entry' : 'Add new entry'}</h2>
        </div>
        {editingTransaction && (
          <button className="icon-button" type="button" onClick={onCancelEdit} aria-label="Cancel edit">
            <X size={18} />
          </button>
        )}
      </div>

      <label>
        Title
        <input
          value={draft.title}
          onChange={(event) => updateField('title', event.target.value)}
          placeholder="e.g. Grocery shopping"
          required
        />
      </label>

      <div className="form-row">
        <label>
          Amount
          <input
            type="number"
            min="1"
            step="1"
            value={draft.amount || ''}
            onChange={(event) => updateField('amount', Number(event.target.value))}
            placeholder="0"
            required
          />
        </label>
        <label>
          Type
          <select
            value={draft.type}
            onChange={(event) => updateField('type', event.target.value as TransactionType)}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </label>
      </div>

      <div className="form-row">
        <label>
          Category
          <input
            value={draft.category}
            onChange={(event) => updateField('category', event.target.value)}
            placeholder="Food, Salary..."
            required
          />
        </label>
        <label>
          Date
          <input
            type="date"
            value={draft.date}
            onChange={(event) => updateField('date', event.target.value)}
            required
          />
        </label>
      </div>

      <button className="primary-button" type="submit">
        <Save size={18} />
        {editingTransaction ? 'Save changes' : 'Add transaction'}
      </button>
    </form>
  );
}
