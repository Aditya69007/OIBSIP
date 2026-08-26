import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  ArrowRight,
  User,
  Mail,
  CalendarDays,
  Clock,
  AlertCircle,
  Bookmark,
  LoaderCircle,
  RotateCcw,
  X,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

import Navbar from "../../components/Navbar";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

function UserDashboard() {
  const { user } = useAuth();

  const [borrowings, setBorrowings] = useState([]);
  const [reservations, setReservations] = useState([]);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);
  const [error, setError] = useState("");

  // =========================
  // LOAD DASHBOARD DATA
  // =========================
const userId = user?.id;
const loadDashboardData = async () => {
    if (!userId) return;

    try {
        const [borrowingsResponse, reservationsResponse] =
            await Promise.all([
                api.get(`/borrowings/user/${userId}`),
                api.get(`/reservations/user/${userId}`),
            ]);

        setBorrowings(borrowingsResponse.data || []);
        setReservations(reservationsResponse.data || []);
    } catch (error) {
        console.error("Error loading dashboard:", error);

        setError(
            error.response?.data?.message ||
            "Unable to load your dashboard. Please try again."
        );
    } finally {
        setLoading(false);
    }
};
useEffect(() => {
    if (!userId) {
        return;
    }

    const loadDashboardData = async () => {
        try {
            const [borrowingsResponse, reservationsResponse] =
                await Promise.all([
                    api.get(`/borrowings/user/${userId}`),
                    api.get(`/reservations/user/${userId}`),
                ]);

            setBorrowings(borrowingsResponse.data || []);
            setReservations(reservationsResponse.data || []);
        } catch (error) {
            console.error("Error loading dashboard:", error);

            setError(
                error.response?.data?.message ||
                "Unable to load your dashboard. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    loadDashboardData();
}, [userId]);

  // =========================
  // RETURN BOOK
  // =========================

  const handleReturnBook = async (borrowingId) => {
    try {
      setActionLoading(`return-${borrowingId}`);
      setError("");

      await api.post(`/borrowings/${borrowingId}/return`);

      // Reload everything because:
      // 1. Borrowing becomes returned
      // 2. Book availability changes
      // 3. A reservation may become NOTIFIED
      await loadDashboardData();
    } catch (error) {
      console.error("Error returning book:", error);

      setError(
        error.response?.data?.message ||
          "Unable to return the book. Please try again."
      );
    } finally {
      setActionLoading(null);
    }
  };

  // =========================
  // CANCEL RESERVATION
  // =========================

  const handleCancelReservation = async (reservationId) => {
    try {
      setActionLoading(`cancel-${reservationId}`);
      setError("");

      await api.put(`/reservations/${reservationId}/cancel`);

      await loadDashboardData();
    } catch (error) {
      console.error("Error cancelling reservation:", error);

      setError(
        error.response?.data?.message ||
          "Unable to cancel the reservation. Please try again."
      );
    } finally {
      setActionLoading(null);
    }
  };

  // =========================
  // FILTER DATA
  // =========================

  const activeBorrowings = borrowings.filter(
    (borrowing) => !borrowing.returned
  );

  const activeReservations = reservations.filter((reservation) => {
    return (
      reservation.active !== false &&
      reservation.status !== "CANCELLED" &&
      reservation.status !== "FULFILLED"
    );
  });

  const overdueBorrowings = activeBorrowings.filter((borrowing) => {
    const dueDate = new Date(borrowing.dueDate);
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    return dueDate < today;
  });

  // =========================
  // DATE FORMAT
  // =========================

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // =========================
  // RESERVATION BOOK HELPERS
  // Supports both Book object and DTO response
  // =========================

  const getReservationTitle = (reservation) => {
    return (
      reservation.book?.title ||
      reservation.bookTitle ||
      "Book"
    );
  };

  const getReservationAuthor = (reservation) => {
    return (
      reservation.book?.author ||
      reservation.bookAuthor ||
      "Author not available"
    );
  };

  return (
    <div className="min-h-screen bg-[#080d22] text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-8 lg:px-10">

        {/* =========================
            WELCOME SECTION
        ========================= */}

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/15 via-white/[0.04] to-purple-500/10 p-7 md:p-10"
        >
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-indigo-500/20 blur-[100px]" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">
              <BookOpen size={16} />
              Your Reading Space
            </div>

            <h1 className="mt-5 text-3xl font-bold sm:text-4xl md:text-5xl">
              Welcome back,
              <span className="block bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                {user?.name || "Reader"}.
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-slate-400 md:text-lg">
              Manage your borrowed books, reservations, and discover
              something new to read.
            </p>

            <Link
              to="/books"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-5 py-3 font-semibold transition hover:scale-[1.02]"
            >
              Explore Books
              <ArrowRight size={18} />
            </Link>
          </div>
        </motion.section>

        {/* =========================
            ERROR MESSAGE
        ========================= */}

        {error && (
          <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-red-500/20 bg-red-500/10 px-5 py-4 text-sm text-red-300">
            <div className="flex items-center gap-3">
              <AlertCircle size={19} />
              {error}
            </div>

            <button
              onClick={() => setError("")}
              className="text-red-300 transition hover:text-white"
            >
              <X size={18} />
            </button>
          </div>
        )}

        {/* =========================
            LOADING
        ========================= */}

        {loading ? (
          <div className="flex items-center justify-center py-24">
            <LoaderCircle
              size={40}
              className="animate-spin text-indigo-400"
            />
          </div>
        ) : (
          <>
            {/* =========================
                QUICK STATS
            ========================= */}

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {/* Borrowed */}

              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-indigo-500/20">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
                  <BookOpen size={23} />
                </div>

                <p className="mt-5 text-sm text-slate-400">
                  Currently Borrowed
                </p>

                <h2 className="mt-1 text-3xl font-bold">
                  {activeBorrowings.length}
                </h2>
              </div>

              {/* Overdue */}

              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-red-500/20">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-400">
                  <AlertCircle size={23} />
                </div>

                <p className="mt-5 text-sm text-slate-400">
                  Overdue Books
                </p>

                <h2 className="mt-1 text-3xl font-bold">
                  {overdueBorrowings.length}
                </h2>
              </div>

              {/* Reservations */}

              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-purple-500/20 sm:col-span-2 lg:col-span-1">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400">
                  <Bookmark size={23} />
                </div>

                <p className="mt-5 text-sm text-slate-400">
                  Active Reservations
                </p>

                <h2 className="mt-1 text-3xl font-bold">
                  {activeReservations.length}
                </h2>
              </div>
            </motion.section>

            {/* =========================
                BORROWINGS + PROFILE
            ========================= */}

            <section className="mt-8 grid gap-6 lg:grid-cols-3">

              {/* =========================
                  MY BORROWINGS
              ========================= */}

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.15 }}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 lg:col-span-2"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold">
                      My Borrowings
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Books currently in your possession
                    </p>
                  </div>

                  <Clock
                    className="text-indigo-400"
                    size={24}
                  />
                </div>

                {activeBorrowings.length === 0 ? (
                  <div className="py-12 text-center">
                    <BookOpen
                      size={40}
                      className="mx-auto text-slate-600"
                    />

                    <p className="mt-4 text-slate-400">
                      You don't have any borrowed books.
                    </p>

                    <Link
                      to="/books"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300"
                    >
                      Explore the library
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                ) : (

                  /*
                    IMPORTANT:
                    Fixed height.
                    Only approximately 2 books visible.
                    More books scroll INSIDE this area.
                    scrollbar-hide uses your existing global CSS.
                  */

                  <div className="scrollbar-hide mt-6 max-h-[360px] space-y-4 overflow-y-auto pr-2">
                    {activeBorrowings.map((borrowing) => {
                      const dueDate = new Date(
                        borrowing.dueDate
                      );

                      const today = new Date();
                      today.setHours(0, 0, 0, 0);

                      const isOverdue = dueDate < today;

                      return (
                        <div
                          key={borrowing.id}
                          className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-white/20 sm:flex-row sm:items-center sm:justify-between"
                        >
                          {/* Book Information */}

                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <h3 className="truncate font-semibold">
                                {borrowing.book?.title}
                              </h3>

                              {isOverdue && (
                                <span className="rounded-full bg-red-500/10 px-2 py-1 text-[10px] font-medium text-red-400">
                                  OVERDUE
                                </span>
                              )}
                            </div>

                            <p className="mt-1 text-sm text-slate-500">
                              {borrowing.book?.author}
                            </p>
                          </div>

                          {/* Due Date + Return */}

                          <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end sm:gap-3">
                            <div className="text-right">
                              <p className="text-xs text-slate-500">
                                Due Date
                              </p>

                              <p
                                className={`mt-1 text-sm font-medium ${
                                  isOverdue
                                    ? "text-red-400"
                                    : "text-emerald-400"
                                }`}
                              >
                                {formatDate(
                                  borrowing.dueDate
                                )}
                              </p>
                            </div>

                            <button
                              onClick={() =>
                                handleReturnBook(
                                  borrowing.id
                                )
                              }
                              disabled={
                                actionLoading ===
                                `return-${borrowing.id}`
                              }
                              className="inline-flex min-w-[130px] items-center justify-center gap-2 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-2.5 text-sm font-medium text-indigo-300 transition hover:bg-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                              {actionLoading ===
                              `return-${borrowing.id}` ? (
                                <LoaderCircle
                                  size={16}
                                  className="animate-spin"
                                />
                              ) : (
                                <RotateCcw size={16} />
                              )}

                              Return Book
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>

              {/* =========================
                  PROFILE
              ========================= */}

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.2 }}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-7"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
                    <User size={23} />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold">
                      Your Profile
                    </h2>

                    <p className="text-sm text-slate-500">
                      Account information
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-6">

                  {/* Name */}

                  <div>
                    <p className="text-xs text-slate-500">
                      Full Name
                    </p>

                    <p className="mt-1 font-medium">
                      {user?.name || "Not available"}
                    </p>
                  </div>

                  {/* Email */}

                  <div className="flex items-start gap-3">
                    <Mail
                      size={17}
                      className="mt-1 text-slate-500"
                    />

                    <div>
                      <p className="text-xs text-slate-500">
                        Email Address
                      </p>

                      <p className="mt-1 break-all text-sm font-medium">
                        {user?.email || "Not available"}
                      </p>
                    </div>
                  </div>

                  {/* Membership */}

                  <div className="flex items-start gap-3">
                    <CalendarDays
                      size={17}
                      className="mt-1 text-slate-500"
                    />

                    <div>
                      <p className="text-xs text-slate-500">
                        Membership
                      </p>

                      <div className="mt-1 flex items-center gap-2 text-sm font-medium text-emerald-400">
                        <CheckCircle2 size={15} />
                        Active
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </section>

            {/* =========================
                MY RESERVATIONS
            ========================= */}

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="mt-8 rounded-3xl border border-white/10 bg-white/[0.04] p-7"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400">
                  <Bookmark size={22} />
                </div>

                <div>
                  <h2 className="text-xl font-bold">
                    My Reservations
                  </h2>

                  <p className="text-sm text-slate-500">
                    Books you have reserved
                  </p>
                </div>
              </div>

              {activeReservations.length === 0 ? (
                <div className="py-12 text-center">
                  <Bookmark
                    size={38}
                    className="mx-auto text-slate-600"
                  />

                  <p className="mt-4 text-slate-500">
                    You don't have any active reservations.
                  </p>
                </div>
              ) : (

                /*
                  Fixed scroll area here too.
                  Many reservations will not expand the page forever.
                */

                <div className="scrollbar-hide mt-6 max-h-[380px] overflow-y-auto pr-2">
                  <div className="grid gap-4 md:grid-cols-2">
                    {activeReservations.map((reservation) => {
                      const isNotified =
                        reservation.status === "NOTIFIED";

                      return (
                        <div
                          key={reservation.id}
                          className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                        >
                          <div className="flex items-start justify-between gap-4">

                            <div className="min-w-0">
                              <h3 className="truncate font-semibold">
                                {getReservationTitle(
                                  reservation
                                )}
                              </h3>

                              <p className="mt-1 text-sm text-slate-500">
                                {getReservationAuthor(
                                  reservation
                                )}
                              </p>
                            </div>

                            <span
                              className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                                isNotified
                                  ? "bg-emerald-500/10 text-emerald-400"
                                  : "bg-purple-500/10 text-purple-400"
                              }`}
                            >
                              {isNotified
                                ? "Available"
                                : "Waiting"}
                            </span>
                          </div>

                          <div className="mt-5 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-2 text-xs text-slate-500">
                              <CalendarDays size={15} />

                              {isNotified
                                ? "Book is available for you"
                                : `Reserved ${formatDate(
                                    reservation.reservationDate
                                  )}`}
                            </div>

                            <button
                              onClick={() =>
                                handleCancelReservation(
                                  reservation.id
                                )
                              }
                              disabled={
                                actionLoading ===
                                `cancel-${reservation.id}`
                              }
                              className="inline-flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/5 px-3 py-2 text-xs font-medium text-red-400 transition hover:bg-red-500/10 disabled:opacity-60"
                            >
                              {actionLoading ===
                              `cancel-${reservation.id}` ? (
                                <LoaderCircle
                                  size={14}
                                  className="animate-spin"
                                />
                              ) : (
                                <X size={14} />
                              )}

                              Cancel
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.section>
          </>
        )}
      </main>
    </div>
  );
}

export default UserDashboard;