/**
 * Componente TransactionTable
 * Design: Minimalismo Moderno - Transações com categorização visual
 */

import { Transaction } from "@/types/finance";
import { formatCurrency, formatDate, getCategoryLabel, getCategoryIcon } from "@/lib/formatters";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface TransactionTableProps {
  transactions: Transaction[];
}

export function TransactionTable({ transactions }: TransactionTableProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTransactions = transactions.filter(
    (t) =>
      t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      getCategoryLabel(t.category).toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedTransactions = [...filteredTransactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-heading text-foreground">Transações Recentes</h3>
        <p className="mt-1 text-sm text-muted-foreground">Histórico de todas as suas transações</p>
      </div>

      <div className="mb-4">
        <Input
          placeholder="Buscar por descrição ou categoria..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="px-4 py-3 text-left font-semibold text-muted-foreground">Data</th>
              <th className="px-4 py-3 text-left font-semibold text-muted-foreground">Descrição</th>
              <th className="px-4 py-3 text-left font-semibold text-muted-foreground">Categoria</th>
              <th className="px-4 py-3 text-right font-semibold text-muted-foreground">Valor</th>
            </tr>
          </thead>
          <tbody>
            {sortedTransactions.map((transaction) => (
              <tr key={transaction.id} className="border-b border-border hover:bg-secondary/50 transition-colors">
                <td className="px-4 py-3 text-muted-foreground">{formatDate(transaction.date)}</td>
                <td className="px-4 py-3">
                  <p className="font-medium text-foreground">{transaction.description}</p>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{getCategoryIcon(transaction.category)}</span>
                    <span className="text-muted-foreground">{getCategoryLabel(transaction.category)}</span>
                  </div>
                </td>
                <td
                  className={`px-4 py-3 text-right font-mono font-semibold ${
                    transaction.type === "income"
                      ? "text-green-700 dark:text-green-300"
                      : "text-red-700 dark:text-red-300"
                  }`}
                >
                  {transaction.type === "income" ? "+" : "-"}
                  {formatCurrency(transaction.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {sortedTransactions.length === 0 && (
        <div className="py-8 text-center">
          <p className="text-muted-foreground">Nenhuma transação encontrada</p>
        </div>
      )}
    </div>
  );
}
