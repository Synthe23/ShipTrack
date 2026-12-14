import axios from "axios";

// API INSTANCES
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

// TOKEN REFRESH STATE
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else {
      promise.resolve(token);
    }
  });

  failedQueue = [];
};

// REFRESH ACCESS TOKEN
const refreshTokenRequest = async () => {
  const refreshToken = localStorage.getItem("refreshToken");

  if (!refreshToken) {
    throw new Error("Refresh token not found!");
  }

  const response = await authApi.post("/refresh", {
    refreshToken,
  });

  const data = response.data.data;

  const newAccessToken = data.accessToken;
  const newRefreshToken = data.refreshToken;

  if (!newAccessToken) {
    throw new Error("New access token not received!");
  }

  localStorage.setItem("accessToken", newAccessToken);

  // Refresh token rotation
  if (newRefreshToken) {
    localStorage.setItem("refreshToken", newRefreshToken);
  }

  return newAccessToken;
};

// ATTACH ACCESS TOKEN
const protectedApis = [userApi, shipmentApi, trackingApi];

protectedApis.forEach((api) => {
  api.interceptors.request.use((config) => {
    const token = localStorage.getItem("accessToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });
});

// HANDLE EXPIRED ACCESS TOKEN
protectedApis.forEach((api) => {
  api.interceptors.response.use(
    (response) => response,

    async (error) => {
      const originalRequest = error.config;
      if (
        error.response?.status !== 401 ||
        !originalRequest ||
        originalRequest._retry
      ) {
        return Promise.reject(error);
      }
      originalRequest._retry = true;
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return api(originalRequest);
        });
      }
      isRefreshing = true;
      try {
        const newAccessToken = await refreshTokenRequest();
        processQueue(null, newAccessToken);
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        window.dispatchEvent(new Event("auth:session-expired"));
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }
  );
});
