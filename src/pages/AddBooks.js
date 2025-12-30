// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useBooks } from '../context/BooksContext'; // your books context

// export default function AddBook() {
//   const { addBook } = useBooks();
//   const navigate = useNavigate();

//   const [title, setTitle] = useState('');
//   const [author, setAuthor] = useState('');
//   const [category, setCategory] = useState('');
//   const [price, setPrice] = useState('');
//   const [image, setImage] = useState('');

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // Create new book object
//     const newBook = {
//       id: Date.now(),  // temporary unique id
//       title,
//       author,
//       category,
//       price,
//       image,
//       rating: 4,
//     };

//     addBook(newBook);  // save in context
//     navigate('/books'); // redirect to book listing
//   };

//   return (
//     <div style={{ padding: '20px' }}>
//       <h2>Add New Book</h2>
//       <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
//         <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
//         <input placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} required />
//         <input placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} required />
//         <input placeholder="Price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
//         <input placeholder="Image URL" value={image} onChange={(e) => setImage(e.target.value)} required />
//         <button type="submit" style={{ padding: '8px', background: '#4CAF50', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
//           Add Book
//         </button>
//       </form>
//     </div>
//   );
// }
