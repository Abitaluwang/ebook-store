import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function BookReaderPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const pages = [
    "Page 1: Once upon a time...",
    "Page 2: The story continues...",
    "Page 3: Adventures await...",
    "Page 4: The story ends."
  ];

  const [currentPage, setCurrentPage] = useState(0);

  const nextPage = () => {
    if (currentPage < pages.length - 1) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 0) setCurrentPage(currentPage - 1);
  };

  // Inline styles
  const styles = {
    backdrop: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundColor: "rgba(0,0,0,0.6)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 9999,
    },
    container: {
      backgroundColor: "#fdf6e3",
      width: "60%",
      maxWidth: "700px",
      height: "80%",
      borderRadius: "12px",
      boxShadow: "0 0 20px rgba(0,0,0,0.5)",
      display: "flex",
      flexDirection: "column",
      position: "relative",
      padding: "20px",
    },
    closeBtn: {
      position: "absolute",
      top: "10px",
      right: "15px",
      fontSize: "24px",
      border: "none",
      background: "transparent",
      cursor: "pointer",
    },
    page: {
      flex: 1,
      overflowY: "auto",
      padding: "10px",
      fontFamily: "Georgia, serif",
      fontSize: "18px",
      lineHeight: 1.6,
      color: "#333",
    },
    controls: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      paddingTop: "10px",
    },
    button: {
      padding: "8px 16px",
      fontSize: "16px",
      borderRadius: "6px",
      border: "1px solid #ccc",
      backgroundColor: "#fff",
      cursor: "pointer",
    },
    disabledButton: {
      opacity: 0.5,
      cursor: "not-allowed",
    },
  };

  return (
    <div style={styles.backdrop}>
      <div style={styles.container}>
        <button style={styles.closeBtn} onClick={() => navigate(-1)}>×</button>
        <div style={styles.page}>
          <p>{pages[currentPage]}</p>
        </div>
        <div style={styles.controls}>
          <button
            style={{ ...styles.button, ...(currentPage === 0 && styles.disabledButton) }}
            onClick={prevPage}
            disabled={currentPage === 0}
          >
            Previous
          </button>
          <span>{currentPage + 1} / {pages.length}</span>
          <button
            style={{ ...styles.button, ...(currentPage === pages.length - 1 && styles.disabledButton) }}
            onClick={nextPage}
            disabled={currentPage === pages.length - 1}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
