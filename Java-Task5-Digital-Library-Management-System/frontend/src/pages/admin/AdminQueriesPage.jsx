import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  MessageSquare,
  User,
  Mail,
  Clock3,
  CheckCircle2,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import api from "../../services/api";

function AdminQueriesPage() {
  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  
  useEffect(() => {
      const loadQueries = async () => {
        try {
          setLoading(true);
    
          const response = await api.get("/contact-queries");
          setQueries(response.data);
    
          setError("");
        } catch (err) {
          console.error("Error loading queries:", err);
          setError("Unable to load contact queries.");
        } finally {
          setLoading(false);
        }
      };
    loadQueries();
  }, []);

  const handleResolve = async (id) => {
    try {
      setUpdatingId(id);

      const response = await api.put(
        `/contact-queries/${id}/resolve`
      );

      setQueries((previousQueries) =>
        previousQueries.map((query) =>
          query.id === id ? response.data : query
        )
      );
    } catch (err) {
      console.error("Error resolving query:", err);
      alert("Unable to resolve this query.");
    } finally {
      setUpdatingId(null);
    }
  };

  const unresolvedQueries = queries.filter(
    (query) => !query.resolved
  );

  const resolvedQueries = queries.filter(
    (query) => query.resolved
  );

  return (
    <div className="min-h-screen bg-[#080d22] text-white">
      <main className="mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 lg:px-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">
            <MessageSquare size={16} />
            Support Center
          </div>

          <h1 className="mt-6 text-4xl font-bold sm:text-5xl">
            Contact
            <span className="ml-3 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Queries
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-slate-400">
            View and manage messages submitted by library members.
          </p>
        </motion.div>

        {/* Stats */}
        {!loading && !error && (
          <section className="mt-10 grid gap-5 md:grid-cols-3">

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <MessageSquare className="text-indigo-400" size={25} />

              <p className="mt-5 text-sm text-slate-400">
                Total Queries
              </p>

              <h2 className="mt-1 text-3xl font-bold">
                {queries.length}
              </h2>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <Clock3 className="text-orange-400" size={25} />

              <p className="mt-5 text-sm text-slate-400">
                Unresolved
              </p>

              <h2 className="mt-1 text-3xl font-bold">
                {unresolvedQueries.length}
              </h2>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <CheckCircle2 className="text-emerald-400" size={25} />

              <p className="mt-5 text-sm text-slate-400">
                Resolved
              </p>

              <h2 className="mt-1 text-3xl font-bold">
                {resolvedQueries.length}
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
              Loading contact queries...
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
        {!loading && !error && queries.length === 0 && (
          <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.04] p-16 text-center">
            <MessageSquare
              size={52}
              className="mx-auto text-slate-500"
            />

            <h2 className="mt-5 text-2xl font-bold">
              No contact queries
            </h2>

            <p className="mt-2 text-slate-400">
              No messages have been submitted yet.
            </p>
          </div>
        )}

        {/* Queries */}
        {!loading && !error && queries.length > 0 && (
          <section className="mt-10 space-y-5">

            <h2 className="text-2xl font-bold">
              All Messages
            </h2>

            {queries.map((query, index) => (
              <motion.div
                key={query.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-6"
              >

                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">

                  <div className="flex-1">

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">

                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
                        <User size={22} />
                      </div>

                      <div>
                        <h3 className="font-bold">
                          {query.name}
                        </h3>

                        <div className="mt-1 flex items-center gap-2 text-sm text-slate-400">
                          <Mail size={14} />
                          {query.email}
                        </div>
                      </div>

                    </div>

                    <div className="mt-6 rounded-2xl border border-white/5 bg-black/10 p-5">
                      <p className="leading-relaxed text-slate-300">
                        {query.message}
                      </p>
                    </div>

                    <p className="mt-4 text-xs text-slate-500">
                      Submitted:{" "}
                      {query.createdAt
                        ? new Date(query.createdAt).toLocaleString()
                        : "Not available"}
                    </p>

                  </div>

                  <div className="flex flex-col items-start gap-3">

                    {query.resolved ? (
                      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-400">
                        <CheckCircle2 size={16} />
                        Resolved
                      </span>
                    ) : (
                      <>
                        <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-sm font-semibold text-orange-400">
                          <Clock3 size={16} />
                          Unresolved
                        </span>

                        <button
                          onClick={() => handleResolve(query.id)}
                          disabled={updatingId === query.id}
                          className="rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 text-sm font-semibold transition hover:opacity-90 disabled:opacity-60"
                        >
                          {updatingId === query.id
                            ? "Updating..."
                            : "Mark as Resolved"}
                        </button>
                      </>
                    )}

                  </div>

                </div>

              </motion.div>
            ))}

          </section>
        )}

      </main>
    </div>
  );
}

export default AdminQueriesPage;