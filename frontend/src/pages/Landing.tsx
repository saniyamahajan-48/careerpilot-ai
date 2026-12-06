
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import BackendStatus from "../components/BackendStatus";

import {
  GraduationCap,
  ArrowRight,
  FileText,
  Briefcase,
  Target,
  Brain,
  Sparkles,
  ChartNoAxesColumn,
} from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "AI Resume Analysis",
    description:
      "Analyze your resume and receive personalized recommendations to improve your profile.",
  },
  {
    icon: Briefcase,
    title: "Job Discovery",
    description:
      "Explore relevant jobs and internships based on your interests and qualifications.",
  },
  {
    icon: Target,
    title: "Skill Gap Analysis",
    description:
      "Identify missing skills and discover what you need to learn for your desired role.",
  },
  {
    icon: Brain,
    title: "Interview Preparation",
    description:
      "Practice personalized interview questions and improve your confidence with AI.",
  },
  {
    icon: Sparkles,
    title: "Intelligent Job Matching",
    description:
      "Discover career opportunities that match your skills, experience and goals.",
  },
  {
    icon: ChartNoAxesColumn,
    title: "Application Tracker",
    description:
      "Manage your job applications and track your progress in one organized dashboard.",
  },
];

function Landing() {
  const { currentUser, loading } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Navigation Bar */}
      <nav className="border-b border-slate-800">

        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">

          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-2"
          >
            <GraduationCap className="h-8 w-8 text-indigo-400" />

            <span className="text-xl font-bold">
              CareerPilot AI
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden items-center gap-8 text-slate-300 md:flex">

            <a
              href="#home"
              className="hover:text-white"
            >
              Home
            </a>

            <a
              href="#features"
              className="hover:text-white"
            >
              Features
            </a>

          </div>

          {/* Authentication Buttons */}
          <div className="flex items-center gap-3">

            {/* Login Button */}
            {!loading && !currentUser && (
              <Link
                to="/login"
                className="rounded-lg border border-slate-700 px-5 py-2.5 font-medium text-white transition hover:bg-slate-800"
              >
                Login
              </Link>
            )}

            {/* Get Started / Dashboard Button */}
            {!loading && (
              <Link
                to={currentUser ? "/dashboard" : "/register"}
                className="rounded-lg bg-indigo-600 px-5 py-2.5 font-medium transition hover:bg-indigo-700"
              >
                {currentUser ? "Dashboard" : "Get Started"}
              </Link>
            )}

          </div>

        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="mx-auto max-w-7xl px-6 py-28 text-center"
      >

        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">

          <Sparkles size={16} />

          Your AI-powered career companion

        </div>

        <h1 className="mt-8 text-4xl font-bold leading-tight md:text-7xl">

          Your Career Journey.

          <span className="block text-indigo-400">
            Powered by AI.
          </span>

        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">

          Discover opportunities, optimize your resume,
          bridge skill gaps and prepare for your dream job
          with intelligent career guidance.

        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">

          {/* Hero Get Started / Dashboard Button */}
          {!loading && (
            <Link
              to={currentUser ? "/dashboard" : "/register"}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 font-semibold transition hover:bg-indigo-700"
            >
              {currentUser ? "Go to Dashboard" : "Get Started"}

              <ArrowRight size={20} />
            </Link>
          )}

          {/* Explore Features Button */}
          <a
            href="#features"
            className="rounded-xl border border-slate-700 px-7 py-3.5 font-semibold transition hover:bg-slate-800"
          >
            Explore Features
          </a>

        </div>

      </section>

      {/* Features Section */}
      <section
        id="features"
        className="mx-auto max-w-7xl px-6 pb-24"
      >

        <div className="mb-12 text-center">

          <h2 className="text-3xl font-bold md:text-4xl">
            Everything you need to grow
          </h2>

          <p className="mt-4 text-slate-400">
            Powerful career tools, all in one platform.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-800 bg-slate-900 p-7 transition duration-300 hover:-translate-y-1 hover:border-indigo-500/60"
              >

                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10">

                  <Icon className="h-6 w-6 text-indigo-400" />

                </div>

                <h3 className="mb-3 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="leading-relaxed text-slate-400">
                  {feature.description}
                </p>

              </div>
            );
          })}

        </div>

      </section>

      {/* Backend Connection Status */}
      <div className="mx-auto max-w-5xl px-6 py-8">

        <BackendStatus />

      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-7 text-center text-sm text-slate-500">

        © {new Date().getFullYear()} CareerPilot AI.
        All rights reserved.

      </footer>

    </div>
  );
}

export default Landing;
