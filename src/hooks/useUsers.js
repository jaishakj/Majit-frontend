import { useCallback, useEffect, useRef, useState } from "react";
import { countUsers, fetchUser, searchUsers, withRetry } from "../services/api";

const PAGE_SIZE = 20;

/**
 * Server-side paginated, filtered, sorted user search with infinite-scroll
 * accumulation. Every page comes straight from /api/users/search — no
 * client-side slicing — so `total` is always the true filtered count, not
 * just how much has loaded so far.
 */
export function usePaginatedUsers(filters = {}) {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const offsetRef = useRef(0);
  const filtersKey = JSON.stringify(filters);

  const loadPage = useCallback(
    async (offset, { append }) => {
      if (filters === null) return;
      const setBusy = append ? setLoadingMore : setLoading;
      setBusy(true);
      setError(null);
      try {
        const data = await withRetry(() => searchUsers({ ...filters, limit: PAGE_SIZE, offset }));
        // Defensive: tolerate an older/mismatched backend that returns a
        // bare array instead of the {items, total, limit, offset} envelope,
        // so a stale deploy degrades gracefully instead of crashing render.
        const incomingItems = Array.isArray(data?.items) ? data.items : Array.isArray(data) ? data : [];
        const incomingTotal = typeof data?.total === "number" ? data.total : incomingItems.length;

        setItems((prev) => (append ? [...prev, ...incomingItems] : incomingItems));
        setTotal(incomingTotal);
        offsetRef.current = offset + incomingItems.length;
      } catch (err) {
        setError(err);
      } finally {
        setBusy(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filtersKey]
  );

  useEffect(() => {
    if (filters === null) {
      setItems([]);
      setTotal(0);
      return;
    }
    offsetRef.current = 0;
    loadPage(0, { append: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtersKey]);

  const loadMore = useCallback(() => {
    if (loadingMore || loading) return;
    if (offsetRef.current >= total) return;
    loadPage(offsetRef.current, { append: true });
  }, [loadPage, loadingMore, loading, total]);

  const reload = useCallback(() => {
    offsetRef.current = 0;
    loadPage(0, { append: false });
  }, [loadPage]);

  return {
    items,
    total,
    loading,
    loadingMore,
    error,
    hasMore: items.length < total,
    loadMore,
    reload,
  };
}

export function useUserCount(filters = {}) {
  const [total, setTotal] = useState(null);
  const [loading, setLoading] = useState(true);
  const filtersKey = JSON.stringify(filters);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    withRetry(() => countUsers(filters))
      .then((n) => !cancelled && setTotal(n))
      .catch(() => !cancelled && setTotal(null))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtersKey]);

  return { total, loading };
}

export function useUser(userId) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(() => {
    if (!userId) return;
    setLoading(true);
    setError(null);
    withRetry(() => fetchUser(userId))
      .then(setUser)
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [userId]);

  useEffect(() => {
    load();
  }, [load]);

  return { user, loading, error, reload: load };
}
