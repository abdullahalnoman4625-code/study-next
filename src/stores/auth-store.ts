"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: "STUDENT" | "CONSULTANT" | "ADMIN";
  phone?: string;
  avatarUrl?: string;
  token: string;
}

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (user: AuthUser) => void;
  logout: () => void;
  updateUser: (updates: Partial<AuthUser>) => void;
  getToken: () => string | null;
}

// Helper: extract just the JWT token string from localStorage (since zustand persists
// the full state, but API consumers need just the token)
function readTokenFromStorage(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem("snm-auth");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.state?.user?.token || null;
  } catch {
    return null;
  }
}

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      login: (user) => {
        // also store the bare token for easy API access
        if (typeof window !== "undefined") {
          localStorage.setItem("snm-token", user.token);
        }
        set({ user, isAuthenticated: true });
      },
      logout: () => {
        if (typeof window !== "undefined") {
          localStorage.removeItem("snm-token");
        }
        set({ user: null, isAuthenticated: false });
      },
      updateUser: (updates) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null,
        })),
      getToken: () => {
        const user = get().user;
        if (user?.token) return user.token;
        return readTokenFromStorage();
      },
    }),
    { name: "snm-auth" }
  )
);
