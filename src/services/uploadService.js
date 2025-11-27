import api from "../api/axiosInstance";

export const uploadFile = (file) => {
  const formData = new FormData();
  formData.append("file", file);

  return api.post("/api/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
