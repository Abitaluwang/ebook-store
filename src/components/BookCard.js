import React from 'react';

export default function BookCard({ book, onViewDetails }) {
  return (
    <div
      style={{
        background: '#fff',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        width: '23%',
        minWidth: '200px',
        position: 'relative',
        textAlign: 'center',
        overflow: 'hidden',
        // cursor: 'pointer',
      }}
    >
      {/* Book image */}
      <img
        src={book.image}
        alt={book.title}
        style={{
          width: '100%',
          height: '280px',
          objectFit: 'cover',
        }}
      />

      {/* Book info */}
      <div style={{ padding: '15px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, margin: '8px 0' }}>
          {book.title}
        </h3>
        <p style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>
          {book.author}
        </p>
        <div
          style={{ color: '#FFB400', marginBottom: '12px', fontSize: '14px' }}
        >
          {'★'.repeat(book.rating || 4)}
          {'☆'.repeat(5 - (book.rating || 4))}
        </div>

        <button
          style={{
            pointerEvents: 'auto',

            position: 'relative',
            zIndex: 10,
            padding: '8px 14px',
            borderRadius: '8px',
            background: '#43a546ff',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
            fontSize: '14px',
            width: '100%',
          }}
          onClick={() => onViewDetails(book)}
        >
          View Details
        </button>
      </div>
    </div>
  );
}
