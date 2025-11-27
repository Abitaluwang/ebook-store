export default function AdminStats({ stats }) {
  return (
    <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
      <div style={{ padding: "10px", border: "1px solid #ccc" }}>
        <h4>Total Books</h4>
        <p>{stats.books}</p>
      </div>

      <div style={{ padding: "10px", border: "1px solid #ccc" }}>
        <h4>Total Authors</h4>
        <p>{stats.authors}</p>
      </div>

      <div style={{ padding: "10px", border: "1px solid #ccc" }}>
        <h4>Total Ratings</h4>
        <p>{stats.ratings}</p>
      </div>
    </div>
  );
}
