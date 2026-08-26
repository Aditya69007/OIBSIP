import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  LoaderCircle,
  AlertCircle,
  IndianRupee,
  CreditCard,
  X,
  FileText,
} from "lucide-react";

import api from "../../services/api";
import Navbar from "../../components/Navbar";
import { useAuth } from "../../context/AuthContext";

function MyFinesPage() {
  const { user } = useAuth();

 const [fines, setFines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedFine, setSelectedFine] = useState(null);
  const [paying, setPaying] = useState(false);
  const [paymentError, setPaymentError] = useState("");

  
  useEffect(() => {
    const loadFines = async () => {
      if (!user?.id) {
        setLoading(false);
        return;
      }
  
      try {
        setLoading(true);
        setError("");
  
        const response = await api.get(`/fines/user/${user.id}`);
        setFines(response.data);
      } catch (err) {
        console.error("Error loading fines:", err);
        setError("Unable to load your fines. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    loadFines();
  }, [user]);

  const handlePayment = async () => {
    if (!selectedFine) return;

    try {
      setPaying(true);
      setPaymentError("");

      const response = await api.put(
        `/fines/${selectedFine.id}/pay`
      );

      setFines((currentFines) =>
        currentFines.map((fine) =>
          fine.id === selectedFine.id
            ? response.data
            : fine
        )
      );

      setSelectedFine(null);
    } catch (err) {
      console.error("Error paying fine:", err);
      setPaymentError(
        "Unable to process the payment. Please try again."
      );
    } finally {
      setPaying(false);
    }
  };

  const unpaidFines = fines.filter((fine) => !fine.paid);

  const totalUnpaid = unpaidFines.reduce(
    (total, fine) => total + Number(fine.amount || 0),
    0
  );

const handlePayFine = async (fine) => {
  try {
    setPaying(true);

    await api.put(`/fines/${fine.id}/pay`);

    setFines((prevFines) =>
      prevFines.map((item) =>
        item.id === fine.id
          ? {
              ...item,
              paid: true,
              paidDate: new Date().toISOString().split("T")[0],
            }
          : item
      )
    );

    setSelectedFine(null);
  } catch (err) {
    console.error("Error paying fine:", err);
    setError("Unable to process the payment. Please try again.");
  } finally {
    setPaying(false);
  }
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
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-sm text-orange-300">
            <IndianRupee size={16} />
            Fine Management
          </div>

          <h1 className="mt-6 text-4xl font-bold sm:text-5xl">
            My
            <span className="ml-3 bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
              Fines
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-slate-400">
            Keep track of your library fines and payment status.
          </p>
        </motion.div>

        {/* Summary Cards */}
        {!loading && !error && (
          <section className="mt-10 grid gap-5 md:grid-cols-3">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-400">
                <IndianRupee size={23} />
              </div>

              <p className="mt-5 text-sm text-slate-400">
                Total Fines
              </p>

              <h2 className="mt-1 text-3xl font-bold">
                {fines.length}
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-400">
                <AlertCircle size={23} />
              </div>

              <p className="mt-5 text-sm text-slate-400">
                Unpaid Fines
              </p>

              <h2 className="mt-1 text-3xl font-bold">
                {unpaidFines.length}
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-3xl border border-orange-500/20 bg-orange-500/[0.07] p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-400">
                <IndianRupee size={23} />
              </div>

              <p className="mt-5 text-sm text-slate-400">
                Amount Due
              </p>

              <h2 className="mt-1 text-3xl font-bold text-orange-300">
                ₹{totalUnpaid.toFixed(2)}
              </h2>
            </motion.div>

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
              Loading your fines...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="mt-10 rounded-3xl border border-red-500/20 bg-red-500/5 p-10 text-center">
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && fines.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 rounded-3xl border border-white/10 bg-white/[0.04] p-16 text-center"
          >
            <CheckCircle2
              size={52}
              className="mx-auto text-emerald-400"
            />

            <h2 className="mt-5 text-2xl font-bold">
              No fines found
            </h2>

            <p className="mt-2 text-slate-400">
              Great! You don't have any library fines.
            </p>
          </motion.div>
        )}

      {/* Fine List */}
      {!loading && !error && fines.length > 0 && (
        <section className="mt-10">
          <div className="mb-6">
            <h2 className="text-2xl font-bold">Fine History</h2>
            <p className="mt-1 text-sm text-slate-400">
              {fines.filter((fine) => fine.paid).length} paid ·{" "}
              {unpaidFines.length} unpaid
            </p>
          </div>

          <div className="space-y-5">
            {fines.map((fine, index) => (
              <motion.div
                key={fine.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-indigo-500/30"
              >
                <div className="grid gap-6 lg:grid-cols-[1.4fr_1.1fr_0.8fr_0.7fr_auto] lg:items-center">

                  {/* Book */}
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
                      <BookOpen size={24} />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold">
                        {fine.borrowing?.book?.title || "Book"}
                      </h3>

                      <p className="mt-1 text-sm text-slate-400">
                        {fine.borrowing?.book?.author || "Unknown author"}
                      </p>
                    </div>
                  </div>

                  {/* Fine Reason */}
                  <div>
                    <div className="flex items-center gap-2 text-sm text-slate-400">
                      <FileText size={16} />
                      <span>Fine Details</span>
                    </div>

                    <p className="mt-2 font-medium text-slate-200">
                      {fine.reason || "No reason provided"}
                    </p>
                  </div>

                  {/* Dates */}
                  <div>
                    <div className="flex items-center gap-2 text-sm text-slate-400">
                      <CalendarDays size={16} />
                      <span>Generated</span>
                    </div>

                    <p className="mt-2 font-semibold">
                      {fine.generatedDate || "—"}
                    </p>

                    {fine.paid && fine.paidDate && (
                      <p className="mt-1 text-xs text-emerald-400">
                        Paid: {fine.paidDate}
                      </p>
                    )}
                  </div>

                  {/* Amount */}
                  <div>
                    <p className="text-sm text-slate-400">
                      Fine Amount
                    </p>

                    <p className="mt-2 text-2xl font-bold text-orange-300">
                      ₹{Number(fine.amount || 0).toFixed(2)}
                    </p>
                  </div>

                  {/* Status + Payment */}
                  <div className="flex items-center gap-3 lg:justify-end">
                    <div
                      className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${
                        fine.paid
                          ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                          : "border-orange-500/20 bg-orange-500/10 text-orange-400"
                      }`}
                    >
                      {fine.paid ? (
                        <>
                          <CheckCircle2 size={16} />
                          Paid
                        </>
                      ) : (
                        <>
                          <Clock3 size={16} />
                          Unpaid
                        </>
                      )}
                    </div>

                    {!fine.paid && (
                      <button
                        onClick={() => handlePayFine(fine)}
                        className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] hover:shadow-lg hover:shadow-orange-500/20"
                      >
                        <CreditCard size={17} />
                        Pay ₹{Number(fine.amount || 0).toFixed(2)}
                      </button>
                    )}
                  </div>

                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}
      </main>

      {/* Payment Confirmation Modal */}
      <AnimatePresence>
        {selectedFine && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm"
            onClick={() => {
              if (!paying) {
                setSelectedFine(null);
                setPaymentError("");
              }
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl border border-white/10 bg-[#11182f] p-6 shadow-2xl"
            >

              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-400">
                  <CreditCard size={23} />
                </div>

                <button
                  onClick={() => {
                    if (!paying) {
                      setSelectedFine(null);
                      setPaymentError("");
                    }
                  }}
                  className="text-slate-400 transition hover:text-white"
                >
                  <X size={22} />
                </button>
              </div>

              <h2 className="mt-6 text-2xl font-bold">
                Confirm Payment
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                You are about to pay the following library fine.
              </p>

              <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-5">

                <p className="font-semibold">
                  {selectedFine.borrowing?.book?.title || "Book"}
                </p>

                <p className="mt-2 text-sm text-slate-400">
                  Amount to pay
                </p>

                <p className="mt-1 text-3xl font-bold text-orange-300">
                  ₹{Number(selectedFine.amount).toFixed(2)}
                </p>

                {selectedFine.reason && (
                  <p className="mt-4 text-sm text-slate-400">
                    Reason:{" "}
                    <span className="text-slate-300">
                      {selectedFine.reason}
                    </span>
                  </p>
                )}

              </div>

              {paymentError && (
                <div className="mt-4 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                  {paymentError}
                </div>
              )}

              <div className="mt-6 grid grid-cols-2 gap-3">

                <button
                  disabled={paying}
                  onClick={() => {
                    setSelectedFine(null);
                    setPaymentError("");
                  }}
                  className="rounded-xl border border-white/10 py-3 font-semibold text-slate-300 transition hover:bg-white/5 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  disabled={paying}
                  onClick={handlePayment}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
                >
                  {paying ? (
                    <>
                      <LoaderCircle
                        size={18}
                        className="animate-spin"
                      />
                      Processing...
                    </>
                  ) : (
                    <>
                      <CreditCard size={18} />
                      Confirm Payment
                    </>
                  )}
                </button>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default MyFinesPage;