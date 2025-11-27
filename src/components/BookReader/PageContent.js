export default function PageContent({ text }) {
  return (
    <div style={styles.readerBox}>
      <div style={styles.pageText}>{text}</div>
    </div>
  );
}

const styles = {
  readerBox: {
    border: "1px solid #ddd",
    padding: "20px",
    minHeight: "300px",
    borderRadius: "8px",
    background: "#fafafa"
  },
  pageText: {
    fontSize: "18px",
    lineHeight: "1.7",
    whiteSpace: "pre-wrap",
    transition: "opacity 0.3s ease"
  }
};
