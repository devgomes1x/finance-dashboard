/**
 * Componente IncomeExpenseChart
 * Design: Minimalismo Moderno - Gráficos como protagonista, dados em primeiro plano
 */

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { MonthlyData } from "@/types/finance";
import { formatCurrency } from "@/lib/formatters";

interface IncomeExpenseChartProps {
  data: MonthlyData[];
}

export function IncomeExpenseChart({ data }: IncomeExpenseChartProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-heading text-foreground">Receitas vs Despesas</h3>
        <p className="mt-1 text-sm text-muted-foreground">Comparação mensal de receitas e despesas</p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis
            dataKey="month"
            stroke="var(--muted-foreground)"
            style={{ fontSize: "0.875rem" }}
          />
          <YAxis
            stroke="var(--muted-foreground)"
            style={{ fontSize: "0.875rem" }}
            tickFormatter={(value) => `R$ ${(value / 1000).toFixed(0)}k`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--card)",
              border: `1px solid var(--border)`,
              borderRadius: "0.5rem",
              padding: "0.75rem",
            }}
            formatter={(value: number) => formatCurrency(value)}
            labelStyle={{ color: "var(--foreground)" }}
          />
          <Legend
            wrapperStyle={{ paddingTop: "1rem" }}
            iconType="square"
          />
          <Bar
            dataKey="income"
            fill="var(--chart-1)"
            name="Receita"
            radius={[4, 4, 0, 0]}
          />
          <Bar
            dataKey="expense"
            fill="var(--chart-3)"
            name="Despesa"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
