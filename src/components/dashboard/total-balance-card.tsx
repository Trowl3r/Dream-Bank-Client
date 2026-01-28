import { ArrowDownRight, ArrowUpRight, TrendingUp } from "lucide-react";
import type { TotalBalanceCardProps } from "@/types";
import { formatCurrency } from "@/utils/currency";

export default function TotalBalanceCard({
  percentageChange,
  currency,
  totalBalance,
}: TotalBalanceCardProps) {
  const isPositive = percentageChange >= 0;

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-teal-600 to-teal-700 p-6 text-white sm:p-8">
      {/* Background decoration */}
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
      <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-white/5" />

      <div className="relative">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 opacity-80" />
          <span className="text-sm font-medium opacity-80">Total Balance</span>
        </div>

        <p className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          {formatCurrency(totalBalance, currency)}
        </p>

        <div className="mt-4 flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
              isPositive
                ? "bg-white/20 text-white"
                : "bg-red-500/20 text-red-100"
            }`}
          >
            {isPositive ? (
              <ArrowUpRight className="h-3 w-3" />
            ) : (
              <ArrowDownRight className="h-3 w-3" />
            )}
            {Math.abs(percentageChange)}%
          </span>
          <span className="text-sm opacity-70">vs last month</span>
        </div>
      </div>
    </div>
  );
}
