export default function RecentActivity({ activities }) {
  return (
    <div style={{ marginTop: "30px" }}>
      <h3>Recent Activity</h3>

      <ul>
        {activities.map((a, index) => (
          <li key={index}>{a}</li>
        ))}
      </ul>
    </div>
  );
}
