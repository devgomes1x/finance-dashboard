/**
 * Tipos para o Dashboard Financeiro
 * Design: Minimalismo Moderno com Ênfase em Dados
 */

export type TransactionCategory =
  | "salary"
  | "freelance"
  | "investment"
  | "food"
  | "transport"
  | "utilities"
  | "entertainment"
  | "healthcare"
  | "shopping"
  | "other";

export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  type: TransactionType;
  category: TransactionCategory;
  amount: number;
  description: string;
  date: Date;
}

export interface CategoryStats {
  category: TransactionCategory;
  amount: number;
  percentage: number;
  count: number;
}

export interface MonthlyData {
  month: string;
  income: number;
  expense: number;
  balance: number;
}

export interface Investment {
  id: string;
  name: string;
  symbol: string;
  shares: number;
  purchasePrice: number;
  currentPrice: number;
  totalValue: number;
  gainLoss: number;
  gainLossPercentage: number;
}

export interface PortfolioSummary {
  totalValue: number;
  totalInvested: number;
  totalGainLoss: number;
  gainLossPercentage: number;
}

export interface DashboardData {
  transactions: Transaction[];
  monthlyData: MonthlyData[];
  incomeByCategory: CategoryStats[];
  expenseByCategory: CategoryStats[];
  investments: Investment[];
  portfolioSummary: PortfolioSummary;
  totalIncome: number;
  totalExpense: number;
  balance: number;
}
