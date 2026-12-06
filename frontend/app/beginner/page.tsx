"use client";
// app/beginner/page.tsx — Fear-Free Beginner Learning Path

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Heart, BookOpen, Star, CheckCircle2, Lock, ChevronRight, Zap, Flame } from "lucide-react";

const LEARNING_PATH = [
  {
    module: "Module 1: Your First Program",
    color: "from-violet-500/20 to-violet-500/5",
    border: "border-violet-500/20",
    icon: "🎉",
    problems: [
      { title: "Print Hello World", slug: "print-hello-world", done: true, xp: 10 },
      { title: "Print Your Name", slug: "print-your-name", done: false, xp: 10 },
      { title: "Print Multiple Lines", slug: "print-multiple-lines", done: false, xp: 10 },
    ],
  },
  {
    module: "Module 2: Numbers & Math",
    color: "from-cyan-500/20 to-cyan-500/5",
    border: "border-cyan-500/20",
    icon: "🔢",
    problems: [
      { title: "Sum of Two Numbers", slug: "sum-of-two-numbers", done: true, xp: 20 },
      { title: "Multiply Two Numbers", slug: "multiply", done: false, xp: 20 },
      { title: "Average of Numbers", slug: "average", done: false, xp: 20 },
    ],
  },
  {
    module: "Module 3: Decisions (If-Else)",
    color: "from-emerald-500/20 to-emerald-500/5",
    border: "border-emerald-500/20",
    icon: "🤔",
    problems: [
      { title: "Even or Odd", slug: "even-or-odd", done: false, xp: 30 },
      { title: "Positive or Negative", slug: "positive-negative", done: false, xp: 30 },
      { title: "Find Maximum of Three", slug: "find-maximum-of-three", done: false, xp: 40 },
    ],
  },
  {
    module: "Module 4: Loops",
    color: "from-amber-500/20 to-amber-500/5",
    border: "border-amber-500/20",
    icon: "🔄",
    problems: [
      { title: "FizzBuzz", slug: "fizzbuzz", done: false, xp: 10 },
      { title: "Sum of First N Numbers", slug: "sum-n", done: false, xp: 40 },
      { title: "Count Down Timer", slug: "countdown", done: false, xp: 40 },
    ],
  },
  {
    module: "Module 5: Strings",
    color: "from-rose-500/20 to-rose-500/5",
    border: "border-rose-500/20",
    icon: "📝",
    problems: [
      { title: "Reverse a String", slug: "reverse-a-string", done: false, xp: 60 },
      { title: "Count Vowels", slug: "count-vowels", done: false, xp: 30 },
      { title: "Palindrome Check", slug: "palindrome", done: false, xp: 80 },
    ],
  },
];

const MOTIVATIONAL_QUOTES = [
  "Every expert was once a beginner. Keep going! 🌟",
  "You don't have to be perfect. You just have to start. 💪",
  "Coding is just problem-solving. And you solve problems every day! 🧩",
  "The best time to start was yesterday. The second best time is NOW. ⚡",
];

export default function BeginnerPage() {
  const [quote] = useState(MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]);
  const totalProblems = LEARNING_PATH.reduce((acc, m) => acc + m.problems.length, 0);
  const doneProblemss = LEARNING_PATH.reduce((acc, m) => acc + m.problems.filter((p) => p.done).length, 0);
  const progress = Math.round((doneProblemss / totalProblems) * 100);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="section-container max-w-4xl">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass-card text-rose-400 text-sm font-medium mb-4">
            <Heart size={14} className="fill-rose-400" />
            Fear-Free Mode
          </div>
          <h1 className="text-4xl font-black mb-3">
            Your Beginner <span className="gradient-text">Learning Path</span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            A carefully designed journey from absolute zero to confident coder.
            No judgment. Just progress.
          </p>
        </motion.div>

        {/* Motivational Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-5 border-violet-400/20 bg-gradient-to-r from-violet-500/5 to-cyan-500/5 mb-8 text-center"
        >
          <p className="text-slate-300 italic">&ldquo;{quote}&rdquo;</p>
        </motion.div>

        {/* Overall Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass-card p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-bold">Overall Progress</h3>
              <p className="text-sm text-slate-500">{doneProblemss} of {totalProblems} problems completed</p>
            </div>
            <div className="text-3xl font-black gradient-text">{progress}%</div>
          </div>
          <div className="w-full bg-white/5 rounded-full h-2.5">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, delay: 0.5 }}
              className="bg-gradient-to-r from-cyan-400 to-violet-600 h-2.5 rounded-full"
            />
          </div>
        </motion.div>

        {/* Learning Path Modules */}
        <div className="space-y-6">
          {LEARNING_PATH.map((module, mi) => {
            const moduleDone = module.problems.filter((p) => p.done).length;
            const isLocked = mi > 0 && LEARNING_PATH[mi - 1].problems.every((p) => !p.done);

            return (
              <motion.div
                key={module.module}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: mi * 0.1 }}
                className={`glass-card ${module.border} overflow-hidden ${isLocked ? "opacity-60" : ""}`}
              >
                {/* Module Header */}
                <div className={`p-5 bg-gradient-to-r ${module.color}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{module.icon}</span>
                      <div>
                        <h3 className="font-bold">{module.module}</h3>
                        <p className="text-sm text-slate-400">{moduleDone}/{module.problems.length} completed</p>
                      </div>
                    </div>
                    {isLocked ? (
                      <Lock size={18} className="text-slate-500" />
                    ) : (
                      <div className="text-xs text-slate-500">{module.problems.reduce((acc, p) => acc + p.xp, 0)} XP total</div>
                    )}
                  </div>
                </div>

                {/* Problems */}
                <div className="divide-y divide-white/5">
                  {module.problems.map((problem, pi) => (
                    <div key={pi} className="flex items-center gap-4 px-5 py-3 hover:bg-white/3 transition-colors">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        problem.done
                          ? "border-emerald-400 bg-emerald-400/20"
                          : "border-white/20"
                      }`}>
                        {problem.done && <CheckCircle2 size={12} className="text-emerald-400" />}
                      </div>
                      <span className={`flex-1 text-sm ${problem.done ? "text-slate-500 line-through" : "text-slate-200"}`}>
                        {problem.title}
                      </span>
                      <span className="text-xs text-cyan-400/60 flex items-center gap-0.5">
                        <Zap size={10} /> {problem.xp}
                      </span>
                      {!isLocked && (
                        <Link href={`/problems/${problem.slug}`} className="text-xs text-slate-500 hover:text-cyan-400 flex items-center gap-1 transition-colors">
                          {problem.done ? "Review" : "Solve"} <ChevronRight size={12} />
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Encouragement Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12 glass-card p-8 border-cyan-400/10"
        >
          <Flame size={32} className="text-amber-400 mx-auto mb-3" />
          <h3 className="text-xl font-bold mb-2">You&apos;re doing amazing!</h3>
          <p className="text-slate-400 text-sm max-w-md mx-auto">
            Remember: every line of code you write makes you a better programmer.
            There&apos;s no wrong way to learn — only forward.
          </p>
          <Link href="/problems" className="btn-primary mt-6 inline-flex">
            <BookOpen size={16} /> Continue Learning
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
