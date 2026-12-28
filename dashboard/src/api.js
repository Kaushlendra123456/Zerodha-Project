import axios from "axios";
import { API_URL, getToken, logoutToFrontend } from "./auth";

const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response && err.response.status === 401) {
      logoutToFrontend();
    }
    return Promise.reject(err);
  }
);

export default api;