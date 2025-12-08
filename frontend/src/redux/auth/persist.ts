import type { AuthState } from "./types";

export function loadAuthFromLocalStorage(): AuthState | null {
  try {
    const data = localStorage.getItem("auth");
    if (!data) return null;

    const parsed = JSON.parse(data);

    // Simple shape validation
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "isLoggedIn" in parsed &&
      "user" in parsed
    ) {
      return parsed as AuthState;
    }

    return null;
  } catch {
    return null;
  }
}
