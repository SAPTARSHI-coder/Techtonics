"use client";
// ─────────────────────────────────────────────────────────────────────────────
// app/problems/page.tsx — Problems List Page
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Search, Filter, ChevronRight, CheckCircle2, Code2, Zap } from "lucide-react";
import { Problem } from "@/types";

// Mock problems — replace with API call: api.problems.getAll()
const MOCK_PROBLEMS: Problem[] = [
  {
    _id: "1", title: "Print Hello World", slug: "print-hello-world",
    description: "", difficulty: "beginner", topics: ["output", "basics"],
    examples: [], hints: [], stats: { totalSubmissions: 1024, acceptedSubmissions: 980 },
    xpReward: 10, isPublished: true, createdAt: "2024-01-01",
  },
  {
    _id: "2", title: "Sum of Two Numbers", slug: "sum-of-two-numbers",
    description: "", difficulty: "beginner", topics: ["math", "variables"],
    examples: [], hints: [], stats: { totalSubmissions: 800, acceptedSubmissions: 720 },
    xpReward: 20, isPublished: true, createdAt: "2024-01-01",
  },
  {
    _id: "3", title: "Even or Odd", slug: "even-or-odd",
    description: "", difficulty: "easy", topics: ["conditionals", "math"],
    examples: [], hints: [], stats: { totalSubmissions: 650, acceptedSubmissions: 510 },
    xpReward: 30, isPublished: true, createdAt: "2024-01-01",
  },
  {
    _id: "4", title: "Find Maximum of Three", slug: "find-maximum-of-three",
    description: "", difficulty: "easy", topics: ["conditionals"],
    examples: [], hints: [], stats: { totalSubmissions: 500, acceptedSubmissions: 380 },
    xpReward: 40, isPublished: true, createdAt: "2024-01-01",
  },
  {
    _id: "5", title: "Reverse a String", slug: "reverse-a-string",
    description: "", difficulty: "medium", topics: ["strings", "loops"],
    examples: [], hints: [], stats: { totalSubmissions: 420, acceptedSubmissions: 290 },
    xpReward: 60, isPublished: true, createdAt: "2024-01-01",
  },
  {
    _id: "6", title: "Count Vowels", slug: "count-vowels",
    description: "", difficulty: "easy", topics: ["strings"],
    examples: [], hints: [], stats: { totalSubmissions: 380, acceptedSubmissions: 310 },
    xpReward: 30, isPublished: true, createdAt: "2024-01-01",
  },
  {
    _id: "7", title: "FizzBuzz", slug: "fizzbuzz",
    description: "", difficulty: "beginner", topics: ["loops", "conditionals"],
    examples: [], hints: [], stats: { totalSubmissions: 920, acceptedSubmissions: 870 },
    xpReward: 10, isPublished: true, createdAt: "2024-01-01",
  },
  {
    _id: "8", title: "Fibonacci Sequence", slug: "fibonacci",
    description: "", difficulty: "medium", topics: ["recursion", "dp"],
    examples: [], hints: [], stats: { totalSubmissions: 350, acceptedSubmissions: 200 },
    xpReward: 80, isPublished: true, createdAt: "2024-01-01",
  },
];

const TOPICS = ["All", "basics", "math", "strings", "loops", "conditionals", "arrays", "recursion"];
const DIFFICULTIES = ["all", "beginner", "easy", "medium", "hard"];

export default function ProblemsPage() {
  const [search, setSearch] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [problems, setProblems] = useState(MOCK_PROBLEMS);

  // Filter problems locally (will use API query params in real version)
  useEffect(() => {
    let filtered = MOCK_PROBLEMS;
    if (search) {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (selectedDifficulty !== "all") {
      filtered = filtered.filter((p) => p.difficulty === selectedDifficulty);
    }
    if (selectedTopic !== "All") {
      filtered = filtered.filter((p) => p.topics.includes(selectedTopic));
    }
    setProblems(filtered);
  }, [search, selectedDifficulty, selectedTopic]);

  const acceptanceRate = (p: Problem) => {
    if (!p.stats.totalSubmissions) return "0";
    return ((p.stats.acceptedSubmissions / p.stats.totalSubmissions) * 100).toFixed(0);
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-black mb-2">
            Problem <span className="gradient-text">Library</span>
          </h1>
          <p className="text-slate-400">
            Start from beginner problems. Every expert was once a beginner.
          </p>
        </motion.div>

        {/* Search + Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-4 mb-6"
        >
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text" id="problem-search"
                placeholder="Search problems..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/40"
              />
            </div>

            {/* Difficulty Filter */}
            <div className="flex gap-2 flex-wrap">
              {DIFFICULTIES.map((d) => (
                <button
                  key={d}
                  onClick={() => setSelectedDifficulty(d)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold capitalize transition-all ${
                    selectedDifficulty === d
                      ? d === "all"
                        ? "bg-slate-600 text-white"
                        : `difficulty-badge badge-${d}`
                      : "glass-card text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Topic Pills */}
          <div className="flex gap-2 flex-wrap mt-3">
            {TOPICS.map((topic) => (
              <button
                key={topic}
                onClick={() => setSelectedTopic(topic)}
                className={`px-3 py-1 rounded-full text-xs transition-all ${
                  selectedTopic === topic
                    ? "bg-cyan-400/15 text-cyan-400 border border-cyan-400/30"
                    : "bg-white/5 text-slate-500 hover:text-slate-300"
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Problem Count */}
        <p className="text-sm text-slate-500 mb-4">
          Showing <span className="text-slate-300 font-medium">{problems.length}</span> problems
        </p>

        {/* Problems Table */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-card overflow-hidden"
        >
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-white/5 text-xs font-semibold text-slate-500 uppercase tracking-wide">
            <div className="col-span-1">#</div>
            <div className="col-span-5">Problem</div>
            <div className="col-span-2">Difficulty</div>
            <div className="col-span-2">Topics</div>
            <div className="col-span-1 text-center">Acc%</div>
            <div className="col-span-1 text-center">XP</div>
          </div>

          {/* Rows */}
          {problems.length === 0 ? (
            <div className="py-16 text-center text-slate-500">
              <Code2 size={32} className="mx-auto mb-3 opacity-30" />
              <p>No problems found. Try adjusting your filters.</p>
            </div>
          ) : (
            problems.map((problem, i) => (
              <motion.div
                key={problem._id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-white/5 hover:bg-white/3 transition-colors group items-center"
              >
                <div className="col-span-1 text-sm text-slate-600 font-mono">{i + 1}</div>
                <div className="col-span-5">
                  <Link
                    href={`/problems/${problem.slug}`}
                    className="font-medium text-slate-200 hover:text-cyan-400 transition-colors text-sm group-hover:text-cyan-400 flex items-center gap-1"
                  >
                    {problem.title}
                    <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </div>
                <div className="col-span-2">
                  <span className={`difficulty-badge badge-${problem.difficulty}`}>
                    {problem.difficulty}
                  </span>
                </div>
                <div className="col-span-2">
                  <div className="flex gap-1 flex-wrap">
                    {problem.topics.slice(0, 2).map((t) => (
                      <span key={t} className="px-1.5 py-0.5 bg-white/5 rounded text-xs text-slate-500 capitalize">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="col-span-1 text-center">
                  <span className="text-xs text-emerald-400 font-medium">{acceptanceRate(problem)}%</span>
                </div>
                <div className="col-span-1 text-center">
                  <span className="text-xs text-cyan-400/70 flex items-center gap-0.5 justify-center">
                    <Zap size={10} />{problem.xpReward}
                  </span>
                </div>
              </motion.div>
            ))
          )}
        </motion.div>
      </div>
    </div>
  );
}
