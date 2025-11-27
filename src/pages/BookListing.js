import { useEffect, useState } from "react";
import BookCard from "../components/BookCard";
import SearchBar from "../components/SearchBar";
import FilterDropdown from "../components/FilterDropdown";
import SortDropdown from "../components/SortDropdown";
import Pagination from "../components/Pagination";
import { booksData } from "../Data/BookData";
export default function BookListPage() {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);

  const booksPerPage = 6;

 useEffect(() => {
  setLoading(true);
  setBooks(booksData);
  setFilteredBooks(booksData);
  setLoading(false);
}, []);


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

    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    setFilteredBooks(result);
    setPage(1);
  }, [search, filter, sort, books]);

  const startIndex = (page - 1) * booksPerPage;
  const visibleBooks = filteredBooks.slice(startIndex, startIndex + booksPerPage);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Book Discovery</h2>

      <SearchBar value={search} onChange={setSearch} />
      <FilterDropdown value={filter} onChange={setFilter} />
      <SortDropdown value={sort} onChange={setSort} />

      {loading && <p>Loading books...</p>}

      {!loading && filteredBooks.length === 0 && <p>No books found.</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {visibleBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>

      <Pagination
        current={page}
        total={Math.ceil(filteredBooks.length / booksPerPage)}
        onChange={setPage}
      />
    </div>
  );
}
