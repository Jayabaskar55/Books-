import axios from "axios";

// Create an axios instance
const api = axios.create({
  baseURL: "http://localhost:5000/api",
  // Don't set global Content-Type here; let axios set it per request
});

// Attach token automatically if stored in localStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Global error handling (optional)
api.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export default api;
