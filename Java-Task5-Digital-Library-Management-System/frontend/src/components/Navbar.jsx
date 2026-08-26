import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Menu,
  X,
  LayoutDashboard,
  LogOut,
  Library,
  ChevronDown,
  User,
  Users,
  Mail,
  History,
  IndianRupee,
  Bookmark,
  MessageSquare,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const hideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/register";

  if (hideNavbar) {
    return null;
  }

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    setProfileOpen(false);
    navigate("/");
  };

  const dashboardPath =
    user?.role === "ADMIN"
      ? "/admin/dashboard"
      : "/dashboard";

  const getInitial = () => {
    return user?.name?.charAt(0)?.toUpperCase() || "U";
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#080d22]/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

        {/* Logo */}
        <Link
          to="/"
          onClick={() => {
            setIsOpen(false);
            setProfileOpen(false);
          }}
          className="flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/20">
            <BookOpen size={23} className="text-white" />
          </div>

          <div>
            <h1 className="text-lg font-bold text-white">
              Digital Library
            </h1>

            <p className="text-xs text-slate-400">
              Knowledge without limits
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 md:flex">

          {/* Guest Navigation */}
          {!user && (
            <>
              <NavLink
                to="/"
                label="Home"
                active={isActive("/")}
              />

              <NavLink
                to="/books"
                label="Books"
                active={isActive("/books")}
              />

              <NavLink
                to="/contact"
                label="Contact"
                active={isActive("/contact")}
              />

              <div className="mx-2 h-6 w-px bg-white/10" />

              <Link
                to="/login"
                className="px-4 py-2 text-sm font-semibold text-slate-300 transition hover:text-white"
              >
                Sign In
              </Link>

              <Link
                to="/register"
                className="rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-500/10 transition hover:scale-[1.03]"
              >
                Get Started
              </Link>
            </>
          )}

          {/* USER Navigation */}
          {user?.role === "USER" && (
            <>
              <NavLink
                to="/"
                label="Home"
                active={isActive("/")}
              />

              <NavLink
                to="/books"
                label="Browse Books"
                active={isActive("/books")}
              />

              <NavLink
                to="/my-books"
                label="My Books"
                icon={<History size={16} />}
                active={isActive("/my-books")}
              />

              <NavLink
                to="/my-fines"
                label="My Fines"
                icon={<IndianRupee size={16} />}
                active={isActive("/my-fines")}
              />

              <NavLink
                to="/my-reservations"
                label="Reservations"
                icon={<Bookmark size={16} />}
                active={isActive("/my-reservations")}
              />

              <NavLink
                to="/contact"
                label="Contact"
                icon={<MessageSquare size={16} />}
                active={isActive("/contact")}
              />
            </>
          )}

          {/* ADMIN Navigation */}
          {user?.role === "ADMIN" && (
            <>
              <NavLink
                to="/admin/dashboard"
                label="Dashboard"
                icon={<LayoutDashboard size={16} />}
                active={isActive("/admin/dashboard")}
              />

              <NavLink
                to="/admin/books"
                label="Books"
                icon={<Library size={16} />}
                active={isActive("/admin/books")}
              />

              <NavLink
                to="/admin/borrowings"
                label="Borrowings"
                icon={<History size={16} />}
                active={isActive("/admin/borrowings")}
              />

              <NavLink
                to="/admin/fines"
                label="Fines"
                icon={<IndianRupee size={16} />}
                active={isActive("/admin/fines")}
              />

              <NavLink
                to="/admin/members"
                label="Members"
                icon={<Users size={16} />}
                active={isActive("/admin/members")}
              />

              <NavLink
                to="/admin/queries"
                label="Queries"
                icon={<MessageSquare size={16} />}
                active={isActive("/admin/queries")}
              />
            </>
          )}

          {/* Profile */}
          {user && (
            <div className="relative ml-3">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] py-2 pl-2 pr-3 transition hover:bg-white/[0.07]"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-sm font-bold text-white">
                  {getInitial()}
                </div>

                <div className="hidden text-left xl:block">
                  <p className="max-w-[110px] truncate text-sm font-semibold text-white">
                    {user.name}
                  </p>

                  <p className="text-xs text-slate-500">
                    {user.role === "ADMIN"
                      ? "Administrator"
                      : "Member"}
                  </p>
                </div>

                <ChevronDown
                  size={16}
                  className={`text-slate-400 transition ${
                    profileOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    className="absolute right-0 mt-3 w-72 overflow-hidden rounded-2xl border border-white/10 bg-[#10172f] p-2 shadow-2xl shadow-black/30"
                  >
                    <div className="border-b border-white/10 px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                          <User size={21} />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate font-semibold text-white">
                            {user.name}
                          </p>

                          <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                            <Mail size={12} />

                            <span className="truncate">
                              {user.email}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Link
                      to={dashboardPath}
                      onClick={() => setProfileOpen(false)}
                      className="mt-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
                    >
                      <LayoutDashboard size={18} />

                      {user.role === "ADMIN"
                        ? "Admin Dashboard"
                        : "My Dashboard"}
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-red-400 transition hover:bg-red-500/10"
                    >
                      <LogOut size={18} />
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-xl border border-white/10 p-2.5 text-white transition hover:bg-white/5 md:hidden"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#080d22] md:hidden"
          >
            <div className="flex flex-col gap-2 px-5 py-5">

              {/* Guest */}
              {!user && (
                <>
                  <MobileLink
                    to="/"
                    label="Home"
                    close={() => setIsOpen(false)}
                  />

                  <MobileLink
                    to="/books"
                    label="Books"
                    close={() => setIsOpen(false)}
                  />

                  <MobileLink
                    to="/contact"
                    label="Contact"
                    close={() => setIsOpen(false)}
                  />

                  <MobileLink
                    to="/login"
                    label="Sign In"
                    close={() => setIsOpen(false)}
                  />

                  <Link
                    to="/register"
                    onClick={() => setIsOpen(false)}
                    className="rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-3 text-center font-bold text-white"
                  >
                    Get Started
                  </Link>
                </>
              )}

              {/* Logged In */}
              {user && (
                <>
                  <div className="mb-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 font-bold">
                      {getInitial()}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate font-semibold">
                        {user.name}
                      </p>

                      <p className="truncate text-xs text-slate-500">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  {/* USER MOBILE */}
                  {user.role === "USER" && (
                    <>
                      <MobileLink to="/" label="Home" close={() => setIsOpen(false)} />
                      <MobileLink to="/books" label="Browse Books" close={() => setIsOpen(false)} />
                      <MobileLink to="/my-books" label="My Books" close={() => setIsOpen(false)} />
                      <MobileLink to="/my-fines" label="My Fines" close={() => setIsOpen(false)} />
                      <MobileLink to="/my-reservations" label="My Reservations" close={() => setIsOpen(false)} />
                      <MobileLink to="/contact" label="Contact" close={() => setIsOpen(false)} />
                    </>
                  )}

                  {/* ADMIN MOBILE */}
                  {user.role === "ADMIN" && (
                    <>
                      <MobileLink to="/admin/dashboard" label="Dashboard" close={() => setIsOpen(false)} />
                      <MobileLink to="/admin/books" label="Manage Books" close={() => setIsOpen(false)} />
                      <MobileLink to="/admin/borrowings" label="Borrowings" close={() => setIsOpen(false)} />
                      <MobileLink to="/admin/fines" label="Fines" close={() => setIsOpen(false)} />
                      <MobileLink to="/admin/members" label="Members" close={() => setIsOpen(false)} />
                      <MobileLink to="/admin/queries" label="Queries" close={() => setIsOpen(false)} />
                    </>
                  )}

                  <MobileLink
                    to={dashboardPath}
                    label={
                      user.role === "ADMIN"
                        ? "Admin Dashboard"
                        : "My Dashboard"
                    }
                    close={() => setIsOpen(false)}
                  />

                  <button
                    onClick={handleLogout}
                    className="mt-2 flex items-center gap-2 rounded-xl px-4 py-3 text-red-400 transition hover:bg-red-500/10"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* Desktop Navigation Link */
function NavLink({ to, label, icon, active }) {
  return (
    <Link
      to={to}
      className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
        active
          ? "bg-indigo-500/10 text-indigo-300"
          : "text-slate-400 hover:bg-white/5 hover:text-white"
      }`}
    >
      {icon}
      {label}
    </Link>
  );
}

/* Mobile Navigation Link */
function MobileLink({ to, label, close }) {
  return (
    <Link
      to={to}
      onClick={close}
      className="rounded-xl px-4 py-3 text-slate-300 transition hover:bg-white/5 hover:text-white"
    >
      {label}
    </Link>
  );
}

export default Navbar;