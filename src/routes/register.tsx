import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Lock, Shield } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  AuthCard,
  AuthCardFooter,
  AuthCardHeader,
} from "@/components/auth/auth-card";
import RegisterForm from "@/components/auth/register-form";

export const Route = createFileRoute("/register")({
  component: Register,
});

function Register() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50 px-4 py-12">
      {/* Background decoration */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-teal-100/50 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-slate-100 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-2xl">
        {/* Benefits banner */}
        <div className="mb-8 rounded-xl border border-teal-200 bg-teal-50/50 p-4">
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-teal-700">
            <span className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              {t("register.banner-security")}
            </span>
            <span className="flex items-center gap-2">
              <Lock className="h-4 w-4" />
              {t("register.banner-data")}
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" />
              {t("register.banner-licensed")}
            </span>
          </div>
        </div>

        <AuthCard className="p-6 sm:p-8">
          <AuthCardHeader
            title={t("register.title")}
            subtitle={t("register.subtitle")}
          />

          <RegisterForm />            

          <AuthCardFooter>
            {t("register.already-account")}
            <Link
              to="/login"
              className="font-medium text-teal-600 hover:text-teal-700 hover:underline"
            >
              {t("register.sign-in")}
            </Link>
          </AuthCardFooter>
        </AuthCard>

        {/* Security note */}
        <p className="mt-6 text-center text-xs text-slate-400">
          {t("register.protected")}
        </p>
      </div>
    </div>
  );
}
