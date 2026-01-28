/**
 * Dados Simulados para o Dashboard Financeiro
 * Design: Minimalismo Moderno - Dados como protagonista
 */

import { DashboardData, Transaction, Investment } from "@/types/finance";

export const mockTransactions: Transaction[] = [
  {
    id: "1",
    type: "income",
    category: "salary",
    amount: 5000,
    description: "Salário mensal",
    date: new Date(2024, 0, 1),
  },
  {
    id: "2",
    type: "expense",
    category: "food",
    amount: 250,
    description: "Supermercado",
    date: new Date(2024, 0, 3),
  },
  {
    id: "3",
    type: "expense",
    category: "transport",
    amount: 120,
    description: "Combustível",
    date: new Date(2024, 0, 5),
  },
  {
    id: "4",
    type: "income",
    category: "freelance",
    amount: 800,
    description: "Projeto freelance",
    date: new Date(2024, 0, 7),
  },
  {
    id: "5",
    type: "expense",
    category: "utilities",
    amount: 180,
    description: "Conta de luz",
    date: new Date(2024, 0, 10),
  },
  {
    id: "6",
    type: "expense",
    category: "entertainment",
    amount: 150,
    description: "Cinema e streaming",
    date: new Date(2024, 0, 12),
  },
  {
    id: "7",
    type: "expense",
    category: "shopping",
    amount: 320,
    description: "Roupas",
    date: new Date(2024, 0, 15),
  },
  {
    id: "8",
    type: "expense",
    category: "healthcare",
    amount: 200,
    description: "Farmácia",
    date: new Date(2024, 0, 18),
  },
  {
    id: "9",
    type: "income",
    category: "investment",
    amount: 450,
    description: "Dividendos",
    date: new Date(2024, 0, 20),
  },
  {
    id: "10",
    type: "expense",
    category: "food",
    amount: 180,
    description: "Restaurante",
    date: new Date(2024, 0, 22),
  },
];

export const mockMonthlyData = [
  { month: "Jan", income: 6250, expense: 1400, balance: 4850 },
  { month: "Fev", income: 6250, expense: 1650, balance: 4600 },
  { month: "Mar", income: 6750, expense: 1200, balance: 5550 },
  { month: "Abr", income: 6250, expense: 1800, balance: 4450 },
  { month: "Mai", income: 7000, expense: 1400, balance: 5600 },
  { month: "Jun", income: 6250, expense: 1550, balance: 4700 },
];

export const mockInvestments: Investment[] = [
  {
    id: "1",
    name: "Apple Inc.",
    symbol: "AAPL",
    shares: 10,
    purchasePrice: 150,
    currentPrice: 195,
    totalValue: 1950,
    gainLoss: 450,
    gainLossPercentage: 30,
  },
  {
    id: "2",
    name: "Microsoft Corporation",
    symbol: "MSFT",
    shares: 8,
    purchasePrice: 280,
    currentPrice: 380,
    totalValue: 3040,
    gainLoss: 800,
    gainLossPercentage: 35.7,
  },
  {
    id: "3",
    name: "Tesla Inc.",
    symbol: "TSLA",
    shares: 5,
    purchasePrice: 200,
    currentPrice: 240,
    totalValue: 1200,
    gainLoss: 200,
    gainLossPercentage: 20,
  },
  {
    id: "4",
    name: "Amazon.com Inc.",
    symbol: "AMZN",
    shares: 3,
    purchasePrice: 120,
    currentPrice: 180,
    totalValue: 540,
    gainLoss: 180,
    gainLossPercentage: 50,
  },
  {
    id: "5",
    name: "Nvidia Corporation",
    symbol: "NVDA",
    shares: 4,
    purchasePrice: 250,
    currentPrice: 875,
    totalValue: 3500,
    gainLoss: 2500,
    gainLossPercentage: 250,
  },
];

export const generateMockData = (): DashboardData => {
  const totalIncome = mockTransactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = mockTransactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const incomeByCategory = [
    { category: "salary" as const, amount: 5000, percentage: 80, count: 1 },
    { category: "freelance" as const, amount: 800, percentage: 12.8, count: 1 },
    { category: "investment" as const, amount: 450, percentage: 7.2, count: 1 },
  ];

  const expenseByCategory = [
    { category: "food" as const, amount: 430, percentage: 30.7, count: 2 },
    { category: "shopping" as const, amount: 320, percentage: 22.9, count: 1 },
    { category: "utilities" as const, amount: 180, percentage: 12.9, count: 1 },
    { category: "entertainment" as const, amount: 150, percentage: 10.7, count: 1 },
    { category: "transport" as const, amount: 120, percentage: 8.6, count: 1 },
    { category: "healthcare" as const, amount: 200, percentage: 14.3, count: 1 },
  ];

  const portfolioSummary = {
    totalValue: mockInvestments.reduce((sum, inv) => sum + inv.totalValue, 0),
    totalInvested: mockInvestments.reduce(
      (sum, inv) => sum + inv.shares * inv.purchasePrice,
      0
    ),
    totalGainLoss: mockInvestments.reduce((sum, inv) => sum + inv.gainLoss, 0),
    gainLossPercentage: 0,
  };

  portfolioSummary.gainLossPercentage =
    (portfolioSummary.totalGainLoss / portfolioSummary.totalInvested) * 100;

  return {
    transactions: mockTransactions,
    monthlyData: mockMonthlyData,
    incomeByCategory,
    expenseByCategory,
    investments: mockInvestments,
    portfolioSummary,
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
  };
};
