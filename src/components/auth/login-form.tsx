import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Lock, Mail } from "lucide-react";
import { useEffect } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { FormErrorAlert } from "@/components/shared/form-error-alert";
import { TealButton } from "@/components/shared/teal-button";
import { FormCheckbox } from "@/components/ui/form-checkbox";
import { FormInput } from "@/components/ui/form-input";
import useAuth from "@/features/auth/use-auth";
import type { LoginFormData } from "@/types";

export default function LoginForm() {
  const { login, isLoading, token, loginError } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (token) navigate({ to: "/secret-content" });
  }, [token, navigate]);

  const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(5, "Password must be atleast 5 characters"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit: SubmitHandler<LoginFormData> = async ({
    email,
    password,
  }) => {
    await login(email, password);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <FormErrorAlert message={loginError} />
      <div className="relative">
        <FormInput
          id={`email`}
          type="email"
          label="Email Address"
          placeholder="you@example.com"
          {...register("email")}
          error={errors?.email?.message}
          className="pl-10"
        />
        <Mail className="pointer-events-none absolute left-3 top-[34px] h-4 w-4 text-slate-400" />
      </div>

      <div className="relative">
        <FormInput
          id={"password"}
          type="password"
          label="Password"
          placeholder="Enter your password"
          {...register("password")}
          error={errors?.password?.message}
          className="pl-10"
        />
        <Lock className="pointer-events-none absolute left-3 top-[34px] h-4 w-4 text-slate-400" />
      </div>

      <div className="flex items-center justify-between">
        <FormCheckbox id={"remember"} label="Remember me" />
        <button
          type="button"
          onClick={() => console.log("TODO: On forgott password")}
          className="text-sm font-medium text-teal-600 hover:text-teal-700 hover:underline cursor-pointer"
        >
          Forgot password?
        </button>
      </div>

      {/* TODO: Implement is Loading */}
      <TealButton type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            Signing in...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            Sign In
            <ArrowRight className="h-4 w-4" />
          </span>
        )}
      </TealButton>
    </form>
  );
}
