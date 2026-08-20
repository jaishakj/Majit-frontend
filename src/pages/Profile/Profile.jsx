import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Background from "../../components/layout/Background/Background";
import Navbar from "../../components/layout/Navbar/Navbar";
import LoadingHeart from "../../components/animations/LoadingHeart/LoadingHeart";
import Avatar from "../../components/cards/UserCard/Avatar";
import { useUser } from "../../hooks/useUsers";
import useStore from "../../store/useStore";
import "./Profile.css";

export default function Profile() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const selfId = useStore((s) => s.selfId);
  const { user, loading, error } = useUser(userId);

  const isSelf = userId === selfId;

  return (
    <div className="page profile-page">
      <Background />
      <Navbar />

      <div className="container profile-inner">
        <button type="button" className="discover-back" onClick={() => navigate(-1)}>
          ← Back
        </button>

        {loading && <LoadingHeart label="Loading profile" />}
        {error && <p className="center-state">We couldn't load this profile.</p>}

        {!loading && !error && user && (
          <motion.div
            className="profile-card glass-panel"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="profile-portrait">
              <Avatar
                size={220}
                gender={user.gender}
                editable={isSelf}
                onEdit={() => alert("Photo editing isn't wired up in this build yet.")}
              />
            </div>

            <div className="profile-details">
              <div className="profile-name-row">
                <span className="profile-icon">
                  <PersonGlyph />
                </span>
                <h1>{user.name}</h1>
              </div>

              <ProfileRow icon={<PinGlyph />} label={user.city} />
              {user.skills?.length > 0 && <ProfileRow icon={<LaptopGlyph />} label={user.skills.join(", ")} />}
              {user.interests?.length > 0 && <ProfileRow icon={<NoteGlyph />} label={user.interests.join(", ")} />}
              <ProfileRow icon={<CakeGlyph />} label={`${user.age} years old`} />

              {isSelf && (
                <p className="profile-privacy-note text-secondary">
                  Your contact details stay private — other members never see them.
                </p>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function ProfileRow({ icon, label }) {
  return (
    <div className="profile-row">
      <span className="profile-row-icon">{icon}</span>
      <span>{label}</span>
    </div>
  );
}

function PersonGlyph() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 20c1.6-3.8 5-5.5 8-5.5s6.4 1.7 8 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function PinGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M12 21s7-6.6 7-12a7 7 0 1 0-14 0c0 5.4 7 12 7 12Z" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="9" r="2.4" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function LaptopGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="4" y="5" width="16" height="10" rx="1.4" stroke="currentColor" strokeWidth="1.8" />
      <path d="M2 19h20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function NoteGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M9 18V6l10-2v12" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="7" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17" cy="16" r="2.2" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function CakeGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M4 21v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7H4Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 12V8M9 8c0-2 1-2 1-4M15 8c0-2-1-2-1-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
