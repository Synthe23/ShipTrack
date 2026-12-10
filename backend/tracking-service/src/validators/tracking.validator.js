import { z } from "zod";

const locationSchema = z
  .object({
    address: z.string().trim().max(200).optional(),
    city: z.string().trim().max(200).optional(),
    state: z.string().trim().max(200).optional(),
    country: z.string().trim().max(200).optional(),
    postal_code: z.string().trim().max(20).optional(),
  })
  .strict();

// CREATE TRACKING EVENT VALIDATION
export const createTrackingEventSchema = z
  .object({
    shipment_id: z.string().uuid("Invalid shipment ID!"),

    tracking_number: z
      .string()
      .trim()
      .min(5, "Tracking number is required")
      .max(30, "Tracking number cannot exceed 30 chars!"),
    status: z.enum([
      "CREATED",
      "CONFIRMED",
      "PICKED_UP",
      "IN_TRANSIT",
      "ARRIVED_AT_WAREHOUSE",
      "OUT_FOR_DELIVERY",
      "DELIVERED",
      "CANCELLED",
      "DELIVERY_FAILED",
      "RETURNED",
    ]),
    location: locationSchema.optional(),
    description: z
      .string()
      .trim()
      .max(450, "Description must be under 450 characters!")
      .optional(),
    event_time: z.coerce.date().optional(),
  })
  .strict();
