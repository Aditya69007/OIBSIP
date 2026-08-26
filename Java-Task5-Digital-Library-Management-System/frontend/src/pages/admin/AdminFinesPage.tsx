import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  IndianRupee,
  AlertCircle,
  CheckCircle2,
  Clock3,
  LoaderCircle,
  BookOpen,
  User,
  CalendarDays,
  Plus,
  X,
  FileText,
  Zap,
  HandCoins,
  Search,
  ChevronDown,
} from "lucide-react";

import api from "../../services/api";
import Navbar from "../../components/Navbar";

function AdminFinesPage() {
  const [fines, setFines] = useState<any[]>([]);
  const [borrowings, setBorrowings] = useState<any[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [payingId, setPayingId] = useState<number | null>(null);

  const [showManualFine, setShowManualFine] = useState(false);
  const [selectedBorrowingId, setSelectedBorrowingId] = useState("");
  const [borrowingSearch, setBorrowingSearch] = useState("");
  const [showBorrowingDropdown, setShowBorrowingDropdown] = useState(false);
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");

  const [creatingFine, setCreatingFine] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);

      const [finesResponse, borrowingsResponse] = await Promise.all([
        api.get("/fines"),
        api.get("/borrowings"),
      ]);

      setFines(finesResponse.data);
      setBorrowings(borrowingsResponse.data);

      setError("");
    } catch (err) {
      console.error("Error loading fine data:", err);
      setError("Unable to load fine records. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleMarkAsPaid = async (fineId: number) => {
    try {
      setPayingId(fineId);

      await api.put(`/fines/${fineId}/pay`);

      await loadData();
    } catch (err) {
      console.error("Error marking fine as paid:", err);
      alert("Unable to mark this fine as paid.");
    } finally {
      setPayingId(null);
    }
  };

  const handleCreateManualFine = async (
    event: React.FormEvent
  ) => {
    event.preventDefault();

    if (!selectedBorrowingId || !amount || !reason.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      setCreatingFine(true);

      await api.post(
        `/fines/manual/${selectedBorrowingId}`,
        null,
        {
          params: {
            amount: Number(amount),
            reason: reason.trim(),
          },
        }
      );

      setSelectedBorrowingId("");
      setAmount("");
      setReason("");
      setShowManualFine(false);

      await loadData();
    } catch (err: any) {
      console.error("Error creating manual fine:", err);

      alert(
        err.response?.data?.message ||
          "Unable to create manual fine."
      );
    } finally {
      setCreatingFine(false);
    }
  };

  const unpaidFines = fines.filter((fine) => !fine.paid);

  const paidFines = fines.filter((fine) => fine.paid);

  const totalUnpaid = unpaidFines.reduce(
    (total, fine) => total + Number(fine.amount || 0),
    0
  );

  const filteredBorrowings = borrowings.filter((borrowing) => {
  const search = borrowingSearch.toLowerCase();

  const bookTitle = borrowing.book?.title?.toLowerCase() || "";
  const userName = borrowing.user?.name?.toLowerCase() || "";
  const userEmail = borrowing.user?.email?.toLowerCase() || "";

  return (
    bookTitle.includes(search) ||
    userName.includes(search) ||
    userEmail.includes(search)
  );
});

  return (
    <div className="min-h-screen bg-[#080d22] text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 lg:px-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-sm text-orange-300">
              <IndianRupee size={16} />
              Fine Management
            </div>

            <h1 className="mt-6 text-4xl font-bold sm:text-5xl">
              Manage
              <span className="ml-3 bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
                Fines
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-slate-400">
              Manage automatic overdue fines and create manual fines
              for library members.
            </p>
          </div>

          <button
            onClick={() => setShowManualFine(true)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-3 font-semibold text-white transition hover:scale-[1.02]"
          >
            <Plus size={20} />
            Add Manual Fine
          </button>
        </motion.div>

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-28">
            <LoaderCircle
              size={42}
              className="animate-spin text-indigo-400"
            />

            <p className="mt-4 text-slate-400">
              Loading fine records...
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

        {!loading && !error && (
          <>
            {/* Stats */}
            <section className="mt-10 grid gap-5 md:grid-cols-3">

              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
                  <IndianRupee size={23} />
                </div>

                <p className="mt-5 text-sm text-slate-400">
                  Total Fines
                </p>

                <h2 className="mt-1 text-3xl font-bold">
                  {fines.length}
                </h2>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-400">
                  <Clock3 size={23} />
                </div>

                <p className="mt-5 text-sm text-slate-400">
                  Unpaid Fines
                </p>

                <h2 className="mt-1 text-3xl font-bold">
                  {unpaidFines.length}
                </h2>
              </div>

              <div className="rounded-3xl border border-orange-500/20 bg-orange-500/[0.07] p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-400">
                  <IndianRupee size={23} />
                </div>

                <p className="mt-5 text-sm text-slate-400">
                  Outstanding Amount
                </p>

                <h2 className="mt-1 text-3xl font-bold text-orange-300">
                  ₹{totalUnpaid.toFixed(2)}
                </h2>
              </div>

            </section>

            {/* Empty State */}
            {fines.length === 0 && (
              <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.04] p-16 text-center">
                <CheckCircle2
                  size={52}
                  className="mx-auto text-emerald-400"
                />

                <h2 className="mt-5 text-2xl font-bold">
                  No fines found
                </h2>

                <p className="mt-2 text-slate-400">
                  There are currently no fine records in the system.
                </p>
              </div>
            )}

            {/* Fine List */}
            {fines.length > 0 && (
              <section className="mt-10 space-y-5">

                <div>
                  <h2 className="text-2xl font-bold">
                    All Fine Records
                  </h2>

                  <p className="mt-1 text-sm text-slate-400">
                    {paidFines.length} paid · {unpaidFines.length} unpaid
                  </p>
                </div>

                {fines.map((fine, index) => (
                  <motion.div
                    key={fine.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-orange-500/30"
                  >

                    <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">

                      {/* Book */}
                      <div className="flex min-w-[210px] items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
                          <BookOpen size={22} />
                        </div>

                        <div>
                          <h3 className="text-lg font-bold">
                            {fine.borrowing?.book?.title ||
                              "Unknown Book"}
                          </h3>

                          <p className="mt-1 text-sm text-slate-400">
                            {fine.borrowing?.book?.author ||
                              "Unknown Author"}
                          </p>
                        </div>
                      </div>

                      {/* User */}
                      <div className="min-w-[160px]">
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <User size={15} />
                          Member
                        </div>

                        <p className="mt-2 font-semibold">
                          {fine.borrowing?.user?.name ||
                            "Unknown User"}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {fine.borrowing?.user?.email ||
                            "Not available"}
                        </p>
                      </div>

                      {/* Fine Details */}
                      <div className="min-w-[180px]">
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <FileText size={15} />
                          Fine Details
                        </div>

                        <p className="mt-2 text-sm text-slate-300">
                          {fine.reason || "No reason provided"}
                        </p>

                        <div className="mt-2">
                          {fine.fineType === "AUTOMATIC" ? (
                            <span className="inline-flex items-center gap-1 rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-300">
                              <Zap size={13} />
                              Automatic
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-300">
                              <HandCoins size={13} />
                              Manual
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Date */}
                      <div className="min-w-[120px]">
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <CalendarDays size={15} />
                          Generated
                        </div>

                        <p className="mt-2 font-semibold">
                          {fine.generatedDate}
                        </p>

                        {fine.paidDate && (
                          <p className="mt-1 text-xs text-emerald-400">
                            Paid: {fine.paidDate}
                          </p>
                        )}
                      </div>

                      {/* Amount */}
                      <div>
                        <p className="text-xs text-slate-500">
                          Fine Amount
                        </p>

                        <p className="mt-1 text-2xl font-bold text-orange-300">
                          ₹{Number(fine.amount).toFixed(2)}
                        </p>
                      </div>

                      {/* Status */}
                      <div className="flex flex-wrap items-center gap-3">

                        {fine.paid ? (
                          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-400">
                            <CheckCircle2 size={16} />
                            Paid
                          </div>
                        ) : (
                          <>
                            <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-sm font-semibold text-orange-400">
                              <Clock3 size={16} />
                              Unpaid
                            </div>

                            <button
                              onClick={() =>
                                handleMarkAsPaid(fine.id)
                              }
                              disabled={payingId === fine.id}
                              className="rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 text-sm font-semibold text-white transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                              {payingId === fine.id
                                ? "Updating..."
                                : "Mark Paid"}
                            </button>
                          </>
                        )}

                      </div>

                    </div>
                  </motion.div>
                ))}

              </section>
            )}
          </>
        )}

        {/* Manual Fine Modal */}
        {showManualFine && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="relative w-full max-w-lg rounded-3xl border border-white/10 bg-[#10172f] p-6 shadow-2xl"
            >

              <button
                onClick={() => setShowManualFine(false)}
                className="absolute right-5 top-5 rounded-xl p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                <X size={20} />
              </button>

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-400">
                <IndianRupee size={23} />
              </div>

              <h2 className="mt-5 text-2xl font-bold">
                Add Manual Fine
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Select a borrowing record and add a fine with a reason.
              </p>

              <form
                onSubmit={handleCreateManualFine}
                className="mt-6 space-y-5"
              >

                {/* Borrowing */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Select Book / Member
                  </label>

                <div className="relative">
                  {/* Search Input */}
                  <div className="relative">
                    <Search
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                    />

                    <input
                      type="text"
                      value={borrowingSearch}
                      onFocus={() => setShowBorrowingDropdown(true)}
                      onChange={(event) => {
                        setBorrowingSearch(event.target.value);
                        setShowBorrowingDropdown(true);
                        setSelectedBorrowingId("");
                      }}
                      placeholder="Search book, member or email..."
                      className="w-full rounded-xl border border-white/10 bg-[#080d22] py-3 pl-11 pr-10 text-white outline-none transition placeholder:text-slate-600 focus:border-orange-500"
                    />

                    <ChevronDown
                      size={18}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                    />
                  </div>

                  {/* Search Results */}
                  {showBorrowingDropdown && (
                    <div className="absolute z-50 mt-2 max-h-64 w-full overflow-y-auto rounded-xl border border-white/10 bg-[#080d22] shadow-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                      
                      {filteredBorrowings.length > 0 ? (
                        filteredBorrowings.map((borrowing) => (
                          <button
                            type="button"
                            key={borrowing.id}
                            onClick={() => {
                              setSelectedBorrowingId(String(borrowing.id));
                              setBorrowingSearch(
                                `${borrowing.book?.title || "Unknown Book"} — ${
                                  borrowing.user?.name || "Unknown User"
                                }`
                              );
                              setShowBorrowingDropdown(false);
                            }}
                            className={`flex w-full flex-col border-b border-white/5 px-4 py-3 text-left transition last:border-0 hover:bg-white/5 ${
                              String(borrowing.id) === selectedBorrowingId
                                ? "bg-orange-500/10"
                                : ""
                            }`}
                          >
                            <span className="font-semibold text-white">
                              {borrowing.book?.title || "Unknown Book"}
                            </span>

                            <span className="mt-1 text-sm text-slate-400">
                              {borrowing.user?.name || "Unknown User"}
                              {borrowing.user?.email &&
                                ` • ${borrowing.user.email}`}
                            </span>
                          </button>
                        ))
                      ) : (
                        <div className="px-4 py-6 text-center text-sm text-slate-500">
                          No borrowing records found.
                        </div>
                      )}
                    </div>
                  )}
                </div>                
    
              </div>

                {/* Amount */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Fine Amount (₹)
                  </label>

                  <input
                    type="number"
                    min="1"
                    step="0.01"
                    value={amount}
                    onChange={(event) =>
                      setAmount(event.target.value)
                    }
                    placeholder="Enter fine amount"
                    className="w-full rounded-xl border border-white/10 bg-[#080d22] px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-orange-500"
                  />
                </div>

                {/* Reason */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Reason
                  </label>

                  <textarea
                    rows={4}
                    value={reason}
                    onChange={(event) =>
                      setReason(event.target.value)
                    }
                    placeholder="Example: Book was returned with damaged pages"
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#080d22] px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-orange-500"
                  />
                </div>

                <div className="flex gap-3 pt-2">

                  <button
                    type="button"
                    onClick={() => setShowManualFine(false)}
                    className="flex-1 rounded-xl border border-white/10 px-4 py-3 font-semibold text-slate-300 transition hover:bg-white/5"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={creatingFine}
                    className="flex-1 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
                  >
                    {creatingFine
                      ? "Creating..."
                      : "Create Fine"}
                  </button>

                </div>

              </form>
            </motion.div>
          </div>
        )}

      </main>
    </div>
  );
}

export default AdminFinesPage;