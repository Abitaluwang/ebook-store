import { useState } from "react";
import SubmissionChecklist from "../components/SubmissionChecklist";
import SubmissionHistory from "../components/SubmissionHistory";

export default function SubmissionPage() {
  // Example book data (you will replace with real data later)
  const book = {
    title: 'My Book Title',
    description: 'This is a sample description',
    cover: 'https://picsum.photos/300/450',

    pages: ['Page 1 text...', 'Page 2 text...'],
  };

  const [status, setStatus] = useState("Draft");
  const [history, setHistory] = useState([]);

  // Submit handler
  const handleSubmit = () => {
    if (window.confirm("Are you sure you want to submit this book?")) {
      setStatus("Submitted");

      setHistory([
        ...history,
        {
          date: new Date().toLocaleString(),
          status: "Submitted",
        },
      ]);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Submission Review</h2>

      {/* Book Preview */}
      <div style={{ marginBottom: "20px" }}>
        <h3>Book Preview</h3>
        <p><strong>Title:</strong> {book.title}</p>
        <p><strong>Description:</strong> {book.description}</p>

        <strong>Pages:</strong>
        <ul>
          {book.pages.map((p, i) => (
            <li key={i}>{p.slice(0, 50)}...</li>
          ))}
        </ul>
      </div>

      {/* Checklist */}
      <SubmissionChecklist book={book} />

      {/* Submit Button */}
      <button
        disabled={status === "Submitted"}
        onClick={handleSubmit}
      >
        Submit Book
      </button>

      <h3 style={{ marginTop: "30px" }}>Status: {status}</h3>

      {/* Submission History */}
      <SubmissionHistory history={history} />
    </div>
  );
}
