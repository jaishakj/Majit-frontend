import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home/Home";
import Discover from "../pages/Discover/Discover";
import Match from "../pages/Match/Match";
import Profile from "../pages/Profile/Profile";
import NotFound from "../pages/NotFound";
import LoadingHeart from "../components/animations/LoadingHeart/LoadingHeart";

// Analytics pulls in Recharts + React Flow — both sizeable — so it's the
// one route worth splitting out of the main bundle.
const Analytics = lazy(() => import("../pages/Analytics/Analytics"));

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/discover" element={<Discover />} />
      <Route path="/match/:candidateId" element={<Match />} />
      <Route path="/profile/:userId" element={<Profile />} />
      <Route
        path="/analytics"
        element={
          <Suspense fallback={<LoadingHeart label="Loading analytics" />}>
            <Analytics />
          </Suspense>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
