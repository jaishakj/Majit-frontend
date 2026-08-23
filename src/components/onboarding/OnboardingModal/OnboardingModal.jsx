import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Modal from "../../layout/Modal/Modal";
import UserCard from "../../cards/UserCard/UserCard";
import { SkeletonRows } from "../../feedback/Skeleton/Skeleton";
import { usePaginatedUsers } from "../../../hooks/useUsers";
import { useDebouncedValue } from "../../../hooks/useDebouncedValue";
import useStore from "../../../store/useStore";
import "./OnboardingModal.css";

export default function OnboardingModal({ open, onClose, dismissible = false }) {
  const [step, setStep] = useState(1);
  const [gender, setGender] = useState(null);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 300);
  const setSelf = useStore((s) => s.setSelf);

  const { items, loading, error, reload } = usePaginatedUsers(
    gender ? { gender, city: debouncedSearch || undefined } : null
  );

  const reset = () => {
    setStep(1);
    setGender(null);
    setSearch("");
  };

  const handleClose = () => {
    reset();
    onClose?.();
  };

  const pickGender = (g) => {
    setGender(g);
    setStep(2);
  };

  const pickProfile = (user) => {
    setSelf(user);
    reset();
    onClose?.();
  };

  return (
    <Modal open={open} onClose={handleClose} dismissible={dismissible} width={460} title={undefined}>
      <div className="onboarding">
        <div className="onboarding-progress">
          <span className={step >= 1 ? "is-active" : ""} />
          <span className={step >= 2 ? "is-active" : ""} />
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
              className="onboarding-step"
            >
              <span className="eyebrow">Step 1 of 2</span>
              <h2>Who are you hoping to connect with?</h2>
              <p className="text-secondary">This helps us personalize your compatibility experience.</p>

              <div className="onboarding-gender-options">
                {["male", "female"].map((g) => (
                  <button key={g} type="button" className="onboarding-gender-btn" onClick={() => pickGender(g)}>
                    <PersonGlyph />
                    <span>{g === "male" ? "Male" : "Female"}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
              className="onboarding-step"
            >
              <button type="button" className="onboarding-back" onClick={() => setStep(1)}>
                ← Back
              </button>
              <span className="eyebrow">Step 2 of 2</span>
              <h2>Which profile is yours?</h2>
              <p className="text-secondary">Search the imported dataset for your profile.</p>

              <input
                className="onboarding-search"
                type="search"
                placeholder="Search by city"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search your profile"
              />

              <div className="onboarding-list">
                {loading && <SkeletonRows count={4} />}

                {error && (
                  <div className="onboarding-error">
                    <p>Couldn't load profiles.</p>
                    <button type="button" className="btn-ghost" onClick={reload}>
                      Retry
                    </button>
                  </div>
                )}

                {!loading && !error && items.length === 0 && (
                  <p className="text-secondary onboarding-empty">No profiles found.</p>
                )}

                {!loading &&
                  !error &&
                  (items || []).map((user) => <UserCard key={user.id} user={user} onSelect={pickProfile} />)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Modal>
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
