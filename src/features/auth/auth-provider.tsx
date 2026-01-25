import {
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useTranslation } from "react-i18next";
import {
  useGetApiMe,
  usePostApiAuthLogin,
  usePostApiAuthRegister,
} from "@/api/generated/generated";
import type {
  AuthContextValue,
  LoginFormData,
  RegisterFormData,
} from "@/types";
import AuthContext from "./auth-context";

export default function AuthProvider({ children }: { children: ReactNode }) {
  const {t} = useTranslation();
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem("token"),
  );

  const loginMutation = usePostApiAuthLogin({
    mutation: {
      onSuccess: ({ token }) => {
        localStorage.setItem("token", token);
        setToken(token);
      },
    },
  });

  const loginError = loginMutation.isError
    ? t("login.error")
    : null;

  const registerMutation = usePostApiAuthRegister({
    mutation: {
      onSuccess: ({ token }) => {
        localStorage.setItem("token", token);
        setToken(token);
      },
    },
  });

  const registerError = registerMutation.isError
    ? t("register.error")
    : null;

  const meQuery = useGetApiMe({
    query: {
      enabled: !!token,
      retry: false,
    },
  });

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setToken(null);
  }, []);

  // Logout on invalid token
  useEffect(() => {
    if (meQuery.isError) {
      logout();
    }
  }, [meQuery.isError, logout]);

  const loginUser = useCallback(
    async (data: LoginFormData) => {
      await loginMutation.mutateAsync({
        data,
      });
    },
    [loginMutation],
  );

  const registerUser = useCallback(
    async (data: RegisterFormData) => {
      await registerMutation.mutateAsync({
        data,
      });
    },
    [registerMutation],
  );

  const value = useMemo(
    () =>
      ({
        user: meQuery.data?.user ?? null,
        token,
        loginUser,
        registerUser,
        logout,
        loginError,
        registerError,
        isLoading:
          meQuery.isLoading ||
          loginMutation.isPending ||
          registerMutation.isPending,
        isAuthenticated: !!meQuery.data,
      }) as AuthContextValue,
    [
      meQuery.data,
      meQuery.isLoading,
      loginMutation.isPending,
      registerMutation.isPending,
      loginError,
      registerError,
      token,
      loginUser,
      registerUser,
      logout,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
