import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BookCard from '../components/BookCard';
import SearchBar from '../components/SearchBar';
import FilterDropdown from '../components/FilterDropdown';
import SortDropdown from '../components/SortDropdown';
import Pagination from '../components/Pagination';

export default function BookListing() {
  const navigate = useNavigate();

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('default');

  const [currentPage, setCurrentPage] = useState(1);
  const [booksPerPage] = useState(8);

  useEffect(() => {
    fetch('/api/books')
      .then((res) => res.json())
      .then((data) => {
        setBooks(data.data || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const filteredBooks = books
    .filter((b) =>
      selectedCategory === 'all' ? true : b.category === selectedCategory
    )
    .filter((b) => b.title.toLowerCase().includes(searchQuery.toLowerCase()));

  const indexOfLast = currentPage * booksPerPage;
  const indexOfFirst = indexOfLast - booksPerPage;
  const currentBooks = filteredBooks.slice(indexOfFirst, indexOfLast);

  return (
    <div
      style={{
        padding: '30px 50px',
        background: '#F7F8FA',
        minHeight: '100vh',
      }}
    >
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>
        Explore Books
      </h1>

      {/* THE GRID */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '25px',
        }}
      >
        {currentBooks.map((book) => (
          <BookCard
            key={book._id}
            book={book}
            onViewDetails={() => navigate(`/book-details/${book._id}`)}
          />
        ))}
      </div>

      <div style={{ marginTop: '40px', textAlign: 'center' }}>
        <Pagination
          totalItems={filteredBooks.length}
          itemsPerPage={booksPerPage}
          current={currentPage}
          onChange={setCurrentPage}
        />
      </div>
    </div>
  );
}
