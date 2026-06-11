import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Transaction } from '../types';

const API = 'http://localhost:8081/api';

interface Ctx {
  transactions: Transaction[];
  add: (tx: Omit<Transaction, 'id'>) => void;
  update: (id: string, updates: Partial<Omit<Transaction, 'id'>>) => void;
  remove: (id: string) => void;
}

const TxCtx = createContext<Ctx | null>(null);

export function TransactionProvider({ children }: { children: ReactNode }) {
  const [txs, setTxs] = useState<Transaction[]>([]);

  useEffect(() => {
    fetch(`${API}/transactions`)
      .then(res => res.json())
      .then(setTxs)
      .catch(() => {});
  }, []);

  function add(tx: Omit<Transaction, 'id'>) {
    fetch(`${API}/transactions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(tx),
    })
      .then(res => res.json())
      .then(created => setTxs(p => [...p, created]))
      .catch(() => {});
  }

  function update(id: string, updates: Partial<Omit<Transaction, 'id'>>) {
    const tx = txs.find(t => t.id === id);
    if (!tx) return;
    const updated = { ...tx, ...updates };
    fetch(`${API}/transactions/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    })
      .then(res => res.json())
      .then(data => setTxs(p => p.map(t => t.id === id ? data : t)))
      .catch(() => {});
  }

  function remove(id: string) {
    fetch(`${API}/transactions/${id}`, { method: 'DELETE' })
      .then(() => setTxs(p => p.filter(t => t.id !== id)))
      .catch(() => {});
  }

  return (
    <TxCtx.Provider value={{ transactions: txs, add, update, remove }}>
      {children}
    </TxCtx.Provider>
  );
}

export function useTransactions() {
  const ctx = useContext(TxCtx);
  if (!ctx) throw new Error('useTransactions must be inside TransactionProvider');
  return ctx;
}
