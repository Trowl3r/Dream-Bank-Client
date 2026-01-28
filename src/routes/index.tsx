import { createFileRoute } from "@tanstack/react-router";
import { useGetApiAccounts } from "@/api/generated/generated";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { AccountList } from "@/components/dashboard/account-list";
import QuickActions from "@/components/dashboard/quick-actions";
import TotalBalanceCard from "@/components/dashboard/total-balance-card";
import PageSpinner from "@/components/shared/page-spinner";

export const Route = createFileRoute("/")({
  component: () => (
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  ),
});

function Dashboard() {
  const { data, isLoading } = useGetApiAccounts();

  if (isLoading) {
    return <PageSpinner />;
  }

  const { totalBalance, percentageChange, currency, accounts } = data;

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <TotalBalanceCard
        totalBalance={totalBalance}
        percentageChange={percentageChange}
        currency={currency}
      />
      <QuickActions />
      <AccountList accounts={accounts} />
    </main>
  );
}
