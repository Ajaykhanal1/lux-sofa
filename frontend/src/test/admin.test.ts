import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  adminSetSession,
  adminSignIn,
  adminSignOut,
  getAdmin,
  getAdminToken,
  isAdmin,
} from "@/lib/admin";
import { adminApi } from "@/lib/adminApi";

describe("admin access", () => {
  beforeEach(() => window.localStorage.clear());

  it("accepts the store admin account only", () => {
    expect(adminSignIn("someone@example.com", "admin@123")).toBe(false);
    expect(adminSignIn("admin@gmail.com", "wrong")).toBe(false);
    expect(isAdmin()).toBe(false);

    expect(adminSignIn("admin@gmail.com", "admin@123")).toBe(true);
    expect(getAdmin()?.email).toBe("admin@gmail.com");
    expect(isAdmin()).toBe(true);
  });

  it("clears the session on sign out", () => {
    adminSignIn("admin@gmail.com", "admin@123");
    adminSignOut();
    expect(getAdmin()).toBeNull();
  });

  it("stores the token returned by the API", () => {
    adminSetSession({ name: "API Admin", email: "boss@example.com" }, "api-token");
    expect(getAdmin()?.name).toBe("API Admin");
    expect(getAdminToken()).toBe("api-token");
  });

  it("clears the session and redirects on unauthorized admin calls", async () => {
    const assign = vi.fn();
    vi.stubGlobal("window", {
      localStorage: window.localStorage,
      location: { pathname: "/admin/dashboard", assign },
    });
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 401,
        json: async () => ({ error: "Unauthorized" }),
      }),
    );
    adminSetSession({ name: "Stale Admin", email: "admin@gmail.com" }, "bad-token");

    await expect(adminApi("/dashboard/stats")).rejects.toThrow("Unauthorized");
    expect(getAdmin()).toBeNull();
    expect(assign).toHaveBeenCalledWith("/admin");

    vi.unstubAllGlobals();
  });
});
