"use client";
// app/contests/page.tsx — Contests List Page

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Trophy, Clock, Users, Calendar, ChevronRight, Zap, Lock } from "lucide-react";

const MOCK_CONTESTS = [
  {
    _id: "1",
    title: "Beginner Bash #12",
    description: "A friendly contest for students who are just starting their coding journey. 5 beginner problems.",
    startTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days from now
    endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000).toISOString(),
    type: "beginner",
    participants: Array(48),
    problems: Array(5),
    status: "upcoming",
  },
  {
    _id: "2",
    title: "Weekly Challenge #8",
    description: "Mixed difficulty contest — beginner to easy problems. Great for building confidence.",
    startTime: new Date(Date.now() - 60 * 60 * 1000).toISOString(), // started 1 hour ago
    endTime: new Date(Date.now() + 60 * 60 * 1000).toISOString(),   // ends in 1 hour
    type: "regular",
    participants: Array(123),
    problems: Array(4),
    status: "live",
  },
  {
    _id: "3",
    title: "Arrays & Strings Sprint",
    description: "Topic-focused contest on array manipulation and string processing.",
    startTime: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    type: "regular",
    participants: Array(89),
    problems: Array(6),
    status: "ended",
  },
];

// Countdown helper
const getTimeLeft = (endTime: string) => {
  const diff = new Date(endTime).getTime() - Date.now();
  if (diff <= 0) return null;
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  return `${hours}h ${minutes}m remaining`;
};

const STATUS_CONFIG = {
  live: { label: "LIVE", color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20", pulse: true },
  upcoming: { label: "UPCOMING", color: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20", pulse: false },
  ended: { label: "ENDED", color: "text-slate-500 bg-slate-500/10 border-slate-500/20", pulse: false },
};

const TYPE_CONFIG = {
  beginner: { color: "badge-beginner difficulty-badge", label: "Beginner" },
  regular: { color: "badge-easy difficulty-badge", label: "Regular" },
  advanced: { color: "badge-hard difficulty-badge", label: "Advanced" },
};

export default function ContestsPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-black mb-2">
            <span className="gradient-text">Contests</span>
          </h1>
          <p className="text-slate-400">
            Compete, learn, and level up. Beginner contests available every week.
          </p>
        </motion.div>

        <div className="space-y-4">
          {MOCK_CONTESTS.map((contest, i) => {
            const statusCfg = STATUS_CONFIG[contest.status as keyof typeof STATUS_CONFIG];
            const typeCfg = TYPE_CONFIG[contest.type as keyof typeof TYPE_CONFIG];
            const timeLeft = contest.status === "live" ? getTimeLeft(contest.endTime) : null;

            return (
              <motion.div
                key={contest._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`glass-card p-6 hover:border-white/15 transition-all ${
                  contest.status === "live" ? "border-emerald-400/20" : ""
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      {/* Status badge */}
                      <span className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusCfg.color}`}>
                        {statusCfg.pulse && (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        )}
                        {statusCfg.label}
                      </span>
                      {/* Type */}
                      <span className={typeCfg.color}>{typeCfg.label}</span>
                    </div>

                    <h2 className="text-xl font-bold mb-1">{contest.title}</h2>
                    <p className="text-slate-400 text-sm mb-3">{contest.description}</p>

                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <Users size={12} /> {contest.participants.length} participants
                      </span>
                      <span className="flex items-center gap-1">
                        <Trophy size={12} /> {contest.problems.length} problems
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} /> 2 hours
                      </span>
                      {timeLeft && (
                        <span className="flex items-center gap-1 text-amber-400">
                          <Zap size={12} /> {timeLeft}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 items-end">
                    {contest.status === "live" && (
                      <Link href={`/contests/${contest._id}`} className="btn-primary py-2 text-sm">
                        Enter Contest <ChevronRight size={14} />
                      </Link>
                    )}
                    {contest.status === "upcoming" && (
                      <button className="btn-secondary py-2 text-sm">
                        <Calendar size={14} /> Register
                      </button>
                    )}
                    {contest.status === "ended" && (
                      <Link href={`/contests/${contest._id}`} className="btn-secondary py-2 text-sm">
                        View Results
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
