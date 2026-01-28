import { Navigate } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Navbar } from "@/components/shared/navbar";
import { Spinner } from "@/components/ui/spinner";
import useAuth from "@/features/auth/use-auth";

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading)
    return (
      <div className="flex items-center gap-6">
        <Spinner className="size-8" />
      </div>
    );

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      {children}
    </div>
  );
}
