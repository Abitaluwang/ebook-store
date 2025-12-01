import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [name, setName] = useState('');
  const [role, setRole] = useState('user');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!name) return alert('Please enter your name');

    const fakeToken = btoa(
      JSON.stringify({ exp: Math.floor(Date.now() / 1000) + 3600 })
    );

    login({ userData: { name, role }, jwtToken: fakeToken });
    navigate('/books');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #e8f1ff, #ffffff)',
        padding: '1rem',
      }}
    >
      <div
        style={{
          width: '380px',
          padding: '2rem',
          background: 'white',
          borderRadius: '12px',
          boxShadow: '0px 8px 25px rgba(0,0,0,0.2)',
          textAlign: 'center',
        }}
      >
        <h2 style={{ marginBottom: '1rem', fontSize: '1.8rem', color: '#333' }}>
          Login
        </h2>

        <form onSubmit={handleLogin} style={{ textAlign: 'left' }}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ fontWeight: 'bold' }}>Name:</label>
            <input
              type="text"
              value={name}
              placeholder="Enter your name"
              onChange={(e) => setName(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                marginTop: '0.3rem',
                borderRadius: '6px',
                border: '1px solid #ccc',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ fontWeight: 'bold' }}>Role:</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                marginTop: '0.3rem',
                borderRadius: '6px',
                border: '1px solid #ccc',
                outline: 'none',
              }}
            >
              <option value="user">User</option>
              <option value="author">Author</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '12px',
              marginTop: '1rem',
              borderRadius: '6px',
              background: '#4b6cb7',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
              fontSize: '1rem',
              transition: '0.3s',
            }}
            onMouseOver={(e) => (e.target.style.background = '#3959a3')}
            onMouseOut={(e) => (e.target.style.background = '#4b6cb7')}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
