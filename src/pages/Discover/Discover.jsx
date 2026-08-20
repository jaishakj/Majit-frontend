import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Background from "../../components/layout/Background/Background";
import Navbar from "../../components/layout/Navbar/Navbar";
import UserCard from "../../components/cards/UserCard/UserCard";
import MatchCard from "../../components/cards/MatchCard/MatchCard";
import LoadingHeart from "../../components/animations/LoadingHeart/LoadingHeart";
import { useUserSearch } from "../../hooks/useUsers";
import { useRecommendations } from "../../hooks/useMatches";
import useStore from "../../store/useStore";
import "./Discover.css";

export default function Discover() {
  const navigate = useNavigate();
  const storedSelfId = useStore((s) => s.selfId);
  const [step, setStep] = useState(storedSelfId ? "browse" : "gender");
  const [genderChoice, setGenderChoice] = useState(null);
  const [search, setSearch] = useState("");

  return (
    <div className="page discover-page">
      <Background />
      <Navbar />

      <div className="container discover-inner">
        <AnimatePresence mode="wait">
          {step === "gender" && (
            <GenderStep
              key="gender"
              onPick={(g) => {
                setGenderChoice(g);
                setStep("identity");
              }}
            />
          )}

          {step === "identity" && (
            <IdentityStep
              key="identity"
              gender={genderChoice}
              search={search}
              onSearchChange={setSearch}
              onBack={() => setStep("gender")}
              onPicked={() => setStep("browse")}
            />
          )}

          {step === "browse" && (
            <BrowseStep key="browse" onMatch={(candidateId) => navigate(`/match/${candidateId}`)} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function GenderStep({ onPick }) {
  return (
    <motion.div
      className="discover-step gender-step"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="eyebrow">✦ Step 1 of 2 ✦</span>
      <h1 className="discover-heading">
        Who are you hoping <br />
        to <span className="home-highlight-text">connect</span> with?
      </h1>
      <p className="text-secondary">This helps us personalize your compatibility experience.</p>

      <div className="gender-options">
        {["male", "female"].map((g) => (
          <button key={g} type="button" className="gender-option glass-panel" onClick={() => onPick(g)}>
            <span className="gender-option-icon">
              <PersonGlyph />
            </span>
            <span>{g === "male" ? "Male" : "Female"}</span>
          </button>
        ))}
      </div>
    </motion.div>
  );
}

function IdentityStep({ gender, search, onSearchChange, onBack, onPicked }) {
  const setSelf = useStore((s) => s.setSelf);
  const { users, loading } = useUserSearch({ gender, limit: 40 });

  const filtered = users.filter((u) => u.name.toLowerCase().includes(search.toLowerCase()));

  const pick = (user) => {
    setSelf(user);
    onPicked();
  };

  return (
    <motion.div
      className="discover-step identity-step"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <button type="button" className="discover-back" onClick={onBack}>
        ← Back
      </button>
      <span className="eyebrow">✦ Step 2 of 2 ✦</span>
      <h1 className="discover-heading">Which profile is yours?</h1>
      <p className="text-secondary">Pick your imported profile so we can find your matches.</p>

      <input
        className="identity-search"
        type="search"
        placeholder="Search by name"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search your profile by name"
      />

      {loading ? (
        <LoadingHeart label="Loading profiles" />
      ) : filtered.length === 0 ? (
        <p className="center-state">No profiles match that search.</p>
      ) : (
        <ul className="identity-list">
          {filtered.map((user) => (
            <li key={user.id}>
              <UserCard user={user} onSelect={pick} />
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  );
}

function BrowseStep({ onMatch }) {
  const selfId = useStore((s) => s.selfId);
  const selfProfile = useStore((s) => s.selfProfile);
  const resetIdentity = useStore((s) => s.resetIdentity);
  const { recommendations, loading, error, reload } = useRecommendations(selfId, 20);
  const [index, setIndex] = useState(0);

  const current = recommendations[index];

  const advance = () => setIndex((i) => i + 1);

  if (!selfId) {
    return <p className="center-state">Pick a profile first to see recommendations.</p>;
  }

  return (
    <motion.div
      className="discover-step browse-step"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="browse-header">
        <div>
          <span className="eyebrow">✦ Browsing as {selfProfile?.name ?? "you"} ✦</span>
          <h1 className="discover-heading">Ranked for you</h1>
        </div>
        <button type="button" className="btn-ghost" onClick={resetIdentity}>
          Switch profile
        </button>
      </div>

      {loading && <LoadingHeart label="Finding your best matches" />}

      {error && (
        <p className="center-state">
          Couldn't reach the recommendation service.{" "}
          <button type="button" className="btn-ghost" onClick={reload}>
            Retry
          </button>
        </p>
      )}

      {!loading && !error && recommendations.length === 0 && (
        <p className="center-state">No candidates yet — import more profiles to get recommendations.</p>
      )}

      {!loading && !error && current && (
        <div className="browse-stack">
          <AnimatePresence mode="wait">
            <MatchCard key={current.id} user={current} onConnect={() => onMatch(current.id)} onSkip={advance} />
          </AnimatePresence>
        </div>
      )}

      {!loading && !error && recommendations.length > 0 && !current && (
        <p className="center-state">You've seen everyone we've got right now. Check back later.</p>
      )}
    </motion.div>
  );
}

function PersonGlyph() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 20c1.6-3.8 5-5.5 8-5.5s6.4 1.7 8 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
