import { useCallback, useEffect, useState } from "react";
import { fetchUser, searchUsers } from "../services/api";

export function useUserSearch({ gender, city, interest, limit = 30 } = {}) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const reload = useCallback(() => {
    setLoading(true);
    setError(null);
    searchUsers({ gender, city, interest, limit })
      .then(setUsers)
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [gender, city, interest, limit]);

  useEffect(() => {
    if (!gender) return;
    reload();
  }, [gender, reload]);

  return { users, loading, error, reload };
}

export function useUser(userId) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userId) return;
    setLoading(true);
    setError(null);
    fetchUser(userId)
      .then(setUser)
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [userId]);

  return { user, loading, error };
}
