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
