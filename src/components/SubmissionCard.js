import React from "react";

const SubmissionCard = ({ submission }) => {
  const { title, author, priority } = submission;

  const priorityColor = {
    High: "red",
    Medium: "orange",
    Low: "green",
  }[priority];

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: 10,
        marginBottom: 8,
        border: `1px solid ${priorityColor}`,
        borderRadius: 6,
        alignItems: "center",
      }}
    >
      <div>
        <h4>{title}</h4>
        <p>Author: {author}</p>
      </div>
      <span style={{ color: priorityColor, fontWeight: "bold" }}>{priority}</span>
    </div>
  );
};

export default SubmissionCard;
