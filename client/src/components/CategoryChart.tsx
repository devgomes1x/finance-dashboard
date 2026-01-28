/**
 * Componente CategoryChart
 * Design: Minimalismo Moderno - Gráficos de pizza para distribuição de categorias
 */

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { CategoryStats } from "@/types/finance";
import { formatCurrency, getCategoryLabel } from "@/lib/formatters";

interface CategoryChartProps {
  data: CategoryStats[];
  title: string;
  description: string;
}

const COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

export function CategoryChart({ data, title, description }: CategoryChartProps) {
  const chartData = data.map((item) => ({
    name: getCategoryLabel(item.category),
    value: item.amount,
    percentage: item.percentage,
  }));

  return (
    <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-heading text-foreground">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percentage }) => `${name}: ${percentage.toFixed(1)}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number) => formatCurrency(value)}
            contentStyle={{
              backgroundColor: "var(--card)",
              border: `1px solid var(--border)`,
              borderRadius: "0.5rem",
              padding: "0.75rem",
            }}
            labelStyle={{ color: "var(--foreground)" }}
          />
          <Legend wrapperStyle={{ paddingTop: "1rem" }} />
        </PieChart>
      </ResponsiveContainer>

      <div className="mt-6 space-y-2 border-t border-border pt-4">
        {data.map((item) => (
          <div key={item.category} className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">{getCategoryLabel(item.category)}</span>
            <div className="flex items-center gap-3">
              <span className="font-mono text-foreground">{item.percentage.toFixed(1)}%</span>
              <span className="font-mono font-semibold text-foreground">
                {formatCurrency(item.amount)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
