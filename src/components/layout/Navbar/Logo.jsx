import { Link } from "react-router-dom";
import "./Logo.css";

export default function Logo({ to = "/" }) {
  return (
    <Link to={to} className="logo" aria-label="MaJit home">
      <span>maj</span>
      <span className="logo-dot-i">i</span>
      <span>t</span>
    </Link>
  );
}
