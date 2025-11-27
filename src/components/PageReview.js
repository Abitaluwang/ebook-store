import React from "react";

const PagePreview = ({ pageNumber, content }) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: 5,
        padding: 10,
        marginBottom: 10,
      }}
    >
      <strong>Page {pageNumber}</strong>
      <p>{content}</p>
    </div>
  );
};

export default PagePreview;
