import express from "express";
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

const shipmentRouter = express.Router();
shipmentRouter.use(authMiddleware);

/**
 * Method - POST
 * Work - Create shipment
 * API - /api/shipment/
 * Status_code - 201
 */
shipmentRouter.post(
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
shipmentRouter.get("/:shipmentId", getShipmentByIdController);

/**
 * Method - GET
 * Work - GET all shipments
 * API - /api/shipment/
 * Status_code - 200
 */
shipmentRouter.get("/", getAllShipmentsController);

/**
 * Method - PATCH
 * Work - Update a shipment
 * API - /api/shipment/
 * Status_code - 200
 */
shipmentRouter.patch(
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
shipmentRouter.delete("/:shipmentId", deleteShipmentController);

export default shipmentRouter;
