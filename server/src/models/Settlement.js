import { model, Schema } from "mongoose";

const settlementSchema = new Schema(
  {
    group: {
      type: Schema.Types.ObjectId,
      ref: "Group",
      default: null,
    },
    fromUser: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "payee (fromUser) is required"],
    },
    toUser: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "payee (toUser) is required"],
    },
    amount: {
      type: Number,
      required: [true, "settlement amount is required"],
      min: [0.01, "settlement amount must be greater than 0"],
    },
    paymentMethod: {
      type: String,
      enum: ["CASH", "UPI", "BANK_TRANSFER", "CARD", "OTHER"],
      default: "CASH",
    },
    transcationReference: {
      type: String,
      trim: true,
      default: "",
    },
    note: {
      type: String,
      trim: true,
      maxLength: [255, "Note cannot exceed 255 characters"],
      default: "",
    },
    settledAt: {
      type: Date,
      default: Date.now,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "creator reference is required"],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

settlementSchema.index({ group: 1 });
settlementSchema.index({ fromUser: 1 });
settlementSchema.index({ toUser: 1 });
settlementSchema.index({ settledAt: -1 });
const settlement = model("Settlement", settlementSchema);
export default settlement;
