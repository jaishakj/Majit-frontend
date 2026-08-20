import { motion } from "framer-motion";
import "./FloatingIcons.css";

const DEFAULT_POSITIONS = [
  { top: "18%", left: "58%", size: 14, delay: 0 },
  { top: "6%", left: "88%", size: 18, delay: 0.4 },
  { top: "46%", left: "50%", size: 12, delay: 0.9 },
  { top: "68%", left: "82%", size: 16, delay: 1.3 },
];

export default function FloatingIcons({ positions = DEFAULT_POSITIONS }) {
  return (
    <div className="floating-icons" aria-hidden="true">
      {positions.map((p, i) => (
        <motion.span
          key={i}
          className="floating-heart"
          style={{ top: p.top, left: p.left, width: p.size, height: p.size }}
          animate={{ y: [0, -12, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: p.delay }}
        >
          <HeartGlyph />
        </motion.span>
      ))}
    </div>
  );
}

function HeartGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" width="100%" height="100%">
      <path
        d="M12 20.5s-7.5-4.7-10-9.2C.4 8 1.8 4.2 5.4 3.4c2-.5 4 .3 5 2 1-1.7 3-2.5 5-2 3.6.8 5 4.6 3.4 7.9-2.5 4.5-10 9.2-10 9.2Z"
        fill="currentColor"
      />
    </svg>
  );
}
