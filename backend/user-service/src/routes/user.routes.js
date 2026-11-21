import express from "express";
import {
  createUserProfileController,
  getProfileController,
  updateUserProfileController,
  deleteUserProfileController,
  getAllProfilesController
} from "../controllers/user.controller.js";

import { authMiddleware } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

import {
  createProfileSchema,
  updateProfileSchema,
} from "../validators/user.validator.js";

const router = express.Router();

// USE Auth Middleware as it covers all routes
router.use(authMiddleware);

/**
 * Method - POST
 * Work - Create User Profile
 * API - /api/user/profile
 * Status_code - 201
 */
router.post(
  "/profile",
  validate(createProfileSchema),
  createUserProfileController
);

/**
 * Method - GET
 * Work - Get User Profile
 * API - /api/user/profile
 * Status_code - 200
 */
router.get("/profile", getProfileController);

/**
 * Method - PATCH
 * Work - Update User Profile
 * API - /api/user/profile
 * Status_code - 201
 */
router.patch(
  "/profile",
  validate(updateProfileSchema),
  updateUserProfileController
);

/**
 * Method - DELETE
 * Work - DELETE User Profile
 * API - /api/user/profile
 * Status_code - 200
 */
router.delete("/profile", deleteUserProfileController);

/**
 * Method - GET
 * Work - GET all User Profiles
 * API - /api/user/profiles
 * Status_code - 200
 */
router.get("/profiles", getAllProfilesController);

export default router;
