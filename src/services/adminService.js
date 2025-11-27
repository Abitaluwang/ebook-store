import api from "../api/axiosInstance";

export const getAdminDashboard = () =>
  api.get("/api/admin/dashboard");

export const getAllUsers = () =>
  api.get("/api/admin/users");

export const deleteUser = (id) =>
  api.delete(`/api/admin/users/${id}`);
