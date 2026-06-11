export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  note?: string;
  paymentMethod: string;
  type: TransactionType;
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface UserPrefs {
  statLayout: 'pills' | 'compact' | 'minimal';
  chartStyle: 'line' | 'bar' | 'donut';
  dashboardDensity: 'spacious' | 'condensed';
  theme: 'light' | 'dark' | 'system';
}

export const DEFAULT_PREFS: UserPrefs = {
  statLayout: 'pills',
  chartStyle: 'line',
  dashboardDensity: 'spacious',
  theme: 'system',
};

export interface MonthlySummary {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  topCategory: string;
  topCategoryAmount: number;
}
