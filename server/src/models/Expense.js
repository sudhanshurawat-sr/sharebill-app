import { model, Schema } from "mongoose";

const expenseSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Expense title is required"],
      trim: true,
      maxLength: [100, "Title cannot exceed 100 characters"],
    },
    description: {
      type: String,
      trim: true,
      maxLength: [255, "Description cannot exceed 255 characters"],
      default: "",
    },
    amount: {
      type: Number,
      trim: true,
      min: [0.01, " Amount  must be greater than 0"],
    },
    group: {
      type: Schema.Types.ObjectId,
      ref: "Group",
      default: null,
    },
    paidBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "payer is required"],
    },
    category: {
      type: Schema.Types.ObjectId,
      enum: ["EQUAL", "EXACT", "PERCENTAGE", "SHARES"],
      required: [true, "Split type is required"],
    },
    reciptUrl: {
      type: String,
      default: "",
    },
    expenseDate: {
      type: Date,
      default: Date.now,
    },
    notes: {
      type: String,
      trim: true,
      default: "",
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Creator reference is required"],
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

expenseSchema.index({ group: 1 });
expenseSchema.index({ paidBy: 1 });
expenseSchema.index({ expenseDate: -1 });
expenseSchema.index({ isDeleted: 1 });

expenseSchema.virtual("splits", {
  ref: "ExpenseSplit",
  localField: "_id",
  foreignField: "expense",
});
const Expense = model("Expense", expenseSchema);
export default Expense;
