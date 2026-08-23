import "./StatCard.css";

export default function StatCard({ icon, label, value }) {
  return (
    <div className="stat-card glass-panel">
      <div className="stat-card-icon">{icon}</div>
      <div className="stat-card-text">
        <span className="stat-card-label text-secondary">{label}</span>
        <span className="stat-card-value">{value}</span>
      </div>
    </div>
  );
}
