// ─────────────────────────────────────────────────────────────────────────────
// lib/api.ts — Centralized API client
//
// All HTTP calls to the backend go through this file.
// Using axios with a base URL so you only change the URL in ONE place.
//
// Pattern used: Each function maps to one backend route.
// Example: api.problems.getAll() → GET /api/problems
// ─────────────────────────────────────────────────────────────────────────────

import axios from "axios";

// The base URL comes from the environment variable.
// In development: http://localhost:5000
// In production: your deployed backend URL
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// Create an axios "instance" with default settings
// Every request made through this client will automatically:
// 1. Use the base URL
// 2. Send JSON
// 3. Attach the auth token from localStorage
const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ── Request Interceptor ───────────────────────────────────────────────────
// This runs BEFORE every request is sent
// It reads the JWT token from localStorage and adds it to the header
apiClient.interceptors.request.use(
  (config) => {
    // localStorage is only available in the browser (not during Next.js SSR)
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("techtonics_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response Interceptor ──────────────────────────────────────────────────
// This runs AFTER every response is received
// If we get a 401, it means the token expired — log the user out
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      if (typeof window !== "undefined") {
        localStorage.removeItem("techtonics_token");
        localStorage.removeItem("techtonics_user");
        // Redirect to login — but only if we're not already on the login page
        if (!window.location.pathname.includes("/login")) {
          window.location.href = "/login";
        }
      }
    }
    return Promise.reject(error);
  }
);

// ─────────────────────────────────────────────────────────────────────────────
// API Functions grouped by resource
// ─────────────────────────────────────────────────────────────────────────────

export const api = {
  // ── Auth ─────────────────────────────────────────────────────────────────
  auth: {
    register: (data: { name: string; email: string; password: string }) =>
      apiClient.post("/auth/register", data),

    login: (data: { email: string; password: string }) =>
      apiClient.post("/auth/login", data),

    getMe: () => apiClient.get("/auth/me"),

    updateProfile: (data: Record<string, unknown>) =>
      apiClient.put("/auth/update-profile", data),
  },

  // ── Problems ─────────────────────────────────────────────────────────────
  problems: {
    getAll: (params?: {
      difficulty?: string;
      topic?: string;
      search?: string;
      page?: number;
    }) => apiClient.get("/problems", { params }),

    getBySlug: (slug: string) => apiClient.get(`/problems/${slug}`),

    create: (data: Record<string, unknown>) => apiClient.post("/problems", data),

    update: (id: string, data: Record<string, unknown>) =>
      apiClient.put(`/problems/${id}`, data),

    delete: (id: string) => apiClient.delete(`/problems/${id}`),
  },

  // ── Submissions ───────────────────────────────────────────────────────────
  submissions: {
    run: (data: { code: string; language: string; customInput?: string }) =>
      apiClient.post("/submissions/run", data),

    submit: (data: {
      code: string;
      language: string;
      problemId: string;
      contestId?: string;
    }) => apiClient.post("/submissions/submit", data),

    getMy: (params?: { page?: number; problemId?: string }) =>
      apiClient.get("/submissions/my", { params }),
  },

  // ── Contests ─────────────────────────────────────────────────────────────
  contests: {
    getAll: () => apiClient.get("/contests"),
    getById: (id: string) => apiClient.get(`/contests/${id}`),
    create: (data: Record<string, unknown>) => apiClient.post("/contests", data),
    register: (id: string) => apiClient.post(`/contests/${id}/register`),
  },

  // ── Users ─────────────────────────────────────────────────────────────────
  users: {
    getStats: (userId: string) => apiClient.get(`/users/${userId}/stats`),
  },

  // ── Admin ─────────────────────────────────────────────────────────────────
  admin: {
    getUsers: (params?: { page?: number; role?: string; search?: string }) =>
      apiClient.get("/admin/users", { params }),

    updateRole: (userId: string, role: string) =>
      apiClient.put(`/admin/users/${userId}/role`, { role }),

    getStats: () => apiClient.get("/admin/stats"),
  },
};

export default apiClient;
