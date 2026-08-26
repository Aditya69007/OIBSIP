import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./routes/ProtectedRoute";

// Public Pages
import HomePage from "./pages/public/HomePage";
import BooksPage from "./pages/public/BooksPage";
import LoginPage from "./pages/public/LoginPage";
import RegisterPage from "./pages/public/RegisterPage";
import ContactPage from "./pages/public/ContactPage";

// User Pages
import UserDashboard from "./pages/user/UserDashboard";
import MyBooksPage from "./pages/user/MyBooksPage";
import MyFinesPage from "./pages/user/MyFinesPage";
import MyReservationsPage from "./pages/user/MyReservationsPage";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminBooksPage from "./pages/admin/AdminBooksPage";
import ManageMembersPage from "./pages/admin/ManageMembersPage";
import AdminBorrowingsPage from "./pages/admin/AdminBorrowingsPage";
import AdminFinesPage from "./pages/admin/AdminFinesPage";
import AdminQueriesPage from "./pages/admin/AdminQueriesPage";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />

        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/books" element={<BooksPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* User Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute allowedRole="USER">
                <UserDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-books"
            element={
              <ProtectedRoute allowedRole="USER">
                <MyBooksPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-fines"
            element={
              <ProtectedRoute allowedRole="USER">
                <MyFinesPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-reservations"
            element={
              <ProtectedRoute allowedRole="USER">
                <MyReservationsPage />
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRole="ADMIN">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/books"
            element={
              <ProtectedRoute allowedRole="ADMIN">
                <AdminBooksPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/members"
            element={
              <ProtectedRoute allowedRole="ADMIN">
                <ManageMembersPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/borrowings"
            element={
              <ProtectedRoute allowedRole="ADMIN">
                <AdminBorrowingsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/fines"
            element={
              <ProtectedRoute allowedRole="ADMIN">
                <AdminFinesPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/queries"
            element={
              <ProtectedRoute allowedRole="ADMIN">
                <AdminQueriesPage />
              </ProtectedRoute>
            }
          />

          {/* Unknown Routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;