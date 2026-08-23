import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
});

/**
 * Normalizes every failure into a consistent shape so hooks/components
 * never have to poke at axios internals: { message, status, detail }.
 * `status: 0` means the request never reached the server (network/CORS/
 * timeout) — callers use that to distinguish "server said no" from
 * "couldn't ask the server at all", which matters for honest empty states.
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status ?? 0;
    const detail = error.response?.data?.detail;
    const message =
      (typeof detail === "string" && detail) ||
      detail?.message ||
      error.message ||
      "Something went wrong talking to the server.";
    return Promise.reject({ message, status, detail, raw: error });
  }
);

/**
 * Retries idempotent GET-style calls on network failure or 5xx, with a
 * short backoff. Never retries 4xx — those won't succeed on retry and
 * retrying a 409 (duplicate import) or 422 (validation) would be actively
 * misleading.
 */
export async function withRetry(fn, { retries = 2, delayMs = 500 } = {}) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      const status = err?.status ?? 0;
      const retryable = status === 0 || status >= 500;
      if (!retryable || attempt === retries) throw err;
      await new Promise((r) => setTimeout(r, delayMs * (attempt + 1)));
    }
  }
  throw lastError;
}

// ---- Users ----
export const fetchUsers = (params = {}) => api.get("/api/users", { params }).then((r) => r.data);

/** Returns { items, total, limit, offset } — server-side filtered, sorted, paginated. */
export const searchUsers = (params = {}) => api.get("/api/users/search", { params }).then((r) => r.data);

export const countUsers = (params = {}) => api.get("/api/users/count", { params }).then((r) => r.data.total);

export const fetchUser = (userId) => api.get(`/api/users/${userId}`).then((r) => r.data);

// ---- Recommendations ----
export const fetchRecommendations = (userId, limit = 20) =>
  api.get(`/api/recommendations/${userId}`, { params: { limit } }).then((r) => r.data);

export const fetchRecommendationExplanations = (userId, limit = 20) =>
  api.get(`/api/recommendations/explanations/${userId}`, { params: { limit } }).then((r) => r.data);

// ---- Matches ----
export const calculateMatches = (userId) =>
  api.post("/api/matches/calculate", userId ? { user_id: userId } : {}).then((r) => r.data);

export const fetchMatchesForUser = (userId) => api.get(`/api/matches/${userId}`).then((r) => r.data);

export const fetchTopMatches = (limit = 50) =>
  api.get("/api/matches/top", { params: { limit } }).then((r) => r.data);

// ---- Analytics ----
export const fetchUserStats = () => api.get("/api/analytics/users").then((r) => r.data);

export const fetchMatchStats = () => api.get("/api/analytics/matches").then((r) => r.data);

export const fetchInterestDistribution = (topN = 8) =>
  api.get("/api/analytics/interests", { params: { top_n: topN } }).then((r) => r.data);

export const fetchCityDistribution = () => api.get("/api/analytics/cities").then((r) => r.data);

export const fetchAgeDistribution = (bucketSize = 5) =>
  api.get("/api/analytics/ages", { params: { bucket_size: bucketSize } }).then((r) => r.data);

export const fetchNetworkGraph = (minScore = 0.6, limit = 200) =>
  api.get("/api/analytics/network", { params: { min_score: minScore, limit } }).then((r) => r.data);

// ---- Import (public, insert-only) ----
export const importCsv = (file) => {
  const form = new FormData();
  form.append("file", file);
  return api.post("/api/import", form, { headers: { "Content-Type": "multipart/form-data" } }).then((r) => r.data);
};

// ---- Admin ----
export const adminListUsers = (params = {}) => api.get("/api/admin/users", { params }).then((r) => r.data);

export const adminUpdateUser = (userId, payload) =>
  api.put(`/api/admin/users/${userId}`, payload).then((r) => r.data);

export const adminDeleteUser = (userId) => api.delete(`/api/admin/users/${userId}`).then((r) => r.data);

export const adminImportCsv = (file) => {
  const form = new FormData();
  form.append("file", file);
  return api.post("/api/admin/import", form, { headers: { "Content-Type": "multipart/form-data" } }).then((r) => r.data);
};

export const fetchImportHistory = (limit = 20) =>
  api.get("/api/admin/import/history", { params: { limit } }).then((r) => r.data);

export default api;
