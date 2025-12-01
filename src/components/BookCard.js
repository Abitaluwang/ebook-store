import { useNavigate } from "react-router-dom";
import { MdOutlineFavoriteBorder } from 'react-icons/md';
import { useWishlist } from '../context/WishlistContext';

export default function BookCard({ book }) {
  const navigate = useNavigate();
  const { addToWishlist } = useWishlist();

  return (
    <div
      style={{
        background: '#fff',
        padding: '16px',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s',
      }}
      className="book-card"
    >
      {/* IMAGE + WISHLIST ICON */}
      <div style={{ position: 'relative' }}>
        <img
          src={book.image}
          alt={book.title}
          style={{
            width: '100%',
            height: '260px',
            objectFit: 'cover',
            borderRadius: '8px',
          }}
        />

        <div
          onClick={() => addToWishlist(book)}
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            fontSize: '24px',
            color: 'red',
            cursor: 'pointer',
            // background: 'white',
            borderRadius: '50%',
            padding: '6px',
            boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
          }}
        >
          <MdOutlineFavoriteBorder />
        </div>
      </div>

      {/* TEXT CONTENT */}
      <h3 style={{ margin: '10px 0 5px 0' }}>{book.title}</h3>
      <p style={{ color: '#666', margin: '0 0 6px 0' }}>{book.author}</p>

      <div style={{ color: '#FFB400', marginBottom: '8px' }}>
        {'★'.repeat(book.rating || 4)}
        {'☆'.repeat(5 - (book.rating || 4))}
      </div>

      <p style={{ margin: '5px 0', color: '#777' }}>
        <strong>Category:</strong> {book.category}
      </p>

      <p style={{ margin: '5px 0', fontWeight: 'bold' }}>₹{book.price}</p>

      <div style={{ marginTop: 'auto', display: 'flex', gap: '10px' }}>
        <button
          onClick={() => navigate(`/read/${book.id}`)}
          style={{
            padding: '8px 12px',
            borderRadius: '8px',
            background: '#4CAF50',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            flex: 1,
          }}
        >
          Read Now
        </button>

        <button
          style={{
            padding: '8px 12px',
            borderRadius: '8px',
            background: '#007BFF',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            flex: 1,
          }}
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}
