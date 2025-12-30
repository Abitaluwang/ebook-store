// import React, { useState } from "react";
// import BookCard from "./BookCard"; // adjust path if needed

// const books = [
//   { id: 1, title: "The Alchemist", author: "Paulo Coelho", description: "A journey of self-discovery.", image: "https://picsum.photos/200/280?random=1", rating: 4 },
//   { id: 2, title: "Atomic Habits", author: "James Clear", description: "Small habits for big results.", image: "https://picsum.photos/200/280?random=2", rating: 5 },
//   { id: 3, title: "Harry Potter", author: "J.K. Rowling", description: "A magical adventure.", image: "https://picsum.photos/200/280?random=3", rating: 5 },
//   { id: 4, title: "Sapiens", author: "Yuval Noah Harari", description: "A brief history of humankind.", image: "https://picsum.photos/200/280?random=4", rating: 4 },
//   { id: 5, title: "Book Five", author: "Author E", description: "Description here.", image: "https://picsum.photos/200/280?random=5", rating: 3 },
// ];

// export default function BookListPage() {
//   const [selectedBook, setSelectedBook] = useState(null);

//   const handleViewDetails = (book) => setSelectedBook(book);
//   const handleClose = () => setSelectedBook(null);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Books</h1>

//       {/* Book Grid */}
//       <div
//         style={{
//           display: "flex",
//           flexWrap: "wrap",
//           gap: "20px",
//           justifyContent: "flex-start",
//         }}
//       >
//         {books.map((book) => (
//           <BookCard
//             key={book.id}
//             book={book}
//             onViewDetails={handleViewDetails}
//           />
//         ))}
//       </div>

//       {/* Modal */}
//       {selectedBook && (
//         <div
//           style={{
//             position: "fixed",
//             top: 0,
//             left: 0,
//             width: "100%",
//             height: "100%",
//             backgroundColor: "rgba(0,0,0,0.5)",
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//             zIndex: 1000,
//           }}
//           onClick={handleClose}
//         >
//           <div
//             style={{
//               backgroundColor: "white",
//               padding: "20px",
//               borderRadius: "10px",
//               minWidth: "300px",
//               maxWidth: "400px",
//             }}
//             onClick={(e) => e.stopPropagation()}
//           >
//             <h2>{selectedBook.title}</h2>
//             <h4>{selectedBook.author}</h4>
//             <p>{selectedBook.description}</p>
//             <div style={{ color: "#FFB400", margin: "10px 0" }}>
//               {"★".repeat(selectedBook.rating || 4)}
//               {"☆".repeat(5 - (selectedBook.rating || 4))}
//             </div>
//             <button
//               style={{
//                 padding: "8px 14px",
//                 borderRadius: "6px",
//                 background: "#4CAF50",
//                 color: "white",
//                 border: "none",
//                 cursor: "pointer",
//               }}
//               onClick={handleClose}
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
