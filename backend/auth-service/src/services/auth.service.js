import bcrypt from "bcrypt";
import crypto from "node:crypto";

import {
  createUser,
  findUserByEmail,
  createRefreshToken,
} from "../repositories/auth.repository.js";

import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/generateToken.js";


// HASH THE REFRESH TOKEN
const hashRefreshToken = (token) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};

// SAVE THE REFRESH TOKEN
const saveRefreshToken = async (userId, refreshToken) => {
  const tokenHash = hashRefreshToken(refreshToken);

  const decoded = await import("jsonwebtoken").then(({ default: jwt }) =>
    jwt.decode(refreshToken)
  );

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

    const accessToken = generateAccessToken(user);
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

  const accessToken = generateAccessToken(user);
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
