import { useCallback, useEffect, useState } from "react";
import { adminDeleteUser, adminListUsers, adminUpdateUser, withRetry } from "../services/api";

export function useAdminUsers(filters = {}) {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const filtersKey = JSON.stringify(filters);

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    return withRetry(() => adminListUsers(filters))
      .then((data) => {
        setItems(data.items);
        setTotal(data.total);
      })
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtersKey]);

  useEffect(() => {
    load();
  }, [load]);

  const updateUser = useCallback(
    async (userId, payload) => {
      const updated = await adminUpdateUser(userId, payload);
      setItems((prev) => prev.map((u) => (u.id === userId ? { ...u, ...updated } : u)));
      return updated;
    },
    []
  );

  const deleteUser = useCallback(async (userId) => {
    await adminDeleteUser(userId);
    setItems((prev) => prev.filter((u) => u.id !== userId));
    setTotal((prev) => Math.max(0, prev - 1));
  }, []);

  return { items, total, loading, error, reload: load, updateUser, deleteUser };
}
