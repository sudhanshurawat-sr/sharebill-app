import { Schema, model } from "mongoose";

const expenseSplitSchema = new Schema(
  {
    expense: {
      type: Schema.Types.ObjectId,
      ref: "Expense",
      required: [true, "Expense reference is required"],
      index: true,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User reference is required"],
      index: true,
    },
    amountOwed: {
      type: Number,
      required: [true, "Amount owed is required"],
      min: [0, "Amount owed cannot be negative"],
    },
    percentage: {
      type: Number,
      min: [0, "Percentage cannot be negative"],
      max: [100, "Percentage cannot exceed 100"],
    },
    shares: {
      type: Number,
      min: [0, " percentage cannot negative"],
    },
    settlementStatus: {
      type: String,
      enum: ["PENDING", "PARTIAL", "SETTLED"],
      default: "PENDING",
    },
    settledAmount: {
      type: Number,
      default: 0,
      min: [0, "Settled amount cannot be negative"],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

expenseSplitSchema.index({ expense: 1, user: 1 }, { unique: true });

const ExpenseSplit = model("ExpenseSplit", expenseSplitSchema);
export default ExpenseSplit;
