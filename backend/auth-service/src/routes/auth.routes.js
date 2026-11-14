import express from "express";
import {
  registerUserController,
  loginUserController,
} from "../controllers/auth.controller.js";
import { validate } from "../middleware/auth.middleware.js";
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

export default router;
