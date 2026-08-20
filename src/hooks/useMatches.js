import { useCallback, useEffect, useState } from "react";
import { calculateMatches, fetchRecommendations } from "../services/api";

export function useRecommendations(userId, limit = 20) {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    setError(null);
    try {
      // Scores are computed lazily — make sure this user's matches exist
      // before asking for a ranked list.
      await calculateMatches(userId);
      const data = await fetchRecommendations(userId, limit);
      setRecommendations(data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [userId, limit]);

  useEffect(() => {
    load();
  }, [load]);

  return { recommendations, loading, error, reload: load };
}
