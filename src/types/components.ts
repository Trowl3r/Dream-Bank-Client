export interface LoginFormData {
  email: string;
  password: string;
}


export interface FormErrorAlertProps {
  message?: string | null
  onDismiss?: () => void
  className?: string
}