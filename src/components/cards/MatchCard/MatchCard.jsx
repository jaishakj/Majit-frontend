import { motion } from "framer-motion";
import Avatar from "../UserCard/Avatar";
import "./MatchCard.css";

export default function MatchCard({ user, onConnect, onSkip }) {
  const topInterests = (user.interests || []).slice(0, 3);

  return (
    <motion.article
      className="match-card glass-panel"
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: -60, rotate: -4 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="match-card-portrait">
        <Avatar size={220} gender={user.gender} />
      </div>

      <div className="match-card-body">
        <h3 className="match-card-name">
          {user.name} <span className="match-card-age">{user.age}</span>
        </h3>
        <div className="match-card-tag">
          <PinGlyph />
          {user.city}
        </div>

        {topInterests.length > 0 && (
          <ul className="match-card-chips">
            {topInterests.map((interest) => (
              <li key={interest} className="match-card-chip">
                {interest}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="match-card-actions">
        <button type="button" className="match-card-skip" onClick={() => onSkip?.(user)} aria-label="Skip profile">
          <CrossGlyph />
        </button>
        <button
          type="button"
          className="match-card-connect"
          onClick={() => onConnect?.(user)}
          aria-label={`Connect with ${user.name}`}
        >
          <HeartGlyph />
        </button>
      </div>
    </motion.article>
  );
}

function PinGlyph() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 21s7-6.6 7-12a7 7 0 1 0-14 0c0 5.4 7 12 7 12Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="9" r="2.4" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function HeartGlyph() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 20.5s-7.5-4.7-10-9.2C.4 8 1.8 4.2 5.4 3.4c2-.5 4 .3 5 2 1-1.7 3-2.5 5-2 3.6.8 5 4.6 3.4 7.9-2.5 4.5-10 9.2-10 9.2Z" />
    </svg>
  );
}

function CrossGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
