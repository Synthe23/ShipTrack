import { z } from "zod";

// SHIPMENT VALIDATION
export const createShipmentSchema = z
  .object({
    receiver_name: z
      .string()
      .trim()
      .min(2, "Receiver name must contain at least 2 characters")
      .max(150, "Receiver name cannot exceed 150 characters"),

    receiver_phone: z
      .string()
      .trim()
      .min(7, "Invalid receiver phone number")
      .max(20, "Phone number cannot exceed 20 characters")
      .regex(/^\+?[0-9\s()-]+$/, "Invalid phone number"),

    receiver_email: z
      .string()
      .trim()
      .email("Invalid receiver email")
      .max(255, "Email cannot exceed 255 characters")
      .optional(),

    pickup_address: z.string().trim().min(5, "Pickup address is too short"),

    pickup_city: z.string().trim().min(2, "Pickup city is required").max(100),

    pickup_state: z.string().trim().min(2, "Pickup state is required").max(100),

    pickup_postal_code: z
      .string()
      .trim()
      .min(3, "Invalid pickup postal code")
      .max(20),

    pickup_country: z
      .string()
      .trim()
      .min(2, "Pickup country is required")
      .max(100),

    delivery_address: z.string().trim().min(5, "Delivery address is too short"),

    delivery_city: z
      .string()
      .trim()
      .min(2, "Delivery city is required")
      .max(100),

    delivery_state: z
      .string()
      .trim()
      .min(2, "Delivery state is required")
      .max(100),

    delivery_postal_code: z
      .string()
      .trim()
      .min(3, "Invalid delivery postal code")
      .max(20),

    delivery_country: z
      .string()
      .trim()
      .min(2, "Delivery country is required")
      .max(100),

    package_weight: z.coerce
      .number()
      .positive("Package weight must be greater than zero")
      .max(10000, "Package weight is too large"),

    package_length: z.coerce
      .number()
      .positive("Package length must be greater than zero"),

    package_width: z.coerce
      .number()
      .positive("Package width must be greater than zero"),

    package_height: z.coerce
      .number()
      .positive("Package height must be greater than zero"),

    shipment_type: z.enum(["STANDARD", "EXPRESS"]),
  })
  .strict();

// UPDATE SHIPMENT VALIDATION
export const updateShipmentSchema = z
  .object({
    receiver_name: createShipmentSchema.shape.receiver_name.optional(),
    receiver_phone: createShipmentSchema.shape.receiver_phone.optional(),
    receiver_email: createShipmentSchema.shape.receiver_email.optional(),
    pickup_address: createShipmentSchema.shape.pickup_address.optional(),
    pickup_city: createShipmentSchema.shape.pickup_city.optional(),
    pickup_state: createShipmentSchema.shape.pickup_state.optional(),
    pickup_postal_code:
      createShipmentSchema.shape.pickup_postal_code.optional(),
    pickup_country: createShipmentSchema.shape.pickup_country.optional(),
    delivery_address: createShipmentSchema.shape.delivery_address.optional(),
    delivery_city: createShipmentSchema.shape.delivery_city.optional(),
    delivery_state: createShipmentSchema.shape.delivery_state.optional(),
    delivery_postal_code:
      createShipmentSchema.shape.delivery_postal_code.optional(),
    delivery_country: createShipmentSchema.shape.delivery_country.optional(),
    package_weight: createShipmentSchema.shape.package_weight.optional(),
    package_length: createShipmentSchema.shape.package_length.optional(),
    package_width: createShipmentSchema.shape.package_width.optional(),
    package_height: createShipmentSchema.shape.package_height.optional(),
    shipment_type: createShipmentSchema.shape.shipment_type.optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required to update the shipment",
  });
