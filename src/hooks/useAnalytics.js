import { useEffect, useState } from "react";
import {
  fetchAgeDistribution,
  fetchCityDistribution,
  fetchInterestDistribution,
  fetchMatchStats,
  fetchNetworkGraph,
  fetchUserStats,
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

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    Promise.all([
      fetchUserStats(),
      fetchMatchStats(),
      fetchInterestDistribution(6),
      fetchCityDistribution(),
      fetchAgeDistribution(5),
      fetchNetworkGraph(0.6, 150),
    ])
      .then(([userStats, matchStats, interests, cities, ages, network]) => {
        if (cancelled) return;
        setData({ userStats, matchStats, interests, cities, ages, network });
      })
      .catch((err) => !cancelled && setError(err))
      .finally(() => !cancelled && setLoading(false));

    return () => {
      cancelled = true;
    };
  }, []);

  return { ...data, loading, error };
}
