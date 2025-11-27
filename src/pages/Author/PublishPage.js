import { useState } from "react";
import PublishStatus from "../components/PublishStatus";

export default function PublishPage() {
  // Example approved book data (replace with backend later)
  const approvedBook = {
    title: "My Approved Book",
    approvedAt: "2025-01-12",
    adminNotes: "Everything looks good. Ready for publishing.",
  };

  const [published, setPublished] = useState(false);

  const handlePublish = () => {
    if (window.confirm("Are you sure you want to publish this book?")) {
      setPublished(true);
      alert("🎉 Your book is now published successfully!");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Publish Book</h2>

      {/* Approval Details */}
      <div style={{ marginBottom: "20px" }}>
        <h3>Approval Details</h3>
        <p><strong>Book:</strong> {approvedBook.title}</p>
        <p><strong>Approved On:</strong> {approvedBook.approvedAt}</p>
        <p><strong>Admin Notes:</strong> {approvedBook.adminNotes}</p>
      </div>

      {/* Publish Button */}
      <button 
        onClick={handlePublish}
        disabled={published}
        style={{ marginBottom: "20px" }}
      >
        {published ? "Already Published" : "Publish Now"}
      </button>

      {/* Status Indicator */}
      <PublishStatus published={published} />
    </div>
  );
}
