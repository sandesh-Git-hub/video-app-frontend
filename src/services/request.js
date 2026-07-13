import axios from "axios";

const client = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  timeout: 5000,
  withCredentials: true,
});

client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      error.response?.status === 401 &&
      (error.response.data?.message === "Invalid token" ||
        error.response.data?.message === "Authentication required")
    ) {
      window.location.href = "/login";
    } else if (error.code === "ERR_NETWORK") {
      window.location.href = "/error";
    }
    return Promise.reject(error);
  },
);

export default client;
