import axios from "axios";

// ✅ 1. Create axios instance with base settings
const api = axios.create({
  baseURL: "http://localhost:5000", // change based on backend
  timeout: 10000, // prevents forever-waiting requests
});

// ✅ 2. Default headers
api.defaults.headers.common["Content-Type"] = "application/json";

// ✅ 3. Request interceptor — attach JWT automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // or Redux store
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ 4. Response interceptor — global error handling
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // No response — server offline or network issue
    if (!error.response) {
      console.error("Network/Server error — please check connection");
      return Promise.reject(error);
    }

    // Unauthorized (token invalid or expired)
    if (error.response.status === 401) {
      console.warn("Unauthorized — redirect to login");
      // optional:
      // localStorage.removeItem("token");
      // window.location.href = "/login";
    }

    // Forbidden — user not allowed
    if (error.response.status === 403) {
      console.warn("Access denied");
    }

    // Server errors
    if (error.response.status >= 500) {
      console.error("Server error — try again later");
    }

    return Promise.reject(error);
  }
);

// ✅ 5. Retry logic — retry once if network timeout or failure
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;

    if (!originalRequest._retry && error.code === "ECONNABORTED") {
      originalRequest._retry = true;
      return api(originalRequest);
    }

    return Promise.reject(error);
  }
);

export default api;
