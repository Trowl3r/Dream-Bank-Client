import type * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface AuthCardProps {
  children: React.ReactNode;
  className?: string;
}

export function AuthCard({
  children,
  className,
}: AuthCardProps) {
  return (
    <Card
      className={cn(
        "w-full rounded-2xl border-slate-200 bg-white p-2 shadow-xl shadow-slate-200/50",
        className,
      )}
    >
      <CardContent className="p-6">{children}</CardContent>
    </Card>
  );
}

interface AuthCardHeaderProps {
  title: string;
  subtitle?: string;
}

export function AuthCardHeader({
  title,
  subtitle,
}: AuthCardHeaderProps) {
  return (
    <div className="mb-8 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-600">
        <span className="text-xl font-bold text-white">
          D
        </span>
      </div>
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-2 text-sm text-slate-500">
          {subtitle}
        </p>
      )}
    </div>
  );
}

interface AuthCardFooterProps {
  children: React.ReactNode;
}

export function AuthCardFooter({
  children,
}: AuthCardFooterProps) {
  return (
    <div className="mt-6 text-center text-sm text-slate-500">
      {children}
    </div>
  );
}
