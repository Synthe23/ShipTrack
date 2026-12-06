import {
  createTrackingEvent,
  findTrackingHistoryByTrackingNumber,
  findTrackingHistoryByShipmentId,
  findLatestTrackingEvent,
} from "../repositories/tracking.repository.js";

// ALLOWED SHIPMENT STATUS CONFIRMATION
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
  OUT_FOR_DELIVERY: ["DELIVERY", "DELIVERY_FAILED"],
  DELIVERY_FAILED: ["OUT_FOR_DELIVERY", "RETURNED"],
  DELIVERED: [],
  CANCELLED: [],
  RETURNED: [],
};

// CREATE THE TRACKING EVENT
export const createTrackingEvent = async (trackingData, updatedBy) => {
  const { shipment_id, tracking_number, status } = trackingData;

  // FIND THE LATEST TRACKING EVENT
  const latestEvent = await findLatestTrackingEvent(tracking_number);

  // VALIDATE THE FIRST TRACKING EVENT
  if (!latestEvent && status != "CREATED") {
    throw new Error(
      400,
      "The first trackig event must have the CREATED status!"
    );
  }

  const allowedStatuses = allowedTransitions[latestEvent.status];

  if (!allowedStatuses.includes(status)) {
    throw new Error(400, "Invalid shipment transition!");
  }

  const trackingEvent = await createTrackingEvent({
    ...trackingData,
    updated_by: updatedBy,
  });
  return trackingEvent;
};
