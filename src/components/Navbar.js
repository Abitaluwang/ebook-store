// src/components/Navbar.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { MdOutlineFavoriteBorder } from 'react-icons/md';
import { Menu, Button, Badge } from 'antd';

export default function Navbar() {
  const { auth, logout } = useAuth();
  const { wishlist, clearWishlist } = useWishlist();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    clearWishlist();
    navigate('/login'); // redirect to login after logout
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 2rem',
        height: 64,
        borderBottom: '1px solid #ddd',
        background: '#fff',
      }}
    >
      {/* Logo / Home */}
      <Link
        to="/"
        style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#1890ff' }}
      >
        MyBookStore
      </Link>

      {/* Menu Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Link to="/">Home</Link>

        {/* Wishlist Icon */}
        {/* <Link to="/wishlist" style={{ position: 'relative' }}>
          <Badge count={wishlist.length} offset={[0, 0]}>
            <MdOutlineFavoriteBorder size={24} />
          </Badge>
        </Link> */}

        {/* Author Links */}
        {auth.token && auth.role === 'author' && (
          <>
            <Link to="/author/add-book">Add Book</Link>
            <Link to="/author-dashboard">Author Dashboard</Link>
          </>
        )}

        {/* Admin Links */}
        {auth.token && auth.role === 'admin' && (
          <>
            <Link to="/admin/dashboard">Admin Dashboard</Link>
            <Link to="/admin/review-books">Review Books</Link> {/* <-- added */}
            {/* <Link to="/admin/stats">Admin Stats</Link> */}
          </>
        )}

        {/* Login / Logout Button */}
        {auth.token ? (
          <Button type="primary" onClick={handleLogout}>
            Logout
          </Button>
        ) : (
          <Link to="/login">
            <Button type="primary">Login</Button>
          </Link>
        )}
      </div>
    </div>
  );
}
