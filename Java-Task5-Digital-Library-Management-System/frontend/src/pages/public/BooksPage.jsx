import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Search,
  User,
  Tag,
  Hash,
  LoaderCircle,
  Library,
  BookPlus,
  CalendarClock,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import api from "../../services/api";
import Navbar from "../../components/Navbar";
import { useAuth } from "../../context/AuthContext";

function BooksPage() {
  const { user } = useAuth();

  const [books, setBooks] = useState([]);
  const [activeBorrowings, setActiveBorrowings] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
      const loadBooks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/books");

      setBooks(response.data);
    } catch (err) {
      console.error("Error loading books:", err);
      setError("Unable to load books. Please try again.");
    } finally {
      setLoading(false);
    }
  };
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/books");

      setBooks(response.data);
    } catch (err) {
      console.error("Error loading books:", err);
      setError("Unable to load books. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const loadActiveBorrowings = async () => {
    if (!user?.id) {
      setActiveBorrowings([]);
      return;
    }

    try {
      const response = await api.get(`/borrowings/user/${user.id}`);

      const active = response.data.filter(
        (borrowing) => !borrowing.returned
      );

      setActiveBorrowings(active);
    } catch (err) {
      console.error("Error loading borrowings:", err);
    }
  };

  const handleReturnBook = async (borrowing, book) => {
    try {
      setActionLoading(book.id);
      setError("");
      setMessage("");

      await api.post(`/borrowings/${borrowing.id}/return`);

      setMessage(
        `"${book.title}" has been returned successfully.`
      );

      await loadBooks();
      await loadActiveBorrowings();

    } catch (err) {
      console.error("Error returning book:", err);

      setError(
        err.response?.data?.message ||
        "Unable to return this book. Please try again."
      );
    } finally {
      setActionLoading(null);
    }
  };

  const categories = [
    "All",
    ...new Set(
      books
        .map((book) => book.category)
        .filter(Boolean)
    ),
  ];

  const filteredBooks = books.filter((book) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      book.title?.toLowerCase().includes(searchText) ||
      book.author?.toLowerCase().includes(searchText) ||
      book.category?.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "All" ||
      book.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleIssueBook = async (book) => {
    if (!user) {
      setError("Please login first to issue a book.");
      return;
    }

    try {
      setActionLoading(book.id);
      setError("");
      setMessage("");

      await api.post("/borrowings/issue", null, {
        params: {
          userId: user.id,
          bookId: book.id,
        },
      });

      setMessage(
        `"${book.title}" has been issued successfully. Please return it within 14 days.`
      );

      await loadBooks();
      await loadActiveBorrowings();
    } catch (err) {
      console.error("Error issuing book:", err);

      setError(
        err.response?.data?.message ||
          "Unable to issue this book. Please try again."
      );
    } finally {
      setActionLoading(null);
    }
  };

  const handleReserveBook = async (book) => {
    if (!user) {
      setError("Please login first to reserve a book.");
      return;
    }

    try {
      setActionLoading(book.id);
      setError("");
      setMessage("");

      await api.post("/reservations", null, {
        params: {
          userId: user.id,
          bookId: book.id,
        },
      });

      setMessage(
        `You have successfully reserved "${book.title}".`
      );
    } catch (err) {
      console.error("Error reserving book:", err);

      setError(
        err.response?.data?.message ||
          "Unable to reserve this book. Please try again."
      );
    } finally {
      setActionLoading(null);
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
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">
            <Library size={16} />
            Explore our collection
          </div>

          <h1 className="mt-6 text-4xl font-bold sm:text-5xl">
            Discover your next
            <span className="block bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              great read.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-slate-400">
            Browse our growing collection of books and discover something
            new to read.
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative mx-auto mt-12 max-w-2xl"
        >
          <Search
            size={20}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, author or category..."
            className="w-full rounded-2xl border border-white/10 bg-white/[0.04] py-4 pl-14 pr-5 text-white outline-none transition placeholder:text-slate-600 focus:border-indigo-500"
          />
        </motion.div>

        {/* Categories */}
        {!loading && !error && categories.length > 1 && (
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                  selectedCategory === category
                    ? "bg-indigo-500 text-white"
                    : "border border-white/10 bg-white/[0.03] text-slate-400 hover:border-indigo-500/40 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {/* Success Message */}
        {message && (
          <div className="mx-auto mt-10 flex max-w-3xl items-center gap-3 rounded-2xl border border-green-500/20 bg-green-500/10 px-5 py-4 text-green-300">
            <CheckCircle2 size={20} />
            <p>{message}</p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="mx-auto mt-10 flex max-w-3xl items-center gap-3 rounded-2xl border border-red-500/20 bg-red-500/10 px-5 py-4 text-red-300">
            <AlertCircle size={20} />
            <p>{error}</p>
          </div>
        )}

        {/* Count */}
        {!loading && !error && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold">
              Available Books
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              {filteredBooks.length} books found
            </p>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24">
            <LoaderCircle
              size={42}
              className="animate-spin text-indigo-400"
            />

            <p className="mt-4 text-slate-400">
              Loading books...
            </p>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && filteredBooks.length === 0 && (
          <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-16 text-center">
            <BookOpen
              size={45}
              className="mx-auto text-slate-500"
            />

            <h3 className="mt-5 text-xl font-semibold">
              No books found
            </h3>

            <p className="mt-2 text-slate-400">
              Try searching for something else.
            </p>
          </div>
        )}

        {/* Books Grid */}
        {!loading && !error && filteredBooks.length > 0 && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredBooks.map((book, index) => {
              const isAvailable = book.availableQuantity > 0;

              const activeBorrowing = activeBorrowings.find(
                (borrowing) => borrowing.book.id === book.id
              );

              const alreadyBorrowed = !!activeBorrowing;

              const isProcessing = actionLoading === book.id;

              return (
                <motion.div
                  key={book.id}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  whileHover={{ y: -6 }}
                  className="group flex flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-indigo-500/40"
                >
                  {/* Book Icon */}
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-400">
                    <BookOpen size={27} />
                  </div>

                  <h3 className="mt-5 text-xl font-bold">
                    {book.title}
                  </h3>

                  <div className="mt-5 space-y-3 text-sm text-slate-400">

                    <div className="flex items-center gap-3">
                      <User size={16} />
                      <span>{book.author}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <Tag size={16} />
                      <span>{book.category}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <Hash size={16} />
                      <span>{book.isbn}</span>
                    </div>

                  </div>

                  {/* Availability */}
                  <div className="mt-6 border-t border-white/10 pt-5">

                    <p className="text-xs text-slate-500">
                      Availability
                    </p>

                    <div className="mt-2 flex items-center justify-between">
                      <span
                        className={`text-lg font-semibold ${
                          isAvailable
                            ? "text-green-400"
                            : "text-red-400"
                        }`}
                      >
                        {isAvailable
                          ? `${book.availableQuantity} available`
                          : "Currently unavailable"}
                      </span>

                      <span className="text-sm text-slate-500">
                        / {book.quantity} total
                      </span>
                    </div>

                  </div>

                  {/* Action */}
                  {/* Action */}
                  {user && (
                    <>
                      {alreadyBorrowed && (
                        <p className="mt-5 text-sm font-medium text-amber-300">
                          You already have this book
                        </p>
                      )}

                      <button
                        onClick={() => {
                          if (alreadyBorrowed) {
                            handleReturnBook(activeBorrowing, book);
                          } else if (isAvailable) {
                            handleIssueBook(book);
                          } else {
                            handleReserveBook(book);
                          }
                        }}
                        disabled={isProcessing}
                        className={`mt-4 flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${
                          alreadyBorrowed
                            ? "border border-indigo-500/40 bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500/20"
                            : isAvailable
                            ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:scale-[1.02]"
                            : "border border-purple-500/30 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20"
                        }`}
                      >
                        {isProcessing ? (
                          <>
                            <LoaderCircle
                              size={17}
                              className="animate-spin"
                            />
                            Processing...
                          </>
                        ) : alreadyBorrowed ? (
                          <>
                            <RotateCcw size={17} />
                            Return Book
                          </>
                        ) : isAvailable ? (
                          <>
                            <BookPlus size={17} />
                            Issue Book
                          </>
                        ) : (
                          <>
                            <CalendarClock size={17} />
                            Reserve Book
                          </>
                        )}
                      </button>
                    </>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

export default BooksPage;