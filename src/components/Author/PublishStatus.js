export default function PublishStatus({ published }) {
  return (
    <div>
      <h3>Publication Status</h3>

      {published ? (
        <p style={{ color: "green" }}>✅ Book is Published</p>
      ) : (
        <p style={{ color: "orange" }}>⏳ Waiting for Publication</p>
      )}
    </div>
  );
}
