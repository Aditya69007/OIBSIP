import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Bookmark,
  BookOpen,
  CalendarDays,
  LoaderCircle,
  XCircle,
  Clock3,
  Users,
  BellRing,
  AlertCircle,
} from "lucide-react";

import api from "../../services/api";
import Navbar from "../../components/Navbar";
import { useAuth } from "../../context/AuthContext";

function MyReservationsPage() {
  const { user } = useAuth();

  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    const loadReservations = async () => {
      if (!user?.id) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await api.get(
          `/reservations/user/${user.id}`
        );

        // Show only real active queue reservations
        const activeReservations = response.data.filter(
          (reservation) =>
            reservation.status === "WAITING" ||
            reservation.status === "NOTIFIED"
        );

        setReservations(activeReservations);
      } catch (err) {
        console.error("Error loading reservations:", err);

        setError(
          "Unable to load your reservations. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    loadReservations();
  }, [user?.id]);

  const cancelReservation = async (reservationId) => {
    try {
      setCancellingId(reservationId);

      await api.put(
        `/reservations/${reservationId}/cancel`
      );

      // Remove it completely from My Reservations
      setReservations((currentReservations) =>
        currentReservations.filter(
          (reservation) =>
            reservation.id !== reservationId
        )
      );
    } catch (err) {
      console.error(
        "Error cancelling reservation:",
        err
      );

      alert(
        err.response?.data?.message ||
          "Unable to cancel reservation. Please try again."
      );
    } finally {
      setCancellingId(null);
    }
  };

  const waitingReservations = reservations.filter(
    (reservation) => reservation.status === "WAITING"
  );

  const notifiedReservations = reservations.filter(
    (reservation) => reservation.status === "NOTIFIED"
  );

  const getStatusDetails = (reservation) => {
    if (reservation.status === "NOTIFIED") {
      return {
        label: "Available for You",
        description:
          "The book is now available. Please borrow it before your reservation expires.",
        icon: <BellRing size={16} />,
        className:
          "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
      };
    }

    return {
      label: "Waiting",
      description:
        reservation.queuePosition === 1
          ? "You are next in line."
          : `${reservation.queuePosition - 1} ${
              reservation.queuePosition - 1 === 1
                ? "person"
                : "people"
            } ahead of you.`,
      icon: <Clock3 size={16} />,
      className:
        "border-purple-500/30 bg-purple-500/10 text-purple-300",
    };
  };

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
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
            <Bookmark size={16} />
            Book Waitlist
          </div>

          <h1 className="mt-6 text-4xl font-bold sm:text-5xl">
            My
            <span className="ml-3 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Reservations
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-slate-400">
            Track your position in each book queue and manage
            your active reservations.
          </p>
        </motion.div>

        {/* Summary */}
        {!loading && !error && (
          <section className="mt-10 grid gap-5 md:grid-cols-3">

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
                <Bookmark size={23} />
              </div>

              <p className="mt-5 text-sm text-slate-400">
                Active Reservations
              </p>

              <h2 className="mt-1 text-3xl font-bold">
                {reservations.length}
              </h2>
            </div>

            <div className="rounded-3xl border border-purple-500/20 bg-purple-500/[0.07] p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400">
                <Clock3 size={23} />
              </div>

              <p className="mt-5 text-sm text-slate-400">
                Waiting in Queue
              </p>

              <h2 className="mt-1 text-3xl font-bold">
                {waitingReservations.length}
              </h2>
            </div>

            <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/[0.07] p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
                <BellRing size={23} />
              </div>

              <p className="mt-5 text-sm text-slate-400">
                Ready to Borrow
              </p>

              <h2 className="mt-1 text-3xl font-bold">
                {notifiedReservations.length}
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
              Loading your reservations...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="mt-10 rounded-3xl border border-red-500/20 bg-red-500/5 p-10 text-center">
            <AlertCircle
              size={40}
              className="mx-auto text-red-400"
            />

            <p className="mt-4 text-red-400">
              {error}
            </p>
          </div>
        )}

        {/* Empty */}
        {!loading &&
          !error &&
          reservations.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-10 rounded-3xl border border-white/10 bg-white/[0.04] p-16 text-center"
            >
              <Bookmark
                size={52}
                className="mx-auto text-slate-500"
              />

              <h2 className="mt-5 text-2xl font-bold">
                No active reservations
              </h2>

              <p className="mt-2 text-slate-400">
                Books you join the waiting queue for will appear
                here.
              </p>
            </motion.div>
          )}

        {/* Reservation List */}
        {!loading &&
          !error &&
          reservations.length > 0 && (
            <section className="mt-10">

              <div className="mb-5">
                <h2 className="text-2xl font-bold">
                  Your Reservation Queue
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  Your position is calculated separately for each book.
                </p>
              </div>

              <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04]">

                {/* Table Header */}
                <div className="hidden grid-cols-[2fr_1fr_1.2fr_auto] gap-6 border-b border-white/10 bg-white/[0.03] px-6 py-4 text-sm font-medium text-slate-400 md:grid">
                  <div>BOOK DETAILS</div>
                  <div>QUEUE</div>
                  <div>STATUS</div>
                  <div>ACTION</div>
                </div>

                {reservations.map((reservation, index) => {
                  const status = getStatusDetails(reservation);
                  const peopleAhead =
                    reservation.status === "WAITING"
                      ? Math.max(
                          reservation.queuePosition - 1,
                          0
                        )
                      : 0;

                  return (
                    <motion.div
                      key={reservation.id}
                      initial={{
                        opacity: 0,
                        y: 15,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        delay: index * 0.05,
                      }}
                      className="grid gap-6 border-b border-white/10 px-6 py-6 last:border-b-0 md:grid-cols-[2fr_1fr_1.2fr_auto] md:items-center"
                    >

                      {/* Book Details */}
                      <div className="flex items-start gap-4">

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
                          <BookOpen size={22} />
                        </div>

                        <div>
                          <h3 className="text-base font-bold sm:text-lg">
                            {reservation.bookTitle || "Book"}
                          </h3>

                          <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                            <CalendarDays size={14} />

                            Reserved on{" "}
                            {reservation.reservationDate}
                          </div>

                          <p className="mt-2 text-sm text-slate-400 md:hidden">
                            {status.description}
                          </p>
                        </div>

                      </div>

                      {/* Queue Position */}
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-500 md:hidden">
                          Queue Position
                        </p>

                        {reservation.status === "NOTIFIED" ? (
                          <div className="mt-1">
                            <p className="text-lg font-bold text-emerald-400">
                              #1
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                              Your turn
                            </p>
                          </div>
                        ) : (
                          <div className="mt-1">
                            <div className="flex items-center gap-2">
                              <Users
                                size={17}
                                className="text-purple-400"
                              />

                              <span className="text-lg font-bold">
                                #{reservation.queuePosition}
                              </span>
                            </div>

                            <p className="mt-1 text-xs text-slate-400">
                              {peopleAhead === 0
                                ? "You are next"
                                : `${peopleAhead} ${
                                    peopleAhead === 1
                                      ? "person"
                                      : "people"
                                  } ahead`}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Status */}
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-500 md:hidden">
                          Status
                        </p>

                        <div
                          className={`mt-2 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${status.className}`}
                        >
                          {status.icon}
                          {status.label}
                        </div>

                        {reservation.status === "NOTIFIED" &&
                          reservation.expiryDate && (
                            <p className="mt-2 text-xs text-amber-300">
                              Available until{" "}
                              {reservation.expiryDate}
                            </p>
                          )}
                      </div>

                      {/* Action */}
                      <div className="flex md:justify-end">

                        <button
                          onClick={() =>
                            cancelReservation(
                              reservation.id
                            )
                          }
                          disabled={
                            cancellingId === reservation.id
                          }
                          className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/20 px-4 py-2.5 text-sm font-semibold text-red-400 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50 md:w-auto"
                        >
                          <XCircle size={17} />

                          {cancellingId === reservation.id
                            ? "Cancelling..."
                            : "Cancel"}
                        </button>

                      </div>

                    </motion.div>
                  );
                })}

              </div>
            </section>
          )}
      </main>
    </div>
  );
}

export default MyReservationsPage;