import React from 'react';

export default function PublicLayout({ children }) {
  return (
    <>
      <main style={{ paddingBottom: '40px' }}>{children}</main>

      <footer
        style={{
          textAlign: 'center',
          marginTop: '40px',
          padding: '20px',
          background: '#f5f5f5',
        }}
      >
        © {new Date().getFullYear()} My Book App
      </footer>
    </>
  );
}
