import express from "express";

import {
  createTrackingEventController,
  getTrackingHistoryController,
  getTrackingHistoryByShipmentIdController,
  getLatestTrackingStatusController,
} from "../controllers/tracking.controller.js";

import { authMiddleware } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { createTrackingEventSchema } from "../validators/tracking.validator.js";

const router = express.Router();

// ROLE BASED AUTHENTICATION
const allowedRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to preform this action!",
      });
    }
    next();
  };
};

// ALLROUTES RRQUIRE THE AUTH MIDDLWARE
router.use(authMiddleware);

/**
 * Method - POST
 * Work -  Create the tracking event
 * API - /api/tracking/events
 * Status_code - 201
 * Context - Only ADMIN and the DELIVERY_PERSONNEL would be able to create the tracking event
 */
router.post(
  "/event",
  allowedRoles("ADMIN", "DELIVERY_PERSONNEL"),
  validate(createTrackingEventSchema),
  createTrackingEventController
);

/**
 * Method - GET
 * Work - Tracking history with shipment ID
 * API - /api/tracking/:shipmentId
 * Status_code - 200
 */
router.get("/shipment/:shipmentId", getTrackingHistoryByShipmentIdController);

/**
 * Method - GET
 * Work - latest tracking status
 * API - /:trackingNumber/latest/
 * Status_code - 200
 */
router.get("/:trackingNumber/latest", getLatestTrackingStatusController);

/**
 * Method - GET
 * Work - GET complete tracking history
 * API - /api/tracking/:trackingNumber
 * Status_code - 200
 */
router.get("/:trackingNumber", getTrackingHistoryController);

export default router;
