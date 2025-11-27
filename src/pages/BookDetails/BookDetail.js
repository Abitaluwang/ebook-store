import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BookCover from "../../components/BookDetails/BookCover"; // ✅ keep this import
import BookMeta from "../../components/BookDetails/BookMeta";
import RatingsOverview from "../../components/BookDetails/RatingOverview";
import RatingsList from "../../components/BookDetails/RatingList";
import RatingForm from "../../components/BookDetails/RatingForm";

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBook();
  }, [id]);

  async function fetchBook() {
    try {
      const res = await fetch(`https://dummyjson.com/products/${id}`);
      const data = await res.json();
      setBook(data);
    } catch (err) {
      console.error("Error fetching book:", err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <h2>Loading...</h2>;
  if (!book) return <h2>No book found</h2>;

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "40px auto",
        padding: "30px",
        background: "#ffffff",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
        fontFamily: "Georgia, serif",
      }}
    >
      <BookCover image={book.images?.[0]} title={book.title} /> {/* ✅ updated */}
      <BookMeta book={book} />
      <RatingsOverview rating={book.rating} count={book.stock} />
      <RatingsList ratings={book.ratings} />
      <RatingForm bookId={id} refresh={fetchBook} />
    </div>
  );
}
