import { createContext, useContext, useEffect, useState } from 'react';

const BooksContext = createContext(null);

export function BooksProvider({ children }) {
  const [books, setBooks] = useState([]);

  // ✅ Load books from localStorage
  useEffect(() => {
    const storedBooks = JSON.parse(localStorage.getItem('authorBooks')) || [];
    setBooks(storedBooks);
  }, []);

  // ✅ Update status (Admin approve/reject)
  const updateBookStatus = (index, status) => {
    const updatedBooks = [...books];
    updatedBooks[index] = {
      ...updatedBooks[index],
      status,
    };

    setBooks(updatedBooks);
    localStorage.setItem('authorBooks', JSON.stringify(updatedBooks));
  };

  const publishBook = (index) => {
    const updatedBooks = [...books];
    updatedBooks[index] = {
      ...updatedBooks[index],
      status: 'PUBLISHED',
      publishedAt: new Date().toISOString(),
    };

    setBooks(updatedBooks);
    localStorage.setItem('authorBooks', JSON.stringify(updatedBooks));
  };

  return (
    <BooksContext.Provider value={{ books, updateBookStatus, publishBook }}>
      {children}
    </BooksContext.Provider>
  );
}

export const useBooks = () => {
  const ctx = useContext(BooksContext);
  if (!ctx) {
    throw new Error('useBooks must be used inside BooksProvider');
  }
  return ctx;
};
