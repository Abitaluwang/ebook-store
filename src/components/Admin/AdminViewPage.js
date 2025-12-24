import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const AdminBookView = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    console.log("Fetching book with ID:", id);
    const fetchBook = async () => {
      const res = await axios.get(
        `http://localhost:5000/api/admin/review-queue/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setBook(res.data.data);
    };

    fetchBook();
  }, [id]);

  if (!book) return <p>Loading...</p>;

  return (
    <div style={{ padding: 20 }}>
      <h1>{book.title}</h1>
      <p><b>Author:</b> {book.userId?.firstName} {book.userId?.lastName}</p>
      <p><b>Price:</b> ₹{book.price}</p>

      <hr />

      <h3>📖 Book Content</h3>

      {book.pages?.map((page, index) => (
        <div key={index} style={{ marginBottom: 20 }}>
          <h4>Page {index + 1}</h4>
          <div dangerouslySetInnerHTML={{ __html: page.content }} />
        </div>
      ))}
    </div>
  );
};

export default AdminBookView;
