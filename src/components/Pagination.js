export default function Pagination({ current, total, onChange }) {
  if (total <= 1) return null;

  const btnStyle = {
    padding: "8px 12px",
    margin: "0 10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    cursor: "pointer",
  };

  const disabledStyle = {
    ...btnStyle,
    opacity: 0.5,
    cursor: "not-allowed",
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <button
        disabled={current === 1}
        onClick={() => onChange(current - 1)}
        style={current === 1 ? disabledStyle : btnStyle}
      >
        Prev
      </button>

      <span style={{ margin: "0 10px", fontWeight: "bold" }}>
        {current} / {total}
      </span>

      <button
        disabled={current === total}
        onClick={() => onChange(current + 1)}
        style={current === total ? disabledStyle : btnStyle}
      >
        Next
      </button>
    </div>
  );
}

