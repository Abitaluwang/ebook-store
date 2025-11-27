import { useState } from "react";

export default function RatingForm({ bookId, refresh }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  async function submit() {
    await fetch(`http://localhost:3000/api/books/${bookId}/rate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rating, comment })
    });

    setRating(0);
    setComment("");
    refresh(); // refresh book details
  }

  return (
    <div>
      <h3>Add Rating</h3>
      <input
        type="number"
        min="1"
        max="5"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      />

      <textarea
        placeholder="Write a comment..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <button onClick={submit}>Submit Review</button>
    </div>
  );
}
