import { useEffect, useState } from 'react';
import { useCategories } from '../contexts/CategoryContext';
import { usePrefs } from '../contexts/PrefsContext';
import { ColorDot } from '../components/ui/ColorDot';
import { PillButton } from '../components/ui/PillButton';
import type { UserPrefs } from '../types';

const COLORS = [
  '#ff8a00', '#ff54bb', '#ff8465', '#ff62a3', '#a1cbfd',
  '#99eeff', '#94ffe8', '#6ee7b7', '#c084fc', '#a78bfa',
  '#fbbf24', '#f59e0b', '#0f101a', '#4b5563', '#777885',
];

const tx = 'duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]';

export function Settings() {
  useEffect(() => { document.title = 'Settings — Expense Tracker'; }, []);

  return (
    <div className="pt-24 sm:pt-28 pb-20 sm:pb-28 px-6">
      <div className="max-w-[680px] mx-auto animate-fade-up">
        <h1 className="text-[36px] sm:text-[52px] font-black font-sans-serif text-ink-black leading-[1.1] tracking-[-0.028em] mb-8 sm:mb-10">
          Settings
        </h1>
        <CategorySection />
        <DisplaySection />
      </div>
    </div>
  );
}

function CategorySection() {
  const { categories, add, update, remove } = useCategories();
  const [name, setName] = useState('');
  const [color, setColor] = useState(COLORS[0]);
  const [editing, setEditing] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editColor, setEditColor] = useState('');

  function handleAdd() {
    if (!name.trim()) return;
    add(name.trim(), color);
    setName('');
    setColor(COLORS[0]);
  }

  function handleEdit(id: string) {
    const cat = categories.find(c => c.id === id);
    if (!cat) return;
    setEditing(id);
    setEditName(cat.name);
    setEditColor(cat.color);
  }

  function handleSave(id: string) {
    if (!editName.trim()) return;
    update(id, { name: editName.trim(), color: editColor });
    setEditing(null);
  }

  function handleDelete(id: string) {
    if (window.confirm('Delete this category?')) remove(id);
  }

  return (
    <div className="bg-surface rounded-[32px] p-6 sm:p-8 shadow-card mb-6">
      <h2 className="text-xl font-bold font-sans-serif text-ink-black tracking-[-0.031em] mb-6">
        Categories
      </h2>

      <div className="flex flex-col sm:flex-row gap-3 mb-6 pb-6 border-b border-stone/10">
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Category name"
           className={`flex-1 bg-cloud-gray rounded-[40px] px-5 py-2.5 text-sm font-semibold text-ink-black font-sans-serif outline-none transition-all ${tx} focus:ring-2 focus:ring-tangerine/30 placeholder:text-stone`}
           onKeyDown={e => e.key === 'Enter' && handleAdd()}
        />
        <div className="flex items-center gap-1.5 flex-wrap">
          {COLORS.map(c => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={`w-7 h-7 rounded-full transition-all ${tx} ${color === c ? 'ring-2 ring-ink-black ring-offset-2' : 'ring-1 ring-transparent hover:ring-stone/30'}`}
              style={{ backgroundColor: c }}
              aria-label={`Color ${c}`}
            />
          ))}
        </div>
        <PillButton variant="tangerine" onClick={handleAdd}>Add</PillButton>
      </div>

      <div className="flex flex-col gap-2">
        {categories.map(cat => (
          <div
            key={cat.id}
            className="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-stone/10 transition-all"
          >
            {editing === cat.id ? (
              <div className="flex items-center gap-3 flex-1">
                <input
                  type="text"
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                  className="flex-1 bg-cloud-gray rounded-[40px] px-4 py-2 text-sm font-semibold text-ink-black font-sans-serif outline-none focus:ring-2 focus:ring-tangerine/30"
                  onKeyDown={e => e.key === 'Enter' && handleSave(cat.id)}
                />
                <div className="flex items-center gap-1">
                  {COLORS.map(c => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setEditColor(c)}
                      className={`w-6 h-6 rounded-full transition-all ${tx} ${editColor === c ? 'ring-2 ring-ink-black ring-offset-1' : 'hover:ring-1 hover:ring-stone/30'}`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
                <PillButton variant="tangerine" onClick={() => handleSave(cat.id)}>Save</PillButton>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3">
                  <ColorDot color={cat.color} size={10} />
                  <span className="text-sm font-semibold text-ink-black font-sans-serif">{cat.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(cat.id)}
                    className="text-xs font-bold text-stone hover:text-ink-black transition-colors font-sans-serif uppercase tracking-[0.06em]"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(cat.id)}
                    className="text-xs font-bold text-expense/60 hover:text-expense transition-colors font-sans-serif uppercase tracking-[0.06em]"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function DisplaySection() {
  const { prefs, update, reset } = usePrefs();

  const groups: { label: string; key: keyof UserPrefs; options: { value: string; label: string }[] }[] = [
    {
      label: 'Theme',
      key: 'theme',
      options: [
        { value: 'light', label: 'Light' },
        { value: 'dark', label: 'Dark' },
        { value: 'system', label: 'System' },
      ],
    },
    {
      label: 'Stat Layout',
      key: 'statLayout',
      options: [
        { value: 'pills', label: 'Pills' },
        { value: 'compact', label: 'Compact' },
        { value: 'minimal', label: 'Minimal' },
      ],
    },
    {
      label: 'Chart Style',
      key: 'chartStyle',
      options: [
        { value: 'line', label: 'Line' },
        { value: 'bar', label: 'Bar' },
        { value: 'donut', label: 'Donut' },
      ],
    },
    {
      label: 'Dashboard Density',
      key: 'dashboardDensity',
      options: [
        { value: 'spacious', label: 'Spacious' },
        { value: 'condensed', label: 'Condensed' },
      ],
    },
  ];

  return (
    <div className="bg-surface rounded-[32px] p-6 sm:p-8 shadow-card">
      <h2 className="text-xl font-bold font-sans-serif text-ink-black tracking-[-0.031em] mb-6">
        Display Preferences
      </h2>

      <div className="flex flex-col gap-6">
        {groups.map(g => (
          <div key={g.key}>
            <label className="text-xs font-bold text-stone uppercase tracking-[0.06em] font-sans-serif mb-2 block">
              {g.label}
            </label>
            <div className="flex gap-2">
              {g.options.map(o => (
                <button
                  key={o.value}
                  type="button"
                  onClick={() => update({ [g.key]: o.value })}
                  className={`rounded-[40px] px-5 py-2.5 text-sm font-bold font-sans-serif transition-all ${tx} ${
                    prefs[g.key] === o.value
                      ? 'bg-ink-black text-pure-white shadow-lg'
                      : 'bg-cloud-gray text-stone hover:text-ink-black'
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={reset}
        className="mt-6 text-xs font-bold text-stone hover:text-expense transition-colors font-sans-serif uppercase tracking-[0.06em]"
      >
        Reset to defaults
      </button>
    </div>
  );
}
