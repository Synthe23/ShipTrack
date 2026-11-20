import express from "express";
import {
  createUserProfileController,
  getProfileController,
  updateUserProfileController,
  deleteUserProfileController,
} from "../controllers/user.controller.js";

import {} from "../middleware/auth.middleware.js";

const router = express.Router();

/**
 * Method - POST
 * Work - Create User Profile
 * API - /api/user/create-Profile
 * Status_code - 201
 */
