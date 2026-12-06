import {
  createTrackingEvent,
  findTrackingHistoryByTrackingNumber,
  findTrackingHistoryByShipmentId,
  findLatestTrackingEvent,
} from "../repositories/tracking.repository.js";

const createHttpError = (statusCode, message) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// ALLOWED SHIPMENT STATUS TRANSITIONS
const allowedTransitions = {
  CREATED: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["PICKED_UP", "CANCELLED"],
  PICKED_UP: ["IN_TRANSIT", "DELIVERY_FAILED", "RETURNED"],
  IN_TRANSIT: [
    "ARRIVED_AT_WAREHOUSE",
    "OUT_FOR_DELIVERY",
    "DELIVERY_FAILED",
    "RETURNED",
  ],
  ARRIVED_AT_WAREHOUSE: ["IN_TRANSIT", "OUT_FOR_DELIVERY", "RETURNED"],
  OUT_FOR_DELIVERY: ["DELIVERED", "DELIVERY_FAILED"], // Fixed "DELIVERY" -> "DELIVERED"
  DELIVERY_FAILED: ["OUT_FOR_DELIVERY", "RETURNED"],
  DELIVERED: [],
  CANCELLED: [],
  RETURNED: [],
};

// CREATE THE TRACKING EVENT
export const createTrackingEventService = async (trackingData, updatedBy) => {
  const { tracking_number, status } = trackingData;

  // FIND THE LATEST TRACKING EVENT
  const latestEvent = await findLatestTrackingEvent(tracking_number);

  // VALIDATE THE FIRST TRACKING EVENT
  if (!latestEvent) {
    if (status !== "CREATED") {
      throw createHttpError(
        400,
        "The first tracking event must have the CREATED status!" // Fixed typo "trackig"
      );
    }
  } else {
    // VALIDATE SUBSEQUENT TRANSITIONS
    const allowedStatuses = allowedTransitions[latestEvent.status] || [];

    if (!allowedStatuses.includes(status)) {
      throw createHttpError(
        400,
        `Invalid shipment transition from ${latestEvent.status} to ${status}!`
      );
    }
  }

  const trackingEvent = await createTrackingEvent({
    ...trackingData,
    updated_by: updatedBy,
  });

  return trackingEvent;
};

// GET THE TRACKING HISTORY BY THE TRACKING NUMBER
export const getTrackingHistoryService = async (trackingNumber) => {
  const trackingHistory = await findTrackingHistoryByTrackingNumber(
    trackingNumber
  );

  if (!trackingHistory || trackingHistory.length === 0) {
    throw createHttpError(404, "Tracking history not found!");
  }
  return trackingHistory;
};

// GET TRACKING HISTORY BY SHIPMENT ID
export const getTrackingHistoryByShipmentIdService = async (shipmentId) => {
  const trackingHistory = await findTrackingHistoryByShipmentId(shipmentId);

  if (!trackingHistory || trackingHistory.length === 0) {
    throw createHttpError(404, "Tracking history not found!");
  }
  return trackingHistory;
};

// GET THE LATEST TRACKING STATUS
export const getLatestTrackingStatusService = async (trackingNumber) => {
  const latestEvent = await findLatestTrackingEvent(trackingNumber);

  if (!latestEvent) {
    throw createHttpError(404, "Tracking information not found!");
  }
  return latestEvent;
};
