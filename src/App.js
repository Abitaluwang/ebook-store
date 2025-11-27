import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import AuthorLogin from './pages/Author/AuthorLogin';
import AuthorDashboard from './pages/Author/AuthorDashboard';
import BookDetails from './pages/BookDetails/BookDetail';
import BookReader from './pages/BookReader';
import BookListPage from './pages/BookListing';
import CreateBook from './pages/Author/CreateBook';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoutes';
import PublicLayout from './layout/PublicLayout';

import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';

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
              path="/book-reading/:id"
              element={
                <PublicLayout>
                  <BookReader />
                </PublicLayout>
              }
            />

            <Route path="/login" element={<Login />} />
            <Route path="/author/create-book" element={<CreateBook />} />

            {/* ADMIN PROTECTED ROUTE */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute role="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/books"
              element={
                <PublicLayout>
                  <BookListPage />
                </PublicLayout>
              }
            />
            {/* Author  */}
            <Route path="/author-login" element={<AuthorLogin />} />
            <Route path="/author-dashboard" element={<AuthorDashboard />} />

            {/* 404 PAGE */}
            <Route path="*" element={<h1>404: Page Not Found</h1>} />
          </Routes>
        </AuthProvider>
      </ErrorBoundary>
    </NotificationProvider>
  );
}
