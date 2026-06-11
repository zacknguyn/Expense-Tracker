import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SpendingChart } from '../components/dashboard/SpendingChart';
import { DonutChart } from '../components/dashboard/DonutChart';
import { PillButton } from '../components/ui/PillButton';
import { ColorDot } from '../components/ui/ColorDot';
import { Skeleton } from '../components/ui/Skeleton';
import { useCategories } from '../contexts/CategoryContext';
import { usePrefs } from '../contexts/PrefsContext';
import { useTransactions } from '../contexts/TransactionContext';

const tx = 'duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]';

export function Dashboard() {
  useEffect(() => { document.title = 'Dashboard — Expense Tracker'; }, []);
  const [loading] = useState(false);
  const { getColor } = useCategories();
  const { prefs } = usePrefs();
  const { transactions } = useTransactions();

  const summary = useMemo(() => {
    const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const balance = income - expenses;
    const catTotals: Record<string, number> = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      catTotals[t.category] = (catTotals[t.category] || 0) + t.amount;
    });
    let topCat = 'None', topAmt = 0;
    for (const [cat, amt] of Object.entries(catTotals)) {
      if (amt > topAmt) { topAmt = amt; topCat = cat; }
    }
    return { income, expenses, balance, topCategory: topCat, topAmount: topAmt };
  }, [transactions]);

  const chartData = useMemo(() => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const totals = days.map(() => 0);
    transactions.filter(t => t.type === 'expense').forEach(t => {
      const d = new Date(t.date);
      totals[d.getDay() === 0 ? 6 : d.getDay() - 1] += t.amount;
    });
    return days.map((l, i) => ({ label: l, value: Math.round(totals[i]) }));
  }, [transactions]);

  const spendingCats = useMemo(() => {
    const catTotals: Record<string, number> = {};
    let total = 0;
    transactions.filter(t => t.type === 'expense').forEach(t => {
      catTotals[t.category] = (catTotals[t.category] || 0) + t.amount;
      total += t.amount;
    });
    return Object.entries(catTotals)
      .map(([name, amount]) => ({ name, amount, pct: total > 0 ? (amount / total) * 100 : 0 }))
      .sort((a, b) => b.amount - a.amount);
  }, [transactions]);

  const recent = useMemo(
    () => [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5),
    [transactions]
  );

  const hasData = transactions.length > 0;

  return (
    <div>
      {/* ── Hero ── */}
      <section className="hero-bg relative overflow-hidden pt-28 sm:pt-32 pb-24 sm:pb-28 px-6 text-center">
        <Sparkle className="absolute top-20 left-[8%] w-8 h-8 text-tangerine/60 hidden sm:block" />
        <Sparkle className="absolute top-28 right-[10%] w-6 h-6 text-hot-pink/50 hidden sm:block" />
        <Sparkle className="absolute bottom-20 left-[20%] w-5 h-5 text-sky-tint/60 hidden sm:block" />

        <div className="max-w-[1200px] mx-auto relative">
          {loading ? (
            <div className="flex flex-col items-center gap-4">
              <Skeleton className="w-24 h-3" />
              <Skeleton className="w-64 h-20 sm:h-28" />
              <Skeleton className="w-40 h-4" />
              <div className="flex gap-4 mt-4"><Skeleton className="w-36 h-12 rounded-[40px]" /><Skeleton className="w-36 h-12 rounded-[40px]" /></div>
            </div>
          ) : (
            <>
              <span className="inline-flex items-center bg-pure-white/50 dark:bg-white/10 backdrop-blur-sm rounded-[40px] px-4 py-1.5 shadow-card text-xs font-semibold text-ink-black dark:text-stone uppercase tracking-[0.08em] font-sans-serif animate-fade-up">
                Your Balance
              </span>
              <h1 className="hero-balance text-[60px] sm:text-[90px] lg:text-[110px] font-black font-sans-serif text-ink-black leading-[0.9] tracking-[-0.03em] mt-2 animate-fade-up animate-fade-up-d1">
                ${summary.balance.toLocaleString()}
              </h1>
              <p className="text-base sm:text-lg font-semibold text-stone mt-3 font-sans-serif animate-fade-up animate-fade-up-d2">
                {summary.balance >= 0 ? '+' : ''}${Math.abs(summary.balance).toLocaleString()} available
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-8 sm:mt-10 animate-fade-up animate-fade-up-d3">
                <Link to="/add">
                  <PillButton variant="tangerine">+ New Transaction</PillButton>
                </Link>
                <Link to="/transactions">
                  <PillButton variant="pink">View Report</PillButton>
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* ── At a Glance ── */}
      <section className="bg-cloud-gray px-6 py-14 sm:py-16">
        <div className="max-w-[1200px] mx-auto animate-fade-up">
          {loading ? (
            <div className="flex justify-center gap-14"><Skeleton className="w-32 h-16" /><Skeleton className="w-32 h-16" /><Skeleton className="w-32 h-16" /></div>
          ) : !hasData ? (
            <div className="text-center py-6">
              <p className="text-sm font-bold text-stone font-sans-serif">No data yet — add a transaction to see your stats</p>
            </div>
          ) : prefs.statLayout === 'compact' ? (
            <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
              <CompactStat label="Income" value={`+$${summary.income.toLocaleString()}`} className="text-ink-black" />
              <CompactStat label="Expenses" value={`-$${summary.expenses.toLocaleString()}`} className="text-expense" />
              <CompactStat label="Top" value={summary.topCategory} sub={`$${summary.topAmount}`} className="text-ink-black" />
            </div>
          ) : prefs.statLayout === 'minimal' ? (
            <div className="text-center">
              <span className="text-xs font-bold text-stone uppercase tracking-[0.06em] font-sans-serif">Balance</span>
              <p className="text-4xl sm:text-5xl font-extrabold font-sans-serif text-ink-black mt-1">${summary.balance.toLocaleString()}</p>
            </div>
          ) : (
            <div className="flex flex-wrap justify-center gap-x-8 sm:gap-x-14 gap-y-4">
              <StatPill label="Total Income" value={`+$${summary.income.toLocaleString()}`} className="text-ink-black" />
              <StatPill label="Total Expenses" value={`-$${summary.expenses.toLocaleString()}`} className="text-expense" />
              <StatPill label="Top Category" value={summary.topCategory} sub={`$${summary.topAmount} this month`} className="text-ink-black" />
            </div>
          )}
        </div>
      </section>

      {/* ── Trend ── */}
      <section className="bg-surface px-6 py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto animate-fade-up">
          <h2 className="text-[28px] sm:text-[38px] font-black font-sans-serif text-ink-black leading-[1.1] tracking-[-0.031em] mb-8">
            Spending Trend
          </h2>
          {loading ? (
            <Skeleton className="w-full h-52 rounded-[32px]" />
          ) : !hasData || chartData.every(d => d.value === 0) ? (
            <div className="bg-cloud-gray rounded-[32px] p-8 sm:p-16 text-center shadow-card">
              <TrendEmptyIllustration />
              <p className="text-base font-bold text-stone font-sans-serif mt-4">No spending data yet</p>
              <p className="text-sm text-stone/80 mt-1 font-sans-serif">Add transactions to see your spending trends</p>
              <div className="mt-6">
                <Link to="/add">
                  <PillButton variant="tangerine">+ Add Transaction</PillButton>
                </Link>
              </div>
            </div>
          ) : prefs.chartStyle === 'donut' ? (
            <div className="bg-cloud-gray rounded-[32px] p-6 sm:p-8 shadow-card">
              <DonutChart
                data={spendingCats.map(c => ({ name: c.name, value: c.amount, color: getColor(c.name) }))}
              />
            </div>
          ) : (
            <SpendingChart data={chartData} variant={prefs.chartStyle} />
          )}
        </div>
      </section>

      {/* ── Details ── */}
      <section className="bg-cloud-gray px-6 py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <div className={`bg-surface rounded-[32px] px-6 sm:px-8 py-8 shadow-card border border-transparent transition-all ${tx} hover:border-black/10 dark:hover:border-white/[0.12] animate-fade-up animate-fade-up-d1`}>
            <h3 className="text-xl font-bold font-sans-serif text-ink-black tracking-[-0.031em] mb-6">
              Spending by Category
            </h3>
            {loading ? (
              <div className="flex flex-col gap-5"><Skeleton className="w-full h-10" /><Skeleton className="w-full h-10" /><Skeleton className="w-full h-10" /><Skeleton className="w-3/4 h-10" /></div>
            ) : !hasData || spendingCats.length === 0 ? (
              <div className="py-6 text-center">
                <p className="text-sm text-stone font-sans-serif">No expenses recorded yet</p>
                <p className="text-xs text-stone/80 mt-1 font-sans-serif">They'll show up here once you add some</p>
              </div>
            ) : (
              <div className="flex flex-col gap-5">
                {spendingCats.slice(0, 6).map(cat => (
                  <div key={cat.name}>
                    <div className="flex justify-between items-center mb-1.5">
                      <div className="flex items-center gap-2.5">
                        <ColorDot color={getColor(cat.name)} />
                        <span className="text-sm font-semibold text-ink-black font-sans-serif">{cat.name}</span>
                      </div>
                      <span className="text-sm font-bold text-ink-black/60 font-sans-serif">${cat.amount.toFixed(0)}</span>
                    </div>
                    <div className="h-1.5 bg-cloud-gray rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${tx}`}
                        style={{ width: `${cat.pct}%`, backgroundColor: getColor(cat.name) }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className={`bg-surface rounded-[32px] px-6 sm:px-8 py-8 shadow-card border border-transparent transition-all ${tx} hover:border-black/10 dark:hover:border-white/[0.12] animate-fade-up animate-fade-up-d2`}>
            <h3 className="text-xl font-bold font-sans-serif text-ink-black tracking-[-0.031em] mb-6">
              Recent Transactions
            </h3>
            {loading ? (
              <div className="flex flex-col gap-3"><Skeleton className="w-full h-12" /><Skeleton className="w-full h-12" /><Skeleton className="w-full h-12" /><Skeleton className="w-2/3 h-12" /></div>
            ) : !hasData || recent.length === 0 ? (
              <div className="py-8 text-center">
                <RecentEmptyIllustration />
                <p className="text-sm font-bold text-stone font-sans-serif mt-3">No transactions yet</p>
                <p className="text-xs text-stone/80 mt-1 font-sans-serif">Add your first transaction to get started</p>
              </div>
            ) : (
              <div className="flex flex-col">
                {recent.map(t => (
                  <div
                    key={t.id}
                    className={`flex items-center justify-between py-3 border-b border-stone/10 last:border-b-0 transition-all ${tx} hover:bg-stone/10 -mx-2 px-2 rounded-xl`}
                  >
                    <div className="flex items-center gap-3">
                      <ColorDot color={getColor(t.category)} size={10} />
                      <div>
                        <p className="text-sm font-bold text-ink-black font-sans-serif">{t.title}</p>
                        <p className="text-xs font-medium text-stone font-sans-serif">
                          {t.category} · {new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </p>
                      </div>
                    </div>
                    <span className={`text-[15px] font-extrabold font-sans-serif ${t.type === 'income' ? 'text-ink-black' : 'text-expense'}`}>
                      {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            )}
            {hasData && !loading && (
              <Link
                to="/transactions"
                className="inline-flex items-center gap-1.5 mt-5 text-sm font-bold text-hot-pink font-sans-serif hover:opacity-80 transition-opacity group"
              >
                View All
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ── Keyboard hint ── */}
      <div className="fixed bottom-6 right-6 hidden sm:flex items-center gap-2 bg-surface/80 backdrop-blur-sm border border-stone/10 rounded-[40px] px-4 py-2 shadow-card text-xs font-sans-serif animate-fade-up">
        <span className="font-medium text-stone">⌨</span>
        <Kbd>n</Kbd><span className="text-stone/60">new</span>
        <span className="text-stone/20 mx-0.5">·</span>
        <Kbd>/</Kbd><span className="text-stone/60">search</span>
        <span className="text-stone/20 mx-0.5">·</span>
        <Kbd>1</Kbd><Kbd>2</Kbd><Kbd>3</Kbd><span className="text-stone/60">pages</span>
      </div>
    </div>
  );
}

function StatPill({ label, value, sub, className }: { label: string; value: string; sub?: string; className?: string }) {
  return (
    <div className="text-center">
      <span className="text-xs font-bold text-stone uppercase tracking-[0.06em] font-sans-serif">{label}</span>
      <span className={`block text-2xl sm:text-[30px] font-extrabold font-sans-serif tracking-[-0.018em] mt-0.5 ${className}`}>{value}</span>
      {sub && <span className="text-sm font-medium text-stone font-sans-serif">{sub}</span>}
    </div>
  );
}

function CompactStat({ label, value, sub, className }: { label: string; value: string; sub?: string; className?: string }) {
  return (
    <div className="bg-surface rounded-[20px] px-4 py-3 text-center shadow-sm">
      <span className="text-[10px] font-bold text-stone uppercase tracking-[0.06em] font-sans-serif">{label}</span>
      <span className={`block text-base font-extrabold font-sans-serif mt-0.5 ${className}`}>{value}</span>
      {sub && <span className="text-[11px] font-medium text-stone font-sans-serif">{sub}</span>}
    </div>
  );
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-md bg-cloud-gray text-[10px] font-bold text-stone font-sans-serif">
      {children}
    </kbd>
  );
}

function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="currentColor" className={className}>
      <path d="M24 0c1.5 8 6 12.5 14 14-8 1.5-12.5 6-14 14-1.5-8-6-12.5-14-14 8-1.5 12.5-6 14-14Z" />
    </svg>
  );
}

function TrendEmptyIllustration() {
  return (
    <svg viewBox="0 0 64 48" fill="none" className="w-16 h-12 mx-auto text-stone/20">
      <path d="M4 44 L 16 28 L 26 34 L 38 16 L 48 24 L 60 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="60" cy="10" r="3" fill="currentColor" />
    </svg>
  );
}

function RecentEmptyIllustration() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10 mx-auto text-stone/20">
      <rect x="8" y="6" width="32" height="36" rx="6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 18h16M16 26h12M16 34h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
