import React from "react";
import { Link } from 'react-router-dom';

export default function Home() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f7f8fa', // clean light grey professional background
        padding: '4rem 1rem',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div style={{ maxWidth: '800px', textAlign: 'center' }}>
        {/* Main Title */}
        <h1
          style={{
            fontSize: '2.5rem',
            fontWeight: '600',
            marginBottom: '0.5rem',
            color: '#1a1a1a',
          }}
        >
          Welcome to eBook Store
        </h1>

        {/* Sub text */}
        <p
          style={{
            fontSize: '1.2rem',
            color: '#444',
            marginBottom: '2.5rem',
          }}
        >
          Browse your favorite books and start reading instantly.
        </p>

        {/* LINKS SECTION */}
        <div
          style={{
            marginTop: '2rem',
            display: 'flex',
            justifyContent: 'center',
            gap: '20px',
          }}
        >
          {/* Author Dashboard Link */}
          {user.role === 'author' && (
            <Link
              to="/author-dashboard"
              style={{
                padding: '12px 24px',
                background: '#1a73e8',
                color: 'white',
                borderRadius: '6px',
                textDecoration: 'none',
                fontSize: '1rem',
              }}
            >
              Author Dashboard
            </Link>
          )}

          {/* Browse Books */}
          <Link
            to="/books"
            style={{
              padding: '12px 24px',
              border: '1px solid #1a73e8',
              color: '#1a73e8',
              borderRadius: '6px',
              textDecoration: 'none',
              fontSize: '1rem',
            }}
          >
            Browse Books
          </Link>
        </div>
      </div>
    </div>
  );
}


