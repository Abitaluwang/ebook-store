import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/api";
import TiptapEditor from "../../components/TipTapEditor";

export default function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBook();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchBook = async () => {
    try {
      const res = await api.get(`/books/author/${id}`);
      const book = res.data.data;

      setTitle(book.title || "");
      setDescription(book.description || "");
      setPrice(book.price || "");
      setStatus(book.status);
      setLoading(false);
    } catch (err) {
      alert("Cannot load book");
      navigate("/author-dashboard");
    }
  };

  const handleUpdate = async () => {
    try {
      await api.put(`/books/${id}`, {
        title,
        description,
        price,
      });

      alert("Book updated");
      navigate("/author-dashboard");
    } catch (err) {
      alert("Update failed");
    }
  };

  if (loading) return <p className="p-6">Loading book...</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Edit Book</h1>

      {/* TITLE */}
      <input
        className="border p-2 w-full mb-3"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Book title"
      />

      {/* DESCRIPTION */}
      <TiptapEditor
        content={description}
        onChange={setDescription}
      />

      {/* PRICE */}
      <input
        type="number"
        className="border p-2 w-full mt-3"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="Price"
      />

      <p className="text-sm text-gray-500 mt-2">
        Status: {status}
      </p>

      <button
        onClick={handleUpdate}
        className="bg-blue-600 text-white px-4 py-2 mt-4 rounded"
      >
        Save Changes
      </button>
    </div>
  );
}

