import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Background from "../../components/layout/Background/Background";
import Navbar from "../../components/layout/Navbar/Navbar";
import ProfileCard from "../../components/cards/ProfileCard/ProfileCard";
import FilterBar from "../../components/controls/FilterBar/FilterBar";
import OnboardingModal from "../../components/onboarding/OnboardingModal/OnboardingModal";
import RequestState from "../../components/feedback/RequestState/RequestState";
import { SkeletonCardGrid } from "../../components/feedback/Skeleton/Skeleton";
import { useRankedCandidates } from "../../hooks/useMatches";
import { useUserCount } from "../../hooks/useUsers";
import { useDebouncedValue } from "../../hooks/useDebouncedValue";
import { useToast } from "../../components/feedback/Toast/Toast";
import useStore from "../../store/useStore";
import "./Discover.css";

const PAGE_SIZE = 12;
const SORT_OPTIONS = [
  { value: "compatibility", label: "Compatibility" },
  { value: "name", label: "Name" },
  { value: "age", label: "Age" },
];

export default function Discover() {
  const navigate = useNavigate();
  const toast = useToast();
  const selfId = useStore((s) => s.selfId);
  const selfProfile = useStore((s) => s.selfProfile);
  const resetIdentity = useStore((s) => s.resetIdentity);

  const [onboardingOpen, setOnboardingOpen] = useState(!selfId);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 300);
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState("compatibility");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const { total: totalProfiles } = useUserCount();
  const { candidates, loading, error, reload } = useRankedCandidates(selfId, 300);

  useEffect(() => {
    setOnboardingOpen(!selfId);
  }, [selfId]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [debouncedSearch, filters, sortBy]);

  const filtered = useMemo(() => {
    let list = candidates;

    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      list = list.filter((c) => c.name.toLowerCase().includes(q) || c.city.toLowerCase().includes(q));
    }
    if (filters.min_age) list = list.filter((c) => c.age >= filters.min_age);
    if (filters.max_age) list = list.filter((c) => c.age <= filters.max_age);
    if (filters.city) list = list.filter((c) => c.city.toLowerCase().includes(filters.city.toLowerCase()));
    if (filters.interest) {
      const q = filters.interest.toLowerCase();
      list = list.filter((c) => (c.interests || []).some((i) => i.toLowerCase().includes(q)));
    }
    if (filters.skill) {
      const q = filters.skill.toLowerCase();
      list = list.filter((c) => (c.skills || []).some((s) => s.toLowerCase().includes(q)));
    }

    const sorted = [...list];
    if (sortBy === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === "age") sorted.sort((a, b) => a.age - b.age);
    else sorted.sort((a, b) => (b.compatibilityScore ?? 0) - (a.compatibilityScore ?? 0));

    return sorted;
  }, [candidates, debouncedSearch, filters, sortBy]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const sentinelRef = useRef(null);
  useEffect(() => {
    if (!sentinelRef.current || !hasMore) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setVisibleCount((c) => c + PAGE_SIZE);
      },
      { rootMargin: "400px" }
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [hasMore]);

  const handleConnect = (candidate) => {
    toast.success(`Sent — heading to your match with ${candidate.name}.`);
    navigate(`/match/${candidate.id}`);
  };

  return (
    <div className="page discover-page">
      <Background />
      <Navbar />

      <OnboardingModal open={onboardingOpen} onClose={() => setOnboardingOpen(false)} dismissible={!!selfId} />

      <div className="container discover-inner">
        <header className="discover-header">
          <div>
            <span className="eyebrow">✦ Discover ✦</span>
            <h1>
              {typeof totalProfiles === "number" ? `${totalProfiles.toLocaleString()} profiles available` : "Discover profiles"}
            </h1>
            {selfProfile && <p className="text-secondary">Browsing matches for {selfProfile.name}</p>}
          </div>
          {selfId && (
            <button type="button" className="btn-ghost" onClick={() => { resetIdentity(); }}>
              Switch profile
            </button>
          )}
        </header>

        {selfId && (
          <>
            <FilterBar
              search={search}
              onSearchChange={setSearch}
              filters={filters}
              onFilterChange={setFilters}
              sortOptions={SORT_OPTIONS}
              sortValue={sortBy}
              onSortChange={setSortBy}
            />

            <RequestState
              loading={loading}
              error={error}
              isEmpty={!loading && !error && filtered.length === 0}
              loadingView={<SkeletonCardGrid count={9} />}
              emptyMessage={
                candidates.length === 0
                  ? "No candidates yet — import more profiles to get recommendations."
                  : "No profiles match your filters. Try widening your search."
              }
              onRetry={reload}
            >
              <motion.div className="discover-grid" layout>
                <AnimatePresence mode="popLayout">
                  {visible.map((c) => (
                    <ProfileCard key={c.id} user={c} onConnect={handleConnect} />
                  ))}
                </AnimatePresence>
              </motion.div>
              {hasMore && <div ref={sentinelRef} className="discover-sentinel" aria-hidden="true" />}
            </RequestState>
          </>
        )}
      </div>
    </div>
  );
}
