import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Background from "../../components/layout/Background/Background";
import FloatingIcons from "../../components/animations/FloatingIcons/FloatingIcons";
import Avatar from "../../components/cards/UserCard/Avatar";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="page home-page">
      <Background variant="hero" />

      <div className="container home-inner">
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
            Our compatibility system helps you meet someone who truly matches your vibe.
          </p>
          <button type="button" className="btn-primary home-cta" onClick={() => navigate("/discover")}>
            Start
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
