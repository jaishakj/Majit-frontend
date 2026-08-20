import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Background from "../../components/layout/Background/Background";
import Navbar from "../../components/layout/Navbar/Navbar";
import MatchReveal from "../../components/animations/MatchReveal/MatchReveal";
import LoadingHeart from "../../components/animations/LoadingHeart/LoadingHeart";
import Avatar from "../../components/cards/UserCard/Avatar";
import { useUser } from "../../hooks/useUsers";
import useStore from "../../store/useStore";
import "./Match.css";

export default function Match() {
  const { candidateId } = useParams();
  const navigate = useNavigate();
  const { user: candidate, loading, error } = useUser(candidateId);
  const setLastMatched = useStore((s) => s.setLastMatched);

  useEffect(() => {
    if (candidateId) setLastMatched(candidateId);
  }, [candidateId, setLastMatched]);

  return (
    <div className="page match-page">
      <Background />
      <Navbar />

      <div className="container match-inner">
        {loading && <LoadingHeart label="Confirming your match" />}

        {error && <p className="center-state">We couldn't load this match. They may have been removed.</p>}

        {!loading && !error && candidate && (
          <>
            <motion.div
              className="match-title"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="match-title-heart">♥</span>
              <h1>
                It's a <span className="home-highlight-text">Match!</span> 💖
              </h1>
              <p className="text-secondary">Here's your perfect match</p>
            </motion.div>

            <MatchReveal>
              <div className="match-candidate">
                <Avatar size={140} gender={candidate.gender} />
                <h2>{candidate.name}</h2>

                <dl className="match-candidate-facts">
                  <div>
                    <dt>Age</dt>
                    <dd>{candidate.age}</dd>
                  </div>
                  <div>
                    <dt>City</dt>
                    <dd>{candidate.city}</dd>
                  </div>
                  <div>
                    <dt>Interests</dt>
                    <dd>{(candidate.interests || []).slice(0, 3).join(", ") || "—"}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  className="btn-primary match-cta"
                  onClick={() => navigate(`/profile/${candidate.id}`)}
                >
                  Start a Conversation
                  <ArrowGlyph />
                </button>
              </div>
            </MatchReveal>

            <button type="button" className="btn-ghost match-continue" onClick={() => navigate("/discover")}>
              Keep browsing
            </button>
          </>
        )}
      </div>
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
