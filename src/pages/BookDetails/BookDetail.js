import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from 'react-router-dom';
import BookCover from '../../components/BookDetails/BookCover';
import BookMeta from '../../components/BookDetails/BookMeta';
import RatingsOverview from '../../components/BookDetails/RatingOverview';
import RatingsList from '../../components/BookDetails/RatingList';
import RatingForm from '../../components/BookDetails/RatingForm';
import { Modal, Button } from 'antd';

export default function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  // Modal
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchBook();
  }, [id]);

  async function fetchBook() {
    try {
      const res = await fetch(`https://dummyjson.com/products/${id}`);
      const data = await res.json();
      setBook(data);
    } catch (err) {
      console.error('Error fetching book:', err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div className="cms-loading">Loading...</div>;
  if (!book) return <div className="cms-error">Book not found</div>;

  return (
    <div className="cms-container">
      {/* ⭐ HERO SECTION */}
      <section className="cms-hero">
        <BookCover image={book.images?.[0]} title={book.title} />

        <div className="cms-hero-right">
          <h1 className="cms-title">{book.title}</h1>
          <p className="cms-author">by {book.brand}</p>

          <BookMeta book={book} />

          <Button
            type="primary"
            className="cms-main-btn"
            onClick={() => setOpen(true)}
          >
            📖 Read Now
          </Button>
        </div>
      </section>

      {/* ⭐ RATINGS OVERVIEW */}
      <section className="cms-section">
        <h2 className="cms-section-title">Ratings & Reviews</h2>
        <RatingsOverview rating={book.rating} count={book.stock} />
      </section>

      {/* ⭐ RATING LIST */}
      <section className="cms-section">
        <RatingsList ratings={book.ratings} />
      </section>

      {/* ⭐ ADD REVIEW */}
      <section className="cms-section">
        <RatingForm bookId={id} refresh={fetchBook} />
      </section>

      {/* ⭐ READING MODAL */}
      <Modal
        title="Start Reading"
        open={open}
        onOk={() => navigate(`/read/${id}`)}
        onCancel={() => setOpen(false)}
        okText="Start"
        mask={true}
      >
        <p>Your book will open here...</p>
      </Modal>
    </div>
  );
}


