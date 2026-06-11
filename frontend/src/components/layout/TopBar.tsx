import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { PillButton } from '../ui/PillButton';
import { usePrefs } from '../../contexts/PrefsContext';

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/transactions', label: 'Transactions' },
];

export function TopBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { prefs, update } = usePrefs();

  function toggleTheme() {
    const next = prefs.theme === 'light' ? 'dark' : prefs.theme === 'dark' ? 'system' : 'light';
    update({ theme: next });
  }

  const themeIcon = prefs.theme === 'dark' ? (
    <MoonIcon />
  ) : (
    <SunIcon />
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-xl border-b border-cloud-gray/50">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-20 sm:h-24 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2.5 group">
          <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7 sm:w-8 sm:h-8">
            <rect width="32" height="32" rx="8" fill="#ff8a00" />
            <path d="M16 6c3 10 10 13 10 13s-7 3-10 13c-3-10-10-13-10-13s7-3 10-13Z" fill="#fff" />
          </svg>
          <span className="text-lg sm:text-xl font-extrabold text-ink-black font-sans-serif tracking-[-0.03em]">
            Expns
          </span>
        </NavLink>

        {/* Desktop nav */}
        <nav className="hidden sm:flex items-center gap-8">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-sm font-semibold font-sans-serif transition-colors duration-300 ${
                  isActive ? 'text-ink-black' : 'text-stone hover:text-ink-black'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/add">
            <PillButton variant="tangerine" className="!py-1.5 !px-5 !text-sm">
              + New
            </PillButton>
          </NavLink>
          <button
            type="button"
            onClick={toggleTheme}
            className="text-stone hover:text-ink-black transition-colors duration-300"
            aria-label="Toggle theme"
          >
            {themeIcon}
          </button>
          <NavLink
            to="/settings"
            className="text-stone hover:text-ink-black transition-colors duration-300"
            aria-label="Settings"
          >
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
              <path fillRule="evenodd" d="M7.84 1.804A1 1 0 018.82 1h2.36a1 1 0 01.98.804l.331 1.652a6.993 6.993 0 011.929 1.115l1.598-.54a1 1 0 011.186.447l1.18 2.044a1 1 0 01-.205 1.25l-1.26 1.104c.053.386.053.774 0 1.16l1.26 1.104a1 1 0 01.205 1.25l-1.18 2.044a1 1 0 01-1.186.447l-1.598-.54a6.993 6.993 0 01-1.929 1.115l-.33 1.652a1 1 0 01-.98.804H8.82a1 1 0 01-.98-.804l-.331-1.652a6.993 6.993 0 01-1.929-1.115l-1.598.54a1 1 0 01-1.186-.447l-1.18-2.044a1 1 0 01.205-1.25l1.26-1.104a6.936 6.936 0 010-1.16l-1.26-1.104a1 1 0 01-.205-1.25l1.18-2.044a1 1 0 011.186-.447l1.598.54A6.993 6.993 0 017.51 3.456l.33-1.652ZM10 13a3 3 0 100-6 3 3 0 000 6Z" clipRule="evenodd" />
            </svg>
          </NavLink>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="sm:hidden flex flex-col gap-1 p-2"
          aria-label="Toggle menu"
        >
          <span className={`topbar-menu-line block w-5 h-0.5 bg-ink-black rounded-full transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
          <span className={`topbar-menu-line block w-5 h-0.5 bg-ink-black rounded-full transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`topbar-menu-line block w-5 h-0.5 bg-ink-black rounded-full transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="sm:hidden bg-surface/95 backdrop-blur-xl border-b border-cloud-gray px-5 pb-6 pt-4 flex flex-col gap-4 animate-fade-up">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `text-base font-bold font-sans-serif transition-colors ${
                  isActive ? 'text-ink-black' : 'text-stone'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/add" onClick={() => setMenuOpen(false)}>
            <PillButton variant="tangerine" className="w-full justify-center">+ New Transaction</PillButton>
          </NavLink>
          <NavLink
            to="/settings"
            onClick={() => setMenuOpen(false)}
            className="text-sm font-semibold text-stone hover:text-ink-black transition-colors font-sans-serif"
          >
            Settings
          </NavLink>
        </div>
      )}
    </header>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
      <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1Zm4 8a4 4 0 11-8 0 4 4 0 018 0Zm-.464 4.95.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414Zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0ZM17 11a1 1 0 100-2h-1a1 1 0 100 2h1Zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1ZM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707Zm1.414 8.486-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414ZM4 11a1 1 0 100-2H3a1 1 0 000 2h1Z" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
      <path fillRule="evenodd" d="M7.455 2.004a.75.75 0 01.26.77 7 7 0 009.958 7.967.75.75 0 011.067.853A8.5 8.5 0 116.647 1.921a.75.75 0 01.808.083Z" clipRule="evenodd" />
    </svg>
  );
}
