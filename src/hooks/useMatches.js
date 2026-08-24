import { useCallback, useEffect, useState } from "react";
import {
  calculateMatches,
  fetchRecommendationExplanations,
  fetchRecommendations,
  withRetry,
} from "../services/api";

/**
 * Persists compatibility scores to the Match table for Analytics (network
 * graph, match stats) to read later. Recommendations themselves compute
 * live and never read from this table, so this call must never block the
 * user-facing render — fired and forgotten, errors swallowed. A user
 * with a large candidate pool doing hundreds of individual writes here
 * is exactly what made Discover hang for a minute-plus before this fix.
 */
function persistMatchesInBackground(userId) {
  calculateMatches(userId).catch(() => {
    /* best-effort only — recommendations don't depend on this succeeding */
  });
}

/**
 * Fetches the ranked candidate list once, merging the public recommendation
 * order with the score breakdown from the explanations endpoint (candidate
 * name/age/city + compatibility score + factor breakdown + reasons, all in
 * one array). Filtering, sorting, and paging through this list happens
 * client-side in Discover — the backend's recommendation engine only
 * supports `limit`, not offset/filter/sort, so `requestLimit` pulls a
 * generous page once rather than claiming true server pagination here.
 */
export function useRankedCandidates(userId, requestLimit = 200) {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    setError(null);
    try {
      const [profiles, explanations] = await Promise.all([
        withRetry(() => fetchRecommendations(userId, requestLimit)),
        withRetry(() => fetchRecommendationExplanations(userId, requestLimit)),
      ]);

      const safeProfiles = Array.isArray(profiles) ? profiles : [];
      const safeExplanations = Array.isArray(explanations) ? explanations : [];

      const scoreById = new Map(safeExplanations.map((e) => [e.candidate_user_id, e]));
      const merged = safeProfiles.map((profile) => {
        const explanation = scoreById.get(profile.id);
        return {
          ...profile,
          compatibilityScore: explanation?.compatibility_score ?? null,
          componentScores: explanation?.component_scores ?? null,
          reasons: explanation?.reasons ?? [],
        };
      });

      setCandidates(merged);
      persistMatchesInBackground(userId);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [userId, requestLimit]);

  useEffect(() => {
    load();
  }, [load]);

  return { candidates, loading, error, reload: load };
}

/** Single-candidate score breakdown — used on the Match reveal page. */
export function useCandidateExplanation(userId, candidateId, requestLimit = 300) {
  const [explanation, setExplanation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    if (!userId || !candidateId) return;
    setLoading(true);
    setError(null);
    try {
      const explanations = await withRetry(() => fetchRecommendationExplanations(userId, requestLimit));
      const safeExplanations = Array.isArray(explanations) ? explanations : [];
      const match = safeExplanations.find((e) => e.candidate_user_id === candidateId);
      setExplanation(match ?? null);
      persistMatchesInBackground(userId);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [userId, candidateId, requestLimit]);

  useEffect(() => {
    load();
  }, [load]);

  return { explanation, loading, error, reload: load };
}
