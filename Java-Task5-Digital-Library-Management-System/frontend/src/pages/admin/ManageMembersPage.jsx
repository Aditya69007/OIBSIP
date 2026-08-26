import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Search,
  Pencil,
  Trash2,
  X,
  Save,
  LoaderCircle,
  Mail,
  User,
  Shield,
} from "lucide-react";
import api from "../../services/api";
import Navbar from "../../components/Navbar";

const emptyUser = {
  name: "",
  email: "",
  password: "",
  role: "USER",
};

function ManageMembersPage() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState(emptyUser);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadUsers = async () => {
        try {
        setLoading(true);

        const response = await api.get("/users");

        setUsers(response.data);
        } catch (err) {
        console.error("Error loading users:", err);
        setError("Unable to load members.");
        } finally {
        setLoading(false);
        }
    };
    loadUsers();
  }, []);

  const filteredUsers = users.filter((user) => {
    const searchText = search.toLowerCase();

    return (
      user.name?.toLowerCase().includes(searchText) ||
      user.email?.toLowerCase().includes(searchText) ||
      user.role?.toLowerCase().includes(searchText)
    );
  });

  const openEditModal = (user) => {
    setEditingUser(user);

    setFormData({
      name: user.name || "",
      email: user.email || "",
      password: user.password || "",
      role: user.role || "USER",
    });

    setError("");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    if (!submitting) {
      setIsModalOpen(false);
      setEditingUser(null);
      setFormData(emptyUser);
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

    if (!editingUser) return;

    try {
      setSubmitting(true);
      setError("");

      const response = await api.put(
        `/users/${editingUser.id}`,
        formData
      );

      setUsers((currentUsers) =>
        currentUsers.map((user) =>
          user.id === editingUser.id
            ? response.data
            : user
        )
      );

      closeModal();
    } catch (err) {
      console.error("Error updating user:", err);

      setError(
        err.response?.data?.message ||
          "Unable to update member."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (user) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${user.name}?`
    );

    if (!confirmed) return;

    try {
      await api.delete(`/users/${user.id}`);

      setUsers((currentUsers) =>
        currentUsers.filter(
          (currentUser) => currentUser.id !== user.id
        )
      );
    } catch (err) {
      console.error("Error deleting user:", err);

      alert(
        err.response?.data?.message ||
          "Unable to delete member."
      );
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
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">
            <Users size={16} />
            Member Management
          </div>

          <h1 className="mt-5 text-4xl font-bold sm:text-5xl">
            Manage
            <span className="block bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Members.
            </span>
          </h1>

          <p className="mt-4 text-slate-400">
            View and manage all registered library members.
          </p>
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
            placeholder="Search by name, email or role..."
            className="w-full rounded-2xl border border-white/10 bg-white/[0.04] py-4 pl-14 pr-5 outline-none transition placeholder:text-slate-600 focus:border-indigo-500"
          />
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24">
            <LoaderCircle
              size={42}
              className="animate-spin text-indigo-400"
            />

            <p className="mt-4 text-slate-400">
              Loading members...
            </p>
          </div>
        )}

        {/* Members */}
        {!loading && filteredUsers.length === 0 && (
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-16 text-center">
            <Users
              size={45}
              className="mx-auto text-slate-500"
            />

            <h3 className="mt-5 text-xl font-semibold">
              No members found
            </h3>

            <p className="mt-2 text-slate-400">
              Try searching for a different member.
            </p>
          </div>
        )}

        {!loading && filteredUsers.length > 0 && (
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredUsers.map((user, index) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-indigo-500/40"
              >
                {/* User Icon */}
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-400">
                    <User size={27} />
                  </div>

                  <div
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      user.role === "ADMIN"
                        ? "border border-purple-500/20 bg-purple-500/10 text-purple-300"
                        : "border border-green-500/20 bg-green-500/10 text-green-400"
                    }`}
                  >
                    {user.role}
                  </div>
                </div>

                {/* User Info */}
                <h3 className="mt-5 text-xl font-bold">
                  {user.name}
                </h3>

                <div className="mt-4 flex items-center gap-3 text-sm text-slate-400">
                  <Mail size={16} />
                  <span className="break-all">
                    {user.email}
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-3 text-sm text-slate-400">
                  <Shield size={16} />
                  {user.role === "ADMIN"
                    ? "Administrator"
                    : "Library Member"}
                </div>

                {/* Actions */}
                <div className="mt-6 flex gap-3 border-t border-white/10 pt-5">
                  <button
                    onClick={() => openEditModal(user)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-indigo-500/20 bg-indigo-500/10 py-3 text-indigo-300 transition hover:bg-indigo-500/20"
                  >
                    <Pencil size={17} />
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(user)}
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

      {/* Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#0d1430] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-bold">
                    Edit Member
                  </h2>

                  <p className="mt-1 text-sm text-slate-400">
                    Update member information.
                  </p>
                </div>

                <button
                  onClick={closeModal}
                  className="rounded-xl p-2 text-slate-400 transition hover:bg-white/5 hover:text-white"
                >
                  <X size={22} />
                </button>
              </div>

              {error && (
                <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
                  {error}
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                className="mt-7 space-y-5"
              >
                <div>
                  <label className="text-sm text-slate-300">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-sm text-slate-300">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-sm text-slate-300">
                    Password
                  </label>

                  <input
                    type="text"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-sm text-slate-300">
                    Role
                  </label>

                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#111936] px-4 py-3.5 outline-none focus:border-indigo-500"
                  >
                    <option value="USER">
                      USER
                    </option>

                    <option value="ADMIN">
                      ADMIN
                    </option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 py-3.5 font-semibold transition hover:scale-[1.02] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <LoaderCircle
                        size={19}
                        className="animate-spin"
                      />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save size={19} />
                      Save Changes
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ManageMembersPage;