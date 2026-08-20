import { motion } from "framer-motion";
import "./MatchReveal.css";

export default function MatchReveal({ children }) {
  return (
    <div className="match-reveal">
      <motion.svg
        className="match-reveal-trail"
        viewBox="0 0 400 200"
        fill="none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.4 }}
      >
        <motion.path
          d="M20 150 C 120 200, 180 60, 260 70 C 320 78, 300 30, 350 40"
          stroke="url(#trail-gradient)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, delay: 0.6, ease: "easeInOut" }}
        />
        <defs>
          <linearGradient id="trail-gradient" x1="0" y1="0" x2="400" y2="0">
            <stop offset="0%" stopColor="#ec4899" stopOpacity="0" />
            <stop offset="50%" stopColor="#ff5f9e" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
      </motion.svg>

      <motion.div
        className="match-reveal-envelope"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="envelope-flap" />
        <motion.div
          className="envelope-card"
          initial={{ y: 24, opacity: 0, scale: 0.94 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
