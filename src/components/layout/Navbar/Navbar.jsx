import { NavLink, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import useStore from "../../../store/useStore";
import "./Navbar.css";

const LINKS = [
  { to: "/discover", label: "Discover" },
  { to: "/analytics", label: "Analytics" },
];

export default function Navbar() {
  const navigate = useNavigate();
  const selfId = useStore((s) => s.selfId);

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
        <button
          type="button"
          className="navbar-profile-btn"
          onClick={() => navigate(selfId ? `/profile/${selfId}` : "/discover")}
          aria-label="Your profile"
        >
          <ProfileGlyph />
        </button>
      </div>
    </header>
  );
}

function ProfileGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 20c1.6-3.8 5-5.5 8-5.5s6.4 1.7 8 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
