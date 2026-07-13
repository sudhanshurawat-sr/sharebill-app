import { z } from "zod";

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const createSettlementSchema = z.object({
  group: z
    .string()
    .regex(objectIdRegex, "Invalid  Group ID Format")
    .nullable()
    .optional()
    .default(null),
  fromUser: z
    .string()
    .regex(objectIdRegex, "Invalid Payer (fromUser) ID format"),
  toUser: z.string().regex(objectIdRegex, " Invalid payee (toUser) ID format"),
  amount: z.number().positive("Settlement  amount  must be greater than zero"),
  paymentMethod: z
    .enum(["CASH", " UPI", " BANK_TRANSFER", "CARD", "OTHER"])
    .optional()
    .default("CASH"),
  transactionRefrence: z.string().trim().optional().default(""),
  note: z
    .string()
    .max(255, "Note character exceed 255 characters")
    .optional()
    .optional()
    .default(""),
});
