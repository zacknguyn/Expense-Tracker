import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { Transactions } from './pages/Transactions';
import { AddExpense } from './pages/AddExpense';
import { Settings } from './pages/Settings';
import { CategoryProvider } from './contexts/CategoryContext';
import { PrefsProvider } from './contexts/PrefsContext';
import { TransactionProvider } from './contexts/TransactionContext';

function App() {
  return (
    <BrowserRouter>
      <CategoryProvider>
        <PrefsProvider>
          <TransactionProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/transactions" element={<Transactions />} />
              <Route path="/add" element={<AddExpense />} />
              <Route path="/settings" element={<Settings />} />
            </Route>
          </Routes>
          </TransactionProvider>
        </PrefsProvider>
      </CategoryProvider>
    </BrowserRouter>
  );
}

export default App;
