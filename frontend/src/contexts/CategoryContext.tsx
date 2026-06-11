import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Category } from '../types';

const API = 'http://localhost:8081/api';

const seed: Category[] = [
  { id: 'cat-1', name: 'Food', color: '#ff8a00' },
  { id: 'cat-2', name: 'Transport', color: '#99eeff' },
  { id: 'cat-3', name: 'Shopping', color: '#ff8465' },
  { id: 'cat-4', name: 'Bills', color: '#ff62a3' },
  { id: 'cat-5', name: 'Entertainment', color: '#94ffe8' },
];

interface Ctx {
  categories: Category[];
  add: (name: string, color: string) => void;
  update: (id: string, updates: Partial<Omit<Category, 'id'>>) => void;
  remove: (id: string) => void;
  getColor: (name: string) => string;
}

const CatCtx = createContext<Ctx | null>(null);

export function CategoryProvider({ children }: { children: ReactNode }) {
  const [cats, setCats] = useState<Category[]>(seed);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch(`${API}/categories`)
      .then(res => res.json())
      .then(data => { setCats(data); setLoaded(true); })
      .catch(() => setLoaded(true));
  }, []);

  function add(name: string, color: string) {
    fetch(`${API}/categories`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, color }),
    })
      .then(res => res.json())
      .then(created => setCats(p => [...p, created]))
      .catch(() => {});
  }

  function update(id: string, updates: Partial<Omit<Category, 'id'>>) {
    const cat = cats.find(c => c.id === id);
    if (!cat) return;
    const updated = { ...cat, ...updates };
    fetch(`${API}/categories/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    })
      .then(res => res.json())
      .then(data => setCats(p => p.map(c => c.id === id ? data : c)))
      .catch(() => {});
  }

  function remove(id: string) {
    fetch(`${API}/categories/${id}`, { method: 'DELETE' })
      .then(() => setCats(p => p.filter(c => c.id !== id)))
      .catch(() => {});
  }

  function getColor(name: string): string {
    return cats.find(c => c.name === name)?.color ?? '#777885';
  }

  return (
    <CatCtx.Provider value={{ categories: cats, add, update, remove, getColor }}>
      {children}
    </CatCtx.Provider>
  );
}

export function useCategories() {
  const ctx = useContext(CatCtx);
  if (!ctx) throw new Error('useCategories must be inside CategoryProvider');
  return ctx;
}
