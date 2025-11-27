// Converts backend axios error → readable UI message
export const extractErrorMessage = (error) => {
  if (!error.response) return "Network error — try again";

  return (
    error.response.data?.message ||
    `Error ${error.response.status} — something went wrong`
  );
};
