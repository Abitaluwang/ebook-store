import { Link } from "react-router-dom";

export default function BackButton({ bookId }) {
  return (
    <Link to={`/books/${bookId}`} style={styles.back}>
      ← Back to Book Details
    </Link>
  );
}

const styles = {
  back: {
    display: "inline-block",
    marginBottom: "20px",
    textDecoration: "none",
    color: "#444",
    fontSize: "16px"
  }
};
