import Tracking from "../models/tracking.model.js";

// CREATE A TRACKING EVENT
export const createTrackingEvent = async (trackingData) => {
  const trackingEvent = await Tracking.create(trackingData);
  return trackingEvent;
};

// FIND THE TRACKING EVENT BY THE TRACKING NUMBER
export const findTrackingHistoryByTrackingNumber = async (trackingNumber) => {
  const trackingHistory = await Tracking.find({
    tracking_number: trackingNumber,
  })
    .sort({ event_time: -1 })
    .lean();

  return trackingHistory;
};

// FIND THE TRACKING HISTORY BY SHIPMENT ID
export const findTrackingHistoryByShipmentId = async (shipmentId) => {
  const trackingHistory = await Tracking.find({
    shipment_id: shipmentId,
  })
    .sort({ event_time: -1 })
    .lean();

  return trackingHistory;
};

// FIND THE LATEST TRACKING EVENT
export const findLatestTrackingEvent = async (trackingNumber) => {
  const latestTrackingEvent = await Tracking.findOne({
    tracking_number: trackingNumber,
  })
    .sort({ event_time: -1 })
    .lean();

  return latestTrackingEvent;
};
