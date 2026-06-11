import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { UserPrefs } from '../types';
import { DEFAULT_PREFS } from '../types';

const STORAGE_KEY = 'expns-prefs';

function load(): UserPrefs {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
  } catch {}
  return DEFAULT_PREFS;
}

function applyTheme(theme: UserPrefs['theme']) {
  const html = document.documentElement;
  if (theme === 'dark') {
    html.classList.add('dark');
  } else if (theme === 'light') {
    html.classList.remove('dark');
  } else {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    html.classList.toggle('dark', mq.matches);
  }
}

interface Ctx {
  prefs: UserPrefs;
  update: (patch: Partial<UserPrefs>) => void;
  reset: () => void;
}

const PrefsCtx = createContext<Ctx | null>(null);

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<UserPrefs>(load);

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs)); }, [prefs]);

  useEffect(() => {
    applyTheme(prefs.theme);
    if (prefs.theme === 'system') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const handler = () => applyTheme('system');
      mq.addEventListener('change', handler);
      return () => mq.removeEventListener('change', handler);
    }
  }, [prefs.theme]);

  function update(patch: Partial<UserPrefs>) {
    setPrefs(p => ({ ...p, ...patch }));
  }

  function reset() {
    setPrefs(DEFAULT_PREFS);
  }

  return (
    <PrefsCtx.Provider value={{ prefs, update, reset }}>
      {children}
    </PrefsCtx.Provider>
  );
}

export function usePrefs() {
  const ctx = useContext(PrefsCtx);
  if (!ctx) throw new Error('usePrefs must be inside PrefsProvider');
  return ctx;
}
