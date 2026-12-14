import { authApi } from "./api";

// REGISTER USER
export const registerUser = async (userData) => {
  const response = await authApi.post("/register", userData);
  return response.data;
};

// LOGIN USER
export const loginUser = async (credentials) => {
  const response = await authApi.post("/login", credentials);
  return response.data;
};

// REFRESH ACCESS TOKEN
export const refreshAccessToken = async (refreshToken) => {
  const response = await authApi.post("/refresh", {
    refreshToken,
  });
  return response.data;
};

// VERIFY ACCESS TOKEN
export const verifyToken = async () => {
  const token = localStorage.getItem("accessToken");
  const response = await authApi.get("/verify", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

// LOGOUT USER
export const logoutUser = async (refreshToken) => {
  const response = await authApi.post(
    "/logout",
    { refreshToken },
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
    }
  );
  return response.data;
};

// LOGOUT ALL SESSIONS
export const logoutAllUsers = async () => {
  const response = await authApi.post(
    "/logout-all",
    {},
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
    }
  );
  return response.data;
};
