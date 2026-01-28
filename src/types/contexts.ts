import type { LoginFormData, RegisterFormData, User} from "@/types";

export interface AuthContextValue {
  user: User | null;
  token: string | null;
  loginUser: (data: LoginFormData) => Promise<void>;
  registerUser: (data: RegisterFormData) => Promise<void>;
  logout: () => void;
  loginError: string | null;
  registerError: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}
