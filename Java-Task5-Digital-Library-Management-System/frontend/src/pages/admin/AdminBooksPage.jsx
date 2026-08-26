import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Plus,
  Search,
  Pencil,
  Trash2,
  User,
  Tag,
  Hash,
  LoaderCircle,
  X,
  Save,
  AlertCircle,
} from "lucide-react";
import api from "../../services/api";

const emptyBook = {
  title: "",
  author: "",
  category: "",
  isbn: "",
  quantity: "",
  availableQuantity: "",
};

function AdminBooksPage() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [formData, setFormData] = useState(emptyBook);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const loadBooks = async () => {
    try {
      setLoading(true);

      const response = await api.get("/books");

      setBooks(response.data);
    } catch (err) {
      console.error(err);
      setError("Unable to load books.");
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
      const loadBooks = async () => {
        try {
          setLoading(true);
    
          const response = await api.get("/books");
    
          setBooks(response.data);
        } catch (err) {
          console.error(err);
          setError("Unable to load books.");
        } finally {
          setLoading(false);
        }
      };
      loadBooks();
  }, []);

  const filteredBooks = books.filter((book) => {
    const searchText = search.toLowerCase();

    return (
      book.title?.toLowerCase().includes(searchText) ||
      book.author?.toLowerCase().includes(searchText) ||
      book.category?.toLowerCase().includes(searchText)
    );
  });

  const openAddModal = () => {
    setEditingBook(null);
    setFormData(emptyBook);
    setError("");
    setIsModalOpen(true);
  };

  const openEditModal = (book) => {
    setEditingBook(book);

    setFormData({
      title: book.title || "",
      author: book.author || "",
      category: book.category || "",
      isbn: book.isbn || "",
      quantity: book.quantity ?? "",
      availableQuantity: book.availableQuantity ?? "",
    });

    setError("");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    if (!submitting) {
      setIsModalOpen(false);
      setEditingBook(null);
      setFormData(emptyBook);
      setError("");
    }
  };

  const handleChange = (e) => {
    setFormData((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError("");

      const bookData = {
        ...formData,
        quantity: Number(formData.quantity),
        availableQuantity: Number(formData.availableQuantity),
      };

      if (editingBook) {
        await api.put(`/books/${editingBook.id}`, bookData);
      } else {
        await api.post("/books", bookData);
      }

      setIsModalOpen(false);
      setEditingBook(null);
      setFormData(emptyBook);

      await loadBooks();
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Unable to save the book. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (book) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${book.title}"?`
    );

    if (!confirmed) return;

    try {
      await api.delete(`/books/${book.id}`);

      setBooks((currentBooks) =>
        currentBooks.filter((item) => item.id !== book.id)
      );
    } catch (err) {
      console.error(err);
      alert(
        err.response?.data?.message ||
          "Unable to delete this book."
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#080d22] text-white">

      <main className="mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 lg:px-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">
              <BookOpen size={16} />
              Library Collection
            </div>

            <h1 className="mt-5 text-4xl font-bold sm:text-5xl">
              Manage
              <span className="block bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Books.
              </span>
            </h1>

            <p className="mt-4 text-slate-400">
              Add, edit, and manage your library collection.
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-3 font-semibold transition hover:scale-[1.02]"
          >
            <Plus size={19} />
            Add New Book
          </button>
        </motion.div>

        {/* Search */}
        <div className="relative mt-12 max-w-xl">
          <Search
            size={20}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, author or category..."
            className="w-full rounded-2xl border border-white/10 bg-white/[0.04] py-4 pl-14 pr-5 outline-none transition placeholder:text-slate-600 focus:border-indigo-500"
          />
        </div>

        {/* Book Count */}
        {!loading && (
          <div className="mt-10">
            <h2 className="text-2xl font-bold">
              All Books
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              {filteredBooks.length} books in your collection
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

        {/* Books */}
        {!loading && filteredBooks.length === 0 && (
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-16 text-center">
            <BookOpen
              size={45}
              className="mx-auto text-slate-500"
            />

            <h3 className="mt-5 text-xl font-semibold">
              No books found
            </h3>

            <p className="mt-2 text-slate-400">
              Add a new book or try a different search.
            </p>
          </div>
        )}

        {!loading && filteredBooks.length > 0 && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredBooks.map((book, index) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-indigo-500/40"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-400">
                  <BookOpen size={27} />
                </div>

                <h3 className="mt-5 text-xl font-bold">
                  {book.title}
                </h3>

                <div className="mt-5 space-y-3 text-sm text-slate-400">
                  <div className="flex items-center gap-3">
                    <User size={16} />
                    {book.author}
                  </div>

                  <div className="flex items-center gap-3">
                    <Tag size={16} />
                    {book.category}
                  </div>

                  <div className="flex items-center gap-3">
                    <Hash size={16} />
                    {book.isbn}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                  <div>
                    <p className="text-xs text-slate-500">
                      Total Copies
                    </p>

                    <p className="mt-1 text-lg font-semibold">
                      {book.quantity}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">
                      Available
                    </p>

                    <p className="mt-1 text-lg font-semibold text-green-400">
                      {book.availableQuantity}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => openEditModal(book)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-indigo-500/20 bg-indigo-500/10 py-3 text-indigo-300 transition hover:bg-indigo-500/20"
                  >
                    <Pencil size={17} />
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(book)}
                    className="flex items-center justify-center rounded-xl border border-red-500/20 bg-red-500/10 px-4 text-red-400 transition hover:bg-red-500/20"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>

  {/* Add / Edit Modal */}
  <AnimatePresence>
    {isModalOpen && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        onMouseDown={closeModal}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 30 }}
          transition={{ duration: 0.25 }}
          onMouseDown={(e) => e.stopPropagation()}
          className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#111936] shadow-2xl"
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-5 sm:px-8">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/20">
                {editingBook ? (
                  <Pencil size={21} />
                ) : (
                  <Plus size={23} />
                )}
              </div>

              <div>
                <h2 className="text-xl font-bold sm:text-2xl">
                  {editingBook ? "Edit Book" : "Add New Book"}
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  {editingBook
                    ? "Update the information for this book."
                    : "Add a new book to your library collection."}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={closeModal}
              disabled={submitting}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-400 transition hover:bg-white/10 hover:text-white disabled:opacity-50"
            >
              <X size={21} />
            </button>
          </div>

          {/* Modal Content */}
          <div className="scrollbar-hide overflow-y-auto px-6 py-6 sm:px-8">
            {error && (
              <div className="mb-6 flex items-center gap-3 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
                <AlertCircle size={19} />
                {error}
              </div>
            )}

            <form
              id="book-form"
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* Book Information */}
              <div>
                <div className="mb-4">
                  <h3 className="font-semibold text-white">
                    Book Information
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Enter the basic details of the book.
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  {/* Title */}
                  <div className="md:col-span-2">
                    <label className="mb-2 block text-sm font-medium text-slate-300">
                      Book Title
                    </label>

                    <div className="relative">
                      <BookOpen
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                      />

                      <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                        placeholder="Enter book title"
                        className="w-full rounded-xl border border-white/10 bg-[#0b1128] py-3.5 pl-11 pr-4 text-white outline-none transition placeholder:text-slate-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10"
                      />
                    </div>
                  </div>

                  {/* Author */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-300">
                      Author
                    </label>

                    <div className="relative">
                      <User
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                      />

                      <input
                        type="text"
                        name="author"
                        value={formData.author}
                        onChange={handleChange}
                        required
                        placeholder="Author name"
                        className="w-full rounded-xl border border-white/10 bg-[#0b1128] py-3.5 pl-11 pr-4 text-white outline-none transition placeholder:text-slate-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10"
                      />
                    </div>
                  </div>

                  {/* Category */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-300">
                      Category
                    </label>

                    <div className="relative">
                      <Tag
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                      />

                      <input
                        type="text"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Technology"
                        className="w-full rounded-xl border border-white/10 bg-[#0b1128] py-3.5 pl-11 pr-4 text-white outline-none transition placeholder:text-slate-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10"
                      />
                    </div>
                  </div>

                  {/* ISBN */}
                  <div className="md:col-span-2">
                    <label className="mb-2 block text-sm font-medium text-slate-300">
                      ISBN Number
                    </label>

                    <div className="relative">
                      <Hash
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                      />

                      <input
                        type="text"
                        name="isbn"
                        value={formData.isbn}
                        onChange={handleChange}
                        required
                        placeholder="Enter ISBN number"
                        className="w-full rounded-xl border border-white/10 bg-[#0b1128] py-3.5 pl-11 pr-4 text-white outline-none transition placeholder:text-slate-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Inventory */}
              <div className="rounded-2xl border border-purple-500/15 bg-[#16142b] p-5">
                <div className="mb-5">
                  <h3 className="font-semibold text-white">
                    Inventory Details
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Manage the number of copies available.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Total Quantity */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-300">
                      Total Quantity
                    </label>

                    <input
                      type="number"
                      min="0"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      required
                      placeholder="0"
                      className="w-full rounded-xl border border-white/10 bg-[#0b1128] px-4 py-3.5 text-white outline-none transition placeholder:text-slate-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10"
                    />
                  </div>

                  {/* Available Quantity */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-300">
                      Available Copies
                    </label>

                    <input
                      type="number"
                      min="0"
                      name="availableQuantity"
                      value={formData.availableQuantity}
                      onChange={handleChange}
                      required
                      placeholder="0"
                      className="w-full rounded-xl border border-white/10 bg-[#0b1128] px-4 py-3.5 text-white outline-none transition placeholder:text-slate-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10"
                    />
                  </div>
                </div>
              </div>
            </form>
          </div>

          {/* Modal Footer */}
          <div className="flex flex-col-reverse gap-3 border-t border-white/10 bg-[#0d1430] px-6 py-5 sm:flex-row sm:justify-end sm:px-8">
            <button
              type="button"
              onClick={closeModal}
              disabled={submitting}
              className="rounded-xl border border-white/10 px-6 py-3 font-medium text-slate-300 transition hover:bg-white/5 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              form="book-form"
              disabled={submitting}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-7 py-3 font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <LoaderCircle size={19} className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={19} />
                  {editingBook ? "Save Changes" : "Add Book"}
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

export default AdminBooksPage;