import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Home from "../pages/Home/Home";
import Discover from "../pages/Discover/Discover";
import Match from "../pages/Match/Match";
import Profile from "../pages/Profile/Profile";
import NotFound from "../pages/NotFound";
import LoadingHeart from "../components/animations/LoadingHeart/LoadingHeart";
import PageTransition from "../components/layout/PageTransition/PageTransition";

// Both pull in heavier libraries (Recharts + React Flow, and SheetJS)
// that most sessions never touch — split out of the main bundle.
const Analytics = lazy(() => import("../pages/Analytics/Analytics"));
const Admin = lazy(() => import("../pages/Admin/Admin"));

export default function Router() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/discover" element={<PageTransition><Discover /></PageTransition>} />
        <Route path="/match/:candidateId" element={<PageTransition><Match /></PageTransition>} />
        <Route path="/profile/:userId" element={<PageTransition><Profile /></PageTransition>} />
        <Route
          path="/analytics"
          element={
            <PageTransition>
              <Suspense fallback={<LoadingHeart label="Loading analytics" />}>
                <Analytics />
              </Suspense>
            </PageTransition>
          }
        />
        <Route
          path="/admin"
          element={
            <PageTransition>
              <Suspense fallback={<LoadingHeart label="Loading admin" />}>
                <Admin />
              </Suspense>
            </PageTransition>
          }
        />
        <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}
