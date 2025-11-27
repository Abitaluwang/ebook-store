import React, { useState } from "react";
import BookInfo from "../components/BookInfo";
import PagePreview from "../components/PagePreview";
import ApprovalControls from "../components/ApprovalControls";
import ReviewNotes from "../components/ReviewNotes";

const dummyBook = {
  id: 1,
  title: "Sample Book",
  author: "John Doe",
  description: "This is a sample book for review purposes.",
  pages: [
    "Page 1 content",
    "Page 2 content",
    "Page 3 content",
  ],
  images: ["image1.jpg", "image2.jpg"], // for image quality check
};

const BookReview = () => {
  const [notes, setNotes] = useState("");
  const [decision, setDecision] = useState(null); // "approved" or "rejected"
  const [rejectionReason, setRejectionReason] = useState("");

  const handleDecision = (type, reason = "") => {
    setDecision(type);
    setRejectionReason(reason);
    // Here you can submit decision + notes + reason to backend
    alert(`Book ${type.toUpperCase()}!\nNotes: ${notes}\nReason: ${reason}`);
  };

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: "0 auto" }}>
      <h2>Book Review</h2>

      <BookInfo book={dummyBook} />

      <h3>Pages for Review</h3>
      {dummyBook.pages.map((page, index) => (
        <PagePreview key={index} pageNumber={index + 1} content={page} />
      ))}

      <h3>Images for Quality Check</h3>
      {dummyBook.images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`Book image ${index + 1}`}
          style={{ width: 150, marginRight: 10 }}
        />
      ))}

      <ReviewNotes notes={notes} setNotes={setNotes} />

      <ApprovalControls handleDecision={handleDecision} />
    </div>
  );
};

export default BookReview;
