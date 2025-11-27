export default function ProgressBar({ progress }) {
  return (
    <div style={styles.bar}>
      <div style={{ ...styles.fill, width: `${progress}%` }} />
    </div>
  );
}

const styles = {
  bar: {
    marginTop: "15px",
    height: "6px",
    background: "#ddd",
    borderRadius: "3px"
  },
  fill: {
    height: "100%",
    background: "#3b82f6",
    borderRadius: "3px"
  }
};
