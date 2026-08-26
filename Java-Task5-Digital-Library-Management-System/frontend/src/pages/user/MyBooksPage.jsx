import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  CalendarDays,
  RotateCcw,
  Clock,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
  History,
} from "lucide-react";
import Navbar from "../../components/Navbar";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

function MyBooksPage() {
  const { user } = useAuth();

  const [borrowings, setBorrowings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [returningId, setReturningId] = useState(null);
  const [renewingId, setRenewingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

    const loadBorrowings = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(`/borrowings/user/${user.id}`);

      setBorrowings(response.data);
    } catch (err) {
      console.error("Error loading borrowings:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load your borrowed books."
      );
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    const loadBorrowings = async () => {
      try {
        setLoading(true);
        setError("");
  
        const response = await api.get(`/borrowings/user/${user.id}`);
  
        setBorrowings(response.data);
      } catch (err) {
        console.error("Error loading borrowings:", err);
  
        setError(
          err.response?.data?.message ||
            "Unable to load your borrowed books."
        );
      } finally {
        setLoading(false);
      }
    };
    if (user?.id) {
      loadBorrowings();
    }
  }, [user?.id]);

  const handleReturn = async (borrowingId) => {
    try {
      setReturningId(borrowingId);
      setError("");
      setMessage("");

      await api.post(`/borrowings/${borrowingId}/return`);

      setMessage("Book returned successfully.");

      await loadBorrowings();
    } catch (err) {
      console.error("Error returning book:", err);

      setError(
        err.response?.data?.message ||
          "Unable to return this book."
      );
    } finally {
      setReturningId(null);
    }
  };

  const handleRenew = async (borrowingId) => {
    try {
      setRenewingId(borrowingId);
      setError("");
      setMessage("");

      await api.post(`/borrowings/${borrowingId}/renew`);

      setMessage("Book renewed successfully for 14 more days.");

      await loadBorrowings();
    } catch (err) {
      console.error("Error renewing book:", err);

      setError(
        err.response?.data?.message ||
          "Unable to renew this book."
      );
    } finally {
      setRenewingId(null);
    }
  };

  const isOverdue = (borrowing) => {
    if (borrowing.returned) return false;

    return new Date(borrowing.dueDate) < new Date();
  };

  const activeBooks = borrowings.filter(
    (borrowing) => !borrowing.returned
  );

  const returnedBooks = borrowings.filter(
    (borrowing) => borrowing.returned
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
            Your Library Activity
          </div>

          <h1 className="mt-6 text-4xl font-bold sm:text-5xl">
            My Books
          </h1>

          <p className="mt-4 max-w-2xl text-slate-400">
            Manage your currently borrowed books and view your reading history.
          </p>
        </motion.div>

        {/* Stats */}
        {!loading && (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
                <BookOpen size={23} />
              </div>

              <p className="mt-5 text-sm text-slate-400">
                Currently Borrowed
              </p>

              <h2 className="mt-1 text-3xl font-bold">
                {activeBooks.length}
              </h2>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-500/10 text-green-400">
                <CheckCircle2 size={23} />
              </div>

              <p className="mt-5 text-sm text-slate-400">
                Books Returned
              </p>

              <h2 className="mt-1 text-3xl font-bold">
                {returnedBooks.length}
              </h2>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:col-span-2 lg:col-span-1">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400">
                <History size={23} />
              </div>

              <p className="mt-5 text-sm text-slate-400">
                Total Borrowings
              </p>

              <h2 className="mt-1 text-3xl font-bold">
                {borrowings.length}
              </h2>
            </div>

          </div>
        )}

        {/* Success Message */}
        {message && (
          <div className="mt-8 flex items-center gap-3 rounded-2xl border border-green-500/20 bg-green-500/10 px-5 py-4 text-green-400">
            <CheckCircle2 size={20} />
            {message}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mt-8 flex items-center gap-3 rounded-2xl border border-red-500/20 bg-red-500/10 px-5 py-4 text-red-400">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-28">
            <LoaderCircle
              size={42}
              className="animate-spin text-indigo-400"
            />

            <p className="mt-4 text-slate-400">
              Loading your books...
            </p>
          </div>
        )}

        {/* Active Borrowings */}
        {!loading && (
          <section className="mt-12">
            <div className="flex items-center gap-3">
              <Clock className="text-indigo-400" size={24} />

              <div>
                <h2 className="text-2xl font-bold">
                  Currently Borrowed
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  Books that are currently with you.
                </p>
              </div>
            </div>

            {activeBooks.length === 0 ? (
              <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-12 text-center">
                <BookOpen
                  size={42}
                  className="mx-auto text-slate-500"
                />

                <h3 className="mt-4 text-xl font-semibold">
                  No active borrowings
                </h3>

                <p className="mt-2 text-slate-400">
                  You currently don't have any books borrowed.
                </p>
              </div>
            ) : (
              <div className="mt-6 grid gap-6 lg:grid-cols-2">
                {activeBooks.map((borrowing, index) => {
                  const overdue = isOverdue(borrowing);

                  return (
                    <motion.div
                      key={borrowing.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.08 }}
                      className="rounded-3xl border border-white/10 bg-white/[0.04] p-6"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex gap-4">
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
                            <BookOpen size={27} />
                          </div>

                          <div>
                            <h3 className="text-xl font-bold">
                              {borrowing.book?.title}
                            </h3>

                            <p className="mt-1 text-sm text-slate-400">
                              {borrowing.book?.author}
                            </p>
                          </div>
                        </div>

                        {overdue ? (
                          <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs font-medium text-red-400">
                            Overdue
                          </span>
                        ) : (
                          <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
                            Active
                          </span>
                        )}
                      </div>

                      <div className="mt-7 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">

                        <div>
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <CalendarDays size={14} />
                            Issue Date
                          </div>

                          <p className="mt-2 text-sm font-medium">
                            {borrowing.issueDate}
                          </p>
                        </div>

                        <div>
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <CalendarDays size={14} />
                            Due Date
                          </div>

                          <p
                            className={`mt-2 text-sm font-medium ${
                              overdue
                                ? "text-red-400"
                                : "text-white"
                            }`}
                          >
                            {borrowing.dueDate}
                          </p>
                        </div>

                      </div>

                      <div className="mt-6 grid grid-cols-2 gap-3">
                        {/* Renew Button */}
                        <button
                          onClick={() => handleRenew(borrowing.id)}
                          disabled={
                            renewingId === borrowing.id ||
                            returningId === borrowing.id
                          }
                          className="flex items-center justify-center gap-2 rounded-xl border border-purple-500/30 bg-purple-500/10 py-3 font-semibold text-purple-300 transition hover:bg-purple-500/20 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {renewingId === borrowing.id ? (
                            <>
                              <LoaderCircle
                                size={18}
                                className="animate-spin"
                              />
                              Renewing...
                            </>
                          ) : (
                            <>
                              <RotateCcw size={18} />
                              Renew
                            </>
                          )}
                        </button>

                        {/* Return Button */}
                        <button
                          onClick={() => handleReturn(borrowing.id)}
                          disabled={
                            returningId === borrowing.id ||
                            renewingId === borrowing.id
                          }
                          className="flex items-center justify-center gap-2 rounded-xl border border-indigo-500/30 bg-indigo-500/10 py-3 font-semibold text-indigo-300 transition hover:bg-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {returningId === borrowing.id ? (
                            <>
                              <LoaderCircle
                                size={18}
                                className="animate-spin"
                              />
                              Returning...
                            </>
                          ) : (
                            <>
                              <RotateCcw size={18} />
                              Return
                            </>
                          )}
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* Reading History */}
        {!loading && returnedBooks.length > 0 && (
          <section className="mt-16">
            <div className="flex items-center gap-3">
              <History className="text-purple-400" size={24} />

              <div>
                <h2 className="text-2xl font-bold">
                  Reading History
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  Books you have previously returned.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {returnedBooks.map((borrowing, index) => (
                <motion.div
                  key={borrowing.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-500/10 text-green-400">
                      <CheckCircle2 size={23} />
                    </div>

                    <div>
                      <h3 className="font-bold">
                        {borrowing.book?.title}
                      </h3>

                      <p className="text-sm text-slate-500">
                        {borrowing.book?.author}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-4 text-sm">
                    <div className="flex justify-between text-slate-400">
                      <span>Returned</span>
                      <span className="text-white">
                        {borrowing.returnDate}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default MyBooksPage;