import { z } from "zod";

const objectIdRegex = /^[0-9a-fa]{24}$/;

export const createGroupSchema = z.object({
  name: z
    .string()
    .min(1, "Group name is required")
    .max(100, "Group name cannot exceed 100 characters")
    .trim(),
  description: z
    .string()
    .max(255, "description cannot exceed 255 characters")
    .trim()
    .optional()
    .default(""),
  currency: z
    .string()
    .length(3, "Currency code must be exactly 3 characters")
    .uppercase()
    .trim()
    .optional()
    .default("INR"),
  category: z.string().trim().optional().default("other"),
});

export const updateGroupSchema = createGroupSchema.partial();

export const addMemberSchema = z
  .object({
    email: z
      .string()
      .email("Invalid email address format")
      .toLowerCase()
      .trim()
      .optional(),
    userId: z
      .string()
      .regex(objectIdRegex, "Invalid User Id format")
      .optional()
      .default("MEMBER"),
  })
  .refine((data) => data.email || data.userId, {
    message:
      "Either 'email' or 'userId' must be provided to add a group member",
    path: ["email"],
  });
