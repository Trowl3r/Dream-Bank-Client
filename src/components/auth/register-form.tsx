import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Briefcase,
  Building,
  Calendar,
  CreditCard,
  Eye,
  EyeClosed,
  Lock,
  Mail,
  MapPin,
  Phone,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  Controller,
  type SubmitHandler,
  useForm,
  useWatch,
} from "react-hook-form";
import { useTranslation } from "react-i18next";
import { z } from "zod";
import { PasswordStrength } from "@/components/auth/password-strength";
import { FormCheckbox } from "@/components/shared/form-checkbox";
import { FormErrorAlert } from "@/components/shared/form-error-alert";
import { FormSelect } from "@/components/shared/form-select";
import { SectionDivider } from "@/components/shared/section-divider";
import { TealButton } from "@/components/shared/teal-button";
import { FormInput } from "@/components/ui/form-input";
import useAuth from "@/features/auth/use-auth";
import type { RegisterFormData } from "@/types";

export default function RegisterForm() {
  const { t } = useTranslation();
  const { isLoading, registerUser, token, registerError } = useAuth();
  const navigate = useNavigate();

  const [passwordVisible, setPasswordVisible] = useState<boolean>(false);
  const [passwordConfirmVisible, setPasswordConfirmVisible] =
    useState<boolean>(false);

  useEffect(() => {
    if (token) navigate({ to: "/" });
  }, [token, navigate]);

  function togglePasswordVisible() {
    setPasswordVisible(!passwordVisible);
  }

  function togglePasswordConfirmVisible() {
    setPasswordConfirmVisible(!passwordConfirmVisible);
  }

  const registrationSchema = z
    .object({
      firstName: z.string().min(1, t("register.first-name-required")).max(50),
      lastName: z.string().min(1, t("register.first-name-required")).max(50),
      email: z.email(t("default.email-invalid")),
      password: z.string().min(5, t("default.password-short")),
      confirmPassword: z.string(),
      telephoneNumber: z.e164(t("register.telephone-invalid")),
      dateOfBirth: z.string().refine(
        (date) => {
          const dob = new Date(date);
          const age = new Date().getFullYear() - dob.getFullYear();
          return age >= 18;
        },
        { message: t("register.adult-required") },
      ),
      idType: z.enum(["passport", "nationalId", "driverLicense"], t("register.id-type-required")),
      idNumber: z.string().min(4, t("register.id-required")),
      streetAddress: z.string().min(5, t("register.street-required")),
      city: z.string().min(2, t("register.city-required")),

      state: z.string().min(2, t("register.state-required")),
      zipCode: z.string().min(3, t("register.zip-required")),

      country: z.string(t("register.country-required")).min(2),
      accountType: z.enum(["checking", "savings"], t("register.account-type-required")),

      employmentStatus: z.enum([
        "employed",
        "selfEmployed",
        "unemployed",
        "student",
        "retired",
      ], t("register.employment-state")),

      annualIncome: z
        .string()
        .refine((val) => !Number.isNaN(val) && Number(val) >= 0, {
          message: t("register.annual-income-valid"),
        }),

      agreeToTerms: z.boolean().refine((val) => val === true, {
        message: t("register.agree-terms"),
      }),

      agreeToPrivacy: z.boolean().refine((val) => val === true, {
        message: t("register.agree-policy"),
      }),
    })
    .refine((data) => data.password === data.confirmPassword, {
      path: ["confirmPassword"],
      message: t("register.password-not-match"),
    });

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registrationSchema),
  });

  const password = useWatch({
    control,
    name: "password",
    defaultValue: "",
  });

  const onSubmit: SubmitHandler<RegisterFormData> = async (data) => {
    await registerUser(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <FormErrorAlert message={registerError} />
      <SectionDivider label="Personal Information" />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="relative">
          <FormInput
            id={`firstName`}
            label={t("register.first-name")}
            placeholder="John"
            {...register("firstName")}
            error={errors?.firstName?.message}
            className="pl-10"
          />
          <User className="pointer-events-none absolute left-3 top-[38px] h-4 w-4 text-slate-400" />
        </div>

        <div className="relative">
          <FormInput
            id={`lastName`}
            label={t("register.last-name")}
            placeholder="Doe"
            {...register("lastName")}
            error={errors?.lastName?.message}
            className="pl-10"
          />
          <User className="pointer-events-none absolute left-3 top-[38px] h-4 w-4 text-slate-400" />
        </div>
      </div>

      <div className="relative">
        <FormInput
          id={`email`}
          type="email"
          label={t("default.email")}
          placeholder="john.doe@example.com"
          {...register("email")}
          error={errors?.email?.message}
          className="pl-10"
        />
        <Mail className="pointer-events-none absolute left-3 top-[38px] h-4 w-4 text-slate-400" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="relative">
          <FormInput
            id={`phone`}
            type="tel"
            label={t("register.phone-number")}
            placeholder="+1 (555) 123-4567"
            {...register("telephoneNumber")}
            error={errors?.telephoneNumber?.message}
            className="pl-10"
          />
          <Phone className="pointer-events-none absolute left-3 top-[38px] h-4 w-4 text-slate-400" />
        </div>

        <div className="relative">
          <FormInput
            id={`dateOfBirth`}
            type="date"
            label={t("register.date-of-birth")}
            {...register("dateOfBirth")}
            error={errors?.dateOfBirth?.message}
            className="pl-10"
          />
          <Calendar className="pointer-events-none absolute left-3 top-[38px] h-4 w-4 text-slate-400" />
        </div>
      </div>
      <SectionDivider label="Security" />
      <div className="relative">
        <FormInput
          id={`password`}
          type={passwordVisible ? "text" : "password"}
          label={t("default.password")}
          placeholder="Create a strong password"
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
        <PasswordStrength password={password} />
      </div>

      <div className="relative">
        <FormInput
          id={`confirmPassword`}
          type={passwordConfirmVisible ? "text" : "password"}
          label={t("register.confirm-password")}
          placeholder="Re-enter your password"
          {...register("confirmPassword")}
          error={errors?.confirmPassword?.message}
          className="pl-10"
        />
        <Lock className="pointer-events-none absolute left-3 top-[38px] h-4 w-4 text-slate-400" />
        {passwordConfirmVisible ? (
          <Eye
            className="cursor-pointer absolute right-3 top-[38px] h-4 w-4 text-slate-400"
            onClick={togglePasswordConfirmVisible}
          />
        ) : (
          <EyeClosed
            className="cursor-pointer absolute right-3 top-[38px] h-4 w-4 text-slate-400"
            onClick={togglePasswordConfirmVisible}
          />
        )}
      </div>

      <SectionDivider label="Identity Verification" />

      <div className="grid gap-4 sm:grid-cols-2">
        <Controller
          name="idType"
          control={control}
          render={({ field }) => (
            <FormSelect
              id={`idType`}
              label={t("register.id-type")}
              error={errors?.idType?.message}
              onChange={(e) => field.onChange(e.target.value)}
              options={[
                { value: "passport", label: "Passport" },
                { value: "driverLicense", label: "Driver's License" },
                { value: "nationalId", label: "National ID" },
              ]}
            />
          )}
        />

        <div className="relative">
          <FormInput
            id={`idNumber`}
            label={t("register.id-number")}
            placeholder="Enter ID number"
            {...register("idNumber")}
            error={errors?.idNumber?.message}
            className="pl-10"
          />
          <CreditCard className="pointer-events-none absolute left-3 top-[38px] h-4 w-4 text-slate-400" />
        </div>
      </div>

      <SectionDivider label="Address" />

      <div className="relative">
        <FormInput
          id={`streetAddress`}
          label={t("register.street")}
          placeholder="123 Main Street, Apt 4B"
          {...register("streetAddress")}
          error={errors?.streetAddress?.message}
          className="pl-10"
        />
        <MapPin className="pointer-events-none absolute left-3 top-[38px] h-4 w-4 text-slate-400" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="relative">
          <FormInput
            id={`city`}
            label={t("register.city")}
            placeholder="New York"
            {...register("city")}
            error={errors?.city?.message}
            className="pl-10"
          />
          <Building className="pointer-events-none absolute left-3 top-[38px] h-4 w-4 text-slate-400" />
        </div>

        <FormInput
          id={`state`}
          label={t("register.state")}
          placeholder="NY"
          {...register("state")}
          error={errors?.state?.message}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormInput
          id={`zipCode`}
          label={t("register.zip")}
          placeholder="10001"
          {...register("zipCode")}
          error={errors?.zipCode?.message}
        />

        <Controller
          name="country"
          control={control}
          render={({ field }) => (
            <FormSelect
              id={`country`}
              label={t("register.country")}
              onChange={(e) => field.onChange(e.target.value)}
              error={errors?.country?.message}
              options={[
                { value: "US", label: "United States" },
                { value: "CA", label: "Canada" },
                { value: "GB", label: "United Kingdom" },
                { value: "DE", label: "Germany" },
                { value: "FR", label: "France" },
              ]}
            />
          )}
        />
      </div>

      <SectionDivider label="Account Preferences" />

      <div className="grid gap-4 sm:grid-cols-2">
        <Controller
          name="accountType"
          control={control}
          render={({ field }) => (
            <FormSelect
              id={`accountType`}
              label={t("register.account-type")}
              onChange={(e) => field.onChange(e.target.value)}
              error={errors?.accountType?.message}
              options={[
                { value: "checking", label: "Checking Account" },
                { value: "savings", label: "Savings Account" },
              ]}
            />
          )}
        />

        <Controller
          name="employmentStatus"
          control={control}
          render={({ field }) => (
            <FormSelect
              id={`employmentStatus`}
              label={t("register.employment-status")}
              onChange={(e) => field.onChange(e.target.value)}
              error={errors?.employmentStatus?.message}
              options={[
                { value: "employed", label: "Employed" },
                { value: "selfEmployed", label: "Self-Employed" },
                { value: "unemployed", label: "Unemployed" },
                { value: "retired", label: "Retired" },
                { value: "student", label: "Student" },
              ]}
            />
          )}
        />
      </div>

      <div className="relative">
        <FormInput
          id={`annualIncome`}
          label={t("register.annual-income")}
          placeholder="$50,000"
          {...register("annualIncome")}
          error={errors?.annualIncome?.message}
          className="pl-10"
        />
        <Briefcase className="pointer-events-none absolute left-3 top-[38px] h-4 w-4 text-slate-400" />
      </div>

      <SectionDivider label="Terms & Conditions" />

      <div className="space-y-3 rounded-lg bg-slate-50 p-4">
        <Controller
          name="agreeToTerms"
          control={control}
          render={({ field }) => (
            <FormCheckbox
              id={`agreeToTerms`}
              onChange={(e) => field.onChange(e.target.checked)}
              label={
                <>
                  {t("register.agree")}
                  <Link
                    to="/"
                    className="font-medium text-teal-600 hover:underline"
                  >
                    {t("register.terms")}
                  </Link>
                  {t("default.and")}
                  <Link
                    to="/"
                    className="font-medium text-teal-600 hover:underline"
                  >
                    {t("register.account-agreement")}
                  </Link>
                </>
              }
              error={errors?.agreeToTerms?.message}
            />
          )}
        />

        <Controller
          name="agreeToPrivacy"
          control={control}
          render={({ field }) => (
            <FormCheckbox
              id={`agreeToPrivacy`}
              onChange={(e) => field.onChange(e.target.checked)}
              label={
                <>
                  {t("register.acknowledge ")}
                  <Link
                    to="/"
                    className="font-medium text-teal-600 hover:underline"
                  >
                  {t("register.privacy-policy")}
                  </Link>
                  {t("register.consent")}
                </>
              }
              error={errors?.agreeToPrivacy?.message}
            />
          )}
        />
      </div>

      <TealButton type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            {t("register.creating")}
          </span>
        ) : (
          <span className="flex items-center gap-2">
            {t("register.submit")}
            <ArrowRight className="h-4 w-4" />
          </span>
        )}
      </TealButton>
    </form>
  );
}
