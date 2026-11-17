import express from "express";
import {
  registerUserController,
  loginUserController,
  refreshTokenController,
  logoutUserController,
  logoutAllController,
  verifyTokenController,
} from "../controllers/auth.controller.js";
import { validate } from "../middleware/validate.middleware.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { registerSchema, loginSchema } from "../validators/auth.validator.js";

const router = express.Router();

/**
 * Method - POST
 * Work - Register User
 * API - /api/auth/register
 * Status_code - 201
 */
router.post("/register", validate(registerSchema), registerUserController);

/**
 * Method - POST
 * Work - Login User
 * API - /api/auth/login
 * Status_code - 200
 */
router.post("/login", validate(loginSchema), loginUserController);

/**
 * Method - POST
 * Work - Refresh Access Token of User
 * API - /api/auth/refresh
 * Status_code - 200
 */
router.post("/refresh", refreshTokenController);

/**
 * Method - POST
 * Work - Logout User
 * API - /api/auth/logout
 * Status_code - 200
 */
router.post("/logout", authMiddleware, logoutUserController);

/**
 * Method - POST
 * Work - Logout All Sessions of the User
 * API - /api/auth/logout-all
 * Status_code - 200
 */
router.post("/logout-all", authMiddleware, logoutAllController);

/**
 * Method - GET
 * Work - Verify Access Token of User
 * API - /api/auth/verify
 * Status_code - 200
 */
router.get("/verify", authMiddleware, verifyTokenController);

export default router;
