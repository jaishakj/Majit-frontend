import { useState } from "react";
import { motion } from "framer-motion";
import Background from "../../components/layout/Background/Background";
import Navbar from "../../components/layout/Navbar/Navbar";
import StatCard from "../../components/cards/StatCard/StatCard";
import InterestChart from "../../components/charts/InterestChart/InterestChart";
import StatisticsChart from "../../components/charts/StatisticsChart/StatisticsChart";
import NetworkGraph from "../../components/charts/NetworkGraph/NetworkGraph";
import RequestState from "../../components/feedback/RequestState/RequestState";
import { SkeletonCardGrid } from "../../components/feedback/Skeleton/Skeleton";
import { useAnalytics } from "../../hooks/useAnalytics";
import "./Analytics.css";

export default function Analytics() {
  const { userStats, matchStats, interests, cities, ages, network, loading, error, reload } = useAnalytics();
  const [distributionTab, setDistributionTab] = useState("interests");

  return (
    <div className="page analytics-page">
      <Background />
      <Navbar />

      <div className="container analytics-inner">
        <header className="analytics-header">
          <span className="eyebrow">✦ Analytics ✦</span>
          <h1>Analytics</h1>
          <p className="text-secondary">A live look at your community — every number here comes straight from the database.</p>
        </header>

        <RequestState
          loading={loading}
          error={error}
          isEmpty={false}
          loadingView={<SkeletonCardGrid count={5} />}
          onRetry={reload}
        >
          <motion.div
            className="analytics-kpi-row"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.06 } } }}
          >
            <Reveal>
              <StatCard icon={<PeopleGlyph />} label="Total users" value={userStats?.total_users ?? 0} />
            </Reveal>
            <Reveal>
              <StatCard
                icon={<GenderGlyph />}
                label="Male / Female"
                value={`${userStats?.male_count ?? 0} / ${userStats?.female_count ?? 0}`}
              />
            </Reveal>
            <Reveal>
              <StatCard icon={<HeartGlyph />} label="Total matches" value={matchStats?.total_matches ?? 0} />
            </Reveal>
            <Reveal>
              <StatCard
                icon={<SparkGlyph />}
                label="Avg. compatibility"
                value={`${Math.round((matchStats?.avg_compatibility ?? 0) * 100)}%`}
              />
            </Reveal>
            <Reveal>
              <StatCard icon={<CityGlyph />} label="Cities" value={userStats?.city_count ?? 0} />
            </Reveal>
          </motion.div>

          <div className="analytics-grid">
            <Reveal className="analytics-panel">
              <div className="analytics-panel-head">
                <div className="analytics-tabs" role="tablist" aria-label="Distribution view">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={distributionTab === "interests"}
                    className={distributionTab === "interests" ? "is-active" : ""}
                    onClick={() => setDistributionTab("interests")}
                  >
                    Interests
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={distributionTab === "cities"}
                    className={distributionTab === "cities" ? "is-active" : ""}
                    onClick={() => setDistributionTab("cities")}
                  >
                    Cities
                  </button>
                </div>
              </div>
              {distributionTab === "interests" ? (
                <InterestChart items={interests.map((i) => ({ label: i.interest, value: toPercent(i.count, interests) }))} />
              ) : (
                <InterestChart items={cities.slice(0, 6).map((c) => ({ label: c.city, value: toPercent(c.count, cities) }))} />
              )}
            </Reveal>

            <Reveal className="analytics-panel">
              <div className="analytics-panel-head">
                <h2>Age distribution</h2>
              </div>
              <StatisticsChart data={ages} />
            </Reveal>

            <Reveal className="analytics-panel analytics-panel--wide">
              <div className="analytics-panel-head">
                <h2>Relationship network</h2>
                <span className="analytics-panel-hint text-secondary">Scroll to zoom, drag to pan</span>
              </div>
              <NetworkGraph graph={network} />
            </Reveal>
          </div>
        </RequestState>
      </div>
    </div>
  );
}

function Reveal({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function toPercent(count, list) {
  const max = Math.max(...list.map((item) => item.count ?? 1), 1);
  return Math.round((count / max) * 100);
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

function GenderGlyph() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="9" cy="15" r="5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M13 11l6-6M14 5h5v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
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
