import axios from "axios";

export const authApi = axios.create({
  baseURL: import.meta.env.VITE_AUTH_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const userApi = axios.create({
  baseURL: import.meta.env.VITE_USER_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const shipmentApi = axios.create({
  baseURL: import.meta.env.VITE_SHIPMENT_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const trackingApi = axios.create({
  baseURL: import.meta.env.VITE_TRACKING_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach Access Token to Protected Requests

const protectedApis = [userApi, shipmentApi, trackingApi];

protectedApis.forEach((api) => {
  api.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem("accessToken");

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );
});
