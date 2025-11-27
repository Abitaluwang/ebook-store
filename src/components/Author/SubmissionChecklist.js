export default function SubmissionChecklist({ book }) {
  const completed = {
    title: !!book.title,
    description: !!book.description,
    cover: !!book.cover,
    pages: book.pages.length > 0,
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h3>Submission Checklist</h3>

      <ul>
        <li>
          {completed.title ? "✔️" : "❌"} Title added
        </li>
        <li>
          {completed.description ? "✔️" : "❌"} Description added
        </li>
        <li>
          {completed.cover ? "✔️" : "❌"} Cover image uploaded
        </li>
        <li>
          {completed.pages ? "✔️" : "❌"} Pages written
        </li>
      </ul>
    </div>
  );
}
