import React from "react";

const ReviewNotes = ({ notes, setNotes }) => {
  return (
    <div style={{ marginBottom: 15 }}>
      <label>
        Reviewer Notes:
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={4}
          style={{ width: "100%", marginTop: 5 }}
        />
      </label>
    </div>
  );
};

export default ReviewNotes;
