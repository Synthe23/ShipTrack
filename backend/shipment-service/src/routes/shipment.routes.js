import express from "express";
import { Router } from "express";
import {
  createShipmentController,
  getShipmentByIdController,
  getAllShipmentsController,
  updateShipmentController,
  deleteShipmentController,
} from "../controllers/shipment.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import {
  createShipmentSchema,
  updateShipmentSchema,
} from "../validators/shipment.validator.js";

const router = express.Router();
router.use(authMiddleware);

/**
 * Method - POST
 * Work - Create shipment
 * API - /api/shipment/
 * Status_code - 201
 */
router.post(
  "/",
  validate(createShipmentSchema),
  createShipmentController
);

/**
 * Method - GET
 * Work - Get shipment by ID
 * API - /api/shipment/
 * Status_code - 200
 */
router.get("/:shipmentId", getShipmentByIdController);

/**
 * Method - GET
 * Work - GET all shipments
 * API - /api/shipment/
 * Status_code - 200
 */
router.get("/", getAllShipmentsController);

/**
 * Method - PATCH
 * Work - Update a shipment
 * API - /api/shipment/
 * Status_code - 200
 */
router.patch(
  "/:shipmentId",
  validate(updateShipmentSchema),
  updateShipmentController
);

/**
 * Method - GET
 * Work -  all shipments
 * API - /api/shipment/
 * Status_code - 200
 */
router.delete("/:shipmentId", deleteShipmentController);

export default router;