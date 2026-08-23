import { motion } from "framer-motion";
import "./FactorBreakdown.css";

const FACTOR_META = {
  age: { label: "Age", icon: "🎂" },
  education: { label: "Education", icon: "🎓" },
  interests: { label: "Interests", icon: "✨" },
  skills: { label: "Skills", icon: "🛠" },
  location: { label: "Location", icon: "📍" },
  personality: { label: "Personality", icon: "🧠" },
};

const ORDER = ["interests", "location", "age", "education", "skills", "personality"];

export default function FactorBreakdown({ scores }) {
  if (!scores) return null;

  const entries = ORDER.filter((key) => key in scores).map((key) => [key, scores[key]]);

  return (
    <ul className="factor-breakdown">
      {entries.map(([key, value], i) => (
        <li key={key} className="factor-row">
          <span className="factor-label">
            <span aria-hidden="true">{FACTOR_META[key]?.icon}</span>
            {FACTOR_META[key]?.label ?? key}
          </span>
          <span className="factor-track">
            <motion.span
              className="factor-fill"
              initial={{ width: 0 }}
              animate={{ width: `${Math.round(value * 100)}%` }}
              transition={{ duration: 0.8, delay: 0.1 * i, ease: [0.16, 1, 0.3, 1] }}
            />
          </span>
          <span className="factor-value">{Math.round(value * 100)}%</span>
        </li>
      ))}
    </ul>
  );
}
