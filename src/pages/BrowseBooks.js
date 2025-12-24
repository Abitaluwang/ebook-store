import { Modal } from "antd";
import { useState } from "react";
import BookReader from "./BookReader";

export default function BrowseBooks() {
  const [open, setOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  const books = [
    {
      id: 1,
      title: "The Great Book",
      author: "John Doe",
      category: "Fiction",
      price: 199,
      rating: 4,
      pages: [
        "Page 1 content...",
        "Page 2 content...",
        "Page 3 content...",
      ],
    },
    // Add more books
  ];

  const handleReadNow = (book) => {
    setSelectedBook(book);
    setOpen(true);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Browse Books</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "20px" }}>
        {books.map((book) => (
          <div key={book.id} style={{ border: "1px solid #ddd", padding: "10px", borderRadius: "8px" }}>
            <h3>{book.title}</h3>
            <p>{book.author}</p>
            <button onClick={() => handleReadNow(book)} style={{ padding: "8px 12px", marginTop: "10px" }}>
              Read Now
            </button>
          </div>
        ))}
      </div>

      {/* FULL SCREEN MODAL */}
      <Modal
        open={open}
        onCancel={() => setOpen(false)}
        footer={null}
        width="100%"
        style={{ top: 0, padding: 0 }}
        bodyStyle={{ height: "100vh", padding: 0 }}
        closable={true}
      >
        {selectedBook && <BookReader pages={selectedBook.pages} bookId={selectedBook.id} />}
      </Modal>
    </div>
  );
}

