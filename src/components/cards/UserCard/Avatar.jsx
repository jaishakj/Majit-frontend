import "./Avatar.css";

export default function Avatar({ size = 64, gender = "male", editable = false, onEdit }) {
  return (
    <div className="avatar" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" width="100%" height="100%" role="img" aria-label="Profile avatar">
        <defs>
          <radialGradient id="avatar-glow" cx="50%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#ff9ec4" />
            <stop offset="55%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#4c1d63" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="50" fill="url(#avatar-glow)" />
        <g fill="rgba(10,7,20,0.82)">
          <circle cx="50" cy="40" r="17" />
          <path d="M50 58c-19 0-32 13-32 30v12h64V88c0-17-13-30-32-30Z" />
        </g>
        {gender === "female" && (
          <path
            d="M33 34c2-9 8-15 17-15s15 6 17 15c1 5 0 9-2 9-1-6-2-9-4-9-8 4-19 4-27 0-2 0-3 3-4 9-2 0-3-4-2-9Z"
            fill="rgba(10,7,20,0.6)"
          />
        )}
      </svg>
      {editable && (
        <button type="button" className="avatar-edit-btn" onClick={onEdit} aria-label="Edit profile photo">
          <PencilGlyph />
        </button>
      )}
    </div>
  );
}

function PencilGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 20l1-4 11-11 3 3-11 11-4 1Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
