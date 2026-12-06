import { adminSignOut, getAdminToken } from "./admin";

export async function adminApi<T>(path: string, init: RequestInit = {}): Promise<T> {
  const url = `/api-proxy/admin${path}`;
  const method = (init.method || "GET").toUpperCase();
  const isForm = typeof FormData !== "undefined" && init.body instanceof FormData;
  let res: Response;
  try {
    res = await fetch(url, {
      ...init,
      headers: {
        ...(isForm ? {} : { "Content-Type": "application/json" }),
        Authorization: `Bearer ${getAdminToken()}`,
        ...init.headers,
      },
    });
  } catch (error) {
    console.error(`Admin API request failed: ${method} ${url}`, error);
    throw new Error(
      `Cannot reach the admin API through the Next.js server. Check that both Next.js and Laravel are running.`,
    );
  }
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && typeof window !== "undefined") {
    adminSignOut();
    if (window.location.pathname !== "/admin") window.location.assign("/admin");
  }
  if (!res.ok) {
    const validation =
      data.errors && typeof data.errors === "object"
        ? Object.values(data.errors as Record<string, string[]>)
            .flat()
            .join(" ")
        : "";
    const message =
      validation ||
      data.message ||
      data.error ||
      `${method} /api/admin${path} failed (${res.status})`;
    if (res.status === 413) throw new Error("File is too large for the server upload limit.");
    if (res.status >= 500) throw new Error(`Backend server error: ${message}`);
    throw new Error(message);
  }
  return data as T;
}

export function rowKey(row: Record<string, unknown>) {
  return String(row.id ?? row.number ?? row.slug ?? row.email);
}
