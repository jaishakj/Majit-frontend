import { motion } from "framer-motion";
import "./LoadingHeart.css";

export default function LoadingHeart({ label = "Loading" }) {
  return (
    <div className="loading-heart" role="status" aria-live="polite">
      <motion.svg
        viewBox="0 0 24 24"
        fill="none"
        width="36"
        height="36"
        animate={{ scale: [1, 1.18, 1] }}
        transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M12 20.5s-7.5-4.7-10-9.2C.4 8 1.8 4.2 5.4 3.4c2-.5 4 .3 5 2 1-1.7 3-2.5 5-2 3.6.8 5 4.6 3.4 7.9-2.5 4.5-10 9.2-10 9.2Z"
          fill="url(#loading-heart-gradient)"
        />
        <defs>
          <linearGradient id="loading-heart-gradient" x1="0" y1="0" x2="24" y2="24">
            <stop offset="0%" stopColor="#ff5f9e" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
      </motion.svg>
      <span className="text-secondary">{label}</span>
    </div>
  );
}
