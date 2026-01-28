/**
 * Componente StatCard
 * Design: Minimalismo Moderno - Cards com sombras mínimas e tipografia clara
 */

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
  valueClassName?: string;
}

export function StatCard({
  label,
  value,
  icon,
  trend,
  className,
  valueClassName,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-lg border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:border-accent/30",
        className
      )}
    >
      <div className="flex items-start justify-between">
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
        {icon && <div className="text-lg text-accent">{icon}</div>}
      </div>

      <div className="flex items-end justify-between gap-2">
        <div className="font-mono text-2xl font-semibold tracking-tight text-foreground">
          <span className={valueClassName}>{value}</span>
        </div>

        {trend && (
          <div
            className={cn(
              "flex items-center gap-1 rounded px-2 py-1 text-xs font-medium",
              trend.isPositive
                ? "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300"
                : "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300"
            )}
          >
            <span>{trend.isPositive ? "↑" : "↓"}</span>
            <span>{Math.abs(trend.value).toFixed(1)}%</span>
          </div>
        )}
      </div>
    </div>
  );
}
