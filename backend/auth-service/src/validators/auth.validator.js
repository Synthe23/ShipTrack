import { email, z } from "zod";

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(4, "Name must be atlast 4 chars long!")
    .max(255, "Max length reached!"),

  email: z
    .string()
    .email("Invalid email address")
    .trim()
    .max(255)
    .transform((email) => email.toLowerCase()),

  password: z
    .string()
    .min(8, "Password must be 8 characters long")
    .max(255, "Max Limit reached!"),
});

export const loginSchema = z.object({
  email: z
    .string()
    .email("Invalid email address")
    .trim()
    .max(255)
    .transform((email) => email.toLowerCase()),

  password: z
    .string()
    .min(8, "Password must be 8 characters long")
    .max(255, "Max Limit reached!"),
});
