<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Express](https://img.shields.io/badge/Express-Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

# 🚀 TECHTONICS

**Empowering every student — across arts, commerce, science, and engineering — to learn programming and competitive problem solving without fear.**

</div>

---

## 💡 What is TECHTONICS?

**TECHTONICS** pairs the approachable guided progression of **Duolingo** with the interactive problem-solving workflow of **LeetCode** — built specifically to remove intimidation for absolute beginners and non-CS learners:

| Audience | What They Get |
|---|---|
| **Complete Beginners** | Fear-Free Mode, step-by-step guided walkthroughs, and progressive hints |
| **Interdisciplinary Students** | Beginner-friendly tracks and accessible starter problems |
| **Instructors** | Problem authoring, contest creation, and learner analytics |
| **Admins** | Platform management dashboard for users and problem banks |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion |
| **State & Client** | Zustand (persisted auth store) + Axios (`lib/api.ts`) |
| **Code Editor & Charts** | Monaco Editor + Recharts |
| **Backend API** | Node.js + Express.js + JWT + `bcryptjs` |
| **Database** | MongoDB + Mongoose (`User`, `Problem`, `Submission`, `Contest`) |
| **Execution Engine** | Mock runner (`mockExecutionService.js` — upgradeable to Judge0) |

---

## 📁 Project Structure

```text
Techtonics/
├── frontend/                        # Next.js App Router Frontend
│   ├── app/
│   │   ├── page.tsx                 # Landing page
│   │   ├── (auth)/login & register/ # Authentication pages
│   │   ├── dashboard/               # Student dashboard
│   │   ├── beginner/                # Fear-Free learning path
│   │   ├── problems/ & [slug]/      # Problem library & Monaco editor workspace
│   │   ├── contests/                # Contests list
│   │   ├── analytics/               # Radar, bar, and submission heatmap charts
│   │   └── admin/                   # Admin management panel
│   ├── components/layout/Navbar.tsx # Responsive navigation bar
│   ├── lib/api.ts                   # Typed Axios API client
│   ├── store/authStore.ts           # Zustand auth state
│   └── types/index.ts               # Shared TypeScript interfaces
│
└── backend/                         # Express + Mongoose REST API
    ├── server.js                    # API entry point
    └── src/
        ├── config/db.js             # MongoDB connection
        ├── models/                  # User, Problem, Submission, Contest schemas
        ├── middleware/auth.js       # JWT protect & role guards
        ├── controllers/             # Auth, Problem, and Submission logic
        ├── routes/                  # auth, problems, submissions, contests, users, admin
        ├── services/                # mockExecutionService.js
        └── utils/seed.js            # Sample users & starter problems seeder
```

---

## 🚦 Implementation Status

> **Current Stage:** Active Full-Stack Prototype (UI & Backend Built · Live Wiring Pending)

- ✅ **Implemented:**
  - Full backend Express API (`User`, `Problem`, `Submission`, `Contest` models, JWT auth, controllers, routes, and database seed script)
  - Complete frontend UI across Landing, Login/Register, Dashboard, Problems list + Monaco Editor (`[slug]`), Beginner Mode, Analytics (`Recharts`), Contests list, and Admin panel
- 🔧 **In Progress / Remaining:**
  - Connect frontend pages to `lib/api.ts` (pages currently render `MOCK_*` preview datasets)
  - Implement live contest room (`/contests/[id]`) and full contest route handlers (`backend/src/routes/contests.js`)
  - Replace `mockExecutionService.js` with real sandboxed execution via Judge0 API
  - Configure production deployment (Frontend → Vercel, Backend → Render + MongoDB Atlas)

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local instance or MongoDB Atlas)

### 1. Setup Backend

```bash
cd backend
cp .env.example .env
# Edit .env with your MONGO_URI and JWT_SECRET
npm install
npm run seed      # Optional: seeds admin, instructor, student accounts & 5 starter problems
npm run dev       # Runs on http://localhost:5000
```

**Seeded Test Accounts:**

| Email | Password | Role |
|---|---|---|
| `admin@techtonics.dev` | `admin123` | Admin |
| `instructor@techtonics.dev` | `instructor123` | Instructor |
| `student@techtonics.dev` | `student123` | Student |

### 2. Setup Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev       # Runs on http://localhost:3000
```

---

## 🔌 API Reference

| Group | Endpoints |
|---|---|
| **Auth** | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `PUT /api/auth/update-profile` |
| **Problems** | `GET /api/problems`, `GET /api/problems/:slug`, `POST /api/problems`, `PUT /api/problems/:id`, `DELETE /api/problems/:id` |
| **Submissions** | `POST /api/submissions/run`, `POST /api/submissions/submit`, `GET /api/submissions/my` |
| **Contests** | `GET /api/contests`, `GET /api/contests/:id`, `POST /api/contests`, `POST /api/contests/:id/register` |

---

<div align="center">
  <em>Built with ❤️ by <a href="https://github.com/SAPTARSHI-coder">Saptarshi Sadhu</a> for every student told coding wasn't for them.</em>
</div>
