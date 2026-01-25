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
