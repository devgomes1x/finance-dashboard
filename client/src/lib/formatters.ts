/**
 * Utilitários de Formatação para Dados Financeiros
 * Design: Minimalismo Moderno - Tipografia monoespacial para valores
 */

export const formatCurrency = (value: number, locale: string = "pt-BR"): string => {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

export const formatPercentage = (value: number, decimals: number = 1): string => {
  return `${(value).toFixed(decimals)}%`;
};

export const formatDate = (date: Date, locale: string = "pt-BR"): string => {
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
};

export const formatShortDate = (date: Date, locale: string = "pt-BR"): string => {
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
  }).format(date);
};

export const formatMonthYear = (date: Date, locale: string = "pt-BR"): string => {
  return new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
  }).format(date);
};

export const formatNumber = (value: number, decimals: number = 2): string => {
  return value.toFixed(decimals);
};

export const getCategoryLabel = (category: string): string => {
  const labels: Record<string, string> = {
    salary: "Salário",
    freelance: "Freelance",
    investment: "Investimento",
    food: "Alimentação",
    transport: "Transporte",
    utilities: "Utilidades",
    entertainment: "Entretenimento",
    healthcare: "Saúde",
    shopping: "Compras",
    other: "Outro",
  };
  return labels[category] || category;
};

export const getCategoryIcon = (category: string): string => {
  const icons: Record<string, string> = {
    salary: "💼",
    freelance: "💻",
    investment: "📈",
    food: "🍔",
    transport: "🚗",
    utilities: "⚡",
    entertainment: "🎬",
    healthcare: "🏥",
    shopping: "🛍️",
    other: "📌",
  };
  return icons[category] || "📌";
};

export const getGainLossColor = (value: number): string => {
  if (value > 0) return "text-green-600 dark:text-green-400";
  if (value < 0) return "text-red-600 dark:text-red-400";
  return "text-gray-600 dark:text-gray-400";
};

export const getGainLossBgColor = (value: number): string => {
  if (value > 0) return "bg-green-50 dark:bg-green-950";
  if (value < 0) return "bg-red-50 dark:bg-red-950";
  return "bg-gray-50 dark:bg-gray-950";
};
