import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://esmo-2025.org", // Your base URL
  timeout: 10000,
});

// Automatically add token if exists
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosClient;
