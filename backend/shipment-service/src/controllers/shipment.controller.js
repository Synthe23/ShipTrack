import {
  createShipmentService,
  getShipmentByIdService,
  getAllShipmentsService,
  updateShipmentService,
  deleteShipmentsService,
} from "../services/shipment.service.js";

// CREATE SHIPMENT
export const createShipmentController = async (req, res) => {
  try {
    const shipment = await createShipmentService(req.user.id, req.body);

    return res.status(201).json({
      success: true,
      message: "Shipment created successfully!",
      status: 201,
      data: shipment,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET SHIPMENT BY ID
export const getShipmentByIdController = async (req, res) => {
  try {
    const shipment = await getShipmentByIdService(
      req.params.shipmentId,
      req.user.id
    );

    return res.status(200).json({
      success: true,
      message: "Shipment found successfully!",
      status: 200,
      data: shipment,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL SHIPMENTS
export const getAllShipmentsController = async (req, res) => {
  try {
    const result = await getAllShipmentsService(req.user.id);

    return res.status(200).json({
      success: true,
      message: "All shipments fetched successfully!",
      status: 200,
      data: result,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE SHIPMENT
export const updateShipmentController = async (req, res) => {
  try {
    const result = await updateShipmentService(
      req.params.shipmentId,
      req.user.id,
      req.body
    );

    return res.status(200).json({
      success: true,
      message: "Shipment updated successfully!",
      status: 200,
      data: result,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE SHIPMENT
export const deleteShipmentController = async (req, res) => {
  try {
    const result = await deleteShipmentsService(
      req.params.shipmentId,
      req.user.id
    );

    return res.status(200).json({
      success: true,
      message: "Shipment deleted successfully!",
      status: 200,
      data: result,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message,
    });
  }
};
