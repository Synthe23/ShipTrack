import {
  createShipment,
  findShipmentById,
  updateShipmentById,
  deleteShipmentById,
  findAllShipmentsBySenderId,
} from "../repositories/shipment.repository.js";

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
    throw new Error(404, "Shipment with the ID not found!");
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
    throw new Error(404, "Shipment with the provided ID not found!");
  }

  if (existingShipment.status !== "CREATED") {
    throw new Error(400, "Can't update the shipment after confirmation!");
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
    throw new Error(404, "Can't find the shipment with the given ID!");
  }
  if (existingShipment.status !== "CREATED") {
    throw new Error(400, "Can't update the shipment if not in created status!");
  }

  const deletedShipment = await deleteShipmentById(shipmentId, senderId);
  return deletedShipment;
};
