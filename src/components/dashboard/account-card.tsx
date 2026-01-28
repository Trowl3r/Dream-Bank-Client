import { CreditCard, LineChart, PiggyBank, Wallet } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { AccountCardProps } from "@/types";
import { formatCurrency } from "@/utils/currency";

const accountIcons = {
  checking: Wallet,
  savings: PiggyBank,
  credit: CreditCard,
  investment: LineChart,
};

const accountColors = {
  checking: "bg-blue-50 text-blue-600",
  savings: "bg-emerald-50 text-emerald-600",
  credit: "bg-amber-50 text-amber-600",
  investment: "bg-indigo-50 text-indigo-600",
};

export default function AccountCard({ account }: AccountCardProps) {
  const Icon = accountIcons[account.type];
  const colorClass = accountColors[account.type];

  return (
    <Card className="group cursor-pointer border-slate-200 bg-white p-5 transition-all hover:border-teal-200 hover:shadow-md">
      <button
        type="button"
        onClick={() => console.log("Hello World")}
        className="w-full text-left cursor-pointer"
      >
        <div className="flex items-start justify-between">
          <div className={`rounded-xl p-3 ${colorClass}`}>
            <Icon className="h-5 w-5" />
          </div>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium capitalize text-slate-500">
            {account.type}
          </span>
        </div>

        <div className="mt-4">
          <h3 className="text-sm font-medium text-slate-500">{account.name}</h3>
          <p className="mt-1 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
            {formatCurrency(account.balance, account.currency)}
          </p>
        </div>

        {account.lastUpdated && (
          <p className="mt-3 text-xs text-slate-400">
            Updated {account.lastUpdated}
          </p>
        )}

        <div className="mt-4 flex items-center text-sm font-medium text-teal-600 opacity-0 transition-opacity group-hover:opacity-100">
          View details
          <svg
            className="ml-1 h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <title>Test</title>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
      </button>
    </Card>
  );
}
