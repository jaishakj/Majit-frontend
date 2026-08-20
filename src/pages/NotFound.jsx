import { Link } from "react-router-dom";
import Background from "../components/layout/Background/Background";

export default function NotFound() {
  return (
    <div className="page">
      <Background />
      <div className="container center-state" style={{ minHeight: "60vh" }}>
        <h1>Page not found</h1>
        <p>That link doesn't lead anywhere in MaJit.</p>
        <Link to="/" className="btn-primary">
          Back home
        </Link>
      </div>
    </div>
  );
}
