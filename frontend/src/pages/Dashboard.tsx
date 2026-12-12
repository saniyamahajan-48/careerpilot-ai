
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  GraduationCap,
  LogOut,
  FileText,
  Briefcase,
  Target,
  ChartNoAxesColumn,
  MessagesSquare,
  ClipboardList,
  Mail,
  LoaderCircle,
} from "lucide-react";

import { useAuth } from "../hooks/useAuth";
import { logoutUser } from "../services/authService";
import VerifiedUser from "../components/VerifiedUser";

const modules = [
  {
    title: "AI Resume Analysis",
    description: "Analyze your resume and improve its quality.",
    icon: FileText,
    color: "text-indigo-400",
    background: "bg-indigo-500/10",
  },
  {
    title: "Job Discovery",
    description: "Explore relevant jobs and internships.",
    icon: Briefcase,
    color: "text-blue-400",
    background: "bg-blue-500/10",
  },
  {
    title: "Intelligent Job Matching",
    description: "Discover opportunities matching your skills.",
    icon: Target,
    color: "text-green-400",
    background: "bg-green-500/10",
  },
  {
    title: "Skill Gap Analysis",
    description: "Identify missing skills and learning opportunities.",
    icon: ChartNoAxesColumn,
    color: "text-yellow-400",
    background: "bg-yellow-500/10",
  },
  {
    title: "Interview Preparation",
    description: "Prepare for interviews with AI assistance.",
    icon: MessagesSquare,
    color: "text-purple-400",
    background: "bg-purple-500/10",
  },
  {
    title: "Application Tracker",
    description: "Manage and track your job applications.",
    icon: ClipboardList,
    color: "text-teal-400",
    background: "bg-teal-500/10",
  },
];

export default function Dashboard() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");

  const handleLogout = async () => {
    setError("");

    try {
      setLoggingOut(true);

      await logoutUser();

      navigate("/login", { replace: true });
    } catch {
      setError("Unable to log out. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Navigation Bar */}
      <header className="border-b border-slate-800 bg-slate-900">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <div className="flex items-center gap-3">
            <GraduationCap
              size={32}
              className="text-indigo-400"
            />

            <span className="text-xl font-bold">
              CareerPilot
              <span className="text-indigo-400"> AI</span>
            </span>
          </div>

          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm transition hover:bg-slate-700 disabled:opacity-60"
          >
            {loggingOut ? (
              <LoaderCircle
                size={18}
                className="animate-spin"
              />
            ) : (
              <LogOut size={18} />
            )}

            {loggingOut ? "Logging out..." : "Logout"}
          </button>

        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-6 py-10">

        {error && (
          <div
            role="alert"
            className="mb-6 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-red-400"
          >
            {error}
          </div>
        )}

        {/* Welcome Section */}
        <section className="rounded-2xl border border-indigo-500/20 bg-gradient-to-r from-indigo-950 to-slate-900 p-6 sm:p-8">

          <p className="mb-2 text-sm font-medium text-indigo-400">
            YOUR PERSONAL CAREER ASSISTANT
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            Welcome, {currentUser?.displayName || "User"}! 👋
          </h1>

          <p className="mt-3 text-slate-300">
            Let's take the next step in your career journey.
          </p>

          <div className="mt-5 flex items-center gap-2 break-all text-sm text-slate-400">
            <Mail size={17} className="shrink-0" />
            {currentUser?.email}
          </div>

        </section>

        {/* Backend Authentication Verification - Day 4 */}
        <section className="mt-8">
          <VerifiedUser />
        </section>

        {/* Career Modules */}
        <section className="mt-10">

          <h2 className="text-2xl font-bold">
            Your Career Tools
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Everything you need to build a successful career.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {modules.map((module) => {
              const Icon = module.icon;

              return (
                <div
                  key={module.title}
                  className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-indigo-500/40"
                >

                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${module.background}`}
                  >
                    <Icon
                      size={25}
                      className={module.color}
                    />
                  </div>

                  <h3 className="text-lg font-semibold">
                    {module.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {module.description}
                  </p>

                  <span className="mt-5 inline-block rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-400">
                    Coming Soon
                  </span>

                </div>
              );
            })}

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="mt-10 border-t border-slate-800 px-6 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} CareerPilot AI.
        Your AI-powered career assistant.
      </footer>

    </div>
  );
}
