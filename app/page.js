"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import {
  Calendar,
  Shield,
  Zap,
  Users,
  ArrowRight,
  Moon,
  Sun,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { toggleTheme, initTheme } from "@/store/slices/themeSlice";

const features = [
  {
    icon: Calendar,
    title: "Smart Scheduling",
    description: "Manage appointments with intuitive scheduling and real-time updates.",
  },
  {
    icon: Zap,
    title: "AI-Powered Insights",
    description: "Gemini AI analyzes symptoms and suggests departments automatically.",
  },
  {
    icon: Shield,
    title: "Role-Based Access",
    description: "Secure RBAC for admins, receptionists, and doctors.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Live notifications keep admins informed of new appointments.",
  },
];

export default function LandingPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { isAuthenticated, isInitialized } = useSelector((state) => state.auth);
  const { mode } = useSelector((state) => state.theme);

  useEffect(() => {
    dispatch(initTheme());
  }, [dispatch]);

  useEffect(() => {
    if (isInitialized && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isInitialized, isAuthenticated, router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-6 lg:px-8">
        <span className="text-2xl font-bold text-blue-600">AMS</span>
        <div className="flex items-center gap-3">
          <button
            onClick={() => dispatch(toggleTheme())}
            className="rounded-lg p-2 text-slate-600 hover:bg-white/50 dark:text-slate-300"
          >
            {mode === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <Link
            href="/login"
            className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 hover:bg-white/50 dark:text-slate-300"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Get Started
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-4 py-20 text-center lg:px-8 lg:py-32">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl dark:text-white">
          Appointment Management
          <span className="block text-blue-600">Made Simple</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
          Streamline healthcare scheduling with AI-powered triage, real-time
          notifications, and role-based access control.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/register"
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-700"
          >
            Start Free <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href="/login"
            className="rounded-xl border border-slate-300 bg-white px-8 py-3 text-base font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          >
            Sign In
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-900/30">
                  <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500 dark:border-slate-800">
        &copy; {new Date().getFullYear()} Appointment Management System
      </footer>
    </div>
  );
}
