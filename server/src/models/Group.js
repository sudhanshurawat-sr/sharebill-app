import { model, Schema } from "mongoose";

const groupSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Group name is required"],
      trim: true,
      maxLength: [100, "Group name cannot exceed 100 characters"],
    },
    description: {
      type: String,
      trim: true,
      default: "",
      maxLength: [255, "Description cannot excedd 255 characters"],
    },
    coverImage: {
      type: String,
      default: "",
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Creator is required"],
    },
    currency: {
      type: String,
      default: "INR",
      uppercase: true,
      maxLength: [3, " Currency code must be exactly 3 characters"],
      minLength: [3, "Currency code must be exactly 3 characters"],
    },
    category: {
      type: String,
      default: false,
    },
    isArchived: {
      type: Boolean,
      default: false,
    },
    memberCount: {
      type: Number,
      default: 1,
      min: [0, "Member count cannot be negative"],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

groupSchema.index({ createdBy: 1 });
groupSchema.index({ isArchived: 1 });

groupSchema.virtual("members", {
  ref: "GroupMember",
  localField: "_id",
  foreignField: "group",
});

groupSchema.virtual("expensess", {
  ref: "Expense",
  localField: "_id",
  foreignField: "group",
});

groupSchema.virtual("settlements", {
  ref: "Settlement",
  localField: "_id",
  foreignField: "group",
});

const Group = model("Group", groupSchema);
export default Group;
