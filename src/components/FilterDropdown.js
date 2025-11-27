export default function FilterDropdown({ value, onChange }) {
  const style = {
    padding: "10px",
    marginRight: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    background: "#f8f8f8",
    cursor: "pointer",
  };

  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={style}
    >
      <option value="">All Categories</option>
      <option value="fiction">fiction</option>
      <option value="self-help">self-help</option>
      <option value="fantasy">fantasy</option>
      <option value="finance">finance</option>
            <option value="productivity">productivity</option>

      <option value="classic">classic</option>

      <option value="dystopian">dystopian</option>
      <option value="history">history</option>
      <option value="business">business</option>


    </select>
  );
}

