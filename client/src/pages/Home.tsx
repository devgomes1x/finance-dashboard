/**
 * Página Home - Dashboard Financeiro
 * Design: Minimalismo Moderno com Ênfase em Dados
 * Tipografia: Poppins (títulos), Inter (corpo), IBM Plex Mono (dados)
 */

import { useState } from "react";
import { Header } from "@/components/Header";
import { StatCard } from "@/components/StatCard";
import { IncomeExpenseChart } from "@/components/IncomeExpenseChart";
import { CategoryChart } from "@/components/CategoryChart";
import { InvestmentTable } from "@/components/InvestmentTable";
import { TransactionTable } from "@/components/TransactionTable";
import { generateMockData } from "@/lib/mockData";
import { formatCurrency } from "@/lib/formatters";
import { TrendingUp, Wallet, PieChart as PieChartIcon, Activity } from "lucide-react";

export default function Home() {
  const dashboardData = generateMockData();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-8">
        {/* Seção de Resumo - Stats Cards */}
        <div className="mb-8">
          <div className="mb-6">
            <h2 className="text-heading text-foreground">Resumo Financeiro</h2>
            <p className="mt-1 text-sm text-muted-foreground">Visão geral do seu desempenho financeiro</p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label="Saldo Total"
              value={formatCurrency(dashboardData.balance)}
              icon={<Wallet size={20} />}
              className="lg:col-span-1"
            />
            <StatCard
              label="Receita Total"
              value={formatCurrency(dashboardData.totalIncome)}
              icon={<TrendingUp size={20} />}
              trend={{ value: 12.5, isPositive: true }}
              className="lg:col-span-1"
            />
            <StatCard
              label="Despesa Total"
              value={formatCurrency(dashboardData.totalExpense)}
              icon={<Activity size={20} />}
              trend={{ value: 5.2, isPositive: false }}
              className="lg:col-span-1"
            />
            <StatCard
              label="Portfólio"
              value={formatCurrency(dashboardData.portfolioSummary.totalValue)}
              icon={<PieChartIcon size={20} />}
              trend={{
                value: dashboardData.portfolioSummary.gainLossPercentage,
                isPositive: dashboardData.portfolioSummary.gainLossPercentage >= 0,
              }}
              className="lg:col-span-1"
            />
          </div>
        </div>

        {/* Seção de Gráficos */}
        <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <IncomeExpenseChart data={dashboardData.monthlyData} />

          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <div className="mb-6">
              <h3 className="text-heading text-foreground">Saldo Mensal</h3>
              <p className="mt-1 text-sm text-muted-foreground">Evolução do seu saldo ao longo dos meses</p>
            </div>

            <div className="space-y-3">
              {dashboardData.monthlyData.map((month) => (
                <div key={month.month} className="flex items-center justify-between rounded-lg bg-secondary p-3">
                  <span className="font-medium text-foreground">{month.month}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground">
                      {formatCurrency(month.income)} - {formatCurrency(month.expense)}
                    </span>
                    <span
                      className={`font-mono font-semibold ${
                        month.balance >= 0
                          ? "text-green-700 dark:text-green-300"
                          : "text-red-700 dark:text-red-300"
                      }`}
                    >
                      {formatCurrency(month.balance)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Seção de Categorias */}
        <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <CategoryChart
            data={dashboardData.incomeByCategory}
            title="Receitas por Categoria"
            description="Distribuição de suas fontes de renda"
          />
          <CategoryChart
            data={dashboardData.expenseByCategory}
            title="Despesas por Categoria"
            description="Onde seu dinheiro está sendo gasto"
          />
        </div>

        {/* Seção de Investimentos */}
        <div className="mb-8">
          <InvestmentTable
            investments={dashboardData.investments}
            portfolioSummary={dashboardData.portfolioSummary}
          />
        </div>

        {/* Seção de Transações */}
        <div className="mb-8">
          <TransactionTable transactions={dashboardData.transactions} />
        </div>

        {/* Footer */}
        <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground">
          <p>Finance Dashboard © 2024 - Gestão Financeira Inteligente</p>
        </footer>
      </main>
    </div>
  );
}
