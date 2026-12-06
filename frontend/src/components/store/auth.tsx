import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type User = { name: string; email: string };

type Ctx = {
  user: User | null;
  ready: boolean;
  login: (user: User) => void;
  logout: () => void;
};

const AuthCtx = createContext<Ctx | null>(null);
const KEY = "luxsofa-user";

// shortcut: local-only account, move to a real API session when checkout auth lands
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) setUser(JSON.parse(raw) as User);
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (user) window.localStorage.setItem(KEY, JSON.stringify(user));
    else window.localStorage.removeItem(KEY);
  }, [user, ready]);

  return (
    <AuthCtx.Provider value={{ user, ready, login: setUser, logout: () => setUser(null) }}>
      {children}
    </AuthCtx.Provider>
  );
}

export function useAuth() {
  const c = useContext(AuthCtx);
  if (!c) throw new Error("useAuth outside AuthProvider");
  return c;
}

export const nameFromEmail = (email: string) =>
  email
    .split("@")[0]
    .split(/[._-]+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ") || "Customer";
