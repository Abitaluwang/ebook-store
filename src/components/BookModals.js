import React from "react";

export default function BookModal({ book, onClose }) {
  if (!book) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "12px",
          width: "300px",
          textAlign: "center",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>{book.title}</h2>
        <p><strong>Author:</strong> {book.author}</p>
        <p><strong>Price:</strong> ₹{book.price}</p>
        <p><strong>Category:</strong> {book.category}</p>

        <button
          onClick={onClose}
          style={{
            marginTop: "10px",
            padding: "8px 15px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Close
        </button>

       
      </div>
    </div>
  );
}
