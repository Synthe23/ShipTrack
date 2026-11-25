import {
  createShipment,
  findShipmentById,
  updateShipmentById,
  deleteShipmentById,
  findAllShipmentsBySenderId,
} from "../repositories/shipment.repository.js";

// Helper function to create custom HTTP errors
const createHttpError = (statusCode, message) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// GENERATE RANDOM TRACKING NUMBER
const generateRandomTrackingNumber = () => {
  const randomPart = Math.random().toString(36).substring(2, 10).toUpperCase();
  return `SHP${Date.now()}${randomPart}`;
};

// CREATE SHIPMENT
export const createShipmentService = async (senderId, shipmentData) => {
  const trackingNumber = generateRandomTrackingNumber();

  const shipment = await createShipment({
    ...shipmentData,
    sender_id: senderId,
    tracking_number: trackingNumber,
  });

  return shipment;
};

// GET SHIPMENT BY ID
export const getShipmentByIdService = async (shipmentId, senderId) => {
  const shipment = await findShipmentById(shipmentId, senderId);
  if (!shipment) {
    throw createHttpError(404, "Shipment with the provided ID was not found!");
  }
  return shipment;
};

// GET ALL CUSTOMER'S SHIPMENTS
export const getAllShipmentsService = async (senderId) => {
  const shipments = await findAllShipmentsBySenderId(senderId);
  return shipments;
};

// UPDATE SHIPMENTS
export const updateShipmentService = async (
  shipmentId,
  senderId,
  shipmentData
) => {
  const existingShipment = await findShipmentById(shipmentId, senderId);
  if (!existingShipment) {
    throw createHttpError(404, "Shipment with the provided ID was not found!");
  }

  if (existingShipment.status !== "CREATED") {
    throw createHttpError(
      400,
      "Cannot update the shipment after confirmation!"
    );
  }

  const updatedShipment = await updateShipmentById(
    shipmentId,
    senderId,
    shipmentData
  );
  return updatedShipment;
};

// DELETE SHIPMENTS
export const deleteShipmentsService = async (shipmentId, senderId) => {
  const existingShipment = await findShipmentById(shipmentId, senderId);
  if (!existingShipment) {
    throw createHttpError(404, "Shipment with the provided ID was not found!");
  }

  if (existingShipment.status !== "CREATED") {
    throw createHttpError(
      400,
      "Cannot delete the shipment if it is not in CREATED status!"
    );
  }

  const deletedShipment = await deleteShipmentById(shipmentId, senderId);
  return deletedShipment;
};
