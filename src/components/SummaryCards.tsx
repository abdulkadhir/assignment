import { ArrowDownCircle, ArrowUpCircle, Landmark, ReceiptText } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

interface SummaryCardsProps {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  totalTransactions: number;
}

const cards = [
  {
    key: 'income',
    label: 'Total Income',
    icon: ArrowUpCircle,
    tone: 'positive',
  },
  {
    key: 'expenses',
    label: 'Total Expenses',
    icon: ArrowDownCircle,
    tone: 'negative',
  },
  {
    key: 'balance',
    label: 'Current Balance',
    icon: Landmark,
    tone: 'balance',
  },
  {
    key: 'transactions',
    label: 'Transactions',
    icon: ReceiptText,
    tone: 'neutral',
  },
] as const;

export function SummaryCards({
  totalIncome,
  totalExpenses,
  balance,
  totalTransactions,
}: SummaryCardsProps) {
  const values = {
    income: formatCurrency.format(totalIncome),
    expenses: formatCurrency.format(totalExpenses),
    balance: formatCurrency.format(balance),
    transactions: totalTransactions.toString(),
  };

  return (
    <section className="summary-grid" aria-label="Financial summary">
      {cards.map(({ key, label, icon: Icon, tone }) => (
        <article className={`summary-card summary-card--${tone}`} key={key}>
          <span className="summary-card__icon">
            <Icon size={20} aria-hidden="true" />
          </span>
          <div>
            <p>{label}</p>
            <strong>{values[key]}</strong>
          </div>
        </article>
      ))}
    </section>
  );
}
