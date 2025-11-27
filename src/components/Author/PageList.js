export default function PageList({ pages, onSelect, onDelete, onReorder }) {
  return (
    <div style={{ width: "250px" }}>
      <h3>Pages</h3>

      {pages.map((p, index) => (
        <div
          key={p.id}
          style={{
            padding: "10px",
            border: "1px solid #ccc",
            marginBottom: "8px",
            cursor: "pointer",
          }}
        >
          <p onClick={() => onSelect(p)}>Page {index + 1}</p>

          <button onClick={() => onReorder(index, -1)}>↑</button>
          <button onClick={() => onReorder(index, 1)}>↓</button>
          <button onClick={() => onDelete(p.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
