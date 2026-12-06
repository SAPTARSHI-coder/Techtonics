"use client";
// ─────────────────────────────────────────────────────────────────────────────
// app/(auth)/login/page.tsx — Login Page
//
// The (auth) folder is a "route group" in Next.js — the parentheses mean
// it doesn't appear in the URL. So /app/(auth)/login/page.tsx → /login
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { LogIn, Eye, EyeOff, Zap, ArrowRight } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import toast from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading } = useAuthStore();

  // Controlled form state
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    // Clear the error for this field when user starts typing
    if (errors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
    }
  };

  // Client-side validation
  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email";
    if (!formData.password) newErrors.password = "Password is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await login(formData.email, formData.password);
      toast.success("Welcome back! 👋");
      router.push("/dashboard");
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      const message = err.response?.data?.message || "Login failed. Please check your credentials.";
      toast.error(message);
    }
  };

  // Quick login with test accounts
  const fillTestAccount = (role: "student" | "instructor" | "admin") => {
    const accounts = {
      student: { email: "student@techtonics.dev", password: "student123" },
      instructor: { email: "instructor@techtonics.dev", password: "instructor123" },
      admin: { email: "admin@techtonics.dev", password: "admin123" },
    };
    setFormData(accounts[role]);
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-16 px-4">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-cyan-400/8 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-600 flex items-center justify-center mx-auto mb-4 neon-glow">
            <Zap size={26} className="text-black" />
          </div>
          <h1 className="text-3xl font-black mb-1">Welcome back</h1>
          <p className="text-slate-400">Log in to continue your coding journey</p>
        </div>

        {/* Login Card */}
        <div className="glass-card p-8">
          {/* Quick test account buttons — helpful during development */}
          <div className="mb-6 p-3 bg-amber-400/5 border border-amber-400/20 rounded-xl">
            <p className="text-xs text-amber-400 font-medium mb-2 text-center">
              🧪 Quick Login (for testing)
            </p>
            <div className="flex gap-2">
              {(["student", "instructor", "admin"] as const).map((role) => (
                <button
                  key={role}
                  onClick={() => fillTestAccount(role)}
                  className="flex-1 text-xs py-1.5 px-2 rounded-lg glass-card hover:bg-white/5 text-slate-400 capitalize transition-colors"
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/50 transition-colors ${
                  errors.email ? "border-rose-400/50" : "border-white/10"
                }`}
              />
              {errors.email && (
                <p className="text-xs text-rose-400 mt-1">{errors.email}</p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  id="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/50 transition-colors pr-11 ${
                    errors.password ? "border-rose-400/50" : "border-white/10"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-rose-400 mt-1">{errors.password}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              id="login-submit"
              disabled={isLoading}
              className="w-full btn-primary justify-center py-3 mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  Logging in...
                </>
              ) : (
                <>
                  <LogIn size={16} /> Log In
                </>
              )}
            </button>
          </form>
        </div>

        {/* Register Link */}
        <p className="text-center text-slate-500 text-sm mt-6">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-cyan-400 hover:text-cyan-300 font-medium">
            Sign up free <ArrowRight size={12} className="inline" />
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
