"use client";
// app/(auth)/register/page.tsx — Registration Page

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { UserPlus, Eye, EyeOff, Zap, CheckCircle2 } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import toast from "react-hot-toast";

// Password strength checker
const getPasswordStrength = (password: string) => {
  if (!password) return { score: 0, label: "", color: "" };
  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 10) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const levels = [
    { label: "", color: "" },
    { label: "Weak", color: "bg-rose-400" },
    { label: "Fair", color: "bg-amber-400" },
    { label: "Good", color: "bg-yellow-400" },
    { label: "Strong", color: "bg-emerald-400" },
    { label: "Very Strong", color: "bg-cyan-400" },
  ];
  return { score, ...levels[Math.min(score, 5)] };
};

// Benefits shown alongside the form
const BENEFITS = [
  "Fear-Free Mode for absolute beginners",
  "Personalized learning path",
  "500+ beginner-friendly problems",
  "Daily streak tracking & XP rewards",
];

export default function RegisterPage() {
  const router = useRouter();
  const { register, isLoading } = useAuthStore();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const passwordStrength = getPasswordStrength(formData.password);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name || formData.name.length < 2) newErrors.name = "Name must be at least 2 characters";
    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Valid email is required";
    if (!formData.password || formData.password.length < 6) newErrors.password = "Password must be at least 6 characters";
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      await register(formData.name, formData.email, formData.password);
      toast.success("Account created! Welcome to TECHTONICS 🎉");
      router.push("/dashboard");
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      toast.error(err.response?.data?.message || "Registration failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center pt-16 px-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-cyan-400/6 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-5xl mx-auto relative z-10 grid md:grid-cols-2 gap-12 items-center py-16">
        {/* Left: Benefits */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden md:block"
        >
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-600 flex items-center justify-center">
                <Zap size={16} className="text-black" />
              </div>
              <span className="font-black text-lg gradient-text">TECHTONICS</span>
            </div>
            <h2 className="text-3xl font-black mb-3">
              Start your coding<br />journey today.
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Join thousands of students from arts, commerce, science, and
              every other background. No prior experience needed.
            </p>
          </div>

          <div className="space-y-3">
            {BENEFITS.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3 text-slate-300 text-sm">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                {benefit}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-6 md:hidden">
            <h1 className="text-2xl font-black">Create your account</h1>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-xl font-bold mb-6 hidden md:block">Create your free account</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Full Name</label>
                <input
                  type="text" name="name" id="reg-name"
                  value={formData.name} onChange={handleChange}
                  placeholder="Your full name"
                  className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/50 transition-colors ${errors.name ? "border-rose-400/50" : "border-white/10"}`}
                />
                {errors.name && <p className="text-xs text-rose-400 mt-1">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Email Address</label>
                <input
                  type="email" name="email" id="reg-email"
                  value={formData.email} onChange={handleChange}
                  placeholder="you@example.com"
                  className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/50 transition-colors ${errors.email ? "border-rose-400/50" : "border-white/10"}`}
                />
                {errors.email && <p className="text-xs text-rose-400 mt-1">{errors.email}</p>}
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"} name="password" id="reg-password"
                    value={formData.password} onChange={handleChange}
                    placeholder="At least 6 characters"
                    className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/50 transition-colors pr-11 ${errors.password ? "border-rose-400/50" : "border-white/10"}`}
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {/* Password strength bar */}
                {formData.password && (
                  <div className="mt-2">
                    <div className="flex gap-1 mb-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className={`h-1 flex-1 rounded-full transition-all ${i <= passwordStrength.score ? passwordStrength.color : "bg-white/10"}`} />
                      ))}
                    </div>
                    <p className="text-xs text-slate-500">{passwordStrength.label}</p>
                  </div>
                )}
                {errors.password && <p className="text-xs text-rose-400 mt-1">{errors.password}</p>}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Confirm Password</label>
                <input
                  type="password" name="confirmPassword" id="reg-confirm"
                  value={formData.confirmPassword} onChange={handleChange}
                  placeholder="Re-enter your password"
                  className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/50 transition-colors ${errors.confirmPassword ? "border-rose-400/50" : "border-white/10"}`}
                />
                {errors.confirmPassword && <p className="text-xs text-rose-400 mt-1">{errors.confirmPassword}</p>}
              </div>

              <button
                type="submit" id="register-submit" disabled={isLoading}
                className="w-full btn-primary justify-center py-3 mt-2 disabled:opacity-60"
              >
                {isLoading ? (
                  <><div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" /> Creating account...</>
                ) : (
                  <><UserPlus size={16} /> Create Free Account</>
                )}
              </button>
            </form>

            <p className="text-center text-slate-500 text-sm mt-4">
              Already have an account?{" "}
              <Link href="/login" className="text-cyan-400 hover:text-cyan-300 font-medium">Log in</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
