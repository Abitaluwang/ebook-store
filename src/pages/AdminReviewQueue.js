import React, { useState } from "react";
import SubmissionCard from "./SubmissionCard";

const dummySubmissions = [
  { id: 1, title: "Book 1", author: "Author A", priority: "High" },
  { id: 2, title: "Book 2", author: "Author B", priority: "Medium" },
  { id: 3, title: "Book 3", author: "Author C", priority: "Low" },
  { id: 4, title: "Book 4", author: "Author D", priority: "High" },
  { id: 5, title: "Book 5", author: "Author E", priority: "Medium" },
  // Add more as needed
];

const AdminReviewQueue = () => {
  const [submissions, setSubmissions] = useState(dummySubmissions);
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState("id"); // default sort by id
  const [page, setPage] = useState(1);
  const perPage = 2;

  // Apply filter
  const filtered = submissions.filter(
    (s) => !filter || s.priority.toLowerCase() === filter.toLowerCase()
  );

  // Apply sorting
  const sorted = [...filtered].sort((a, b) => {
    if (sort === "title") return a.title.localeCompare(b.title);
    if (sort === "priority") return a.priority.localeCompare(b.priority);
    return a.id - b.id; // default by id
  });

  // Pagination
  const paginated = sorted.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.ceil(sorted.length / perPage);

  return (
    <div style={{ padding: 20, maxWidth: 800, margin: "0 auto" }}>
      <h2>Admin Review Queue</h2>

      {/* Filter & Sort */}
      <div style={{ display: "flex", gap: 10, marginBottom: 15 }}>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="id">Sort by ID</option>
          <option value="title">Sort by Title</option>
          <option value="priority">Sort by Priority</option>
        </select>
      </div>

      {/* Submissions List */}
      <div>
        {paginated.map((submission) => (
          <SubmissionCard key={submission.id} submission={submission} />
        ))}
      </div>

      {/* Pagination */}
      <div style={{ marginTop: 15 }}>
        <button onClick={() => setPage((p) => Math.max(p - 1, 1))} disabled={page === 1}>
          Previous
        </button>
        <span style={{ margin: "0 10px" }}>
          Page {page} / {totalPages}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default AdminReviewQueue;
