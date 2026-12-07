import {
    createTrackingEventService,
    getLatestTrackingStatusService,
    getTrackingHistoryByShipmentIdService,
    getTrackingHistoryService,
  } from "../services/tracking.service.js";
  
  // ERROR HANDLER HELPER
  const createHttpError = (statusCode, message) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
  };
  
  // CREATE THE TRACKING EVENT
  export const createTrackingEventController = async (req, res, next) => {
    try {
      const trackingEvent = await createTrackingEventService(
        req.body,
        req.user.id
      );
      return res.status(201).json({
        success: true,
        message: "Tracking event created successfully!",
        data: trackingEvent,
      });
    } catch (error) {
      next(createHttpError(error.statusCode || 400, error.message));
    }
  };
  
  // GET THE TRACKING HISTORY BY THE TRACKING NUMBER
  export const getTrackingHistoryController = async (req, res, next) => {
    try {
      const trackingHistory = await getTrackingHistoryService(
        req.params.trackingNumber
      );
      return res.status(200).json({
        success: true,
        message: "Tracking history fetched successfully!",
        total: trackingHistory.length,
        data: trackingHistory,
      });
    } catch (error) {
      next(createHttpError(error.statusCode || 500, error.message));
    }
  };
  
  // GET THE TRACKING HISTORY BY SHIPMENT ID
  export const getTrackingHistoryByShipmentIdController = async (req, res, next) => {
    try {
      const trackingHistory = await getTrackingHistoryByShipmentIdService(
        req.params.shipmentId
      );
      return res.status(200).json({
        success: true,
        message: "Tracking history fetched successfully!",
        total: trackingHistory.length,
        data: trackingHistory,
      });
    } catch (error) {
      next(createHttpError(error.statusCode || 500, error.message));
    }
  };
  
  // GET THE LATEST TRACKING STATUS
  export const getLatestTrackingStatusController = async (req, res, next) => {
    try {
      const trackingStatus = await getLatestTrackingStatusService(
        req.params.trackingNumber
      );
      return res.status(200).json({
        success: true,
        message: "Latest tracking status fetched successfully!",
        data: trackingStatus,
      });
    } catch (error) {
      next(createHttpError(error.statusCode || 500, error.message));
    }
  };
  