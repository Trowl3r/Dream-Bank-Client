import AccountCard from "@/components/dashboard/account-card";
import type { AccountListProps } from "@/types";

export function AccountList({ accounts }: AccountListProps) {
  return (
    <section className="mt-8">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
          Your Accounts
        </h2>
        <button type="button" className="text-sm font-medium text-teal-600 transition-colors hover:text-teal-700">
          View all
        </button>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {accounts.map((account) => (
          <AccountCard
            key={account.id}
            account={account}
          />
        ))}
      </div>
    </section>
  );
}
