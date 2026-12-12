export type AdminSession = { id?: string; name: string; email: string; role?: string };

const KEY = "sofaone-admin";
const TOKEN_KEY = "sofaone-admin-token";
const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "admin@123";

// shortcut: hardcoded admin login for the local demo, move to backend auth before deploying
export const ADMIN_TOKEN = "sofaone-admin-demo-token";

export function adminSetSession(admin: AdminSession, token = ADMIN_TOKEN) {
  window.localStorage.setItem(KEY, JSON.stringify(admin));
  window.localStorage.setItem(TOKEN_KEY, token);
}

export function adminSignIn(email: string, password: string) {
  if (email.trim().toLowerCase() !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) return false;
  adminSetSession({ name: "Store Admin", email: ADMIN_EMAIL });
  return true;
}

export function getAdminToken() {
  return typeof window === "undefined" ? "" : window.localStorage.getItem(TOKEN_KEY) || "";
}

export function adminSignOut() {
  window.localStorage.removeItem(KEY);
  window.localStorage.removeItem(TOKEN_KEY);
}

export function getAdmin(): AdminSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as AdminSession) : null;
  } catch {
    return null;
  }
}

export function isAdmin() {
  return !!getAdmin();
}
