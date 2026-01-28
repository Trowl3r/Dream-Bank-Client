import type { ReactElement } from "react";
import type { Account } from "@/types";

export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  dateOfBirth: string;
  telephoneNumber: string,
  idType: "passport" | "nationalId" | "driverLicense";

  idNumber: string;
  streetAddress: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  accountType: "checking" | "savings";
  employmentStatus:
    | "employed"
    | "selfEmployed"
    | "unemployed"
    | "student"
    | "retired";
  annualIncome: string;
  agreeToTerms: boolean;
  agreeToPrivacy: boolean;
}

export interface FormErrorAlertProps {
  message?: string | null;
  onDismiss?: () => void;
  className?: string;
}

export interface TotalBalanceCardProps {
  currency: string;
  totalBalance: number;
  percentageChange: number;
}

export interface DashboardActionProps {
  icon: ReactElement;
  onClick: () => void;
  label: string;
}

export interface AccountCardProps {
  account: Account;
}

export interface AccountListProps {
  accounts: Account[];
}