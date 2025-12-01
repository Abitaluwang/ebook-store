import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { MdOutlineFavoriteBorder } from 'react-icons/md';

export default function Navbar() {
  const { isLoggedIn, user, logout } = useAuth();
  const { wishlist, clearWishlist } = useWishlist(); // ✅ get clearWishlist

  const handleLogout = () => {
    logout(); // clear user & token
    clearWishlist(); // clear wishlist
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
        <Link
          to="/wishlist"
          style={{ position: 'relative', marginLeft: '20px' }}
        >
          <MdOutlineFavoriteBorder size={24} />

          {/* badge */}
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

        <Link
          to="/"
          style={{ textDecoration: 'none', color: '#333', fontSize: '1rem' }}
        >
          Home
        </Link>

        {/* {isLoggedIn && (
          <Link
            to="/books"
            style={{ textDecoration: 'none', color: '#333', fontSize: '1rem' }}
          >
            Browse Books
          </Link>
        )} */}

        {isLoggedIn && user?.role === 'author' && (
          <Link
            to="/author-dashboard"
            style={{ textDecoration: 'none', color: '#333', fontSize: '1rem' }}
          >
            Author Dashboard
          </Link>
        )}

        {isLoggedIn && user?.role === 'admin' && (
          <Link
            to="/admin/dashboard"
            style={{ textDecoration: 'none', color: '#333', fontSize: '1rem' }}
          >
            Admin Dashboard
          </Link>
        )}

        {isLoggedIn ? (
          <button
            onClick={handleLogout} // ✅ call handleLogout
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
