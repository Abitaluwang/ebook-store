// components/Navbar.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const loadUser = () => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  };

  useEffect(() => {
    loadUser();
    window.addEventListener("userChanged", loadUser);
    return () => window.removeEventListener("userChanged", loadUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    window.dispatchEvent(new Event("userChanged"));
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo" style={{ textDecoration: "none" }}>
          My Book App
        </Link>

        {/* Hamburger toggle for mobile */}
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <Link to="/">Home</Link>

          {/* Normal user login */}
          {!user && <Link to="/login">Login</Link>}

          {/* ⭐ NEW — Author Login */}
          {!user && <Link to="/author-login">Author Login</Link>}

          {user?.role === "author" && (
            <>
              <Link to="/books">Books</Link>
              <Link to="/author-dashboard">Author Dashboard</Link>
            </>
          )}

          {user?.role === "admin" && (
            <>
              <Link to="/admin/dashboard">Admin Dashboard</Link>
            </>
          )}

          {user && <button onClick={handleLogout}>Logout</button>}
        </div>
      </div>

      <style jsx>{`
        .navbar {
          padding: 1rem;
          border-bottom: 1px solid #ccc;
        }
        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .nav-links {
          display: flex;
          gap: 1rem;
        }
        .hamburger {
          display: none;
          font-size: 1.5rem;
          background: none;
          border: none;
          cursor: pointer;
        }
        @media (max-width: 768px) {
          .hamburger {
            display: block;
          }
          .nav-links {
            display: ${menuOpen ? "flex" : "none"};
            flex-direction: column;
            gap: 0.5rem;
            margin-top: 0.5rem;
          }
        }
      `}</style>
    </nav>
  );
}

