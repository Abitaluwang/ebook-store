// src/pages/ViewBookPage.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

export default function ViewBookPage() {
  const { id } = useParams(); // Get book ID from route
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch book from backend
  useEffect(() => {
    axios
      .get(`http://localhost:5000/books/${id}`)
      .then((res) => {
        if (res.data.success) {
          setBook(res.data.data);
        } else {
          setError("Book not found");
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Error fetching book");
        setLoading(false);
      });
  }, [id]);

  // TipTap editor in read-only mode
  const editor = useEditor({
    extensions: [StarterKit],
    content: book?.pages?.[0]?.content || "", // Load first page content
    editable: false,
  });

  if (loading) return <p>Loading book...</p>;
  if (error) return <p>{error}</p>;
  if (!book) return <p>No book found</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{book.title}</h1>
      <h3>{book.description}</h3>
      <img
        src={book.coverImage}
        alt={book.title}
        style={{ maxWidth: "200px", marginBottom: "20px" }}
      />

      <h4>Book Content:</h4>
      <div style={{ border: "1px solid #ccc", padding: "10px", borderRadius: "8px" }}>
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
