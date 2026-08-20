import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
});

// ---- Users ----
export const fetchUsers = (params = {}) => api.get("/api/users", { params }).then((r) => r.data);

export const searchUsers = (params = {}) => api.get("/api/users/search", { params }).then((r) => r.data);

export const fetchUser = (userId) => api.get(`/api/users/${userId}`).then((r) => r.data);

// ---- Recommendations ----
export const fetchRecommendations = (userId, limit = 20) =>
  api.get(`/api/recommendations/${userId}`, { params: { limit } }).then((r) => r.data);

// ---- Matches ----
export const calculateMatches = (userId) =>
  api.post("/api/matches/calculate", userId ? { user_id: userId } : {}).then((r) => r.data);

export const fetchMatchesForUser = (userId) => api.get(`/api/matches/${userId}`).then((r) => r.data);

export const fetchTopMatches = (limit = 50) =>
  api.get("/api/matches/top", { params: { limit } }).then((r) => r.data);

// ---- Analytics ----
export const fetchUserStats = () => api.get("/api/analytics/users").then((r) => r.data);

export const fetchMatchStats = () => api.get("/api/analytics/matches").then((r) => r.data);

export const fetchInterestDistribution = (topN = 6) =>
  api.get("/api/analytics/interests", { params: { top_n: topN } }).then((r) => r.data);

export const fetchCityDistribution = () => api.get("/api/analytics/cities").then((r) => r.data);

export const fetchAgeDistribution = (bucketSize = 5) =>
  api.get("/api/analytics/ages", { params: { bucket_size: bucketSize } }).then((r) => r.data);

export const fetchNetworkGraph = (minScore = 0.6, limit = 200) =>
  api.get("/api/analytics/network", { params: { min_score: minScore, limit } }).then((r) => r.data);

// ---- Import ----
export const importCsv = (file) => {
  const form = new FormData();
  form.append("file", file);
  return api.post("/api/import", form, { headers: { "Content-Type": "multipart/form-data" } }).then((r) => r.data);
};

export default api;
