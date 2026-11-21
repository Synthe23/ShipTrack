import { z } from "zod";

// USER PROFILE VALIDATION
export const createProfileSchema = z
  .object({
    phone: z
      .string()
      .trim()
      .min(7, "Phone number shall be atleast 7 chars long")
      .max(11, "Phone number shall be a max 11 chars long")
      .regex(/^\+?[0-9\s()-]+$/, "Invalid phone number!")
      .optional(),

    address: z
      .string()
      .trim()
      .max(500, "Address shall be a max 500 chars long!")
      .optional(),

    city: z
      .string()
      .trim()
      .max(30, "City name shall be a max 30 chars long!")
      .optional(),

    state: z
      .string()
      .trim()
      .max(30, "State name shall be a max 30 chars long!")
      .optional(),

    postal_code: z
      .string()
      .trim()
      .max(20, "Postal Code name shall be a max 20 chars long!")
      .optional(),

    country: z
      .string()
      .trim()
      .max(30, "Country name shall be a max 30 chars long!")
      .optional(),
  })
  .strict();

// UPDATE USER PROFILE VALIDATION
export const updateProfileSchema = createProfileSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message:
      "Please provide at least 1 field is required to update the profile!",
  });
