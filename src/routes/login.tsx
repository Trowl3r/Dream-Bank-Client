import {
  createFileRoute,
  Link,
} from "@tanstack/react-router";
import {
  AuthCard,
  AuthCardFooter,
  AuthCardHeader,
} from "@/components/auth/auth-card";
import LoginForm from "@/components/auth/login-form";

export const Route = createFileRoute("/login")({
  component: Login,
});

function Login() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-white to-teal-50 px-4 py-12">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-teal-100/50 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-slate-100 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        <AuthCard>
          <AuthCardHeader
            title="Welcome Back"
            subtitle="Sign in to access your accounts and manage your finances"
          />

          <LoginForm />

          <AuthCardFooter>
            Don&apos;t have an account?{" "}
            {/* TODO: Create correct link */}
            <Link
              to="/"
              className="font-medium text-teal-600 hover:text-teal-700 hover:underline"
            >
              Open one today
            </Link>
          </AuthCardFooter>
        </AuthCard>
      </div>
    </div>
  );
}
