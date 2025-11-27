export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      value={value}
      placeholder="Search books..."
      onChange={(e) => onChange(e.target.value)}
      style={{
        padding: "10px",
        width: "40%",
        marginRight: "10px",
        borderRadius: "6px",
        border: "1px solid #ccc",
      }}
    />
  );
}
