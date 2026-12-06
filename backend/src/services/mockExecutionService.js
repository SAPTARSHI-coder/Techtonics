// ─────────────────────────────────────────────────────────────────────────────
// mockExecutionService.js — Simulates code execution WITHOUT any external API
//
// This is a MOCK (fake) code runner. It doesn't actually run user code.
// It simulates results so the platform looks and feels real.
//
// HOW TO UPGRADE: When you're ready to use Judge0 API, replace the
// executeCode() function with a real HTTP call to the Judge0 endpoint.
// Everything else (routes, controller, frontend) stays the same.
//
// Think of this as a "placeholder engine" — the interface is the same,
// only the implementation changes later.
// ─────────────────────────────────────────────────────────────────────────────

// Simulate a delay like real code execution
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// ── Language info ─────────────────────────────────────────────────────────
const LANGUAGE_INFO = {
  c: { name: "C (GCC)", version: "9.2.0", id: 50 },
  cpp: { name: "C++ (GCC)", version: "9.2.0", id: 54 },
  python: { name: "Python 3", version: "3.8.1", id: 71 },
  java: { name: "Java (OpenJDK)", version: "13.0.1", id: 62 },
  javascript: { name: "JavaScript (Node.js)", version: "12.14.0", id: 63 },
};

// ── runCode ───────────────────────────────────────────────────────────────
// Simulates the "Run" button — user sees output for their custom input
// Returns: { output, runtime, memory, status }
const runCode = async (code, language, customInput = "") => {
  // Simulate execution delay (0.5 to 2 seconds)
  const executionTime = Math.random() * 1500 + 500;
  await delay(executionTime);

  const langInfo = LANGUAGE_INFO[language] || LANGUAGE_INFO.python;

  // Basic compile error simulation
  // Check for obvious syntax errors (very basic heuristic)
  const hasObviousSyntaxError = detectBasicSyntaxError(code, language);

  if (hasObviousSyntaxError) {
    return {
      status: "Compilation Error",
      output: "",
      errorMessage: `${langInfo.name}: SyntaxError: invalid syntax\n  File "solution.${language}", line 1\nPlease check your code for syntax errors.`,
      runtime: 0,
      memory: 0,
    };
  }

  // Generate a plausible mock output
  const mockOutput = generateMockOutput(code, language, customInput);

  return {
    status: "OK",
    output: mockOutput,
    errorMessage: "",
    runtime: Math.round(executionTime),  // ms
    memory: Math.round(Math.random() * 2000 + 1000), // KB
  };
};

// ── judgeCode ─────────────────────────────────────────────────────────────
// Simulates the "Submit" button — runs code against test cases
// Returns: { verdict, testsPassed, totalTests, runtime, memory, details }
const judgeCode = async (code, language, testCases, problem) => {
  await delay(Math.random() * 2000 + 1000);

  const totalTests = testCases.length;
  const langInfo = LANGUAGE_INFO[language];

  // Simulate compile error for empty/very short code
  if (!code || code.trim().length < 10) {
    return {
      verdict: "Compilation Error",
      testsPassed: 0,
      totalTests,
      runtime: 0,
      memory: 0,
      errorMessage: "No meaningful code found. Please write your solution.",
      details: [],
    };
  }

  // Simulate results per test case
  // In a real system, each test case would be actually executed
  const details = [];
  let testsPassed = 0;

  // For demo: pass rate depends on code length (longer = more likely correct)
  // This is purely for simulation — replace entirely with real Judge0 later
  const codeQualityScore = Math.min(code.trim().length / 200, 1);
  const basePassRate = 0.5 + codeQualityScore * 0.4;

  for (let i = 0; i < totalTests; i++) {
    const passed = Math.random() < basePassRate;
    if (passed) testsPassed++;

    details.push({
      testCase: i + 1,
      status: passed ? "Passed" : "Wrong Answer",
      // Don't reveal hidden test case inputs/outputs to users
      isPublic: testCases[i]?.isPublic || false,
    });
  }

  const verdict =
    testsPassed === totalTests
      ? "Accepted"
      : testsPassed === 0
      ? "Wrong Answer"
      : "Wrong Answer"; // Partial is still WA

  return {
    verdict,
    testsPassed,
    totalTests,
    runtime: Math.round(Math.random() * 300 + 50),
    memory: Math.round(Math.random() * 2000 + 1000),
    errorMessage: "",
    details,
    language: langInfo,
  };
};

// ── Helper: Basic syntax error detection ─────────────────────────────────
// Very simple heuristic — not a real parser
const detectBasicSyntaxError = (code, language) => {
  if (!code || code.trim().length === 0) return true;

  // Python: unclosed parenthesis count
  if (language === "python") {
    const opens = (code.match(/\(/g) || []).length;
    const closes = (code.match(/\)/g) || []).length;
    if (Math.abs(opens - closes) > 3) return true;
  }

  return false;
};

// ── Helper: Generate plausible mock output ────────────────────────────────
const generateMockOutput = (code, language, input) => {
  // If input is provided, acknowledge it
  if (input) {
    return `[Mock Output]\nInput received: ${input.substring(0, 50)}${input.length > 50 ? "..." : ""}\n\nYour code ran successfully. Connect Judge0 API for real execution.`;
  }

  const mockOutputs = {
    python: "Hello, World!\n[Mock: Connect Judge0 for real output]",
    javascript: "Hello, World!\n[Mock: Connect Judge0 for real output]",
    cpp: "Hello, World!\n[Mock: Connect Judge0 for real output]",
    c: "Hello, World!\n[Mock: Connect Judge0 for real output]",
    java: "Hello, World!\n[Mock: Connect Judge0 for real output]",
  };

  return mockOutputs[language] || "[Mock output — no real execution]";
};

module.exports = { runCode, judgeCode, LANGUAGE_INFO };
