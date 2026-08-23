import { useCallback, useEffect, useState } from "react";
import {
  fetchAgeDistribution,
  fetchCityDistribution,
  fetchInterestDistribution,
  fetchMatchStats,
  fetchNetworkGraph,
  fetchUserStats,
  withRetry,
} from "../services/api";

export function useAnalytics() {
  const [data, setData] = useState({
    userStats: null,
    matchStats: null,
    interests: [],
    cities: [],
    ages: [],
    network: null,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    Promise.all([
      withRetry(fetchUserStats),
      withRetry(fetchMatchStats),
      withRetry(() => fetchInterestDistribution(8)),
      withRetry(fetchCityDistribution),
      withRetry(() => fetchAgeDistribution(5)),
      withRetry(() => fetchNetworkGraph(0.6, 150)),
    ])
      .then(([userStats, matchStats, interests, cities, ages, network]) => {
        if (!cancelled) setData({ userStats, matchStats, interests, cities, ages, network });
      })
      .catch((err) => !cancelled && setError(err))
      .finally(() => !cancelled && setLoading(false));

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const cancel = load();
    return cancel;
  }, [load]);

  return { ...data, loading, error, reload: load };
}
