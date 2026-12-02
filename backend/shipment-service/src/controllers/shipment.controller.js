import { findShipmentById } from "../repositories/shipment.repository.js";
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
      message: "Shipment creation succesfull!",
      status: statusCode,
      data: shipment,
    });
  } catch (error) {
    return res.status(error.statuscode).json({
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
      message: "Shipment found succesfull!",
      status: statusCode,
      data: shipment,
    });
  } catch (error) {
    return res.status(error.statuscode).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL THE SHIPMENTS
export const getAllShipmentsController = async (req, res) => {
  try {
    const result = await getAllShipmentsService(req.user.id);

    return res.status(200).json({
      success: true,
      message: "All shipments fetched succesfully!",
      status: statusCode,
      data: result,
    });
  } catch (error) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE SHIPMENT WITH NEW DATA
export const updateShipmentController = async (req, res) => {
  try {
    const result = await updateShipmentService(
      req.params.shipmentId,
      req.user.id,
      req.body
    );

    return res.status(201).json({
      success: true,
      message: "Shipment data changed succesfully!",
      status: statusCode,
      data: result,
    });
  } catch (error) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteShipmentController = async (req, res) => {
  try {
    const result = await deleteShipmentsService(
      req.params,
      shipmentId,
      req.user.id
    );

    return res.status(200).json({
      success: true,
      message: "Shipments deleted succesfully!",
      status: statusCode,
      data: result,
    });
  } catch (error) {}
};
