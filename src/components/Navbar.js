import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { MdOutlineFavoriteBorder } from 'react-icons/md';

export default function Navbar() {
  const { isLoggedIn, user, logout } = useAuth();
  const { wishlist, clearWishlist } = useWishlist();

  const handleLogout = () => {
    logout();
    clearWishlist();
  };

  return (
    <nav
      style={{
        padding: '1rem 2rem',
        borderBottom: '1px solid #ddd',
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        background: '#ffffff',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        {/* Wishlist Icon */}
        <Link
          to="/wishlist"
          style={{ position: 'relative', marginLeft: '20px' }}
        >
          <MdOutlineFavoriteBorder size={24} />
          <span
            style={{
              position: 'absolute',
              top: '-8px',
              right: '-8px',
              background: 'red',
              color: 'white',
              borderRadius: '50%',
              padding: '2px 6px',
              fontSize: '12px',
            }}
          >
            {wishlist.length}
          </span>
        </Link>

        {/* Home */}
        <Link
          to="/"
          style={{ textDecoration: 'none', color: '#333', fontSize: '1rem' }}
        >
          Home
        </Link>

        {/* ⭐ NEW: Upload Books (only when logged in) */}
        {isLoggedIn && (user?.role === 'author' || user?.role === 'admin') && (
          <>
            <Link
              to="/author/add-book"
              style={{
                textDecoration: 'none',
                color: '#333',
                fontSize: '1rem',
              }}
            >
              Add Book
            </Link>
            <Link
              to="/upload-books"
              style={{
                textDecoration: 'none',
                color: '#333',
                fontSize: '1rem',
              }}
            >
              Upload Books
            </Link>
          </>
        )}

        {/* Author Dashboard */}
        {/* {isLoggedIn && user?.role === 'author' && (
          <Link
            to="/author-dashboard"
            style={{ textDecoration: 'none', color: '#333', fontSize: '1rem' }}
          >
            Author Dashboard
          </Link>
        )} */}

        {/* Admin Dashboard */}
        {isLoggedIn && user?.role === 'admin' && (
          <Link
            to="/admin/dashboard"
            style={{ textDecoration: 'none', color: '#333', fontSize: '1rem' }}
          >
            Admin Dashboard
          </Link>
        )}

        {/* Login / Logout */}
        {isLoggedIn ? (
          <button
            onClick={handleLogout}
            style={{
              padding: '6px 14px',
              background: '#1a73e8',
              border: 'none',
              borderRadius: '5px',
              color: 'white',
              cursor: 'pointer',
              fontSize: '0.95rem',
            }}
          >
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            style={{
              padding: '6px 14px',
              background: '#1a73e8',
              borderRadius: '5px',
              color: 'white',
              textDecoration: 'none',
              fontSize: '0.95rem',
            }}
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
