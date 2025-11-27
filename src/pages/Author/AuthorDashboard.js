import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthorDashboard() {
  const [books, setBooks] = useState([]);
  const navigate = useNavigate();

  // Load books from localStorage
  useEffect(() => {
    const savedBooks = JSON.parse(localStorage.getItem("authorBooks")) || [];
    setBooks(savedBooks);
  }, []);

  // Delete book
  const handleDelete = (id) => {
    const updated = books.filter((b) => b.id !== id);
    setBooks(updated);
    localStorage.setItem("authorBooks", JSON.stringify(updated));
  };

  return (
    <div className="p-5">
      <h1 className="text-3xl font-bold mb-6">Author Dashboard</h1>

      {/* Add New Book Button */}
      <button
        onClick={() => navigate("/author/create-book")}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-6"
      >
        + Add New Book
      </button>

      {/* Book List */}
      {books.length === 0 ? (
        <p>No books yet. Click 'Add New Book' to create one.</p>
      ) : (
        <table border="1" cellPadding="10" style={{ width: "100%" }}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {books.map((book) => (
              <tr key={book.id}>
                <td>{book.title}</td>
                <td>{book.category}</td>
                <td>
                  <button
                    onClick={() => navigate(`/author/edit/${book.id}`)}
                    className="bg-green-600 text-white px-3 py-1 rounded mr-2"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(book.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

