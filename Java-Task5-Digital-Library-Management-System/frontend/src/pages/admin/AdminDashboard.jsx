import { motion } from "framer-motion";
import {
  BookOpen,
  Users,
  Library,
  ArrowRight,
  ShieldCheck,
  Settings,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { useAuth } from "../../context/AuthContext";

function AdminDashboard() {
  const { user } = useAuth();

  const actions = [
    {
      title: "Manage Books",
      description: "Add, edit, delete, and manage the library collection.",
      icon: BookOpen,
      path: "/admin/books",
    },
    {
      title: "Manage Members",
      description: "View, edit, and manage registered library members.",
      icon: Users,
      path: "/admin/members",
    },
  ];

  return (
    <div className="min-h-screen bg-[#080d22] text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 lg:px-10">
        {/* Welcome Section */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-purple-500/15 via-white/[0.04] to-indigo-500/10 p-7 md:p-10"
        >
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple-500/20 blur-[100px]" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
              <ShieldCheck size={16} />
              Administrator Panel
            </div>

            <h1 className="mt-6 text-3xl font-bold sm:text-4xl md:text-5xl">
              Welcome back,
              <span className="block bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                {user?.name || "Administrator"}.
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-slate-400 md:text-lg">
              Manage your digital library, organize books, and keep track
              of your registered members.
            </p>
          </div>
        </motion.section>

        {/* Admin Stats */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
              <Library size={23} />
            </div>

            <p className="mt-5 text-sm text-slate-400">
              Library Status
            </p>

            <h2 className="mt-1 text-2xl font-bold">
              Active
            </h2>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400">
              <BookOpen size={23} />
            </div>

            <p className="mt-5 text-sm text-slate-400">
              Book Management
            </p>

            <h2 className="mt-1 text-2xl font-bold">
              Ready
            </h2>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:col-span-2 lg:col-span-1">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pink-500/10 text-pink-400">
              <Users size={23} />
            </div>

            <p className="mt-5 text-sm text-slate-400">
              Member Management
            </p>

            <h2 className="mt-1 text-2xl font-bold">
              Available
            </h2>
          </div>
        </motion.section>

        {/* Management Actions */}
        <section className="mt-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-sm font-medium text-indigo-400">
              MANAGEMENT
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              Control your library
            </h2>

            <p className="mt-2 text-slate-400">
              Choose an area to manage.
            </p>
          </motion.div>

          <div className="mt-7 grid gap-6 md:grid-cols-2">
            {actions.map((action, index) => {
              const Icon = action.icon;

              return (
                <motion.div
                  key={action.title}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + index * 0.1 }}
                  whileHover={{ y: -6 }}
                >
                  <Link
                    to={action.path}
                    className="group block rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition hover:border-indigo-500/40"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
                        <Icon size={27} />
                      </div>

                      <ArrowRight
                        size={21}
                        className="text-slate-500 transition group-hover:translate-x-1 group-hover:text-indigo-400"
                      />
                    </div>

                    <h3 className="mt-7 text-2xl font-bold">
                      {action.title}
                    </h3>

                    <p className="mt-3 leading-relaxed text-slate-400">
                      {action.description}
                    </p>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Admin Information */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 flex flex-col gap-5 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-slate-300">
              <Settings size={22} />
            </div>

            <div>
              <h3 className="font-semibold">
                Administrator Account
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                {user?.email}
              </p>
            </div>
          </div>

          <span className="inline-flex w-fit items-center rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1.5 text-sm text-green-400">
            Active
          </span>
        </motion.section>
      </main>
    </div>
  );
}

export default AdminDashboard;