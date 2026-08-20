import "./InterestChart.css";

/**
 * Renders a labelled horizontal bar list — matches the "Most popular
 * interests" / "City distribution" panels in the Analytics mockup.
 * `items` is [{ label, value }], value already a 0-100 percentage.
 */
export default function InterestChart({ items, icons = {} }) {
  return (
    <ul className="interest-chart">
      {items.map((item) => (
        <li key={item.label} className="interest-chart-row">
          <span className="interest-chart-icon">{icons[item.label.toLowerCase()] ?? <DotGlyph />}</span>
          <span className="interest-chart-label">{item.label}</span>
          <span className="interest-chart-bar-track">
            <span className="interest-chart-bar-fill" style={{ width: `${item.value}%` }} />
          </span>
          <span className="interest-chart-value">{item.value}%</span>
        </li>
      ))}
    </ul>
  );
}

function DotGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="12" r="6" />
    </svg>
  );
}
