
import BackendStatus from "./components/BackendStatus";
import {
  GraduationCap,
  ArrowRight,
  FileText,
  Briefcase,
  Target,
  Brain,
  Sparkles,
  ChartNoAxesColumn,
} from 'lucide-react'

const features = [
  {
    icon: FileText,
    title: 'AI Resume Analysis',
    description:
      'Analyze your resume and receive personalized recommendations to improve your profile.',
  },
  {
    icon: Briefcase,
    title: 'Job Discovery',
    description:
      'Explore relevant jobs and internships based on your interests and qualifications.',
  },
  {
    icon: Target,
    title: 'Skill Gap Analysis',
    description:
      'Identify missing skills and discover what you need to learn for your desired role.',
  },
  {
    icon: Brain,
    title: 'Interview Preparation',
    description:
      'Practice personalized interview questions and improve your confidence with AI.',
  },
  {
    icon: Sparkles,
    title: 'Intelligent Job Matching',
    description:
      'Discover career opportunities that match your skills, experience and goals.',
  },
  {
    icon: ChartNoAxesColumn,
    title: 'Application Tracker',
    description:
      'Manage your job applications and track your progress in one organized dashboard.',
  },
]

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Navigation Bar */}
      <nav className="border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

          <div className="flex items-center gap-2">
            <GraduationCap className="w-8 h-8 text-indigo-400" />
            <span className="text-xl font-bold">
              CareerPilot AI
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-slate-300">
            <a href="#home" className="hover:text-white">
              Home
            </a>

            <a href="#features" className="hover:text-white">
              Features
            </a>
          </div>

          <a
            href="#features"
            className="bg-indigo-600 hover:bg-indigo-700 px-5 py-2.5 rounded-lg transition"
          >
            Get Started
          </a>

        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="max-w-7xl mx-auto px-6 py-28 text-center"
      >

        <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 px-4 py-2 rounded-full text-sm">
          <Sparkles size={16} />
          Your AI-powered career companion
        </div>

        <h1 className="text-4xl md:text-7xl font-bold mt-8 leading-tight">
          Your Career Journey.
          <span className="block text-indigo-400">
            Powered by AI.
          </span>
        </h1>

        <p className="max-w-2xl mx-auto mt-6 text-lg text-slate-400 leading-relaxed">
          Discover opportunities, optimize your resume,
          bridge skill gaps and prepare for your dream job
          with intelligent career guidance.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-10">

          <a
            href="#features"
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 px-7 py-3.5 rounded-xl font-semibold transition"
          >
            Get Started
            <ArrowRight size={20} />
          </a>

          <a
            href="#features"
            className="border border-slate-700 hover:bg-slate-800 px-7 py-3.5 rounded-xl font-semibold transition"
          >
            Explore Features
          </a>

        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="max-w-7xl mx-auto px-6 pb-24"
      >

        <div className="text-center mb-12">

          <h2 className="text-3xl md:text-4xl font-bold">
            Everything you need to grow
          </h2>

          <p className="text-slate-400 mt-4">
            Powerful career tools, all in one platform.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {features.map((feature) => {
            const Icon = feature.icon

            return (
              <div
                key={feature.title}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-7 hover:border-indigo-500/60 hover:-translate-y-1 transition duration-300"
              >

                <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center mb-5">
                  <Icon className="text-indigo-400 w-6 h-6" />
                </div>

                <h3 className="text-xl font-semibold mb-3">
                  {feature.title}
                </h3>

                <p className="text-slate-400 leading-relaxed">
                  {feature.description}
                </p>

              </div>
            )
          })}

        </div>
      </section>
<div className="mx-auto max-w-5xl px-6 py-8">
  <BackendStatus />
</div>
      {/* Footer */}
      <footer className="border-t border-slate-800 py-7 text-center text-slate-500 text-sm">
        © {new Date().getFullYear()} CareerPilot AI.
        All rights reserved.
      </footer>

    </div>
  )
}

export default App
