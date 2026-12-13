import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { clearUserToken, getUserToken, setUserToken, userApi } from "./api";

export type User = { _id: string; name: string; email: string; mobile: string; address: string };

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  updateUser: (user: User) => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function UserAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(() => !!getUserToken());

  // restore the session on page load
  useEffect(() => {
    if (!getUserToken()) return;
    userApi<{ user: User }>("/api/user/me")
      .then((r) => setUser(r.user))
      .catch(() => clearUserToken())
      .finally(() => setLoading(false));
  }, []);

  // any API call that gets a 401 logs the user out
  useEffect(() => {
    const onUnauthorized = () => setUser(null);
    window.addEventListener("nd-user-unauthorized", onUnauthorized);
    return () => window.removeEventListener("nd-user-unauthorized", onUnauthorized);
  }, []);

  const login = useCallback((token: string, u: User) => {
    setUserToken(token);
    setUser(u);
    setLoading(false);
  }, []);

  const logout = useCallback(() => {
    clearUserToken();
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ user, loading, login, logout, updateUser: setUser }),
    [user, loading, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useUserAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useUserAuth must be used inside <UserAuthProvider>");
  return ctx;
}
