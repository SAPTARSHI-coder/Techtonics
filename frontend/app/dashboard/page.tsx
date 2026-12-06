"use client";
// ─────────────────────────────────────────────────────────────────────────────
// app/dashboard/page.tsx — Personalized Student Dashboard
//
// Shows: streak, XP, level, recent submissions, skill radar, recommended problems
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Flame, Zap, Trophy, Code2, ArrowRight, CheckCircle2,
  X, Clock, BookOpen, Target, Star, TrendingUp, Award
} from "lucide-react";
import { useAuthStore } from "@/store/authStore";

// ── Mock data (will come from API once backend is running) ────────────────
const MOCK_RECENT_SUBMISSIONS = [
  { problem: "Sum of Two Numbers", slug: "sum-of-two-numbers", verdict: "Accepted", language: "Python", time: "2h ago" },
  { problem: "Print Hello World", slug: "print-hello-world", verdict: "Accepted", language: "C++", time: "1d ago" },
  { problem: "Even or Odd", slug: "even-or-odd", verdict: "Wrong Answer", language: "Python", time: "2d ago" },
  { problem: "Find Maximum of Three", slug: "find-maximum-of-three", verdict: "Accepted", language: "Java", time: "3d ago" },
];

const MOCK_RECOMMENDED = [
  { title: "Reverse a String", slug: "reverse-a-string", difficulty: "medium", topic: "Strings", xp: 60 },
  { title: "Count Vowels", slug: "count-vowels", difficulty: "easy", topic: "Strings", xp: 30 },
  { title: "FizzBuzz", slug: "fizzbuzz", difficulty: "beginner", topic: "Loops", xp: 10 },
];

// Verdict badge helper
const VerdictBadge = ({ verdict }: { verdict: string }) => {
  const config = {
    "Accepted": { icon: CheckCircle2, class: "text-emerald-400", bg: "bg-emerald-400/10" },
    "Wrong Answer": { icon: X, class: "text-rose-400", bg: "bg-rose-400/10" },
    "Time Limit Exceeded": { icon: Clock, class: "text-amber-400", bg: "bg-amber-400/10" },
    "Compilation Error": { icon: X, class: "text-orange-400", bg: "bg-orange-400/10" },
  }[verdict] || { icon: Clock, class: "text-slate-400", bg: "bg-slate-400/10" };

  const Icon = config.icon;
  return (
    <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${config.class} ${config.bg}`}>
      <Icon size={11} />
      {verdict}
    </span>
  );
};

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, loadUser } = useAuthStore();
  const [isLoadingData, setIsLoadingData] = useState(false);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="w-8 h-8 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
      </div>
    );
  }

  // XP progress to next level
  const xpForCurrentLevel = (user.level - 1) * 500;
  const xpForNextLevel = user.level * 500;
  const xpProgress = ((user.xp - xpForCurrentLevel) / 500) * 100;

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="section-container">
        {/* ── Welcome Header ──────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <p className="text-slate-400 text-sm font-medium mb-1">Welcome back,</p>
              <h1 className="text-3xl font-black">
                {user.name} <span className="text-2xl">👋</span>
              </h1>
              <p className="text-slate-500 mt-1 text-sm">
                {user.settings.beginnerMode
                  ? "Fear-Free Mode is ON. Take it at your pace."
                  : "Keep pushing — you're getting better every day."}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1.5 glass-card text-xs font-semibold capitalize text-violet-400 border-violet-400/20">
                {user.role}
              </span>
              <Link href="/problems" className="btn-primary py-2 text-sm">
                Solve Problems <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* ── Stats Cards Row ─────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {/* Streak Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-5 border-amber-400/20"
          >
            <div className="flex items-center gap-2 mb-1 text-amber-400">
              <Flame size={18} />
              <span className="text-xs font-semibold uppercase tracking-wide">Streak</span>
            </div>
            <div className="text-3xl font-black text-amber-400">{user.streak.current}</div>
            <div className="text-xs text-slate-500 mt-1">days in a row</div>
            <div className="text-xs text-slate-600 mt-0.5">Best: {user.streak.longest} days</div>
          </motion.div>

          {/* XP Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass-card p-5 border-cyan-400/20"
          >
            <div className="flex items-center gap-2 mb-1 text-cyan-400">
              <Zap size={18} />
              <span className="text-xs font-semibold uppercase tracking-wide">XP</span>
            </div>
            <div className="text-3xl font-black text-cyan-400">{user.xp}</div>
            <div className="text-xs text-slate-500 mt-1">Level {user.level}</div>
            {/* XP Progress bar */}
            <div className="mt-2 w-full bg-white/5 rounded-full h-1">
              <div
                className="bg-gradient-to-r from-cyan-400 to-violet-600 h-1 rounded-full transition-all"
                style={{ width: `${Math.min(xpProgress, 100)}%` }}
              />
            </div>
            <div className="text-xs text-slate-600 mt-0.5">{xpForNextLevel - user.xp} XP to next level</div>
          </motion.div>

          {/* Problems Solved */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-5 border-emerald-400/20"
          >
            <div className="flex items-center gap-2 mb-1 text-emerald-400">
              <CheckCircle2 size={18} />
              <span className="text-xs font-semibold uppercase tracking-wide">Solved</span>
            </div>
            <div className="text-3xl font-black text-emerald-400">{user.solvedCount || 0}</div>
            <div className="text-xs text-slate-500 mt-1">problems solved</div>
          </motion.div>

          {/* Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="glass-card p-5 border-violet-400/20"
          >
            <div className="flex items-center gap-2 mb-1 text-violet-400">
              <Award size={18} />
              <span className="text-xs font-semibold uppercase tracking-wide">Badges</span>
            </div>
            <div className="text-3xl font-black text-violet-400">{user.badges.length}</div>
            <div className="text-xs text-slate-500 mt-1">earned</div>
          </motion.div>
        </div>

        {/* ── Main Content Grid ────────────────────────────────────────────── */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Recent Submissions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="md:col-span-2 glass-card p-6"
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-lg flex items-center gap-2">
                <Code2 size={18} className="text-cyan-400" />
                Recent Submissions
              </h2>
              <Link href="/problems" className="text-xs text-cyan-400 hover:text-cyan-300">
                View all →
              </Link>
            </div>
            <div className="space-y-3">
              {MOCK_RECENT_SUBMISSIONS.map((sub, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-xl bg-white/2 hover:bg-white/5 transition-colors"
                >
                  <div>
                    <Link
                      href={`/problems/${sub.slug}`}
                      className="text-sm font-medium text-slate-200 hover:text-cyan-400 transition-colors"
                    >
                      {sub.problem}
                    </Link>
                    <div className="text-xs text-slate-500 mt-0.5">{sub.language} · {sub.time}</div>
                  </div>
                  <VerdictBadge verdict={sub.verdict} />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recommended Problems */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="glass-card p-6"
          >
            <h2 className="font-bold text-lg flex items-center gap-2 mb-5">
              <Target size={18} className="text-violet-400" />
              Try Next
            </h2>
            <div className="space-y-3">
              {MOCK_RECOMMENDED.map((p, i) => (
                <Link
                  key={i}
                  href={`/problems/${p.slug}`}
                  className="block p-3 rounded-xl bg-white/2 hover:bg-white/5 transition-colors group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-slate-200 group-hover:text-cyan-400 transition-colors">
                        {p.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{p.topic}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className={`difficulty-badge badge-${p.difficulty}`}>{p.difficulty}</span>
                      <span className="text-xs text-cyan-400/70">+{p.xp} XP</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <Link href="/problems?difficulty=beginner" className="mt-4 flex items-center gap-1 text-xs text-slate-500 hover:text-cyan-400 transition-colors">
              <BookOpen size={12} />
              Browse all beginner problems
            </Link>
          </motion.div>

          {/* Beginner Mode Banner */}
          {user.settings.beginnerMode && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="md:col-span-3 glass-card p-6 border-violet-400/20 bg-gradient-to-r from-violet-500/5 to-cyan-500/5"
            >
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-violet-400/10 flex items-center justify-center">
                    <BookOpen size={22} className="text-violet-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-violet-300">Fear-Free Mode is Active</h3>
                    <p className="text-sm text-slate-400">
                      You'll see extra hints, walkthroughs, and motivational messages. Take your time!
                    </p>
                  </div>
                </div>
                <Link href="/beginner" className="btn-secondary text-sm py-2">
                  <Star size={14} />
                  Your Learning Path
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
