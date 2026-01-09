import { useState, useEffect } from "react";
import PageContent from "../components/BookReader/PageContent";
import NavigationControls from "../components/BookReader/NavigationControl";
import ProgressBar from "../components/BookReader/ProgressBar";
import BackButton from "../components/BookReader/BackButton";

export default function BookReader({ pages = [], bookId }) {
  const totalPages = Array.isArray(pages) ? pages.length : 0;
  const [pageIndex, setPageIndex] = useState(0);

  // Load bookmark (always defined, even if totalPages = 0)
  useEffect(() => {
    const saved = localStorage.getItem(`bookmark-${bookId}`);
    if (saved && !isNaN(saved) && saved < totalPages) {
      setPageIndex(Number(saved));
    }
  }, [bookId, totalPages]);

  // Save bookmark
  useEffect(() => {
    if (totalPages > 0) {
      localStorage.setItem(`bookmark-${bookId}`, pageIndex);
    }
  }, [pageIndex, bookId, totalPages]);

  // Keyboard controls
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowRight') nextPage();
      if (e.key === 'ArrowLeft') prevPage();
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const nextPage = () => {
    setPageIndex((i) => Math.min(i + 1, totalPages - 1));
  };

  const prevPage = () => {
    setPageIndex((i) => Math.max(i - 1, 0));
  };

  const progress = totalPages > 0 ? ((pageIndex + 1) / totalPages) * 100 : 0;

  // ❗ CONDITIONAL RENDERING IS ALLOWED (NOT hooks)
  if (totalPages === 0) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2>⚠ No pages available</h2>
        <p>This book does not have any readable pages yet.</p>
        <BackButton bookId={bookId} />
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <BackButton bookId={bookId} />

      <PageContent text={pages[pageIndex]} />

      <NavigationControls
        pageIndex={pageIndex}
        totalPages={totalPages}
        onNext={nextPage}
        onPrev={prevPage}
      />

      <ProgressBar progress={progress} />
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
  },
};
