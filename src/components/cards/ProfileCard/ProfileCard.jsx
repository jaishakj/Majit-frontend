import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Avatar from "../UserCard/Avatar";
import "./ProfileCard.css";

export default function ProfileCard({ user, onConnect }) {
  const score = user.compatibilityScore;
  const percent = score != null ? Math.round(score * 100) : null;

  return (
    <motion.article
      className="profile-card-grid glass-panel"
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      {percent != null && (
        <div className="profile-card-score" title={`${percent}% compatibility`}>
          {percent}%
        </div>
      )}

      <Link to={`/profile/${user.id}`} className="profile-card-grid-link">
        <div className="profile-card-avatar">
          <Avatar size={88} gender={user.gender} />
        </div>
        <h3 className="profile-card-name">
          {user.name}
          <span className="profile-card-age">{user.age}</span>
        </h3>
        <div className="profile-card-meta">
          <PinGlyph />
          {user.city}
        </div>
      </Link>

      {(user.skills?.length > 0 || user.interests?.length > 0) && (
        <ul className="profile-card-chips">
          {(user.skills || []).slice(0, 2).map((s) => (
            <li key={`s-${s}`} className="profile-card-chip profile-card-chip--skill">
              {s}
            </li>
          ))}
          {(user.interests || []).slice(0, 2).map((i) => (
            <li key={`i-${i}`} className="profile-card-chip">
              {i}
            </li>
          ))}
        </ul>
      )}

      <div className="profile-card-actions">
        <Link to={`/profile/${user.id}`} className="btn-ghost profile-card-view">
          View profile
        </Link>
        <button type="button" className="profile-card-connect" onClick={() => onConnect?.(user)} aria-label={`Connect with ${user.name}`}>
          <HeartGlyph />
        </button>
      </div>
    </motion.article>
  );
}

function PinGlyph() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
      <path d="M12 21s7-6.6 7-12a7 7 0 1 0-14 0c0 5.4 7 12 7 12Z" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="9" r="2.4" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function HeartGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 20.5s-7.5-4.7-10-9.2C.4 8 1.8 4.2 5.4 3.4c2-.5 4 .3 5 2 1-1.7 3-2.5 5-2 3.6.8 5 4.6 3.4 7.9-2.5 4.5-10 9.2-10 9.2Z" />
    </svg>
  );
}
