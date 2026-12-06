// ─────────────────────────────────────────────────────────────────────────────
// store/authStore.ts — Global authentication state with Zustand
//
// "State management" solves the problem of: "how do different React components
// share the same data without passing it through props 10 levels deep?"
//
// Zustand is a simple, lightweight solution.
// You define a "store" (a shared data container) and any component can
// read from or write to it directly.
//
// Usage in any component:
//   const { user, login, logout } = useAuthStore();
// ─────────────────────────────────────────────────────────────────────────────

import { create } from "zustand";
import { persist } from "zustand/middleware"; // saves state to localStorage
import { User } from "@/types";
import { api } from "@/lib/api";

// Define the shape of our auth store
interface AuthState {
  user: User | null;       // null = not logged in
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  // Actions — functions that modify state
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  loadUser: () => Promise<void>;
  updateUser: (updates: Partial<User>) => void;
}

// "create" makes the store. "persist" wraps it to save to localStorage.
export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      // ── Initial State ───────────────────────────────────────────────────
      user: null,
      token: null,
      isLoading: false,
      isAuthenticated: false,

      // ── Login ────────────────────────────────────────────────────────────
      login: async (email, password) => {
        set({ isLoading: true });
        try {
          const response = await api.auth.login({ email, password });
          const { user, token } = response.data;

          // Save token for axios interceptor to use
          localStorage.setItem("techtonics_token", token);

          set({
            user,
            token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({ isLoading: false });
          throw error; // re-throw so the login form can show the error
        }
      },

      // ── Register ─────────────────────────────────────────────────────────
      register: async (name, email, password) => {
        set({ isLoading: true });
        try {
          const response = await api.auth.register({ name, email, password });
          const { user, token } = response.data;

          localStorage.setItem("techtonics_token", token);

          set({
            user,
            token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      // ── Logout ────────────────────────────────────────────────────────────
      logout: () => {
        localStorage.removeItem("techtonics_token");
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        });
      },

      // ── Load User (refresh token session) ────────────────────────────────
      // Called on app startup to check if there's a valid session
      loadUser: async () => {
        const token = localStorage.getItem("techtonics_token");
        if (!token) return;

        set({ isLoading: true });
        try {
          const response = await api.auth.getMe();
          set({
            user: response.data.user,
            token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch {
          // Token is invalid or expired — clear everything
          localStorage.removeItem("techtonics_token");
          set({ user: null, token: null, isAuthenticated: false, isLoading: false });
        }
      },

      // ── Update user locally (after profile update) ────────────────────────
      updateUser: (updates) => {
        const currentUser = get().user;
        if (currentUser) {
          set({ user: { ...currentUser, ...updates } });
        }
      },
    }),
    {
      name: "techtonics-auth",  // localStorage key
      // Only persist these fields (don't persist isLoading)
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
