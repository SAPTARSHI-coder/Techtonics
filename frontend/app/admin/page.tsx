"use client";
// app/admin/page.tsx — Admin & Instructor Panel

import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Code2, Trophy, BarChart2, Plus, Edit, Trash2, Eye, Search, Settings } from "lucide-react";

const MOCK_USERS = [
  { name: "Ravi Kumar", email: "student@techtonics.dev", role: "student", xp: 150, joined: "Jan 2025" },
  { name: "Dr. Priya Sharma", email: "instructor@techtonics.dev", role: "instructor", xp: 5000, joined: "Dec 2024" },
  { name: "Ananya Singh", email: "ananya@example.com", role: "student", xp: 320, joined: "Feb 2025" },
  { name: "Rohit Verma", email: "rohit@example.com", role: "student", xp: 80, joined: "Mar 2025" },
];

const TABS = [
  { id: "overview", label: "Overview", icon: BarChart2 },
  { id: "problems", label: "Problems", icon: Code2 },
  { id: "users", label: "Users", icon: Users },
  { id: "contests", label: "Contests", icon: Trophy },
];

const ROLE_COLORS = {
  admin: "text-rose-400 bg-rose-400/10",
  instructor: "text-violet-400 bg-violet-400/10",
  student: "text-cyan-400 bg-cyan-400/10",
};

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-rose-400/10 flex items-center justify-center">
              <Settings size={16} className="text-rose-400" />
            </div>
            <h1 className="text-2xl font-black">Admin Panel</h1>
          </div>
          <p className="text-slate-400 text-sm">Manage problems, users, contests, and platform settings.</p>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex gap-1 glass-card p-1 w-fit mb-8">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === id
                  ? "bg-white/10 text-white"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { label: "Total Users", value: "1,248", change: "+12 this week", color: "text-cyan-400" },
                { label: "Total Problems", value: "187", change: "+5 this week", color: "text-violet-400" },
                { label: "Submissions Today", value: "342", change: "+28%", color: "text-emerald-400" },
                { label: "Active Contests", value: "2", change: "1 live now", color: "text-amber-400" },
              ].map(({ label, value, change, color }) => (
                <div key={label} className="glass-card p-5">
                  <div className={`text-3xl font-black ${color} mb-1`}>{value}</div>
                  <div className="text-sm text-slate-300">{label}</div>
                  <div className="text-xs text-slate-500 mt-1">{change}</div>
                </div>
              ))}
            </div>
            <div className="glass-card p-6">
              <h3 className="font-bold mb-4">Platform Health</h3>
              <div className="space-y-3">
                {[
                  { label: "API Response Time", value: "45ms", good: true },
                  { label: "MongoDB Status", value: "Connected", good: true },
                  { label: "Judge0 Status", value: "Mock Mode (offline)", good: false },
                  { label: "Server Uptime", value: "99.9%", good: true },
                ].map(({ label, value, good }) => (
                  <div key={label} className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-sm text-slate-400">{label}</span>
                    <span className={`text-sm font-medium ${good ? "text-emerald-400" : "text-amber-400"}`}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Problems Tab */}
        {activeTab === "problems" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-lg">All Problems</h2>
              <button className="btn-primary py-2 text-sm">
                <Plus size={14} /> Add Problem
              </button>
            </div>
            <div className="glass-card overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5 text-xs text-slate-500 uppercase">
                    <th className="text-left px-6 py-3">Title</th>
                    <th className="text-left px-6 py-3">Difficulty</th>
                    <th className="text-left px-6 py-3">Status</th>
                    <th className="text-right px-6 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {["Print Hello World", "Sum of Two Numbers", "Even or Odd", "Reverse a String"].map((title, i) => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/3">
                      <td className="px-6 py-4 text-sm text-slate-200">{title}</td>
                      <td className="px-6 py-4">
                        <span className={`difficulty-badge badge-${["beginner","beginner","easy","medium"][i]}`}>
                          {["beginner","beginner","easy","medium"][i]}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-xs text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full">Published</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2 justify-end">
                          <button className="p-1.5 glass-card hover:text-cyan-400 transition-colors"><Eye size={13} /></button>
                          <button className="p-1.5 glass-card hover:text-amber-400 transition-colors"><Edit size={13} /></button>
                          <button className="p-1.5 glass-card hover:text-rose-400 transition-colors"><Trash2 size={13} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-lg">User Management</h2>
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  placeholder="Search users..."
                  className="pl-8 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none"
                />
              </div>
            </div>
            <div className="glass-card overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5 text-xs text-slate-500 uppercase">
                    <th className="text-left px-6 py-3">User</th>
                    <th className="text-left px-6 py-3">Role</th>
                    <th className="text-left px-6 py-3">XP</th>
                    <th className="text-left px-6 py-3">Joined</th>
                    <th className="text-right px-6 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {MOCK_USERS.map((user, i) => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/3">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-violet-600 flex items-center justify-center text-black text-xs font-bold">
                            {user.name[0]}
                          </div>
                          <div>
                            <div className="text-sm font-medium text-slate-200">{user.name}</div>
                            <div className="text-xs text-slate-500">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${ROLE_COLORS[user.role as keyof typeof ROLE_COLORS]}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-cyan-400">{user.xp}</td>
                      <td className="px-6 py-4 text-sm text-slate-500">{user.joined}</td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-1.5 glass-card hover:text-amber-400 transition-colors"><Edit size={13} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* Contests Tab */}
        {activeTab === "contests" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-lg">Contest Management</h2>
              <button className="btn-primary py-2 text-sm">
                <Plus size={14} /> Create Contest
              </button>
            </div>
            <div className="glass-card p-8 text-center text-slate-500">
              <Trophy size={32} className="mx-auto mb-3 opacity-30" />
              <p>Contest management UI — connect to backend API to manage contests.</p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
