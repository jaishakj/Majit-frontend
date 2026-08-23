import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Background from "../../components/layout/Background/Background";
import FloatingIcons from "../../components/animations/FloatingIcons/FloatingIcons";
import Avatar from "../../components/cards/UserCard/Avatar";
import StatCard from "../../components/cards/StatCard/StatCard";
import { useAnalytics } from "../../hooks/useAnalytics";
import { useUserCount } from "../../hooks/useUsers";
import "./Home.css";

const STEPS = [
  {
    title: "Tell us who you are",
    body: "Pick your imported profile — no forms, no sign-up friction.",
  },
  {
    title: "We score every candidate",
    body: "Six independent factors — age, education, interests, skills, location, personality — combine into one weighted score.",
  },
  {
    title: "You see who fits, ranked",
    body: "Browse in order of compatibility, then see exactly why a match works before you reach out.",
  },
];

export default function Home() {
  const navigate = useNavigate();
  const { userStats, matchStats, loading: analyticsLoading } = useAnalytics();
  const { total: profileCount } = useUserCount();

  return (
    <div className="page home-page">
      <Background variant="hero" />

      <div className="container home-inner">
        <div className="home-top">
          <motion.div
            className="home-copy"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="home-headline">
              Find your <span className="home-highlight">perfect</span>
              <HeartAccent />
              <br />
              connection
            </h1>
            <p className="home-subhead text-secondary">
              An explainable compatibility engine — not a swipe pile. Every match comes with the reasons behind it.
            </p>
            <button type="button" className="btn-primary home-cta" onClick={() => navigate("/discover")}>
              {typeof profileCount === "number" ? `Explore ${profileCount.toLocaleString()} profiles` : "Start"}
              <ArrowGlyph />
            </button>
          </motion.div>

          <motion.div
            className="home-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <FloatingIcons />
            <div className="home-portrait-pair">
              <Avatar size={220} gender="female" />
              <Avatar size={240} gender="male" />
            </div>
          </motion.div>
        </div>

        <section className="home-stats" aria-label="Live platform statistics">
          <StatCard icon={<PeopleGlyph />} label="Profiles" value={analyticsLoading ? "—" : userStats?.total_users ?? 0} />
          <StatCard icon={<HeartGlyph />} label="Matches computed" value={analyticsLoading ? "—" : matchStats?.total_matches ?? 0} />
          <StatCard
            icon={<SparkGlyph />}
            label="Top compatibility"
            value={analyticsLoading ? "—" : `${Math.round((matchStats?.top_score ?? 0) * 100)}%`}
          />
          <StatCard icon={<CityGlyph />} label="Cities" value={analyticsLoading ? "—" : userStats?.city_count ?? 0} />
        </section>

        <section className="home-steps" aria-label="How MaJit works">
          <span className="eyebrow">✦ How it works ✦</span>
          <h2 className="home-steps-heading">Three steps to a real match</h2>
          <div className="home-steps-grid">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.title}
                className="home-step glass-panel"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="home-step-number">{i + 1}</span>
                <h3>{step.title}</h3>
                <p className="text-secondary">{step.body}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="home-final-cta glass-panel">
          <div>
            <h2>Ready to see your matches?</h2>
            <p className="text-secondary">It takes less than a minute to get your first ranked list.</p>
          </div>
          <button type="button" className="btn-primary" onClick={() => navigate("/discover")}>
            Go to Discover
            <ArrowGlyph />
          </button>
        </section>
      </div>
    </div>
  );
}

function HeartAccent() {
  return (
    <svg className="home-heart-accent" width="34" height="34" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 20.5s-7.5-4.7-10-9.2C.4 8 1.8 4.2 5.4 3.4c2-.5 4 .3 5 2 1-1.7 3-2.5 5-2 3.6.8 5 4.6 3.4 7.9-2.5 4.5-10 9.2-10 9.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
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

function PeopleGlyph() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="9" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M2.5 20c1.2-3.4 3.8-5 6.5-5s5.3 1.6 6.5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="17" cy="8.5" r="2.4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M15.5 13.2c2 0 4 1.4 5 4.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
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

function SparkGlyph() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3l1.6 4.8L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.2L12 3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CityGlyph() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M4 21V8l6-4 6 4v13" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M14 21v-7h4v7" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}
