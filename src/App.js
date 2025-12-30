import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import AuthorDashboard from './pages/Author/AuthorDashboard';
import BookDetails from './pages/BookDetails/BookDetail';
import BookReaderPage from './pages/BookReaderPage';
import BookListPage from './pages/BookListing';
import CreateBook from './pages/Author/CreateBook';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoutes';
import PublicLayout from './layout/PublicLayout';
import UploadBooks from './pages/UploadBooks';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import Wishlist from './pages/Wishlist';
import 'antd/dist/reset.css';
import BrowseBooks from './pages/BrowseBooks';
import AddBookPage from './pages/AddBookPage';
import AdminReviewQueue from './pages/AdminReviewQueue';
import PublicBookListing from './pages/PublicBooks';
// import
export default function App() {
  return (
    <NotificationProvider>
      <ErrorBoundary>
        <AuthProvider>
          <Navbar />

          <Routes>
            {/* PUBLIC PAGES */}
            <Route
              path="/"
              element={
                <PublicLayout>
                  <Home />
                </PublicLayout>
              }
            />
            <Route
              path="/book/:id"
              element={
                <PublicLayout>
                  <BookDetails />
                </PublicLayout>
              }
            />
            <Route
              path="/read/:id"
              element={
                <PublicLayout>
                  <BookReaderPage />
                </PublicLayout>
              }
            />

            <Route path="/login" element={<Login />} />

            {/* BOOK LIST - ANY LOGGED IN USER */}
            <Route
              path="/books"
              element={
                <PublicLayout>
                  <BookListPage />
                </PublicLayout>
              }
            />
            <Route path="/upload-books" element={<UploadBooks />} />
            <Route path="/browse" element={<BrowseBooks />} />

            {/* AUTHOR DASHBOARD */}
            <Route
              path="/author-dashboard"
              element={
                <ProtectedRoute allowedRoles={['author']}>
                  <AuthorDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/author/create-book"
              element={
                <ProtectedRoute role="author">
                  <CreateBook />
                </ProtectedRoute>
              }
            />
            <Route
              path="/author/add-book"
              element={
                <ProtectedRoute role="author">
                  <AddBookPage />
                </ProtectedRoute>
              }
            />

            {/* ADMIN DASHBOARD */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route path="/browse" element={<PublicBookListing />} />
            <Route path="/admin/review-books" element={<AdminReviewQueue />} />

            {/* wishlist */}
            <Route path="/wishlist" element={<Wishlist />} />

            {/* 404 */}
            <Route path="*" element={<h1>404: Page Not Found</h1>} />
          </Routes>
        </AuthProvider>
      </ErrorBoundary>
    </NotificationProvider>
  );
}
