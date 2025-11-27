export default function NavigationControls({
  pageIndex,
  totalPages,
  onNext,
  onPrev
}) {
  return (
    <div style={styles.controls}>
      <button
        onClick={onPrev}
        disabled={pageIndex === 0}
        style={styles.btn}
      >
        Previous
      </button>

      <div style={styles.pageIndicator}>
        Page {pageIndex + 1} / {totalPages}
      </div>

      <button
        onClick={onNext}
        disabled={pageIndex === totalPages - 1}
        style={styles.btn}
      >
        Next
      </button>
    </div>
  );
}

const styles = {
  controls: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "20px"
  },
  btn: {
    padding: "10px 18px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "1px solid #aaa",
    background: "#f0f0f0",
    cursor: "pointer"
  },
  pageIndicator: {
    fontSize: "16px",
    fontWeight: "bold"
  }
};
