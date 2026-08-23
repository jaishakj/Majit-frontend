import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Background from "../../components/layout/Background/Background";
import Navbar from "../../components/layout/Navbar/Navbar";
import Avatar from "../../components/cards/UserCard/Avatar";
import CompatibilityRing from "../../components/charts/CompatibilityRing/CompatibilityRing";
import FactorBreakdown from "../../components/charts/FactorBreakdown/FactorBreakdown";
import RequestState from "../../components/feedback/RequestState/RequestState";
import LoadingHeart from "../../components/animations/LoadingHeart/LoadingHeart";
import { useCandidateExplanation, useRankedCandidates } from "../../hooks/useMatches";
import { useUser } from "../../hooks/useUsers";
import useStore from "../../store/useStore";
import "./Match.css";

export default function Match() {
  const { candidateId } = useParams();
  const navigate = useNavigate();
  const selfId = useStore((s) => s.selfId);

  const { user: candidate, loading: userLoading, error: userError } = useUser(candidateId);
  const { explanation, loading: explanationLoading, error: explanationError, reload } = useCandidateExplanation(
    selfId,
    candidateId
  );
  const { candidates } = useRankedCandidates(selfId, 300);

  const loading = userLoading || explanationLoading;
  const error = userError || explanationError;

  const reasons = (explanation?.reasons ?? []).slice(0, 5);

  const currentIndex = candidates.findIndex((c) => c.id === candidateId);
  const nextCandidate = currentIndex >= 0 ? candidates[currentIndex + 1] : null;

  return (
    <div className="page match-page">
      <Background />
      <Navbar />

      <div className="container match-inner">
        <RequestState
          loading={loading}
          error={error}
          isEmpty={!loading && !error && !candidate}
          loadingView={<LoadingHeart label="Calculating compatibility" />}
          emptyMessage="This profile couldn't be found."
          onRetry={reload}
        >
          {candidate && (
            <>
              <motion.div
                className="match-hero"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="eyebrow">✦ Compatibility Reveal ✦</span>
                <div className="match-hero-identity">
                  <Avatar size={96} gender={candidate.gender} />
                  <div>
                    <h1>
                      {candidate.name} <span className="match-hero-age">{candidate.age}</span>
                    </h1>
                    <p className="text-secondary">{candidate.city}</p>
                  </div>
                </div>
              </motion.div>

              <div className="match-score-panel glass-panel">
                {explanation ? (
                  <CompatibilityRing score={explanation.compatibility_score} size={200} label="Compatibility" />
                ) : (
                  <p className="text-secondary">Score unavailable — recompute matches and try again.</p>
                )}

                {explanation?.component_scores && (
                  <div className="match-breakdown">
                    <h2>How we got there</h2>
                    <FactorBreakdown scores={explanation.component_scores} />
                  </div>
                )}
              </div>

              {reasons.length > 0 && (
                <div className="match-reasons glass-panel">
                  <h2>Why you're a good match</h2>
                  <ul>
                    {reasons.map((reason, i) => (
                      <motion.li
                        key={reason}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 * i, duration: 0.35 }}
                      >
                        <HeartTick />
                        {reason}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="match-actions">
                <button type="button" className="btn-ghost" onClick={() => navigate("/discover")}>
                  Back to discovery
                </button>
                {nextCandidate ? (
                  <button type="button" className="btn-primary" onClick={() => navigate(`/match/${nextCandidate.id}`)}>
                    Next match
                    <ArrowGlyph />
                  </button>
                ) : (
                  <button type="button" className="btn-primary" onClick={() => navigate(`/profile/${candidate.id}`)}>
                    View full profile
                    <ArrowGlyph />
                  </button>
                )}
              </div>
              {nextCandidate && (
                <button type="button" className="match-profile-link" onClick={() => navigate(`/profile/${candidate.id}`)}>
                  View {candidate.name}'s full profile
                </button>
              )}
            </>
          )}
        </RequestState>
      </div>
    </div>
  );
}

function HeartTick() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="match-reason-icon">
      <path d="M12 20.5s-7.5-4.7-10-9.2C.4 8 1.8 4.2 5.4 3.4c2-.5 4 .3 5 2 1-1.7 3-2.5 5-2 3.6.8 5 4.6 3.4 7.9-2.5 4.5-10 9.2-10 9.2Z" />
    </svg>
  );
}

function ArrowGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
