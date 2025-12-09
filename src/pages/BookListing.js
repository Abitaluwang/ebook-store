import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import BookModal from '../components/BookModals';
import BookCard from '../components/BookCard';
import SearchBar from '../components/SearchBar';
import FilterDropdown from '../components/FilterDropdown';
import SortDropdown from '../components/SortDropdown';
import Pagination from '../components/Pagination';
import { booksData } from '../Data/BookData';

export default function BookListing() {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [sort, setSort] = useState('');
  const [page, setPage] = useState(1);

  const [selectedBook, setSelectedBook] = useState(null);

  const booksPerPage = 6;
  const navigate = useNavigate();

  // Load books
  useEffect(() => {
    setLoading(true);
    setBooks(booksData);
    setFilteredBooks(booksData);
    setLoading(false);
  }, []);

  // Filter, search, sort
  useEffect(() => {
    let result = [...books];

    if (search.trim()) {
      result = result.filter((b) =>
        b.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (filter) {
      result = result.filter((b) => b.category === filter);
    }

    if (sort === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    }

    setFilteredBooks(result);
    setPage(1);
  }, [search, filter, sort, books]);

  // Pagination
  const startIndex = (page - 1) * booksPerPage;
  const visibleBooks = filteredBooks.slice(
    startIndex,
    startIndex + booksPerPage
  );

  // Modal handlers
  const handleViewDetails = (book) => {
    setSelectedBook(book);
  };

  const closeModal = () => {
    setSelectedBook(null);
  };

  return (
    <>
      <div style={{ padding: '20px' }}>
        <h2 className="text-2xl font-bold mb-4">Book Listing</h2>

        <div className="flex flex-wrap gap-4 mb-6">
          <SearchBar value={search} onChange={setSearch} />
          <FilterDropdown value={filter} onChange={setFilter} />
          <SortDropdown value={sort} onChange={setSort} />
        </div>

        {loading && <p>Loading books...</p>}
        {!loading && filteredBooks.length === 0 && <p>No books found.</p>}

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '20px',
            marginTop: '20px',
            // height: 'auto',
          }}
        >
          {visibleBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>

        <Pagination
          current={page}
          total={Math.ceil(filteredBooks.length / booksPerPage)}
          onChange={setPage}
        />
      </div>

      {/* Modal with backdrop */}
      {selectedBook && (
        <div style={styles.backdrop} onClick={closeModal}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            {/* Left: Book Image */}
            <div style={styles.left}>
              <div style={styles.coverWrapper}>
                <img
                  src={selectedBook.image}
                  alt={selectedBook.title}
                  style={styles.coverImage}
                />
              </div>
            </div>

            {/* Right: Details */}
            <div style={styles.right}>
              {/* Title */}
              <h2 style={styles.title}>{selectedBook.title}</h2>

              {/* Author */}
              <p style={styles.author}>by {selectedBook.author}</p>

              {/* Stars / Ratings (optional placeholder) */}
              <div style={styles.ratingRow}>
                ⭐⭐⭐⭐⭐{' '}
                <span style={styles.ratingCount}>(4.8k reviews)</span>
              </div>

              {/* Book Meta Info */}
              <div style={styles.metaBox}>
                <p>
                  <strong>Category:</strong> {selectedBook.category}
                </p>
                <p>
                  <strong>Price:</strong> ${selectedBook.price}
                </p>
                <p>
                  <strong>Language:</strong> English
                </p>
              </div>

              {/* Description */}
              <h3 style={styles.sectionTitle}>About this book</h3>
              <p style={styles.description}>{selectedBook.description}</p>

              {/* CTA Button */}
              <button
                style={styles.readBtn}
                onClick={() => navigate(`/read/${selectedBook.id}`)}
              >
                📖 Start Reading
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const styles = {
  backdrop: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    background: 'rgba(0,0,0,0.6)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2000,
    padding: '20px',
  },

  modal: {
    width: '90%',
    maxWidth: '900px',
    height: '80%',
    background: '#f1f5f9',
    borderRadius: '20px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
    display: 'flex',
    overflow: 'hidden',
  },

  left: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '30px',
  },

  coverWrapper: {
    width: '320px',
    height: '480px',
    borderRadius: '16px',
    overflow: 'hidden',
    background: '#fff',
    boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
    position: 'relative',
    transform: 'translateY(0)',
    transition: '0.3s ease',
  },

  coverImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '16px',
    transform: 'scale(1)',
    transition: '0.3s ease',
  },

  right: {
    flex: 2,
    display: 'flex',
    flexDirection: 'column',
    padding: '40px',
    color: '#0f172a',
    fontFamily: 'Inter, system-ui, sans-serif',
  },

  title: {
    fontSize: '40px',
    fontWeight: '800',
    marginBottom: '5px',
    color: '#0f172a',
  },

  author: {
    fontSize: '20px',
    color: '#64748b',
    marginBottom: '15px',
  },

  ratingRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '18px',
    color: '#facc15',
    marginBottom: '20px',
  },

  ratingCount: {
    fontSize: '16px',
    color: '#64748b',
  },

  metaBox: {
    background: '#f8fafc',
    padding: '15px',
    borderRadius: '12px',
    border: '1px solid #e2e8f0',
    marginBottom: '30px',
    fontSize: '16px',
    color: '#475569',
    lineHeight: '1.7',
  },

  sectionTitle: {
    fontSize: '22px',
    fontWeight: '600',
    marginBottom: '12px',
    color: '#1e293b',
  },

  description: {
    fontSize: '17px',
    lineHeight: '1.7',
    color: '#334155',
    marginBottom: '40px',
    maxHeight: '35%',
    overflowY: 'auto',
  },

  readBtn: {
    padding: '16px 28px',
    background: '#2563eb',
    color: '#fff',
    fontSize: '18px',
    fontWeight: '600',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    boxShadow: '0 6px 18px rgba(37, 99, 235, 0.35)',
    transition: '0.25s',
    width: 'fit-content',
  },

  readBtnHover: {
    background: '#1e4fd7',
  },
};
