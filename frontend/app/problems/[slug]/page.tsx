"use client";
// ─────────────────────────────────────────────────────────────────────────────
// app/problems/[slug]/page.tsx — Problem Detail + Code Editor
//
// [slug] is a dynamic route segment. When you visit /problems/two-sum,
// Next.js passes { slug: "two-sum" } as params to this component.
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import {
  Play, Send, Lightbulb, BookOpen, CheckCircle2, X, Clock,
  ChevronDown, ChevronUp, Code2, Eye, Zap, Heart, Settings
} from "lucide-react";
import { Language } from "@/types";
import toast from "react-hot-toast";

// Monaco Editor is a large library — use dynamic import with ssr:false
// because it requires browser APIs not available during server rendering
const MonacoEditor = dynamic(() => import("@monaco-editor/react"), { ssr: false });

// ── Mock problem data ─────────────────────────────────────────────────────
const MOCK_PROBLEM = {
  _id: "3",
  title: "Even or Odd",
  slug: "even-or-odd",
  difficulty: "easy",
  topics: ["conditionals", "math"],
  xpReward: 30,
  description: `## Even or Odd

Given an integer **N**, determine if it is **Even** or **Odd**.

### Input
A single integer N on a line.

### Output
Print \`Even\` if N is divisible by 2, otherwise print \`Odd\`.

### Constraints
- -10⁶ ≤ N ≤ 10⁶`,
  examples: [
    { input: "4", output: "Even", explanation: "4 is divisible by 2" },
    { input: "7", output: "Odd", explanation: "7 leaves remainder 1 when divided by 2" },
  ],
  hints: [
    "The modulo operator % gives the remainder of division.",
    "If N % 2 equals 0, then N is divisible by 2 (even).",
    "Use an if-else: if N % 2 == 0 → print 'Even', else → print 'Odd'.",
  ],
  walkthrough: [
    { step: 1, title: "Read the input", content: "First, read the number N from input. In Python: n = int(input())" },
    { step: 2, title: "Check divisibility", content: "Use the modulo operator: n % 2 gives you the remainder when n is divided by 2." },
    { step: 3, title: "Print the result", content: "If remainder is 0 → Even. Otherwise → Odd." },
  ],
  starterCode: {
    python: "# Read input\nn = int(input())\n\n# TODO: Check if n is even or odd\n# Hint: use n % 2\n",
    cpp: "#include<bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    \n    // TODO: check even or odd\n    \n    return 0;\n}",
    c: "#include<stdio.h>\n\nint main() {\n    int n;\n    scanf(\"%d\", &n);\n    \n    // TODO: check even or odd\n    \n    return 0;\n}",
    java: "import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        \n        // TODO: check even or odd\n    }\n}",
    javascript: "const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\n\nrl.on('line', (line) => {\n    const n = parseInt(line.trim());\n    // TODO: check even or odd\n    rl.close();\n});",
  },
};

const LANGUAGE_OPTIONS: { value: Language; label: string }[] = [
  { value: "python", label: "Python 3" },
  { value: "cpp", label: "C++" },
  { value: "c", label: "C" },
  { value: "java", label: "Java" },
  { value: "javascript", label: "JavaScript" },
];

// Map our language names to Monaco editor language IDs
const MONACO_LANGUAGE_MAP: Record<Language, string> = {
  python: "python",
  cpp: "cpp",
  c: "c",
  java: "java",
  javascript: "javascript",
};

export default function ProblemDetailPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [language, setLanguage] = useState<Language>("python");
  const [code, setCode] = useState(MOCK_PROBLEM.starterCode.python);
  const [customInput, setCustomInput] = useState("4");
  const [output, setOutput] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState<"description" | "hints" | "walkthrough" | "editorial">("description");
  const [hintsRevealed, setHintsRevealed] = useState<number[]>([]);
  const [verdict, setVerdict] = useState<{ status: string; testsPassed?: number; totalTests?: number } | null>(null);

  // Update starter code when language changes
  useEffect(() => {
    setCode(MOCK_PROBLEM.starterCode[language] || "");
    setOutput(null);
    setVerdict(null);
  }, [language]);

  // Simulate running code (connects to backend in real version)
  const handleRun = async () => {
    setIsRunning(true);
    setVerdict(null);
    toast("Running your code...", { icon: "⚡" });

    // Simulate 1.5 second execution time
    await new Promise((r) => setTimeout(r, 1500));

    // Mock output
    setOutput(`Input: ${customInput}\nOutput: ${parseInt(customInput) % 2 === 0 ? "Even" : "Odd"}\n\n[Mock execution — connect backend for real output]`);
    setIsRunning(false);
    toast.success("Code executed!");
  };

  // Simulate submitting code
  const handleSubmit = async () => {
    setIsSubmitting(true);
    setOutput(null);
    toast("Judging your solution...", { icon: "⚖️" });

    await new Promise((r) => setTimeout(r, 2000));

    // Random verdict for demo
    const passed = Math.random() > 0.4;
    setVerdict({
      status: passed ? "Accepted" : "Wrong Answer",
      testsPassed: passed ? 4 : Math.floor(Math.random() * 3),
      totalTests: 4,
    });

    if (passed) {
      toast.success(`Accepted! +${MOCK_PROBLEM.xpReward} XP 🎉`);
    } else {
      toast.error("Wrong Answer. Check your logic.");
    }
    setIsSubmitting(false);
  };

  const revealHint = (index: number) => {
    if (!hintsRevealed.includes(index)) {
      setHintsRevealed((prev) => [...prev, index]);
    }
  };

  return (
    <div className="min-h-screen pt-16">
      <div className="flex h-[calc(100vh-64px)]">
        {/* ── LEFT PANEL: Problem Description ──────────────────────────── */}
        <div className="w-1/2 border-r border-white/5 flex flex-col overflow-hidden">
          {/* Problem Header */}
          <div className="p-4 border-b border-white/5">
            <div className="flex items-start justify-between gap-3 mb-3">
              <h1 className="text-xl font-black">{MOCK_PROBLEM.title}</h1>
              <div className="flex items-center gap-2">
                <span className={`difficulty-badge badge-${MOCK_PROBLEM.difficulty}`}>
                  {MOCK_PROBLEM.difficulty}
                </span>
                <span className="text-xs text-cyan-400/70 flex items-center gap-0.5">
                  <Zap size={11} /> {MOCK_PROBLEM.xpReward} XP
                </span>
              </div>
            </div>
            {/* Topics */}
            <div className="flex gap-1 flex-wrap">
              {MOCK_PROBLEM.topics.map((t) => (
                <span key={t} className="px-2 py-0.5 bg-white/5 rounded-full text-xs text-slate-500 capitalize">{t}</span>
              ))}
            </div>
          </div>

          {/* Tab Bar */}
          <div className="flex border-b border-white/5">
            {[
              { id: "description", label: "Problem", icon: Code2 },
              { id: "hints", label: "Hints", icon: Lightbulb },
              { id: "walkthrough", label: "Walkthrough", icon: Heart },
              { id: "editorial", label: "Editorial", icon: BookOpen },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as typeof activeTab)}
                className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium border-b-2 transition-colors ${
                  activeTab === id
                    ? "border-cyan-400 text-cyan-400"
                    : "border-transparent text-slate-500 hover:text-slate-300"
                }`}
              >
                <Icon size={13} /> {label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === "description" && (
              <div className="prose prose-invert prose-sm max-w-none">
                <div className="text-slate-300 leading-relaxed whitespace-pre-wrap text-sm">
                  {MOCK_PROBLEM.description}
                </div>

                {/* Examples */}
                <div className="mt-6 space-y-4">
                  {MOCK_PROBLEM.examples.map((ex, i) => (
                    <div key={i} className="glass-card p-4">
                      <p className="text-xs font-semibold text-slate-400 mb-2">Example {i + 1}</p>
                      <div className="space-y-1 font-mono text-sm">
                        <div><span className="text-slate-500">Input: </span><span className="text-cyan-300">{ex.input}</span></div>
                        <div><span className="text-slate-500">Output: </span><span className="text-emerald-300">{ex.output}</span></div>
                        {ex.explanation && <div className="text-xs text-slate-500 mt-2">{ex.explanation}</div>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "hints" && (
              <div className="space-y-3">
                <p className="text-sm text-slate-400 mb-4">
                  Reveal hints one at a time. Try to think first before revealing!
                </p>
                {MOCK_PROBLEM.hints.map((hint, i) => (
                  <div key={i} className="glass-card overflow-hidden">
                    {hintsRevealed.includes(i) ? (
                      <div className="p-4">
                        <p className="text-xs font-semibold text-amber-400 mb-2">Hint {i + 1}</p>
                        <p className="text-sm text-slate-300">{hint}</p>
                      </div>
                    ) : (
                      <button
                        onClick={() => revealHint(i)}
                        className="w-full p-4 text-left text-sm text-slate-500 hover:text-slate-300 flex items-center gap-2 transition-colors"
                      >
                        <Lightbulb size={14} className="text-amber-400" />
                        Click to reveal Hint {i + 1}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === "walkthrough" && (
              <div className="space-y-4">
                <p className="text-sm text-slate-400 mb-4">
                  A step-by-step guide to solving this problem.
                </p>
                {MOCK_PROBLEM.walkthrough.map((step) => (
                  <div key={step.step} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-cyan-400 flex items-center justify-center text-black text-xs font-bold shrink-0">
                      {step.step}
                    </div>
                    <div className="glass-card p-4 flex-1">
                      <h4 className="font-semibold text-sm mb-2 text-violet-300">{step.title}</h4>
                      <p className="text-sm text-slate-400">{step.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "editorial" && (
              <div className="text-sm text-slate-400 space-y-4">
                <p>Editorial will be unlocked after you attempt this problem.</p>
                <div className="glass-card p-4 border-amber-400/20">
                  <p className="text-amber-400 text-xs font-semibold">💡 Approach</p>
                  <p className="text-slate-300 mt-2">
                    Use the modulo operator (%) to check if a number is divisible by 2.
                    If n % 2 == 0, it is even. Otherwise, it is odd.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── RIGHT PANEL: Code Editor ───────────────────────────────────── */}
        <div className="w-1/2 flex flex-col overflow-hidden">
          {/* Editor Toolbar */}
          <div className="flex items-center justify-between px-4 py-2 border-b border-white/5">
            {/* Language Selector */}
            <select
              id="language-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-300 focus:outline-none focus:border-cyan-400/40"
            >
              {LANGUAGE_OPTIONS.map((lang) => (
                <option key={lang.value} value={lang.value} className="bg-[#1a1a2e]">
                  {lang.label}
                </option>
              ))}
            </select>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button
                id="run-code-btn"
                onClick={handleRun}
                disabled={isRunning || isSubmitting}
                className="flex items-center gap-1.5 px-4 py-1.5 bg-emerald-400/10 hover:bg-emerald-400/20 text-emerald-400 border border-emerald-400/20 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
              >
                {isRunning ? (
                  <div className="w-3 h-3 border border-emerald-400/30 border-t-emerald-400 rounded-full animate-spin" />
                ) : (
                  <Play size={13} />
                )}
                Run
              </button>
              <button
                id="submit-code-btn"
                onClick={handleSubmit}
                disabled={isRunning || isSubmitting}
                className="btn-primary py-1.5 px-4 text-sm disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="w-3 h-3 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                ) : (
                  <Send size={13} />
                )}
                Submit
              </button>
            </div>
          </div>

          {/* Monaco Editor */}
          <div className="flex-1 overflow-hidden">
            <MonacoEditor
              height="100%"
              language={MONACO_LANGUAGE_MAP[language]}
              value={code}
              onChange={(value) => setCode(value || "")}
              theme="vs-dark"
              options={{
                fontSize: 14,
                fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                minimap: { enabled: false },
                lineNumbers: "on",
                roundedSelection: true,
                scrollBeyondLastLine: false,
                automaticLayout: true,
                padding: { top: 16, bottom: 16 },
                tabSize: 4,
              }}
            />
          </div>

          {/* Output / Custom Input Panel */}
          <div className="h-52 border-t border-white/5 flex flex-col">
            {/* Panel Tab */}
            <div className="flex items-center gap-4 px-4 py-2 border-b border-white/5">
              <span className="text-xs font-semibold text-slate-400">Custom Input</span>
              <span className="text-xs font-semibold text-slate-400 ml-4">Output</span>
            </div>

            <div className="flex flex-1 overflow-hidden">
              {/* Custom Input */}
              <div className="w-1/3 border-r border-white/5 p-3">
                <textarea
                  id="custom-input"
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  placeholder="Enter test input..."
                  className="w-full h-full bg-transparent text-sm font-mono text-slate-300 resize-none focus:outline-none placeholder:text-slate-700"
                />
              </div>

              {/* Output */}
              <div className="flex-1 p-3 overflow-y-auto">
                {/* Verdict */}
                {verdict && (
                  <div className={`flex items-center gap-2 mb-2 text-sm font-semibold ${
                    verdict.status === "Accepted" ? "text-emerald-400" : "text-rose-400"
                  }`}>
                    {verdict.status === "Accepted" ? <CheckCircle2 size={14} /> : <X size={14} />}
                    {verdict.status}
                    {verdict.testsPassed !== undefined && (
                      <span className="text-xs font-normal text-slate-500">
                        ({verdict.testsPassed}/{verdict.totalTests} test cases)
                      </span>
                    )}
                  </div>
                )}

                {/* Output text */}
                {output ? (
                  <pre className="text-xs font-mono text-slate-300 whitespace-pre-wrap">{output}</pre>
                ) : (
                  <p className="text-xs text-slate-600">Click &quot;Run&quot; to see output here</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
