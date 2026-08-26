import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  BookOpen,
  ArrowRight,
  Users,
  Library,
  Sparkles,
  Search,
  BookMarked,
} from "lucide-react";
import Navbar from "../../components/Navbar";

function HomePage() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#080d22] text-white">
      <Navbar />

      {/* Hero Section */}
      <main className="relative">
        <div className="absolute left-[-100px] top-20 h-96 w-96 rounded-full bg-indigo-600/20 blur-[140px]" />
        <div className="absolute right-[-100px] top-40 h-96 w-96 rounded-full bg-purple-600/20 blur-[140px]" />

        <section className="relative mx-auto flex min-h-screen max-w-7xl items-center px-5 pb-20 pt-32 sm:px-8 lg:px-10">
          <div className="grid w-full items-center gap-16 lg:grid-cols-2">

            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">
                <Sparkles size={16} />
                Your digital reading space
              </div>

              <h1 className="mt-7 text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
                Discover a world
                <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  beyond pages.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
                Explore books, discover knowledge, and manage your complete
                reading journey from one beautiful digital library.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/books"
                  className="group flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-7 py-4 font-semibold text-white transition hover:scale-[1.03]"
                >
                  Explore Books
                  <ArrowRight
                    size={19}
                    className="transition group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  to="/register"
                  className="flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/5 px-7 py-4 font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
                >
                  <BookOpen size={19} />
                  Join Library
                </Link>
              </div>

              {/* Stats */}
              <div className="mt-12 flex flex-wrap gap-8 sm:gap-12">
                <div>
                  <p className="text-2xl font-bold text-white">24/7</p>
                  <p className="mt-1 text-sm text-slate-500">Access</p>
                </div>

                <div>
                  <p className="text-2xl font-bold text-white">∞</p>
                  <p className="mt-1 text-sm text-slate-500">Knowledge</p>
                </div>

                <div>
                  <p className="text-2xl font-bold text-white">Easy</p>
                  <p className="mt-1 text-sm text-slate-500">Management</p>
                </div>
              </div>
            </motion.div>

            {/* Right Visual */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative"
            >
              <div className="relative mx-auto max-w-lg rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl shadow-2xl">

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-300">
                      <Library size={24} />
                    </div>

                    <div>
                      <p className="font-semibold">Your Library</p>
                      <p className="text-sm text-slate-500">
                        Everything in one place
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-green-500/10 px-3 py-1.5 text-xs font-medium text-green-400">
                    Active
                  </div>
                </div>

                <div className="mt-8 rounded-2xl border border-white/10 bg-[#0d132b] p-5">
                  <div className="flex items-center gap-3 text-slate-400">
                    <Search size={20} />
                    <span className="text-sm">
                      Search your next favorite book...
                    </span>
                  </div>
                </div>

                <div className="mt-5 space-y-4">

                  <div className="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/15 text-purple-300">
                      <BookMarked size={22} />
                    </div>

                    <div className="flex-1">
                      <p className="font-medium">Explore new worlds</p>
                      <p className="mt-1 text-xs text-slate-500">
                        Discover something amazing today
                      </p>
                    </div>

                    <ArrowRight size={18} className="text-slate-500" />
                  </div>

                  <div className="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-500/15 text-pink-300">
                      <Users size={22} />
                    </div>

                    <div className="flex-1">
                      <p className="font-medium">Join the community</p>
                      <p className="mt-1 text-xs text-slate-500">
                        Your reading journey starts here
                      </p>
                    </div>

                    <ArrowRight size={18} className="text-slate-500" />
                  </div>

                </div>
              </div>
            </motion.div>

          </div>
        </section>
      </main>
    </div>
  );
}

export default HomePage;