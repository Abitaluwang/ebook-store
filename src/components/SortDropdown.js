export default function SortDropdown({ value, onChange }) {
  const style = {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    marginLeft: "10px",
  };

  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={style}
    >
      <option value="">Sort</option>
      <option value="price-low">Price: Low → High</option>
      <option value="price-high">Price: High → Low</option>
    </select>
  );
}
