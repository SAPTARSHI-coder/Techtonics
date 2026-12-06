// ─────────────────────────────────────────────────────────────────────────────
// types/index.ts — TypeScript type definitions for TECHTONICS
//
// "Types" in TypeScript are contracts — they tell you exactly what shape
// a piece of data must have. This prevents bugs and gives you autocomplete.
//
// Example: If you have a `User` type, you know EXACTLY what fields it has.
// ─────────────────────────────────────────────────────────────────────────────

// ── User ─────────────────────────────────────────────────────────────────────
export interface User {
  id: string;
  name: string;
  email: string;
  role: "student" | "instructor" | "admin";
  avatar?: string;
  bio?: string;
  institution?: string;
  xp: number;
  level: number;
  streak: {
    current: number;
    longest: number;
    lastActiveDate: string | null;
  };
  badges: Badge[];
  settings: UserSettings;
  solvedCount?: number;
  createdAt?: string;
}

export interface UserSettings {
  beginnerMode: boolean;
  theme: "dark" | "light";
  preferredLanguage: Language;
}

// ── Problem ───────────────────────────────────────────────────────────────────
export type Difficulty = "beginner" | "easy" | "medium" | "hard";
export type Language = "c" | "cpp" | "python" | "java" | "javascript";

export interface Problem {
  _id: string;
  title: string;
  slug: string;
  description: string;
  constraints?: string;
  difficulty: Difficulty;
  topics: string[];
  examples: Example[];
  testCases?: TestCase[];
  hints: string[];
  editorial?: string;
  walkthrough?: WalkthroughStep[];
  starterCode?: Record<Language, string>;
  stats: {
    totalSubmissions: number;
    acceptedSubmissions: number;
  };
  xpReward: number;
  isPublished: boolean;
  createdAt: string;
}

export interface Example {
  input: string;
  output: string;
  explanation?: string;
}

export interface TestCase {
  input: string;
  expectedOutput: string;
  isPublic: boolean;
  explanation?: string;
}

export interface WalkthroughStep {
  step: number;
  title: string;
  content: string;
  codeSnippet?: string;
}

// ── Submission ─────────────────────────────────────────────────────────────
export type Verdict =
  | "Accepted"
  | "Wrong Answer"
  | "Time Limit Exceeded"
  | "Compilation Error"
  | "Runtime Error"
  | "Pending";

export interface Submission {
  id: string;
  verdict: Verdict;
  runtime: number;
  memory: number;
  testsPassed: number;
  totalTests: number;
  errorMessage?: string;
  language: Language;
  code: string;
  createdAt: string;
  problem?: Pick<Problem, "title" | "slug" | "difficulty">;
}

// ── Contest ────────────────────────────────────────────────────────────────
export interface Contest {
  _id: string;
  title: string;
  description: string;
  startTime: string;
  endTime: string;
  type: "beginner" | "regular" | "advanced";
  problems: ContestProblem[];
  participants: ContestParticipant[];
  isPublished: boolean;
  rules?: string;
  createdAt: string;
}

export interface ContestProblem {
  problem: Pick<Problem, "_id" | "title" | "slug" | "difficulty">;
  points: number;
  order: number;
}

export interface ContestParticipant {
  user: Pick<User, "id" | "name" | "avatar">;
  score: number;
  penalty: number;
  solvedProblems: Array<{
    problem: string;
    solvedAt: string;
    attempts: number;
  }>;
}

// ── Gamification ──────────────────────────────────────────────────────────
export interface Badge {
  name: string;
  icon: string;
  earnedAt: string;
  description: string;
}

// ── Analytics ─────────────────────────────────────────────────────────────
export interface UserAnalytics {
  totalSubmissions: number;
  acceptedSubmissions: number;
  accuracy: number;
  solvedCount: number;
  solvedByDifficulty: {
    beginner: number;
    easy: number;
    medium: number;
    hard: number;
  };
  heatmapData: Array<{
    _id: string;  // date string "2024-01-15"
    count: number;
  }>;
}

// ── API Response wrapper ───────────────────────────────────────────────────
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

// ── Pagination ────────────────────────────────────────────────────────────
export interface Pagination {
  total: number;
  page: number;
  pages: number;
  limit: number;
}
