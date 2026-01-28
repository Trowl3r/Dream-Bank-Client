import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Eye, EyeClosed, Lock, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { z } from "zod";
import { FormCheckbox } from "@/components/shared/form-checkbox";
import { FormErrorAlert } from "@/components/shared/form-error-alert";
import { TealButton } from "@/components/shared/teal-button";
import { FormInput } from "@/components/ui/form-input";
import useAuth from "@/features/auth/use-auth";
import type { LoginFormData } from "@/types";

export default function LoginForm() {
  const { loginUser, isLoading, token, loginError } = useAuth();
  const [passwordVisible, setPasswordVisible] = useState<boolean>(false);

  const navigate = useNavigate();
  const { t } = useTranslation();

  function togglePasswordVisible() {
    setPasswordVisible(!passwordVisible);
  }

  useEffect(() => {
    if (token) navigate({ to: "/" });
  }, [token, navigate]);

  const loginSchema = z.object({
    email: z.email(t("default.email-invalid")),
    password: z.string().min(5, t("login.password-short")),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit: SubmitHandler<LoginFormData> = async (
    data: LoginFormData,
  ) => {
    await loginUser(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <FormErrorAlert message={loginError} />
      <div className="relative">
        <FormInput
          id={`email`}
          type="email"
          label={t("default.email")}
          placeholder="you@example.com"
          {...register("email")}
          error={errors?.email?.message}
          className="pl-10"
        />
        <Mail className="pointer-events-none absolute left-3 top-[38px] h-4 w-4 text-slate-400" />
      </div>

      <div className="relative">
        <FormInput
          id={"password"}
          type={passwordVisible ? "text" : "password"}
          label={t("default.password")}
          placeholder={t("login.password-placeholder")}
          {...register("password")}
          error={errors?.password?.message}
          className="pl-10"
        />
        <Lock className="pointer-events-none absolute left-3 top-[38px] h-4 w-4 text-slate-400" />
        {passwordVisible ? (
          <Eye
            className="cursor-pointer absolute right-3 top-[38px] h-4 w-4 text-slate-400"
            onClick={togglePasswordVisible}
          />
        ) : (
          <EyeClosed
            className="cursor-pointer absolute right-3 top-[38px] h-4 w-4 text-slate-400"
            onClick={togglePasswordVisible}
          />
        )}
      </div>

      <div className="flex items-center justify-between">
        <FormCheckbox id={"remember"} label={t("login.remember-me")} />
        <button
          type="button"
          onClick={() => console.log("TODO: On forgott password")}
          className="text-sm font-medium text-teal-600 hover:text-teal-700 hover:underline cursor-pointer"
        >
          {t("login.forgot-password")}
        </button>
      </div>

      <TealButton type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            {t("login.loading")}
          </span>
        ) : (
          <span className="flex items-center gap-2">
            {t("login.submit")}
            <ArrowRight className="h-4 w-4" />
          </span>
        )}
      </TealButton>
    </form>
  );
}
