import type { Transaction } from '../../types';

interface RecentTransactionsProps {
  transactions: Transaction[];
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function RecentTransactions({ transactions }: RecentTransactionsProps) {
  return (
    <div className="border border-ash/20 px-8 py-7">
      <span className="text-[11px] font-semibold text-ash uppercase tracking-[0.06em] block mb-5">
        Recent Transactions
      </span>
      <div className="flex flex-col">
        {transactions.map((t) => (
          <div
            key={t.id}
            className="flex items-center justify-between py-3 border-b border-ash/10 last:border-b-0"
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-[14px] text-carbon font-normal">{t.title}</span>
              <span className="text-[11px] text-ash">{t.category} · {formatDate(t.date)}</span>
            </div>
            <span
              className={`text-[14px] font-normal ${
                t.type === 'income' ? 'text-income' : 'text-expense'
              }`}
            >
              {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
