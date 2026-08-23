import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "./Logo";
import Avatar from "../../cards/UserCard/Avatar";
import useStore from "../../../store/useStore";
import "./Navbar.css";

const LINKS = [
  { to: "/discover", label: "Discover" },
  { to: "/analytics", label: "Analytics" },
  { to: "/admin", label: "Admin" },
];

export default function Navbar() {
  const navigate = useNavigate();
  const selfId = useStore((s) => s.selfId);
  const selfProfile = useStore((s) => s.selfProfile);
  const [mobileOpen, setMobileOpen] = useState(false);

  const goToProfile = () => {
    setMobileOpen(false);
    navigate(selfId ? `/profile/${selfId}` : "/discover");
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Logo />

        <nav className="navbar-links" aria-label="Primary">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => "navbar-link" + (isActive ? " is-active" : "")}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button type="button" className="navbar-session" onClick={goToProfile}>
          {selfProfile ? (
            <>
              <Avatar size={30} gender={selfProfile.gender} />
              <span className="navbar-session-name">{selfProfile.name}</span>
            </>
          ) : (
            <span className="navbar-session-name">Get started</span>
          )}
        </button>

        <button
          type="button"
          className="navbar-mobile-toggle"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          <BurgerGlyph open={mobileOpen} />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="navbar-mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            aria-label="Mobile primary"
          >
            {LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) => "navbar-mobile-link" + (isActive ? " is-active" : "")}
              >
                {link.label}
              </NavLink>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function BurgerGlyph({ open }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      {open ? (
        <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      )}
    </svg>
  );
}
