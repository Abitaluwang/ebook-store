import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminReviewQueue = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem('token');

  const fetchPendingBooks = async () => {
    try {
      const res = await axios.get(
        'http://localhost:5000/api/admin/review-queue',
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setBooks(res.data.books || []);
    } catch (error) {
      alert('Failed to load review queue');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingBooks();
  }, []);

  const approveBook = async (id) => {
    await axios.patch(
      `http://localhost:5000/api/admin/review-queue/${id}/approve`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchPendingBooks();
  };

  const rejectBook = async (id) => {
    const reason = prompt('Reason for rejection?');
    if (!reason) return;

    await axios.patch(
      `http://localhost:5000/api/admin/review-queue/${id}/reject`,
      { reason },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchPendingBooks();
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2>📚 Admin Review Queue</h2>

      <table border="1" width="100%" cellPadding="10">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Price</th>
            <th>Status</th>
            <th>Submitted</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {books.length === 0 ? (
            <tr>
              <td colSpan="6" align="center">
                No books pending review
              </td>
            </tr>
          ) : (
            books.map((book) => (
              <tr key={book._id}>
                <td>{book.title}</td>
                <td>
                  {book.userId?.firstName} {book.userId?.lastName}
                </td>
                <td>₹{book.price}</td>
                <td>{book.status}</td>
                <td>{new Date(book.submittedAt).toLocaleDateString()}</td>
                <td>
                  <button onClick={() => approveBook(book._id)}>
                    ✅ Approve
                  </button>{' '}
                  <button onClick={() => rejectBook(book._id)}>
                    ❌ Reject
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdminReviewQueue;
