import { Schema, model } from "mongoose";

const notificationSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, " Recipient user is required"],
      index: true,
    },
    title: {
      type: String,
      required: [true, "notification title is required"],
      trim: true,
      maxLength: [100, "title cannot exceed 100 characters"],
    },

    messagae: {
      type: String,
      required: [true, "notification message is required"],
      trim: true,
      maxLength: [500, "message cannot exceed 100 characters"],
    },
    type: {
      type: String,
      enum: ["EXPENSE", "SETTLEMENT", "GROUP", "INVITE", "SYSTEM"],
      required: [true, "Notification type is required"],
    },
    isRead: {
      type: Boolean,
      default: false,
      index: true,
    },
    readAt: {
      type: Date,
      default: null,
    },
    relatedEntityId: {
      type: Schema.Types.ObjectId,
      enum: ["Expense", "Settlement", "Group", "User", null],
      default: null,
    },
  },
  {
    timestamps: true,
  },
);
notificationSchema.index({ user: 1, isRead: 1 });
notificationSchema.index({ createdAt: -1 });

const Notification = model("Notification", notificationSchema)
export default Notification;
