import { useWishlist } from '../context/WishlistContext';

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();

  return (
    <div style={{ padding: '20px' }}>
      <h2>My Wishlist</h2>

      {wishlist.length === 0 && <p>No items in the wishlist</p>}

      {wishlist.map((book) => (
        <div
          key={book.id}
          style={{
            display: 'flex',
            gap: '20px',
            border: '1px solid #ccc',
            padding: '12px',
            borderRadius: '8px',
          }}
        >
          <img src={book.image} alt={book.title} style={{ width: '120px', height: '160px', objectFit: 'cover' }} />
          <div>
            <h3>{book.title}</h3>
            <p>{book.author}</p>
            <button onClick={() => removeFromWishlist(book.id)} style={{ padding: '6px 12px', background: 'red', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
