// ─────────────────────────────────────────────────────────────────────────────
// app/layout.tsx — Root Layout
//
// In Next.js App Router, layout.tsx wraps ALL pages.
// This is where you put things that appear on every page:
// - Fonts, meta tags
// - The Navbar
// - Toast notifications
// - Any providers (context, state)
// ─────────────────────────────────────────────────────────────────────────────

import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/layout/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "TECHTONICS — Code Without Fear",
    template: "%s | TECHTONICS",
  },
  description:
    "Empowering every student to learn coding without fear. A beginner-first competitive programming platform for interdisciplinary learners.",
  keywords: [
    "coding education",
    "competitive programming",
    "beginner friendly",
    "learn to code",
    "TECHTONICS",
  ],
  openGraph: {
    title: "TECHTONICS — Code Without Fear",
    description: "Beginner-first competitive programming platform",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="animated-bg min-h-screen">
        {/* Navbar appears on every page */}
        <Navbar />

        {/* Main content area */}
        <main>{children}</main>

        {/* Toast notifications — for success/error messages */}
        {/* react-hot-toast renders toasts at the top right */}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#1a1a2e",
              color: "#f1f5f9",
              border: "1px solid rgba(0, 245, 255, 0.2)",
              borderRadius: "12px",
              fontFamily: "Inter, sans-serif",
            },
            success: {
              iconTheme: { primary: "#10b981", secondary: "#0a0a0f" },
            },
            error: {
              iconTheme: { primary: "#f43f5e", secondary: "#0a0a0f" },
            },
          }}
        />
      </body>
    </html>
  );
}
