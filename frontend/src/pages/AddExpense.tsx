import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { paymentMethods } from '../data/mockData';
import { PillButton } from '../components/ui/PillButton';
import { useCategories } from '../contexts/CategoryContext';
import { useTransactions } from '../contexts/TransactionContext';
import type { TransactionType } from '../types';

const tx = 'duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]';
const DRAFT_KEY = 'add-expense-draft';

interface FormState {
  title: string;
  amount: string;
  category: string;
  date: string;
  note: string;
  paymentMethod: string;
  type: TransactionType;
}

function defaultForm(): FormState {
  return {
    title: '',
    amount: '',
    category: 'Food',
    date: new Date().toISOString().split('T')[0],
    note: '',
    paymentMethod: 'Credit Card',
    type: 'expense',
  };
}

function loadDraft(): FormState {
  try {
    const saved = sessionStorage.getItem(DRAFT_KEY);
    if (saved) return { ...defaultForm(), ...JSON.parse(saved) };
  } catch {}
  return defaultForm();
}

function saveDraft(form: FormState) {
  try { sessionStorage.setItem(DRAFT_KEY, JSON.stringify(form)); } catch {}
}

function clearDraft() {
  try { sessionStorage.removeItem(DRAFT_KEY); } catch {}
}

export function AddExpense() {
  useEffect(() => { document.title = 'New Transaction — Expense Tracker'; }, []);

  const navigate = useNavigate();
  const { categories } = useCategories();
  const { add } = useTransactions();
  const [form, setForm] = useState<FormState>(loadDraft);
  const [saving, setSaving] = useState(false);

  function update<K extends keyof FormState>(k: K, v: FormState[K]) {
    setForm(p => {
      const next = { ...p, [k]: v };
      saveDraft(next);
      return next;
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    add({
      title: form.title,
      amount: parseFloat(form.amount),
      category: form.category,
      date: form.date,
      note: form.note,
      paymentMethod: form.paymentMethod,
      type: form.type,
    });
    clearDraft();
    navigate('/transactions');
  }

  return (
    <div className="pt-24 sm:pt-28 pb-20 sm:pb-28 px-6">
      <div className="max-w-[560px] mx-auto animate-fade-up">
        <h1 className="text-[36px] sm:text-[52px] font-black font-sans-serif text-ink-black leading-[1.1] tracking-[-0.028em] mb-8 sm:mb-10">
          New Transaction
        </h1>

        <div className="bg-surface rounded-[32px] p-6 sm:p-8 shadow-card">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => update('type', 'expense')}
                className={`rounded-[40px] px-5 sm:px-6 py-2.5 sm:py-3 text-[14px] font-bold font-sans-serif tracking-[-0.01em] transition-all ${tx} active:scale-95 ${
                  form.type === 'expense'
                    ? 'bg-expense text-pure-white shadow-lg shadow-hot-pink/20'
                    : 'bg-cloud-gray text-stone hover:text-ink-black'
                }`}
              >
                Expense
              </button>
              <button
                type="button"
                onClick={() => update('type', 'income')}
                className={`rounded-[40px] px-5 sm:px-6 py-2.5 sm:py-3 text-[14px] font-bold font-sans-serif tracking-[-0.01em] transition-all ${tx} active:scale-95 ${
                  form.type === 'income'
                    ? 'bg-ink-black text-pure-white dark:bg-white dark:text-black'
                    : 'bg-cloud-gray text-stone hover:text-ink-black'
                }`}
              >
                Income
              </button>
            </div>

            <Field label="Title">
              <input
                type="text"
                required
                value={form.title}
                onChange={e => update('title', e.target.value)}
                placeholder="e.g. Grocery Run"
                className={`w-full bg-cloud-gray rounded-[40px] px-5 py-3.5 text-[14px] font-semibold text-ink-black font-sans-serif outline-none transition-all ${tx} focus:ring-2 focus:ring-tangerine/30 focus:bg-pure-white placeholder:text-stone`}
              />
            </Field>

            <Field label="Amount">
              <input
                type="number"
                required
                min="0"
                step="0.01"
                value={form.amount}
                onChange={e => update('amount', e.target.value)}
                placeholder="0.00"
                className={`w-full bg-cloud-gray rounded-[40px] px-5 py-3.5 text-[14px] font-semibold text-ink-black font-sans-serif outline-none transition-all ${tx} focus:ring-2 focus:ring-tangerine/30 focus:bg-pure-white placeholder:text-stone`}
              />
            </Field>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Category">
                <select
                  value={form.category}
                  onChange={e => update('category', e.target.value)}
                  className={`w-full bg-cloud-gray rounded-[40px] px-5 py-3.5 text-[14px] font-semibold text-ink-black font-sans-serif outline-none transition-all ${tx} focus:ring-2 focus:ring-tangerine/30 focus:bg-pure-white`}
                >
                  {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </Field>
              <Field label="Date">
                <input
                  type="date"
                  required
                  value={form.date}
                  onChange={e => update('date', e.target.value)}
                  className={`w-full bg-cloud-gray rounded-[40px] px-5 py-3.5 text-[14px] font-semibold text-ink-black font-sans-serif outline-none transition-all ${tx} focus:ring-2 focus:ring-tangerine/30 focus:bg-pure-white`}
                />
              </Field>
            </div>

            <Field label="Payment Method">
              <select
                value={form.paymentMethod}
                onChange={e => update('paymentMethod', e.target.value)}
                className={`w-full bg-cloud-gray rounded-[40px] px-5 py-3.5 text-[14px] font-semibold text-ink-black font-sans-serif outline-none transition-all ${tx} focus:ring-2 focus:ring-tangerine/30 focus:bg-pure-white`}
              >
                {paymentMethods.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </Field>

            <Field label="Note (optional)">
              <textarea
                value={form.note}
                onChange={e => update('note', e.target.value)}
                rows={2}
                placeholder="Add a note..."
                className={`w-full bg-cloud-gray rounded-[24px] px-5 py-3 text-[14px] font-semibold text-ink-black font-sans-serif outline-none transition-all ${tx} focus:ring-2 focus:ring-tangerine/30 focus:bg-pure-white placeholder:text-stone resize-none`}
              />
            </Field>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <PillButton
                variant="tangerine"
                type="submit"
                disabled={saving}
                className={`${tx} active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed`}
              >
                {saving ? 'Saving...' : 'Save Transaction'}
              </PillButton>
              <PillButton variant="ghost" type="button" onClick={() => navigate(-1)}>Cancel</PillButton>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] font-bold text-stone uppercase tracking-[0.06em] font-sans-serif">{label}</label>
      {children}
    </div>
  );
}
