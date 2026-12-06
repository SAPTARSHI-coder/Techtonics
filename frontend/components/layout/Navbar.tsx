"use client";
// ─────────────────────────────────────────────────────────────────────────────
// components/layout/Navbar.tsx — Top Navigation Bar
//
// "use client" — This component uses browser-only features (useState, useEffect)
// so we mark it as a Client Component. Server Components can't use these hooks.
//
// The Navbar:
// - Shows the TECHTONICS logo
// - Shows navigation links
// - Shows login/register or user menu based on auth state
// - Becomes a hamburger menu on mobile
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Trophy,
  BarChart2,
  BookOpen,
  Menu,
  X,
  LogOut,
  User,
  Settings,
  Flame,
  ChevronDown,
  Zap,
} from "lucide-react";
import { useAuthStore } from "@/store/authStore";

// Navigation links array — easy to add/remove items
const NAV_LINKS = [
  { href: "/problems", label: "Problems", icon: Code2 },
  { href: "/contests", label: "Contests", icon: Trophy },
  { href: "/beginner", label: "Beginner Path", icon: BookOpen },
  { href: "/analytics", label: "Analytics", icon: BarChart2 },
];

export default function Navbar() {
  const pathname = usePathname();
  const { user, isAuthenticated, logout } = useAuthStore();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  // Change navbar appearance when user scrolls down
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll); // cleanup
  }, []);

  // Check if a link is the current page
  const isActive = (href: string) => pathname === href;

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    window.location.href = "/";
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "glass-card rounded-none border-x-0 border-t-0 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <nav className="section-container h-16 flex items-center justify-between">
        {/* ── Logo ──────────────────────────────────────────────────────── */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-600 flex items-center justify-center neon-pulse">
            <Zap size={16} className="text-black font-bold" />
          </div>
          <span className="text-xl font-black tracking-tight">
            <span className="gradient-text">TECH</span>
            <span className="text-slate-300">TONICS</span>
          </span>
        </Link>

        {/* ── Desktop Nav Links ─────────────────────────────────────────── */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive(href)
                  ? "bg-cyan-400/10 text-cyan-400 border border-cyan-400/20"
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
              }`}
            >
              <Icon size={15} />
              {label}
            </Link>
          ))}
        </div>

        {/* ── Right Side: Auth Buttons / User Menu ──────────────────────── */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated && user ? (
            <>
              {/* Streak indicator */}
              <div className="flex items-center gap-1.5 px-3 py-1.5 glass-card text-amber-400 text-sm font-semibold">
                <Flame size={14} className="animate-pulse" />
                <span>{user.streak.current}</span>
              </div>

              {/* XP Badge */}
              <div className="flex items-center gap-1.5 px-3 py-1.5 glass-card text-cyan-400 text-sm font-semibold">
                <Zap size={14} />
                <span>{user.xp} XP</span>
              </div>

              {/* User Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 glass-card hover:border-cyan-400/30 transition-all rounded-xl"
                >
                  {/* Avatar */}
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyan-400 to-violet-600 flex items-center justify-center text-black text-xs font-bold">
                    {user.name[0].toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-slate-200">
                    {user.name.split(" ")[0]}
                  </span>
                  <ChevronDown
                    size={14}
                    className={`text-slate-400 transition-transform ${isUserMenuOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {isUserMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 top-12 w-48 glass-card p-1 shadow-xl"
                    >
                      <Link
                        href="/dashboard"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
                      >
                        <User size={14} /> Dashboard
                      </Link>
                      {user.role === "admin" && (
                        <Link
                          href="/admin"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
                        >
                          <Settings size={14} /> Admin Panel
                        </Link>
                      )}
                      <hr className="my-1 border-white/10" />
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-rose-400 hover:bg-rose-400/10 transition-colors"
                      >
                        <LogOut size={14} /> Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <>
              <Link href="/login" className="btn-secondary py-2 px-4 text-sm">
                Log In
              </Link>
              <Link href="/register" className="btn-primary py-2 px-4 text-sm">
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* ── Mobile Menu Button ────────────────────────────────────────── */}
        <button
          className="md:hidden p-2 rounded-lg glass-card"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* ── Mobile Menu ───────────────────────────────────────────────────── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-card rounded-none border-x-0 border-b-0"
          >
            <div className="section-container py-4 flex flex-col gap-2">
              {NAV_LINKS.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium ${
                    isActive(href)
                      ? "bg-cyan-400/10 text-cyan-400"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon size={16} />
                  {label}
                </Link>
              ))}
              <hr className="border-white/10" />
              {isAuthenticated ? (
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm text-rose-400 hover:bg-rose-400/10"
                >
                  <LogOut size={16} /> Sign Out
                </button>
              ) : (
                <div className="flex gap-2">
                  <Link href="/login" className="flex-1 btn-secondary text-center text-sm py-2">
                    Log In
                  </Link>
                  <Link href="/register" className="flex-1 btn-primary text-center text-sm py-2">
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
