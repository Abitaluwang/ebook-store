import { useState } from "react";
import AdminStats from "../components/Admin/AdminStats";
import RecentActivity from "../components/Admin/RecentActivities";

export default function AdminDashboard() {
  // Dummy data (replace with backend later)
  const stats = {
    books: 42,
    authors: 12,
    ratings: 128,
  };

  const activities = [
    "Author John submitted a new book",
    "Book 'React Guide' was approved",
    "New rating added to 'JS for Beginners'",
  ];

  const [authors, setAuthors] = useState([
    { id: 1, name: "John Doe", active: true },
    { id: 2, name: "Mary Jane", active: false },
    { id: 3, name: "David King", active: true },
  ]);

  const toggleAuthor = (id) => {
    setAuthors(
      authors.map((a) =>
        a.id === id ? { ...a, active: !a.active } : a
      )
    );
  };

  // Simple chart data
  const statusData = {
    draft: 10,
    submitted: 5,
    approved: 20,
    rejected: 7,
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Dashboard</h2>

      {/* Stats Section */}
      <AdminStats stats={stats} />

      {/* Book Status Chart */}
      <h3>Book Status Distribution</h3>
      <div style={{ width: "300px" }}>
        {Object.entries(statusData).map(([key, value]) => (
          <div key={key} style={{ marginBottom: "10px" }}>
            <strong>{key}:</strong>
            <div
              style={{
                height: "10px",
                background: "lightblue",
                width: `${value * 10}px`,
                marginTop: "5px",
              }}
            ></div>
          </div>
        ))}
      </div>

      {/* Author Management */}
      <h3 style={{ marginTop: "30px" }}>Author Management</h3>
      {authors.map((author) => (
        <div key={author.id} style={{ marginBottom: "10px" }}>
          {author.name} —{" "}
          {author.active ? "Active" : "Blocked"}
          <button
            style={{ marginLeft: "10px" }}
            onClick={() => toggleAuthor(author.id)}
          >
            {author.active ? "Block" : "Unblock"}
          </button>
        </div>
      ))}

      {/* Rating Moderation */}
      <h3 style={{ marginTop: "30px" }}>Rating Moderation</h3>
      <p>Review new ratings and remove inappropriate ones.</p>
      <button>View Ratings</button>

      {/* Recent Activity Feed */}
      <RecentActivity activities={activities} />
    </div>
  );
}
