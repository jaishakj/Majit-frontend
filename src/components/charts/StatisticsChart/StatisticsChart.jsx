import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import "./StatisticsChart.css";

export default function StatisticsChart({ data, xKey = "bucket", yKey = "count" }) {
  return (
    <div className="statistics-chart">
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis dataKey={xKey} stroke="rgba(183,173,208,0.7)" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="rgba(183,173,208,0.7)" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
          <Tooltip
            contentStyle={{
              background: "#1a1229",
              border: "1px solid rgba(236,72,153,0.35)",
              borderRadius: 12,
              color: "#f8f5fb",
            }}
            cursor={{ fill: "rgba(236,72,153,0.08)" }}
          />
          <defs>
            <linearGradient id="stat-bar-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff5f9e" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          <Bar dataKey={yKey} fill="url(#stat-bar-gradient)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
