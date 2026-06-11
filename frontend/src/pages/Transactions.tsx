import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PillButton } from '../components/ui/PillButton';
import { Skeleton } from '../components/ui/Skeleton';
import { useCategories } from '../contexts/CategoryContext';
import { useTransactions } from '../contexts/TransactionContext';
import type { TransactionType } from '../types';

const tx = 'duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]';

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function Transactions() {
  useEffect(() => { document.title = 'Transactions — Expense Tracker'; }, []);

  const [loading] = useState(false);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<TransactionType | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const { categories, getColor } = useCategories();
  const { transactions } = useTransactions();

  const filtered = useMemo(() => {
    let list = [...transactions];
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(t => t.title.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
    }
    if (typeFilter !== 'all') list = list.filter(t => t.type === typeFilter);
    if (categoryFilter !== 'all') list = list.filter(t => t.category === categoryFilter);
    return list.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [search, typeFilter, categoryFilter, transactions]);

  return (
    <div className="pt-24 sm:pt-28 pb-20 sm:pb-28 px-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 sm:mb-10 animate-fade-up">
          <h1 className="text-[36px] sm:text-[52px] font-black font-sans-serif text-ink-black leading-[1.1] tracking-[-0.028em]">
            Transactions
          </h1>
          <Link to="/add">
            <PillButton variant="tangerine">+ New Transaction</PillButton>
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8 animate-fade-up animate-fade-up-d1">
          <input
            id="tx-search"
            type="text"
            placeholder="Search transactions...  (press / to focus)"
            value={search}
            onChange={e => setSearch(e.target.value)}
            aria-label="Search transactions"
            className={`flex-1 bg-cloud-gray rounded-[40px] px-5 py-3.5 text-sm font-semibold text-ink-black font-sans-serif outline-none transition-all ${tx} focus:ring-2 focus:ring-tangerine/30 focus:bg-pure-white placeholder:text-stone`}
          />
          <div className="flex gap-3">
            <select
              value={typeFilter}
              onChange={e => setTypeFilter(e.target.value as TransactionType | 'all')}
              className={`flex-1 sm:flex-none bg-cloud-gray rounded-[40px] px-5 py-3 text-sm font-semibold text-ink-black font-sans-serif outline-none transition-all ${tx} focus:ring-2 focus:ring-tangerine/30 focus:bg-pure-white`}
            >
              <option value="all">All Types</option>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
            <select
              value={categoryFilter}
              onChange={e => setCategoryFilter(e.target.value)}
              className={`flex-1 sm:flex-none bg-cloud-gray rounded-[40px] px-5 py-3 text-sm font-semibold text-ink-black font-sans-serif outline-none transition-all ${tx} focus:ring-2 focus:ring-tangerine/30 focus:bg-pure-white`}
            >
              <option value="all">All Categories</option>
              {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
            </select>
          </div>
        </div>

        <div className="animate-fade-up animate-fade-up-d2">
          <div className="bg-cloud-gray rounded-[32px] p-4 sm:p-6 shadow-card">
            {loading ? (
              <div className="flex flex-col gap-4 py-4">
                <Skeleton className="w-full h-10" />
                <Skeleton className="w-full h-10" />
                <Skeleton className="w-full h-10" />
                <Skeleton className="w-3/4 h-10" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="py-16 text-center">
                <EmptyIllustration />
                <p className="text-base font-bold text-stone font-sans-serif mt-4">
                  {search || typeFilter !== 'all' || categoryFilter !== 'all'
                    ? 'No transactions match your filters'
                    : 'No transactions yet'}
                </p>
                <p className="text-sm text-stone/80 mt-1 font-sans-serif">
                  {search || typeFilter !== 'all' || categoryFilter !== 'all'
                    ? 'Try a different search or clear your filters'
                    : 'Your first one takes 10 seconds'}
                </p>
                {!search && typeFilter === 'all' && categoryFilter === 'all' && (
                  <div className="mt-6">
                    <Link to="/add">
                      <PillButton variant="tangerine">+ Add Transaction</PillButton>
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <>
                <div className="hidden sm:grid grid-cols-[1fr_120px_130px_110px_90px] gap-4 pb-3 mb-2 border-b border-stone/10 text-xs font-bold text-stone uppercase tracking-[0.06em] font-sans-serif">
                  <span>Description</span>
                  <span>Category</span>
                  <span>Date</span>
                  <span>Method</span>
                  <span className="text-right">Amount</span>
                </div>
                {filtered.map(t => {
                  const dotColor = getColor(t.category);
                  return (
                    <div
                      key={t.id}
                      className={`grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_120px_130px_110px_90px] gap-3 sm:gap-4 py-3.5 border-b border-stone/5 last:border-b-0 items-center transition-all ${tx} hover:bg-surface/60 -mx-3 sm:-mx-2 px-3 sm:px-2 rounded-xl`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: dotColor }}
                        />
                        <div className="sm:hidden flex flex-col min-w-0">
                          <span className="text-sm font-bold text-ink-black font-sans-serif truncate">{t.title}</span>
                          <span className="text-xs font-medium text-stone font-sans-serif">
                            {t.category} · {formatDate(t.date)}
                          </span>
                        </div>
                        <span className="hidden sm:block text-sm font-bold text-ink-black font-sans-serif">{t.title}</span>
                      </div>
                      <span className="hidden sm:block text-xs font-semibold text-stone font-sans-serif">{t.category}</span>
                      <span className="hidden sm:block text-xs font-semibold text-stone font-sans-serif">{formatDate(t.date)}</span>
                      <span className="hidden sm:block text-xs font-semibold text-stone font-sans-serif">{t.paymentMethod}</span>
                      <span className={`text-sm font-extrabold text-right font-sans-serif ${t.type === 'income' ? 'text-ink-black' : 'text-expense'}`}>
                        {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
                      </span>
                    </div>
                  );
                })}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function EmptyIllustration() {
  return (
    <svg viewBox="0 0 56 56" fill="none" className="w-14 h-14 mx-auto text-stone/20">
      <rect x="10" y="8" width="36" height="40" rx="8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M20 22h16M20 30h12M20 38h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="44" cy="12" r="8" fill="#ff8a00" />
      <path d="M44 8v8M40 12h8" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
