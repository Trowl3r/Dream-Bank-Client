import {
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useGetApiMe, usePostApiAuthLogin } from "@/api/generated/generated";
import type { AuthContextValue } from "@/types";
import AuthContext from "./auth-context";

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem("token"),
  );
  const [loginError, setLoginError] = useState<string | null>(null);

  const loginMutation = usePostApiAuthLogin({
    mutation: {
      onSuccess: ({ token }) => {
        localStorage.setItem("token", token);
        setToken(token);
      },
      onError: () => {
        setLoginError("E-Mail and Password don't match an existing user");
      },
    },
  });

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

  const login = useCallback(
    async (email: string, password: string) => {
      await loginMutation.mutateAsync({
        data: { email, password },
      });
    },
    [loginMutation],
  );

  const value = useMemo(
    () =>
      ({
        user: meQuery.data?.user ?? null,
        token,
        login,
        logout,
        loginError,
        isLoading: meQuery.isLoading || loginMutation.isPending,
        isAuthenticated: !!meQuery.data,
      }) as AuthContextValue,
    [
      meQuery.data,
      meQuery.isLoading,
      loginMutation.isPending,
      loginError,
      token,
      login,
      logout,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
