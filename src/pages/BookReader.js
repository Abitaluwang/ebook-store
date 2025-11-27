import { useState, useEffect } from "react";
import PageContent from "../components/BookReader/PageContent";
import NavigationControls from "../components/BookReader/NavigationControl";
import ProgressBar from "../components/BookReader/ProgressBar";
import BackButton from "../components/BookReader/BackButton";

export default function BookReader({ pages, bookId }) {
  const [pageIndex, setPageIndex] = useState(0);

  // Load bookmark
  useEffect(() => {
    const saved = localStorage.getItem(`bookmark-${bookId}`);
    if (saved) setPageIndex(Number(saved));
  }, [bookId]);

  // Save bookmark
  useEffect(() => {
    localStorage.setItem(`bookmark-${bookId}`, pageIndex);
  }, [pageIndex, bookId]);

  // Keyboard controls
  useEffect(() => {
    const handleKey = e => {
      if (e.key === "ArrowRight") nextPage();
      if (e.key === "ArrowLeft") prevPage();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const nextPage = () => {
    setPageIndex(i => Math.min(i + 1, pages.length - 1));
  };

  const prevPage = () => {
    setPageIndex(i => Math.max(i - 1, 0));
  };

  const progress = ((pageIndex + 1) / pages.length) * 100;

  return (
    <div style={styles.container}>
      <BackButton bookId={bookId} />

      <PageContent text={pages[pageIndex]} />

      <NavigationControls
        pageIndex={pageIndex}
        totalPages={pages.length}
        onNext={nextPage}
        onPrev={prevPage}
      />

      <ProgressBar progress={progress} />
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "20px"
  }
};
