import { motion } from "framer-motion";
import "./CompatibilityRing.css";

/**
 * `score` is 0-1. Renders as an animated SVG ring with the percentage in
 * the center. `size` controls the hero (Match page) vs compact (Profile
 * page "why this matches" preview) presentation.
 */
export default function CompatibilityRing({ score, size = 200, strokeWidth = 14, label }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const percent = Math.round(score * 100);
  const offset = circumference * (1 - score);

  return (
    <div className="compatibility-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#ring-gradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        />
        <defs>
          <linearGradient id="ring-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff5f9e" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
      </svg>
      <div className="compatibility-ring-center">
        <motion.span
          className="compatibility-ring-value"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
        >
          {percent}%
        </motion.span>
        {label && <span className="compatibility-ring-label">{label}</span>}
      </div>
    </div>
  );
}
