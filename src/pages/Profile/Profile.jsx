import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Background from "../../components/layout/Background/Background";
import Navbar from "../../components/layout/Navbar/Navbar";
import Avatar from "../../components/cards/UserCard/Avatar";
import CompatibilityRing from "../../components/charts/CompatibilityRing/CompatibilityRing";
import FactorBreakdown from "../../components/charts/FactorBreakdown/FactorBreakdown";
import RequestState from "../../components/feedback/RequestState/RequestState";
import LoadingHeart from "../../components/animations/LoadingHeart/LoadingHeart";
import { useUser } from "../../hooks/useUsers";
import { useCandidateExplanation } from "../../hooks/useMatches";
import useStore from "../../store/useStore";
import "./Profile.css";

export default function Profile() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const selfId = useStore((s) => s.selfId);
  const { user, loading, error, reload } = useUser(userId);

  const isSelf = userId === selfId;
  const viewingOther = selfId && !isSelf;

  const { explanation, loading: explanationLoading } = useCandidateExplanation(
    viewingOther ? selfId : null,
    viewingOther ? userId : null
  );

  return (
    <div className="page profile-page">
      <Background />
      <Navbar />

      <div className="container profile-inner">
        <button type="button" className="back-link" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <RequestState
          loading={loading}
          error={error}
          isEmpty={!loading && !error && !user}
          loadingView={<LoadingHeart label="Loading profile" />}
          emptyMessage="This profile couldn't be found."
          onRetry={reload}
        >
          {user && (
            <motion.div
              className="profile-layout"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="profile-card glass-panel">
                <div className="profile-portrait">
                  <Avatar
                    size={200}
                    gender={user.gender}
                    editable={isSelf}
                    onEdit={() => alert("Photo editing isn't wired up in this build yet.")}
                  />
                </div>

                <div className="profile-details">
                  <div className="profile-name-row">
                    <h1>{user.name}</h1>
                    {isSelf && <span className="profile-you-badge">You</span>}
                  </div>

                  <div className="profile-stat-row">
                    <ProfileStat label="Age" value={user.age} />
                    <ProfileStat label="City" value={user.city} />
                    <ProfileStat label="Skills" value={user.skills?.length ?? 0} />
                    <ProfileStat label="Interests" value={user.interests?.length ?? 0} />
                  </div>

                  {user.skills?.length > 0 && (
                    <ChipSection title="Skills" items={user.skills} variant="skill" />
                  )}
                  {user.interests?.length > 0 && (
                    <ChipSection title="Interests" items={user.interests} variant="interest" />
                  )}

                  {isSelf && (
                    <p className="profile-privacy-note text-secondary">
                      Your contact details stay private — other members never see them.
                    </p>
                  )}

                  {viewingOther && (
                    <button type="button" className="btn-primary profile-cta" onClick={() => navigate(`/match/${user.id}`)}>
                      View full compatibility
                      <ArrowGlyph />
                    </button>
                  )}
                </div>
              </div>

              {viewingOther && (
                <div className="profile-match-preview glass-panel">
                  <h2>Why this profile matches you</h2>

                  {explanationLoading && <LoadingHeart label="Scoring compatibility" />}

                  {!explanationLoading && explanation && (
                    <div className="profile-match-preview-body">
                      <CompatibilityRing score={explanation.compatibility_score} size={120} strokeWidth={9} />
                      <div className="profile-match-preview-details">
                        <FactorBreakdown scores={explanation.component_scores} />
                        {explanation.reasons?.length > 0 && (
                          <ul className="profile-match-reasons">
                            {explanation.reasons.slice(0, 3).map((r) => (
                              <li key={r}>{r}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  )}

                  {!explanationLoading && !explanation && (
                    <p className="text-secondary">No compatibility data available for this pair yet.</p>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </RequestState>
      </div>
    </div>
  );
}

function ProfileStat({ label, value }) {
  return (
    <div className="profile-stat">
      <span className="profile-stat-value">{value}</span>
      <span className="profile-stat-label text-secondary">{label}</span>
    </div>
  );
}

function ChipSection({ title, items, variant }) {
  return (
    <div className="profile-chip-section">
      <h3>{title}</h3>
      <ul className="profile-chips">
        {items.map((item) => (
          <li key={item} className={`profile-chip profile-chip--${variant}`}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ArrowGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
