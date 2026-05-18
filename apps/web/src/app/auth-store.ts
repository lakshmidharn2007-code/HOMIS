import type { Role } from "@hospital/types";

const AUTH_KEY = "hospital-auth";

export interface AuthState {
  accessToken: string;
  role: Role;
  displayName: string;
}

export function readAuthState(): AuthState | null {
  const raw = window.localStorage.getItem(AUTH_KEY);
  return raw ? (JSON.parse(raw) as AuthState) : null;
}

export function writeAuthState(value: AuthState): void {
  window.localStorage.setItem(AUTH_KEY, JSON.stringify(value));
}

export function clearAuthState(): void {
  window.localStorage.removeItem(AUTH_KEY);
}

