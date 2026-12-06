// ─────────────────────────────────────────────────────────────────────────────
// seed.js — Populates the database with starter data
//
// Run this script ONCE after setting up your MongoDB:
//   node src/utils/seed.js
//
// It will create:
//   - 1 admin user
//   - 1 instructor user
//   - 1 student user
//   - 5 sample problems (beginner to medium)
// ─────────────────────────────────────────────────────────────────────────────

require("dotenv").config({ path: "../../.env" }); // load .env from backend root
const mongoose = require("mongoose");
const User = require("../models/User");
const Problem = require("../models/Problem");

const connectDB = require("../config/db");

const seedData = async () => {
  await connectDB();

  console.log("🌱 Seeding database...");

  // Clear existing data
  await User.deleteMany({});
  await Problem.deleteMany({});

  // ── Create Users ──────────────────────────────────────────────────────
  const admin = await User.create({
    name: "Admin User",
    email: "admin@techtonics.dev",
    password: "admin123",
    role: "admin",
    xp: 9999,
    level: 20,
  });

  const instructor = await User.create({
    name: "Dr. Priya Sharma",
    email: "instructor@techtonics.dev",
    password: "instructor123",
    role: "instructor",
    bio: "Computer Science professor specializing in beginner education.",
    institution: "Delhi Technical University",
    xp: 5000,
    level: 10,
  });

  const student = await User.create({
    name: "Ravi Kumar",
    email: "student@techtonics.dev",
    password: "student123",
    role: "student",
    bio: "Commerce student learning to code!",
    institution: "St. Xavier's College",
    xp: 150,
    level: 1,
    streak: { current: 3, longest: 5 },
  });

  console.log("✅ Users created");

  // ── Create Problems ───────────────────────────────────────────────────
  const problems = [
    {
      title: "Print Hello World",
      slug: "print-hello-world",
      description: `## Print Hello World

Write a program that prints **Hello, World!** to the console.

This is the most classic first program in any programming language. It teaches you how to output text.

### Why this problem?
Every programmer's journey starts here. Don't worry, it's just one line!`,
      difficulty: "beginner",
      topics: ["output", "basics"],
      constraints: "No input required.",
      examples: [
        {
          input: "(no input)",
          output: "Hello, World!",
          explanation: "Simply print the text exactly as shown.",
        },
      ],
      testCases: [
        { input: "", expectedOutput: "Hello, World!", isPublic: true },
      ],
      hints: [
        "Use the print function in Python: print('Hello, World!')",
        "In C++, use: cout << \"Hello, World!\" << endl;",
        "In Java, use: System.out.println(\"Hello, World!\");",
      ],
      editorial: `## Solution\n\n**Python:**\n\`\`\`python\nprint("Hello, World!")\n\`\`\`\n\n**C++:**\n\`\`\`cpp\n#include<iostream>\nusing namespace std;\nint main() {\n    cout << "Hello, World!" << endl;\n    return 0;\n}\n\`\`\``,
      walkthrough: [
        {
          step: 1,
          title: "Understand the task",
          content: "We need to display text on the screen. In programming, we call this 'printing to the console' or 'printing to standard output'.",
        },
        {
          step: 2,
          title: "Use a print statement",
          content: "Every language has a way to show output. In Python, it's the `print()` function.",
          codeSnippet: 'print("Hello, World!")',
        },
      ],
      xpReward: 10,
      isPublished: true,
      createdBy: instructor._id,
    },
    {
      title: "Sum of Two Numbers",
      slug: "sum-of-two-numbers",
      description: `## Sum of Two Numbers

Given two integers **A** and **B**, print their sum.

### Input
Two space-separated integers A and B.

### Output
Print the sum A + B.`,
      difficulty: "beginner",
      topics: ["math", "basics", "variables"],
      constraints: "-1000 ≤ A, B ≤ 1000",
      examples: [
        { input: "3 5", output: "8", explanation: "3 + 5 = 8" },
        { input: "-2 10", output: "8", explanation: "-2 + 10 = 8" },
      ],
      testCases: [
        { input: "3 5", expectedOutput: "8", isPublic: true },
        { input: "-2 10", expectedOutput: "8", isPublic: true },
        { input: "0 0", expectedOutput: "0", isPublic: false },
        { input: "1000 -1000", expectedOutput: "0", isPublic: false },
      ],
      hints: [
        "First, read two numbers from input.",
        "In Python: a, b = map(int, input().split())",
        "Then print the result: print(a + b)",
      ],
      xpReward: 20,
      isPublished: true,
      createdBy: instructor._id,
    },
    {
      title: "Even or Odd",
      slug: "even-or-odd",
      description: `## Even or Odd

Given an integer **N**, determine if it is **Even** or **Odd**.

### Input
A single integer N.

### Output
Print "Even" if N is divisible by 2, otherwise print "Odd".`,
      difficulty: "easy",
      topics: ["conditionals", "math", "basics"],
      constraints: "-10^6 ≤ N ≤ 10^6",
      examples: [
        { input: "4", output: "Even", explanation: "4 is divisible by 2" },
        { input: "7", output: "Odd", explanation: "7 is not divisible by 2" },
      ],
      testCases: [
        { input: "4", expectedOutput: "Even", isPublic: true },
        { input: "7", expectedOutput: "Odd", isPublic: true },
        { input: "0", expectedOutput: "Even", isPublic: false },
        { input: "-3", expectedOutput: "Odd", isPublic: false },
      ],
      hints: [
        "The modulo operator (%) gives the remainder of division.",
        "If N % 2 equals 0, then N is even.",
        "Use an if-else statement.",
      ],
      xpReward: 30,
      isPublished: true,
      createdBy: instructor._id,
    },
    {
      title: "Find Maximum of Three Numbers",
      slug: "find-maximum-of-three",
      description: `## Find Maximum of Three Numbers

Given three integers **A**, **B**, and **C**, find and print the largest among them.`,
      difficulty: "easy",
      topics: ["conditionals", "variables"],
      constraints: "-10^9 ≤ A, B, C ≤ 10^9",
      examples: [
        { input: "3 7 2", output: "7", explanation: "7 is the largest" },
        { input: "-1 -5 -3", output: "-1", explanation: "-1 is least negative, so it's the largest" },
      ],
      testCases: [
        { input: "3 7 2", expectedOutput: "7", isPublic: true },
        { input: "-1 -5 -3", expectedOutput: "-1", isPublic: true },
        { input: "10 10 5", expectedOutput: "10", isPublic: false },
      ],
      hints: [
        "Compare A with B first, then compare the result with C.",
        "You can use Python's built-in max() function: print(max(a, b, c))",
        "Try writing it with if-elif-else for practice.",
      ],
      xpReward: 40,
      isPublished: true,
      createdBy: instructor._id,
    },
    {
      title: "Reverse a String",
      slug: "reverse-a-string",
      description: `## Reverse a String

Given a string **S**, print it in reverse order.

### Example
Input: \`hello\`  
Output: \`olleh\``,
      difficulty: "medium",
      topics: ["strings", "loops"],
      constraints: "1 ≤ |S| ≤ 1000. S contains only lowercase letters.",
      examples: [
        { input: "hello", output: "olleh" },
        { input: "abcde", output: "edcba" },
      ],
      testCases: [
        { input: "hello", expectedOutput: "olleh", isPublic: true },
        { input: "abcde", expectedOutput: "edcba", isPublic: true },
        { input: "a", expectedOutput: "a", isPublic: false },
        { input: "racecar", expectedOutput: "racecar", isPublic: false },
      ],
      hints: [
        "In Python, strings can be reversed using slicing: s[::-1]",
        "You can also use a loop to build the reversed string character by character.",
        "In C++, use the reverse() function from <algorithm>.",
      ],
      xpReward: 60,
      isPublished: true,
      createdBy: instructor._id,
    },
  ];

  await Problem.insertMany(problems);
  console.log("✅ Problems created");

  console.log(`
  ────────────────────────────────────────
  ✅ Database seeded successfully!
  
  Test accounts:
  📧 admin@techtonics.dev    | 🔑 admin123
  📧 instructor@techtonics.dev | 🔑 instructor123
  📧 student@techtonics.dev  | 🔑 student123
  
  5 problems created from Beginner → Medium
  ────────────────────────────────────────
  `);

  process.exit(0);
};

seedData().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
