export default function SubmissionHistory({ history }) {
  return (
    <div>
      <h3>Submission History</h3>

      {history.length === 0 ? (
        <p>No submissions yet.</p>
      ) : (
        <ul>
          {history.map((item, index) => (
            <li key={index}>
              {item.date} — {item.status}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
