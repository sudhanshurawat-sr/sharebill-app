import { z } from "zod";

export const createExpenseSchema = z.object({
  title: z
    .string()
    .min(1, "full titile is required")
    .max(50, "Expense title is cannot exceed 50 characaters")
    .trim()
    .toLowerCase(),
  description: z
    .string()
    .min(1, "descripation is required")
    .max(255, "description cannot exceed 255 characters"),
  amount: z.number().min(0.01, "amount must be greater than 0"),
  splitType: z.literal(["EQUAL", "EXACT", "PERCENTAGE", "SHARES"]),
});
export const updateExpenseSchema = z.object({
  title: z
    .string()
    .min(1, "full title is required")
    .max(50, "Expense title is cannot exceed 50 characters")
    .trim()
    .toLowerCase(),
  description: z
    .string()
    .min(1, "description is required")
    .max(255, "description cannot exceed 255 characaters"),
  amount: z.number().min(0.01, "amount must be greater than 0"),
  splitType: z.literal(["EQUAL", "EXACT", "PERCENTAGE", "SHARES"]),
});
export const splitSchema = {};
