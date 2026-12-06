"use client";
// app/analytics/page.tsx — User Analytics & Growth Dashboard

import { motion } from "framer-motion";
import { BarChart2, Target, TrendingUp, Flame, Zap, CheckCircle2, Award } from "lucide-react";
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid
} from "recharts";

// Mock skill data for radar chart
const SKILL_DATA = [
  { skill: "Arrays", value: 75 },
  { skill: "Strings", value: 60 },
  { skill: "Math", value: 85 },
  { skill: "Loops", value: 90 },
  { skill: "Recursion", value: 40 },
  { skill: "Sorting", value: 55 },
];

// Mock monthly submissions
const MONTHLY_DATA = [
  { month: "Nov", submissions: 12, accepted: 9 },
  { month: "Dec", submissions: 18, accepted: 14 },
  { month: "Jan", submissions: 25, accepted: 19 },
  { month: "Feb", submissions: 15, accepted: 12 },
  { month: "Mar", submissions: 32, accepted: 26 },
  { month: "Apr", submissions: 28, accepted: 22 },
  { month: "May", submissions: 20, accepted: 17 },
];

// Generate mock heatmap data (last 5 weeks × 7 days)
const generateHeatmap = () => {
  const data = [];
  for (let week = 0; week < 5; week++) {
    const weekData = [];
    for (let day = 0; day < 7; day++) {
      weekData.push(Math.floor(Math.random() * 5));
    }
    data.push(weekData);
  }
  return data;
};
const HEATMAP = generateHeatmap();
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const getHeatColor = (count: number) => {
  if (count === 0) return "bg-white/5";
  if (count === 1) return "bg-emerald-400/20";
  if (count === 2) return "bg-emerald-400/40";
  if (count === 3) return "bg-emerald-400/60";
  return "bg-emerald-400";
};

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-black mb-2">
            Your <span className="gradient-text">Analytics</span>
          </h1>
          <p className="text-slate-400">Track your growth and see how far you&apos;ve come.</p>
        </motion.div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Submissions", value: "150", icon: Zap, color: "text-cyan-400" },
            { label: "Problems Solved", value: "34", icon: CheckCircle2, color: "text-emerald-400" },
            { label: "Accuracy", value: "74%", icon: Target, color: "text-violet-400" },
            { label: "Current Streak", value: "7d", icon: Flame, color: "text-amber-400" },
          ].map(({ label, value, icon: Icon, color }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-5"
            >
              <Icon size={18} className={`${color} mb-2`} />
              <div className={`text-3xl font-black ${color}`}>{value}</div>
              <div className="text-xs text-slate-500 mt-1">{label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Skill Radar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6"
          >
            <h2 className="font-bold mb-4 flex items-center gap-2">
              <Target size={16} className="text-violet-400" /> Skill Radar
            </h2>
            <ResponsiveContainer width="100%" height={250}>
              <RadarChart data={SKILL_DATA}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: "#94a3b8", fontSize: 12 }} />
                <Radar
                  name="Skills"
                  dataKey="value"
                  stroke="#00F5FF"
                  fill="#00F5FF"
                  fillOpacity={0.15}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Monthly Submissions Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6"
          >
            <h2 className="font-bold mb-4 flex items-center gap-2">
              <TrendingUp size={16} className="text-cyan-400" /> Monthly Activity
            </h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={MONTHLY_DATA} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: "#94a3b8", fontSize: 11 }} />
                <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px" }}
                  labelStyle={{ color: "#f1f5f9" }}
                />
                <Bar dataKey="submissions" fill="rgba(0,245,255,0.3)" name="Total" radius={[4, 4, 0, 0]} />
                <Bar dataKey="accepted" fill="#10b981" name="Accepted" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Submission Heatmap */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6 mb-6"
        >
          <h2 className="font-bold mb-4 flex items-center gap-2">
            <BarChart2 size={16} className="text-emerald-400" /> Submission Heatmap (Last 5 Weeks)
          </h2>
          <div className="flex gap-1">
            {/* Day labels */}
            <div className="flex flex-col gap-1 mr-2">
              {DAYS.map((d) => (
                <div key={d} className="h-6 flex items-center text-xs text-slate-600 w-8">{d}</div>
              ))}
            </div>
            {/* Grid */}
            {HEATMAP.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-1">
                {week.map((count, di) => (
                  <div
                    key={di}
                    title={`${count} submissions`}
                    className={`w-6 h-6 rounded-sm ${getHeatColor(count)} transition-all hover:opacity-80`}
                  />
                ))}
              </div>
            ))}
          </div>
          {/* Legend */}
          <div className="flex items-center gap-2 mt-4 text-xs text-slate-500">
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className={`w-4 h-4 rounded-sm ${getHeatColor(i)}`} />
            ))}
            <span>More</span>
          </div>
        </motion.div>

        {/* Difficulty Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6"
        >
          <h2 className="font-bold mb-5 flex items-center gap-2">
            <Award size={16} className="text-amber-400" /> Problems by Difficulty
          </h2>
          <div className="space-y-4">
            {[
              { label: "Beginner", count: 15, total: 20, color: "bg-indigo-400" },
              { label: "Easy", count: 14, total: 25, color: "bg-emerald-400" },
              { label: "Medium", count: 5, total: 30, color: "bg-amber-400" },
              { label: "Hard", count: 0, total: 15, color: "bg-rose-400" },
            ].map(({ label, count, total, color }) => (
              <div key={label}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-slate-300">{label}</span>
                  <span className="text-slate-500">{count}/{total}</span>
                </div>
                <div className="w-full bg-white/5 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(count / total) * 100}%` }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className={`${color} h-2 rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
