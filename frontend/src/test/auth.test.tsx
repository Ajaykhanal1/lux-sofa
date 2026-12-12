import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AuthProvider, useAuth } from "@/components/store/auth";

function Probe() {
  const { user, login, logout } = useAuth();
  return (
    <div>
      <span>{user ? user.email : "guest"}</span>
      <button onClick={() => login({ name: "Ram", email: "ram@example.com" })}>in</button>
      <button onClick={logout}>out</button>
    </div>
  );
}

describe("AuthProvider", () => {
  it("persists the signed in user and clears it on sign out", async () => {
    window.localStorage.clear();

    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>,
    );

    fireEvent.click(screen.getByText("in"));
    expect(screen.getByText("ram@example.com")).toBeInTheDocument();
    await waitFor(() =>
      expect(JSON.parse(window.localStorage.getItem("sofaone-user") || "null")).toEqual({
        name: "Ram",
        email: "ram@example.com",
      }),
    );

    fireEvent.click(screen.getByText("out"));
    expect(screen.getByText("guest")).toBeInTheDocument();
    await waitFor(() => expect(window.localStorage.getItem("sofaone-user")).toBeNull());
  });
});
