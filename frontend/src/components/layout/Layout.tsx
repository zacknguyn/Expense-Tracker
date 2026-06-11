import { useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { TopBar } from './TopBar';

export function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement).tagName;
      const isInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if (isInput) return;

      if (e.key === 'n') {
        e.preventDefault();
        navigate('/add');
      } else if (e.key === '/' && location.pathname !== '/transactions') {
        e.preventDefault();
        navigate('/transactions');
      } else if (e.key === '/') {
        e.preventDefault();
        setTimeout(() => document.getElementById('tx-search')?.focus(), 50);
      } else if (e.key === '1') {
        e.preventDefault();
        navigate('/');
      } else if (e.key === '2') {
        e.preventDefault();
        navigate('/transactions');
      } else if (e.key === '3') {
        e.preventDefault();
        navigate('/settings');
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [navigate, location.pathname]);

  return (
    <div className="min-h-screen bg-surface">
      <TopBar />
      <Outlet />
    </div>
  );
}
