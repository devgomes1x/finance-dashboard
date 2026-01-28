/**
 * Componente InvestmentTable
 * Design: Minimalismo Moderno - Tabelas com tipografia clara e dados em monoespacial
 */

import { Investment, PortfolioSummary } from "@/types/finance";
import { formatCurrency, formatPercentage } from "@/lib/formatters";
import { TrendingUp, TrendingDown } from "lucide-react";

interface InvestmentTableProps {
  investments: Investment[];
  portfolioSummary: PortfolioSummary;
}

export function InvestmentTable({ investments, portfolioSummary }: InvestmentTableProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-heading text-foreground">Portfólio de Investimentos</h3>
        <p className="mt-1 text-sm text-muted-foreground">Acompanhe seus investimentos em tempo real</p>
      </div>

      <div className="mb-6 grid grid-cols-3 gap-4">
        <div className="rounded-lg bg-secondary p-4">
          <p className="text-xs font-medium text-muted-foreground">Valor Total</p>
          <p className="mt-2 font-mono text-lg font-semibold text-foreground">
            {formatCurrency(portfolioSummary.totalValue)}
          </p>
        </div>
        <div className="rounded-lg bg-secondary p-4">
          <p className="text-xs font-medium text-muted-foreground">Investido</p>
          <p className="mt-2 font-mono text-lg font-semibold text-foreground">
            {formatCurrency(portfolioSummary.totalInvested)}
          </p>
        </div>
        <div
          className={`rounded-lg p-4 ${
            portfolioSummary.totalGainLoss >= 0
              ? "bg-green-50 dark:bg-green-950"
              : "bg-red-50 dark:bg-red-950"
          }`}
        >
          <p className="text-xs font-medium text-muted-foreground">Ganho/Perda</p>
          <p
            className={`mt-2 font-mono text-lg font-semibold ${
              portfolioSummary.totalGainLoss >= 0
                ? "text-green-700 dark:text-green-300"
                : "text-red-700 dark:text-red-300"
            }`}
          >
            {formatCurrency(portfolioSummary.totalGainLoss)}
          </p>
          <p
            className={`text-xs font-medium ${
              portfolioSummary.totalGainLoss >= 0
                ? "text-green-600 dark:text-green-400"
                : "text-red-600 dark:text-red-400"
            }`}
          >
            {formatPercentage(portfolioSummary.gainLossPercentage)}
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="px-4 py-3 text-left font-semibold text-muted-foreground">Ativo</th>
              <th className="px-4 py-3 text-right font-semibold text-muted-foreground">Ações</th>
              <th className="px-4 py-3 text-right font-semibold text-muted-foreground">Preço Atual</th>
              <th className="px-4 py-3 text-right font-semibold text-muted-foreground">Valor Total</th>
              <th className="px-4 py-3 text-right font-semibold text-muted-foreground">Ganho/Perda</th>
            </tr>
          </thead>
          <tbody>
            {investments.map((investment) => (
              <tr key={investment.id} className="border-b border-border hover:bg-secondary/50 transition-colors">
                <td className="px-4 py-3">
                  <div>
                    <p className="font-medium text-foreground">{investment.symbol}</p>
                    <p className="text-xs text-muted-foreground">{investment.name}</p>
                  </div>
                </td>
                <td className="px-4 py-3 text-right font-mono text-foreground">
                  {investment.shares}
                </td>
                <td className="px-4 py-3 text-right font-mono text-foreground">
                  {formatCurrency(investment.currentPrice)}
                </td>
                <td className="px-4 py-3 text-right font-mono font-semibold text-foreground">
                  {formatCurrency(investment.totalValue)}
                </td>
                <td
                  className={`px-4 py-3 text-right font-mono font-semibold flex items-center justify-end gap-2 ${
                    investment.gainLoss >= 0
                      ? "text-green-700 dark:text-green-300"
                      : "text-red-700 dark:text-red-300"
                  }`}
                >
                  {investment.gainLoss >= 0 ? (
                    <TrendingUp size={16} />
                  ) : (
                    <TrendingDown size={16} />
                  )}
                  <span>
                    {formatCurrency(investment.gainLoss)} ({formatPercentage(investment.gainLossPercentage)})
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
