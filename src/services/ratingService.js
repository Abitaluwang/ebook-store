import api from "../api/axiosInstance";

export const addRating = (bookId, rating) =>
  api.post(`/api/ratings/${bookId}`, { rating });

export const getRatings = (bookId) =>
  api.get(`/api/ratings/${bookId}`);
