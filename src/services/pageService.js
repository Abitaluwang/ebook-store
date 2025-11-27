import api from "../api/axiosInstance";

export const getBookPages = (bookId) =>
  api.get(`/api/book-pages/${bookId}`);

export const updateBookPage = (pageId, data) =>
  api.put(`/api/book-pages/${pageId}`, data);
