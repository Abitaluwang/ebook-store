import api from "../api/axiosInstance";

export const getPublicBooks = () => api.get("/books");
export const getAdminDashboard = () => api.get("/api/admin/dashboard");
