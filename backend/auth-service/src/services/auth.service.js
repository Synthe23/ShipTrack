import bcrypt from "bcrypt";
import crypto from "node:crypto";
import jwt from "jsonwebtoken";

import {
  createUser,
  findUserByEmail,
  createRefreshToken,
  FindRefreshTokenByHash,
  revokeRefreshToken,
  revokeAllRefreshTokens,
  findUserById,
} from "../repositories/auth.repository.js";

import {
  generateAccesToken,
  generateRefreshToken,
} from "../utils/generateToken.js";

// HASH THE REFRESH TOKEN
const hashRefreshToken = (token) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};

// SAVE THE REFRESH TOKEN
const saveRefreshToken = async (userId, refreshToken) => {
  const tokenHash = hashRefreshToken(refreshToken);
  const decoded = jwt.decode(refreshToken);

  await createRefreshToken({
    userId,
    tokenHash,
    expiresAt: new Date(decoded.exp * 1000),
  });
};

// REGISTER USER
export const registerUser = async ({ name, email, password }) => {
  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    const error = new Error("Email is already registered");
    error.statusCode = 409;
    throw error;
  }

  const passwordHash = await bcrypt.hash(password, 12);

  try {
    const user = await createUser({
      name,
      email,
      passwordHash,
    });

    const accessToken = generateAccesToken(user);
    const refreshToken = generateRefreshToken(user);
    await saveRefreshToken(user.id, refreshToken);
    return {
      user,
      accessToken,
      refreshToken,
    };
  } catch (error) {
    if (error.code === "23505") {
      const duplicateError = new Error("Email is already registered");
      duplicateError.statusCode = 409;
      throw duplicateError;
    }

    throw error;
  }
};

// LOGIN USER
export const loginUser = async ({ email, password }) => {
  const user = await findUserByEmail(email);

  if (!user) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  const isPasswordValid = await bcrypt.compare(password, user.password_hash);

  if (!isPasswordValid) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  const accessToken = generateAccesToken(user);
  const refreshToken = generateRefreshToken(user);

  await saveRefreshToken(user.id, refreshToken);

  const safeUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    is_verified: user.is_verified,
  };

  return {
    user: safeUser,
    accessToken,
    refreshToken,
  };
};

// REFRESH ACCESS TOKEN
export const refreshAccessToken = async (refreshToken) => {
  // 1 - Check if refresh token is received
  if (!refreshToken) {
    const error = new Error("Refresh token is required!");
    error.statusCode = 400;
    throw error;
  }

  let decoded;
  // 2 - Verify the refresh token with .env refresh token
  try {
    decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
  } catch {
    const error = new Error("Invalid or expired refresh token");
    error.statusCode = 401;
    throw error;
  }

  // 3 - Hash the received token
  const tokenHash = hashRefreshToken(refreshToken);

  // 4 - Find the hashed token in DB
  const storedToken = await FindRefreshTokenByHash(tokenHash);

  const tokenUserId =
    storedToken?.user?.id || storedToken?.userId || storedToken?.user_id;

  if (!storedToken || tokenUserId !== decoded.id) {
    const error = new Error("Refresh token invalid or expired!");
    error.statusCode = 401;
    throw error;
  }

  // 5 - Find the user with the refresh token
  const user = await findUserById(decoded.id);
  if (!user) {
    const error = new Error("User not found!");
    error.statusCode = 404;
    throw error;
  }

  // 6 - Revoke old refresh token
  await revokeRefreshToken(storedToken.id);

  // 7 - Generate new tokens
  const accessToken = generateAccesToken(user); // Check spelling here
  const newRefreshToken = generateRefreshToken(user);

  await saveRefreshToken(user.id, newRefreshToken);

  return {
    accessToken,
    newRefreshToken,
  };
};

// LOGOUT USER BY REVOKING THE REFRESH TOKEN
export const logoutUser = async (userId, refreshToken) => {
  if (!refreshToken) {
    const error = new Error("Refresh token is required to continue!");
    error.statusCode = 400;
    throw error;
  }
  let decoded;
  try {
    decoded = jwt.decode(refreshToken, process.env.JWT_REFRESH_SECRET);
  } catch {
    const error = new Error("Invalid or expired token!");
    error.statusCode = 401;
    throw error;
  }

  if (decoded.id != userId) {
    const error = new Error("Refresh token different!");
    error.statusCode = 403;
    throw error;
  }

  const tokenHash = hashRefreshToken(refreshToken);
  const storedToken = await FindRefreshTokenByHash(tokenHash);

  if (!storedToken) {
    const error = new Error("Session expired or already logged out!");
    error.statusCode = 401;
    throw error;
  }
  await revokeRefreshToken(storedToken.id);
  return true;
};

// LOGOUT ALL THE USER's SESSIONS
export const logoutAllUserSessions = async (userId) => {
  const revokeSessions = await revokeAllRefreshTokens(userId);

  return {
    revokeSessions,
  };
};
