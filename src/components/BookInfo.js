import React from "react";

const BookInfo = ({ book }) => {
  return (
    <div style={{ marginBottom: 20 }}>
      <h3>{book.title}</h3>
      <p>Author: {book.author}</p>
      <p>{book.description}</p>
    </div>
  );
};

export default BookInfo;
