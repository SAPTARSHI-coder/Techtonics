"use client";
// ─────────────────────────────────────────────────────────────────────────────
// app/page.tsx — TECHTONICS Landing Page
//
// This is the "/" route — the home page everyone sees first.
// It's broken into multiple sections, each as a separate component.
// ─────────────────────────────────────────────────────────────────────────────

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Trophy,
  BarChart2,
  Heart,
  BookOpen,
  Flame,
  Star,
  Users,
  Zap,
  Shield,
  Play,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

// ── Animation Variants ────────────────────────────────────────────────────
// Framer Motion "variants" let you define named animation states
// and reuse them across multiple elements
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

// ── Platform Stats Data ───────────────────────────────────────────────────
const STATS = [
  { value: "1,200+", label: "Problems", icon: Code2, color: "text-cyan-400" },
  { value: "50K+", label: "Students", icon: Users, color: "text-violet-400" },
  { value: "98%", label: "Fear Reduction", icon: Heart, color: "text-rose-400" },
  { value: "200+", label: "Topics", icon: BookOpen, color: "text-emerald-400" },
];

// ── Features Data ─────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: Heart,
    title: "Fear-Free Mode",
    description:
      "A specially designed mode with bigger text, slower pacing, unlimited hints, and motivational feedback. You'll never feel judged.",
    color: "from-rose-500/20 to-rose-500/5",
    border: "border-rose-500/20",
    iconColor: "text-rose-400",
    badge: "Core Feature",
  },
  {
    icon: BookOpen,
    title: "Guided Learning Paths",
    description:
      "Structured roadmaps from absolute zero to contest-ready. Know exactly what to study next.",
    color: "from-violet-500/20 to-violet-500/5",
    border: "border-violet-500/20",
    iconColor: "text-violet-400",
    badge: "",
  },
  {
    icon: Code2,
    title: "Real Code Editor",
    description:
      "Monaco editor (same as VS Code) with syntax highlighting, multi-language support, and instant feedback.",
    color: "from-cyan-500/20 to-cyan-500/5",
    border: "border-cyan-500/20",
    iconColor: "text-cyan-400",
    badge: "",
  },
  {
    icon: Trophy,
    title: "Beginner Contests",
    description:
      "Compete without pressure. Beginner-tier contests specifically designed for students new to competitive programming.",
    color: "from-amber-500/20 to-amber-500/5",
    border: "border-amber-500/20",
    iconColor: "text-amber-400",
    badge: "",
  },
  {
    icon: BarChart2,
    title: "Growth Analytics",
    description:
      "See your skill radar, submission heatmap, and accuracy trends. Watch yourself improve over time.",
    color: "from-emerald-500/20 to-emerald-500/5",
    border: "border-emerald-500/20",
    iconColor: "text-emerald-400",
    badge: "",
  },
  {
    icon: Flame,
    title: "Gamification",
    description:
      "Earn XP, level up, maintain streaks, unlock badges. Make learning addictively fun.",
    color: "from-orange-500/20 to-orange-500/5",
    border: "border-orange-500/20",
    iconColor: "text-orange-400",
    badge: "",
  },
];

// ── How It Works Steps ────────────────────────────────────────────────────
const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Sign Up & Set Your Path",
    description:
      "Tell us your background — arts, commerce, science, anything. We'll set up a personalized learning path just for you.",
    icon: Users,
  },
  {
    step: "02",
    title: "Learn With Guided Problems",
    description:
      "Start with ultra-beginner problems with hints, walkthroughs, and Fear-Free mode. No judgment. Just learning.",
    icon: BookOpen,
  },
  {
    step: "03",
    title: "Code, Submit & Grow",
    description:
      "Use our real code editor to write and test solutions. Track your progress, earn XP, and level up.",
    icon: Zap,
  },
];

// ── Testimonials Data ─────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    name: "Priya Srivastava",
    role: "Commerce Student, DU",
    avatar: "P",
    quote:
      "I was terrified of coding. TECHTONICS' Fear-Free Mode changed everything. I solved my first 10 problems in 3 days!",
    stars: 5,
  },
  {
    name: "Arnav Mehta",
    role: "Arts Graduate, Mumbai",
    avatar: "A",
    quote:
      "The guided walkthrough feature is incredible. It doesn't just tell you the answer — it helps you THINK like a programmer.",
    stars: 5,
  },
  {
    name: "Kavita Rao",
    role: "Biology Student, Bangalore",
    avatar: "K",
    quote:
      "After 2 months on TECHTONICS, I qualified for my college's coding club. Never thought that was possible for me.",
    stars: 5,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Main Landing Page Component
// ─────────────────────────────────────────────────────────────────────────────
export default function LandingPage() {
  return (
    <div className="overflow-hidden">
      {/* ── HERO SECTION ──────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center pt-16">
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Large gradient orbs */}
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
          <div className="absolute top-40 right-1/4 w-80 h-80 bg-cyan-400/8 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-1/3 w-64 h-64 bg-emerald-500/6 rounded-full blur-3xl" />

          {/* Floating code snippets in background */}
          <div className="absolute top-32 right-8 opacity-10 text-xs font-mono text-cyan-400 hidden lg:block">
            <pre>{`def solve(n):
    if n == 0:
        return 1
    return n * solve(n-1)`}</pre>
          </div>
          <div className="absolute bottom-40 left-8 opacity-10 text-xs font-mono text-violet-400 hidden lg:block">
            <pre>{`for i in range(n):
    if arr[i] > max_val:
        max_val = arr[i]`}</pre>
          </div>
        </div>

        <div className="section-container relative z-10 py-20">
          <div className="max-w-4xl mx-auto text-center">
            {/* Announcement badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 glass-card text-sm font-medium text-cyan-400 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Now open to all students from all backgrounds
              <ChevronRight size={14} />
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl md:text-7xl font-black leading-tight mb-6"
            >
              Empowering Every{" "}
              <span className="gradient-text">Student</span>{" "}
              to Learn Coding{" "}
              <span className="gradient-text-warm">Without Fear.</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              TECHTONICS is the coding platform built for{" "}
              <em className="text-slate-300 not-italic">you</em> — whether
              you're from arts, commerce, science, or anywhere. Start from
              zero. Reach the top.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
            >
              <Link href="/register" className="btn-primary text-base px-8 py-4">
                Start Learning Free
                <ArrowRight size={18} />
              </Link>
              <Link href="/beginner" className="btn-secondary text-base px-8 py-4">
                <Play size={18} />
                Explore Beginner Path
              </Link>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-wrap gap-6 justify-center text-sm text-slate-500"
            >
              {["No credit card required", "Free forever for students", "Beginner-first design"].map((text) => (
                <span key={text} className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-emerald-400" />
                  {text}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Hero Dashboard Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-20 max-w-5xl mx-auto"
          >
            <div className="glass-card p-1 neon-glow">
              {/* Mock browser chrome */}
              <div className="glass-card p-4 rounded-t-2xl border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-400/60" />
                  <div className="w-3 h-3 rounded-full bg-amber-400/60" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400/60" />
                  <div className="flex-1 ml-4">
                    <div className="w-64 h-5 bg-white/5 rounded-md mx-auto text-xs text-slate-500 flex items-center justify-center">
                      techtonics.dev/dashboard
                    </div>
                  </div>
                </div>
              </div>
              {/* Mock dashboard content */}
              <div className="p-6 grid grid-cols-3 gap-4 min-h-48">
                <div className="glass-card p-4 space-y-2">
                  <div className="text-xs text-slate-500 font-medium">DAILY STREAK</div>
                  <div className="flex items-center gap-2 text-2xl font-bold text-amber-400">
                    <Flame size={22} />
                    7 Days
                  </div>
                  <div className="text-xs text-slate-600">Keep it going! 🔥</div>
                </div>
                <div className="glass-card p-4 space-y-2">
                  <div className="text-xs text-slate-500 font-medium">TOTAL XP</div>
                  <div className="flex items-center gap-2 text-2xl font-bold text-cyan-400">
                    <Zap size={22} />
                    1,240
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-1.5">
                    <div className="bg-gradient-to-r from-cyan-400 to-violet-600 h-1.5 rounded-full w-3/5" />
                  </div>
                </div>
                <div className="glass-card p-4 space-y-2">
                  <div className="text-xs text-slate-500 font-medium">PROBLEMS SOLVED</div>
                  <div className="flex items-center gap-2 text-2xl font-bold text-emerald-400">
                    <CheckCircle2 size={22} />
                    34
                  </div>
                  <div className="text-xs text-slate-600">Level 3 — Keep going!</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── STATS BAR ─────────────────────────────────────────────────────── */}
      <section className="py-16 border-y border-white/5">
        <div className="section-container">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {STATS.map(({ value, label, icon: Icon, color }) => (
              <motion.div
                key={label}
                variants={fadeUp}
                className="text-center"
              >
                <Icon size={28} className={`${color} mx-auto mb-3`} />
                <div className={`text-4xl font-black ${color} mb-1`}>{value}</div>
                <div className="text-slate-500 text-sm font-medium">{label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── FEATURES GRID ─────────────────────────────────────────────────── */}
      <section className="py-24">
        <div className="section-container">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-4">
              Why TECHTONICS
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              Built differently. Built{" "}
              <span className="gradient-text">for you.</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              Every feature is designed with one goal: make coding feel natural and joyful.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {FEATURES.map((feature) => (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className={`relative glass-card p-6 ${feature.border} transition-all duration-300 hover:shadow-lg`}
              >
                {feature.badge && (
                  <span className="absolute top-4 right-4 px-2 py-0.5 bg-rose-400/10 text-rose-400 text-xs font-semibold rounded-full border border-rose-400/20">
                    {feature.badge}
                  </span>
                )}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}>
                  <feature.icon size={22} className={feature.iconColor} />
                </div>
                <h3 className="text-lg font-bold mb-2 text-slate-100">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── HOW IT WORKS ──────────────────────────────────────────────────── */}
      <section className="py-24 border-t border-white/5">
        <div className="section-container">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black mb-4">
              From <span className="gradient-text">Zero</span> to{" "}
              <span className="gradient-text-warm">Hero.</span>
            </h2>
            <p className="text-slate-400 text-lg">Three steps to start your coding journey.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-16 left-1/6 right-1/6 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

            {HOW_IT_WORKS.map(({ step, title, description, icon: Icon }) => (
              <motion.div
                key={step}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-violet-600/20 border border-cyan-400/20 flex items-center justify-center mx-auto mb-4 relative">
                  <Icon size={26} className="text-cyan-400" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-cyan-400 to-violet-600 text-black text-xs font-bold flex items-center justify-center">
                    {parseInt(step)}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-100">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────────────────────── */}
      <section className="py-24">
        <div className="section-container">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black mb-4">
              Real students, <span className="gradient-text">real stories.</span>
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {TESTIMONIALS.map((t) => (
              <motion.div
                key={t.name}
                variants={fadeUp}
                className="glass-card p-6"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-5 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400 to-violet-600 flex items-center justify-center text-black font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-slate-200">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA SECTION ───────────────────────────────────────────────────── */}
      <section className="py-24 border-t border-white/5">
        <div className="section-container text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <div className="glass-card p-12 gradient-border">
              <Zap size={40} className="text-cyan-400 mx-auto mb-6" />
              <h2 className="text-4xl font-black mb-4">
                Your coding journey starts{" "}
                <span className="gradient-text">today.</span>
              </h2>
              <p className="text-slate-400 mb-8">
                Join thousands of students who discovered they could code — and love it.
              </p>
              <Link href="/register" className="btn-primary text-base px-10 py-4">
                Start for Free <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────────── */}
      <footer className="py-12 border-t border-white/5">
        <div className="section-container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-cyan-400 to-violet-600 flex items-center justify-center">
                <Zap size={12} className="text-black" />
              </div>
              <span className="font-bold text-sm">
                <span className="gradient-text">TECH</span>
                <span className="text-slate-400">TONICS</span>
              </span>
            </div>
            <div className="flex gap-6 text-sm text-slate-500">
              <Link href="/problems" className="hover:text-slate-300 transition-colors">Problems</Link>
              <Link href="/contests" className="hover:text-slate-300 transition-colors">Contests</Link>
              <Link href="/beginner" className="hover:text-slate-300 transition-colors">Beginner Path</Link>
            </div>
            <div className="text-sm text-slate-600">
              © 2025 TECHTONICS. Built for every student.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
