import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  CalendarDays,
  User,
  Mail,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
  Clock3,
} from "lucide-react";

import api from "../../services/api";
import Navbar from "../../components/Navbar";

function AdminBorrowingsPage() {
  const [borrowings, setBorrowings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadBorrowings = async () => {
      try {
        const response = await api.get("/borrowings");
        setBorrowings(response.data);
      } catch (err) {
        console.error("Error loading borrowings:", err);
        setError("Unable to load issued books. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadBorrowings();
  }, []);

  const activeBorrowings = borrowings.filter(
    (borrowing) => !borrowing.returnDate
  );

  const returnedBorrowings = borrowings.filter(
    (borrowing) => borrowing.returnDate
  );

  return (
    <div className="min-h-screen bg-[#080d22] text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">
            <BookOpen size={16} />
            Library Activity
          </div>

          <h1 className="mt-6 text-4xl font-bold sm:text-5xl">
            Issued
            <span className="ml-3 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Books
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-slate-400">
            Monitor all issued books, members, due dates, and return status.
          </p>
        </motion.div>

        {/* Stats */}
        {!loading && !error && (
          <section className="mt-10 grid gap-5 md:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
                <BookOpen size={23} />
              </div>

              <p className="mt-5 text-sm text-slate-400">
                Total Records
              </p>

              <h2 className="mt-1 text-3xl font-bold">
                {borrowings.length}
              </h2>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-400">
                <Clock3 size={23} />
              </div>

              <p className="mt-5 text-sm text-slate-400">
                Currently Issued
              </p>

              <h2 className="mt-1 text-3xl font-bold">
                {activeBorrowings.length}
              </h2>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
                <CheckCircle2 size={23} />
              </div>

              <p className="mt-5 text-sm text-slate-400">
                Returned
              </p>

              <h2 className="mt-1 text-3xl font-bold">
                {returnedBorrowings.length}
              </h2>
            </div>
          </section>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-28">
            <LoaderCircle
              size={42}
              className="animate-spin text-indigo-400"
            />

            <p className="mt-4 text-slate-400">
              Loading borrowing records...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="mt-10 rounded-3xl border border-red-500/20 bg-red-500/5 p-10 text-center">
            <AlertCircle
              size={42}
              className="mx-auto text-red-400"
            />

            <p className="mt-4 text-red-400">
              {error}
            </p>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && borrowings.length === 0 && (
          <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.04] p-16 text-center">
            <BookOpen
              size={52}
              className="mx-auto text-slate-500"
            />

            <h2 className="mt-5 text-2xl font-bold">
              No borrowing records
            </h2>

            <p className="mt-2 text-slate-400">
              No books have been issued yet.
            </p>
          </div>
        )}

        {/* Borrowing List */}
        {!loading && !error && borrowings.length > 0 && (
          <section className="mt-10 space-y-5">
            <h2 className="text-2xl font-bold">
              All Borrowing Records
            </h2>

            {borrowings.map((borrowing, index) => {
              const isReturned = !!borrowing.returnDate;

              return (
                <motion.div
                  key={borrowing.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-indigo-500/30"
                >
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                    {/* Book */}
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
                        <BookOpen size={22} />
                      </div>

                      <div>
                        <h3 className="text-lg font-bold">
                          {borrowing.book?.title || "Unknown Book"}
                        </h3>

                        <p className="mt-1 text-sm text-slate-400">
                          {borrowing.book?.author || "Unknown Author"}
                        </p>
                      </div>
                    </div>

                    {/* Member */}
                    <div className="min-w-[180px]">
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <User size={15} />
                        Member
                      </div>

                      <p className="mt-2 font-semibold">
                        {borrowing.user?.name || "Unknown User"}
                      </p>

                      <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                        <Mail size={13} />
                        {borrowing.user?.email || "Not available"}
                      </div>
                    </div>

                    {/* Dates */}
                    <div className="min-w-[160px]">
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <CalendarDays size={15} />
                        Due Date
                      </div>

                      <p className="mt-2 font-semibold text-orange-300">
                        {borrowing.dueDate}
                      </p>

                      {isReturned && (
                        <p className="mt-1 text-xs text-slate-500">
                          Returned: {borrowing.returnDate}
                        </p>
                      )}
                    </div>

                    {/* Status */}
                    <div>
                      <span
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${
                          isReturned
                            ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                            : "border-orange-500/20 bg-orange-500/10 text-orange-400"
                        }`}
                      >
                        {isReturned ? (
                          <>
                            <CheckCircle2 size={16} />
                            Returned
                          </>
                        ) : (
                          <>
                            <Clock3 size={16} />
                            Issued
                          </>
                        )}
                      </span>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </section>
        )}
      </main>
    </div>
  );
}

export default AdminBorrowingsPage;