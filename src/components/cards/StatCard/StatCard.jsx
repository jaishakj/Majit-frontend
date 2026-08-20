import { ResponsiveContainer, Line, LineChart } from "recharts";
import "./StatCard.css";

export default function StatCard({ icon, label, value, trend }) {
  return (
    <div className="stat-card glass-panel">
      <div className="stat-card-icon">{icon}</div>
      <div className="stat-card-text">
        <span className="stat-card-label text-secondary">{label}</span>
        <span className="stat-card-value">{value}</span>
      </div>
      {trend && trend.length > 1 && (
        <div className="stat-card-trend">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trend.map((v, i) => ({ i, v }))}>
              <Line type="monotone" dataKey="v" stroke="#ec4899" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
